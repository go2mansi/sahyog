import React from 'react';
import { SAHYOG_TRAIL_STAGES } from '../data/innovationData';

interface SahyogTrailIllustrationProps {
  points: number;
  currentStageIndex: number;
}

/**
 * Original inline SVG Himalayan Trail illustration featuring:
 * - Himalayan sky & sunrise saffron glow
 * - Snow-capped peaks, pine forest silhouettes, drifting clouds
 * - Winding 5-stage mountain trail (Base Camp -> Pine Forest -> Meadow -> Ridge -> Summit)
 * - Dynamic progress marker & growing deodar sapling responding to voluntary engagement points
 */
export const SahyogTrailIllustration: React.FC<SahyogTrailIllustrationProps> = ({
  points,
  currentStageIndex,
}) => {
  const activeStage = SAHYOG_TRAIL_STAGES[currentStageIndex] ?? SAHYOG_TRAIL_STAGES[0];
  const saplingScale = Math.min(1.35, 0.72 + currentStageIndex * 0.16);

  return (
    <div className="overflow-hidden rounded-2xl border border-[#C6DFD0] bg-[#DCEFF7] dark:border-[#27443A] dark:bg-[#132924]">
      <svg
        viewBox="0 0 360 205"
        className="w-full h-auto block"
        role="img"
        aria-label={`Sahyog Himalayan Trail illustration showing stage ${activeStage.name} with ${points} Sahyog Points`}
      >
        <defs>
          <linearGradient id="himalayanSky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#8CC9E8" />
            <stop offset="58%" stopColor="#DCEFF7" />
            <stop offset="100%" stopColor="#F4E9D5" />
          </linearGradient>
          <linearGradient id="mountainBack" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#2A6B52" />
            <stop offset="100%" stopColor="#12372A" />
          </linearGradient>
          <linearGradient id="meadowSlope" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#D9EBDD" />
            <stop offset="100%" stopColor="#9BC4AA" />
          </linearGradient>
        </defs>

        {/* Sky */}
        <rect width="360" height="205" fill="url(#himalayanSky)" />

        {/* Sunrise Saffron Sun */}
        <circle cx="296" cy="44" r="22" fill="#E6A84A" opacity="0.92" />
        <circle cx="296" cy="44" r="32" fill="#E6A84A" opacity="0.22" />

        {/* Soft Clouds */}
        <g fill="#FAF9F4" opacity="0.88">
          <ellipse cx="74" cy="36" rx="26" ry="8" />
          <ellipse cx="92" cy="33" rx="18" ry="7" />
          <ellipse cx="204" cy="28" rx="22" ry="6.5" />
          <ellipse cx="220" cy="26" rx="14" ry="5.5" />
        </g>

        {/* Distant Himalayan Peaks */}
        <path
          d="M0 132 L68 62 L130 112 L206 42 L274 96 L320 52 L360 94 L360 205 L0 205 Z"
          fill="url(#mountainBack)"
        />
        {/* Snow caps */}
        <path d="M206 42 L182 68 L198 71 L208 62 L219 72 L231 64 Z" fill="#FAF9F4" />
        <path d="M320 52 L302 70 L315 73 L324 66 L334 73 Z" fill="#FAF9F4" />
        <path d="M68 62 L52 80 L64 82 L73 75 L82 82 Z" fill="#FAF9F4" opacity="0.9" />

        {/* Foreground Rolling Meadow & Forest Slope */}
        <path
          d="M0 148 Q95 112 186 124 T360 88 L360 205 L0 205 Z"
          fill="url(#meadowSlope)"
        />
        <path
          d="M0 168 Q125 142 230 156 T360 132 L360 205 L0 205 Z"
          fill="#1F5B45"
          opacity="0.92"
        />

        {/* Pine Trees */}
        <g fill="#12372A">
          {[
            { x: 24, y: 158, s: 0.9 },
            { x: 84, y: 146, s: 1.05 },
            { x: 102, y: 152, s: 0.85 },
            { x: 148, y: 136, s: 0.8 },
            { x: 234, y: 122, s: 0.78 },
            { x: 280, y: 112, s: 0.72 },
            { x: 340, y: 124, s: 0.9 },
          ].map((tree, idx) => (
            <g key={idx} transform={`translate(${tree.x}, ${tree.y}) scale(${tree.s})`}>
              <polygon points="0,-24 -9,-4 9,-4" />
              <polygon points="0,-16 -11,4 11,4" />
              <rect x="-2" y="4" width="4" height="6" fill="#3C2F22" />
            </g>
          ))}
        </g>

        {/* Winding Trail Path across all 5 stages */}
        <path
          d="M 48 162 C 80 156, 94 144, 118 138 C 146 130, 158 118, 186 112 C 216 105, 232 94, 256 88 C 280 82, 298 72, 314 64"
          fill="none"
          stroke="#F4E9D5"
          strokeWidth="6"
          strokeLinecap="round"
          strokeDasharray="1 0"
          opacity="0.92"
        />
        <path
          d="M 48 162 C 80 156, 94 144, 118 138 C 146 130, 158 118, 186 112 C 216 105, 232 94, 256 88 C 280 82, 298 72, 314 64"
          fill="none"
          stroke="#12372A"
          strokeWidth="1.4"
          strokeDasharray="4 4"
          opacity="0.55"
        />

        {/* Stage Nodes */}
        {SAHYOG_TRAIL_STAGES.map((stage, idx) => {
          const reached = idx <= currentStageIndex;
          return (
            <g key={stage.id}>
              <circle
                cx={stage.markerX}
                cy={stage.markerY}
                r={idx === currentStageIndex ? 8 : 5}
                fill={reached ? '#E6A84A' : '#FAF9F4'}
                stroke="#12372A"
                strokeWidth="2"
              />
              <text
                x={stage.markerX}
                y={stage.markerY + 21}
                textAnchor="middle"
                fontSize="8.5"
                fontWeight={idx === currentStageIndex ? '700' : '500'}
                fill="#FAF9F4"
              >
                {stage.name}
              </text>
            </g>
          );
        })}

        {/* Active Trail Marker Halo */}
        <circle
          cx={activeStage.markerX}
          cy={activeStage.markerY}
          r="13"
          fill="none"
          stroke="#E6A84A"
          strokeWidth="2"
          opacity="0.85"
        />

        {/* Growing Himalayan Sapling Element (Bottom Left Emblem) */}
        <g transform={`translate(34, 194) scale(${saplingScale})`}>
          <path d="M0 0 L0 -16" stroke="#F4E9D5" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M0 -8 C-9 -12, -10 -19, -2 -17 C-1 -14, -1 -11, 0 -8 Z" fill="#D9EBDD" />
          <path d="M0 -11 C9 -15, 10 -22, 2 -20 C1 -17, 1 -14, 0 -11 Z" fill="#8CC9E8" />
        </g>
      </svg>
    </div>
  );
};
