import React from 'react';
import { Info } from 'lucide-react';
import { getDisclaimer } from '../data/i18n';
import type { LanguageCode } from '../db/types';

interface PrivacyNoticeProps {
  language?: LanguageCode;
  extraNote?: string;
  className?: string;
}

export const PrivacyNotice: React.FC<PrivacyNoticeProps> = ({
  language = 'en',
  extraNote,
  className = '',
}) => {
  return (
    <aside
      aria-label="Important health and privacy notice"
      className={`rounded-2xl border border-[#ded7c8] bg-[#f4efe5] p-3.5 text-xs leading-relaxed text-slate-700 dark:border-[#2c3f46] dark:bg-[#1a272c] dark:text-slate-300 ${className}`}
    >
      <div className="flex items-start gap-2.5">
        <Info className="h-4 w-4 shrink-0 mt-0.5 text-teal-700 dark:text-teal-300" aria-hidden="true" />
        <div className="space-y-1.5">
          <p>{getDisclaimer(language)}</p>
          {extraNote && <p className="text-slate-600 dark:text-slate-400">{extraNote}</p>}
        </div>
      </div>
    </aside>
  );
};
