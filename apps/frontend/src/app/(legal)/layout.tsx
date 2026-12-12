import '../global.scss';
import { ReactNode } from 'react';
import clsx from 'clsx';
import Link from 'next/link';
import { jakartaSans } from '@gitroom/frontend/fonts/plus-jakarta-sans/plus.jakarta.sans.font';

export const dynamic = 'force-dynamic';

export default function LegalLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
      </head>
      <body
        className={clsx(
          jakartaSans.className,
          'dark min-h-screen bg-[#0E0E0E] text-white antialiased flex flex-col'
        )}
      >
        <header className="sticky top-0 z-40 border-b border-white/10 bg-[#111111]/90 backdrop-blur-md">
          <div className="max-w-6xl mx-auto px-5 h-[68px] flex items-center justify-between gap-4">
            <Link
              href="/"
              className="inline-flex items-center gap-[10px] text-white hover:opacity-90 transition-opacity shrink-0"
            >
              <img
                src="/logo.svg"
                alt="AppMarkit Posting"
                width={32}
                height={32}
                className="w-[32px] h-[32px]"
              />
              <span className="text-[17px] font-bold tracking-[-0.02em]">
                AppMarkit <span className="text-[#FF7A00]">Posting</span>
              </span>
            </Link>

            <nav className="hidden md:flex items-center gap-6 text-[13px] font-medium text-white/75">
              <Link href="/#features" className="hover:text-white transition-colors">
                Features
              </Link>
              <Link href="/#platforms" className="hover:text-white transition-colors">
                Platforms
              </Link>
              <Link href="/privacy" className="hover:text-white transition-colors">
                Privacy
              </Link>
              <Link href="/terms" className="hover:text-white transition-colors">
                Terms
              </Link>
              <Link href="/data-deletion" className="hover:text-white transition-colors">
                Data Deletion
              </Link>
            </nav>

            <div className="flex items-center gap-3 shrink-0">
              <Link
                href="/auth/login"
                className="text-[13px] font-medium text-white/85 hover:text-white px-3 py-2 transition-colors"
              >
                Sign In
              </Link>
              <Link
                href="/auth"
                className="text-[13px] font-semibold bg-[#FF7A00] hover:bg-[#e56d00] text-white px-4 py-2 rounded-[8px] transition-colors"
              >
                Get Started
              </Link>
            </div>
          </div>
        </header>

        <div className="flex-1">{children}</div>

        <footer className="border-t border-white/10 bg-[#111111] py-10 text-[13px] text-white/60">
          <div className="max-w-6xl mx-auto px-5 grid grid-cols-1 md:grid-cols-4 gap-8 pb-8 border-b border-white/10">
            <div className="space-y-3 md:col-span-2">
              <Link href="/" className="inline-flex items-center gap-2.5 text-white">
                <img src="/logo.svg" alt="AppMarkit Posting" width={28} height={28} />
                <span className="text-[16px] font-bold tracking-[-0.02em]">
                  AppMarkit <span className="text-[#FF7A00]">Posting</span>
                </span>
              </Link>
              <p className="text-[13px] text-white/55 max-w-md leading-relaxed">
                Open-source social media scheduling, AI publishing, team approvals, and analytics workspace operated by{' '}
                <a href="https://appmarkit.com" className="text-white/80 underline hover:text-white">
                  AppMarkit
                </a>
                .
              </p>
            </div>

            <div className="space-y-2.5">
              <div className="text-[12px] font-semibold uppercase tracking-wider text-white">
                Product
              </div>
              <ul className="space-y-2">
                <li><Link href="/#features" className="hover:text-white">Features</Link></li>
                <li><Link href="/#platforms" className="hover:text-white">Supported Platforms</Link></li>
                <li><Link href="/#security" className="hover:text-white">OAuth Security</Link></li>
                <li><Link href="/auth/login" className="hover:text-white">Workspace Login</Link></li>
                <li>
                  <a
                    href="https://github.com/sagaargroups/appmarkit-posting"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white"
                  >
                    Source (GNU AGPL-3.0)
                  </a>
                </li>
              </ul>
            </div>

            <div className="space-y-2.5">
              <div className="text-[12px] font-semibold uppercase tracking-wider text-white">
                Legal &amp; Support
              </div>
              <ul className="space-y-2">
                <li><Link href="/privacy" className="hover:text-white">Privacy Policy</Link></li>
                <li><Link href="/terms" className="hover:text-white">Terms of Service</Link></li>
                <li><Link href="/data-deletion" className="hover:text-white">Data Deletion</Link></li>
                <li><Link href="/cookies" className="hover:text-white">Cookie Policy</Link></li>
                <li><a href="mailto:posting@appmarkit.com" className="hover:text-white">posting@appmarkit.com</a></li>
              </ul>
            </div>
          </div>

          <div className="max-w-6xl mx-auto px-5 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-[12px] text-white/45">
            <span>© {new Date().getFullYear()} AppMarkit Posting. Licensed under GNU AGPL-3.0.</span>
            <span>Support: <a href="mailto:support@appmarkit.com" className="underline hover:text-white/75">support@appmarkit.com</a> · Legal: <a href="mailto:legal@appmarkit.com" className="underline hover:text-white/75">legal@appmarkit.com</a></span>
          </div>
        </footer>
      </body>
    </html>
  );
}
