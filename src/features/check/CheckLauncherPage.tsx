import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { AlertCircle, CheckCircle2, Info, Lock, MapPin, ShieldCheck } from 'lucide-react';
import { useApp } from '../../app/AppContext';
import { recordLocalMetric } from '../../db/db';
import { Card } from '../../components/Card';
import { Badge } from '../../components/Badge';
import { Button } from '../../components/Button';
import { StatusBadge } from '../../components/StatusBadge';
import { HelplineButton } from '../../components/HelplineButton';
import { SectionHeader } from '../../components/SectionHeader';
import { PrivacyNotice } from '../../components/PrivacyNotice';

export const CheckLauncherPage: React.FC = () => {
  const { language, role } = useApp();
  const [ageConfirmed, setAgeConfirmed] = useState<'none' | 'adult' | 'minor'>('none');
  const [demoStep, setDemoStep] = useState<'intro' | 'walkthrough' | 'guidance'>('intro');
  const [demoFocus, setDemoFocus] = useState<'alcohol' | 'multi'>('multi');
  const [demoAnswers, setDemoAnswers] = useState<Record<string, string>>({});

  if (role !== 'patient') {
    return (
      <Card tone="sand" className="space-y-3">
        <div className="flex items-center gap-2 font-semibold text-[#12372A] dark:text-[#FAF9F4]">
          <Lock className="h-5 w-5" aria-hidden="true" />
          <span>Private Self-Check is restricted to the Individual role</span>
        </div>
        <p className="text-xs text-[#4D6159] dark:text-[#C5D8CE] leading-relaxed">
          No volunteer, organisation, or institution may access an individual’s private screening pathway or records.
        </p>
      </Card>
    );
  }

  const startDemoWalkthrough = async (focus: 'alcohol' | 'multi') => {
    setDemoFocus(focus);
    setDemoAnswers({});
    setDemoStep('walkthrough');
    await recordLocalMetric('self_check_started', `demo_${focus}`);
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <StatusBadge status="SIMULATED DEMONSTRATION" />
        <Badge tone="amber">SELF-CHECK DEMO — NOT CLINICALLY ACTIVE</Badge>
      </div>

      <SectionHeader
        title="Private Self-Check Pathway (WHO ASSIST / AUDIT)"
        subtitle="Anonymous educational screening demonstration with strict clinical, ethical, and age-appropriateness safeguards."
      />

      {/* Explicit Clinical & Ethical Governance Notice */}
      <Card tone="sand" className="space-y-3 text-xs text-[#26332E] dark:text-[#ECF3EE] leading-relaxed">
        <div className="flex items-start gap-2.5">
          <AlertCircle className="h-4 w-4 shrink-0 mt-0.5 text-[#12372A] dark:text-[#E6A84A]" aria-hidden="true" />
          <div className="space-y-1.5">
            <p className="font-semibold text-sm">SELF-CHECK DEMO — NOT CLINICALLY ACTIVE</p>
            <p>
              <strong>WHO ASSIST</strong> (multi-substance) and <strong>AUDIT</strong> (alcohol-specific) are validated screening instruments — <strong>never medical diagnoses</strong>.
            </p>
            <p>
              Per ethical clinical governance, Sahyog does <strong>not</strong> invent questionnaire wording, scoring thresholds, or fabricated Low/Moderate/High risk results before confirming official WHO permissions, clinical specialist sign-off, and age-appropriateness protocols.
            </p>
          </div>
        </div>
      </Card>

      {/* What screening is / is not */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        <Card className="space-y-2 text-xs">
          <h2 className="text-sm font-semibold text-[#12372A] dark:text-[#FAF9F4] flex items-center gap-1.5">
            <Info className="h-4 w-4 text-[#1F5B45] dark:text-[#8CC9E8]" aria-hidden="true" />
            What screening is
          </h2>
          <ul className="list-disc pl-5 space-y-1 text-[#4D6159] dark:text-[#C5D8CE] leading-relaxed">
            <li>A brief, private reflection tool to help someone notice whether speaking with a qualified health worker could be useful.</li>
            <li>Always paired with respectful, human-backed professional support options.</li>
            <li>Stored strictly privately on the individual’s own device if saved.</li>
          </ul>
        </Card>

        <Card className="space-y-2 text-xs">
          <h2 className="text-sm font-semibold text-[#12372A] dark:text-[#FAF9F4] flex items-center gap-1.5">
            <ShieldCheck className="h-4 w-4 text-[#1F5B45] dark:text-[#8CC9E8]" aria-hidden="true" />
            What screening is NOT
          </h2>
          <ul className="list-disc pl-5 space-y-1 text-[#4D6159] dark:text-[#C5D8CE] leading-relaxed">
            <li>Not a medical diagnosis, clinical label, or replacement for a doctor or psychiatrist.</li>
            <li>Not a disciplinary record — never shared with colleges, volunteers, or organisations.</li>
            <li>Not automatically active for minors without age-appropriate validated instruments (e.g., clinician-reviewed youth screening).</li>
          </ul>
        </Card>
      </div>

      {/* Age-appropriateness safeguard check */}
      <Card tone="glacier" className="space-y-3">
        <h2 className="text-sm font-semibold text-[#12372A] dark:text-[#FAF9F4]">
          Age-Appropriateness Safeguard (Before Demo Walkthrough)
        </h2>
        <p className="text-xs text-[#26332E] dark:text-[#D5E3DC] leading-relaxed">
          Standard adult ASSIST/AUDIT instruments require age-appropriate validation before use with minors. Please select an option to see how Sahyog handles this safeguard:
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          <Button
            variant={ageConfirmed === 'adult' ? 'primary' : 'outline'}
            aria-pressed={ageConfirmed === 'adult'}
            onClick={() => setAgeConfirmed('adult')}
          >
            I am 18 or older (Preview Demo)
          </Button>
          <Button
            variant={ageConfirmed === 'minor' ? 'saffron' : 'outline'}
            aria-pressed={ageConfirmed === 'minor'}
            onClick={() => setAgeConfirmed('minor')}
          >
            I am under 18 (Youth Support Path)
          </Button>
        </div>

        {ageConfirmed === 'minor' && (
          <div className="rounded-xl bg-white/90 p-3.5 text-xs text-[#12372A] space-y-2 dark:bg-[#13241E] dark:text-[#ECF3EE]">
            <p className="font-semibold">Youth-safe guidance active:</p>
            <p className="leading-relaxed">
              Adult self-check questionnaires are paused for users under 18 until clinician-approved adolescent screening protocols are enabled. You can still explore all Learn Hub guides, CalmNow, Situation Simulator, or talk privately with a trusted adult or Tele-MANAS (14416).
            </p>
            <div className="flex flex-wrap gap-2 pt-1">
              <Link to="/help">
                <Button variant="primary">Talk to 14416 / 14446</Button>
              </Link>
              <Link to="/learn">
                <Button variant="outline">Explore Learn Hub</Button>
              </Link>
            </div>
          </div>
        )}
      </Card>

      {/* Fictional Interactive Demonstration Walkthrough (Adult Demo Only) */}
      {ageConfirmed === 'adult' && demoStep === 'intro' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          <Card className="space-y-3">
            <Badge tone="amber">DEMO WALKTHROUGH · NOT CLINICALLY ACTIVE</Badge>
            <h3 className="text-base font-semibold text-[#12372A] dark:text-[#FAF9F4]">
              WHO ASSIST Pathway Demo (Multi-Substance)
            </h3>
            <p className="text-xs text-[#4D6159] dark:text-[#A9C2B6] leading-relaxed">
              Preview the user flow for multi-substance reflection using fictional demo prompts — without generating fabricated clinical risk bands.
            </p>
            <Button fullWidth onClick={() => void startDemoWalkthrough('multi')}>
              Preview ASSIST Demo Flow
            </Button>
          </Card>

          <Card className="space-y-3">
            <Badge tone="amber">DEMO WALKTHROUGH · NOT CLINICALLY ACTIVE</Badge>
            <h3 className="text-base font-semibold text-[#12372A] dark:text-[#FAF9F4]">
              AUDIT Pathway Demo (Alcohol-Specific)
            </h3>
            <p className="text-xs text-[#4D6159] dark:text-[#A9C2B6] leading-relaxed">
              Preview how an alcohol-specific reflection flow connects safely to non-diagnostic guidance and human support.
            </p>
            <Button variant="indigo" fullWidth onClick={() => void startDemoWalkthrough('alcohol')}>
              Preview AUDIT Demo Flow
            </Button>
          </Card>
        </div>
      )}

      {ageConfirmed === 'adult' && demoStep === 'walkthrough' && (
        <Card className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-base font-semibold text-[#12372A] dark:text-[#FAF9F4]">
              {demoFocus === 'multi'
                ? 'Fictional ASSIST Flow Demonstration'
                : 'Fictional AUDIT Flow Demonstration'}
            </h3>
            <Badge tone="amber">Fictional Demo Prompts Only</Badge>
          </div>
          <p className="text-xs text-[#4D6159] dark:text-[#A9C2B6]">
            These illustrative reflection questions demonstrate interface ergonomics only. Official WHO items will replace these after formal permission &amp; clinical review.
          </p>

          {[
            {
              id: 'd1',
              prompt:
                demoFocus === 'alcohol'
                  ? 'Demo Prompt 1: Are you curious about how alcohol may be affecting your sleep, study routine, or mood?'
                  : 'Demo Prompt 1: Are you reflecting on habits involving tobacco, alcohol, cannabis, or other substances?',
              opts: ['Just exploring information', 'Noticing some impact on routine', 'Wanting support to cut back'],
            },
            {
              id: 'd2',
              prompt:
                'Demo Prompt 2: Would speaking anonymously with a trained human counsellor (14446 / 14416) feel helpful?',
              opts: ['Maybe later', 'Yes, I would like to see support options', 'I want immediate help right now'],
            },
          ].map((q) => (
            <div key={q.id} className="space-y-2">
              <p className="text-sm font-medium text-[#12372A] dark:text-[#FAF9F4]">{q.prompt}</p>
              <div className="grid grid-cols-1 gap-2">
                {q.opts.map((opt) => (
                  <button
                    key={opt}
                    type="button"
                    aria-pressed={demoAnswers[q.id] === opt}
                    onClick={() => setDemoAnswers((prev) => ({ ...prev, [q.id]: opt }))}
                    className={`min-h-[44px] rounded-xl border px-3.5 py-2 text-left text-xs font-medium cursor-pointer ${
                      demoAnswers[q.id] === opt
                        ? 'border-[#1F5B45] bg-[#1F5B45] text-[#FAF9F4]'
                        : 'border-[#E2DDD0] bg-[#FAF9F4] text-[#26332E] dark:border-[#27443A] dark:bg-[#101F1A] dark:text-[#D5E3DC]'
                    }`}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            </div>
          ))}

          <div className="flex gap-2 pt-1">
            <Button variant="outline" onClick={() => setDemoStep('intro')}>
              Back
            </Button>
            <Button
              fullWidth
              disabled={Object.keys(demoAnswers).length < 2}
              onClick={() => setDemoStep('guidance')}
            >
              See Non-Diagnostic Next Steps (Demo)
            </Button>
          </div>
        </Card>
      )}

      {ageConfirmed === 'adult' && demoStep === 'guidance' && (
        <Card tone="teal" className="space-y-4">
          <div className="flex items-start gap-2.5">
            <CheckCircle2 className="h-5 w-5 shrink-0 mt-0.5 text-[#12372A] dark:text-[#D9EBDD]" aria-hidden="true" />
            <div className="space-y-1">
              <h3 className="text-base font-semibold text-[#12372A] dark:text-[#FAF9F4]">
                Non-Diagnostic Support Guidance (Demo Complete)
              </h3>
              <p className="text-xs text-[#26332E] dark:text-[#D5E3DC] leading-relaxed">
                No clinical score or diagnosis is generated by this demo. Whenever you want real clinical screening or personalised care, trained human professionals can guide you confidentially.
              </p>
            </div>
          </div>

          <div className="space-y-2.5">
            <HelplineButton
              number="14446"
              title="National De-addiction Helpline"
              subtitle="Confidential guidance and qualified referral support"
              tone="teal"
            />
            <HelplineButton
              number="14416"
              title="Tele-MANAS Mental Health Support"
              subtitle="24/7 free mental-health counselling"
              tone="indigo"
            />
          </div>

          <div className="flex flex-wrap gap-2">
            <Link to="/finder">
              <Button variant="outline">
                <MapPin className="h-4 w-4" aria-hidden="true" />
                Treatment Centre Finder
              </Button>
            </Link>
            <Link to="/support-plan">
              <Button variant="calm">Build Personal Support Plan</Button>
            </Link>
            <Button variant="ghost" onClick={() => setDemoStep('intro')}>
              Reset Demo
            </Button>
          </div>
        </Card>
      )}

      <PrivacyNotice language={language} />
    </div>
  );
};
