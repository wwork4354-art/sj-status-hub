import React, { useMemo, useState } from 'react';
import { Check, Copy, Heart, ImagePlus, X } from 'lucide-react';
import { NameCategory, UiLanguage } from '../types/app';
import { TRANSLATIONS } from '../data/i18n';
import { generateStylishNames, QUICK_SYMBOLS } from '../utils/unicodeFonts';
import { copyText } from '../utils/clipboard';

interface NameGeneratorTabProps {
  uiLang: UiLanguage;
  savedIds: string[];
  onToggleSave: (id: string) => void;
  onUseOnDp: (text: string) => void;
}

const NAME_CATEGORIES: NameCategory[] = [
  'all',
  'fonts',
  'gaming',
  'tiktok',
  'decorated',
  'royal',
  'saved',
];

export const NameGeneratorTab: React.FC<NameGeneratorTabProps> = ({
  uiLang,
  savedIds,
  onToggleSave,
  onUseOnDp,
}) => {
  const t = TRANSLATIONS[uiLang];
  const isRtl = uiLang === 'ur';

  const [nameInput, setNameInput] = useState('Jatt');
  const [activeCategory, setActiveCategory] = useState<NameCategory>('all');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const generated = useMemo(() => generateStylishNames(nameInput), [nameInput]);

  const filtered = useMemo(() => {
    if (activeCategory === 'all') return generated;
    if (activeCategory === 'saved') {
      return generated.filter((item) => savedIds.includes(item.id));
    }
    return generated.filter((item) => item.category === activeCategory);
  }, [activeCategory, generated, savedIds]);

  const handleCopy = async (id: string, value: string) => {
    const ok = await copyText(value);
    if (ok) {
      setCopiedId(id);
      window.setTimeout(() => {
        setCopiedId((prev) => (prev === id ? null : prev));
      }, 1500);
    }
  };

  const handleAppendSymbol = (symbol: string) => {
    setNameInput((prev) => {
      const next = prev ? `${prev}${symbol}` : `Jatt${symbol}`;
      return next.slice(0, 32);
    });
  };

  return (
    <section className="animate-panel-in space-y-6">
      {/* Header + Sticky-feel Input Console */}
      <div className="rounded-3xl border border-slate-800/90 bg-[#0F141D] p-5 sm:p-7">
        <div className={isRtl ? 'text-right' : 'text-left'}>
          <h1
            className={`text-balance text-2xl font-bold tracking-tight text-white sm:text-3xl ${
              isRtl ? 'font-urdu leading-[1.9]' : 'font-display'
            }`}
          >
            {t.names.heading}
          </h1>
          <p className={`mt-1.5 max-w-2xl text-sm text-slate-400 ${isRtl ? 'font-urdu ml-auto leading-[2.1]' : ''}`}>
            {t.names.description}
          </p>
        </div>

        {/* Name Input Box */}
        <div className="mt-5">
          <label
            htmlFor="stylish-name-input"
            className="mb-2 block text-xs font-medium text-slate-400"
          >
            {t.names.searchLabel}
          </label>
          <div className="relative flex items-center">
            <input
              id="stylish-name-input"
              type="text"
              value={nameInput}
              maxLength={32}
              onChange={(e) => setNameInput(e.target.value)}
              placeholder={t.names.inputPlaceholder}
              className="h-14 w-full rounded-2xl border border-slate-700/80 bg-[#07090E] pl-4 pr-12 text-lg font-semibold text-white placeholder:font-normal placeholder:text-slate-500 transition-colors focus:border-[#00E5FF] focus:outline-none focus:ring-2 focus:ring-[#00E5FF]/20"
            />
            {nameInput && (
              <button
                type="button"
                onClick={() => setNameInput('')}
                aria-label={t.actions.clear}
                className="absolute right-2 inline-flex h-10 w-10 items-center justify-center rounded-xl text-slate-400 transition-colors hover:bg-slate-800 hover:text-white cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>

        {/* Quick Symbol Tap Strip */}
        <div className="mt-4">
          <p className={`mb-2 text-xs text-slate-400 ${isRtl ? 'text-right font-urdu' : ''}`}>
            {t.names.symbolHint}
          </p>
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar">
            {QUICK_SYMBOLS.map((sym) => (
              <button
                key={sym}
                type="button"
                onClick={() => handleAppendSymbol(sym)}
                className="inline-flex h-10 min-w-[40px] shrink-0 items-center justify-center rounded-xl border border-slate-800 bg-[#07090E] px-2.5 text-base text-slate-200 transition-all duration-150 hover:border-[#00E5FF]/50 hover:text-[#00E5FF] active:scale-95 cursor-pointer"
              >
                {sym}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Category Filter Rail */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
        {NAME_CATEGORIES.map((cat) => {
          const isActive = activeCategory === cat;
          const count =
            cat === 'all'
              ? generated.length
              : cat === 'saved'
                ? savedIds.length
                : generated.filter((g) => g.category === cat).length;

          return (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveCategory(cat)}
              className={`inline-flex h-10 shrink-0 items-center gap-1.5 rounded-xl px-4 text-xs font-semibold transition-all duration-150 whitespace-nowrap cursor-pointer ${
                isActive
                  ? 'bg-[#00E5FF] text-[#07090E] shadow-[0_0_16px_rgba(0,229,255,0.28)]'
                  : 'border border-slate-800 bg-[#0F141D] text-slate-300 hover:border-slate-700 hover:text-white'
              }`}
            >
              <span>{t.names.categories[cat]}</span>
              <span className={`tabular-nums text-[11px] ${isActive ? 'text-[#07090E]/75' : 'text-slate-500'}`}>
                {count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Results Grid */}
      {filtered.length === 0 ? (
        <div className="rounded-3xl border border-dashed border-slate-800 bg-[#0F141D]/50 px-6 py-12 text-center">
          <p className={`text-sm text-slate-400 ${isRtl ? 'font-urdu' : ''}`}>
            {t.names.emptySaved}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-3">
          {filtered.map((item) => {
            const isCopied = copiedId === item.id;
            const isSaved = savedIds.includes(item.id);
            return (
              <div
                key={item.id}
                className="group flex flex-col justify-between gap-3 rounded-2xl border border-slate-800/90 bg-[#0F141D] p-4 transition-colors duration-150 hover:border-[#00E5FF]/40"
              >
                <div className="min-w-0">
                  <div className="flex items-center justify-between gap-2 text-xs text-slate-400">
                    <span className="truncate">
                      {item.label} <span aria-hidden="true">·</span>{' '}
                      {t.names.categories[item.category]}
                    </span>
                    <button
                      type="button"
                      onClick={() => onToggleSave(item.id)}
                      aria-label={isSaved ? t.actions.saved : t.actions.save}
                      className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg transition-colors cursor-pointer ${
                        isSaved
                          ? 'text-[#FFB703]'
                          : 'text-slate-500 hover:bg-slate-800 hover:text-slate-200'
                      }`}
                    >
                      <Heart className="h-4 w-4" fill={isSaved ? 'currentColor' : 'none'} />
                    </button>
                  </div>
                  <p className="mt-2 select-all break-words text-xl font-medium tracking-wide text-white">
                    {item.value}
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => handleCopy(item.id, item.value)}
                    className={`inline-flex h-11 flex-1 items-center justify-center gap-2 rounded-xl text-xs font-semibold transition-all duration-150 active:scale-[0.98] whitespace-nowrap cursor-pointer ${
                      isCopied
                        ? 'bg-[#10F5A0] text-[#07090E]'
                        : 'bg-[#151C28] text-white hover:bg-[#00E5FF] hover:text-[#07090E]'
                    }`}
                  >
                    {isCopied ? (
                      <>
                        <Check className="h-4 w-4" aria-hidden="true" />
                        <span>{t.actions.copied}</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-4 w-4" aria-hidden="true" />
                        <span>{t.actions.copy}</span>
                      </>
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() => onUseOnDp(item.value)}
                    title={t.actions.useOnDp}
                    aria-label={t.actions.useOnDp}
                    className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-slate-800 bg-[#07090E] text-slate-300 transition-colors hover:border-[#FFB703]/60 hover:text-[#FFB703] cursor-pointer"
                  >
                    <ImagePlus className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
};
