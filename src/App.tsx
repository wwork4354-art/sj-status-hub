import React, { useCallback, useState } from 'react';
import { AtSign, BookOpen, CircleUserRound, FileImage, Share2, Type } from 'lucide-react';
import { BioTemplate, StatusItem, TabId, UiLanguage } from './types/app';
import { TRANSLATIONS } from './data/i18n';
import { useLocalStorage } from './hooks/useLocalStorage';
import { NameGeneratorTab } from './components/NameGeneratorTab';
import { StatusHubTab } from './components/StatusHubTab';
import { BioMakerTab } from './components/BioMakerTab';
import { ShayariPosterTab } from './components/ShayariPosterTab';
import { DPMakerTab } from './components/DPMakerTab';
import { PWAInstallButton } from './components/PWAInstallButton';
import { OfflineBanner } from './components/OfflineBanner';
import { usePWAInstall } from './hooks/usePWAInstall';
import { buildWhatsAppUrl } from './utils/clipboard';

const TAB_IDS: TabId[] = ['names', 'status', 'bio', 'poster', 'dp'];

const TAB_ICONS: Record<TabId, React.ComponentType<{ className?: string }>> = {
  names: Type,
  status: BookOpen,
  bio: AtSign,
  poster: FileImage,
  dp: CircleUserRound,
};

export default function App() {
  const [activeTab, setActiveTab] = useState<TabId>('names');
  const [uiLang, setUiLang] = useLocalStorage<UiLanguage>('jatt-hub:ui-lang', 'en');
  const [savedNameIds, setSavedNameIds] = useLocalStorage<string[]>('jatt-hub:saved-names', []);
  const [savedStatusIds, setSavedStatusIds] = useLocalStorage<string[]>('jatt-hub:saved-statuses', []);
  const [customStatuses, setCustomStatuses] = useLocalStorage<StatusItem[]>('jatt-hub:custom-statuses', []);
  const [savedBios, setSavedBios] = useLocalStorage<BioTemplate[]>('jatt-hub:saved-bios', []);
  const [dpIncomingText, setDpIncomingText] = useState<string | undefined>(undefined);
  const [posterIncoming, setPosterIncoming] = useState<{ text: string; author?: string } | undefined>(undefined);

  const { isInstallable, isInstalled, isIOS } = usePWAInstall();
  const showInstallBtn = !isInstalled && (isInstallable || isIOS);

  const t = TRANSLATIONS[uiLang];
  const shareAppUrl = buildWhatsAppUrl(
    `Jatt Status & Stylish Name Hub — Fancy Unicode names, Urdu & Roman poetry, TikTok/Insta bios & glowing neon DP maker!\n${typeof window !== 'undefined' ? window.location.origin : ''}`,
  );

  const toggleSavedName = useCallback(
    (id: string) => {
      setSavedNameIds((prev) =>
        prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
      );
    },
    [setSavedNameIds],
  );

  const toggleSavedStatus = useCallback(
    (id: string) => {
      setSavedStatusIds((prev) =>
        prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
      );
    },
    [setSavedStatusIds],
  );

  const addCustomStatus = useCallback(
    (item: StatusItem) => {
      setCustomStatuses((prev) => [item, ...prev]);
    },
    [setCustomStatuses],
  );

  const deleteCustomStatus = useCallback(
    (id: string) => {
      setCustomStatuses((prev) => prev.filter((s) => s.id !== id));
      setSavedStatusIds((prev) => prev.filter((s) => s !== id));
    },
    [setCustomStatuses, setSavedStatusIds],
  );

  const saveCustomBio = useCallback(
    (bio: BioTemplate) => {
      setSavedBios((prev) => [bio, ...prev]);
    },
    [setSavedBios],
  );

  const deleteCustomBio = useCallback(
    (id: string) => {
      setSavedBios((prev) => prev.filter((b) => b.id !== id));
    },
    [setSavedBios],
  );

  const handleUseOnDp = useCallback((text: string) => {
    setDpIncomingText(text);
    setActiveTab('dp');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleUseOnPoster = useCallback((text: string, author?: string) => {
    setPosterIncoming({ text, author });
    setActiveTab('poster');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleTabChange = (tab: TabId) => {
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#07090E] text-slate-100 flex flex-col">
      {/* Subtle Ambient Obsidian Vignette */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 top-0 h-80 bg-[radial-gradient(ellipse_at_top,rgba(0,229,255,0.08),transparent_65%)]"
      />

      {/* Top Navigation Bar — strict 3-zone contract on desktop, compact 56px bar on mobile */}
      <header className="sticky top-0 z-30 border-b border-slate-800/80 bg-[#07090E]/90 backdrop-blur-md pt-safe">
        <div className="mx-auto flex h-14 max-w-7xl items-center justify-between gap-8 px-4 sm:px-6 md:h-16 lg:px-8">
          {/* Zone 1: Single-line Brand Wordmark */}
          <button
            type="button"
            onClick={() => handleTabChange('names')}
            className="font-display text-lg font-extrabold tracking-tight text-white whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00E5FF] rounded-lg"
          >
            {t.brandShort}
          </button>

          {/* Zone 2: Desktop Primary Tabs (4 clean single-line typography links) */}
          <nav
            aria-label="Main navigation"
            className="hidden md:flex items-center gap-7"
          >
            {TAB_IDS.map((tabId) => {
              const isActive = activeTab === tabId;
              return (
                <button
                  key={tabId}
                  type="button"
                  onClick={() => handleTabChange(tabId)}
                  className={`relative py-2 text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00E5FF] rounded ${
                    isActive
                      ? 'text-[#00E5FF]'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  {t.tabs[tabId]}
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 -bottom-[17px] h-[2px] rounded-full bg-[#00E5FF] shadow-[0_0_10px_rgba(0,229,255,0.75)]"
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Single Primary Action */}
          <div className="flex items-center shrink-0">
            {showInstallBtn ? (
              <PWAInstallButton label={t.actions.install} compact />
            ) : (
              <a
                href={shareAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-9 items-center justify-center gap-1.5 rounded-xl bg-[#00E5FF] px-3.5 text-xs font-semibold text-[#07090E] transition-colors hover:bg-[#38EAFF] whitespace-nowrap shrink-0"
              >
                <Share2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{t.actions.shareApp}</span>
              </a>
            )}
          </div>
        </div>
      </header>

      {/* Main Content Container */}
      <main className="relative z-10 mx-auto w-full max-w-7xl flex-1 px-4 pb-24 pt-4 sm:px-6 md:pb-12 md:pt-6 lg:px-8">
        {/* Compact Workspace Toolbar: Language Switcher & Unboxed Quiet Subtitle */}
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <p className="text-xs text-slate-400 sm:text-[13px]">
            {t.appTitle} <span aria-hidden="true" className="mx-1.5 text-slate-600">·</span> Urdu <span aria-hidden="true" className="text-slate-600">/</span> Roman <span aria-hidden="true" className="text-slate-600">/</span> English
          </p>

          <div
            role="group"
            aria-label="Language selector"
            className="inline-flex items-center gap-1 rounded-xl border border-slate-800 bg-[#0F141D] p-1"
          >
            {(
              [
                { id: 'en', label: 'EN' },
                { id: 'roman', label: 'Roman' },
                { id: 'ur', label: 'اردو' },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setUiLang(opt.id)}
                className={`h-8 rounded-lg px-3 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                  uiLang === opt.id
                    ? 'bg-[#151C28] text-[#00E5FF]'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        {/* Active Tab View */}
        {activeTab === 'names' && (
          <NameGeneratorTab
            uiLang={uiLang}
            savedIds={savedNameIds}
            onToggleSave={toggleSavedName}
            onUseOnDp={handleUseOnDp}
          />
        )}

        {activeTab === 'status' && (
          <StatusHubTab
            uiLang={uiLang}
            savedIds={savedStatusIds}
            customStatuses={customStatuses}
            onToggleSave={toggleSavedStatus}
            onAddCustomStatus={addCustomStatus}
            onDeleteCustomStatus={deleteCustomStatus}
            onUseOnDp={handleUseOnDp}
            onUseOnPoster={handleUseOnPoster}
          />
        )}

        {activeTab === 'bio' && (
          <BioMakerTab
            uiLang={uiLang}
            savedBios={savedBios}
            onSaveCustomBio={saveCustomBio}
            onDeleteCustomBio={deleteCustomBio}
          />
        )}

        {activeTab === 'poster' && (
          <ShayariPosterTab
            uiLang={uiLang}
            incomingText={posterIncoming?.text}
            incomingAuthor={posterIncoming?.author}
            onConsumeIncoming={() => setPosterIncoming(undefined)}
          />
        )}

        {activeTab === 'dp' && (
          <DPMakerTab
            uiLang={uiLang}
            incomingText={dpIncomingText}
            onConsumeIncomingText={() => setDpIncomingText(undefined)}
          />
        )}
      </main>

      {/* Quiet Footer (desktop visible; mobile scrolls cleanly above bottom bar) */}
      <footer className="relative z-10 hidden border-t border-slate-800/70 bg-[#07090E] md:block">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-6 py-5 text-xs text-slate-500 lg:px-8">
          <span>© 2026 Jatt Status &amp; Stylish Name Hub</span>
          <span>No login required · Works offline once installed</span>
        </div>
      </footer>

      {/* Mobile Bottom Navigation Bar (4 evenly distributed tabs, 64px height) */}
      <nav
        aria-label="Mobile navigation"
        className="fixed bottom-0 left-0 right-0 z-40 border-t border-slate-800/90 bg-[#07090E]/95 backdrop-blur-md pb-safe md:hidden"
      >
        <div className="grid h-16 grid-cols-5 items-center">
          {TAB_IDS.map((tabId) => {
            const Icon = TAB_ICONS[tabId];
            const isActive = activeTab === tabId;
            return (
              <button
                key={tabId}
                type="button"
                onClick={() => handleTabChange(tabId)}
                className={`relative flex h-full min-h-[44px] flex-col items-center justify-center gap-1 transition-colors cursor-pointer ${
                  isActive ? 'text-[#00E5FF]' : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute top-0 h-[2px] w-10 rounded-full bg-[#00E5FF] shadow-[0_0_8px_rgba(0,229,255,0.85)]"
                  />
                )}
                <Icon className="h-[22px] w-[22px]" aria-hidden="true" />
                <span className="text-[11px] font-medium tracking-tight whitespace-nowrap">
                  {t.tabs[tabId]}
                </span>
              </button>
            );
          })}
        </div>
      </nav>

      {/* Non-intrusive PWA Offline Banner */}
      <OfflineBanner message={t.offline} />
    </div>
  );
}
