import { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Data Deletion Instructions | AppMarkit Posting',
  description:
    'Instructions for disconnecting social channels, revoking OAuth tokens, and permanently erasing data from AppMarkit Posting.',
};

export default function PostingDataDeletionPage() {
  return (
    <article className="space-y-8 text-[15px] leading-[1.7] text-white/80">
      <header className="space-y-2 pb-6 border-b border-white/10">
        <p className="text-[12px] font-semibold uppercase tracking-wider text-[#FF7A00]">
          AppMarkit Posting · post.appmarkit.com
        </p>
        <h1 className="text-[34px] font-bold tracking-[-0.02em] text-white">
          Data Deletion Instructions
        </h1>
        <p className="text-[14px] text-white/60">
          Disconnect connected accounts, revoke OAuth permissions, and erase
          stored workspace data.
        </p>
      </header>

      <section className="space-y-3">
        <h2 className="text-[20px] font-bold text-white">
          1. Disconnect Channels or Delete Account In-App
        </h2>
        <ol className="list-decimal pl-6 space-y-2">
          <li>
            Sign in at{' '}
            <Link href="/auth/login" className="text-[#FF7A00] underline">
              https://post.appmarkit.com
            </Link>
            .
          </li>
          <li>
            To remove a single channel (YouTube, Facebook, Instagram, LinkedIn,
            X, TikTok), open <strong>Channels</strong>, select the channel
            menu, and click <strong>Delete Channel</strong>. Stored OAuth tokens
            and scheduled sync jobs are purged immediately.
          </li>
          <li>
            To erase your entire account, go to{' '}
            <strong>Settings &gt; Account &gt; Delete Account</strong>.
          </li>
        </ol>
      </section>

      <section className="space-y-3">
        <h2 className="text-[20px] font-bold text-white">
          2. Revoke Permissions Directly on Platforms
        </h2>
        <ul className="list-disc pl-6 space-y-2">
          <li>
            <strong className="text-white">Google &amp; YouTube:</strong> Open{' '}
            <a
              href="https://myaccount.google.com/permissions"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#FF7A00] underline"
            >
              https://myaccount.google.com/permissions
            </a>
            , select <strong>AppMarkit Posting</strong>, and choose{' '}
            <strong>Remove Access</strong>.
          </li>
          <li>
            <strong className="text-white">
              Meta (Facebook, Instagram &amp; Threads):
            </strong>{' '}
            Open Facebook{' '}
            <strong>
              Settings &amp; Privacy &gt; Settings &gt; Security and Login &gt;
              Business Integrations
            </strong>
            , choose <strong>AppMarkit Posting</strong> (App ID:{' '}
            <code>2050497418997108</code>), and click <strong>Remove</strong>.
          </li>
          <li>
            <strong className="text-white">LinkedIn, X &amp; TikTok:</strong>{' '}
            Revoke connected app access under each platform&apos;s security or
            permitted apps settings.
          </li>
        </ul>
      </section>

      <section className="rounded-[12px] border border-white/10 bg-[#1A1919] p-5 space-y-2">
        <h2 className="text-[16px] font-semibold text-white">
          3. Request Full Manual Erasure
        </h2>
        <p className="text-[14px]">
          Email{' '}
          <a
            href="mailto:support@appmarkit.com"
            className="text-[#FF7A00] underline"
          >
            support@appmarkit.com
          </a>{' '}
          or{' '}
          <a href="mailto:legal@appmarkit.com" className="text-[#FF7A00] underline">
            legal@appmarkit.com
          </a>{' '}
          with the subject <strong>&ldquo;Data Deletion Request&rdquo;</strong>{' '}
          and your workspace email. Permanent erasure is completed within 7
          business days. See also:{' '}
          <Link href="/privacy" className="text-[#FF7A00] underline">
            Privacy Policy
          </Link>{' '}
          ·{' '}
          <Link href="/terms" className="text-[#FF7A00] underline">
            Terms of Service
          </Link>
          .
        </p>
      </section>
    </article>
  );
}
