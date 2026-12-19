import React, { useState, useEffect } from 'react';
import confetti from 'canvas-confetti';
import Header from './components/Header';
import HeroScreen from './components/HeroScreen';
import MeasurementForm from './components/MeasurementForm';
import MatchingEngineScreen from './components/MatchingEngineScreen';
import ResultsScreen from './components/ResultsScreen';
import ShopPicksScreen from './components/ShopPicksScreen';
import ShareProfileModal from './components/ShareProfileModal';
import {
  DEFAULT_WOMEN_PROFILE,
  DEFAULT_MEN_PROFILE,
  loadSavedProfile,
  saveProfile,
  matchAllBrands
} from './utils/matchingEngine';

export default function App() {
  const [profile, setProfile] = useState(() => {
    return loadSavedProfile() || DEFAULT_WOMEN_PROFILE;
  });

  const [hasSavedProfile, setHasSavedProfile] = useState(() => {
    return !!localStorage.getItem('fitid_user_profile');
  });

  const [currentScreen, setCurrentScreen] = useState(() => {
    return localStorage.getItem('fitid_user_profile') ? 'results' : 'hero';
  });

  const [selectedShopBrandId, setSelectedShopBrandId] = useState(null);
  const [isShareOpen, setIsShareOpen] = useState(false);

  // Always jump cleanly to top when switching screens (especially vital on mobile)
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [currentScreen]);

  const matchedBrands = matchAllBrands(profile);

  const handleStartFromHero = () => {
    setCurrentScreen('measure');
  };

  const handleFormSubmit = (newProfile) => {
    setProfile(newProfile);
    saveProfile(newProfile);
    setHasSavedProfile(true);
    setCurrentScreen('engine');
  };

  const handleOpenShop = (brandId = null) => {
    setSelectedShopBrandId(brandId);
    setCurrentScreen('shop');
  };

  const handleSwitchGender = () => {
    const nextGender = profile.gender === 'women' ? 'men' : 'women';
    const nextProfile = nextGender === 'women' ? DEFAULT_WOMEN_PROFILE : DEFAULT_MEN_PROFILE;
    setProfile(nextProfile);
    setSelectedShopBrandId(null);
    if (hasSavedProfile) {
      saveProfile(nextProfile);
    }
  };

  const handleFormGenderChange = (nextGender) => {
    setProfile((prev) => {
      if (prev.gender === nextGender) return prev;
      return nextGender === 'women' ? DEFAULT_WOMEN_PROFILE : DEFAULT_MEN_PROFILE;
    });
  };

  const handleEngineComplete = () => {
    setCurrentScreen('results');
    try {
      confetti({
        particleCount: 55,
        spread: 68,
        origin: { y: 0.6 },
        colors:
          profile.gender === 'women'
            ? ['#F472B6', '#A78BFA', '#818CF8', '#34D399', '#FFFFFF']
            : ['#38BDF8', '#6366F1', '#818CF8', '#34D399', '#FFFFFF']
      });
    } catch {
      // Ignore if confetti blocked
    }
  };

  const handleReset = () => {
    if (window.confirm('Reset your FitID profile? This will clear your saved measurements.')) {
      localStorage.removeItem('fitid_user_profile');
      setHasSavedProfile(false);
      setProfile(DEFAULT_WOMEN_PROFILE);
      setSelectedShopBrandId(null);
      setCurrentScreen('hero');
    }
  };

  return (
    <div
      data-section={profile.gender || 'women'}
      className="fitid-canvas text-[#F8FAFC] flex flex-col font-sans"
    >
      {/* Universal Top Header */}
      <Header
        currentScreen={currentScreen}
        onNavigate={(screen) => {
          if (screen === 'shop') setSelectedShopBrandId(null);
          setCurrentScreen(screen);
        }}
        hasProfile={hasSavedProfile}
        profile={profile}
        onReset={handleReset}
        onSwitchGender={handleSwitchGender}
      />

      {/* Main Screen Content */}
      <main className="flex-1">
        {currentScreen === 'hero' && (
          <HeroScreen
            profile={profile}
            onStart={handleStartFromHero}
            hasSavedProfile={hasSavedProfile}
            onQuickDemo={() => setCurrentScreen('results')}
            onSwitchGender={handleSwitchGender}
          />
        )}

        {currentScreen === 'measure' && (
          <MeasurementForm
            key={`measure-${profile.gender}`}
            initialProfile={profile}
            onSubmit={handleFormSubmit}
            onGenderChange={handleFormGenderChange}
          />
        )}

        {currentScreen === 'engine' && (
          <MatchingEngineScreen
            profile={profile}
            onComplete={handleEngineComplete}
          />
        )}

        {currentScreen === 'results' && (
          <ResultsScreen
            profile={profile}
            matchedBrands={matchedBrands}
            onEditProfile={() => setCurrentScreen('measure')}
            onOpenShop={handleOpenShop}
            onOpenShare={() => setIsShareOpen(true)}
            onSwitchGender={handleSwitchGender}
          />
        )}

        {currentScreen === 'shop' && (
          <ShopPicksScreen
            key={`shop-${profile.gender}-${selectedShopBrandId || 'default'}`}
            profile={profile}
            initialBrandId={selectedShopBrandId}
            onBackToResults={() => setCurrentScreen('results')}
            onEditProfile={() => setCurrentScreen('measure')}
          />
        )}
      </main>

      {/* Share / Export Modal */}
      <ShareProfileModal
        isOpen={isShareOpen}
        onClose={() => setIsShareOpen(false)}
        profile={profile}
        matchedBrands={matchedBrands}
      />

      {/* Footer */}
      <footer
        className="border-t py-6 px-4 sm:px-6 text-center text-xs font-mono tracking-wider"
        style={{
          borderColor: 'var(--border-subtle)',
          background: 'rgba(8, 9, 15, 0.72)',
          color: 'var(--text-muted)'
        }}
      >
        <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2.5">
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: 'var(--accent-emerald)' }} />
            <span className="font-bold uppercase text-[11px]" style={{ color: 'var(--text-secondary)' }}>
              FITID INDIA • WOMEN &amp; MEN
            </span>
          </div>

          <div className="text-[10px] sm:text-[11px]">
            ZARA • MANGO • H&amp;M • UNIQLO • LEVI&apos;S • URBANIC • AJIO • BEWAKOOF • SNITCH • NIKE
          </div>

          <div className="text-[10px] sm:text-[11px]" style={{ color: 'var(--accent-1)' }}>
            INDIAN STORE LINKS (₹ INR)
          </div>
        </div>
      </footer>
    </div>
  );
}
