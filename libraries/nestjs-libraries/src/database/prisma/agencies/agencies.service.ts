import { Injectable } from '@nestjs/common';
import { AgenciesRepository } from '@gitroom/nestjs-libraries/database/prisma/agencies/agencies.repository';
import { User } from '@prisma/client';
import { CreateAgencyDto } from '@gitroom/nestjs-libraries/dtos/agencies/create.agency.dto';
import { NotificationService } from '@gitroom/nestjs-libraries/database/prisma/notifications/notification.service';

@Injectable()
export class AgenciesService {
  constructor(
    private _agenciesRepository: AgenciesRepository,
    private _notificationService: NotificationService
  ) {}
  getAgencyByUser(user: User) {
    return this._agenciesRepository.getAgencyByUser(user);
  }

  getCount() {
    return this._agenciesRepository.getCount();
  }

  getAllAgencies() {
    return this._agenciesRepository.getAllAgencies();
  }

  getAllAgenciesSlug() {
    return this._agenciesRepository.getAllAgenciesSlug();
  }

  getAgencyInformation(agency: string) {
    return this._agenciesRepository.getAgencyInformation(agency);
  }

  async approveOrDecline(email: string, action: string, id: string) {
    await this._agenciesRepository.approveOrDecline(action, id);
    const agency = await this._agenciesRepository.getAgencyById(id);

    const frontendUrl = (
      process.env.FRONTEND_URL || 'https://post.appmarkit.com'
    ).replace(/\/+$/, '');
    const supportEmail =
      process.env.APPMARKIT_POSTING_SUPPORT_EMAIL || 'posting@appmarkit.com';
    const agencyAdminEmail =
      process.env.APPMARKIT_POSTING_AGENCY_EMAIL || supportEmail;

    if (action === 'approve') {
      await this._notificationService.sendEmail(
        agency?.user?.email!,
        'Your Agency has been approved on Posting by AppMarkit',
        `<p style="margin:0 0 12px 0;">Hi there,</p>
         <p style="margin:0 0 14px 0;">Your agency <strong style="color:#FFFFFF;">${agency?.name}</strong> has been approved and added to <strong style="color:#FF6B00;">Posting by AppMarkit</strong>.</p>
         <p style="margin:18px 0;"><a href="${frontendUrl}/agencies/${agency?.slug}" style="display:inline-block;padding:10px 18px;border-radius:10px;background-color:#FF6B00;color:#FFFFFF;font-weight:700;text-decoration:none;">View Agency Profile</a></p>
         <p style="margin:0;font-size:13px;color:#A1A1AA;">It will appear in the main directory within 24 hours.</p>`
      );

      return;
    }

    await this._notificationService.sendEmail(
      agency?.user?.email!,
      'Update on your Posting by AppMarkit agency application',
      `<p style="margin:0 0 12px 0;">Hi there,</p>
       <p style="margin:0 0 12px 0;">Your agency <strong style="color:#FFFFFF;">${agency?.name}</strong> could not be approved for Posting by AppMarkit at this time.</p>
       <p style="margin:0;color:#A1A1AA;">If you believe this was a mistake, reply directly or reach out to <a href="mailto:${supportEmail}" style="color:#FF6B00;">${supportEmail}</a>.</p>`
    );

    return;
  }

  async createAgency(user: User, body: CreateAgencyDto) {
    const agency = await this._agenciesRepository.createAgency(user, body);
    const frontendUrl = (
      process.env.FRONTEND_URL || 'https://post.appmarkit.com'
    ).replace(/\/+$/, '');
    const agencyAdminEmail =
      process.env.APPMARKIT_POSTING_AGENCY_EMAIL || 'posting@appmarkit.com';
    await this._notificationService.sendEmail(
      agencyAdminEmail,
      'New agency created on Posting by AppMarkit',
      `
    <table align="center" cellpadding="0" cellspacing="0" style="max-width: 600px; width: 100%; background-color: #111114; border: 1px solid #27272A; border-radius: 12px; color: #F4F4F5;">
        <tr>
            <td style="padding: 20px; text-align: center;">
                <!-- Website -->
                <a href="${
                  body.website
                }" style="text-decoration: none; color: #FF6B00; font-weight: 600;">${
        body.website
      }</a>
            </td>
        </tr>
        <tr>
            <td style="padding: 20px; text-align: center; border-top: 1px solid #27272A;">
                <!-- Social Media Links -->
                <p style="margin: 10px 0; font-size: 14px; color: #D4D4D8;">
                    Social Channels:<br />
                    <a href="${
                      body.facebook
                    }" style="margin: 0 10px; text-decoration: none; color: #FF6B00;">${
        body.facebook
      }</a><br />
                    <a href="${
                      body.instagram
                    }" style="margin: 0 10px; text-decoration: none; color: #FF6B00;">${
        body.instagram
      }</a><br />
                    <a href="${
                      body.twitter
                    }" style="margin: 0 10px; text-decoration: none; color: #FF6B00;">${
        body.twitter
      }</a><br />
                    <a href="${
                      body.linkedIn
                    }" style="margin: 0 10px; text-decoration: none; color: #FF6B00;">${
        body.linkedIn
      }</a><br />
                    <a href="${
                      body.youtube
                    }" style="margin: 0 10px; text-decoration: none; color: #FF6B00;">${
        body.youtube
      }</a><br />
                    <a href="${
                      body.tiktok
                    }" style="margin: 0 10px; text-decoration: none; color: #FF6B00;">${
        body.tiktok
      }</a>
                </p>
            </td>
        </tr>
        <tr>
            <td style="padding: 20px; border-top: 1px solid #27272A;">
                <h2 style="text-align: center; color: #FFFFFF; font-size: 15px; margin: 0 0 10px 0;">Logo</h2>
                <p style="text-align: center; margin: 0;">
                  <img src="${body.logo.path}" width="60" height="60" style="border-radius: 10px;" />
                </p>
            </td>
        </tr>
        <tr>
            <td style="padding: 20px; border-top: 1px solid #27272A;">
                <h2 style="text-align: center; color: #FFFFFF; font-size: 15px; margin: 0 0 6px 0;">Name</h2>
                <p style="text-align: center; color: #D4D4D8; font-size: 14px; margin: 0;">${
                  body.name
                }</p>
            </td>
        </tr>
        <tr>
            <td style="padding: 20px; border-top: 1px solid #27272A;">
                <h2 style="text-align: center; color: #FFFFFF; font-size: 15px; margin: 0 0 6px 0;">Short Description</h2>
                <p style="text-align: center; color: #D4D4D8; font-size: 14px; margin: 0;">${
                  body.shortDescription
                }</p>
            </td>
        </tr>
        <tr>
            <td style="padding: 20px; border-top: 1px solid #27272A;">
                <h2 style="text-align: center; color: #FFFFFF; font-size: 15px; margin: 0 0 6px 0;">Description</h2>
                <p style="text-align: center; color: #D4D4D8; font-size: 14px; margin: 0;">${
                  body.description
                }</p>
            </td>
        </tr>
        <tr>
            <td style="padding: 20px; border-top: 1px solid #27272A;">
                <h2 style="text-align: center; color: #FFFFFF; font-size: 15px; margin: 0 0 6px 0;">Niches</h2>
                <p style="text-align: center; color: #D4D4D8; font-size: 14px; margin: 0;">${body.niches.join(
                  ', '
                )}</p>
            </td>
        </tr>
        <tr>
            <td style="padding: 24px 20px; text-align: center; background-color: #09090B; border-top: 1px solid #27272A;">
                <a href="${frontendUrl}/agencies/action/approve/${
                  agency.id
                }" style="display: inline-block; margin: 6px 8px; padding: 10px 20px; border-radius: 10px; background-color: #FF6B00; text-decoration: none; color: #FFFFFF; font-weight: 700;">Approve Agency</a>
                <a href="${frontendUrl}/agencies/action/decline/${
                  agency.id
                }" style="display: inline-block; margin: 6px 8px; padding: 10px 20px; border-radius: 10px; border: 1px solid #3F3F46; background-color: #18181B; text-decoration: none; color: #E4E4E7; font-weight: 600;">Decline Agency</a>
            </td>
        </tr>
        <tr>
            <td style="padding: 18px 20px; text-align: center; background-color: #0C0C0F; border-top: 1px solid #27272A;">
                <p style="margin: 0; color: #71717A; font-size: 12px;">Posting by AppMarkit &middot; Built on GNU AGPL-3.0 (sagaargroups/appmarkit-posting) &middot; posting@appmarkit.com</p>
            </td>
        </tr>
    </table>
    `
    );
    return agency;
  }
}
