import React, { useState } from 'react';
import { motion } from 'framer-motion';
import TShirtIcon, { WomensTopIcon, CheckAccentIcon } from './Icons';
import { getBrandsByGender } from '../data/sizeCharts';
import { matchBrandSize } from '../utils/matchingEngine';
import { ShoppingBag, ArrowLeft, Heart, Check, Ruler } from 'lucide-react';

export default function ProductDemoScreen({
  profile,
  onBackToResults,
  onEditProfile
}) {
  const isWomen = profile.gender === 'women';
  const brands = getBrandsByGender(profile.gender);

  const [selectedBrandId, setSelectedBrandId] = useState(brands[0]?.id || 'zara-women');
  const [selectedColor, setSelectedColor] = useState(isWomen ? 'rose' : 'navy');
  const [liked, setLiked] = useState(false);

  const currentBrand = brands.find((b) => b.id === selectedBrandId) || brands[0];
  const matchResult = matchBrandSize(profile, currentBrand);
  const recommendedSize = matchResult.topSize;

  const [userSelectedSize, setUserSelectedSize] = useState(recommendedSize);

  const handleBrandChange = (brandId) => {
    setSelectedBrandId(brandId);
    const newBrand = brands.find((b) => b.id === brandId) || brands[0];
    setUserSelectedSize(matchBrandSize(profile, newBrand).topSize);
  };

  const sizes = isWomen ? ['XXS', 'XS', 'S', 'M', 'L', 'XL', 'XXL'] : ['XS', 'S', 'M', 'L', 'XL', 'XXL'];

  const colors = isWomen
    ? [
        { id: 'rose', name: 'DUSTY ROSE', bg: '#E879A9', stroke: '#F9A8D4' },
        { id: 'lavender', name: 'SOFT LAVENDER', bg: '#A78BFA', stroke: '#DDD6FE' },
        { id: 'ivory', name: 'IVORY PEARL', bg: '#F1F5F9', stroke: '#FFFFFF' },
        { id: 'obsidian', name: 'MIDNIGHT PLUM', bg: '#1F1B33', stroke: '#94A3B8' }
      ]
    : [
        { id: 'navy', name: 'MIDNIGHT NAVY', bg: '#1E3A5F', stroke: '#7DD3FC' },
        { id: 'sky', name: 'SLATE CYAN', bg: '#38BDF8', stroke: '#BAE6FD' },
        { id: 'ivory', name: 'OPTIC IVORY', bg: '#F1F5F9', stroke: '#FFFFFF' },
        { id: 'charcoal', name: 'CHARCOAL', bg: '#2B3345', stroke: '#94A3B8' }
      ];

  const activeSwatch = colors.find((c) => c.id === selectedColor) || colors[0];

  return (
    <div className="py-6 sm:py-10 px-4 sm:px-6 max-w-5xl mx-auto">
      {/* Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 mb-6 pb-4 border-b" style={{ borderColor: 'var(--border-subtle)' }}>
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
            className="text-[10px] font-mono px-2.5 py-1 rounded-full uppercase font-semibold"
            style={{
              background: 'var(--chip-active-bg)',
              border: '1px solid var(--chip-active-border)',
              color: 'var(--accent-1)'
            }}
          >
            {isWomen ? "WOMEN'S" : "MEN'S"}
          </span>
          <button
            onClick={onEditProfile}
            className="text-xs font-mono tracking-wider hover:text-white uppercase transition-colors cursor-pointer"
            style={{ color: 'var(--text-secondary)' }}
          >
            EDIT BIOMETRICS
          </button>
        </div>
      </div>

      {/* Screen Title */}
      <div className="text-center mb-7 space-y-2">
        <div
          className="inline-block px-3.5 py-1 rounded-full fitid-card text-[10px] font-mono tracking-widest uppercase"
          style={{ color: 'var(--accent-1)' }}
        >
          LIVE E-COMMERCE DEMO
        </div>
        <h2 className="text-2xl sm:text-4xl font-black uppercase tracking-tight text-white">
          PRODUCT FIT <span className="fitid-gradient-text">INTEGRATION</span>
        </h2>
        <p className="text-xs font-mono tracking-wider uppercase" style={{ color: 'var(--text-secondary)' }}>
          SWITCH BRANDS TO WATCH RECOMMENDED SIZES AUTO-CALIBRATE.
        </p>
      </div>

      {/* Brand Switcher */}
      <div className="mb-7 p-3.5 rounded-[14px] fitid-card">
        <div className="text-[10px] font-mono uppercase tracking-widest mb-2.5" style={{ color: 'var(--text-muted)' }}>
          SIMULATE {isWomen ? "WOMEN'S" : "MEN'S"} STOREFRONT BRAND:
        </div>
        <div className="flex flex-wrap gap-2">
          {brands.map((brand) => {
            const isSelected = brand.id === selectedBrandId;
            const bMatch = matchBrandSize(profile, brand);
            return (
              <button
                key={brand.id}
                onClick={() => handleBrandChange(brand.id)}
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
                  {bMatch.topSize}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Product Card */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 sm:gap-8 items-start fitid-card rounded-[20px] p-5 sm:p-8">
        {/* Left Visual Stage */}
        <div
          className="md:col-span-5 flex flex-col items-center justify-center p-6 sm:p-8 rounded-[16px] relative overflow-hidden border"
          style={{
            borderColor: 'var(--border-subtle)',
            background: `radial-gradient(circle at 50% 42%, ${activeSwatch.bg}33 0%, rgba(10, 12, 22, 0.94) 68%)`
          }}
        >
          <div className="absolute top-3.5 left-4">
            <span className="text-[10px] font-mono tracking-widest uppercase" style={{ color: 'var(--text-secondary)' }}>
              {currentBrand.name} {isWomen ? 'WOMEN' : 'MEN'}
            </span>
          </div>

          <button
            onClick={() => setLiked((v) => !v)}
            aria-label="Favorite item"
            className="absolute top-3 right-3.5 p-1.5 rounded-full hover:bg-white/10 transition-colors cursor-pointer"
          >
            <Heart
              className="w-4 h-4 transition-colors"
              style={{
                color: liked ? '#F472B6' : '#94A3B8',
                fill: liked ? '#F472B6' : 'none'
              }}
            />
          </button>

          <div className="w-full max-w-[200px] my-6 flex items-center justify-center">
            <motion.div
              key={`${selectedColor}-${isWomen}`}
              initial={{ opacity: 0.7, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.25 }}
              className="relative"
              style={{ color: activeSwatch.stroke }}
            >
              {isWomen ? (
                <WomensTopIcon className="w-44 h-44 drop-shadow-[0_12px_28px_rgba(0,0,0,0.65)]" strokeWidth={1.4} />
              ) : (
                <TShirtIcon className="w-44 h-44 drop-shadow-[0_12px_28px_rgba(0,0,0,0.65)]" strokeWidth={1.4} />
              )}
              <div className="absolute inset-0 flex items-center justify-center pt-2">
                <span className="text-3xl font-black text-white/40 select-none">
                  {userSelectedSize}
                </span>
              </div>
            </motion.div>
          </div>

          {/* Color swatches */}
          <div className="flex items-center gap-2.5 mt-1">
            {colors.map((col) => (
              <button
                key={col.id}
                onClick={() => setSelectedColor(col.id)}
                className={`w-7 h-7 rounded-full border-2 transition-all cursor-pointer ${
                  selectedColor === col.id ? 'border-white scale-110 shadow-lg' : 'border-slate-600/60 hover:scale-105'
                }`}
                style={{ backgroundColor: col.bg }}
                title={col.name}
                aria-label={col.name}
              />
            ))}
          </div>
          <div className="text-[10px] font-mono mt-2.5 uppercase tracking-wider" style={{ color: 'var(--text-secondary)' }}>
            COLOR: {activeSwatch.name}
          </div>
        </div>

        {/* Right Product Details */}
        <div className="md:col-span-7 space-y-6">
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-[10px] font-mono uppercase tracking-widest font-semibold" style={{ color: 'var(--accent-2)' }}>
                {isWomen ? 'ORGANIC RIBBED MODAL FIBERS' : '100% HEAVYWEIGHT COTTON'}
              </span>
              <span className="text-[11px] font-mono" style={{ color: 'var(--text-muted)' }}>
                SKU: FT-{isWomen ? 'W' : 'M'}-{currentBrand.name.replace(/[^A-Z0-9]/gi, '').toUpperCase()}
              </span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-black uppercase tracking-tight text-white">
              {isWomen ? 'RIBBED MODAL FITTED TEE' : 'ESSENTIAL COTTON TEE'}
            </h1>

            <div className="flex items-center gap-3 pt-1">
              <span className="text-2xl font-black font-mono text-white">$36.00</span>
              <span className="text-[11px] uppercase font-mono" style={{ color: 'var(--text-muted)' }}>
                VAT INCLUDED
              </span>
            </div>
          </div>

          {/* Highlight Recommendation Bar */}
          <motion.div
            key={`${selectedBrandId}-${recommendedSize}`}
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            className="p-4 rounded-[14px] space-y-2 border"
            style={{
              background: 'var(--accent-emerald-bg)',
              borderColor: 'var(--accent-emerald-border)'
            }}
          >
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <CheckAccentIcon className="w-4 h-4 shrink-0" />
                <span className="text-xs font-mono font-bold tracking-wider text-white uppercase">
                  YOUR RECOMMENDED SIZE:{' '}
                  <span
                    className="px-1.5 py-0.5 rounded text-white ml-1"
                    style={{ background: 'var(--accent-gradient)' }}
                  >
                    {recommendedSize}
                  </span>
                </span>
              </div>
              <div className="text-[11px] font-mono font-bold shrink-0" style={{ color: 'var(--accent-emerald)' }}>
                {matchResult.confidence}% FIT
              </div>
            </div>

            <p className="text-[11px] leading-relaxed pl-6 text-slate-200/90">
              Based on your {isWomen ? "women's" : "men's"} biometrics (
              {isWomen
                ? `${Math.round(profile.bust || 88)}cm bust, ${Math.round(profile.waist)}cm waist`
                : `${Math.round(profile.chest)}cm chest, ${Math.round(profile.shoulder)}cm shoulder`}
              ) calibrated to {currentBrand.name}&apos;s {currentBrand.styleTag.toLowerCase()}.
            </p>
          </motion.div>

          {/* Responsive Size Selector Grid */}
          <div className="space-y-2.5">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-mono uppercase tracking-widest font-semibold" style={{ color: 'var(--text-muted)' }}>
                SELECT SIZE
              </span>
              <button
                onClick={onBackToResults}
                className="text-[10px] font-mono hover:text-white uppercase flex items-center gap-1 cursor-pointer transition-colors"
                style={{ color: 'var(--accent-1)' }}
              >
                <Ruler className="w-3 h-3" />
                <span>VIEW SIZE CHART</span>
              </button>
            </div>

            <div className={`grid grid-cols-4 ${sizes.length > 6 ? 'sm:grid-cols-7' : 'sm:grid-cols-6'} gap-2`}>
              {sizes.map((sz) => {
                const isRecommended = sz === recommendedSize;
                const isSelected = sz === userSelectedSize;

                return (
                  <button
                    key={sz}
                    onClick={() => setUserSelectedSize(sz)}
                    className={`relative h-14 rounded-[11px] flex flex-col items-center justify-center border font-black transition-all cursor-pointer ${
                      isSelected
                        ? 'fitid-btn-primary border-transparent text-white'
                        : 'text-[#CBD5E1] hover:text-white'
                    }`}
                    style={
                      isSelected
                        ? undefined
                        : isRecommended
                        ? {
                            background: 'var(--chip-active-bg)',
                            borderColor: 'var(--accent-emerald-border)',
                            color: '#FFFFFF'
                          }
                        : {
                            background: 'var(--bg-inset)',
                            borderColor: 'var(--border-subtle)'
                          }
                    }
                  >
                    <span className="text-sm font-bold tracking-tight">{sz}</span>
                    {isRecommended && (
                      <span
                        className="text-[7px] font-mono tracking-tight uppercase px-1 rounded mt-0.5 font-bold"
                        style={{
                          background: isSelected ? 'rgba(255,255,255,0.22)' : 'var(--accent-emerald-bg)',
                          color: isSelected ? '#FFFFFF' : 'var(--accent-emerald)'
                        }}
                      >
                        BEST
                      </span>
                    )}
                  </button>
                );
              })}
            </div>

            {userSelectedSize !== recommendedSize && (
              <p className="text-[11px] font-mono mt-1" style={{ color: 'var(--text-secondary)' }}>
                Note: You chose {userSelectedSize}. FitID recommends {recommendedSize} for optimal {profile.fitPreference} fit.
              </p>
            )}
          </div>

          {/* Add to Bag */}
          <div className="pt-2 space-y-3">
            <button
              onClick={() => alert(`Added ${currentBrand.name} (${activeSwatch.name}, Size ${userSelectedSize}) to bag!`)}
              className="w-full h-14 rounded-[14px] fitid-btn-primary font-extrabold uppercase tracking-wider text-sm flex items-center justify-center gap-3 cursor-pointer"
            >
              <ShoppingBag className="w-4 h-4 stroke-[2.5]" />
              <span>ADD SIZE {userSelectedSize} TO BAG</span>
            </button>

            <div className="flex flex-wrap items-center justify-between gap-2 text-[10px] font-mono pt-2.5 border-t" style={{ borderColor: 'var(--border-subtle)', color: 'var(--text-muted)' }}>
              <span className="flex items-center gap-1">
                <Check className="w-3 h-3" style={{ color: 'var(--accent-emerald)' }} />
                FIT GUARANTEED BY FITID
              </span>
              <span>FREE 30-DAY RETURNS</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
