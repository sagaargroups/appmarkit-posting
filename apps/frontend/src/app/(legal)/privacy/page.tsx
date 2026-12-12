import { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Privacy Policy | AppMarkit Posting',
  description:
    'Privacy Policy for AppMarkit Posting (post.appmarkit.com), covering Google API Services User Data Policy (Limited Use), YouTube API access, and social OAuth security.',
};

export default function PostingPrivacyPage() {
  return (
    <article className="space-y-8 text-[15px] leading-[1.7] text-white/80">
      <header className="space-y-2 pb-6 border-b border-white/10">
        <p className="text-[12px] font-semibold uppercase tracking-wider text-[#FF7A00]">
          AppMarkit Posting · post.appmarkit.com
        </p>
        <h1 className="text-[34px] font-bold tracking-[-0.02em] text-white">
          Privacy Policy
        </h1>
        <p className="text-[14px] text-white/60">
          Effective Date: December 2026 · Controller: AppMarkit (appmarkit.com)
        </p>
      </header>

      <section className="rounded-[12px] border border-[#FF7A00]/25 bg-[#FF7A00]/5 p-5 space-y-2">
        <h2 className="text-[16px] font-semibold text-white">Scope</h2>
        <p>
          This Privacy Policy governs <strong>AppMarkit Posting</strong>{' '}
          (hosted at{' '}
          <a
            href="https://post.appmarkit.com"
            className="text-[#FF7A00] underline"
          >
            https://post.appmarkit.com
          </a>{' '}
          with product details at{' '}
          <a
            href="https://appmarkit.com/posting"
            className="text-[#FF7A00] underline"
          >
            https://appmarkit.com/posting
          </a>
          ), operated by <strong>AppMarkit</strong>.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-[20px] font-bold text-white">
          1. Information We Collect
        </h2>
        <ul className="list-disc pl-6 space-y-2">
          <li>
            <strong className="text-white">Account Identity:</strong> Name,
            email address, and workspace membership needed to authenticate your
            session.
          </li>
          <li>
            <strong className="text-white">Authorized OAuth Tokens:</strong>{' '}
            Access tokens, refresh tokens, expiry timestamps, and granted scope
            lists issued when you explicitly connect a social or video channel.
          </li>
          <li>
            <strong className="text-white">
              Publishing Content &amp; Media:
            </strong>{' '}
            Drafts, captions, scheduled timestamps, tags, videos, images, and
            thumbnails you upload for scheduled publication.
          </li>
          <li>
            <strong className="text-white">
              Connected Channel Metadata &amp; Analytics:
            </strong>{' '}
            Channel names, handles, avatars, and engagement metrics retrieved
            strictly for accounts you authorize so they render inside your
            Analytics dashboard.
          </li>
        </ul>
      </section>

      <section className="space-y-3">
        <h2 className="text-[20px] font-bold text-white">
          2. Google Sign-In &amp; YouTube API Services (Limited Use)
        </h2>
        <p>
          AppMarkit Posting&apos;s use and transfer to any other app of
          information received from Google APIs adheres strictly to the{' '}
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
          and{' '}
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
        <ul className="list-disc pl-6 space-y-2">
          <li>
            <strong className="text-white">
              Minimum Google &amp; YouTube Scopes Used:
            </strong>{' '}
            <code>userinfo.profile</code> and <code>userinfo.email</code> for
            account authentication; <code>youtube.readonly</code> to list your
            channels and verify video status; <code>youtube.upload</code> to
            upload scheduled videos and custom thumbnails at your direction; and{' '}
            <code>yt-analytics.readonly</code> to display channel metrics in your
            Analytics view.
          </li>
          <li>
            <strong className="text-white">
              Zero Ads, Resale, or Generalized AI Training:
            </strong>{' '}
            We never sell Google or YouTube data, never use it for serving
            ads or retargeting, and never train generalized AI/ML models on
            Google/YouTube API data or user content.
          </li>
          <li>
            <strong className="text-white">Freshness &amp; Revocation:</strong>{' '}
            Cached YouTube metadata and statistics are refreshed on request and
            expired within 30 days or immediately upon disconnection. Revoke
            access anytime via workspace Settings or{' '}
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
      </section>

      <section className="space-y-3">
        <h2 className="text-[20px] font-bold text-white">
          3. Security, Retention &amp; Deletion
        </h2>
        <p>
          All API traffic is encrypted via TLS 1.2/1.3 and OAuth tokens are
          encrypted at rest inside isolated storage. Disconnecting any channel
          immediately deletes its stored tokens. For complete workspace erasure,
          follow our{' '}
          <Link href="/data-deletion" className="text-[#FF7A00] underline">
            Data Deletion Instructions
          </Link>{' '}
          and review our{' '}
          <Link href="/terms" className="text-[#FF7A00] underline">
            Terms of Service
          </Link>
          .
        </p>
      </section>

      <section className="rounded-[12px] border border-white/10 bg-[#1A1919] p-5 space-y-1">
        <h2 className="text-[16px] font-semibold text-white">Contact</h2>
        <p className="text-[14px]">
          AppMarkit Privacy Team ·{' '}
          <a href="mailto:legal@appmarkit.com" className="text-[#FF7A00] underline">
            legal@appmarkit.com
          </a>{' '}
          ·{' '}
          <a
            href="mailto:posting@appmarkit.com"
            className="text-[#FF7A00] underline"
          >
            posting@appmarkit.com
          </a>{' '}
          ·{' '}
          <a
            href="mailto:support@appmarkit.com"
            className="text-[#FF7A00] underline"
          >
            support@appmarkit.com
          </a>
        </p>
      </section>
    </article>
  );
}
