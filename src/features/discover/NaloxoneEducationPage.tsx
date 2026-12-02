import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, ShieldAlert } from 'lucide-react';
import { awardSahyogPoints } from '../../db/db';
import { Card } from '../../components/Card';
import { Button } from '../../components/Button';
import { HelplineButton } from '../../components/HelplineButton';
import { StatusBadge } from '../../components/StatusBadge';
import { SectionHeader } from '../../components/SectionHeader';
import { PrivacyNotice } from '../../components/PrivacyNotice';
import { useApp } from '../../app/AppContext';

export const NaloxoneEducationPage: React.FC = () => {
  const { language } = useApp();
  const [readMarked, setReadMarked] = useState(false);

  const handleMarkRead = async () => {
    if (readMarked) return;
    setReadMarked(true);
    await awardSahyogPoints('naloxone', 'Completed Naloxone Overdose Awareness module', 20);
  };

  return (
    <article className="space-y-5">
      <div className="flex items-center justify-between gap-2">
        <Link
          to="/discover"
          className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-medium text-[#1F5B45] hover:underline dark:text-[#8CC9E8]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to Discover
        </Link>
        <StatusBadge status="FUNCTIONAL MVP" />
      </div>

      <SectionHeader
        title="Naloxone Education — Opioid Overdose Awareness"
        subtitle="Offline educational awareness only. This module does not replace emergency services (112) or hands-on professional medical training."
      />

      <Card tone="sand" className="space-y-2.5 text-xs text-[#26332E] dark:text-[#ECF3EE] leading-relaxed">
        <div className="flex items-start gap-2">
          <ShieldAlert className="h-4 w-4 shrink-0 mt-0.5 text-[#12372A] dark:text-[#E6A84A]" aria-hidden="true" />
          <div>
            <p className="font-semibold">Critical safety notice</p>
            <p className="mt-1">
              In any suspected overdose or breathing emergency, <strong>call 112 immediately</strong>. Naloxone applies specifically to <strong>opioid</strong> overdoses and is not relevant to every substance emergency. Sahyog does not invent local distribution points or provide medication dosing instructions.
            </p>
          </div>
        </div>
      </Card>

      <Card className="space-y-3">
        <h2 className="text-base font-semibold text-[#12372A] dark:text-[#FAF9F4]">
          1. What is naloxone?
        </h2>
        <p className="text-sm text-[#26332E] dark:text-[#D5E3DC] leading-relaxed">
          Naloxone is a recognised emergency medicine used by healthcare professionals and trained responders to temporarily reverse slowed or stopped breathing caused specifically by an opioid overdose (such as heroin, morphine, or strong opioid pain medicines).
        </p>
      </Card>

      <Card className="space-y-3">
        <h2 className="text-base font-semibold text-[#12372A] dark:text-[#FAF9F4]">
          2. Recognising a medical emergency
        </h2>
        <ul className="list-disc pl-5 space-y-2 text-sm text-[#26332E] dark:text-[#D5E3DC] leading-relaxed">
          <li>Very slow, shallow, irregular, or stopped breathing.</li>
          <li>Person cannot be woken up or does not respond to voice or gentle shoulder tap.</li>
          <li>Pale, clammy skin or bluish/greyish tint on lips or fingertips.</li>
          <li>Choking, gurgling, or unusually loud snoring sounds.</li>
        </ul>
      </Card>

      <Card tone="teal" className="space-y-3">
        <h2 className="text-base font-semibold text-[#12372A] dark:text-[#FAF9F4]">
          3. Why timely emergency assistance &amp; trained responders matter
        </h2>
        <p className="text-sm text-[#26332E] dark:text-[#ECF3EE] leading-relaxed">
          Even when trained responders administer naloxone, its effect is temporary and emergency hospital assessment is essential. Immediate emergency services (112) provide airway support, monitoring, and safe medical follow-up.
        </p>
        <div className="space-y-2.5 pt-1">
          <HelplineButton
            number="112"
            title="Emergency Assistance (India)"
            subtitle="Call immediately if someone is unresponsive or struggling to breathe"
            tone="saffron"
          />
          <HelplineButton
            number="14446"
            title="National De-addiction Helpline"
            subtitle="Ask about recognised public-health treatment & overdose-response training"
            tone="teal"
          />
        </div>
      </Card>

      <Card className="space-y-3">
        <h2 className="text-base font-semibold text-[#12372A] dark:text-[#FAF9F4]">
          4. Where to find recognised overdose-response training
        </h2>
        <ul className="list-disc pl-5 space-y-2 text-sm text-[#26332E] dark:text-[#D5E3DC] leading-relaxed">
          <li>
            <strong>District Hospitals &amp; Government Medical Colleges:</strong> Ask public-health or psychiatry departments about community first-aid and overdose-response awareness workshops.
          </li>
          <li>
            <strong>Indian Red Cross Society &amp; Official First-Aid Programmes:</strong> Certified basic life support and emergency response courses.
          </li>
          <li>
            <strong>World Health Organization (WHO) Public Guidance:</strong> Community management of opioid overdose educational frameworks (review locally with qualified clinicians before campus training).
          </li>
        </ul>
      </Card>

      <Button
        variant={readMarked ? 'calm' : 'primary'}
        fullWidth
        size="lg"
        onClick={() => void handleMarkRead()}
      >
        <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
        {readMarked
          ? 'Completed offline awareness module (+20 Sahyog Points)'
          : 'Mark Naloxone Education complete (+20 Sahyog Points)'}
      </Button>

      <PrivacyNotice language={language} />
    </article>
  );
};
