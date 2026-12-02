import React from 'react';
import { Link } from 'react-router-dom';
import {
  BookOpen,
  ChevronRight,
  Cpu,
  GraduationCap,
  HelpCircle,
  MessageSquare,
  ShieldAlert,
  Volume2,
} from 'lucide-react';
import { Card } from '../../components/Card';
import { StatusBadge } from '../../components/StatusBadge';
import { SectionHeader } from '../../components/SectionHeader';
import { PrivacyNotice } from '../../components/PrivacyNotice';
import { useApp } from '../../app/AppContext';
import type { ImplementationStatus } from '../../db/types';

export const DiscoverPage: React.FC = () => {
  const { language } = useApp();

  const modules: Array<{
    to: string;
    title: string;
    desc: string;
    status: ImplementationStatus;
    icon: React.ComponentType<{ className?: string }>;
  }> = [
    {
      to: '/learn',
      title: 'Learn Hub (6 Substance Guides)',
      desc: 'Alcohol, tobacco, cannabis, opioids, inhalants & prescription pills — offline text, quizzes & audio.',
      status: 'FUNCTIONAL MVP',
      icon: BookOpen,
    },
    {
      to: '/myth-vs-fact',
      title: 'Myth vs Fact Challenge',
      desc: 'Difficulty-levelled quizzes with why-right, why-wrong & trusted references.',
      status: 'FUNCTIONAL MVP',
      icon: HelpCircle,
    },
    {
      to: '/learning-paths',
      title: 'Nasha Mukt Learning Paths',
      desc: 'Structured journeys with certificates for Students, Families, Educators & Volunteers.',
      status: 'FUNCTIONAL MVP',
      icon: GraduationCap,
    },
    {
      to: '/local-voice',
      title: 'Local Voice Awareness',
      desc: 'Audio-first scripts in Hindi, Garhwali & Kumaoni with offline playback and text alternatives.',
      status: 'FUNCTIONAL MVP',
      icon: Volume2,
    },
    {
      to: '/simulator',
      title: 'Real-Life Situation Simulator',
      desc: 'Practise peer pressure, supporting a friend, talking to a trusted adult & responding to stigma.',
      status: 'FUNCTIONAL MVP',
      icon: MessageSquare,
    },
    {
      to: '/naloxone',
      title: 'Naloxone Education (Overdose Awareness)',
      desc: 'Educational awareness on opioid overdose response, calling 112 immediately & professional training.',
      status: 'FUNCTIONAL MVP',
      icon: ShieldAlert,
    },
    {
      to: '/ai-prototypes',
      title: 'Responsible AI/ML Prototype Showcase',
      desc: 'Transparent distinction between rule-based MVP prompts, simulated demos & future research concepts.',
      status: 'SIMULATED DEMONSTRATION',
      icon: Cpu,
    },
  ];

  return (
    <div className="space-y-5">
      <SectionHeader
        title="Discover — Prevention & Awareness"
        subtitle="Trustworthy, non-judgemental education designed to work offline across Uttarakhand."
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
        {modules.map(({ to, title, desc, status, icon: Icon }) => (
          <Link key={to} to={to} className="block group">
            <Card className="h-full flex flex-col justify-between space-y-3 hover:border-[#1F5B45] transition-colors">
              <div className="space-y-2.5">
                <div className="flex items-start justify-between gap-2">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#D9EBDD] text-[#12372A] dark:bg-[#1A3B2F] dark:text-[#D9EBDD]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <StatusBadge status={status} />
                </div>
                <h2 className="text-base font-semibold text-[#12372A] dark:text-[#FAF9F4]">
                  {title}
                </h2>
                <p className="text-xs text-[#4D6159] dark:text-[#A9C2B6] leading-relaxed">
                  {desc}
                </p>
              </div>
              <div className="flex items-center justify-end text-xs font-semibold text-[#1F5B45] dark:text-[#8CC9E8]">
                <span>Explore</span>
                <ChevronRight className="h-4 w-4 group-hover:translate-x-0.5 transition-transform" aria-hidden="true" />
              </div>
            </Card>
          </Link>
        ))}
      </div>

      <PrivacyNotice language={language} />
    </div>
  );
};
