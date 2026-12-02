import React, { useState } from 'react';
import { useLiveQuery } from 'dexie-react-hooks';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  Brain,
  CameraOff,
  CheckCircle2,
  Cpu,
  MessageCircleHeart,
  ShieldAlert,
  Sparkles,
  Users,
} from 'lucide-react';
import { Card } from '../../components/Card';
import { Button } from '../../components/Button';
import { Badge } from '../../components/Badge';
import { StatusBadge } from '../../components/StatusBadge';
import { HelplineButton } from '../../components/HelplineButton';
import { PrivacyNotice } from '../../components/PrivacyNotice';
import { UTTARAKHAND_DISTRICTS } from '../../data/facilities';
import { useApp } from '../../app/AppContext';
import { db } from '../../db/db';

const DISTRESS_KEYWORDS = [
  'alone',
  'hopeless',
  'overwhelmed',
  'panic',
  'cant sleep',
  "can't sleep",
  'craving',
  'stressed',
  'tired',
  'अकेला',
  'तनाव',
  'डर',
  'परेशान',
  'मदद',
];

export const AiPrototypesPage: React.FC = () => {
  const { language, selectedDistrict } = useApp();

  // Prototype 2: Opt-in distress keyword check (never reads private journal!)
  const [sampleInput, setSampleInput] = useState('');
  const [keywordResult, setKeywordResult] = useState<{
    matched: string[];
    checked: boolean;
  }>({ matched: [], checked: false });

  // Prototype 5: Anonymous Campus Tip Channel Demo (isolated local IndexedDB table)
  const [tipDistrict, setTipDistrict] = useState(selectedDistrict || 'Dehradun');
  const [tipCampus, setTipCampus] = useState('');
  const [tipCategory, setTipCategory] = useState('Need more campus awareness & counselling posters');
  const [tipDetails, setTipDetails] = useState('');
  const [tipSaved, setTipSaved] = useState(false);

  const demoTips = useLiveQuery(() => db.demoTips.orderBy('id').reverse().limit(5).toArray(), []);

  const handleAnalyzeOptInText = (e: React.FormEvent) => {
    e.preventDefault();
    const lower = sampleInput.toLowerCase();
    const matched = DISTRESS_KEYWORDS.filter((kw) => lower.includes(kw));
    setKeywordResult({ matched, checked: true });
  };

  const handleSubmitTip = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!tipDetails.trim()) return;
    await db.demoTips.add({
      district: tipDistrict,
      campusContext: tipCampus.trim() || 'General Campus Area (No names)',
      category: tipCategory,
      details: tipDetails.trim(),
      createdAt: new Date().toISOString(),
    });
    setTipCampus('');
    setTipDetails('');
    setTipSaved(true);
  };

  return (
    <div className="space-y-5">
      <Link
        to="/uttarakhand"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-[#1F5B45] hover:underline dark:text-[#8CC9E8]"
      >
        <ArrowLeft className="h-4 w-4" /> Back to Uttarakhand Connect
      </Link>

      <div className="flex flex-wrap items-start justify-between gap-2">
        <div>
          <h1 className="text-2xl font-bold text-[#12372A] dark:text-[#ECF3EE]">
            Responsible AI / ML Prototypes & Roadmap
          </h1>
          <p className="mt-1 text-sm text-[#4A5B53] dark:text-[#B9CBC2]">
            Full architectural honesty: distinguishing working rule-based MVP support, simulated demonstrations, and future research scope — with zero fabricated model accuracy.
          </p>
        </div>
        <StatusBadge status="SIMULATED DEMONSTRATION" />
      </div>

      <PrivacyNotice language={language} />

      {/* 1. NavChetna Rule-Based MVP vs LSTM Future Scope */}
      <Card className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-base font-semibold text-[#12372A] dark:text-[#ECF3EE]">
            <Sparkles className="h-4 w-4 text-[#1F5B45] dark:text-[#8CC9E8]" />
            1. NavChetna Support Patterns vs. Predictive Craving ML (LSTM)
          </div>
          <div className="flex gap-1.5">
            <StatusBadge status="FUNCTIONAL MVP" />
            <StatusBadge status="FUTURE SCOPE" />
          </div>
        </div>
        <p className="text-xs leading-relaxed text-[#3E4E47] dark:text-[#C5D8CE]">
          <strong>Active MVP:</strong> NavChetna uses transparent, on-device rule-based summaries of the logs you voluntarily enter (for example, noticing whether evenings or exam weeks feel tougher) with a one-tap opt-out switch.
        </p>
        <p className="text-xs leading-relaxed text-[#3E4E47] dark:text-[#C5D8CE]">
          <strong>Future Research Scope:</strong> Time-series sequence modelling (such as on-device LSTM craving-risk prompts) is <strong>NOT trained or active</strong> in this build. Sahyog makes zero fabricated accuracy claims and requires ethics approval + clinical validation before any predictive model is introduced.
        </p>
        <Link to="/navchetna">
          <Button variant="primary" className="text-xs min-h-[40px]">
            Open Active NavChetna Pattern View
          </Button>
        </Link>
      </Card>

      {/* 2. Opt-in Multilingual Distress-Support Keyword Prototype */}
      <Card tone="glacier" className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-base font-semibold text-[#12372A] dark:text-[#ECF3EE]">
            <MessageCircleHeart className="h-4 w-4 text-[#1F5B45] dark:text-[#8CC9E8]" />
            2. Opt-In Multilingual Distress-Support Keyword Prototype
          </div>
          <StatusBadge status="SIMULATED DEMONSTRATION" />
        </div>
        <p className="text-xs leading-relaxed text-[#26332E] dark:text-[#C5D8CE]">
          Demonstrates simple local keyword routing in English & Hindi so a user who voluntarily types a short check-in message can be guided calmly to CalmNow breathing or human helplines. It <strong>never silently reads</strong> your Private Reflection Journal and is not a clinical sentiment classifier.
        </p>

        <form onSubmit={handleAnalyzeOptInText} className="space-y-2.5">
          <label className="block text-xs font-medium text-[#12372A] dark:text-[#ECF3EE]">
            Try typing an illustrative check-in sentence (e.g., “Feeling stressed and alone before exams” or “तनाव और डर लग रहा है”):
            <textarea
              rows={2}
              value={sampleInput}
              onChange={(e) => setSampleInput(e.target.value)}
              placeholder="Type an optional demo message here..."
              className="mt-1.5 w-full rounded-xl border border-[#B6DCEF] bg-white p-2.5 text-sm text-[#26332E] dark:border-[#264E60] dark:bg-[#0D1A15] dark:text-[#ECF3EE]"
            />
          </label>
          <Button type="submit" variant="primary" className="text-xs min-h-[40px]">
            <Brain className="h-4 w-4" /> Run Local Keyword Routing Demo
          </Button>
        </form>

        {keywordResult.checked && (
          <div className="rounded-xl bg-white/90 p-3.5 space-y-2.5 dark:bg-[#13241E]">
            <p className="text-xs font-semibold text-[#12372A] dark:text-[#ECF3EE]">
              {keywordResult.matched.length > 0
                ? `Supportive cues detected locally (${keywordResult.matched.join(', ')}) — offering gentle human-backed options:`
                : 'No distress keywords matched in this simple local rule list. Remember, human support is always here whenever you want it.'}
            </p>
            <div className="grid gap-2 sm:grid-cols-2">
              <HelplineButton number="14416" title="Tele-MANAS" subtitle="Talk to a human counsellor" tone="indigo" />
              <HelplineButton number="14446" title="De-addiction Helpline" subtitle="Confidential support" tone="teal" />
            </div>
            <Link to="/calmnow" className="inline-block text-xs font-semibold text-[#1F5B45] underline dark:text-[#8CC9E8]">
              Or take a 60-second CalmNow breathing pause →
            </Link>
          </div>
        )}
      </Card>

      {/* 3. Moderated Peer Support */}
      <Card className="space-y-2.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-base font-semibold text-[#12372A] dark:text-[#ECF3EE]">
            <Users className="h-4 w-4 text-[#1F5B45] dark:text-[#8CC9E8]" />
            3. Moderated Peer Encouragement
          </div>
          <StatusBadge status="SIMULATED DEMONSTRATION" />
        </div>
        <p className="text-xs leading-relaxed text-[#3E4E47] dark:text-[#C5D8CE]">
          Unmoderated live chat can expose vulnerable students to stigma, misinformation, or unsafe advice. Sahyog currently demonstrates pre-moderated positive notes on the Gratitude Wall, with live moderated circles deferred until trained human moderators are in place.
        </p>
        <Link to="/gratitude">
          <Button variant="outline" className="text-xs min-h-[38px]">
            View Pre-Moderated Gratitude Wall Demo
          </Button>
        </Link>
      </Card>

      {/* 4. Optional Wellbeing Selfie Check — Explicitly Future Scope */}
      <Card tone="sand" className="space-y-2.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-base font-semibold text-[#12372A] dark:text-[#ECF3EE]">
            <CameraOff className="h-4 w-4 text-[#9B6B1E] dark:text-[#E6A84A]" />
            4. Optional Wellbeing Selfie Check
          </div>
          <StatusBadge status="FUTURE SCOPE" />
        </div>
        <p className="text-xs leading-relaxed text-[#3E4E47] dark:text-[#D5DFDA]">
          <strong>NOT IMPLEMENTED — ZERO CAMERA PERMISSIONS.</strong> Sahyog never accesses the device camera and never performs facial recognition, emotion inference, or biometric screening. Visual/camera-based wellbeing tools carry high false-positive and privacy risks and would require formal DPDP biometric consent, clinical safety trials, and strict on-device ephemerality before any future research pilot.
        </p>
      </Card>

      {/* 5. Anonymous Campus Tip Channel Demo */}
      <Card className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-base font-semibold text-[#12372A] dark:text-[#ECF3EE]">
            <ShieldAlert className="h-4 w-4 text-[#1F5B45] dark:text-[#8CC9E8]" />
            5. Anonymous Campus Safety & Support Tip Channel
          </div>
          <div className="flex gap-1.5">
            <StatusBadge status="SIMULATED DEMONSTRATION" />
            <Badge tone="amber">LOCAL DEMO ONLY — NOT TRANSMITTED</Badge>
          </div>
        </div>
        <p className="text-xs leading-relaxed text-[#3E4E47] dark:text-[#C5D8CE]">
          Demonstrates an isolated reporting workflow for campus safety suggestions. <strong>Safety rule:</strong> Never confront suspected suppliers yourself, and never post public personal accusations against individuals. In this offline prototype, entries stay strictly in your browser’s isolated local table. For real narcotics trafficking reporting in India, use the official <strong>1933 (MANAS)</strong> helpline; for emergencies, call <strong>112</strong>.
        </p>

        <form onSubmit={handleSubmitTip} className="space-y-3">
          <div className="grid gap-3 sm:grid-cols-2">
            <label className="block text-xs font-medium text-[#26332E] dark:text-[#ECF3EE]">
              District
              <select
                value={tipDistrict}
                onChange={(e) => setTipDistrict(e.target.value)}
                className="mt-1 w-full min-h-[42px] rounded-xl border border-[#D5CEBF] bg-white px-3 text-sm text-[#26332E] dark:border-[#2C4A3F] dark:bg-[#0D1A15] dark:text-[#ECF3EE]"
              >
                {UTTARAKHAND_DISTRICTS.map((d) => (
                  <option key={d} value={d}>
                    {d}
                  </option>
                ))}
              </select>
            </label>
            <label className="block text-xs font-medium text-[#26332E] dark:text-[#ECF3EE]">
              Category
              <select
                value={tipCategory}
                onChange={(e) => setTipCategory(e.target.value)}
                className="mt-1 w-full min-h-[42px] rounded-xl border border-[#D5CEBF] bg-white px-3 text-sm text-[#26332E] dark:border-[#2C4A3F] dark:bg-[#0D1A15] dark:text-[#ECF3EE]"
              >
                <option value="Need more campus awareness & counselling posters">
                  Need more campus awareness & counselling posters
                </option>
                <option value="Request volunteer workshop or sports evening">
                  Request volunteer workshop or sports evening
                </option>
                <option value="Campus environment safety concern (no individual naming)">
                  Campus environment safety concern (no individual naming)
                </option>
              </select>
            </label>
          </div>

          <label className="block text-xs font-medium text-[#26332E] dark:text-[#ECF3EE]">
            General campus / area context (do NOT include personal names)
            <input
              type="text"
              value={tipCampus}
              onChange={(e) => setTipCampus(e.target.value)}
              placeholder="e.g., West hostel noticeboard area"
              className="mt-1 w-full min-h-[42px] rounded-xl border border-[#D5CEBF] bg-white px-3 text-sm text-[#26332E] dark:border-[#2C4A3F] dark:bg-[#0D1A15] dark:text-[#ECF3EE]"
            />
          </label>

          <label className="block text-xs font-medium text-[#26332E] dark:text-[#ECF3EE]">
            Details (demo only — stored locally in this browser)
            <textarea
              rows={2}
              required
              value={tipDetails}
              onChange={(e) => setTipDetails(e.target.value)}
              placeholder="Describe how campus wellbeing or safety could be improved..."
              className="mt-1 w-full rounded-xl border border-[#D5CEBF] bg-white p-2.5 text-sm text-[#26332E] dark:border-[#2C4A3F] dark:bg-[#0D1A15] dark:text-[#ECF3EE]"
            />
          </label>

          {tipSaved && (
            <div className="flex items-center gap-2 rounded-xl bg-[#D9EBDD] px-3 py-2 text-xs text-[#12372A] dark:bg-[#193A2E] dark:text-[#D9EBDD]">
              <CheckCircle2 className="h-4 w-4 shrink-0" />
              <span>
                Saved to local demo log only (no external server). In production, this architecture routes to trained human nodal reviewers.
              </span>
            </div>
          )}

          <Button type="submit" variant="secondary" className="text-xs min-h-[40px]">
            <Cpu className="h-4 w-4" /> Save Local Demo Tip
          </Button>
        </form>

        {demoTips && demoTips.length > 0 && (
          <div className="pt-2 border-t border-[#ECE7DA] dark:border-[#243E35] space-y-1.5">
            <p className="text-[11px] font-semibold text-[#4A5B53] dark:text-[#B9CBC2]">
              Recent Local Demo Entries ({demoTips.length}):
            </p>
            {demoTips.map((tip) => (
              <div
                key={tip.id}
                className="rounded-lg bg-[#FAF9F4] p-2 text-xs text-[#26332E] dark:bg-[#0D1A15] dark:text-[#D5E3DC]"
              >
                <span className="font-semibold">{tip.district}</span> · {tip.category}: {tip.details}
              </div>
            ))}
          </div>
        )}
      </Card>
    </div>
  );
};
