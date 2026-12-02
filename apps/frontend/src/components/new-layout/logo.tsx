import React, { FC } from 'react';

export const Logo: FC<{ isDark?: boolean }> = () => {
  return (
    <img
      src="/logo.svg"
      alt="AppMarkit Posting"
      width={56}
      height={56}
      className="mt-[8px] w-[56px] h-[56px] min-w-[56px] min-h-[56px] shrink-0 object-contain select-none"
    />
  );
};
