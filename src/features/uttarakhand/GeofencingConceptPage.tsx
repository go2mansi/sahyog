import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, MapPinOff, Navigation, ShieldCheck } from 'lucide-react';
import { Card } from '../../components/Card';
import { Button } from '../../components/Button';
import { Badge } from '../../components/Badge';
import { StatusBadge } from '../../components/StatusBadge';

export const GeofencingConceptPage: React.FC = () => {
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
            Geofencing Support Alerts
          </h1>
          <p className="mt-1 text-sm text-[#4A5B53] dark:text-[#B9CBC2]">
            Architectural transparency note explaining why background GPS geofencing is intentionally NOT implemented in this MVP.
          </p>
        </div>
        <div className="flex flex-wrap gap-1.5">
          <StatusBadge status="FUTURE SCOPE" />
          <Badge tone="amber">FUTURE RESEARCH CONCEPT — NOT IMPLEMENTED</Badge>
        </div>
      </div>

      <Card tone="sand" className="space-y-2.5">
        <div className="flex items-center gap-2 text-sm font-bold text-[#12372A] dark:text-[#ECF3EE]">
          <MapPinOff className="h-5 w-5 text-[#9B6B1E] dark:text-[#E6A84A]" />
          FUTURE RESEARCH CONCEPT — NOT IMPLEMENTED (ZERO GPS PERMISSIONS)
        </div>
        <p className="text-xs leading-relaxed text-[#3E4E47] dark:text-[#D5DFDA]">
          Sahyog does <strong>not</strong> request foreground or background GPS permissions, does <strong>not</strong> track user movement, and does <strong>not</strong> store coordinates of personal trigger spots. Instead, the MVP uses user-chosen manual selection across all 13 Uttarakhand districts.
        </p>
      </Card>

      <Card className="space-y-3">
        <div className="flex items-center gap-2 text-base font-semibold text-[#12372A] dark:text-[#ECF3EE]">
          <Navigation className="h-4 w-4 text-[#1F5B45] dark:text-[#8CC9E8]" />
          Mandatory Prerequisites Before Any Future Exploration
        </div>
        <ul className="list-disc pl-5 space-y-2 text-xs text-[#26332E] dark:text-[#D5E3DC]">
          <li>
            <strong>Explicit Opt-In Consent (DPDP Act, 2023):</strong> Strict default-off consent with plain-language explanation and single-tap revocation.
          </li>
          <li>
            <strong>100% On-Device Processing:</strong> Location checks would need to stay strictly on the user’s own phone with zero server transmission, zero third-party SDKs, and zero institutional access.
          </li>
          <li>
            <strong>Battery & Entry-Level Android Safety:</strong> Background geofencing can drain 2 GB RAM entry-level devices and produce false triggers in dense mountain/campus streets.
          </li>
          <li>
            <strong>Independent Clinical & Ethics Review:</strong> Must verify that location alerts do not accidentally cue cravings or create surveillance stigma for students.
          </li>
        </ul>
      </Card>

      <Card tone="teal" className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-start gap-2.5 text-xs text-[#12372A] dark:text-[#D5E9F3]">
          <ShieldCheck className="h-4 w-4 shrink-0 mt-0.5 text-[#1F5B45] dark:text-[#8CC9E8]" />
          <span>
            Want private local relevance right now without GPS? Use our offline 13-District Navigator.
          </span>
        </div>
        <Link to="/districts">
          <Button variant="primary" className="text-xs min-h-[38px]">
            Open 13-District Navigator
          </Button>
        </Link>
      </Card>
    </div>
  );
};
