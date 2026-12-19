import React from 'react';
import { motion } from 'framer-motion';
import BodyFigure from './BodyFigure';
import TShirtIcon, { WomensTopIcon, CheckAccentIcon } from './Icons';
import { ArrowRight, Sparkles } from 'lucide-react';

export default function HeroScreen({ profile, onStart, hasSavedProfile, onQuickDemo, onSwitchGender }) {
  const isWomen = (profile?.gender || 'women') === 'women';

  const previewBrands = isWomen
    ? [
        { name: 'ZARA', fit: '97% fit', size: 'S' },
        { name: 'MANGO', fit: '98% fit', size: 'M' },
        { name: 'URBANIC', fit: '96% fit', size: 'S' }
      ]
    : [
        { name: 'ZARA', fit: '96% fit', size: 'L' },
        { name: 'UNIQLO', fit: '98% fit', size: 'M' },
        { name: 'SNITCH', fit: '95% fit', size: 'L' }
      ];

  const previewMetrics = isWomen
    ? [
        { label: 'BUST', value: '88 CM' },
        { label: 'WAIST', value: '68 CM' },
        { label: 'HIPS', value: '94 CM' }
      ]
    : [
        { label: 'CHEST', value: '98 CM' },
        { label: 'WAIST', value: '82 CM' },
        { label: 'SHLDR', value: '46 CM' }
      ];

  const brandMarquee = isWomen
    ? ['ZARA', 'MANGO', 'H&M', 'UNIQLO', "LEVI'S", 'URBANIC', 'ASOS']
    : ['ZARA', 'H&M', 'UNIQLO', "LEVI'S", 'BEWAKOOF', 'SNITCH', 'NIKE'];

  return (
    <div className="min-h-[calc(100vh-65px)] flex flex-col justify-between py-6 sm:py-10 px-4 sm:px-6 max-w-5xl mx-auto">
      {/* Top Banner tag */}
      <motion.div
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="flex flex-col items-center gap-3"
      >
        <div
          className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full fitid-card text-[10px] sm:text-xs font-mono tracking-widest uppercase"
          style={{ color: 'var(--text-secondary)' }}
        >
          <Sparkles className="w-3.5 h-3.5 shrink-0" style={{ color: 'var(--accent-1)' }} />
          <span>INDIA&apos;S WOMEN &amp; MEN SIZING ENGINE • ₹ INR</span>
        </div>

        {/* Interactive theme preview switcher on Hero */}
        {onSwitchGender && (
          <div className="inline-flex items-center p-1 rounded-full fitid-card">
            <button
              type="button"
              onClick={() => isWomen || onSwitchGender()}
              className={`px-3.5 py-1 rounded-full text-[10px] font-mono font-bold uppercase tracking-wider transition-all cursor-pointer ${
                isWomen ? 'fitid-btn-primary text-white' : 'text-[#94A3B8] hover:text-white'
              }`}
            >
              Women&apos;s Edition
            </button>
            <button
              type="button"
              onClick={() => !isWomen || onSwitchGender()}
              className={`px-3.5 py-1 rounded-full text-[10px] font-mono font-bold uppercase tracking-wider transition-all cursor-pointer ${
                !isWomen ? 'fitid-btn-primary text-white' : 'text-[#94A3B8] hover:text-white'
              }`}
            >
              Men&apos;s Edition
            </button>
          </div>
        )}
      </motion.div>

      {/* Main Hero Header */}
      <div className="text-center mt-6 sm:mt-8 space-y-3">
        <motion.h1
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.05 }}
          className="text-3xl sm:text-5xl md:text-6xl font-black uppercase tracking-tight leading-[1.02]"
        >
          <span className="text-white">YOUR UNIVERSAL</span>
          <br />
          <span className="fitid-gradient-text">SIZE PROFILE</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.12 }}
          className="text-xs sm:text-sm font-mono tracking-widest uppercase"
          style={{ color: 'var(--text-secondary)' }}
        >
          ONE PROFILE. EVERY INDIAN STORE. DIRECT BUY LINKS.
        </motion.p>
      </div>

      {/* Hero Showcase: Body outline + Phone-style card */}
      <div className="my-8 sm:my-10 grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 items-center max-w-3xl mx-auto w-full">
        {/* Left: Body Outline Figure */}
        <motion.div
          key={`hero-fig-${profile?.gender || 'women'}`}
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.45 }}
          className="relative flex flex-col items-center justify-center fitid-card rounded-[20px] p-5 sm:p-7"
        >
          <div className="w-full flex items-center justify-between mb-1">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full" style={{ backgroundColor: 'var(--accent-1)' }} />
              <span className="text-[10px] font-mono tracking-widest uppercase font-semibold" style={{ color: 'var(--accent-1)' }}>
                {isWomen ? 'FEMALE TOPOLOGY' : 'MALE TOPOLOGY'}
              </span>
            </div>
            <span className="text-[9px] font-mono uppercase" style={{ color: 'var(--text-muted)' }}>
              VECTOR
            </span>
          </div>

          <div className="w-full max-w-[240px]">
            <BodyFigure
              gender={isWomen ? 'women' : 'men'}
              activePart={isWomen ? 'bust' : 'chest'}
              measurements={
                isWomen
                  ? { height: 166, bust: 88, waist: 68, hips: 94 }
                  : { height: 178, chest: 98, waist: 82, shoulder: 46 }
              }
              interactive={false}
              showActivePill={false}
            />
          </div>

          <span className="text-[10px] font-mono uppercase tracking-widest mt-1" style={{ color: 'var(--text-muted)' }}>
            PRECISION VECTOR ANATOMY
          </span>
        </motion.div>

        {/* Right: Phone-style card "Size profile" */}
        <motion.div
          key={`hero-phone-${profile?.gender || 'women'}`}
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.08 }}
          className="relative mx-auto w-full max-w-[320px] rounded-[28px] p-[1.5px] shadow-2xl"
          style={{
            background: 'linear-gradient(155deg, var(--accent-1), var(--accent-2) 50%, rgba(148,163,184,0.18))'
          }}
        >
          <div
            className="rounded-[26.5px] p-4 sm:p-5 flex flex-col justify-between h-full"
            style={{
              background: 'linear-gradient(180deg, #161829 0%, #0D0F1B 100%)',
              minHeight: '380px'
            }}
          >
            {/* Phone notch */}
            <div className="flex justify-between items-center mb-4 pb-2.5 border-b" style={{ borderColor: 'var(--border-subtle)' }}>
              <span className="text-[10px] font-mono text-slate-400">9:41</span>
              <div className="w-16 h-3.5 bg-[#08090F] border border-slate-700/50 rounded-full mx-auto" />
              <div className="w-3 h-2 border border-slate-400 rounded-[2px]" />
            </div>

            {/* Card Header */}
            <div className="space-y-1 mb-4">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-mono tracking-widest uppercase font-semibold" style={{ color: 'var(--accent-1)' }}>
                  FITID PASS • {isWomen ? "WOMEN'S" : "MEN'S"}
                </span>
                <CheckAccentIcon className="w-4 h-4" />
              </div>
              <h3 className="text-lg font-black uppercase tracking-tight text-white">
                SIZE PROFILE
              </h3>
              <p className="text-[11px]" style={{ color: 'var(--text-secondary)' }}>
                Sourced from official Indian store size charts
              </p>
            </div>

            {/* Quick Metrics Grid */}
            <div className="grid grid-cols-3 gap-2 mb-4">
              {previewMetrics.map((m) => (
                <div key={m.label} className="p-2.5 rounded-[10px] fitid-inset text-center">
                  <span className="text-[8px] font-mono uppercase block" style={{ color: 'var(--text-muted)' }}>
                    {m.label}
                  </span>
                  <span className="text-xs font-bold text-white tracking-tight">{m.value}</span>
                </div>
              ))}
            </div>

            {/* Brand Size Preview Stack */}
            <div className="space-y-2 mb-4">
              <div className="text-[10px] font-mono tracking-widest uppercase mb-1" style={{ color: 'var(--text-muted)' }}>
                RESOLVED SIZES
              </div>

              {previewBrands.map((b) => (
                <div
                  key={b.name}
                  className="flex items-center justify-between p-2.5 rounded-[10px] fitid-inset"
                >
                  <div className="flex items-center gap-2">
                    {isWomen ? (
                      <WomensTopIcon className="w-4 h-4" style={{ color: 'var(--accent-2)' }} />
                    ) : (
                      <TShirtIcon className="w-4 h-4" style={{ color: 'var(--accent-2)' }} />
                    )}
                    <span className="text-xs font-bold tracking-wider text-white">{b.name}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-mono" style={{ color: 'var(--accent-emerald)' }}>
                      {b.fit}
                    </span>
                    <span
                      className="w-6 h-6 rounded-[7px] flex items-center justify-center font-black text-xs text-white"
                      style={{
                        background: 'var(--accent-gradient-soft)',
                        border: '1px solid var(--chip-active-border)'
                      }}
                    >
                      {b.size}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            <div className="text-center pt-2 border-t" style={{ borderColor: 'var(--border-subtle)' }}>
              <span className="text-[10px] font-mono tracking-wider" style={{ color: 'var(--text-muted)' }}>
                TAP BELOW TO ENTER BIOMETRICS
              </span>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Supported Brands Marquee */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.25 }}
        className="w-full max-w-xl mx-auto py-3 px-4 rounded-[14px] fitid-card flex flex-wrap items-center justify-center sm:justify-between gap-2.5 sm:gap-3 text-xs font-bold tracking-widest uppercase mb-6"
        style={{ color: 'var(--text-secondary)' }}
      >
        {brandMarquee.map((name, i) => (
          <React.Fragment key={name}>
            <span className="hover:text-white transition-colors">{name}</span>
            {i < brandMarquee.length - 1 && (
              <span style={{ color: 'var(--accent-1)' }} className="opacity-50">•</span>
            )}
          </React.Fragment>
        ))}
      </motion.div>

      {/* Action CTA Buttons */}
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.2 }}
        className="flex flex-col sm:flex-row items-center justify-center gap-3 w-full max-w-md mx-auto"
      >
        <button
          onClick={onStart}
          className="w-full sm:w-auto flex-1 h-14 px-8 rounded-[14px] fitid-btn-primary font-extrabold uppercase tracking-wider text-sm flex items-center justify-center gap-3 cursor-pointer"
        >
          <span>{hasSavedProfile ? 'UPDATE BIOMETRICS' : 'GET STARTED'}</span>
          <ArrowRight className="w-4 h-4 stroke-[2.5]" />
        </button>

        {hasSavedProfile && (
          <button
            onClick={onQuickDemo}
            className="w-full sm:w-auto h-14 px-6 rounded-[14px] fitid-card hover:brightness-125 text-white font-bold uppercase tracking-wider text-xs flex items-center justify-center gap-2 transition-all active:scale-[0.98] cursor-pointer"
          >
            <span>VIEW SIZES</span>
          </button>
        )}
      </motion.div>
    </div>
  );
}
