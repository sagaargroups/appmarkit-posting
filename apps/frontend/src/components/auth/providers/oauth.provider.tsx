'use client';

import { useCallback } from 'react';
import { useFetch } from '@gitroom/helpers/utils/custom.fetch';
import { useVariables } from '@gitroom/react/helpers/variable.context';
import { useT } from '@gitroom/react/translation/get.transation.service.client';

export const OauthProvider = () => {
  const fetch = useFetch();
  const { oauthLogoUrl, oauthDisplayName } = useVariables();
  const t = useT();

  const gotoLogin = useCallback(async () => {
    try {
      const response = await fetch('/auth/oauth/GENERIC');
      if (!response.ok) {
        throw new Error(`Login link request failed with status ${response.status}`);
      }
      const link = await response.text();
      window.location.href = link;
    } catch (error) {
      console.error('Failed to get AppMarkit oauth login link:', error);
    }
  }, [fetch]);

  const providerLabel = oauthDisplayName || 'AppMarkit';

  return (
    <button
      type="button"
      onClick={gotoLogin}
      className="cursor-pointer w-full h-[46px] rounded-[8px] flex justify-center items-center gap-[10px] font-semibold text-sm text-white bg-[#09090B] hover:bg-[#141418] border border-[#FF6B00]/50 shadow-lg shadow-[#FF6B00]/10 transition-all"
    >
      {oauthLogoUrl ? (
        <img
          src={oauthLogoUrl}
          alt={providerLabel}
          width={24}
          height={24}
          className="rounded-[5px] object-contain"
        />
      ) : (
        <svg viewBox="0 0 512 512" className="w-6 h-6 shrink-0" aria-hidden="true">
          <rect x="24" y="24" width="464" height="464" rx="108" fill="#09090B" stroke="#27272A" strokeWidth="14" />
          <path d="M258 124 L374 374" stroke="#EA580C" strokeWidth="56" strokeLinecap="round" />
          <path d="M254 124 L138 374" stroke="#FF6B00" strokeWidth="56" strokeLinecap="round" />
          <path d="M188 286 H312" stroke="#FB923C" strokeWidth="48" strokeLinecap="round" />
        </svg>
      )}
      <span>
        {t('continue_with', 'Continue with')} {providerLabel}
      </span>
    </button>
  );
};
