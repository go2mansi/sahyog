import React from 'react';
import { Link } from 'react-router-dom';
import { Activity, ArrowLeft, Info, MapPin, ShieldCheck, Users } from 'lucide-react';
import { Card } from '../../components/Card';
import { Badge } from '../../components/Badge';
import { StatusBadge } from '../../components/StatusBadge';
import { UTTARAKHAND_13_DISTRICTS } from '../../data/uttarakhandDistricts';
import { useApp } from '../../app/AppContext';

export const DistrictPulsePage: React.FC = () => {
  const { selectedDistrict, setSelectedDistrict } = useApp();
  const district =
    UTTARAKHAND_13_DISTRICTS.find((d) => d.name === selectedDistrict) ??
    UTTARAKHAND_13_DISTRICTS[1];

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
            District Pulse — {district.name}
          </h1>
          <p className="mt-1 text-sm text-[#4A5B53] dark:text-[#B9CBC2]">
            Illustrative, non-identifying aggregate awareness activity across Uttarakhand districts.
          </p>
        </div>
        <div className="flex flex-wrap gap-1.5">
          <StatusBadge status="SIMULATED DEMONSTRATION" />
          <Badge tone="amber">DEMO DATA</Badge>
        </div>
      </div>

      <Card className="space-y-2">
        <label className="block text-sm font-medium text-[#12372A] dark:text-[#ECF3EE]">
          Select Uttarakhand District (manual, no GPS)
          <select
            value={selectedDistrict}
            onChange={(e) => void setSelectedDistrict(e.target.value)}
            className="mt-1.5 w-full min-h-[44px] rounded-xl border border-[#D5CEBF] bg-white px-3 text-sm text-[#26332E] dark:border-[#2C4A3F] dark:bg-[#0D1A15] dark:text-[#ECF3EE]"
          >
            {UTTARAKHAND_13_DISTRICTS.map((d) => (
              <option key={d.name} value={d.name}>
                {d.name} ({d.region})
              </option>
            ))}
          </select>
        </label>
      </Card>

      <div className="grid gap-3 sm:grid-cols-3">
        <Card tone="teal">
          <p className="text-xs font-medium text-[#26332E] dark:text-[#B9CBC2]">
            Awareness Sessions (DEMO)
          </p>
          <p className="mt-1 text-2xl font-bold text-[#12372A] dark:text-[#ECF3EE]">
            {district.pulseDemo.awarenessSessions < 5
              ? 'Too few responses to display.'
              : district.pulseDemo.awarenessSessions}
          </p>
        </Card>
        <Card tone="glacier">
          <p className="text-xs font-medium text-[#26332E] dark:text-[#B9CBC2]">
            Campuses / Clubs Engaged (DEMO)
          </p>
          <p className="mt-1 text-2xl font-bold text-[#12372A] dark:text-[#ECF3EE]">
            {district.pulseDemo.campusesEngaged < 5
              ? 'Too few responses to display.'
              : district.pulseDemo.campusesEngaged}
          </p>
        </Card>
        <Card tone="sand">
          <p className="text-xs font-medium text-[#26332E] dark:text-[#B9CBC2]">
            Anonymous Pledges (DEMO)
          </p>
          <p className="mt-1 text-2xl font-bold text-[#12372A] dark:text-[#ECF3EE]">
            {district.pulseDemo.pledgesCount}
          </p>
        </Card>
      </div>

      <Card className="space-y-3">
        <div className="flex items-center gap-2 text-sm font-semibold text-[#12372A] dark:text-[#ECF3EE]">
          <Activity className="h-4 w-4 text-[#1F5B45] dark:text-[#8CC9E8]" />
          Illustrative Local Focus Area (DEMO DATA)
        </div>
        <p className="text-sm text-[#26332E] dark:text-[#D5E3DC]">{district.pulseDemo.focusTopic}</p>
        <div className="flex flex-wrap gap-3 text-xs text-[#4A5B53] dark:text-[#B9CBC2]">
          <span className="inline-flex items-center gap-1">
            <MapPin className="h-3.5 w-3.5" /> HQ: {district.headquarters}
          </span>
          <span className="inline-flex items-center gap-1">
            <Users className="h-3.5 w-3.5" /> Spoken: {district.spokenLanguages.join(', ')}
          </span>
        </div>
      </Card>

      {/* Mandatory Honesty & Non-Surveillance Notice */}
      <Card tone="sand" className="space-y-2 text-xs text-[#3E4E47] dark:text-[#D5DFDA]">
        <div className="flex items-center gap-2 font-semibold text-sm text-[#12372A] dark:text-[#ECF3EE]">
          <ShieldCheck className="h-4 w-4 text-[#1F5B45] dark:text-[#8CC9E8]" />
          Important Data Honesty & Privacy Boundaries
        </div>
        <ul className="list-disc pl-5 space-y-1">
          <li>All District Pulse figures are <strong>DEMO DATA</strong> illustrating positive awareness participation only.</li>
          <li>District Pulse does <strong>NOT</strong> measure or claim real-world substance-use prevalence, real-time drug activity, or crime hotspots.</li>
          <li>Zero GPS or background location tracking is used; districts are chosen manually by the user.</li>
          <li>Counts below 5 are automatically suppressed as <em>“Too few responses to display.”</em></li>
        </ul>
      </Card>

      <div className="flex items-center gap-2 text-xs text-[#4A5B53] dark:text-[#B9CBC2]">
        <Info className="h-4 w-4 shrink-0" />
        <span>
          Explore full aggregate metrics in the{' '}
          <Link to="/observatory" className="font-semibold underline text-[#1F5B45] dark:text-[#8CC9E8]">
            Community Prevention Observatory
          </Link>
          .
        </span>
      </div>
    </div>
  );
};
