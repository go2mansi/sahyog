import React, { useState } from 'react';
import { ArrowLeft, HeartHandshake, MessageSquare } from 'lucide-react';
import { HelplineButton } from './HelplineButton';
import { BreathingGuide } from './BreathingGuide';
import { Button } from './Button';
import { Card } from './Card';

interface CrisisScreenProps {
  onClose?: () => void;
  trustedPhone?: string;
  trustedName?: string;
  isOverlay?: boolean;
}

const GROUNDING_STEPS = [
  { count: '5', sense: 'things you can see around you right now' },
  { count: '4', sense: 'things you can hear in the room or outside' },
  { count: '3', sense: 'things you can gently touch or feel (chair, fabric, floor)' },
  { count: '2', sense: 'things you can smell nearby' },
  { count: '1', sense: 'thing you can taste, or one slow sip of water' },
];

export const CrisisScreen: React.FC<CrisisScreenProps> = ({
  onClose,
  trustedPhone = '',
  trustedName = 'trusted person',
  isOverlay = false,
}) => {
  const [phoneInput, setPhoneInput] = useState(trustedPhone);
  const [checkedSteps, setCheckedSteps] = useState<Record<string, boolean>>({});

  const smsBody = encodeURIComponent(
    'Hi, I am going through a difficult moment right now and could use someone to talk to or sit with me.'
  );
  const cleanedPhone = phoneInput.replace(/[^\d+]/g, '');
  const smsHref = cleanedPhone ? `sms:${cleanedPhone}?body=${smsBody}` : `sms:?body=${smsBody}`;

  const toggleStep = (count: string) => {
    setCheckedSteps((prev) => ({ ...prev, [count]: !prev[count] }));
  };

  const content = (
    <div className="space-y-5">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-xs font-semibold text-[#1F5B45] dark:text-[#8CC9E8]">
            Immediate calm support
          </p>
          <h1 className="mt-1 text-2xl font-semibold tracking-tight text-[#12372A] dark:text-[#FAF9F4] text-balance">
            You are not alone. Support is available.
          </h1>
          <p className="mt-1.5 text-sm text-[#26332E] dark:text-[#C5D8CE] leading-relaxed">
            In an emergency, call 112. For support, call 14446 or 14416. Calling opens your phone dialler directly — Sahyog never claims a call has been completed automatically.
          </p>
        </div>
        {onClose && (
          <Button variant="outline" onClick={onClose} aria-label="Return from crisis screen">
            <ArrowLeft className="h-4 w-4" />
            Back
          </Button>
        )}
      </div>

      <section aria-label="Immediate helplines" className="space-y-3">
        <HelplineButton
          number="112"
          title="Emergency Assistance (India)"
          subtitle="Immediate medical, overdose, or life-safety emergency response"
          tone="saffron"
        />
        <HelplineButton
          number="14446"
          title="National De-addiction Helpline"
          subtitle="Free, confidential substance-use counselling and referral support"
          tone="teal"
        />
        <HelplineButton
          number="14416"
          title="Tele-MANAS Mental Health Support"
          subtitle="24/7 free mental-health counselling in Hindi, English & regional languages"
          tone="indigo"
        />
      </section>

      <Card tone="sand">
        <div className="flex items-start gap-2.5">
          <MessageSquare className="h-5 w-5 text-[#1F5B45] dark:text-[#8CC9E8] shrink-0 mt-0.5" aria-hidden="true" />
          <div className="flex-1 space-y-3">
            <div>
              <h2 className="text-base font-semibold text-[#12372A] dark:text-[#FAF9F4]">
                Message a trusted contact (optional)
              </h2>
              <p className="mt-0.5 text-xs text-[#4D6159] dark:text-[#A9C2B6]">
                Opens your phone’s SMS app with a pre-filled message. Sahyog never accesses contacts or sends messages automatically.
              </p>
            </div>
            <div>
              <label
                htmlFor="crisis-contact-phone"
                className="block text-xs font-medium text-[#26332E] dark:text-[#D5E3DC]"
              >
                Optional phone number ({trustedName})
              </label>
              <input
                id="crisis-contact-phone"
                type="tel"
                inputMode="tel"
                value={phoneInput}
                onChange={(e) => setPhoneInput(e.target.value)}
                placeholder="Enter number or leave blank to pick in SMS app"
                className="mt-1 w-full min-h-[44px] rounded-xl border border-[#D5CEBF] bg-white px-3 py-2 text-sm text-[#26332E] dark:border-[#2C4A3F] dark:bg-[#13241E] dark:text-[#ECF3EE]"
              />
            </div>
            <a
              href={smsHref}
              className="inline-flex w-full min-h-[46px] items-center justify-center gap-2 rounded-xl border border-[#1F5B45] bg-white px-4 py-2.5 text-sm font-medium text-[#12372A] hover:bg-[#D9EBDD]/60 dark:border-[#8CC9E8] dark:bg-[#13241E] dark:text-[#DCEFF7]"
            >
              <HeartHandshake className="h-4 w-4" aria-hidden="true" />
              Open pre-filled SMS to trusted contact
            </a>
          </div>
        </div>
      </Card>

      <section aria-label="Breathing exercise">
        <h2 className="text-base font-semibold text-[#12372A] dark:text-[#FAF9F4] mb-2.5">
          Slow breathing pause
        </h2>
        <BreathingGuide />
      </section>

      <Card>
        <h2 className="text-base font-semibold text-[#12372A] dark:text-[#FAF9F4]">
          5-4-3-2-1 Grounding exercise
        </h2>
        <p className="mt-1 text-xs text-[#4D6159] dark:text-[#A9C2B6]">
          Tap each step gently: 5 things you can see, 4 you can hear, 3 you can touch, 2 you can smell, 1 you can taste.
        </p>
        <ul className="mt-3 space-y-2">
          {GROUNDING_STEPS.map((step) => {
            const done = !!checkedSteps[step.count];
            return (
              <li key={step.count}>
                <button
                  type="button"
                  onClick={() => toggleStep(step.count)}
                  aria-pressed={done}
                  className={`flex w-full items-center gap-3 rounded-xl border px-3.5 py-3 text-left text-sm transition-colors min-h-[48px] cursor-pointer ${
                    done
                      ? 'border-[#1F5B45] bg-[#D9EBDD]/70 text-[#12372A] dark:border-[#2E624F] dark:bg-[#1A3B2F] dark:text-[#ECF3EE]'
                      : 'border-[#E2DDD0] bg-[#FAF9F4] text-[#26332E] hover:bg-[#F4E9D5]/60 dark:border-[#27443A] dark:bg-[#101F1A] dark:text-[#D5E3DC]'
                  }`}
                >
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#1F5B45] text-xs font-semibold text-[#FAF9F4] tabular-nums">
                    {step.count}
                  </span>
                  <span className={done ? 'line-through opacity-75' : ''}>{step.sense}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </Card>
    </div>
  );

  if (isOverlay) {
    return (
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Crisis support screen"
        className="fixed inset-0 z-50 overflow-y-auto bg-[#FAF9F4] dark:bg-[#0D1915] px-4 py-6"
      >
        <div className="mx-auto max-w-xl pb-12">{content}</div>
      </div>
    );
  }

  return content;
};
