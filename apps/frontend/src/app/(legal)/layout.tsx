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
          'dark min-h-screen bg-[#0E0E0E] text-white antialiased'
        )}
      >
        <header className="border-b border-white/10 bg-[#141414]">
          <div className="max-w-4xl mx-auto px-5 h-[68px] flex items-center justify-between gap-4">
            <Link
              href="/auth/login"
              className="inline-flex items-center gap-[10px] text-white hover:opacity-90 transition-opacity"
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
            <nav className="flex items-center gap-5 text-[13px] text-white/75">
              <Link href="/privacy" className="hover:text-white transition-colors">
                Privacy
              </Link>
              <Link href="/terms" className="hover:text-white transition-colors">
                Terms
              </Link>
              <Link
                href="/data-deletion"
                className="hover:text-white transition-colors"
              >
                Data Deletion
              </Link>
              <a
                href="https://appmarkit.com/posting"
                className="text-[#FF7A00] hover:underline font-medium"
              >
                Product Info
              </a>
            </nav>
          </div>
        </header>

        <main className="max-w-4xl mx-auto px-5 py-12">{children}</main>

        <footer className="border-t border-white/10 py-8 text-center text-[12px] text-white/55">
          <div className="max-w-4xl mx-auto px-5 flex flex-col sm:flex-row items-center justify-between gap-3">
            <span>
              AppMarkit Posting · Operated by{' '}
              <a
                href="https://appmarkit.com"
                className="text-white/80 underline hover:text-white"
              >
                AppMarkit
              </a>
            </span>
            <div className="flex flex-wrap items-center gap-4">
              <Link href="/privacy" className="hover:text-white">
                Privacy Policy
              </Link>
              <Link href="/terms" className="hover:text-white">
                Terms of Service
              </Link>
              <Link href="/data-deletion" className="hover:text-white">
                Data Deletion
              </Link>
              <a href="mailto:support@appmarkit.com" className="hover:text-white">
                support@appmarkit.com
              </a>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
