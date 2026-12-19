import React, { useState } from 'react';
import { motion } from 'framer-motion';
import TShirtIcon, { WomensTopIcon, CheckAccentIcon } from './Icons';
import { getBrandsByGender } from '../data/sizeCharts';
import { getProductPick } from '../data/productPicks';
import { matchBrandSize } from '../utils/matchingEngine';
import { ArrowLeft, ExternalLink, Sparkles, Check, MapPin, ShoppingBag } from 'lucide-react';

export default function ShopPicksScreen({
  profile,
  initialBrandId = null,
  onBackToResults,
  onEditProfile
}) {
  const isWomen = profile.gender === 'women';
  const brands = getBrandsByGender(profile.gender);

  const defaultBrandId =
    initialBrandId && brands.some((b) => b.id === initialBrandId)
      ? initialBrandId
      : brands[0]?.id;

  const [selectedBrandId, setSelectedBrandId] = useState(defaultBrandId);

  const enriched = brands.map((brand) => {
    const match = matchBrandSize(profile, brand);
    const pick = getProductPick(brand.id, profile.fitPreference);
    return { brand, match, pick };
  });

  const activeItem = enriched.find((x) => x.brand.id === selectedBrandId) || enriched[0];
  const { brand: currentBrand, match: matchResult, pick: currentPick } = activeItem;
  const recommendedSize = matchResult.topSize;

  return (
    <div className="py-6 sm:py-10 px-4 sm:px-6 max-w-5xl mx-auto">
      {/* Top Bar */}
      <div
        className="flex flex-wrap items-center justify-between gap-2 mb-6 pb-4 border-b"
        style={{ borderColor: 'var(--border-subtle)' }}
      >
        <button
          onClick={onBackToResults}
          className="flex items-center gap-2 text-xs font-mono tracking-wider hover:text-white uppercase transition-colors cursor-pointer"
          style={{ color: 'var(--text-secondary)' }}
        >
          <ArrowLeft className="w-4 h-4" />
          <span>BACK TO SIZES</span>
        </button>

        <div className="flex items-center gap-2.5">
          <span
            className="inline-flex items-center gap-1.5 text-[10px] font-mono px-2.5 py-1 rounded-full uppercase font-semibold"
            style={{
              background: 'var(--accent-emerald-bg)',
              border: '1px solid var(--accent-emerald-border)',
              color: 'var(--accent-emerald)'
            }}
          >
            <MapPin className="w-3 h-3" />
            <span>INDIA • INR (₹)</span>
          </span>
          <button
            onClick={onEditProfile}
            className="text-xs font-mono tracking-wider hover:text-white uppercase transition-colors cursor-pointer"
            style={{ color: 'var(--text-secondary)' }}
          >
            EDIT FITID
          </button>
        </div>
      </div>

      {/* Screen Title */}
      <div className="text-center mb-7 space-y-2">
        <div
          className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full fitid-card text-[10px] font-mono tracking-widest uppercase"
          style={{ color: 'var(--accent-1)' }}
        >
          <Sparkles className="w-3 h-3" />
          <span>REAL {isWomen ? "WOMEN'S" : "MEN'S"} PICKS • OFFICIAL INDIAN STORES</span>
        </div>
        <h2 className="text-2xl sm:text-4xl font-black uppercase tracking-tight text-white">
          BEST FOR YOU <span className="fitid-gradient-text">IN INDIA</span>
        </h2>
        <p
          className="text-xs sm:text-sm font-mono tracking-wider uppercase max-w-xl mx-auto"
          style={{ color: 'var(--text-secondary)' }}
        >
          PICK A BRAND BELOW &amp; GO STRAIGHT TO THE REAL INDIAN WEBSITE WITH YOUR MATCHED SIZE.
        </p>
      </div>

      {/* Brand Selector Pills */}
      <div className="mb-6 p-3.5 rounded-[14px] fitid-card">
        <div
          className="text-[10px] font-mono uppercase tracking-widest mb-2.5"
          style={{ color: 'var(--text-muted)' }}
        >
          CHOOSE {isWomen ? "WOMEN'S" : "MEN'S"} BRAND RECOMMENDATION:
        </div>
        <div className="flex flex-wrap gap-2">
          {enriched.map(({ brand, match }) => {
            const isSelected = brand.id === currentBrand.id;
            return (
              <button
                key={brand.id}
                onClick={() => setSelectedBrandId(brand.id)}
                className={`px-3 py-1.5 rounded-[9px] text-xs font-bold tracking-wider uppercase border transition-all flex items-center gap-2 cursor-pointer ${
                  isSelected
                    ? 'fitid-btn-primary border-transparent text-white'
                    : 'text-[#CBD5E1] hover:text-white'
                }`}
                style={
                  isSelected
                    ? undefined
                    : {
                        background: 'var(--bg-inset)',
                        borderColor: 'var(--border-subtle)'
                      }
                }
              >
                <span>{brand.name}</span>
                <span
                  className="text-[10px] font-mono px-1.5 py-0.5 rounded"
                  style={{
                    background: isSelected ? 'rgba(255,255,255,0.22)' : 'rgba(148,163,184,0.12)',
                    color: isSelected ? '#FFFFFF' : 'var(--accent-1)'
                  }}
                >
                  {match.topSize}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Featured Spotlight Recommendation Card */}
      {currentPick && (
        <motion.div
          key={`${currentBrand.id}-${profile.fitPreference}`}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25 }}
          className="grid grid-cols-1 md:grid-cols-12 gap-6 sm:gap-8 items-stretch fitid-card rounded-[20px] p-5 sm:p-8 mb-10"
        >
          {/* Left Stage */}
          <div
            className="md:col-span-5 flex flex-col items-center justify-between p-6 rounded-[16px] relative overflow-hidden border min-h-[270px]"
            style={{
              borderColor: 'var(--border-subtle)',
              background:
                'radial-gradient(circle at 50% 42%, var(--accent-glow) 0%, rgba(10, 12, 22, 0.94) 72%)'
            }}
          >
            <div className="w-full flex items-center justify-between gap-2">
              <span
                className="text-[10px] font-mono tracking-widest uppercase font-semibold"
                style={{ color: 'var(--accent-1)' }}
              >
                {currentPick.storeName}
              </span>
              <span
                className="text-[10px] font-mono px-2 py-0.5 rounded-full"
                style={{
                  background: 'var(--accent-emerald-bg)',
                  border: '1px solid var(--accent-emerald-border)',
                  color: 'var(--accent-emerald)'
                }}
              >
                {matchResult.confidence}% FIT
              </span>
            </div>

            <div className="relative my-4 flex items-center justify-center" style={{ color: 'var(--accent-1)' }}>
              {isWomen ? (
                <WomensTopIcon className="w-36 h-36 sm:w-40 sm:h-40 drop-shadow-[0_12px_28px_rgba(0,0,0,0.65)]" strokeWidth={1.35} />
              ) : (
                <TShirtIcon className="w-36 h-36 sm:w-40 sm:h-40 drop-shadow-[0_12px_28px_rgba(0,0,0,0.65)]" strokeWidth={1.35} />
              )}
              <div className={`absolute inset-0 flex flex-col items-center justify-center ${isWomen ? 'pb-1' : 'pt-2'}`}>
                <span className="text-[8px] font-mono uppercase tracking-widest text-white/70 leading-none">
                  SIZE
                </span>
                <span className="text-3xl font-black text-white leading-none mt-1">
                  {recommendedSize}
                </span>
              </div>
            </div>

            <div className="w-full text-center space-y-1">
              <div className="text-lg font-black font-mono text-white">
                {currentPick.priceDisplay}
              </div>
              <div className="text-[10px] font-mono uppercase tracking-wider" style={{ color: 'var(--text-muted)' }}>
                {currentPick.priceNote}
              </div>
            </div>
          </div>

          {/* Right Recommendation Details & Direct Store Link */}
          <div className="md:col-span-7 flex flex-col justify-between space-y-5">
            <div className="space-y-4">
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span
                    className="text-[10px] font-mono uppercase tracking-widest font-semibold"
                    style={{ color: 'var(--accent-2)' }}
                  >
                    {currentPick.fabric}
                  </span>
                  <span className="text-[11px] font-mono" style={{ color: 'var(--text-muted)' }}>
                    {currentPick.platform}
                  </span>
                </div>

                <h3 className="text-2xl sm:text-3xl font-black uppercase tracking-tight text-white leading-tight">
                  {currentPick.productName}
                </h3>

                <p className="text-xs font-mono uppercase tracking-wider" style={{ color: 'var(--accent-1)' }}>
                  {currentBrand.name} • {currentPick.fitTag}
                </p>
              </div>

              {/* Personalized Fit Recommendation Bar */}
              <div
                className="p-4 rounded-[14px] space-y-2 border"
                style={{
                  background: 'var(--accent-emerald-bg)',
                  borderColor: 'var(--accent-emerald-border)'
                }}
              >
                <div className="flex items-center justify-between gap-2 flex-wrap">
                  <div className="flex items-center gap-2">
                    <CheckAccentIcon className="w-4 h-4 shrink-0" />
                    <span className="text-xs font-mono font-bold tracking-wider text-white uppercase">
                      BUY THIS IN SIZE{' '}
                      <span
                        className="px-2 py-0.5 rounded text-white ml-1"
                        style={{ background: 'var(--accent-gradient)' }}
                      >
                        {recommendedSize}
                      </span>
                    </span>
                  </div>
                  <span className="text-[11px] font-mono font-bold" style={{ color: 'var(--accent-emerald)' }}>
                    {profile.fitPreference.toUpperCase()} FIT
                  </span>
                </div>

                <p className="text-xs leading-relaxed pl-6 text-slate-100/90">
                  {currentPick.fitReason}
                </p>
              </div>

              {/* Key Highlights */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                {currentPick.highlights.map((item) => (
                  <div
                    key={item}
                    className="flex items-center gap-2 px-3 py-2 rounded-[10px] fitid-inset text-[11px]"
                    style={{ color: 'var(--text-secondary)' }}
                  >
                    <Check className="w-3.5 h-3.5 shrink-0" style={{ color: 'var(--accent-emerald)' }} />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Real External Purchase Links */}
            <div className="space-y-2.5 pt-2">
              <div className="flex flex-col sm:flex-row gap-2.5">
                <a
                  href={currentPick.buyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 h-14 px-5 rounded-[14px] fitid-btn-primary font-extrabold uppercase tracking-wider text-xs sm:text-sm flex items-center justify-center gap-2.5 cursor-pointer"
                >
                  <ShoppingBag className="w-4 h-4 stroke-[2.3]" />
                  <span>BUY ON {currentPick.storeName.toUpperCase()}</span>
                  <ExternalLink className="w-4 h-4 stroke-[2.3]" />
                </a>

                {currentPick.secondaryUrl && (
                  <a
                    href={currentPick.secondaryUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="sm:w-auto h-14 px-5 rounded-[14px] border text-white font-bold uppercase tracking-wider text-xs flex items-center justify-center gap-2 transition-all hover:brightness-125 cursor-pointer whitespace-nowrap"
                    style={{
                      background: 'var(--bg-inset)',
                      borderColor: 'var(--border-subtle)'
                    }}
                  >
                    <span>{currentPick.secondaryLabel}</span>
                    <ExternalLink className="w-3.5 h-3.5" style={{ color: 'var(--accent-1)' }} />
                  </a>
                )}
              </div>

              <div
                className="flex flex-wrap items-center justify-between gap-2 text-[10px] font-mono pt-1"
                style={{ color: 'var(--text-muted)' }}
              >
                <span>OPENS OFFICIAL INDIAN STORE IN NEW TAB</span>
                <span>
                  {isWomen
                    ? `MATCHED TO BUST ${Math.round(profile.bust || 88)} / WAIST ${Math.round(profile.waist)} CM`
                    : `MATCHED TO CHEST ${Math.round(profile.chest)} / SHLDR ${Math.round(profile.shoulder)} CM`}
                </span>
              </div>
            </div>
          </div>
        </motion.div>
      )}

      {/* Full Grid of All 8 Indian Store Picks */}
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-lg sm:text-xl font-black uppercase tracking-tight text-white">
            ALL {enriched.length} BRANDS — <span className="fitid-gradient-text">DIRECT LINKS</span>
          </h3>
          <span className="text-[10px] font-mono uppercase tracking-widest" style={{ color: 'var(--text-muted)' }}>
            LIVE INDIAN PRICES &amp; STORES
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {enriched.map(({ brand, match, pick }, idx) => {
            if (!pick) return null;
            const isActive = brand.id === currentBrand.id;
            return (
              <motion.div
                key={brand.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.03 }}
                className={`rounded-[16px] fitid-card p-5 flex flex-col justify-between gap-4 transition-all ${
                  isActive ? 'fitid-active-ring' : ''
                }`}
              >
                <div className="space-y-3">
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="text-sm font-black uppercase tracking-tight text-white">
                          {brand.name}
                        </span>
                        <span
                          className="text-[9px] font-mono px-2 py-0.5 rounded-full uppercase"
                          style={{
                            background: 'var(--bg-inset)',
                            border: '1px solid var(--border-subtle)',
                            color: 'var(--text-secondary)'
                          }}
                        >
                          {pick.storeName}
                        </span>
                      </div>
                      <h4 className="text-base font-bold text-white mt-1 leading-snug">
                        {pick.productName}
                      </h4>
                    </div>

                    <div
                      className="w-12 h-12 rounded-[12px] p-[1.5px] shrink-0"
                      style={{ background: 'var(--accent-gradient)' }}
                    >
                      <div className="w-full h-full rounded-[10.5px] bg-[#0D0F1B] flex flex-col items-center justify-center">
                        <span className="text-base font-black text-white leading-none">
                          {match.topSize}
                        </span>
                        <span className="text-[7px] font-mono uppercase mt-0.5" style={{ color: 'var(--accent-emerald)' }}>
                          {match.confidence}%
                        </span>
                      </div>
                    </div>
                  </div>

                  <p className="text-xs leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                    {pick.fitReason}
                  </p>
                </div>

                <div className="flex items-center justify-between gap-3 pt-3 border-t" style={{ borderColor: 'var(--border-subtle)' }}>
                  <div>
                    <div className="text-sm font-black font-mono text-white">
                      {pick.priceDisplay}
                    </div>
                    <div className="text-[9px] font-mono uppercase" style={{ color: 'var(--text-muted)' }}>
                      {pick.platform}
                    </div>
                  </div>

                  <a
                    href={pick.buyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="h-9 px-3.5 rounded-[10px] fitid-btn-primary text-[11px] font-extrabold uppercase tracking-wider flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
                  >
                    <span>BUY SIZE {match.topSize}</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Transparent Disclaimer */}
      <p className="text-center text-[10px] font-mono mt-8" style={{ color: 'var(--text-muted)' }}>
        Prices reflect typical online INR rates observed on Indian storefronts and may vary by colorway or ongoing sale.
      </p>
    </div>
  );
}
