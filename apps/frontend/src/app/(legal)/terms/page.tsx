import { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Terms of Service | AppMarkit Posting',
  description:
    'Terms of Service for AppMarkit Posting (post.appmarkit.com), social media scheduling workflows, and YouTube Terms of Service binding agreement.',
};

export default function PostingTermsPage() {
  return (
    <article className="space-y-8 text-[15px] leading-[1.7] text-white/80">
      <header className="space-y-2 pb-6 border-b border-white/10">
        <p className="text-[12px] font-semibold uppercase tracking-wider text-[#FF7A00]">
          AppMarkit Posting · post.appmarkit.com
        </p>
        <h1 className="text-[34px] font-bold tracking-[-0.02em] text-white">
          Terms of Service
        </h1>
        <p className="text-[14px] text-white/60">
          Effective Date: December 2026 · Operator: AppMarkit (appmarkit.com)
        </p>
      </header>

      <section className="space-y-3">
        <h2 className="text-[20px] font-bold text-white">
          1. Acceptance of Terms
        </h2>
        <p>
          By accessing <strong>AppMarkit Posting</strong> (
          <a
            href="https://post.appmarkit.com"
            className="text-[#FF7A00] underline"
          >
            https://post.appmarkit.com
          </a>
          ), you agree to these Terms of Service and the{' '}
          <Link href="/privacy" className="text-[#FF7A00] underline">
            Privacy Policy
          </Link>
          . You confirm you are at least 18 years old and authorized to manage
          the channels you connect.
        </p>
      </section>

      <section className="space-y-3">
        <h2 className="text-[20px] font-bold text-white">
          2. YouTube Terms &amp; Upstream Network Policies
        </h2>
        <ul className="list-disc pl-6 space-y-2">
          <li>
            <strong className="text-white">YouTube Terms of Service:</strong>{' '}
            By connecting a YouTube channel or publishing content via AppMarkit
            Posting, you agree to be bound by the{' '}
            <a
              href="https://www.youtube.com/t/terms"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#FF7A00] underline"
            >
              YouTube Terms of Service
            </a>{' '}
            and acknowledge the{' '}
            <a
              href="https://policies.google.com/privacy"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#FF7A00] underline"
            >
              Google Privacy Policy
            </a>
            .
          </li>
          <li>
            <strong className="text-white">Connected Networks:</strong> When
            connecting Meta (Facebook, Instagram, Threads), LinkedIn, X, TikTok,
            Pinterest, or Reddit, you remain responsible for complying with each
            network&apos;s acceptable use and developer policies.
          </li>
        </ul>
      </section>

      <section className="space-y-3">
        <h2 className="text-[20px] font-bold text-white">
          3. Content Ownership, Acceptable Use &amp; Software License
        </h2>
        <ul className="list-disc pl-6 space-y-2">
          <li>
            You retain full ownership of all media, captions, videos, and
            thumbnails uploaded to your workspace and bear sole responsibility
            for published content.
          </li>
          <li>
            Automated spam, unauthorized scraping, or deceptive coordination is
            strictly prohibited and results in immediate workspace suspension.
          </li>
          <li>
            AppMarkit Posting builds upon open-source software licensed under
            GNU AGPL-3.0 (source:{' '}
            <a
              href="https://github.com/sagaargroups/appmarkit-posting"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#FF7A00] underline"
            >
              github.com/sagaargroups/appmarkit-posting
            </a>
            ).
          </li>
        </ul>
      </section>

      <section className="rounded-[12px] border border-white/10 bg-[#1A1919] p-5 space-y-1">
        <h2 className="text-[16px] font-semibold text-white">Legal Contact</h2>
        <p className="text-[14px]">
          Operated by AppMarkit ·{' '}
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
          <Link href="/data-deletion" className="text-[#FF7A00] underline">
            Data Deletion Instructions
          </Link>
        </p>
      </section>
    </article>
  );
}
