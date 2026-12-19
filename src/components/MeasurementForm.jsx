import React, { useState } from 'react';
import { motion } from 'framer-motion';
import BodyFigure from './BodyFigure';
import { CheckAccentIcon } from './Icons';
import { WOMEN_PRESET_PROFILES, MEN_PRESET_PROFILES } from '../data/sizeCharts';
import { ArrowRight, Info } from 'lucide-react';

function cmToIn(cm) {
  if (cm === '' || cm === null || cm === undefined) return '';
  return Number((Number(cm) / 2.54).toFixed(1));
}

function inToCm(inches) {
  if (inches === '' || inches === null || inches === undefined) return '';
  return Math.round(Number(inches) * 2.54 * 10) / 10;
}

export default function MeasurementForm({ initialProfile, onSubmit, onGenderChange }) {
  const [gender, setGender] = useState(initialProfile?.gender || 'women');
  const [unit, setUnit] = useState(initialProfile?.unit || 'cm');
  const [activePart, setActivePart] = useState((initialProfile?.gender || 'women') === 'women' ? 'bust' : 'chest');

  const isWomen = gender === 'women';

  // Canonical measurements are ALWAYS stored in cm so matching engine stays exact
  const [formData, setFormData] = useState({
    gender: initialProfile?.gender || 'women',
    height: initialProfile?.height ?? ((initialProfile?.gender || 'women') === 'women' ? 166 : 178),
    bust: initialProfile?.bust ?? 88,
    chest: initialProfile?.chest ?? 98,
    waist: initialProfile?.waist ?? ((initialProfile?.gender || 'women') === 'women' ? 68 : 82),
    hips: initialProfile?.hips ?? ((initialProfile?.gender || 'women') === 'women' ? 94 : 96),
    shoulder: initialProfile?.shoulder ?? ((initialProfile?.gender || 'women') === 'women' ? 40 : 46),
    weight: initialProfile?.weight ?? ((initialProfile?.gender || 'women') === 'women' ? 58 : 74),
    fitPreference: initialProfile?.fitPreference || 'regular'
  });

  const handleGenderChange = (newGender) => {
    if (newGender === gender) return;
    setGender(newGender);
    setActivePart(newGender === 'women' ? 'bust' : 'chest');
    const preset = newGender === 'women' ? WOMEN_PRESET_PROFILES[1].data : MEN_PRESET_PROFILES[0].data;
    setFormData((prev) => ({ ...prev, ...preset, gender: newGender }));
    onGenderChange?.(newGender);
  };

  // Validation rules (always checked against canonical cm values)
  const isValid = {
    height: Number(formData.height) >= 130 && Number(formData.height) <= 230,
    upper: isWomen
      ? Number(formData.bust) >= 65 && Number(formData.bust) <= 150
      : Number(formData.chest) >= 65 && Number(formData.chest) <= 160,
    waist: Number(formData.waist) >= 50 && Number(formData.waist) <= 140,
    hips: !isWomen || (Number(formData.hips) >= 70 && Number(formData.hips) <= 160),
    shoulder: formData.shoulder === '' || (Number(formData.shoulder) >= 30 && Number(formData.shoulder) <= 65),
    weight: formData.weight === '' || (Number(formData.weight) >= 35 && Number(formData.weight) <= 180)
  };

  const isFormValid = isValid.height && isValid.upper && isValid.waist && (!isWomen || isValid.hips);

  const handleLengthChange = (field, rawVal) => {
    if (rawVal === '') {
      setFormData((prev) => ({ ...prev, [field]: '' }));
      return;
    }
    const numeric = Number(rawVal);
    if (Number.isNaN(numeric)) return;
    const cmValue = unit === 'in' ? inToCm(numeric) : numeric;
    setFormData((prev) => ({ ...prev, [field]: cmValue }));
  };

  const handleWeightChange = (rawVal) => {
    const val = rawVal === '' ? '' : Number(rawVal);
    setFormData((prev) => ({ ...prev, weight: val }));
  };

  const displayLength = (cmVal) => {
    if (cmVal === '' || cmVal === null || cmVal === undefined) return '';
    return unit === 'in' ? cmToIn(cmVal) : cmVal;
  };

  const applyPreset = (preset) => {
    setFormData({ ...preset.data, gender });
    setActivePart(isWomen ? 'bust' : 'chest');
  };

  const handleSubmit = (e) => {
    e?.preventDefault();
    if (isFormValid) {
      onSubmit({ ...formData, gender, unit });
    }
  };

  const fieldHelperInfo = {
    height: 'Measure barefoot from head to floor with heels touching the wall.',
    bust: 'Wrap tape horizontally around the fullest part of the bust over a well-fitting bra.',
    chest: 'Wrap tape under armpits around the fullest part of your chest horizontally.',
    waist: 'Measure around the narrowest point of your natural waist (just above navel).',
    hips: 'Stand with feet together and measure around the fullest part of your hips/seat.',
    shoulder: 'Measure across the back from one shoulder point edge to the other.',
    weight: 'Optional body mass used for drape dynamics and volume estimation.'
  };

  const currentPresets = isWomen ? WOMEN_PRESET_PROFILES : MEN_PRESET_PROFILES;
  const focusZones = isWomen
    ? [
        { id: 'height', label: 'Height' },
        { id: 'bust', label: 'Bust' },
        { id: 'waist', label: 'Waist' },
        { id: 'hips', label: 'Hips' }
      ]
    : [
        { id: 'height', label: 'Height' },
        { id: 'shoulder', label: 'Shoulder' },
        { id: 'chest', label: 'Chest' },
        { id: 'waist', label: 'Waist' }
      ];

  return (
    <div className="py-6 sm:py-10 px-4 sm:px-6 max-w-5xl mx-auto">
      {/* Top Header */}
      <div className="text-center mb-6 sm:mb-8 space-y-2">
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-flex items-center gap-2 text-[11px] font-mono tracking-widest uppercase px-3.5 py-1 rounded-full fitid-card"
          style={{ color: 'var(--text-secondary)' }}
        >
          <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: 'var(--accent-1)' }} />
          <span>STEP 01 / 02</span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.08 }}
          className="text-3xl sm:text-5xl font-black uppercase tracking-tight text-white"
        >
          ENTER IT <span className="fitid-gradient-text">ONCE.</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.14 }}
          className="text-xs sm:text-sm font-mono tracking-wider uppercase"
          style={{ color: 'var(--text-secondary)' }}
        >
          SELECT SECTION &amp; ENTER BIOMETRICS. SIZES RESOLVE ACROSS ALL BRANDS.
        </motion.p>
      </div>

      {/* Section Switcher */}
      <div className="mb-5 flex justify-center">
        <div className="inline-flex items-center p-1 rounded-[14px] fitid-card">
          <button
            type="button"
            onClick={() => handleGenderChange('women')}
            className={`px-4 sm:px-6 py-2 rounded-[10px] text-xs font-bold tracking-widest uppercase transition-all flex items-center gap-2 cursor-pointer ${
              isWomen
                ? 'fitid-btn-primary text-white'
                : 'text-[#A5B4CC] hover:text-white'
            }`}
          >
            <span>WOMEN&apos;S</span>
            <span
              className="text-[9px] font-mono px-1.5 py-0.5 rounded-md font-bold"
              style={{
                background: isWomen ? 'rgba(255,255,255,0.22)' : 'rgba(244,114,182,0.16)',
                color: isWomen ? '#FFFFFF' : '#F472B6'
              }}
            >
              NEW
            </span>
          </button>

          <button
            type="button"
            onClick={() => handleGenderChange('men')}
            className={`px-4 sm:px-6 py-2 rounded-[10px] text-xs font-bold tracking-widest uppercase transition-all cursor-pointer ${
              !isWomen
                ? 'fitid-btn-primary text-white'
                : 'text-[#A5B4CC] hover:text-white'
            }`}
          >
            <span>MEN&apos;S</span>
          </button>
        </div>
      </div>

      {/* Presets bar */}
      <div className="mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 p-3 rounded-[14px] fitid-card">
        <span className="text-[11px] font-mono uppercase tracking-widest" style={{ color: 'var(--text-muted)' }}>
          {isWomen ? "WOMEN'S" : "MEN'S"} PRESETS:
        </span>
        <div className="flex flex-wrap gap-1.5">
          {currentPresets.map((preset) => (
            <button
              key={preset.name}
              type="button"
              onClick={() => applyPreset(preset)}
              className="px-2.5 py-1.5 text-[11px] font-mono rounded-[8px] border transition-all cursor-pointer text-[#CBD5E1] hover:text-white"
              style={{
                background: 'var(--bg-inset)',
                borderColor: 'var(--border-subtle)'
              }}
            >
              {preset.name}
            </button>
          ))}
        </div>
      </div>

      {/* Main Form Grid: Body scrolls naturally on mobile; sticky pinned ONLY on md+ desktop */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8 items-start">
        {/* Left Column: Vector Topology (relative on mobile, sticky on desktop!) */}
        <div className="md:col-span-5 relative md:sticky md:top-20 md:self-start md:max-h-[calc(100vh-5.5rem)] md:overflow-y-auto fitid-card rounded-[16px] p-4 sm:p-5 flex flex-col items-center">
          <div className="w-full flex items-center justify-between mb-2 gap-2">
            <span className="text-[10px] font-mono tracking-widest uppercase font-semibold" style={{ color: 'var(--accent-1)' }}>
              {isWomen ? 'FEMALE VECTOR TOPOLOGY' : 'MALE VECTOR TOPOLOGY'}
            </span>
            <span className="text-[10px] font-mono uppercase" style={{ color: 'var(--text-muted)' }}>
              TAP ZONE
            </span>
          </div>

          <motion.div
            key={gender}
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.28 }}
            className="w-full"
          >
            <BodyFigure
              gender={gender}
              activePart={activePart}
              onSelectPart={(part) => setActivePart(part)}
              measurements={formData}
              unit={unit}
              interactive={true}
            />
          </motion.div>

          {/* Touch-friendly zone focus pills */}
          <div className="w-full flex flex-wrap items-center justify-center gap-1.5 mt-3">
            {focusZones.map((zone) => {
              const selected = activePart === zone.id;
              return (
                <button
                  key={zone.id}
                  type="button"
                  onClick={() => setActivePart(zone.id)}
                  className="px-2.5 py-1 rounded-full text-[10px] font-mono uppercase tracking-wider border transition-all cursor-pointer"
                  style={{
                    background: selected ? 'var(--chip-active-bg)' : 'var(--bg-inset)',
                    borderColor: selected ? 'var(--chip-active-border)' : 'var(--border-subtle)',
                    color: selected ? 'var(--accent-1)' : 'var(--text-secondary)'
                  }}
                >
                  {zone.label}
                </button>
              );
            })}
          </div>

          {/* Active measurement tip */}
          <div className="w-full mt-3 p-3 rounded-[10px] fitid-inset text-left">
            <div className="flex items-center justify-between text-[10px] font-mono uppercase mb-1" style={{ color: 'var(--accent-2)' }}>
              <span>HOW TO MEASURE: {activePart}</span>
              <Info className="w-3.5 h-3.5 opacity-80" />
            </div>
            <p className="text-[11px] leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
              {fieldHelperInfo[activePart] || 'Focus on an input to see measuring guidance.'}
            </p>
          </div>
        </div>

        {/* Right Column: Measurement Inputs */}
        <motion.form
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
          onSubmit={handleSubmit}
          className="md:col-span-7 space-y-3.5"
        >
          {/* Unit Toggle */}
          <div className="flex items-center justify-between pb-2.5 border-b" style={{ borderColor: 'var(--border-subtle)' }}>
            <span className="text-[10px] font-mono tracking-widest uppercase font-semibold" style={{ color: 'var(--text-secondary)' }}>
              {isWomen ? "WOMEN'S METRICS" : "MEN'S METRICS"} ({unit === 'cm' ? 'CENTIMETERS' : 'INCHES'})
            </span>
            <div className="flex items-center p-0.5 rounded-[9px] fitid-card">
              <button
                type="button"
                onClick={() => setUnit('cm')}
                className={`px-3 py-1 text-[10px] font-mono rounded-[7px] transition-all cursor-pointer font-bold ${
                  unit === 'cm' ? 'fitid-btn-primary text-white' : 'text-[#94A3B8] hover:text-white'
                }`}
              >
                CM
              </button>
              <button
                type="button"
                onClick={() => setUnit('in')}
                className={`px-3 py-1 text-[10px] font-mono rounded-[7px] transition-all cursor-pointer font-bold ${
                  unit === 'in' ? 'fitid-btn-primary text-white' : 'text-[#94A3B8] hover:text-white'
                }`}
              >
                IN
              </button>
            </div>
          </div>

          {/* 1. HEIGHT */}
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.04 }}
            className={`p-3.5 rounded-[14px] fitid-card transition-all cursor-text ${
              activePart === 'height' ? 'fitid-active-ring' : ''
            }`}
            onClick={() => setActivePart('height')}
          >
            <div className="flex items-center justify-between mb-1">
              <label htmlFor="height-input" className="text-[10px] font-mono tracking-widest uppercase font-semibold" style={{ color: activePart === 'height' ? 'var(--accent-1)' : 'var(--text-muted)' }}>
                HEIGHT
              </label>
              {isValid.height && (
                <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', stiffness: 450, damping: 22 }}>
                  <CheckAccentIcon className="w-4 h-4" />
                </motion.span>
              )}
            </div>
            <div className="flex items-center justify-between">
              <input
                id="height-input"
                type="number"
                inputMode="decimal"
                step={unit === 'in' ? '0.1' : '1'}
                value={displayLength(formData.height)}
                onChange={(e) => handleLengthChange('height', e.target.value)}
                onFocus={() => setActivePart('height')}
                placeholder={unit === 'in' ? (isWomen ? '65.4' : '70.1') : (isWomen ? '166' : '178')}
                className="w-full bg-transparent text-2xl font-bold text-white focus:outline-none placeholder:text-slate-600 tracking-tight"
              />
              <span className="text-xs font-mono font-semibold uppercase ml-2" style={{ color: 'var(--text-muted)' }}>
                {unit}
              </span>
            </div>
          </motion.div>

          {/* 2. BUST (WOMEN) / CHEST (MEN) */}
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.08 }}
            className={`p-3.5 rounded-[14px] fitid-card transition-all cursor-text ${
              activePart === (isWomen ? 'bust' : 'chest') ? 'fitid-active-ring' : ''
            }`}
            onClick={() => setActivePart(isWomen ? 'bust' : 'chest')}
          >
            <div className="flex items-center justify-between mb-1">
              <label
                htmlFor={isWomen ? 'bust-input' : 'chest-input'}
                className="text-[10px] font-mono tracking-widest uppercase font-semibold"
                style={{ color: activePart === (isWomen ? 'bust' : 'chest') ? 'var(--accent-1)' : 'var(--text-muted)' }}
              >
                {isWomen ? 'BUST (CIRCUMFERENCE)' : 'CHEST'}
              </label>
              {isValid.upper && (
                <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', stiffness: 450, damping: 22 }}>
                  <CheckAccentIcon className="w-4 h-4" />
                </motion.span>
              )}
            </div>
            <div className="flex items-center justify-between">
              <input
                id={isWomen ? 'bust-input' : 'chest-input'}
                type="number"
                inputMode="decimal"
                step={unit === 'in' ? '0.1' : '1'}
                value={displayLength(isWomen ? formData.bust : formData.chest)}
                onChange={(e) => handleLengthChange(isWomen ? 'bust' : 'chest', e.target.value)}
                onFocus={() => setActivePart(isWomen ? 'bust' : 'chest')}
                placeholder={unit === 'in' ? (isWomen ? '34.6' : '38.6') : (isWomen ? '88' : '98')}
                className="w-full bg-transparent text-2xl font-bold text-white focus:outline-none placeholder:text-slate-600 tracking-tight"
              />
              <span className="text-xs font-mono font-semibold uppercase ml-2" style={{ color: 'var(--text-muted)' }}>
                {unit}
              </span>
            </div>
          </motion.div>

          {/* 3. WAIST */}
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.12 }}
            className={`p-3.5 rounded-[14px] fitid-card transition-all cursor-text ${
              activePart === 'waist' ? 'fitid-active-ring' : ''
            }`}
            onClick={() => setActivePart('waist')}
          >
            <div className="flex items-center justify-between mb-1">
              <label htmlFor="waist-input" className="text-[10px] font-mono tracking-widest uppercase font-semibold" style={{ color: activePart === 'waist' ? 'var(--accent-1)' : 'var(--text-muted)' }}>
                WAIST (NATURAL WAISTLINE)
              </label>
              {isValid.waist && (
                <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', stiffness: 450, damping: 22 }}>
                  <CheckAccentIcon className="w-4 h-4" />
                </motion.span>
              )}
            </div>
            <div className="flex items-center justify-between">
              <input
                id="waist-input"
                type="number"
                inputMode="decimal"
                step={unit === 'in' ? '0.1' : '1'}
                value={displayLength(formData.waist)}
                onChange={(e) => handleLengthChange('waist', e.target.value)}
                onFocus={() => setActivePart('waist')}
                placeholder={unit === 'in' ? (isWomen ? '26.8' : '32.3') : (isWomen ? '68' : '82')}
                className="w-full bg-transparent text-2xl font-bold text-white focus:outline-none placeholder:text-slate-600 tracking-tight"
              />
              <span className="text-xs font-mono font-semibold uppercase ml-2" style={{ color: 'var(--text-muted)' }}>
                {unit}
              </span>
            </div>
          </motion.div>

          {/* 4. HIPS (WOMEN ONLY) */}
          {isWomen && (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.16 }}
              className={`p-3.5 rounded-[14px] fitid-card transition-all cursor-text ${
                activePart === 'hips' ? 'fitid-active-ring' : ''
              }`}
              onClick={() => setActivePart('hips')}
            >
              <div className="flex items-center justify-between mb-1">
                <label htmlFor="hips-input" className="text-[10px] font-mono tracking-widest uppercase font-semibold" style={{ color: activePart === 'hips' ? 'var(--accent-1)' : 'var(--text-muted)' }}>
                  HIPS (WIDEST CIRCUMFERENCE)
                </label>
                {isValid.hips && (
                  <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', stiffness: 450, damping: 22 }}>
                    <CheckAccentIcon className="w-4 h-4" />
                  </motion.span>
                )}
              </div>
              <div className="flex items-center justify-between">
                <input
                  id="hips-input"
                  type="number"
                  inputMode="decimal"
                  step={unit === 'in' ? '0.1' : '1'}
                  value={displayLength(formData.hips)}
                  onChange={(e) => handleLengthChange('hips', e.target.value)}
                  onFocus={() => setActivePart('hips')}
                  placeholder={unit === 'in' ? '37.0' : '94'}
                  className="w-full bg-transparent text-2xl font-bold text-white focus:outline-none placeholder:text-slate-600 tracking-tight"
                />
                <span className="text-xs font-mono font-semibold uppercase ml-2" style={{ color: 'var(--text-muted)' }}>
                  {unit}
                </span>
              </div>
            </motion.div>
          )}

          {/* 5. SHOULDER + WEIGHT ROW */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className={`p-3.5 rounded-[14px] fitid-card transition-all cursor-text ${
                activePart === 'shoulder' ? 'fitid-active-ring' : ''
              }`}
              onClick={() => setActivePart('shoulder')}
            >
              <div className="flex items-center justify-between mb-1">
                <label htmlFor="shoulder-input" className="text-[10px] font-mono tracking-widest uppercase font-semibold" style={{ color: activePart === 'shoulder' ? 'var(--accent-1)' : 'var(--text-muted)' }}>
                  SHOULDER {isWomen ? '(OPT.)' : ''}
                </label>
                {formData.shoulder !== '' && isValid.shoulder && (
                  <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', stiffness: 450, damping: 22 }}>
                    <CheckAccentIcon className="w-4 h-4" />
                  </motion.span>
                )}
              </div>
              <div className="flex items-center justify-between">
                <input
                  id="shoulder-input"
                  type="number"
                  inputMode="decimal"
                  step={unit === 'in' ? '0.1' : '1'}
                  value={displayLength(formData.shoulder)}
                  onChange={(e) => handleLengthChange('shoulder', e.target.value)}
                  onFocus={() => setActivePart('shoulder')}
                  placeholder={unit === 'in' ? (isWomen ? '15.7' : '18.1') : (isWomen ? '40' : '46')}
                  className="w-full bg-transparent text-2xl font-bold text-white focus:outline-none placeholder:text-slate-600 tracking-tight"
                />
                <span className="text-xs font-mono font-semibold uppercase ml-2" style={{ color: 'var(--text-muted)' }}>
                  {unit}
                </span>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.24 }}
              className={`p-3.5 rounded-[14px] fitid-card transition-all cursor-text ${
                activePart === 'weight' ? 'fitid-active-ring' : ''
              }`}
              onClick={() => setActivePart('weight')}
            >
              <div className="flex items-center justify-between mb-1">
                <label htmlFor="weight-input" className="text-[10px] font-mono tracking-widest uppercase font-semibold" style={{ color: activePart === 'weight' ? 'var(--accent-1)' : 'var(--text-muted)' }}>
                  WEIGHT (OPT.)
                </label>
                {formData.weight !== '' && isValid.weight && (
                  <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', stiffness: 450, damping: 22 }}>
                    <CheckAccentIcon className="w-4 h-4" />
                  </motion.span>
                )}
              </div>
              <div className="flex items-center justify-between">
                <input
                  id="weight-input"
                  type="number"
                  inputMode="numeric"
                  value={formData.weight}
                  onChange={(e) => handleWeightChange(e.target.value)}
                  onFocus={() => setActivePart('weight')}
                  placeholder={isWomen ? '58' : '74'}
                  className="w-full bg-transparent text-2xl font-bold text-white focus:outline-none placeholder:text-slate-600 tracking-tight"
                />
                <span className="text-xs font-mono font-semibold uppercase ml-2" style={{ color: 'var(--text-muted)' }}>
                  kg
                </span>
              </div>
            </motion.div>
          </div>

          {/* 6. FIT PREFERENCE */}
          <div className="p-3.5 rounded-[14px] fitid-card">
            <div className="flex items-center justify-between mb-2.5">
              <span className="text-[10px] font-mono tracking-widest uppercase font-semibold" style={{ color: 'var(--text-muted)' }}>
                FIT PREFERENCE
              </span>
              <span className="text-[10px] font-mono uppercase font-semibold" style={{ color: 'var(--accent-1)' }}>
                {formData.fitPreference}
              </span>
            </div>

            <div className="grid grid-cols-3 gap-2">
              {[
                { id: 'slim', label: isWomen ? 'FITTED' : 'SLIM', desc: isWomen ? 'Contour hug' : 'Fitted torso' },
                { id: 'regular', label: 'REGULAR', desc: 'Standard drape' },
                { id: 'relaxed', label: 'RELAXED', desc: 'Easy roominess' }
              ].map((fit) => {
                const selected = formData.fitPreference === fit.id;
                return (
                  <button
                    key={fit.id}
                    type="button"
                    onClick={() => setFormData((prev) => ({ ...prev, fitPreference: fit.id }))}
                    className={`p-2.5 rounded-[10px] text-left border transition-all cursor-pointer ${
                      selected
                        ? 'fitid-btn-primary border-transparent text-white'
                        : 'text-[#CBD5E1] hover:text-white'
                    }`}
                    style={
                      selected
                        ? undefined
                        : {
                            background: 'var(--bg-inset)',
                            borderColor: 'var(--border-subtle)'
                          }
                    }
                  >
                    <div className="font-bold text-xs uppercase tracking-tight">{fit.label}</div>
                    <div className={`text-[9px] mt-0.5 ${selected ? 'text-white/80' : 'text-[#7C8CA8]'}`}>
                      {fit.desc}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Submit CTA */}
          <div className="pt-2">
            <button
              type="submit"
              disabled={!isFormValid}
              className={`w-full h-14 rounded-[14px] font-extrabold uppercase tracking-wider text-xs sm:text-sm flex items-center justify-center gap-3 transition-all ${
                isFormValid
                  ? 'fitid-btn-primary cursor-pointer'
                  : 'bg-[#181B2A] text-slate-500 border border-slate-700/40 cursor-not-allowed'
              }`}
            >
              <span>RUN {isWomen ? "WOMEN'S" : "MEN'S"} SIZE MATCHING ENGINE</span>
              <ArrowRight className="w-4 h-4 stroke-[2.5]" />
            </button>
          </div>
        </motion.form>
      </div>
    </div>
  );
}
