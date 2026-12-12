import { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Terms of Service | AppMarkit Posting',
  description:
    'Terms of Service governing workspaces, scheduled publishing, API/MCP usage, content ownership, YouTube API terms compliance, and GNU AGPL-3.0 licensing for AppMarkit Posting.',
  alternates: { canonical: 'https://post.appmarkit.com/terms' },
};

export default function PostingTermsPage() {
  return (
    <main className="max-w-4xl mx-auto px-5 py-12">
      <article className="space-y-8 text-[15px] leading-[1.75] text-white/80">
        <header className="space-y-2 pb-6 border-b border-white/10">
          <p className="text-[12px] font-semibold uppercase tracking-wider text-[#FF7A00]">
            AppMarkit Posting · post.appmarkit.com
          </p>
          <h1 className="text-[34px] font-bold tracking-[-0.02em] text-white">
            Terms of Service
          </h1>
          <p className="text-[14px] text-white/60">
            Last Updated: December 2026 · Operator: AppMarkit (appmarkit.com)
          </p>
        </header>

        <section className="space-y-3">
          <h2 className="text-[20px] font-bold text-white">1. Acceptance &amp; Eligibility</h2>
          <p>
            These Terms of Service (&ldquo;Terms&rdquo;) govern your access to and use
            of <strong>AppMarkit Posting</strong> (
            <Link href="/" className="text-[#FF7A00] underline">
              https://post.appmarkit.com
            </Link>
            ), operated by{' '}
            <a href="https://appmarkit.com" className="text-[#FF7A00] underline">
              AppMarkit
            </a>
            . By creating an account or connecting social channels, you confirm you are
            at least 18 years old, authorized to act for your workspace or brand, and
            agree to these Terms and our{' '}
            <Link href="/privacy" className="text-[#FF7A00] underline">
              Privacy Policy
            </Link>
            .
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-[20px] font-bold text-white">
            2. Accounts, Workspaces &amp; Security
          </h2>
          <ul className="list-disc pl-6 space-y-2">
            <li>
              You are responsible for safeguarding workspace credentials, API keys, and
              team invitations issued inside your organization.
            </li>
            <li>
              You represent that you hold valid authority to connect and manage every
              social account or page linked to your workspace.
            </li>
            <li>
              Notify{' '}
              <a href="mailto:security@appmarkit.com" className="text-[#FF7A00] underline">
                security@appmarkit.com
              </a>{' '}
              immediately if you suspect unauthorized access.
            </li>
          </ul>
        </section>

        <section className="space-y-3">
          <h2 className="text-[20px] font-bold text-white">
            3. Acceptable Use &amp; Connected Platform Terms
          </h2>
          <ul className="list-disc pl-6 space-y-2">
            <li>
              Automated spam, deceptive coordinated behavior, credential stuffing,
              unauthorized scraping, or rate-limit circumvention is strictly prohibited.
            </li>
            <li>
              <strong className="text-white">YouTube &amp; Google APIs:</strong> By
              connecting a YouTube channel or publishing content via AppMarkit Posting,
              you agree to be bound by the{' '}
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
              <strong className="text-white">Other Networks:</strong> You remain solely
              responsible for ensuring your posts and media comply with Meta, LinkedIn,
              X, TikTok, Pinterest, Reddit, Bluesky, and community platform rules.
            </li>
          </ul>
        </section>

        <section className="space-y-3">
          <h2 className="text-[20px] font-bold text-white">
            4. Content Ownership &amp; License to Operate
          </h2>
          <p>
            You retain 100% ownership and intellectual property rights in all videos,
            images, captions, and drafts you upload or schedule. You grant AppMarkit a
            limited, revocable technical license solely to process, store, format, and
            transmit that content to the specific channels and preview recipients you
            authorize.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-[20px] font-bold text-white">
            5. Public API, CLI &amp; MCP Automation
          </h2>
          <p>
            Workspaces with Public API, CLI, or MCP access must follow documented rate
            limits and keep tokens confidential. We may throttle or suspend API keys
            that degrade upstream platform quotas or service stability.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-[20px] font-bold text-white">
            6. Open-Source Software Notice (GNU AGPL-3.0)
          </h2>
          <p>
            AppMarkit Posting builds upon open-source software licensed under the GNU
            Affero General Public License v3.0 (GNU AGPL-3.0). Complete source code is
            publicly available at{' '}
            <a
              href="https://github.com/sagaargroups/appmarkit-posting"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#FF7A00] underline"
            >
              github.com/sagaargroups/appmarkit-posting
            </a>
            .
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="text-[20px] font-bold text-white">
            7. Termination &amp; Disclaimers
          </h2>
          <p>
            You may disconnect channels or delete your workspace at any time under{' '}
            <Link href="/data-deletion" className="text-[#FF7A00] underline">
              Data Deletion
            </Link>
            . The service is provided on an &ldquo;as-available&rdquo; basis without
            guarantee against upstream third-party social network outages or API
            deprecation.
          </p>
        </section>

        <section className="rounded-[12px] border border-white/10 bg-[#1A1919] p-5 space-y-2">
          <h2 className="text-[16px] font-semibold text-white">8. Legal Contact</h2>
          <p className="text-[14px]">
            Operated by AppMarkit ·{' '}
            <a href="mailto:legal@appmarkit.com" className="text-[#FF7A00] underline">
              legal@appmarkit.com
            </a>{' '}
            ·{' '}
            <a href="mailto:posting@appmarkit.com" className="text-[#FF7A00] underline">
              posting@appmarkit.com
            </a>{' '}
            ·{' '}
            <Link href="/privacy" className="text-[#FF7A00] underline">
              Privacy Policy
            </Link>{' '}
            ·{' '}
            <Link href="/data-deletion" className="text-[#FF7A00] underline">
              Data Deletion
            </Link>
          </p>
        </section>
      </article>
    </main>
  );
}
