import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckAccentIcon } from './Icons';
import { X, Copy, Check } from 'lucide-react';

export default function ShareProfileModal({ isOpen, onClose, profile, matchedBrands }) {
  const [copied, setCopied] = useState(false);
  const isWomen = profile.gender === 'women';

  if (!isOpen) return null;

  const upperLabel = isWomen ? 'Bust' : 'Chest';
  const upperVal = Math.round(isWomen ? profile.bust || 88 : profile.chest || 98);

  const handleCopyLink = async () => {
    const summary =
      `My FitID Profile (${isWomen ? "Women's" : "Men's"}):\n${upperLabel}: ${upperVal}cm | Waist: ${Math.round(profile.waist)}cm${
        isWomen ? ` | Hips: ${Math.round(profile.hips || 94)}cm` : ''
      }\nSizes across official brands:\n` + matchedBrands.map((b) => `${b.brandName}: ${b.topSize}`).join('\n');
    try {
      await navigator.clipboard.writeText(summary);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-md">
        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.94, y: 10 }}
          className="relative w-full max-w-sm rounded-[22px] p-[1.5px] shadow-2xl"
          style={{
            background: 'linear-gradient(155deg, var(--accent-1), var(--accent-2) 55%, rgba(148,163,184,0.2))'
          }}
        >
          <div className="rounded-[20.5px] p-6 space-y-5" style={{ background: 'linear-gradient(180deg, #161829 0%, #0C0E1A 100%)' }}>
            <button
              onClick={onClose}
              aria-label="Close modal"
              className="absolute top-4 right-4 text-slate-400 hover:text-white p-1.5 rounded-[8px] hover:bg-white/10 transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <div>
              <span className="text-[10px] font-mono tracking-widest uppercase font-semibold" style={{ color: 'var(--accent-1)' }}>
                FITID PASSPORT • {isWomen ? 'WOMEN' : 'MEN'}
              </span>
              <h3 className="text-xl font-black uppercase tracking-tight text-white mt-0.5">
                YOUR UNIVERSAL PASS
              </h3>
            </div>

            <div className="rounded-[14px] fitid-inset p-4 space-y-4 font-mono">
              <div className="flex justify-between items-center pb-2.5 border-b" style={{ borderColor: 'var(--border-subtle)' }}>
                <div className="flex items-center gap-1.5">
                  <CheckAccentIcon className="w-3.5 h-3.5" />
                  <span className="text-xs font-bold tracking-tight text-white">
                    FITID-{isWomen ? 'W882' : 'M882'}
                  </span>
                </div>
                <span className="text-[10px] uppercase font-semibold" style={{ color: 'var(--accent-1)' }}>
                  {profile.fitPreference} FIT
                </span>
              </div>

              <div className="grid grid-cols-3 gap-2 text-center">
                <div className="p-2 rounded-[8px] fitid-card">
                  <span className="text-[8px] block uppercase" style={{ color: 'var(--text-muted)' }}>{upperLabel}</span>
                  <span className="text-xs font-bold text-white">{upperVal} CM</span>
                </div>
                <div className="p-2 rounded-[8px] fitid-card">
                  <span className="text-[8px] block uppercase" style={{ color: 'var(--text-muted)' }}>WAIST</span>
                  <span className="text-xs font-bold text-white">{Math.round(profile.waist)} CM</span>
                </div>
                <div className="p-2 rounded-[8px] fitid-card">
                  <span className="text-[8px] block uppercase" style={{ color: 'var(--text-muted)' }}>
                    {isWomen ? 'HIPS' : 'SHOULDER'}
                  </span>
                  <span className="text-xs font-bold text-white">
                    {isWomen ? `${Math.round(profile.hips || 94)} CM` : `${Math.round(profile.shoulder || 46)} CM`}
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 pt-2 border-t" style={{ borderColor: 'var(--border-subtle)' }}>
                {matchedBrands.slice(0, 6).map((b) => (
                  <div key={b.brandId} className="flex items-center justify-between p-1.5 rounded-[7px] fitid-card">
                    <span className="text-[9px] truncate" style={{ color: 'var(--text-secondary)' }}>{b.brandName}</span>
                    <span className="text-xs font-black ml-1" style={{ color: 'var(--accent-1)' }}>{b.topSize}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <button
                onClick={handleCopyLink}
                className="w-full h-11 rounded-[12px] fitid-btn-primary font-extrabold uppercase tracking-wider text-xs flex items-center justify-center gap-2 cursor-pointer"
              >
                {copied ? <Check className="w-4 h-4 text-[#34D399]" /> : <Copy className="w-4 h-4" />}
                <span>{copied ? 'COPIED TO CLIPBOARD' : 'COPY SIZE SUMMARY'}</span>
              </button>

              <button
                onClick={onClose}
                className="w-full h-10 rounded-[12px] border text-[#A5B4CC] hover:text-white font-mono uppercase tracking-wider text-xs transition-all cursor-pointer"
                style={{ background: 'var(--bg-inset)', borderColor: 'var(--border-subtle)' }}
              >
                CLOSE
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
