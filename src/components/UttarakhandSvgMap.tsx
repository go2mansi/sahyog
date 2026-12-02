import React from 'react';
import { UTTARAKHAND_13_DISTRICTS } from '../data/uttarakhandDistricts';

interface UttarakhandSvgMapProps {
  selectedDistrict: string;
  onSelectDistrict: (districtName: string) => void;
}

/**
 * Bundled 100% offline schematic map of all 13 Uttarakhand districts.
 * Works with zero internet connectivity and requires zero GPS permissions.
 */
export const UttarakhandSvgMap: React.FC<UttarakhandSvgMapProps> = ({
  selectedDistrict,
  onSelectDistrict,
}) => {
  return (
    <div className="rounded-2xl border border-[#C6DFD0] bg-[#DCEFF7]/60 p-3 dark:border-[#27443A] dark:bg-[#132620]">
      <div className="flex items-center justify-between gap-2 px-1 pb-2 text-xs text-[#26332E] dark:text-[#D5E3DC]">
        <span className="font-semibold">Uttarakhand — 13 Districts (Offline Schematic Map)</span>
        <span className="text-[11px] opacity-80">Tap any district</span>
      </div>
      <svg
        viewBox="0 0 360 255"
        className="w-full h-auto block"
        role="group"
        aria-label="Interactive offline schematic map of all 13 districts of Uttarakhand"
      >
        {/* Stylised Uttarakhand state silhouette */}
        <path
          d="M 46 110 L 82 40 L 146 34 L 222 52 L 328 104 L 320 194 L 246 238 L 166 234 L 74 180 L 42 138 Z"
          fill="#D9EBDD"
          stroke="#1F5B45"
          strokeWidth="2"
          opacity="0.92"
        />

        {/* Garhwal / Kumaon subtle regional divider */}
        <path
          d="M 222 52 Q 204 132 180 228"
          fill="none"
          stroke="#1F5B45"
          strokeWidth="1.2"
          strokeDasharray="4 4"
          opacity="0.45"
        />
        <text x="112" y="28" fontSize="9" fontWeight="600" fill="#12372A" opacity="0.75">
          Garhwal Division
        </text>
        <text x="234" y="54" fontSize="9" fontWeight="600" fill="#12372A" opacity="0.75">
          Kumaon Division
        </text>

        {UTTARAKHAND_13_DISTRICTS.map((d) => {
          const active = selectedDistrict === d.name;
          return (
            <g
              key={d.name}
              role="button"
              tabIndex={0}
              aria-label={`Select ${d.name} district`}
              aria-pressed={active}
              onClick={() => onSelectDistrict(d.name)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onSelectDistrict(d.name);
                }
              }}
              className="cursor-pointer focus:outline-none"
            >
              {active && (
                <circle
                  cx={d.svgX}
                  cy={d.svgY}
                  r="13"
                  fill="#E6A84A"
                  opacity="0.35"
                />
              )}
              <circle
                cx={d.svgX}
                cy={d.svgY}
                r={active ? 7.5 : 5.5}
                fill={active ? '#E6A84A' : '#1F5B45'}
                stroke="#FAF9F4"
                strokeWidth="1.8"
              />
              <text
                x={d.svgX}
                y={d.svgY + 15}
                textAnchor="middle"
                fontSize={active ? '8.5' : '7.4'}
                fontWeight={active ? '700' : '600'}
                fill="#12372A"
              >
                {d.name === 'Udham Singh Nagar' ? 'US Nagar' : d.name === 'Pauri Garhwal' ? 'Pauri' : d.name === 'Tehri Garhwal' ? 'Tehri' : d.name}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
};
