import { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Privacy Policy | AppMarkit Posting',
  description:
    'Privacy Policy for AppMarkit Posting (post.appmarkit.com), covering account data, media storage, social analytics, Google API Services Limited Use compliance, and deletion rights.',
  alternates: { canonical: 'https://post.appmarkit.com/privacy' },
};

export default function PostingPrivacyPage() {
  return (
    <main className="max-w-4xl mx-auto px-5 py-12">
      <article className="space-y-8 text-[15px] leading-[1.75] text-white/80">
        <header className="space-y-2 pb-6 border-b border-white/10">
          <p className="text-[12px] font-semibold uppercase tracking-wider text-[#FF7A00]">
            AppMarkit Posting · post.appmarkit.com
          </p>
          <h1 className="text-[34px] font-bold tracking-[-0.02em] text-white">
            Privacy Policy
          </h1>
          <p className="text-[14px] text-white/60">
            Last Updated: December 2026 · Controller: AppMarkit (appmarkit.com)
          </p>
        </header>

        <section className="space-y-3">
          <h2 className="text-[20px] font-bold text-white">1. Overview &amp; Scope</h2>
          <p>
            This Privacy Policy explains how <strong>AppMarkit Posting</strong> (
            <Link href="/" className="text-[#FF7A00] underline">
              https://post.appmarkit.com
            </Link>
            ), operated by{' '}
            <a href="https://appmarkit.com" className="text-[#FF7A00] underline">
              AppMarkit
            </a>
            , collects, uses, stores, and protects information when you create a
            workspace, schedule posts, collaborate with team members, or connect
            supported social media channels.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-[20px] font-bold text-white">2. Information We Collect</h2>
          <ul className="list-disc pl-6 space-y-2">
            <li>
              <strong className="text-white">Account &amp; Workspace Information:</strong>{' '}
              Name, email address, password hash (or OAuth identity), company or
              organization name, workspace memberships, and notification preferences.
            </li>
            <li>
              <strong className="text-white">Connected Channel Credentials:</strong>{' '}
              OAuth 2.0 access tokens, refresh tokens, expiration timestamps, and
              explicitly granted permission scopes generated when you authorize a
              social or content network.
            </li>
            <li>
              <strong className="text-white">Publishing Content &amp; Media:</strong>{' '}
              Drafts, captions, scheduled timestamps, thread replies, comments,
              videos, images, thumbnails, and metadata uploaded for publication or
              shared via client preview links.
            </li>
            <li>
              <strong className="text-white">Channel Profiles &amp; Analytics:</strong>{' '}
              Public profile names, handles, avatars, and engagement metrics
              retrieved strictly for channels you connect so they render in your
              workspace calendar and analytics dashboard.
            </li>
            <li>
              <strong className="text-white">Technical &amp; Security Logs:</strong>{' '}
              Essential session cookies, job execution timestamps, webhook delivery
              statuses, and error telemetry required to operate reliable publishing
              pipelines.
            </li>
          </ul>
        </section>

        <section className="space-y-3">
          <h2 className="text-[20px] font-bold text-white">3. How We Use Information</h2>
          <ul className="list-disc pl-6 space-y-2">
            <li>Authenticate your session and enforce workspace access controls.</li>
            <li>
              Execute user-initiated actions: listing connected channels, scheduling
              or publishing posts, uploading media, and displaying performance analytics.
            </li>
            <li>
              Operate team collaboration workflows, including shareable post review
              links and reviewer comments.
            </li>
            <li>
              Provide Public API, CLI, and MCP automation endpoints requested by your
              account keys or OAuth clients.
            </li>
            <li>
              Respond to support inquiries and detect abuse, spam, or unauthorized access.
            </li>
          </ul>
        </section>

        <section className="space-y-3">
          <h2 className="text-[20px] font-bold text-white">
            4. Content Ownership &amp; AI Features
          </h2>
          <p>
            You retain full ownership of all drafts, videos, images, captions, and
            analytics associated with your workspace. Where you choose to use optional
            AI writing or design assistance, inputs are processed strictly to fulfill
            your request. We do <strong>not</strong> sell customer data, do{' '}
            <strong>not</strong> run behavioral advertising networks, and do{' '}
            <strong>not</strong> use private drafts or connected API data to train
            generalized AI models.
          </p>
        </section>

        <section className="space-y-4">
          <h2 className="text-[20px] font-bold text-white">
            5. Third-Party Platform Integrations &amp; API Compliance
          </h2>
          <p>
            AppMarkit Posting interacts with external networks solely at your explicit
            direction through official APIs. Disconnecting a channel removes its
            stored OAuth tokens immediately.
          </p>

          <div className="rounded-[12px] border border-[#FF7A00]/25 bg-[#FF7A00]/5 p-5 space-y-3">
            <h3 className="text-[16px] font-semibold text-white">
              Google API Services &amp; YouTube Integration
            </h3>
            <p className="text-[14px]">
              AppMarkit Posting&apos;s use and transfer to any other app of information
              received from Google APIs will adhere to the{' '}
              <a
                href="https://developers.google.com/terms/api-services-user-data-policy"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#FF7A00] underline"
              >
                Google API Services User Data Policy
              </a>
              , including the <strong>Limited Use</strong> requirements. Connecting a
              YouTube channel is also subject to the{' '}
              <a
                href="https://www.youtube.com/t/terms"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#FF7A00] underline"
              >
                YouTube Terms of Service
              </a>{' '}
              and the{' '}
              <a
                href="https://policies.google.com/privacy"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#FF7A00] underline"
              >
                Google Privacy Policy
              </a>
              .
            </p>
            <ul className="list-disc pl-6 space-y-1.5 text-[14px]">
              <li>
                <strong className="text-white">Minimum Google Scopes Requested:</strong>{' '}
                <code>userinfo.profile</code> and <code>userinfo.email</code> for sign-in
                and channel identification; <code>youtube.readonly</code> to list your
                channel and inspect upload status; <code>youtube.upload</code> to upload
                videos and thumbnails scheduled by you; and{' '}
                <code>yt-analytics.readonly</code> to render channel metrics in Analytics.
              </li>
              <li>
                <strong className="text-white">Data Handling &amp; Freshness:</strong>{' '}
                Google/YouTube data is never sold, used for advertising, or used to train
                generalized AI models. Cached channel metadata and metrics expire within
                30 days or immediately upon disconnection.
              </li>
              <li>
                <strong className="text-white">Revocation:</strong> Disconnect inside
                workspace Channels or revoke access via{' '}
                <a
                  href="https://myaccount.google.com/permissions"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#FF7A00] underline"
                >
                  Google Account Permissions
                </a>
                .
              </li>
            </ul>
          </div>

          <ul className="list-disc pl-6 space-y-2 text-[14px]">
            <li>
              <strong className="text-white">
                Meta Platforms (Facebook Pages, Instagram Professional &amp; Threads):
              </strong>{' '}
              Permissions are used solely to read authorized Pages/profiles, publish
              scheduled posts and media, manage authorized comments, and display insights.
            </li>
            <li>
              <strong className="text-white">
                LinkedIn, X, TikTok, Pinterest, Reddit &amp; Community Networks:
              </strong>{' '}
              Tokens are stored encrypted at rest and used strictly to publish scheduled
              content and display metrics authorized for those channels.
            </li>
          </ul>
        </section>

        <section className="space-y-3">
          <h2 className="text-[20px] font-bold text-white">
            6. Security, Cookies &amp; Infrastructure Subprocessors
          </h2>
          <p>
            All communications are encrypted using TLS 1.2/1.3 and sensitive OAuth
            credentials are encrypted at rest inside sovereign database infrastructure
            and worker queues managed by AppMarkit. Uploaded media assets reside in
            access-controlled S3-compatible object storage solely to execute scheduled
            publications and previews. See our{' '}
            <Link href="/cookies" className="text-[#FF7A00] underline">
              Cookie Policy
            </Link>{' '}
            for details on strictly necessary session cookies.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-[20px] font-bold text-white">
            7. Data Retention &amp; Deletion
          </h2>
          <p>
            Active account and scheduled media records are retained while your
            workspace remains active. Disconnecting any social integration purges its
            OAuth credentials immediately. Follow our{' '}
            <Link href="/data-deletion" className="text-[#FF7A00] underline">
              Data Deletion Instructions
            </Link>{' '}
            at any time to revoke channel access or request full erasure within 30 days.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-[20px] font-bold text-white">8. Your Privacy Rights</h2>
          <p>
            Depending on your jurisdiction (including GDPR, CCPA/CPRA, and India DPDP),
            you have the right to access, correct, export, restrict, or delete personal
            data and withdraw consent by disconnecting channels or contacting our team.
          </p>
        </section>

        <section className="rounded-[12px] border border-white/10 bg-[#1A1919] p-5 space-y-2">
          <h2 className="text-[16px] font-semibold text-white">9. Contact Us</h2>
          <p className="text-[14px]">
            Privacy &amp; Legal:{' '}
            <a href="mailto:legal@appmarkit.com" className="text-[#FF7A00] underline">
              legal@appmarkit.com
            </a>{' '}
            · Product Support:{' '}
            <a href="mailto:posting@appmarkit.com" className="text-[#FF7A00] underline">
              posting@appmarkit.com
            </a>{' '}
            · Security:{' '}
            <a href="mailto:security@appmarkit.com" className="text-[#FF7A00] underline">
              security@appmarkit.com
            </a>
          </p>
        </section>
      </article>
    </main>
  );
}
