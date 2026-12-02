import React, { FC } from 'react';

export const Logo: FC<{ isDark?: boolean }> = () => {
  return (
    <div className="inline-flex items-center gap-[10px] select-none text-current">
      <img
        src="/logo.svg"
        alt="AppMarkit Posting"
        width={34}
        height={34}
        className="w-[34px] h-[34px] shrink-0"
      />
      <div className="flex flex-col leading-none">
        <span className="text-[17px] font-bold tracking-[-0.02em] whitespace-nowrap">
          AppMarkit <span className="text-[#FF7A00]">Posting</span>
        </span>
      </div>
    </div>
  );
};
