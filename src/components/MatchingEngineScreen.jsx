import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Cpu } from 'lucide-react';
import { getBrandsByGender } from '../data/sizeCharts';
import { matchBrandSize } from '../utils/matchingEngine';

export default function MatchingEngineScreen({ profile, onComplete }) {
  const [stage, setStage] = useState(0);
  const [progress, setProgress] = useState(15);
  const onCompleteRef = useRef(onComplete);

  useEffect(() => {
    onCompleteRef.current = onComplete;
  }, [onComplete]);

  const isWomen = profile.gender === 'women';
  const accent1 = isWomen ? '#F472B6' : '#38BDF8';
  const accent2 = isWomen ? '#A78BFA' : '#6366F1';
  const accent3 = isWomen ? '#818CF8' : '#7C3AED';

  const steps = isWomen
    ? [
        'Parsing female anatomical vector dimensions...',
        'Cross-referencing Zara, Mango, H&M, Uniqlo charts...',
        'Calculating bust-to-waist drop & hip curves...',
        'Calibrating ease allowances & resolving 8 brand sizes...'
      ]
    : [
        'Parsing anatomical vector dimensions...',
        'Cross-referencing European & Asian brand blocks...',
        'Calibrating ease allowances & fit preference...',
        'Resolving confidence indices across 8 brands...'
      ];

  const brandList = getBrandsByGender(profile.gender).slice(0, 6);
  const brandPreviewList = brandList.map((b) => ({
    name: b.name,
    size: matchBrandSize(profile, b).topSize
  }));

  useEffect(() => {
    const timer1 = setTimeout(() => { setStage(1); setProgress(45); }, 550);
    const timer2 = setTimeout(() => { setStage(2); setProgress(78); }, 1250);
    const timer3 = setTimeout(() => { setStage(3); setProgress(100); }, 1900);
    const timer4 = setTimeout(() => { onCompleteRef.current?.(); }, 2500);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
      clearTimeout(timer3);
      clearTimeout(timer4);
    };
  }, []);

  const chips = isWomen
    ? [
        { label: 'HEIGHT', value: `${Math.round(profile.height)} CM` },
        { label: 'BUST', value: `${Math.round(profile.bust || 88)} CM` },
        { label: 'WAIST', value: `${Math.round(profile.waist)} CM` },
        { label: 'HIPS', value: `${Math.round(profile.hips || 94)} CM` }
      ]
    : [
        { label: 'HEIGHT', value: `${Math.round(profile.height)} CM` },
        { label: 'CHEST', value: `${Math.round(profile.chest)} CM` },
        { label: 'WAIST', value: `${Math.round(profile.waist)} CM` },
        { label: 'SHOULDER', value: `${Math.round(profile.shoulder)} CM` }
      ];

  return (
    <div className="min-h-[calc(100vh-80px)] flex flex-col justify-center items-center py-8 px-4 sm:px-6 max-w-3xl mx-auto">
      {/* Top Header */}
      <motion.div
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-8 space-y-2"
      >
        <div
          className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full fitid-card text-[11px] font-mono tracking-widest uppercase"
          style={{ color: accent1 }}
        >
          <span className="w-2 h-2 rounded-full animate-ping" style={{ backgroundColor: accent1 }} />
          <span>{isWomen ? "WOMEN'S NEURAL FIT ENGINE" : "MEN'S NEURAL FIT ENGINE"}</span>
        </div>
        <h2 className="text-2xl sm:text-4xl font-black uppercase tracking-tight text-white">
          SIZE MATCHING <span className="fitid-gradient-text">ENGINE</span>
        </h2>
        <p className="text-xs font-mono tracking-wider uppercase" style={{ color: 'var(--text-secondary)' }}>
          MAPPING YOUR BIOMETRICS TO BRAND SIZE GEOMETRIES
        </p>
      </motion.div>

      {/* Diagram Container */}
      <div className="w-full relative flex flex-col items-center">
        {/* Row 1: 4 Measurement Chips */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 sm:gap-3 w-full max-w-xl z-10">
          {chips.map((chip, idx) => (
            <motion.div
              key={chip.label}
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.08 }}
              className="p-2.5 rounded-[12px] fitid-card text-center relative"
            >
              <div className="text-[9px] font-mono uppercase tracking-widest" style={{ color: 'var(--text-muted)' }}>
                {chip.label}
              </div>
              <div className="text-sm font-black text-white tracking-tight mt-0.5">
                {chip.value}
              </div>
              <div
                className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full"
                style={{ backgroundColor: accent1, boxShadow: `0 0 10px ${accent1}` }}
              />
            </motion.div>
          ))}
        </div>

        {/* SVG Connecting Lines (Top to Center) */}
        <div className="w-full max-w-xl h-14 relative my-[-2px]">
          <svg className="w-full h-full" viewBox="0 0 600 60" preserveAspectRatio="none">
            <defs>
              <linearGradient id="engineLineTop" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor={accent1} stopOpacity="0.6" />
                <stop offset="100%" stopColor={accent2} stopOpacity="0.7" />
              </linearGradient>
            </defs>
            <path d="M 75 0 C 75 30, 260 30, 260 60" stroke="url(#engineLineTop)" strokeWidth="1.6" fill="none" strokeDasharray="4 3" />
            <path d="M 225 0 C 225 30, 280 30, 280 60" stroke="url(#engineLineTop)" strokeWidth="1.6" fill="none" strokeDasharray="4 3" />
            <path d="M 375 0 C 375 30, 320 30, 320 60" stroke="url(#engineLineTop)" strokeWidth="1.6" fill="none" strokeDasharray="4 3" />
            <path d="M 525 0 C 525 30, 340 30, 340 60" stroke="url(#engineLineTop)" strokeWidth="1.6" fill="none" strokeDasharray="4 3" />

            <circle r="3.5" fill={accent1}>
              <animateMotion path="M 75 0 C 75 30, 260 30, 260 60" dur="1s" repeatCount="indefinite" />
            </circle>
            <circle r="3.5" fill={accent2}>
              <animateMotion path="M 225 0 C 225 30, 280 30, 280 60" dur="1.2s" repeatCount="indefinite" />
            </circle>
            <circle r="3.5" fill={accent1}>
              <animateMotion path="M 375 0 C 375 30, 320 30, 320 60" dur="1.1s" repeatCount="indefinite" />
            </circle>
            <circle r="3.5" fill={accent3}>
              <animateMotion path="M 525 0 C 525 30, 340 30, 340 60" dur="1.3s" repeatCount="indefinite" />
            </circle>
          </svg>
        </div>

        {/* Row 2: Central Engine Box */}
        <motion.div
          initial={{ scale: 0.95, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.35 }}
          className="w-full max-w-md rounded-[18px] p-[1.5px] relative z-10 shadow-2xl"
          style={{
            background: `linear-gradient(135deg, ${accent1}, ${accent2}, ${accent3})`,
            boxShadow: `0 18px 42px -12px var(--accent-glow)`
          }}
        >
          <div className="rounded-[16.5px] p-5 text-center" style={{ background: '#101322' }}>
            <div className="flex items-center justify-center gap-2.5 mb-2">
              <Cpu className="w-5 h-5 animate-spin" style={{ color: accent1, animationDuration: '5s' }} />
              <span className="text-base font-black uppercase tracking-tight text-white">
                SIZE MATCHING ENGINE
              </span>
            </div>

            <div className="text-xs font-mono min-h-[22px] flex items-center justify-center gap-2" style={{ color: 'var(--text-secondary)' }}>
              <span className="w-2 h-2 rounded-full shrink-0" style={{ backgroundColor: 'var(--accent-emerald)' }} />
              <span>{steps[stage]}</span>
            </div>

            {/* Gradient Progress Bar */}
            <div className="w-full rounded-full h-2.5 mt-4 overflow-hidden p-0.5 fitid-inset">
              <motion.div
                className="h-full rounded-full transition-all duration-300"
                style={{
                  width: `${progress}%`,
                  background: `linear-gradient(90deg, ${accent1}, ${accent2}, #34D399)`
                }}
              />
            </div>

            <div className="flex justify-between items-center mt-2 text-[10px] font-mono" style={{ color: 'var(--text-muted)' }}>
              <span>FIT: {profile.fitPreference.toUpperCase()}</span>
              <span style={{ color: 'var(--accent-emerald)' }} className="font-bold">{progress}%</span>
            </div>
          </div>
        </motion.div>

        {/* SVG Branching Lines (Center to Brands) */}
        <div className="w-full max-w-xl h-14 relative my-[-2px]">
          <svg className="w-full h-full" viewBox="0 0 600 60" preserveAspectRatio="none">
            <defs>
              <linearGradient id="engineLineBot" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor={accent2} stopOpacity="0.7" />
                <stop offset="100%" stopColor="#34D399" stopOpacity="0.55" />
              </linearGradient>
            </defs>
            <path d="M 300 0 C 300 25, 50 25, 50 60" stroke="url(#engineLineBot)" strokeWidth="1.5" fill="none" strokeDasharray="4 3" />
            <path d="M 300 0 C 300 25, 150 25, 150 60" stroke="url(#engineLineBot)" strokeWidth="1.5" fill="none" strokeDasharray="4 3" />
            <path d="M 300 0 C 300 25, 250 25, 250 60" stroke="url(#engineLineBot)" strokeWidth="1.5" fill="none" strokeDasharray="4 3" />
            <path d="M 300 0 C 300 25, 350 25, 350 60" stroke="url(#engineLineBot)" strokeWidth="1.5" fill="none" strokeDasharray="4 3" />
            <path d="M 300 0 C 300 25, 450 25, 450 60" stroke="url(#engineLineBot)" strokeWidth="1.5" fill="none" strokeDasharray="4 3" />
            <path d="M 300 0 C 300 25, 550 25, 550 60" stroke="url(#engineLineBot)" strokeWidth="1.5" fill="none" strokeDasharray="4 3" />

            <circle r="3" fill="#34D399">
              <animateMotion path="M 300 0 C 300 25, 50 25, 50 60" dur="1s" repeatCount="indefinite" />
            </circle>
            <circle r="3" fill={accent1}>
              <animateMotion path="M 300 0 C 300 25, 250 25, 250 60" dur="0.9s" repeatCount="indefinite" />
            </circle>
            <circle r="3" fill={accent2}>
              <animateMotion path="M 300 0 C 300 25, 450 25, 450 60" dur="1.1s" repeatCount="indefinite" />
            </circle>
            <circle r="3" fill="#34D399">
              <animateMotion path="M 300 0 C 300 25, 550 25, 550 60" dur="0.8s" repeatCount="indefinite" />
            </circle>
          </svg>
        </div>

        {/* Row 3: Branched Brand Mini Cards */}
        <div className="grid grid-cols-3 sm:grid-cols-6 gap-2 w-full max-w-xl z-10">
          {brandPreviewList.map((brand, idx) => (
            <motion.div
              key={brand.name}
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{
                opacity: stage >= 1 ? 1 : 0.35,
                scale: stage >= 2 ? 1 : 0.94
              }}
              transition={{ delay: 0.15 + idx * 0.08 }}
              className="p-2.5 rounded-[10px] fitid-card text-center"
              style={
                stage >= 2
                  ? { borderColor: 'var(--chip-active-border)' }
                  : undefined
              }
            >
              <div className="text-[9px] font-mono uppercase tracking-wider truncate" style={{ color: 'var(--text-secondary)' }}>
                {brand.name}
              </div>
              <div className="text-xs font-black mt-1.5">
                {stage >= 2 ? (
                  <span
                    className="font-mono px-2 py-0.5 rounded-md text-white"
                    style={{
                      background: 'var(--accent-gradient)',
                      boxShadow: '0 4px 12px -4px var(--accent-glow)'
                    }}
                  >
                    {brand.size}
                  </span>
                ) : (
                  <span className="text-slate-500 animate-pulse">...</span>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <div className="mt-8">
        <button
          onClick={() => onCompleteRef.current?.()}
          className="text-xs font-mono uppercase tracking-wider transition-colors underline underline-offset-4 cursor-pointer hover:text-white"
          style={{ color: 'var(--text-muted)' }}
        >
          SKIP ANIMATION →
        </button>
      </div>
    </div>
  );
}
