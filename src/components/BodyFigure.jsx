import React, { useId } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

function formatMetric(valueCm, unit) {
  const num = Number(valueCm) || 0;
  if (unit === 'in') {
    return `${(num / 2.54).toFixed(1)} IN`;
  }
  return `${Math.round(num)} CM`;
}

export default function BodyFigure({
  gender = 'women',
  activePart = null,
  onSelectPart = () => {},
  measurements = { height: 166, bust: 88, chest: 98, waist: 68, hips: 94, shoulder: 40 },
  unit = 'cm',
  showAllGuides = true,
  interactive = true,
  compact = false,
  showActivePill = true
}) {
  const uid = useId().replace(/:/g, '');
  const isPartActive = (part) => activePart === part;
  const isWomen = gender === 'women';

  const displayUpper = isWomen ? (measurements.bust || 88) : (measurements.chest || 98);
  const displayWaist = measurements.waist || (isWomen ? 68 : 82);
  const displayHips = measurements.hips || 94;
  const displayShoulder = measurements.shoulder || (isWomen ? 40 : 46);
  const displayHeight = measurements.height || (isWomen ? 166 : 178);

  const palette = isWomen
    ? {
        accent: '#F472B6',
        accent2: '#A78BFA',
        glowStop: '#EC4899',
        fillTop: '#241939',
        fillBottom: '#101222',
        strokeIdle: '#7E78B0',
        strokeSubtle: 'rgba(244, 114, 182, 0.25)',
        grid: 'rgba(196, 181, 253, 0.09)',
        badgeBg: 'rgba(18, 16, 32, 0.94)',
        badgeBorder: 'rgba(196, 181, 253, 0.26)',
        badgeText: '#E2E8F0',
        badgeActiveText: '#0A0614'
      }
    : {
        accent: '#38BDF8',
        accent2: '#818CF8',
        glowStop: '#0EA5E9',
        fillTop: '#13253E',
        fillBottom: '#0D1221',
        strokeIdle: '#6086AE',
        strokeSubtle: 'rgba(56, 189, 248, 0.25)',
        grid: 'rgba(125, 211, 252, 0.09)',
        badgeBg: 'rgba(12, 20, 36, 0.94)',
        badgeBorder: 'rgba(125, 211, 252, 0.26)',
        badgeText: '#E2E8F0',
        badgeActiveText: '#04121F'
      };

  const upperActive = isPartActive('bust') || isPartActive('chest');
  const waistActive = isPartActive('waist');
  const hipsActive = isPartActive('hips');
  const shoulderActive = isPartActive('shoulder');
  const heightActive = isPartActive('height');

  const bodyGradId = `bodyFill-${uid}`;
  const strokeGradId = `bodyStroke-${uid}`;
  const highlightGradId = `hlGlow-${uid}`;
  const ambientAuraId = `ambientAura-${uid}`;
  const glowFilterId = `softGlow-${uid}`;

  return (
    <div className="w-full flex flex-col items-center select-none">
      <div
        className={`relative flex items-center justify-center w-full mx-auto ${
          compact
            ? 'max-w-[200px] h-[285px]'
            : 'max-w-[270px] h-[300px] sm:h-[355px] md:h-[390px]'
        }`}
      >
        <svg
          viewBox="-18 16 336 468"
          className="w-full h-full"
          style={{ touchAction: 'manipulation' }}
          xmlns="http://www.w3.org/2000/svg"
          role="img"
          aria-label={isWomen ? 'Interactive women body measurement figure' : 'Interactive men body measurement figure'}
        >
          <defs>
            <linearGradient id={bodyGradId} x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor={palette.fillTop} />
              <stop offset="100%" stopColor={palette.fillBottom} />
            </linearGradient>

            <linearGradient id={strokeGradId} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor={palette.accent} stopOpacity="0.82" />
              <stop offset="55%" stopColor={palette.accent2} stopOpacity="0.68" />
              <stop offset="100%" stopColor={palette.strokeIdle} stopOpacity="0.6" />
            </linearGradient>

            <radialGradient id={highlightGradId} cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor={palette.glowStop} stopOpacity="0.48" />
              <stop offset="65%" stopColor={palette.accent2} stopOpacity="0.16" />
              <stop offset="100%" stopColor={palette.accent2} stopOpacity="0" />
            </radialGradient>

            <radialGradient id={ambientAuraId} cx="50%" cy="42%" r="48%">
              <stop offset="0%" stopColor={palette.accent2} stopOpacity="0.18" />
              <stop offset="55%" stopColor={palette.accent} stopOpacity="0.06" />
              <stop offset="100%" stopColor={palette.accent} stopOpacity="0" />
            </radialGradient>

            <filter id={glowFilterId} x="-40%" y="-40%" width="180%" height="180%">
              <feGaussianBlur stdDeviation="3.2" result="coloredBlur" />
              <feMerge>
                <feMergeNode in="coloredBlur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Soft ambient halo behind figure */}
          <ellipse cx="150" cy="230" rx="125" ry="185" fill={`url(#${ambientAuraId})`} />

          {/* Subtle precision datum grid */}
          <g stroke={palette.grid} strokeWidth="0.6" strokeDasharray="3 4">
            <line x1="65" y1="20" x2="65" y2="480" />
            <line x1="150" y1="20" x2="150" y2="480" />
            <line x1="235" y1="20" x2="235" y2="480" />
            <line x1="0" y1="120" x2="300" y2="120" />
            <line x1="0" y1="165" x2="300" y2="165" />
            <line x1="0" y1="222" x2="300" y2="222" />
            <line x1="0" y1="265" x2="300" y2="265" />
          </g>

          {/* VECTOR BODY SILHOUETTE */}
          <g>
            {isWomen ? (
              <>
                <path
                  d="M 150 44
                     C 160 44, 168 53, 168 66
                     C 168 78, 160 88, 150 88
                     C 140 88, 132 78, 132 66
                     C 132 53, 140 44, 150 44 Z"
                  fill={`url(#${bodyGradId})`}
                  stroke={`url(#${strokeGradId})`}
                  strokeWidth="1.6"
                />
                <path
                  d="M 145 87 L 145 106 M 155 87 L 155 106"
                  stroke={palette.strokeIdle}
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
                <path
                  d="M 145 106
                     C 135 108, 114 114, 102 122
                     C 98 126, 94 133, 91 146
                     L 84 220
                     C 82 230, 85 235, 90 235
                     C 95 235, 98 228, 101 218
                     L 106 172
                     C 107 165, 112 165, 115 174
                     C 118 190, 117 205, 115 224
                     C 113 234, 117 245, 126 260
                     C 130 268, 126 280, 124 300
                     L 106 385
                     L 102 460
                     C 102 467, 111 467, 114 460
                     L 130 375
                     L 144 280
                     L 150 276
                     L 156 280
                     L 170 375
                     L 186 460
                     C 189 467, 198 467, 198 460
                     L 194 385
                     L 176 300
                     C 174 280, 170 268, 174 260
                     C 183 245, 187 234, 185 224
                     C 183 205, 182 190, 185 174
                     C 188 165, 193 165, 194 172
                     L 199 218
                     C 202 228, 205 235, 210 235
                     C 215 235, 218 230, 216 220
                     L 209 146
                     C 206 133, 202 126, 198 122
                     C 186 114, 165 108, 155 106 Z"
                  fill={`url(#${bodyGradId})`}
                  stroke={`url(#${strokeGradId})`}
                  strokeWidth="1.6"
                  strokeLinejoin="round"
                />
                {/* Anatomical contour lines */}
                <path
                  d="M 130 162 C 140 174, 160 174, 170 162"
                  stroke={palette.strokeSubtle}
                  strokeWidth="1.2"
                  fill="none"
                />
                <path
                  d="M 134 220 Q 150 225 166 220"
                  stroke={palette.strokeSubtle}
                  strokeWidth="1"
                  fill="none"
                />
              </>
            ) : (
              <>
                <path
                  d="M 150 42
                     C 162 42, 170 52, 170 66
                     C 170 80, 162 90, 150 90
                     C 138 90, 130 80, 130 66
                     C 130 52, 138 42, 150 42 Z"
                  fill={`url(#${bodyGradId})`}
                  stroke={`url(#${strokeGradId})`}
                  strokeWidth="1.6"
                />
                <path
                  d="M 144 89 L 144 104 M 156 89 L 156 104"
                  stroke={palette.strokeIdle}
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
                <path
                  d="M 144 104
                     C 130 106, 105 112, 90 122
                     C 85 126, 80 134, 78 152
                     L 72 230
                     C 70 240, 72 245, 78 245
                     C 84 245, 87 238, 90 226
                     L 96 172
                     C 98 165, 102 165, 105 175
                     L 110 225
                     C 112 240, 114 250, 110 265
                     L 95 385
                     L 92 460
                     C 92 468, 102 468, 106 460
                     L 124 370
                     L 142 270
                     L 150 268
                     L 158 270
                     L 176 370
                     L 194 460
                     C 198 468, 208 468, 208 460
                     L 205 385
                     L 190 265
                     C 186 250, 188 240, 190 225
                     L 195 175
                     C 198 165, 202 165, 204 172
                     L 210 226
                     C 213 238, 216 245, 222 245
                     C 228 245, 230 240, 228 230
                     L 222 152
                     C 220 134, 215 126, 210 122
                     C 195 112, 170 106, 156 104 Z"
                  fill={`url(#${bodyGradId})`}
                  stroke={`url(#${strokeGradId})`}
                  strokeWidth="1.6"
                  strokeLinejoin="round"
                />
                <path
                  d="M 134 116 Q 150 121 166 116"
                  stroke={palette.strokeSubtle}
                  strokeWidth="1.1"
                  fill="none"
                />
                <path
                  d="M 122 167 Q 150 175 178 167"
                  stroke={palette.strokeSubtle}
                  strokeWidth="1.1"
                  fill="none"
                />
              </>
            )}
          </g>

          {/* 1. HEIGHT GUIDE */}
          <g
            className={`${interactive ? 'cursor-pointer' : ''} transition-opacity duration-200 ${
              heightActive ? 'opacity-100' : 'opacity-75 hover:opacity-100'
            }`}
            onClick={() => interactive && onSelectPart('height')}
          >
            <line
              x1="28"
              y1="40"
              x2="28"
              y2="464"
              stroke={heightActive ? palette.accent : palette.strokeIdle}
              strokeWidth={heightActive ? '2.1' : '1.1'}
              strokeDasharray={heightActive ? 'none' : '3 3'}
              filter={heightActive ? `url(#${glowFilterId})` : undefined}
            />
            <line x1="21" y1="40" x2="35" y2="40" stroke={heightActive ? palette.accent : palette.strokeIdle} strokeWidth="1.5" />
            <line x1="21" y1="464" x2="35" y2="464" stroke={heightActive ? palette.accent : palette.strokeIdle} strokeWidth="1.5" />
            <line x1="35" y1="40" x2="128" y2="40" stroke={palette.grid} strokeWidth="0.9" strokeDasharray="2 3" />
            <line x1="35" y1="464" x2="92" y2="464" stroke={palette.grid} strokeWidth="0.9" strokeDasharray="2 3" />

            {(showAllGuides || heightActive) && (
              <g transform="translate(26, 240)">
                <rect
                  x="-34"
                  y="-12"
                  width="68"
                  height="24"
                  rx="7"
                  fill={heightActive ? palette.accent : palette.badgeBg}
                  stroke={heightActive ? palette.accent : palette.badgeBorder}
                  strokeWidth="1"
                />
                <text
                  x="0"
                  y="0.5"
                  textAnchor="middle"
                  dominantBaseline="middle"
                  fontSize="9"
                  fontWeight="700"
                  letterSpacing="0.04em"
                  fill={heightActive ? palette.badgeActiveText : palette.badgeText}
                >
                  {formatMetric(displayHeight, unit)}
                </text>
              </g>
            )}
          </g>

          {/* 2. BUST / CHEST GUIDE */}
          <g
            className={`${interactive ? 'cursor-pointer' : ''} transition-opacity duration-200 ${
              upperActive ? 'opacity-100' : 'opacity-75 hover:opacity-100'
            }`}
            onClick={() => interactive && onSelectPart(isWomen ? 'bust' : 'chest')}
          >
            {upperActive && (
              <ellipse cx="150" cy="165" rx="60" ry="20" fill={`url(#${highlightGradId})`} />
            )}

            <line
              x1={isWomen ? '105' : '94'}
              y1="165"
              x2={isWomen ? '195' : '206'}
              y2="165"
              stroke={upperActive ? palette.accent : palette.strokeIdle}
              strokeWidth={upperActive ? '2.4' : '1.3'}
              strokeDasharray={upperActive ? 'none' : '4 3'}
              filter={upperActive ? `url(#${glowFilterId})` : undefined}
            />
            <circle
              cx={isWomen ? '105' : '94'}
              cy="165"
              r={upperActive ? '4' : '2.6'}
              fill={upperActive ? palette.accent : palette.accent2}
            />
            <circle
              cx={isWomen ? '195' : '206'}
              cy="165"
              r={upperActive ? '4' : '2.6'}
              fill={upperActive ? palette.accent : palette.accent2}
            />

            <line
              x1={isWomen ? '195' : '206'}
              y1="165"
              x2="236"
              y2="165"
              stroke={upperActive ? palette.accent : palette.strokeIdle}
              strokeWidth="1"
              strokeDasharray="2 2"
            />
            <g transform="translate(271, 165)">
              <rect
                x="-34"
                y="-12"
                width="68"
                height="24"
                rx="7"
                fill={upperActive ? palette.accent : palette.badgeBg}
                stroke={upperActive ? palette.accent : palette.badgeBorder}
                strokeWidth="1"
              />
              <text
                x="0"
                y="0.5"
                textAnchor="middle"
                dominantBaseline="middle"
                fontSize="9"
                fontWeight="700"
                letterSpacing="0.04em"
                fill={upperActive ? palette.badgeActiveText : palette.badgeText}
              >
                {formatMetric(displayUpper, unit)}
              </text>
            </g>
          </g>

          {/* 3. WAIST GUIDE */}
          <g
            className={`${interactive ? 'cursor-pointer' : ''} transition-opacity duration-200 ${
              waistActive ? 'opacity-100' : 'opacity-75 hover:opacity-100'
            }`}
            onClick={() => interactive && onSelectPart('waist')}
          >
            {waistActive && (
              <ellipse cx="150" cy="222" rx="52" ry="17" fill={`url(#${highlightGradId})`} />
            )}

            <line
              x1={isWomen ? '114' : '108'}
              y1="222"
              x2={isWomen ? '186' : '192'}
              y2="222"
              stroke={waistActive ? palette.accent : palette.strokeIdle}
              strokeWidth={waistActive ? '2.4' : '1.3'}
              strokeDasharray={waistActive ? 'none' : '4 3'}
              filter={waistActive ? `url(#${glowFilterId})` : undefined}
            />
            <circle
              cx={isWomen ? '114' : '108'}
              cy="222"
              r={waistActive ? '4' : '2.6'}
              fill={waistActive ? palette.accent : palette.accent2}
            />
            <circle
              cx={isWomen ? '186' : '192'}
              cy="222"
              r={waistActive ? '4' : '2.6'}
              fill={waistActive ? palette.accent : palette.accent2}
            />

            <line
              x1={isWomen ? '186' : '192'}
              y1="222"
              x2="236"
              y2="222"
              stroke={waistActive ? palette.accent : palette.strokeIdle}
              strokeWidth="1"
              strokeDasharray="2 2"
            />
            <g transform="translate(271, 222)">
              <rect
                x="-34"
                y="-12"
                width="68"
                height="24"
                rx="7"
                fill={waistActive ? palette.accent : palette.badgeBg}
                stroke={waistActive ? palette.accent : palette.badgeBorder}
                strokeWidth="1"
              />
              <text
                x="0"
                y="0.5"
                textAnchor="middle"
                dominantBaseline="middle"
                fontSize="9"
                fontWeight="700"
                letterSpacing="0.04em"
                fill={waistActive ? palette.badgeActiveText : palette.badgeText}
              >
                {formatMetric(displayWaist, unit)}
              </text>
            </g>
          </g>

          {/* 4. HIPS (Women) or SHOULDER (Men) */}
          {isWomen ? (
            <g
              className={`${interactive ? 'cursor-pointer' : ''} transition-opacity duration-200 ${
                hipsActive ? 'opacity-100' : 'opacity-75 hover:opacity-100'
              }`}
              onClick={() => interactive && onSelectPart('hips')}
            >
              {hipsActive && (
                <ellipse cx="150" cy="265" rx="60" ry="18" fill={`url(#${highlightGradId})`} />
              )}

              <line
                x1="104"
                y1="265"
                x2="196"
                y2="265"
                stroke={hipsActive ? palette.accent : palette.strokeIdle}
                strokeWidth={hipsActive ? '2.4' : '1.3'}
                strokeDasharray={hipsActive ? 'none' : '4 3'}
                filter={hipsActive ? `url(#${glowFilterId})` : undefined}
              />
              <circle cx="104" cy="265" r={hipsActive ? '4' : '2.6'} fill={hipsActive ? palette.accent : palette.accent2} />
              <circle cx="196" cy="265" r={hipsActive ? '4' : '2.6'} fill={hipsActive ? palette.accent : palette.accent2} />

              <line
                x1="196"
                y1="265"
                x2="236"
                y2="265"
                stroke={hipsActive ? palette.accent : palette.strokeIdle}
                strokeWidth="1"
                strokeDasharray="2 2"
              />
              <g transform="translate(271, 265)">
                <rect
                  x="-34"
                  y="-12"
                  width="68"
                  height="24"
                  rx="7"
                  fill={hipsActive ? palette.accent : palette.badgeBg}
                  stroke={hipsActive ? palette.accent : palette.badgeBorder}
                  strokeWidth="1"
                />
                <text
                  x="0"
                  y="0.5"
                  textAnchor="middle"
                  dominantBaseline="middle"
                  fontSize="9"
                  fontWeight="700"
                  letterSpacing="0.04em"
                  fill={hipsActive ? palette.badgeActiveText : palette.badgeText}
                >
                  {formatMetric(displayHips, unit)}
                </text>
              </g>
            </g>
          ) : (
            <g
              className={`${interactive ? 'cursor-pointer' : ''} transition-opacity duration-200 ${
                shoulderActive ? 'opacity-100' : 'opacity-75 hover:opacity-100'
              }`}
              onClick={() => interactive && onSelectPart('shoulder')}
            >
              {shoulderActive && (
                <ellipse cx="150" cy="120" rx="68" ry="16" fill={`url(#${highlightGradId})`} />
              )}

              <line
                x1="86"
                y1="120"
                x2="214"
                y2="120"
                stroke={shoulderActive ? palette.accent : palette.strokeIdle}
                strokeWidth={shoulderActive ? '2.4' : '1.3'}
                strokeDasharray={shoulderActive ? 'none' : '4 3'}
                filter={shoulderActive ? `url(#${glowFilterId})` : undefined}
              />
              <circle cx="86" cy="120" r={shoulderActive ? '4' : '2.6'} fill={shoulderActive ? palette.accent : palette.accent2} />
              <circle cx="214" cy="120" r={shoulderActive ? '4' : '2.6'} fill={shoulderActive ? palette.accent : palette.accent2} />

              <g transform="translate(150, 100)">
                <rect
                  x="-46"
                  y="-11"
                  width="92"
                  height="22"
                  rx="7"
                  fill={shoulderActive ? palette.accent : palette.badgeBg}
                  stroke={shoulderActive ? palette.accent : palette.badgeBorder}
                  strokeWidth="1"
                />
                <text
                  x="0"
                  y="0.5"
                  textAnchor="middle"
                  dominantBaseline="middle"
                  fontSize="8.5"
                  fontWeight="700"
                  letterSpacing="0.04em"
                  fill={shoulderActive ? palette.badgeActiveText : palette.badgeText}
                >
                  SHLDR {formatMetric(displayShoulder, unit)}
                </text>
              </g>
            </g>
          )}
        </svg>
      </div>

      {/* Inline active indicator — never overlaps border or tip box */}
      <AnimatePresence mode="wait">
        {showActivePill && activePart && (
          <motion.div
            key={activePart}
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -2 }}
            transition={{ duration: 0.18 }}
            className="mt-2 inline-flex items-center gap-2 px-3 py-1 rounded-full border text-[10px] font-mono tracking-widest uppercase"
            style={{
              background: 'var(--chip-active-bg)',
              borderColor: 'var(--chip-active-border)',
              color: 'var(--text-primary)'
            }}
          >
            <span
              className="w-1.5 h-1.5 rounded-full animate-pulse"
              style={{ backgroundColor: 'var(--accent-1)' }}
            />
            <span>
              MEASURING: <strong style={{ color: 'var(--accent-1)' }}>{activePart}</strong>
            </span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
