import { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Cookie Policy | AppMarkit Posting',
  description:
    'Disclosure of strictly necessary session, organization selection, and language preference cookies used by AppMarkit Posting.',
  alternates: { canonical: 'https://post.appmarkit.com/cookies' },
};

export default function PostingCookiesPage() {
  return (
    <main className="max-w-4xl mx-auto px-5 py-12">
      <article className="space-y-8 text-[15px] leading-[1.75] text-white/80">
        <header className="space-y-2 pb-6 border-b border-white/10">
          <p className="text-[12px] font-semibold uppercase tracking-wider text-[#FF7A00]">
            AppMarkit Posting · post.appmarkit.com
          </p>
          <h1 className="text-[34px] font-bold tracking-[-0.02em] text-white">
            Cookie Policy
          </h1>
          <p className="text-[14px] text-white/60">
            Last Updated: December 2026 · Controller: AppMarkit (appmarkit.com)
          </p>
        </header>

        <section className="space-y-3">
          <h2 className="text-[20px] font-bold text-white">1. Essential Cookies Only</h2>
          <p>
            AppMarkit Posting uses strictly necessary HTTP cookies and browser storage
            solely to keep your workspace session authenticated, remember your selected
            organization, and preserve your interface language.
          </p>
          <ul className="list-disc pl-6 space-y-2">
            <li>
              <strong className="text-white">
                <code>auth</code> (Strictly Necessary):
              </strong>{' '}
              HttpOnly, Secure session cookie maintaining authenticated workspace access.
            </li>
            <li>
              <strong className="text-white">
                <code>showorg</code> (Strictly Necessary):
              </strong>{' '}
              Remembers which brand workspace you currently have selected when switching
              organizations.
            </li>
            <li>
              <strong className="text-white">
                <code>i18next</code> / Language Cookie (Preference):
              </strong>{' '}
              Stores your chosen dashboard locale.
            </li>
          </ul>
        </section>

        <section className="space-y-3">
          <h2 className="text-[20px] font-bold text-white">
            2. No Third-Party Ad Tracking
          </h2>
          <p>
            We do not use behavioral advertising cookies or sell browsing profiles to ad
            networks. Learn more in our{' '}
            <Link href="/privacy" className="text-[#FF7A00] underline">
              Privacy Policy
            </Link>
            .
          </p>
        </section>
      </article>
    </main>
  );
}
