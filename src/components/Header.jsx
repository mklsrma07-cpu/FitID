import React from 'react';
import { motion } from 'framer-motion';
import { CheckAccentIcon } from './Icons';
import { RotateCcw } from 'lucide-react';

export default function Header({
  currentScreen,
  onNavigate,
  hasProfile,
  profile,
  onReset,
  onSwitchGender
}) {
  const isWomen = profile?.gender === 'women';

  return (
    <header
      className="sticky top-0 z-50 w-full backdrop-blur-xl border-b px-3 sm:px-6 py-2.5 sm:py-3.5 transition-colors"
      style={{
        background: 'rgba(8, 9, 15, 0.82)',
        borderColor: 'var(--border-subtle)'
      }}
    >
      <div className="max-w-5xl mx-auto flex items-center justify-between gap-2 min-w-0">
        {/* Brand / Logo */}
        <button
          onClick={() => onNavigate('hero')}
          className="flex items-center gap-2 text-left group focus:outline-none cursor-pointer shrink-0"
        >
          <div
            className="w-8 h-8 rounded-[10px] flex items-center justify-center transition-transform group-hover:scale-105 shrink-0"
            style={{
              background: 'var(--accent-gradient)',
              boxShadow: '0 6px 18px -6px var(--accent-glow)'
            }}
          >
            <svg
              className="w-4 h-4 text-white"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.1"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M6 3h12l-1 6-2 1v11H9V10L7 9 6 3z" />
            </svg>
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-1.5">
              <span className="font-black text-sm sm:text-base tracking-tight text-white uppercase whitespace-nowrap">
                FITID
              </span>
              <span
                className="hidden sm:inline-block text-[9px] font-mono tracking-widest px-1.5 py-0.5 rounded font-semibold"
                style={{
                  background: 'var(--chip-active-bg)',
                  border: '1px solid var(--chip-active-border)',
                  color: 'var(--accent-1)'
                }}
              >
                INDIA
              </span>
            </div>
            <p
              className="text-[9px] tracking-wider uppercase font-medium hidden sm:block whitespace-nowrap"
              style={{ color: 'var(--text-muted)' }}
            >
              UNIVERSAL SIZE PROFILE
            </p>
          </div>
        </button>

        {/* Right controls — fits cleanly even at 360px width */}
        <div className="flex items-center gap-1.5 sm:gap-2.5 min-w-0 shrink-0">
          {/* Gender pill toggle */}
          <button
            onClick={onSwitchGender}
            title="Switch Women / Men Section"
            className="flex items-center gap-1.5 px-2 sm:px-2.5 py-1.5 rounded-full text-[10px] sm:text-[11px] font-mono font-semibold uppercase tracking-wide border transition-all cursor-pointer whitespace-nowrap"
            style={{
              background: 'var(--chip-active-bg)',
              borderColor: 'var(--chip-active-border)',
              color: 'var(--accent-1)'
            }}
          >
            <span
              className="w-1.5 h-1.5 rounded-full shrink-0"
              style={{ backgroundColor: 'var(--accent-1)' }}
            />
            <span className="sm:hidden">{isWomen ? 'WMN' : 'MEN'}</span>
            <span className="hidden sm:inline">{isWomen ? "WOMEN'S" : "MEN'S"}</span>
          </button>

          {/* Saved status pill on larger screens */}
          {hasProfile && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="hidden lg:flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-mono font-semibold"
              style={{
                background: 'var(--accent-emerald-bg)',
                border: '1px solid var(--accent-emerald-border)',
                color: 'var(--accent-emerald)'
              }}
            >
              <CheckAccentIcon className="w-3.5 h-3.5" />
              <span>SAVED</span>
            </motion.div>
          )}

          {/* Quick Screen Nav Links */}
          {hasProfile && (
            <nav
              aria-label="Primary navigation"
              className="flex items-center p-0.5 rounded-[10px] border shrink-0"
              style={{
                background: 'var(--bg-elevated)',
                borderColor: 'var(--border-subtle)'
              }}
            >
              {[
                { id: 'measure', label: 'EDIT' },
                { id: 'results', label: 'SIZES' },
                { id: 'shop', label: 'SHOP' }
              ].map((item) => {
                const active = currentScreen === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => onNavigate(item.id)}
                    className={`px-2 sm:px-2.5 py-1 text-[10px] sm:text-[11px] font-semibold tracking-wider uppercase rounded-[8px] transition-all cursor-pointer whitespace-nowrap ${
                      active ? 'fitid-btn-primary text-white' : 'text-[#A5B4CC] hover:text-white'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </nav>
          )}

          {/* Reset button */}
          {hasProfile && (
            <button
              onClick={onReset}
              title="Reset profile"
              aria-label="Reset profile"
              className="w-7 h-7 sm:w-8 sm:h-8 rounded-[9px] border flex items-center justify-center text-[#A5B4CC] hover:text-white transition-all cursor-pointer shrink-0"
              style={{
                background: 'var(--bg-elevated)',
                borderColor: 'var(--border-subtle)'
              }}
            >
              <RotateCcw className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>
    </header>
  );
}
