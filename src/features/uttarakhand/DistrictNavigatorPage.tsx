import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, Languages, MapPin, ShieldAlert } from 'lucide-react';
import { Card } from '../../components/Card';
import { Button } from '../../components/Button';
import { Badge } from '../../components/Badge';
import { StatusBadge } from '../../components/StatusBadge';
import { UttarakhandSvgMap } from '../../components/UttarakhandSvgMap';
import { UTTARAKHAND_13_DISTRICTS } from '../../data/uttarakhandDistricts';
import { useApp } from '../../app/AppContext';

export const DistrictNavigatorPage: React.FC = () => {
  const { selectedDistrict, setSelectedDistrict } = useApp();
  const activeDistrict =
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
            13-District Uttarakhand Navigator
          </h1>
          <p className="mt-1 text-sm text-[#4A5B53] dark:text-[#B9CBC2]">
            All 13 districts across Garhwal and Kumaon available offline. Selecting your district uses zero GPS permissions.
          </p>
        </div>
        <StatusBadge status="FUNCTIONAL MVP" />
      </div>

      <UttarakhandSvgMap
        selectedDistrict={selectedDistrict}
        onSelectDistrict={(name) => void setSelectedDistrict(name)}
      />

      {/* Active Selected District Detail */}
      <Card tone="teal" className="space-y-3">
        <div className="flex flex-wrap items-start justify-between gap-2">
          <div>
            <div className="flex flex-wrap items-center gap-1.5 mb-1">
              <Badge tone="teal">{activeDistrict.region} Division</Badge>
              <Badge tone="amber">{activeDistrict.verificationStatus}</Badge>
            </div>
            <h2 className="text-xl font-bold text-[#12372A] dark:text-[#ECF3EE]">
              {activeDistrict.name}
            </h2>
            <p className="text-xs text-[#26332E] dark:text-[#C5D8CE]">
              District HQ: {activeDistrict.headquarters}
            </p>
          </div>
          <span className="inline-flex items-center gap-1 rounded-xl bg-white/80 px-2.5 py-1 text-xs font-semibold text-[#1F5B45] dark:bg-[#13241E] dark:text-[#8CC9E8]">
            <CheckCircle2 className="h-3.5 w-3.5" /> Your Selected District
          </span>
        </div>

        <p className="text-sm text-[#12372A] dark:text-[#ECF3EE]">
          {activeDistrict.publicSupportSummary}
        </p>

        <div className="flex flex-wrap items-center gap-3 text-xs text-[#26332E] dark:text-[#C5D8CE]">
          <span className="inline-flex items-center gap-1">
            <Languages className="h-3.5 w-3.5" /> Spoken: {activeDistrict.spokenLanguages.join(', ')}
          </span>
          <span>Source: {activeDistrict.sourceInfo}</span>
          <span>Checked: {activeDistrict.lastChecked}</span>
        </div>

        <div className="flex flex-wrap gap-2 pt-1">
          <Link to={`/finder?district=${encodeURIComponent(activeDistrict.name)}`}>
            <Button variant="primary">
              <MapPin className="h-4 w-4" /> View Centres in {activeDistrict.name}
            </Button>
          </Link>
          <Link to="/district-pulse">
            <Button variant="outline">View District Pulse</Button>
          </Link>
        </div>
      </Card>

      {/* Complete 13-District Directory */}
      <section className="space-y-2.5">
        <h2 className="text-base font-semibold text-[#12372A] dark:text-[#ECF3EE]">
          All 13 Districts ({UTTARAKHAND_13_DISTRICTS.length})
        </h2>
        <div className="grid gap-2.5 sm:grid-cols-2">
          {UTTARAKHAND_13_DISTRICTS.map((d) => {
            const isSelected = d.name === selectedDistrict;
            return (
              <Card
                key={d.name}
                tone={isSelected ? 'glacier' : 'default'}
                className="flex flex-col justify-between gap-2.5"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-sm font-bold text-[#12372A] dark:text-[#ECF3EE]">
                      {d.name}
                    </h3>
                    <div className="flex gap-1">
                      <Badge tone="sand">{d.region}</Badge>
                      <Badge tone="amber">{d.verificationStatus}</Badge>
                    </div>
                  </div>
                  <p className="mt-1 text-xs text-[#4A5B53] dark:text-[#B9CBC2]">
                    {d.publicSupportSummary}
                  </p>
                  <p className="mt-1 text-[11px] text-[#54665D] dark:text-[#9DB2A8]">
                    Languages: {d.spokenLanguages.join(', ')}
                  </p>
                </div>
                <div className="flex flex-wrap gap-2">
                  <Button
                    variant={isSelected ? 'calm' : 'outline'}
                    onClick={() => void setSelectedDistrict(d.name)}
                    className="text-xs min-h-[38px]"
                  >
                    {isSelected ? 'Selected' : 'Set as My District'}
                  </Button>
                  <Link to={`/finder?district=${encodeURIComponent(d.name)}`}>
                    <Button variant="ghost" className="text-xs min-h-[38px]">
                      Centres →
                    </Button>
                  </Link>
                </div>
              </Card>
            );
          })}
        </div>
      </section>

      <Card tone="sand" className="flex items-start gap-2.5 text-xs text-[#3E4E47] dark:text-[#B9CBC2]">
        <ShieldAlert className="h-4 w-4 shrink-0 mt-0.5 text-[#9B6B1E] dark:text-[#E6A84A]" />
        <span>
          District summaries are labelled <strong>DEMO DATA</strong> or <strong>UNVERIFIED</strong> until confirmed with official Uttarakhand district health authorities. For verified support today, dial <strong>14446</strong> or <strong>14416</strong>.
        </span>
      </Card>
    </div>
  );
};
