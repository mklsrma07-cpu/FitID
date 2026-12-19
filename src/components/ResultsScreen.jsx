import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import TShirtIcon, { WomensTopIcon, DressIcon, PantsIcon, CheckAccentIcon } from './Icons';
import { Search, ChevronDown, ChevronUp, ArrowRight, Share2, ExternalLink } from 'lucide-react';
import { getProductPick } from '../data/productPicks';

export default function ResultsScreen({
  profile,
  matchedBrands,
  onEditProfile,
  onOpenShop,
  onOpenShare,
  onSwitchGender
}) {
  const isWomen = profile.gender === 'women';
  const [category, setCategory] = useState('tops'); // 'tops' | 'bottoms' | 'dresses'
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedBrand, setExpandedBrand] = useState(null);

  const toggleExpand = (brandId) => {
    setExpandedBrand(expandedBrand === brandId ? null : brandId);
  };

  const filteredBrands = matchedBrands.filter((b) => {
    return (
      b.brandName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      b.styleTag.toLowerCase().includes(searchQuery.toLowerCase())
    );
  });

  const activeCategory = !isWomen && category === 'dresses' ? 'tops' : category;

  return (
    <div className="py-6 sm:py-10 px-4 sm:px-6 max-w-5xl mx-auto">
      {/* Top Header */}
      <div className="text-center mb-6 sm:mb-8 space-y-2.5">
        <motion.div
          initial={{ opacity: 0, y: -6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25 }}
          className="inline-flex items-center gap-2 text-[10px] sm:text-[11px] font-mono tracking-widest uppercase px-3.5 py-1 rounded-full"
          style={{
            background: 'var(--accent-emerald-bg)',
            border: '1px solid var(--accent-emerald-border)',
            color: 'var(--accent-emerald)'
          }}
        >
          <CheckAccentIcon className="w-3.5 h-3.5" />
          <span>{isWomen ? "WOMEN'S RESOLUTION" : "MEN'S RESOLUTION"} • {matchedBrands.length} BRANDS MATCHED</span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 1, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="text-2xl sm:text-4xl md:text-5xl font-black uppercase tracking-tight leading-tight text-white"
        >
          SAME PERSON.
          <br />
          <span className="fitid-gradient-text">DIFFERENT BRAND SIZES.</span>
        </motion.h2>

        <p className="text-xs sm:text-sm font-mono tracking-wider uppercase max-w-lg mx-auto" style={{ color: 'var(--text-secondary)' }}>
          OFFICIAL INDIAN BRAND CHARTS MATCHED TO YOUR BIOMETRICS. TAP ANY BRAND TO BUY.
        </p>
      </div>

      {/* Summary Profile Banner */}
      <div className="mb-6 p-4 rounded-[16px] fitid-card flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <div className="flex items-center gap-1.5 mr-1">
            <span className="w-2 h-2 rounded-full" style={{ backgroundColor: 'var(--accent-1)' }} />
            <span className="text-xs font-mono font-bold uppercase" style={{ color: 'var(--accent-1)' }}>
              {isWomen ? "WOMEN'S FITID:" : "MEN'S FITID:"}
            </span>
          </div>

          {isWomen ? (
            <>
              <span className="px-2.5 py-1 rounded-[8px] fitid-inset text-[11px] font-bold text-white font-mono">
                BUST {Math.round(profile.bust || 88)} CM
              </span>
              <span className="px-2.5 py-1 rounded-[8px] fitid-inset text-[11px] font-bold text-white font-mono">
                WAIST {Math.round(profile.waist)} CM
              </span>
              <span className="px-2.5 py-1 rounded-[8px] fitid-inset text-[11px] font-bold text-white font-mono">
                HIPS {Math.round(profile.hips || 94)} CM
              </span>
            </>
          ) : (
            <>
              <span className="px-2.5 py-1 rounded-[8px] fitid-inset text-[11px] font-bold text-white font-mono">
                CHEST {Math.round(profile.chest)} CM
              </span>
              <span className="px-2.5 py-1 rounded-[8px] fitid-inset text-[11px] font-bold text-white font-mono">
                WAIST {Math.round(profile.waist)} CM
              </span>
              <span className="px-2.5 py-1 rounded-[8px] fitid-inset text-[11px] font-bold text-white font-mono">
                SHLDR {Math.round(profile.shoulder)} CM
              </span>
            </>
          )}
          <span
            className="px-2.5 py-1 rounded-[8px] text-[11px] font-mono font-semibold uppercase"
            style={{
              background: 'var(--chip-active-bg)',
              border: '1px solid var(--chip-active-border)',
              color: 'var(--accent-1)'
            }}
          >
            {profile.fitPreference} fit
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {onSwitchGender && (
            <button
              onClick={onSwitchGender}
              className="px-3 py-1.5 text-[11px] font-mono font-semibold tracking-wider text-white rounded-[9px] border transition-all uppercase cursor-pointer hover:brightness-125"
              style={{
                background: 'var(--bg-inset)',
                borderColor: 'var(--border-subtle)'
              }}
            >
              SWITCH TO {isWomen ? "MEN'S" : "WOMEN'S"}
            </button>
          )}

          <button
            onClick={onEditProfile}
            className="px-3 py-1.5 text-[11px] font-mono font-semibold tracking-wider text-white rounded-[9px] fitid-btn-primary uppercase cursor-pointer"
          >
            EDIT
          </button>

          {onOpenShare && (
            <button
              onClick={onOpenShare}
              title="Share FitID Card"
              aria-label="Share FitID Card"
              className="p-2 rounded-[9px] border text-[#CBD5E1] hover:text-white transition-all cursor-pointer"
              style={{
                background: 'var(--bg-inset)',
                borderColor: 'var(--border-subtle)'
              }}
            >
              <Share2 className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* Controls: Category Filter & Search */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 mb-6">
        <div className="flex items-center p-1 rounded-[12px] fitid-card w-full sm:w-auto">
          <button
            onClick={() => setCategory('tops')}
            className={`flex-1 sm:flex-none px-3 sm:px-4 py-2 text-[11px] font-bold tracking-wider uppercase rounded-[9px] transition-all flex items-center justify-center gap-1.5 cursor-pointer whitespace-nowrap ${
              activeCategory === 'tops' ? 'fitid-btn-primary text-white' : 'text-[#A5B4CC] hover:text-white'
            }`}
          >
            {isWomen ? <WomensTopIcon className="w-3.5 h-3.5" /> : <TShirtIcon className="w-3.5 h-3.5" />}
            <span>TOPS</span>
          </button>

          {isWomen && (
            <button
              onClick={() => setCategory('dresses')}
              className={`flex-1 sm:flex-none px-3 sm:px-4 py-2 text-[11px] font-bold tracking-wider uppercase rounded-[9px] transition-all flex items-center justify-center gap-1.5 cursor-pointer whitespace-nowrap ${
                activeCategory === 'dresses' ? 'fitid-btn-primary text-white' : 'text-[#A5B4CC] hover:text-white'
              }`}
            >
              <DressIcon className="w-3.5 h-3.5" />
              <span>DRESSES</span>
            </button>
          )}

          <button
            onClick={() => setCategory('bottoms')}
            className={`flex-1 sm:flex-none px-3 sm:px-4 py-2 text-[11px] font-bold tracking-wider uppercase rounded-[9px] transition-all flex items-center justify-center gap-1.5 cursor-pointer whitespace-nowrap ${
              activeCategory === 'bottoms' ? 'fitid-btn-primary text-white' : 'text-[#A5B4CC] hover:text-white'
            }`}
          >
            <PantsIcon className="w-3.5 h-3.5" />
            <span>{isWomen ? 'BOTTOMS' : 'PANTS'}</span>
          </button>
        </div>

        <div className="relative w-full sm:w-64">
          <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2" style={{ color: 'var(--text-muted)' }} />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="FILTER BRANDS..."
            className="w-full rounded-[12px] pl-9 pr-3 py-2 text-xs text-white placeholder:text-slate-500 focus:outline-none font-mono fitid-card"
          />
        </div>
      </div>

      {/* Brand Cards */}
      <div className="space-y-3">
        {filteredBrands.map((brand, idx) => {
          const isExpanded = expandedBrand === brand.brandId;
          const displaySize = activeCategory === 'bottoms' ? brand.bottomSize : brand.topSize;
          const pick = getProductPick(brand.brandId, profile.fitPreference);

          return (
            <motion.div
              key={brand.brandId}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.035 }}
              className={`rounded-[16px] fitid-card transition-all overflow-hidden ${
                isExpanded ? 'fitid-active-ring' : 'hover:border-slate-500/40'
              }`}
            >
              {/* Main Row */}
              <div
                onClick={() => toggleExpand(brand.brandId)}
                className="p-4 sm:p-5 flex items-center justify-between gap-3 cursor-pointer select-none"
              >
                {/* Left */}
                <div className="flex items-center gap-3 sm:gap-4 min-w-0">
                  <div
                    className="w-11 h-11 rounded-[12px] flex items-center justify-center shrink-0"
                    style={{
                      background: 'var(--accent-gradient-soft)',
                      border: '1px solid var(--chip-active-border)',
                      color: 'var(--accent-1)'
                    }}
                  >
                    {activeCategory === 'bottoms' ? (
                      <PantsIcon className="w-5 h-5" />
                    ) : activeCategory === 'dresses' ? (
                      <DressIcon className="w-5 h-5" />
                    ) : isWomen ? (
                      <WomensTopIcon className="w-5 h-5" />
                    ) : (
                      <TShirtIcon className="w-5 h-5" />
                    )}
                  </div>

                  <div className="min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <h3 className="text-base sm:text-lg font-black uppercase tracking-tight text-white">
                        {brand.brandName}
                      </h3>
                      <span
                        className="text-[9px] font-mono px-1.5 py-0.5 rounded-md uppercase"
                        style={{
                          background: 'var(--bg-inset)',
                          border: '1px solid var(--border-subtle)',
                          color: 'var(--text-secondary)'
                        }}
                      >
                        {brand.origin}
                      </span>
                    </div>

                    <div className="flex items-center gap-2 mt-0.5">
                      <span className="text-xs font-medium truncate" style={{ color: 'var(--text-secondary)' }}>
                        {brand.styleTag}
                      </span>
                      {/* Mobile confidence badge so it's always visible */}
                      <span
                        className="sm:hidden text-[10px] font-mono font-bold shrink-0"
                        style={{ color: 'var(--accent-emerald)' }}
                      >
                        • {brand.confidence}%
                      </span>
                    </div>
                  </div>
                </div>

                {/* Right: Confidence + Size Badge */}
                <div className="flex items-center gap-3 sm:gap-5 shrink-0">
                  <div className="text-right hidden sm:block">
                    <div className="flex items-center justify-end gap-1.5 text-xs font-mono font-bold" style={{ color: 'var(--accent-emerald)' }}>
                      <CheckAccentIcon className="w-3.5 h-3.5" />
                      <span>{brand.confidence}%</span>
                    </div>
                    <div className="text-[10px] font-mono uppercase" style={{ color: 'var(--text-muted)' }}>
                      FIT MATCH
                    </div>
                  </div>

                  <motion.div
                    initial={{ scale: 0.9 }}
                    animate={{ scale: 1 }}
                    className="w-13 h-13 sm:w-14 sm:h-14 rounded-[14px] p-[1.5px] shrink-0"
                    style={{
                      background: 'var(--accent-gradient)',
                      boxShadow: '0 8px 20px -8px var(--accent-glow)'
                    }}
                  >
                    <div className="w-full h-full rounded-[12.5px] bg-[#0D0F1B] flex flex-col items-center justify-center">
                      <span className="text-xl sm:text-2xl font-black text-white tracking-tight leading-none">
                        {displaySize}
                      </span>
                      <span className="text-[8px] font-mono uppercase mt-0.5" style={{ color: 'var(--accent-1)' }}>
                        {activeCategory === 'bottoms' ? 'IN' : 'SIZE'}
                      </span>
                    </div>
                  </motion.div>

                  <div style={{ color: 'var(--text-muted)' }}>
                    {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                  </div>
                </div>
              </div>

              {/* Expandable Diagnostic Drawer */}
              <AnimatePresence>
                {isExpanded && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.22 }}
                    className="overflow-hidden border-t"
                    style={{
                      borderColor: 'var(--border-subtle)',
                      background: 'rgba(10, 12, 22, 0.7)'
                    }}
                  >
                    <div className="p-4 sm:p-5 grid grid-cols-1 md:grid-cols-2 gap-5">
                      <div className="space-y-3">
                        <div className="text-[10px] font-mono uppercase tracking-widest font-semibold" style={{ color: 'var(--accent-1)' }}>
                          DATASET FIT DIAGNOSTIC
                        </div>
                        <p className="text-xs leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                          {brand.fitNote} {brand.fitTendency}
                        </p>

                        <div className="p-3 rounded-[10px] fitid-inset space-y-1.5 text-[11px] font-mono">
                          <div className="flex justify-between gap-2">
                            <span className="uppercase" style={{ color: 'var(--text-muted)' }}>OFFICIAL CUT:</span>
                            <span className="text-white font-semibold text-right">{brand.styleTag}</span>
                          </div>
                          {brand.range.bust && (
                            <div className="flex justify-between">
                              <span className="uppercase" style={{ color: 'var(--text-muted)' }}>BUST:</span>
                              <span className="text-slate-200">{brand.range.bust[0]}–{brand.range.bust[1]} cm</span>
                            </div>
                          )}
                          {brand.range.chest && (
                            <div className="flex justify-between">
                              <span className="uppercase" style={{ color: 'var(--text-muted)' }}>CHEST:</span>
                              <span className="text-slate-200">{brand.range.chest[0]}–{brand.range.chest[1]} cm</span>
                            </div>
                          )}
                          {brand.range.waist && (
                            <div className="flex justify-between">
                              <span className="uppercase" style={{ color: 'var(--text-muted)' }}>WAIST:</span>
                              <span className="text-slate-200">{brand.range.waist[0]}–{brand.range.waist[1]} cm</span>
                            </div>
                          )}
                          {brand.range.hips && (
                            <div className="flex justify-between">
                              <span className="uppercase" style={{ color: 'var(--text-muted)' }}>HIPS:</span>
                              <span className="text-slate-200">{brand.range.hips[0]}–{brand.range.hips[1]} cm</span>
                            </div>
                          )}
                          <div className="flex justify-between">
                            <span className="uppercase" style={{ color: 'var(--text-muted)' }}>PREFERENCE:</span>
                            <span className="font-semibold uppercase" style={{ color: 'var(--accent-emerald)' }}>
                              {profile.fitPreference} (APPLIED)
                            </span>
                          </div>
                        </div>
                      </div>

                      <div className="space-y-3">
                        <div className="text-[10px] font-mono uppercase tracking-widest font-semibold" style={{ color: 'var(--accent-2)' }}>
                          SIZING TOLERANCE SPECTRUM
                        </div>

                        <div className="space-y-2.5">
                          {brand.sizeScores.slice(0, 6).map((item) => {
                            const isSelected = item.size === brand.topSize;
                            return (
                              <div key={item.size} className="space-y-1">
                                <div className="flex justify-between text-[11px] font-mono">
                                  <span className={isSelected ? 'text-white font-bold' : 'text-[#94A3B8]'}>
                                    SIZE {item.size} {isSelected && '(BEST)'}
                                  </span>
                                  <span style={{ color: isSelected ? 'var(--accent-emerald)' : 'var(--text-muted)' }} className={isSelected ? 'font-bold' : ''}>
                                    {item.score}%
                                  </span>
                                </div>
                                <div className="w-full h-1.5 rounded-full overflow-hidden bg-slate-800/80">
                                  <div
                                    className="h-full rounded-full transition-all duration-300"
                                    style={{
                                      width: `${item.score}%`,
                                      background: isSelected ? 'var(--accent-gradient)' : 'rgba(148, 163, 184, 0.35)'
                                    }}
                                  />
                                </div>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    </div>

                    {/* Direct Indian Store Buy Recommendation Strip */}
                    {pick && (
                      <div
                        className="mx-4 sm:mx-5 mb-4 sm:mb-5 p-3.5 rounded-[12px] flex flex-col sm:flex-row sm:items-center justify-between gap-3 border"
                        style={{
                          background: 'var(--accent-gradient-soft)',
                          borderColor: 'var(--chip-active-border)'
                        }}
                      >
                        <div className="min-w-0">
                          <div className="text-[10px] font-mono uppercase tracking-widest font-semibold" style={{ color: 'var(--accent-1)' }}>
                            BEST PICK FOR YOU • {pick.priceDisplay}
                          </div>
                          <div className="text-sm font-bold text-white truncate">
                            {pick.productName}
                          </div>
                          <div className="text-[11px]" style={{ color: 'var(--text-secondary)' }}>
                            Order size <strong className="text-white">{brand.topSize}</strong> on {pick.storeName}
                          </div>
                        </div>

                        <div className="flex items-center gap-2 shrink-0">
                          <a
                            href={pick.buyUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            className="h-9 px-3.5 rounded-[9px] fitid-btn-primary text-[11px] font-extrabold uppercase tracking-wider flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
                          >
                            <span>BUY ON {pick.storeName.split(' ')[0].toUpperCase()}</span>
                            <ExternalLink className="w-3.5 h-3.5" />
                          </a>
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              onOpenShop?.(brand.brandId);
                            }}
                            className="h-9 px-3 rounded-[9px] border text-[10px] font-mono font-bold uppercase tracking-wider text-white hover:brightness-125 transition-all cursor-pointer whitespace-nowrap"
                            style={{
                              background: 'var(--bg-inset)',
                              borderColor: 'var(--border-subtle)'
                            }}
                          >
                            DETAILS
                          </button>
                        </div>
                      </div>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          );
        })}
      </div>

      {/* Bottom CTA */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="mt-10 p-6 sm:p-7 rounded-[20px] fitid-card text-center max-w-xl mx-auto space-y-4"
      >
        <div
          className="inline-block px-3 py-1 rounded-full text-[10px] font-mono tracking-widest uppercase font-semibold"
          style={{
            background: 'var(--chip-active-bg)',
            border: '1px solid var(--chip-active-border)',
            color: 'var(--accent-1)'
          }}
        >
          CURATED INDIA STORE PICKS • ₹ INR
        </div>

        <h3 className="text-xl sm:text-2xl font-black uppercase tracking-tight text-white">
          SHOP TEES THAT <span className="fitid-gradient-text">ACTUALLY FIT</span>
        </h3>

        <p className="text-xs font-mono uppercase max-w-sm mx-auto" style={{ color: 'var(--text-secondary)' }}>
          GO DIRECTLY TO ZARA, H&amp;M, UNIQLO, MYNTRA, LEVI&apos;S, AJIO, BEWAKOOF &amp; SNITCH INDIA.
        </p>

        <button
          onClick={() => onOpenShop?.(null)}
          className="w-full h-14 rounded-[14px] fitid-btn-primary font-extrabold uppercase tracking-wider text-xs sm:text-sm flex items-center justify-center gap-3 cursor-pointer"
        >
          <span>VIEW RECOMMENDED PICKS</span>
          <ArrowRight className="w-4 h-4 stroke-[2.5]" />
        </button>
      </motion.div>
    </div>
  );
}
