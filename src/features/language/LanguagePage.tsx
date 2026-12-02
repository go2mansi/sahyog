import React from 'react';
import { Check, Globe } from 'lucide-react';
import { useApp } from '../../app/AppContext';
import { LANGUAGE_OPTIONS, FALLBACK_BANNER_TEXT, isFallbackLanguage } from '../../data/i18n';
import { Badge } from '../../components/Badge';
import { Card } from '../../components/Card';
import { SectionHeader } from '../../components/SectionHeader';

export const LanguagePage: React.FC = () => {
  const { language, setLanguage } = useApp();

  return (
    <div className="space-y-5">
      <SectionHeader
        title="Choose your language"
        subtitle="Your selection is saved privately on this device and works offline."
      />

      {isFallbackLanguage(language) && (
        <Card tone="sand" className="text-sm text-amber-950 dark:text-amber-100">
          {FALLBACK_BANNER_TEXT}
        </Card>
      )}

      <div className="space-y-3" role="radiogroup" aria-label="App language">
        {LANGUAGE_OPTIONS.map((option) => {
          const selected = language === option.code;
          const isLive = option.status === 'Live';

          return (
            <button
              key={option.code}
              type="button"
              role="radio"
              aria-checked={selected}
              onClick={() => void setLanguage(option.code)}
              className={`w-full rounded-2xl border p-4 text-left transition-colors min-h-[76px] cursor-pointer ${
                selected
                  ? 'border-teal-600 bg-teal-50/70 dark:border-teal-400 dark:bg-teal-950/40'
                  : 'border-[#e4ded3] bg-white hover:bg-[#faf8f4] dark:border-[#293b42] dark:bg-[#162226] dark:hover:bg-[#1c2b30]'
              }`}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-base font-semibold text-slate-900 dark:text-slate-100">
                      {option.name}
                    </span>
                    <span className="text-sm text-slate-600 dark:text-slate-300">
                      ({option.nativeName})
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                    {option.description}
                  </p>
                </div>

                <div className="flex flex-col items-end gap-2 shrink-0">
                  <Badge tone={isLive ? 'teal' : 'amber'}>{option.status}</Badge>
                  {selected && (
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-teal-800 dark:text-teal-300">
                      <Check className="h-4 w-4" aria-hidden="true" />
                      Selected
                    </span>
                  )}
                </div>
              </div>
            </button>
          );
        })}
      </div>

      <Card tone="sand" className="flex items-start gap-3 text-xs text-slate-700 dark:text-slate-300">
        <Globe className="h-4 w-4 shrink-0 mt-0.5 text-teal-800 dark:text-teal-300" aria-hidden="true" />
        <p className="leading-relaxed">
          Regional Uttarakhand language packs (Garhwali and Kumaoni) require careful review by native speakers and local clinicians so sensitive health terms remain respectful and accurate.
        </p>
      </Card>
    </div>
  );
};
