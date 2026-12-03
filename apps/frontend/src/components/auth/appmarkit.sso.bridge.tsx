'use client';

import { useCallback, useEffect, useRef, type ReactNode } from 'react';
import { useVariables } from '@gitroom/react/helpers/variable.context';
import { setCookie } from '@gitroom/frontend/components/layout/layout.context';

const TRUSTED_HOST_ORIGINS = [
  'https://appmarkit.com',
  'https://www.appmarkit.com',
  'http://localhost:3000',
  'http://localhost:3001',
];

/**
 * Dual-mode iframe bridge inside Posting by AppMarkit:
 *  - Announces APPMARKIT_READY when running inside AppMarkit dashboard iframe
 *  - Exchanges ?token= or APPMARKIT_AUTH_BOOTSTRAP Golden SSO JWT for a Posting cookie
 *  - Syncs APPMARKIT_REFRESH_TOKEN and live APPMARKIT_THEME_CHANGE CSS tokens
 */
export function AppMarkitSsoBridge(): ReactNode {
  const { backendUrl, isSecured } = useVariables();
  const inFlightRef = useRef<string | null>(null);

  const exchangeSsoToken = useCallback(
    async (token: string, forceNavigate: boolean) => {
      const cleanToken = token?.trim();
      if (!cleanToken) return;
      const cacheKey = `am_sso_${cleanToken.slice(-16)}`;
      if (inFlightRef.current === cacheKey) return;
      if (!forceNavigate && typeof sessionStorage !== 'undefined' && sessionStorage.getItem(cacheKey)) {
        return;
      }

      inFlightRef.current = cacheKey;
      try {
        const endpoint = `${(backendUrl || '').replace(/\/+$/, '')}/auth/appmarkit-sso`;
        const res = await fetch(endpoint, {
          method: 'POST',
          credentials: 'include',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ token: cleanToken }),
        });

        if (!res.ok) return;

        const headerAuth = res.headers.get('auth') || res.headers.get('Auth');
        const showOrg = res.headers.get('showorg') || res.headers.get('Showorg');
        if (headerAuth && !isSecured) setCookie('auth', headerAuth, 365);
        if (showOrg && !isSecured) setCookie('showorg', showOrg, 365);

        if (typeof sessionStorage !== 'undefined') {
          sessionStorage.setItem(cacheKey, '1');
        }

        // Clean ?token= from browser address bar
        const url = new URL(window.location.href);
        if (url.searchParams.has('token')) {
          url.searchParams.delete('token');
          window.history.replaceState({}, '', url.toString());
        }

        if (window.location.pathname.startsWith('/auth')) {
          window.location.href = '/launches';
        } else if (forceNavigate) {
          window.location.reload();
        }
      } catch (err) {
        console.error('[AppMarkit SSO Bridge Error]', err);
      } finally {
        inFlightRef.current = null;
      }
    },
    [backendUrl, isSecured]
  );

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const url = new URL(window.location.href);
    const queryToken = url.searchParams.get('token');
    if (queryToken) {
      void exchangeSsoToken(queryToken, true);
    }

    const applyTheme = (theme?: { primaryHex?: string }, mode?: string) => {
      if (theme?.primaryHex) {
        document.documentElement.style.setProperty('--am-brand-primary', theme.primaryHex);
      }
      if (mode === 'light') {
        document.documentElement.classList.remove('dark');
      } else if (mode === 'dark') {
        document.documentElement.classList.add('dark');
      }
    };

    const onMessage = (event: MessageEvent) => {
      if (!TRUSTED_HOST_ORIGINS.includes(event.origin)) return;
      const msg = event.data as {
        type?: string;
        token?: string;
        colorMode?: string;
        mode?: string;
        theme?: { primaryHex?: string };
      } | null;
      if (!msg || typeof msg.type !== 'string') return;

      if (msg.type === 'APPMARKIT_AUTH_BOOTSTRAP' && msg.token) {
        applyTheme(msg.theme, msg.colorMode);
        void exchangeSsoToken(msg.token, window.location.pathname.startsWith('/auth'));
        return;
      }

      if (msg.type === 'APPMARKIT_REFRESH_TOKEN' && msg.token) {
        applyTheme(msg.theme, msg.colorMode);
        void exchangeSsoToken(msg.token, false);
        return;
      }

      if (msg.type === 'APPMARKIT_THEME_CHANGE') {
        applyTheme(msg.theme, msg.mode);
      }
    };

    window.addEventListener('message', onMessage);

    if (window.self !== window.top) {
      for (const origin of TRUSTED_HOST_ORIGINS) {
        try {
          window.parent.postMessage({ type: 'APPMARKIT_READY' }, origin);
        } catch {
          // Non-matching host origin safely ignores postMessage
        }
      }
    }

    return () => window.removeEventListener('message', onMessage);
  }, [exchangeSsoToken]);

  return null;
}
