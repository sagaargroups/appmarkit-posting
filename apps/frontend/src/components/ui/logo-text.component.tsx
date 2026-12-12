import React from 'react';

export const LogoTextComponent = () => {
  return (
    <div className="inline-flex items-center gap-[12px] select-none text-current">
      <img
        src="/logo.svg"
        alt="AppMarkit Posting"
        width={40}
        height={40}
        className="w-[40px] h-[40px] shrink-0"
      />
      <div className="flex flex-col leading-tight">
        <span className="text-[22px] font-bold tracking-[-0.02em] whitespace-nowrap">
          AppMarkit <span className="text-[#FF7A00]">Posting</span>
        </span>
        <span className="text-[11px] font-medium opacity-60 tracking-[0.02em]">
          Social Publishing Workspace by AppMarkit
        </span>
      </div>
    </div>
  );
};
