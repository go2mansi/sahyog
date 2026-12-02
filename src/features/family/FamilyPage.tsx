import React from 'react';
import { Link } from 'react-router-dom';
import { HeartHandshake, MessageCircle, ShieldCheck } from 'lucide-react';
import { FAMILY_SUPPORT_CARDS } from '../../data/jeevanSetuData';
import { useApp } from '../../app/AppContext';
import { Card } from '../../components/Card';
import { Button } from '../../components/Button';
import { HelplineButton } from '../../components/HelplineButton';
import { SectionHeader } from '../../components/SectionHeader';
import { PrivacyNotice } from '../../components/PrivacyNotice';

const CONVERSATION_STARTERS = [
  {
    insteadOf: '“Why can’t you just stop? Look what you are doing to the family.”',
    trySaying: '“I care about you and I noticed you have been carrying a lot lately. Would you like to talk, or explore support together?”',
  },
  {
    insteadOf: '“Show me your phone right now so I know you are not hiding anything.”',
    trySaying: '“I respect your privacy. Let me know what kind of check-in feels helpful to you this week.”',
  },
  {
    insteadOf: '“One slip means everything is ruined.”',
    trySaying: '“Recovery has bumps. What helped you get through hard evenings earlier, and how can I back you up tonight?”',
  },
];

export const FamilyPage: React.FC = () => {
  const { language } = useApp();

  return (
    <div className="space-y-5">
      <SectionHeader
        title="Family Learning Corner"
        subtitle="Practical, non-shaming guidance for parents, siblings, and friends supporting a loved one in Uttarakhand."
      />

      <div className="space-y-3">
        {FAMILY_SUPPORT_CARDS.map((card) => (
          <Card key={card.title} tone="teal" className="space-y-1.5">
            <div className="flex items-center gap-2">
              <HeartHandshake className="h-4 w-4 text-teal-800 dark:text-teal-300 shrink-0" aria-hidden="true" />
              <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
                {card.title}
              </h2>
            </div>
            <p className="text-sm text-slate-700 dark:text-slate-200 leading-relaxed">
              {card.summary}
            </p>
            <p className="text-xs text-teal-900 dark:text-teal-300 pt-1">
              Helpful step: {card.tip}
            </p>
          </Card>
        ))}
      </div>

      <Card className="space-y-3.5">
        <div className="flex items-center gap-2">
          <MessageCircle className="h-4 w-4 text-indigo-700 dark:text-indigo-300" aria-hidden="true" />
          <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
            Calm conversation shifts
          </h2>
        </div>

        <div className="space-y-3">
          {CONVERSATION_STARTERS.map((item) => (
            <div
              key={item.insteadOf}
              className="rounded-xl border border-[#e4ded3] bg-[#faf8f4] p-3.5 space-y-2 text-xs dark:border-slate-700 dark:bg-slate-900/60"
            >
              <p className="text-slate-500 dark:text-slate-400">
                <span className="font-semibold">Instead of: </span>
                {item.insteadOf}
              </p>
              <p className="text-slate-900 dark:text-slate-100 leading-relaxed">
                <span className="font-semibold text-teal-800 dark:text-teal-300">Try saying: </span>
                {item.trySaying}
              </p>
            </div>
          ))}
        </div>
      </Card>

      <Card tone="sand" className="space-y-3">
        <div className="flex items-center gap-2">
          <ShieldCheck className="h-4 w-4 text-teal-800 dark:text-teal-300" aria-hidden="true" />
          <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
            Families can call helplines too
          </h2>
        </div>
        <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
          You do not have to wait for someone else to ask for help before speaking with a counsellor yourself. Caregiver fatigue is real, and confidential guidance is free.
        </p>
        <div className="space-y-2.5">
          <HelplineButton
            number="14446"
            title="National De-addiction Helpline"
            subtitle="Family guidance on treatment options and calm communication"
            tone="teal"
          />
          <HelplineButton
            number="14416"
            title="Tele-MANAS Support"
            subtitle="24/7 mental health support for caregivers and families"
            tone="indigo"
          />
        </div>
        <Link to="/finder" className="block">
          <Button variant="outline" fullWidth>
            Explore family-friendly clinics (DEMO DATA)
          </Button>
        </Link>
      </Card>

      <PrivacyNotice language={language} />
    </div>
  );
};
