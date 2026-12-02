import React from 'react';

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  tone?: 'default' | 'sand' | 'teal' | 'indigo' | 'glacier' | 'pine';
  padded?: boolean;
}

const TONE_CLASSES = {
  default:
    'bg-white dark:bg-[#13241E] border border-[#E2DDD0] dark:border-[#27443A]',
  sand:
    'bg-[#F4E9D5]/75 dark:bg-[#1D2B24] border border-[#E5D5B8] dark:border-[#32463B]',
  teal:
    'bg-[#D9EBDD]/65 dark:bg-[#163026] border border-[#BBD9C3] dark:border-[#2A5344]',
  indigo:
    'bg-[#DCEFF7]/80 dark:bg-[#142933] border border-[#B6DCEF] dark:border-[#264E60]',
  glacier:
    'bg-[#DCEFF7]/75 dark:bg-[#142933] border border-[#B6DCEF] dark:border-[#264E60]',
  pine:
    'bg-[#12372A] text-[#FAF9F4] border border-[#1F5B45] dark:bg-[#163D2F] dark:border-[#2E6F57]',
};

export const Card: React.FC<CardProps> = ({
  tone = 'default',
  padded = true,
  className = '',
  children,
  ...rest
}) => {
  return (
    <div
      className={`rounded-2xl ${TONE_CLASSES[tone]} ${padded ? 'p-4 sm:p-5' : ''} ${className}`}
      {...rest}
    >
      {children}
    </div>
  );
};
