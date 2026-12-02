import React, { useEffect, useRef, useState } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { Globe, Info, WifiOff } from 'lucide-react';
import type { DemoFacility } from '../data/facilities';
import { Button } from './Button';
import { Card } from './Card';
import { Badge } from './Badge';
import { useApp } from '../app/AppContext';

interface OpenStreetMapViewProps {
  facilities: DemoFacility[];
  selectedDistrict: string;
  onSelectFacility?: (facilityId: string) => void;
}

/**
 * Opt-in Leaflet + OpenStreetMap viewer.
 * Zero external network calls occur until the user explicitly taps "Load Online OpenStreetMap View".
 * Uses inline SVG divIcons so zero external marker image URLs are ever requested.
 */
export const OpenStreetMapView: React.FC<OpenStreetMapViewProps> = ({
  facilities,
  selectedDistrict,
  onSelectFacility,
}) => {
  const { isOnline } = useApp();
  const [mapRequested, setMapRequested] = useState(false);
  const mapContainerRef = useRef<HTMLDivElement | null>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);

  useEffect(() => {
    if (!mapRequested || !isOnline || !mapContainerRef.current) return;

    if (mapInstanceRef.current) {
      mapInstanceRef.current.remove();
      mapInstanceRef.current = null;
    }

    const centerLat =
      facilities.length > 0
        ? facilities.reduce((sum, f) => sum + f.lat, 0) / facilities.length
        : 30.0668;
    const centerLng =
      facilities.length > 0
        ? facilities.reduce((sum, f) => sum + f.lng, 0) / facilities.length
        : 79.0193;

    const map = L.map(mapContainerRef.current, {
      center: [centerLat, centerLng],
      zoom: selectedDistrict === 'All' ? 8 : 10,
      scrollWheelZoom: false,
    });

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; OpenStreetMap contributors (Geographic reference only)',
      maxZoom: 17,
    }).addTo(map);

    const markerIcon = L.divIcon({
      className: 'sahyog-osm-pin',
      html: `<div style="width:24px;height:24px;border-radius:9999px;background:#1F5B45;border:3px solid #FAF9F4;box-shadow:0 2px 6px rgba(18,55,42,0.35);"></div>`,
      iconSize: [24, 24],
      iconAnchor: [12, 12],
    });

    facilities.forEach((fac) => {
      const marker = L.marker([fac.lat, fac.lng], { icon: markerIcon }).addTo(map);
      const popupEl = document.createElement('div');
      popupEl.style.fontFamily = 'system-ui, sans-serif';
      popupEl.style.fontSize = '12px';
      popupEl.style.maxWidth = '210px';
      const title = document.createElement('strong');
      title.textContent = fac.name;
      const meta = document.createElement('div');
      meta.textContent = `${fac.district} · ${fac.verificationStatus}`;
      meta.style.marginTop = '2px';
      meta.style.color = '#4A5B53';
      const loc = document.createElement('div');
      loc.textContent = fac.approximateLocation;
      loc.style.marginTop = '4px';
      popupEl.appendChild(title);
      popupEl.appendChild(meta);
      popupEl.appendChild(loc);
      if (onSelectFacility) {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.textContent = 'View facility details →';
        btn.style.marginTop = '6px';
        btn.style.color = '#1F5B45';
        btn.style.fontWeight = '600';
        btn.style.background = 'none';
        btn.style.border = 'none';
        btn.style.padding = '0';
        btn.style.cursor = 'pointer';
        btn.onclick = () => onSelectFacility(fac.id);
        popupEl.appendChild(btn);
      }
      marker.bindPopup(popupEl);
    });

    mapInstanceRef.current = map;

    return () => {
      map.remove();
      mapInstanceRef.current = null;
    };
  }, [mapRequested, isOnline, facilities, selectedDistrict, onSelectFacility]);

  if (!mapRequested) {
    return (
      <Card tone="glacier" className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 text-sm font-semibold text-[#12372A] dark:text-[#ECF3EE]">
            <Globe className="h-4 w-4 text-[#1F5B45] dark:text-[#8CC9E8]" />
            Optional Online OpenStreetMap View
          </div>
          <Badge tone="indigo">Requires Internet</Badge>
        </div>
        <p className="text-xs leading-relaxed text-[#26332E] dark:text-[#C5D8CE]">
          To keep Sahyog 100% offline-first with zero hidden network calls, OpenStreetMap map tiles only load when you choose to open them. OpenStreetMap provides geographic reference only — it does <strong>not</strong> indicate government accreditation or clinical verification.
        </p>
        {isOnline ? (
          <Button variant="outline" onClick={() => setMapRequested(true)}>
            <Globe className="h-4 w-4" /> Load Online OpenStreetMap Map
          </Button>
        ) : (
          <div className="flex items-center gap-2 rounded-xl bg-[#F4E9D5] px-3 py-2 text-xs text-[#5E4014] dark:bg-[#2A2318] dark:text-[#F4D59A]">
            <WifiOff className="h-4 w-4 shrink-0" />
            <span>You are currently offline. Use the bundled 13-district Uttarakhand offline map above.</span>
          </div>
        )}
      </Card>
    );
  }

  return (
    <Card className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-sm font-semibold text-[#12372A] dark:text-[#ECF3EE]">
          <Globe className="h-4 w-4 text-[#1F5B45] dark:text-[#8CC9E8]" />
          OpenStreetMap View ({facilities.length} demo pins)
        </div>
        <Button variant="ghost" onClick={() => setMapRequested(false)} className="text-xs min-h-[36px]">
          Hide Online Map
        </Button>
      </div>
      {isOnline ? (
        <div
          ref={mapContainerRef}
          className="h-[300px] w-full rounded-xl overflow-hidden border border-[#D5CEBF] dark:border-[#2C4A3F] z-0"
          aria-label="OpenStreetMap interactive map of sample Uttarakhand facilities"
        />
      ) : (
        <div className="flex items-center gap-2 rounded-xl bg-[#F4E9D5] p-3 text-xs text-[#5E4014]">
          <WifiOff className="h-4 w-4 shrink-0" />
          <span>Internet connection lost. Switch back to the offline schematic map above.</span>
        </div>
      )}
      <div className="flex items-start gap-2 text-[11px] text-[#4A5B53] dark:text-[#B9CBC2]">
        <Info className="h-3.5 w-3.5 shrink-0 mt-0.5" />
        <span>
          OpenStreetMap tiles are geographic reference only and are not medical accreditation. All pins shown are DEMO DATA / UNVERIFIED sample locations.
        </span>
      </div>
    </Card>
  );
};
