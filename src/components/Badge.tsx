import React from 'react';

type BadgeTone = 'neutral' | 'teal' | 'sand' | 'indigo' | 'amber';

interface BadgeProps {
  tone?: BadgeTone;
  children: React.ReactNode;
  className?: string;
}

const TONE_MAP: Record<BadgeTone, string> = {
  neutral:
    'bg-[#F2EFE7] text-[#26332E] border-[#DDD7C8] dark:bg-[#1B2F27] dark:text-[#D5E3DC] dark:border-[#2C4A3F]',
  teal:
    'bg-[#D9EBDD] text-[#12372A] border-[#B4D5BC] dark:bg-[#1A3B2F] dark:text-[#D9EBDD] dark:border-[#2E624F]',
  sand:
    'bg-[#F4E9D5] text-[#4E3B1F] border-[#E3CFA9] dark:bg-[#2E271C] dark:text-[#F4E9D5] dark:border-[#4D3F2A]',
  indigo:
    'bg-[#DCEFF7] text-[#12372A] border-[#AED9EE] dark:bg-[#152E3B] dark:text-[#DCEFF7] dark:border-[#26566D]',
  amber:
    'bg-[#FDF1DC] text-[#5B3D0E] border-[#E6A84A] dark:bg-[#332713] dark:text-[#F6D59B] dark:border-[#7B5A23]',
};

export const Badge: React.FC<BadgeProps> = ({
  tone = 'neutral',
  children,
  className = '',
}) => {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-xs font-medium whitespace-nowrap shrink-0 ${TONE_MAP[tone]} ${className}`}
    >
      {children}
    </span>
  );
};
