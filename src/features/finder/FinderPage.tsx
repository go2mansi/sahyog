import React, { useMemo, useState } from 'react';
import { useLiveQuery } from 'dexie-react-hooks';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import {
  Bookmark,
  BookmarkCheck,
  ChevronRight,
  Clock,
  Filter,
  Info,
  MapPin,
  Phone,
  Search,
  Video,
} from 'lucide-react';
import { Card } from '../../components/Card';
import { Button } from '../../components/Button';
import { Badge } from '../../components/Badge';
import { StatusBadge } from '../../components/StatusBadge';
import { UttarakhandSvgMap } from '../../components/UttarakhandSvgMap';
import { OpenStreetMapView } from '../../components/OpenStreetMapView';
import { DEMO_FACILITIES, UTTARAKHAND_DISTRICTS, type DemoFacility } from '../../data/facilities';
import { db, recordLocalMetric } from '../../db/db';
import { getScopedSupportPlans } from '../../db/accountData';
import type { ReferralStatus } from '../../db/types';
import { useApp } from '../../app/AppContext';

const SERVICE_TYPES = ['All', 'Outpatient', 'Inpatient', 'Counselling', 'Youth Friendly', 'Detox Support'] as const;

export const FinderPage: React.FC = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { selectedDistrict, setSelectedDistrict, activeAccountId, role } = useApp();

  const initialDistrict = searchParams.get('district') || 'All';
  const [districtFilter, setDistrictFilter] = useState<string>(initialDistrict);
  const [serviceFilter, setServiceFilter] = useState<string>('All');
  const [languageFilter, setLanguageFilter] = useState<string>('All');
  const [teleOnly, setTeleOnly] = useState(false);
  const [eveningOnly, setEveningOnly] = useState(false);
  const [query, setQuery] = useState('');

  const savedPlans = useLiveQuery(
    () => getScopedSupportPlans(activeAccountId),
    [activeAccountId]
  );
  const savedMap = useMemo(() => {
    const map = new Map<string, ReferralStatus>();
    (savedPlans ?? []).forEach((p) => {
      const rawId = p.facilityId.includes('::')
        ? p.facilityId.split('::').slice(1).join('::')
        : p.facilityId;
      map.set(rawId, p.status);
    });
    return map;
  }, [savedPlans]);

  const filteredFacilities = useMemo(() => {
    return DEMO_FACILITIES.filter((fac) => {
      if (districtFilter !== 'All' && fac.district !== districtFilter) return false;
      if (serviceFilter !== 'All' && !fac.serviceTypes.includes(serviceFilter as DemoFacility['serviceTypes'][number])) {
        return false;
      }
      if (languageFilter !== 'All' && !fac.languages.includes(languageFilter)) return false;
      if (teleOnly && !fac.teleconsultation) return false;
      if (eveningOnly && !fac.eveningHours) return false;
      if (query.trim()) {
        const q = query.trim().toLowerCase();
        const hay = `${fac.name} ${fac.district} ${fac.services.join(' ')} ${fac.approximateLocation}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [districtFilter, serviceFilter, languageFilter, teleOnly, eveningOnly, query]);

  const handleToggleSave = async (fac: DemoFacility) => {
    const scopedKey = activeAccountId ? `${activeAccountId}::${fac.id}` : fac.id;
    const existing = await db.supportPlan.get(scopedKey);
    if (existing) {
      await db.supportPlan.delete(scopedKey);
    } else {
      const now = new Date().toISOString();
      await db.supportPlan.put({
        facilityId: scopedKey,
        accountId: activeAccountId || 'guest_explore',
        ownerRole: role,
        facilityName: fac.name,
        district: fac.district,
        savedAt: now,
        planToContact: true,
        reminderEnabled: false,
        status: 'saved',
        updatedAt: now,
      });
      await recordLocalMetric('facility_viewed', fac.district);
    }
  };

  const handleUpdateReferralStatus = async (scopedFacilityId: string, status: ReferralStatus) => {
    const existing = await db.supportPlan.get(scopedFacilityId);
    if (!existing) return;
    await db.supportPlan.put({
      ...existing,
      status,
      updatedAt: new Date().toISOString(),
    });
  };

  const handleMapSelectDistrict = (d: string) => {
    setDistrictFilter((prev) => (prev === d ? 'All' : d));
    void setSelectedDistrict(d);
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div>
          <h1 className="text-2xl font-bold text-[#12372A] dark:text-[#ECF3EE]">
            Treatment & Support Centre Finder
          </h1>
          <p className="mt-1 text-sm text-[#4A5B53] dark:text-[#B9CBC2]">
            All 13 districts of Uttarakhand available offline. Tap any district on the map or filter by support type.
          </p>
        </div>
        <div className="flex flex-wrap gap-1.5">
          <StatusBadge status="SIMULATED DEMONSTRATION" />
          <Badge tone="amber">DEMO DATA — NOT ACCREDITED</Badge>
        </div>
      </div>

      {/* Honesty notice */}
      <Card tone="sand" className="flex items-start gap-2.5 text-xs text-[#3E4E47] dark:text-[#D5DFDA]">
        <Info className="h-4 w-4 shrink-0 mt-0.5 text-[#9B6B1E] dark:text-[#E6A84A]" />
        <span>
          Every centre listed below is <strong>DEMO DATA</strong> or <strong>UNVERIFIED</strong> for hackathon demonstration. Sahyog never claims government accreditation without official verification. For verified real-time public referrals right now, call <strong>14446</strong> or <strong>14416</strong>.
        </span>
      </Card>

      {/* Default 100% Offline 13-District SVG Map */}
      <UttarakhandSvgMap
        selectedDistrict={districtFilter === 'All' ? selectedDistrict : districtFilter}
        onSelectDistrict={handleMapSelectDistrict}
      />

      {/* Optional User-Triggered Online OpenStreetMap */}
      <OpenStreetMapView
        facilities={filteredFacilities}
        selectedDistrict={districtFilter}
        onSelectFacility={(id) => navigate(`/finder/${id}`)}
      />

      {/* Filters */}
      <Card className="space-y-3">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-sm font-semibold text-[#12372A] dark:text-[#ECF3EE]">
            <Filter className="h-4 w-4 text-[#1F5B45] dark:text-[#8CC9E8]" />
            Filter Uttarakhand Directory
          </div>
          {(districtFilter !== 'All' || serviceFilter !== 'All' || languageFilter !== 'All' || teleOnly || eveningOnly || query) && (
            <button
              type="button"
              onClick={() => {
                setDistrictFilter('All');
                setServiceFilter('All');
                setLanguageFilter('All');
                setTeleOnly(false);
                setEveningOnly(false);
                setQuery('');
              }}
              className="text-xs font-semibold text-[#1F5B45] hover:underline dark:text-[#8CC9E8] cursor-pointer"
            >
              Reset filters
            </button>
          )}
        </div>

        <div className="relative">
          <Search className="h-4 w-4 absolute left-3 top-3.5 text-[#5A6B63]" aria-hidden="true" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by district, town, or support type..."
            aria-label="Search facilities"
            className="w-full min-h-[44px] rounded-xl border border-[#D5CEBF] bg-white pl-9 pr-3 text-sm text-[#26332E] dark:border-[#2C4A3F] dark:bg-[#0D1A15] dark:text-[#ECF3EE]"
          />
        </div>

        <div className="grid gap-2.5 sm:grid-cols-3">
          <label className="text-xs font-medium text-[#3E4E47] dark:text-[#B9CBC2]">
            District (All 13)
            <select
              value={districtFilter}
              onChange={(e) => setDistrictFilter(e.target.value)}
              className="mt-1 w-full min-h-[44px] rounded-xl border border-[#D5CEBF] bg-white px-3 text-sm text-[#26332E] dark:border-[#2C4A3F] dark:bg-[#0D1A15] dark:text-[#ECF3EE]"
            >
              <option value="All">All 13 Districts</option>
              {UTTARAKHAND_DISTRICTS.map((d) => (
                <option key={d} value={d}>
                  {d}
                </option>
              ))}
            </select>
          </label>

          <label className="text-xs font-medium text-[#3E4E47] dark:text-[#B9CBC2]">
            Service Type
            <select
              value={serviceFilter}
              onChange={(e) => setServiceFilter(e.target.value)}
              className="mt-1 w-full min-h-[44px] rounded-xl border border-[#D5CEBF] bg-white px-3 text-sm text-[#26332E] dark:border-[#2C4A3F] dark:bg-[#0D1A15] dark:text-[#ECF3EE]"
            >
              {SERVICE_TYPES.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </label>

          <label className="text-xs font-medium text-[#3E4E47] dark:text-[#B9CBC2]">
            Language Spoken
            <select
              value={languageFilter}
              onChange={(e) => setLanguageFilter(e.target.value)}
              className="mt-1 w-full min-h-[44px] rounded-xl border border-[#D5CEBF] bg-white px-3 text-sm text-[#26332E] dark:border-[#2C4A3F] dark:bg-[#0D1A15] dark:text-[#ECF3EE]"
            >
              <option value="All">Any Language</option>
              <option value="Hindi">Hindi</option>
              <option value="English">English</option>
              <option value="Garhwali">Garhwali</option>
              <option value="Kumaoni">Kumaoni</option>
            </select>
          </label>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setTeleOnly((v) => !v)}
            className={`min-h-[40px] rounded-xl border px-3 py-1.5 text-xs font-medium cursor-pointer ${
              teleOnly
                ? 'border-[#1F5B45] bg-[#D9EBDD] text-[#12372A] dark:bg-[#1D3E32] dark:text-[#ECF3EE]'
                : 'border-[#D5CEBF] bg-white text-[#3E4E47] dark:border-[#2C4A3F] dark:bg-[#13241E] dark:text-[#B9CBC2]'
            }`}
          >
            Teleconsultation available
          </button>
          <button
            type="button"
            onClick={() => setEveningOnly((v) => !v)}
            className={`min-h-[40px] rounded-xl border px-3 py-1.5 text-xs font-medium cursor-pointer ${
              eveningOnly
                ? 'border-[#1F5B45] bg-[#D9EBDD] text-[#12372A] dark:bg-[#1D3E32] dark:text-[#ECF3EE]'
                : 'border-[#D5CEBF] bg-white text-[#3E4E47] dark:border-[#2C4A3F] dark:bg-[#13241E] dark:text-[#B9CBC2]'
            }`}
          >
            Evening hours
          </button>
        </div>
      </Card>

      {/* Results List */}
      <section className="space-y-3">
        <p className="text-xs font-semibold text-[#4A5B53] dark:text-[#B9CBC2]">
          Showing {filteredFacilities.length} sample {filteredFacilities.length === 1 ? 'centre' : 'centres'}
        </p>

        {filteredFacilities.map((fac) => {
          const isSaved = savedMap.has(fac.id);
          return (
            <Card key={fac.id} className="space-y-3">
              <div className="flex flex-wrap items-start justify-between gap-2">
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-1.5 mb-1">
                    <Badge tone="amber">{fac.verificationStatus}</Badge>
                    <Badge tone="teal">{fac.district}</Badge>
                    {fac.teleconsultation && <Badge tone="indigo">Teleconsultation</Badge>}
                  </div>
                  <Link
                    to={`/finder/${fac.id}`}
                    className="text-base font-semibold text-[#12372A] hover:underline dark:text-[#ECF3EE]"
                  >
                    {fac.name}
                  </Link>
                  <p className="mt-1 flex items-center gap-1.5 text-xs text-[#4A5B53] dark:text-[#B9CBC2]">
                    <MapPin className="h-3.5 w-3.5 shrink-0" />
                    {fac.approximateLocation}
                  </p>
                </div>

                <Button
                  variant={isSaved ? 'calm' : 'outline'}
                  onClick={() => void handleToggleSave(fac)}
                  aria-label={isSaved ? 'Remove from My Support Plan' : 'Save to My Support Plan'}
                >
                  {isSaved ? <BookmarkCheck className="h-4 w-4" /> : <Bookmark className="h-4 w-4" />}
                  {isSaved ? 'Saved' : 'Save'}
                </Button>
              </div>

              <div className="flex flex-wrap gap-1.5 text-xs">
                {fac.services.map((s) => (
                  <span
                    key={s}
                    className="rounded-lg bg-[#F4E9D5]/80 px-2.5 py-1 text-[#26332E] dark:bg-[#1E3129] dark:text-[#D5E3DC]"
                  >
                    {s}
                  </span>
                ))}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#4A5B53] dark:text-[#B9CBC2] pt-2 border-t border-[#ECE7DA] dark:border-[#243E35]">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="inline-flex items-center gap-1">
                    <Clock className="h-3.5 w-3.5" /> {fac.timings}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Phone className="h-3.5 w-3.5" /> {fac.phone}
                  </span>
                  {fac.teleconsultation && (
                    <span className="inline-flex items-center gap-1">
                      <Video className="h-3.5 w-3.5" /> Remote options
                    </span>
                  )}
                </div>
                <Link
                  to={`/finder/${fac.id}`}
                  className="inline-flex items-center gap-1 font-semibold text-[#1F5B45] hover:underline dark:text-[#8CC9E8]"
                >
                  Details & source <ChevronRight className="h-4 w-4" />
                </Link>
              </div>
            </Card>
          );
        })}
      </section>

      {/* Saved Personal Support Plan Referral Tracker */}
      {savedPlans && savedPlans.length > 0 && (
        <Card tone="teal" className="space-y-3">
          <h2 className="text-base font-semibold text-[#12372A] dark:text-[#ECF3EE]">
            My Saved Support Centres ({savedPlans.length})
          </h2>
          <p className="text-xs text-[#26332E] dark:text-[#C5D8CE]">
            Track your own next steps privately in this browser — never shared with any centre.
          </p>
          <div className="space-y-2">
            {savedPlans.map((item) => (
              <div
                key={item.facilityId}
                className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-white/90 p-3 dark:bg-[#13241E]"
              >
                <div>
                  <p className="text-sm font-semibold text-[#12372A] dark:text-[#ECF3EE]">
                    {item.facilityName}
                  </p>
                  <p className="text-xs text-[#4A5B53] dark:text-[#B9CBC2]">{item.district}</p>
                </div>
                <select
                  aria-label={`Referral status for ${item.facilityName}`}
                  value={item.status}
                  onChange={(e) =>
                    void handleUpdateReferralStatus(item.facilityId, e.target.value as ReferralStatus)
                  }
                  className="min-h-[40px] rounded-xl border border-[#D5CEBF] bg-white px-2.5 text-xs text-[#26332E] dark:border-[#2C4A3F] dark:bg-[#0D1A15] dark:text-[#ECF3EE]"
                >
                  <option value="saved">Saved for later</option>
                  <option value="planned">Plan to call</option>
                  <option value="connected">Connected</option>
                  <option value="not_yet">Not ready yet</option>
                  <option value="need_another">Explore another option</option>
                </select>
              </div>
            ))}
          </div>
        </Card>
      )}
    </div>
  );
};
