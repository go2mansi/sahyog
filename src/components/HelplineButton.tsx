import React from 'react';
import { PhoneCall } from 'lucide-react';
import { recordLocalMetric } from '../db/db';

interface HelplineButtonProps {
  number: '112' | '14446' | '14416' | '1933';
  title: string;
  subtitle: string;
  tone?: 'teal' | 'indigo' | 'sand' | 'saffron';
  className?: string;
}

const TONE_STYLES = {
  teal: 'bg-[#1F5B45] hover:bg-[#12372A] text-[#FAF9F4] dark:bg-[#2F7D60] dark:hover:bg-[#3A9473] dark:text-[#FAF9F4]',
  indigo: 'bg-[#12372A] hover:bg-[#0D281E] text-[#FAF9F4] dark:bg-[#8CC9E8] dark:hover:bg-[#A6D7EF] dark:text-[#12372A]',
  saffron: 'bg-[#E6A84A] hover:bg-[#D89738] text-[#12372A]',
  sand: 'bg-[#F4E9D5] hover:bg-[#EAD9BC] text-[#26332E] border border-[#DEC9A6] dark:bg-[#1E3129] dark:hover:bg-[#274036] dark:text-[#ECF3EE] dark:border-[#325144]',
};

export const HelplineButton: React.FC<HelplineButtonProps> = ({
  number,
  title,
  subtitle,
  tone = 'teal',
  className = '',
}) => {
  const handleClick = () => {
    void recordLocalMetric('helpline_opened', number);
  };

  return (
    <a
      href={`tel:${number}`}
      onClick={handleClick}
      aria-label={`Call ${number} — ${title}`}
      className={`flex items-center justify-between gap-3 rounded-2xl px-4 py-3.5 min-h-[56px] transition-colors duration-150 ${TONE_STYLES[tone]} ${className}`}
    >
      <div className="min-w-0 text-left">
        <div className="text-base font-semibold leading-snug">
          Call {number} — {title}
        </div>
        <div className="text-xs opacity-90 mt-0.5 leading-snug">{subtitle}</div>
      </div>
      <span
        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-black/10 dark:bg-black/20"
        aria-hidden="true"
      >
        <PhoneCall className="h-5 w-5" />
      </span>
    </a>
  );
};
