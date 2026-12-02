import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { useLiveQuery } from 'dexie-react-hooks';
import {
  Accessibility,
  ArrowLeft,
  Bookmark,
  BookmarkCheck,
  Clock,
  Info,
  Languages,
  MapPin,
  Phone,
  ShieldCheck,
} from 'lucide-react';
import { Card } from '../../components/Card';
import { Button } from '../../components/Button';
import { Badge } from '../../components/Badge';
import { HelplineButton } from '../../components/HelplineButton';
import { DEMO_FACILITIES } from '../../data/facilities';
import { db } from '../../db/db';
import { useApp } from '../../app/AppContext';

export const FacilityDetailPage: React.FC = () => {
  const { id } = useParams();
  const { activeAccountId, role } = useApp();
  const facility = DEMO_FACILITIES.find((f) => f.id === id);
  const scopedKey = id ? (activeAccountId ? `${activeAccountId}::${id}` : id) : '';
  const saved = useLiveQuery(
    () => (scopedKey ? db.supportPlan.get(scopedKey) : undefined),
    [scopedKey]
  );

  if (!facility) {
    return (
      <div className="space-y-4">
        <Link to="/finder" className="inline-flex items-center gap-1.5 text-sm font-medium text-[#1F5B45] dark:text-[#8CC9E8]">
          <ArrowLeft className="h-4 w-4" /> Back to Treatment Centre Finder
        </Link>
        <Card tone="sand">
          <p className="text-sm text-[#3E4E47] dark:text-[#B9CBC2]">
            That sample centre record was not found.
          </p>
        </Card>
      </div>
    );
  }

  const handleToggleSave = async () => {
    if (saved) {
      await db.supportPlan.delete(scopedKey);
    } else {
      const now = new Date().toISOString();
      await db.supportPlan.put({
        facilityId: scopedKey,
        accountId: activeAccountId || 'guest_explore',
        ownerRole: role,
        facilityName: facility.name,
        district: facility.district,
        savedAt: now,
        planToContact: true,
        reminderEnabled: false,
        status: 'saved',
        updatedAt: now,
      });
    }
  };

  return (
    <div className="space-y-5">
      <Link
        to="/finder"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-[#1F5B45] hover:underline dark:text-[#8CC9E8]"
      >
        <ArrowLeft className="h-4 w-4" /> Back to Centre Finder
      </Link>

      <div className="space-y-2">
        <div className="flex flex-wrap gap-1.5">
          <Badge tone="amber">{facility.verificationStatus}</Badge>
          <Badge tone="teal">{facility.district}</Badge>
          {facility.teleconsultation && <Badge tone="indigo">Teleconsultation</Badge>}
        </div>
        <h1 className="text-2xl font-bold text-[#12372A] dark:text-[#ECF3EE]">{facility.name}</h1>
      </div>

      <Card tone="sand" className="flex items-start gap-2.5 text-xs text-[#3E4E47] dark:text-[#D5DFDA]">
        <Info className="h-4 w-4 shrink-0 mt-0.5 text-[#9B6B1E] dark:text-[#E6A84A]" />
        <div>
          <p className="font-semibold">Verification & Source Transparency</p>
          <p className="mt-0.5">
            <strong>Status:</strong> {facility.verificationStatus} · <strong>Source:</strong> {facility.source} ·{' '}
            <strong>Last Checked:</strong> {facility.lastVerified}
          </p>
          <p className="mt-1">
            Always verify live timings and official accreditation directly or via the National De-addiction Helpline (14446) before travelling.
          </p>
        </div>
      </Card>

      <Card className="space-y-4">
        <div className="grid gap-3 sm:grid-cols-2 text-sm">
          <div className="flex items-start gap-2.5">
            <MapPin className="h-4 w-4 mt-0.5 text-[#1F5B45] dark:text-[#8CC9E8]" />
            <div>
              <p className="font-semibold text-[#12372A] dark:text-[#ECF3EE]">Approximate Area</p>
              <p className="text-xs text-[#4A5B53] dark:text-[#B9CBC2]">{facility.approximateLocation}</p>
            </div>
          </div>
          <div className="flex items-start gap-2.5">
            <Clock className="h-4 w-4 mt-0.5 text-[#1F5B45] dark:text-[#8CC9E8]" />
            <div>
              <p className="font-semibold text-[#12372A] dark:text-[#ECF3EE]">Hours (Sample)</p>
              <p className="text-xs text-[#4A5B53] dark:text-[#B9CBC2]">{facility.timings}</p>
            </div>
          </div>
          <div className="flex items-start gap-2.5">
            <Languages className="h-4 w-4 mt-0.5 text-[#1F5B45] dark:text-[#8CC9E8]" />
            <div>
              <p className="font-semibold text-[#12372A] dark:text-[#ECF3EE]">Languages</p>
              <p className="text-xs text-[#4A5B53] dark:text-[#B9CBC2]">{facility.languages.join(', ')}</p>
            </div>
          </div>
          <div className="flex items-start gap-2.5">
            <Accessibility className="h-4 w-4 mt-0.5 text-[#1F5B45] dark:text-[#8CC9E8]" />
            <div>
              <p className="font-semibold text-[#12372A] dark:text-[#ECF3EE]">Accessibility Notes</p>
              <p className="text-xs text-[#4A5B53] dark:text-[#B9CBC2]">{facility.accessibilityNotes}</p>
            </div>
          </div>
          <div className="flex items-start gap-2.5">
            <Phone className="h-4 w-4 mt-0.5 text-[#1F5B45] dark:text-[#8CC9E8]" />
            <div>
              <p className="font-semibold text-[#12372A] dark:text-[#ECF3EE]">Demo Contact Placeholder</p>
              <p className="text-xs text-[#4A5B53] dark:text-[#B9CBC2]">{facility.phone}</p>
            </div>
          </div>
          <div className="flex items-start gap-2.5">
            <ShieldCheck className="h-4 w-4 mt-0.5 text-[#1F5B45] dark:text-[#8CC9E8]" />
            <div>
              <p className="font-semibold text-[#12372A] dark:text-[#ECF3EE]">Support Areas</p>
              <p className="text-xs text-[#4A5B53] dark:text-[#B9CBC2]">{facility.dependenceTypes.join(', ')}</p>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap gap-2 pt-2 border-t border-[#ECE7DA] dark:border-[#243E35]">
          <Button variant={saved ? 'calm' : 'primary'} onClick={() => void handleToggleSave()}>
            {saved ? <BookmarkCheck className="h-4 w-4" /> : <Bookmark className="h-4 w-4" />}
            {saved ? 'Saved to My Support Plan' : 'Save to My Support Plan'}
          </Button>
          <Link to="/passport">
            <Button variant="outline">Include in Offline Help Passport</Button>
          </Link>
        </div>
      </Card>

      <Card tone="teal" className="space-y-2.5">
        <p className="text-sm font-semibold text-[#12372A] dark:text-[#ECF3EE]">
          Need a verified public referral today?
        </p>
        <div className="grid gap-2.5 sm:grid-cols-2">
          <HelplineButton number="14446" title="National De-addiction Helpline" subtitle="Verified public referral guidance" tone="teal" />
          <HelplineButton number="14416" title="Tele-MANAS Support" subtitle="24×7 mental health & counselling" tone="indigo" />
        </div>
      </Card>
    </div>
  );
};
