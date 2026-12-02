import React from 'react';
import { Link } from 'react-router-dom';
import {
  AlertTriangle,
  HeartHandshake,
  Info,
  MapPin,
  MessageSquare,
  ShieldAlert,
  Wind,
} from 'lucide-react';
import { Card } from '../../components/Card';
import { Button } from '../../components/Button';
import { HelplineButton } from '../../components/HelplineButton';
import { StatusBadge } from '../../components/StatusBadge';
import { Badge } from '../../components/Badge';
import { useApp } from '../../app/AppContext';

export const HelpPage: React.FC = () => {
  const { openCrisis } = useApp();

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div>
          <h1 className="text-2xl font-bold text-[#12372A] dark:text-[#ECF3EE]">
            Get Help & Public Helplines
          </h1>
          <p className="mt-1 text-sm text-[#4A5B53] dark:text-[#B9CBC2]">
            Free, confidential, human-backed support across India & Uttarakhand. Available offline anytime.
          </p>
        </div>
        <StatusBadge status="FUNCTIONAL MVP" />
      </div>

      {/* Exact Mandatory Emergency Wording */}
      <Card tone="pine" className="space-y-3">
        <div className="flex items-start gap-2.5">
          <AlertTriangle className="h-5 w-5 shrink-0 mt-0.5 text-[#E6A84A]" />
          <div>
            <p className="text-base font-bold text-[#FAF9F4]">
              In an emergency, call 112. For support, call 14446 or 14416.
            </p>
            <p className="mt-1 text-xs text-[#D9EBDD]">
              If someone is unresponsive, struggling to breathe, injured, or in immediate medical danger, call 112 right away.
            </p>
          </div>
        </div>
        <HelplineButton
          number="112"
          title="Emergency Response (Medical / Ambulance / Urgent Danger)"
          subtitle="National Single Emergency Number — 24×7"
          tone="saffron"
        />
      </Card>

      {/* Health & Counselling Helplines */}
      <section className="space-y-3" aria-label="Health and counselling helplines">
        <div className="flex items-center justify-between gap-2">
          <h2 className="text-base font-semibold text-[#12372A] dark:text-[#ECF3EE]">
            Confidential Health & Counselling Support
          </h2>
          <Badge tone="teal">Care & Guidance</Badge>
        </div>

        <div className="grid gap-3">
          <Card className="space-y-3">
            <HelplineButton
              number="14446"
              title="National De-addiction Helpline"
              subtitle="Ministry of Social Justice & Empowerment · Free & confidential guidance for individuals and families"
              tone="teal"
            />
            <p className="text-xs text-[#4A5B53] dark:text-[#B9CBC2]">
              Speak with trained counsellors about alcohol, tobacco, cannabis, opioid, or medication concerns, treatment referrals, or how to support a family member.
            </p>
          </Card>

          <Card className="space-y-3">
            <HelplineButton
              number="14416"
              title="Tele-MANAS Mental Health Helpline"
              subtitle="24×7 Ministry of Health & Family Welfare · Emotional stress, anxiety, sleep & crisis support"
              tone="indigo"
            />
            <p className="text-xs text-[#4A5B53] dark:text-[#B9CBC2]">
              Available in Hindi, English, and regional languages. Also reachable via toll-free 1-800-891-4416.
            </p>
          </Card>
        </div>
      </section>

      {/* Immediate Calming & Local Support Actions */}
      <Card tone="teal" className="space-y-3">
        <h2 className="text-base font-semibold text-[#12372A] dark:text-[#ECF3EE]">
          Need a quiet moment right now?
        </h2>
        <div className="grid gap-2.5 sm:grid-cols-3">
          <Button variant="primary" onClick={openCrisis}>
            <HeartHandshake className="h-4 w-4" /> Open Crisis Calm Screen
          </Button>
          <Link to="/calmnow" className="block">
            <Button variant="outline" fullWidth>
              <Wind className="h-4 w-4" /> CalmNow Breathing
            </Button>
          </Link>
          <Link to="/finder" className="block">
            <Button variant="outline" fullWidth>
              <MapPin className="h-4 w-4" /> Find Support Centres
            </Button>
          </Link>
        </div>
        <a
          href="sms:?body=Hi%2C%20I%20could%20use%20a%20calm%20chat%20or%20support%20today.%20Are%20you%20free%20to%20talk%3F"
          className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[#B8D8C1] bg-white px-4 py-2 text-sm font-medium text-[#12372A] hover:bg-[#FAF9F4] dark:border-[#2C5344] dark:bg-[#13241E] dark:text-[#ECF3EE]"
        >
          <MessageSquare className="h-4 w-4 text-[#1F5B45] dark:text-[#8CC9E8]" />
          Send a gentle SMS to a trusted friend or family member
        </a>
      </Card>

      {/* Strictly Separated Narcotics Reporting Channel */}
      <Card tone="sand" className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-sm font-semibold text-[#12372A] dark:text-[#ECF3EE]">
            <ShieldAlert className="h-4 w-4 text-[#9B6B1E] dark:text-[#E6A84A]" />
            Separate Narcotics Enforcement Reporting Channel
          </div>
          <Badge tone="amber">Reporting Only — Not Counselling</Badge>
        </div>
        <p className="text-xs leading-relaxed text-[#3E4E47] dark:text-[#B9CBC2]">
          <strong>1933 (MANAS — Narcotics Control Bureau)</strong> is a dedicated government helpline for reporting narcotics trafficking or supply activity. It is{' '}
          <strong>strictly separate from medical care and confidential counselling</strong>. If you or someone you care about needs health, recovery, or emotional support, always call{' '}
          <strong>14446</strong>, <strong>14416</strong>, or <strong>112</strong> (emergency) instead.
        </p>
        <HelplineButton
          number="1933"
          title="MANAS Narcotics Reporting Helpline"
          subtitle="Law-enforcement / narcotics trafficking reporting channel only — NOT a counselling helpline"
          tone="sand"
        />
      </Card>

      <Card className="flex items-start gap-2.5 text-xs text-[#4A5B53] dark:text-[#B9CBC2]">
        <Info className="h-4 w-4 shrink-0 mt-0.5 text-[#1F5B45] dark:text-[#8CC9E8]" />
        <span>
          Sahyog never tracks who you call or text. Tapping a helpline opens your device’s native phone or messaging app directly. Confirm current local helpline availability before production rollout.
        </span>
      </Card>
    </div>
  );
};
