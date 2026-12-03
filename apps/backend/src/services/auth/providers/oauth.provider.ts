import {
  AuthProvider,
  AuthProviderAbstract,
} from '@gitroom/backend/services/auth/providers.interface';

@AuthProvider({ provider: 'GENERIC' })
export class OauthProvider extends AuthProviderAbstract {
  private getConfig() {
    const {
      POSTIZ_OAUTH_AUTH_URL,
      POSTIZ_OAUTH_CLIENT_ID,
      POSTIZ_OAUTH_CLIENT_SECRET,
      POSTIZ_OAUTH_TOKEN_URL,
      POSTIZ_OAUTH_USERINFO_URL,
      FRONTEND_URL,
    } = process.env;

    if (
      !POSTIZ_OAUTH_USERINFO_URL ||
      !POSTIZ_OAUTH_TOKEN_URL ||
      !POSTIZ_OAUTH_CLIENT_ID ||
      !POSTIZ_OAUTH_CLIENT_SECRET ||
      !POSTIZ_OAUTH_AUTH_URL ||
      !FRONTEND_URL
    ) {
      throw new Error('POSTIZ_OAUTH environment variables are not set');
    }

    return {
      authUrl: POSTIZ_OAUTH_AUTH_URL,
      clientId: POSTIZ_OAUTH_CLIENT_ID,
      clientSecret: POSTIZ_OAUTH_CLIENT_SECRET,
      tokenUrl: POSTIZ_OAUTH_TOKEN_URL,
      userInfoUrl: POSTIZ_OAUTH_USERINFO_URL,
      frontendUrl: FRONTEND_URL,
    };
  }

  generateLink(query?: { state?: string }): string {
    const { authUrl, clientId, frontendUrl } = this.getConfig();
    const params = new URLSearchParams({
      client_id: clientId,
      scope: 'openid profile email',
      response_type: 'code',
      state: query?.state || 'login',
      redirect_uri: `${frontendUrl}/settings`,
    });

    return `${authUrl}?${params.toString()}`;
  }

  async getToken(code: string, _redirectUri?: string): Promise<string> {
    const { tokenUrl, clientId, clientSecret, frontendUrl } = this.getConfig();
    const response = await fetch(`${tokenUrl}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/x-www-form-urlencoded',
        Accept: 'application/json',
      },
      body: new URLSearchParams({
        grant_type: 'authorization_code',
        client_id: clientId,
        client_secret: clientSecret,
        code,
        redirect_uri: `${frontendUrl}/settings`,
      }),
    });

    if (!response.ok) {
      const error = await response.text();
      throw new Error(`Token request failed: ${error}`);
    }

    const { access_token } = await response.json();
    return access_token;
  }

  async getUser(access_token: string): Promise<{ email: string; id: string; name?: string }> {
    const { userInfoUrl } = this.getConfig();
    const response = await fetch(`${userInfoUrl}`, {
      headers: {
        Authorization: `Bearer ${access_token}`,
        Accept: 'application/json',
      },
    });

    if (!response.ok) {
      const error = await response.text();
      throw new Error(`User info request failed: ${error}`);
    }

    const data = (await response.json()) as {
      email?: string;
      sub?: string;
      id?: string;
      name?: string;
    };
    const resolvedId = data.sub || data.id;
    if (!data.email || !resolvedId) {
      throw new Error('OAuth userinfo response missing email or id');
    }
    return { email: data.email, id: String(resolvedId), name: data.name };
  }
}

/**
 * Verifies an AppMarkit Golden SSO JWT server-to-server via /api/v1/oauth/introspect
 * (when client credentials are configured) or /api/v1/user/me.
 */
export async function verifyAppMarkitSsoToken(
  token: string
): Promise<{ id: string; email: string; name?: string }> {
  const cleanToken = token?.trim();
  if (!cleanToken) {
    throw new Error('Missing AppMarkit SSO token');
  }

  const baseUrl = (process.env.APPMARKIT_BASE_URL || 'https://appmarkit.com').replace(/\/+$/, '');
  const clientId = process.env.POSTIZ_OAUTH_CLIENT_ID;
  const clientSecret = process.env.POSTIZ_OAUTH_CLIENT_SECRET;

  if (clientId && clientSecret) {
    const introspectUrl = process.env.APPMARKIT_INTROSPECT_URL || `${baseUrl}/api/v1/oauth/introspect`;
    const introspectRes = await fetch(introspectUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({
        client_id: clientId,
        client_secret: clientSecret,
        token: cleanToken,
      }),
    });
    if (introspectRes.ok) {
      const data = (await introspectRes.json()) as {
        active?: boolean;
        sub?: string;
        user?: { id?: string | number; email?: string; name?: string };
      };
      if (data.active && data.user?.email) {
        return {
          id: String(data.sub || data.user.id || data.user.email),
          email: data.user.email,
          name: data.user.name,
        };
      }
      throw new Error('AppMarkit token is inactive or audience mismatch');
    }
  }

  const userInfoUrl = process.env.POSTIZ_OAUTH_USERINFO_URL || `${baseUrl}/api/v1/user/me`;
  const userRes = await fetch(userInfoUrl, {
    headers: {
      Authorization: `Bearer ${cleanToken}`,
      Accept: 'application/json',
    },
  });

  if (!userRes.ok) {
    throw new Error(`AppMarkit user verification failed (${userRes.status})`);
  }

  const profile = (await userRes.json()) as {
    sub?: string;
    id?: string | number;
    email?: string;
    name?: string;
  };
  if (!profile.email) {
    throw new Error('AppMarkit profile missing verified email');
  }

  return {
    id: String(profile.sub || profile.id || profile.email),
    email: profile.email,
    name: profile.name,
  };
}
