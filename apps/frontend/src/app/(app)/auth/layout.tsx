import { getT } from '@gitroom/react/translation/get.translation.service.backend';

export const dynamic = 'force-dynamic';
import { ReactNode } from 'react';
import loadDynamic from 'next/dynamic';
import { CapabilitiesComponent } from '@gitroom/frontend/components/auth/capabilities.component';
import { AttributionComponent } from '@gitroom/frontend/components/auth/attribution.component';
import { LogoTextComponent } from '@gitroom/frontend/components/ui/logo-text.component';
import Link from 'next/link';
import { MantineWrapper } from '@gitroom/react/helpers/mantine.wrapper';
import { Toaster } from '@gitroom/react/toaster/toaster';
const ReturnUrlComponent = loadDynamic(() => import('./return.url.component'));
export default async function AuthLayout({
  children,
}: {
  children: ReactNode;
}) {
  const t = await getT();

  return (
    <MantineWrapper>
      <Toaster />
      <div className="bg-[#0E0E0E] flex flex-1 p-[12px] gap-[12px] min-h-screen w-screen text-white">
        {/*<style>{`html, body {overflow-x: hidden;}`}</style>*/}
        <ReturnUrlComponent />
        <AttributionComponent />
        <div className="flex flex-col py-[40px] px-[20px] flex-1 lg:w-[600px] lg:flex-none rounded-[12px] text-white p-[12px] bg-[#1A1919]">
          <div className="w-full max-w-[440px] mx-auto justify-center gap-[20px] h-full flex flex-col text-white">
            <Link href="/" className="w-fit hover:opacity-90 transition-opacity">
              <LogoTextComponent />
            </Link>
            <div className="flex">{children}</div>
            <div className="text-[11px] text-white/50 flex flex-wrap items-center gap-x-[10px] gap-y-[4px] pt-[4px]">
              <Link href="/" className="underline hover:text-white/80">
                AppMarkit Posting
              </Link>
              <span>·</span>
              <a
                href="https://github.com/sagaargroups/appmarkit-posting"
                target="_blank"
                rel="noopener noreferrer"
                className="underline hover:text-white/80"
              >
                Open Source (GNU AGPL-3.0)
              </a>
              <span>·</span>
              <Link
                href="/privacy"
                className="underline hover:text-white/80"
              >
                Privacy
              </Link>
              <span>·</span>
              <Link
                href="/terms"
                className="underline hover:text-white/80"
              >
                Terms
              </Link>
              <span>·</span>
              <Link
                href="/data-deletion"
                className="underline hover:text-white/80"
              >
                Data Deletion
              </Link>
            </div>
          </div>
        </div>
        <div className="text-[34px] flex-1 pt-[88px] hidden lg:flex flex-col items-center">
          <div className="text-center px-[24px]">
            Publish, Schedule &amp;{' '}
            <span className="text-[#FF7A00]">Grow</span> Across Every Channel
            <div className="text-[15px] text-[#B8B8B8] mt-[10px] font-[400]">
              Built by AppMarkit for creators, brands, and marketing teams.
            </div>
          </div>
          <CapabilitiesComponent />
        </div>
      </div>
    </MantineWrapper>
  );
}
