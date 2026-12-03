import { Injectable } from '@nestjs/common';
import { EmailInterface } from '@gitroom/nestjs-libraries/emails/email.interface';
import { ResendProvider } from '@gitroom/nestjs-libraries/emails/resend.provider';
import { EmptyProvider } from '@gitroom/nestjs-libraries/emails/empty.provider';
import { NodeMailerProvider } from '@gitroom/nestjs-libraries/emails/node.mailer.provider';
import { SesProvider } from '@gitroom/nestjs-libraries/emails/ses.provider';
import { TemporalService } from 'nestjs-temporal-core';
import { timer } from '@gitroom/helpers/utils/timer';
import { randomUUID } from 'crypto';

@Injectable()
export class EmailService {
  emailService: EmailInterface;
  constructor(private _temporalService: TemporalService) {
    this.emailService = this.selectProvider(process.env.EMAIL_PROVIDER!);
    console.log('Email service provider:', this.emailService.name);
    for (const key of this.emailService.validateEnvKeys) {
      if (!process.env[key]) {
        console.error(`Missing environment variable: ${key}`);
      }
    }
  }

  hasProvider() {
    return !(this.emailService instanceof EmptyProvider);
  }

  selectProvider(provider: string) {
    switch (provider) {
      case 'resend':
        return new ResendProvider();
      case 'nodemailer':
        return new NodeMailerProvider();
      case 'ses':
        return new SesProvider();
      default:
        return new EmptyProvider();
    }
  }

  async sendEmail(
    to: string,
    subject: string,
    html: string,
    addTo: 'top' | 'bottom',
    replyTo?: string
  ) {
    if (!to || !subject) {
      return;
    }

    return this._temporalService.client
      .getRawClient()
      ?.workflow.start('sendSingleEmailWorkflow', {
        taskQueue: 'main',
        workflowId: `send_email_${randomUUID()}`,
        args: [{ to, subject, html, replyTo, addTo }],
      });
  }

  async sendEmailSync(
    to: string,
    subject: string,
    html: string,
    replyTo?: string
  ) {
    if (to.indexOf('@') === -1) {
      return;
    }

    if (!process.env.EMAIL_FROM_ADDRESS || !process.env.EMAIL_FROM_NAME) {
      console.log(
        'Email sender information not found in environment variables'
      );
      return;
    }

    const frontendUrl = (
      process.env.FRONTEND_URL || 'https://post.appmarkit.com'
    ).replace(/\/+$/, '');
    const settingsUrl = `${frontendUrl}/settings`;
    const legalUrl =
      process.env.APPMARKIT_POSTING_LEGAL_URL ||
      'https://appmarkit.com/docs/apps/posting/legal';
    const supportEmail =
      process.env.APPMARKIT_POSTING_SUPPORT_EMAIL || 'posting@appmarkit.com';
    const brandTitle =
      process.env.EMAIL_FROM_NAME || 'Posting by AppMarkit';
    // Mail clients show an unsubscribe link next to the sender, it opens the
    // settings where the email notifications can be turned off
    const headers = process.env.FRONTEND_URL
      ? { 'List-Unsubscribe': `<${settingsUrl}>` }
      : undefined;

    const modifiedHtml = `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${subject}</title>
</head>
<body style="margin:0;padding:0;background-color:#09090B;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,'Helvetica Neue',Arial,sans-serif;color:#F4F4F5;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color:#09090B;padding:36px 16px;">
    <tr>
      <td align="center">
        <table role="presentation" width="600" cellpadding="0" cellspacing="0" border="0" style="max-width:600px;width:100%;background-color:#111114;border:1px solid #27272A;border-radius:16px;overflow:hidden;">
          <tr>
            <td style="height:3px;background:linear-gradient(90deg,#FF6B00 0%,#F59E0B 50%,#EA580C 100%);font-size:0;line-height:0;">&nbsp;</td>
          </tr>
          <tr>
            <td style="padding:24px 32px;border-bottom:1px solid #27272A;">
              <table role="presentation" cellpadding="0" cellspacing="0" border="0">
                <tr>
                  <td valign="middle" style="padding-right:12px;">
                    <div style="width:32px;height:32px;border-radius:9px;background:linear-gradient(135deg,#FF6B00 0%,#EA580C 100%);color:#FFFFFF;font-weight:800;font-size:16px;line-height:32px;text-align:center;">P</div>
                  </td>
                  <td valign="middle">
                    <div style="color:#FFFFFF;font-size:15px;font-weight:700;letter-spacing:-0.01em;">${brandTitle}</div>
                    <div style="color:#A1A1AA;font-size:11px;letter-spacing:0.06em;text-transform:uppercase;">AppMarkit Platform Edition</div>
                  </td>
                </tr>
              </table>
            </td>
          </tr>
          <tr>
            <td style="padding:32px;">
              <h1 style="margin:0 0 18px 0;font-size:20px;line-height:1.35;font-weight:700;color:#FFFFFF;letter-spacing:-0.02em;">${subject}</h1>
              <div style="margin-bottom:8px;color:#D4D4D8;font-size:14px;line-height:1.65;">
                ${html}
              </div>
            </td>
          </tr>
          <tr>
            <td style="padding:20px 32px;background-color:#0C0C0F;border-top:1px solid #27272A;">
              <p style="margin:0 0 6px 0;font-size:12px;font-weight:600;color:#A1A1AA;">
                ${brandTitle} &middot; Built on GNU AGPL-3.0 (<a href="https://github.com/sagaargroups/appmarkit-posting" style="color:#FF6B00;text-decoration:none;">sagaargroups/appmarkit-posting</a>)
              </p>
              <p style="margin:0;font-size:11px;line-height:1.6;color:#71717A;">
                <a href="${settingsUrl}" style="color:#A1A1AA;text-decoration:underline;">Notification preferences</a>
                &nbsp;&middot;&nbsp;
                <a href="${legalUrl}" style="color:#A1A1AA;text-decoration:underline;">Legal &amp; AGPL Notice</a>
                &nbsp;&middot;&nbsp;
                <a href="mailto:${supportEmail}" style="color:#A1A1AA;text-decoration:underline;">${supportEmail}</a>
              </p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>
    `;

    let lastErr: unknown;
    for (let attempt = 0; attempt < 3; attempt++) {
      try {
        const sends = await this.emailService.sendEmail(
          to,
          subject,
          modifiedHtml,
          process.env.EMAIL_FROM_NAME,
          process.env.EMAIL_FROM_ADDRESS,
          replyTo,
          headers
        );
        console.log(sends);
        return;
      } catch (err) {
        lastErr = err;
        console.log(`Email attempt ${attempt + 1}/3 failed:`, err);
        if (attempt < 2) {
          await timer(700);
        }
      }
    }
    console.log(`Email to ${to} failed after 3 attempts:`, lastErr);
  }
}
