import React, { useMemo, useState } from 'react';
import {
  Check,
  Copy,
  FileImage,
  Heart,
  ImagePlus,
  MessageCircle,
  Plus,
  Search,
  Trash2,
  X,
} from 'lucide-react';
import { BaseStatusCategory, StatusCategory, StatusItem, StatusLangFilter, UiLanguage } from '../types/app';
import { TRANSLATIONS } from '../data/i18n';
import { STATUS_ITEMS } from '../data/statuses';
import { buildWhatsAppUrl, copyText } from '../utils/clipboard';

interface StatusHubTabProps {
  uiLang: UiLanguage;
  savedIds: string[];
  customStatuses: StatusItem[];
  onToggleSave: (id: string) => void;
  onAddCustomStatus: (item: StatusItem) => void;
  onDeleteCustomStatus: (id: string) => void;
  onUseOnDp: (text: string) => void;
  onUseOnPoster: (text: string, author?: string) => void;
}

const STATUS_CATEGORIES: StatusCategory[] = [
  'all',
  'islamic',
  'attitude',
  'sad',
  'friendship',
  'love',
  'jatt',
  'salam',
  'custom',
  'saved',
];

const COMPOSER_CATEGORIES: BaseStatusCategory[] = [
  'attitude',
  'jatt',
  'islamic',
  'sad',
  'friendship',
  'love',
  'salam',
];

export const StatusHubTab: React.FC<StatusHubTabProps> = ({
  uiLang,
  savedIds,
  customStatuses,
  onToggleSave,
  onAddCustomStatus,
  onDeleteCustomStatus,
  onUseOnDp,
  onUseOnPoster,
}) => {
  const t = TRANSLATIONS[uiLang];
  const isRtl = uiLang === 'ur';

  const [category, setCategory] = useState<StatusCategory>('all');
  const [langFilter, setLangFilter] = useState<StatusLangFilter>('both');
  const [query, setQuery] = useState('');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // Add Your Own Shayari composer state
  const [showComposer, setShowComposer] = useState(false);
  const [newUrdu, setNewUrdu] = useState('');
  const [newRoman, setNewRoman] = useState('');
  const [newPoet, setNewPoet] = useState('');
  const [newCat, setNewCat] = useState<BaseStatusCategory>('jatt');
  const [composerError, setComposerError] = useState('');

  const allItems = useMemo(
    () => [...customStatuses, ...STATUS_ITEMS],
    [customStatuses],
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return allItems.filter((item) => {
      if (category === 'saved') {
        if (!savedIds.includes(item.id)) return false;
      } else if (category === 'custom') {
        if (!item.isCustom) return false;
      } else if (category !== 'all' && item.category !== category) {
        return false;
      }
      if (!q) return true;
      return (
        item.urdu.toLowerCase().includes(q) ||
        item.roman.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        (item.poet?.toLowerCase().includes(q) ?? false)
      );
    });
  }, [allItems, category, query, savedIds]);

  const formatShareText = (urdu: string, roman: string) => {
    if (langFilter === 'ur') return urdu || roman;
    if (langFilter === 'roman') return roman || urdu;
    if (urdu && roman) return `${urdu}\n\n${roman}`;
    return urdu || roman;
  };

  const handleCopy = async (id: string, urdu: string, roman: string) => {
    const ok = await copyText(formatShareText(urdu, roman));
    if (ok) {
      setCopiedId(id);
      window.setTimeout(() => {
        setCopiedId((prev) => (prev === id ? null : prev));
      }, 1500);
    }
  };

  const handleCreateCustom = (e: React.FormEvent) => {
    e.preventDefault();
    const u = newUrdu.trim();
    const r = newRoman.trim();
    if (!u && !r) {
      setComposerError('Please write Urdu or Roman English shayari before saving.');
      return;
    }

    const created: StatusItem = {
      id: `custom-${Date.now()}`,
      category: newCat,
      urdu: u,
      roman: r,
      poet: newPoet.trim() || t.status.customBadge,
      isCustom: true,
    };

    onAddCustomStatus(created);
    setNewUrdu('');
    setNewRoman('');
    setNewPoet('');
    setComposerError('');
    setShowComposer(false);
    setCategory('custom');
  };

  return (
    <section className="animate-panel-in space-y-6">
      {/* Search & Display Controls Card */}
      <div className="rounded-3xl border border-slate-800/90 bg-[#0F141D] p-5 sm:p-7">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div className={isRtl ? 'text-right' : 'text-left'}>
            <h1
              className={`text-balance text-2xl font-bold tracking-tight text-white sm:text-3xl ${
                isRtl ? 'font-urdu leading-[1.9]' : 'font-display'
              }`}
            >
              {t.status.heading}
            </h1>
            <p className={`mt-1.5 max-w-2xl text-sm text-slate-400 ${isRtl ? 'font-urdu leading-[2.1]' : ''}`}>
              {t.status.description}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 self-start lg:self-end">
            {/* + Add Your Own Shayari */}
            <button
              type="button"
              onClick={() => setShowComposer(true)}
              className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-[#00E5FF] px-4 text-xs font-bold text-[#07090E] shadow-[0_0_18px_rgba(0,229,255,0.28)] transition-all hover:bg-[#38EAFF] active:scale-[0.98] whitespace-nowrap cursor-pointer"
            >
              <Plus className="h-4 w-4" aria-hidden="true" />
              <span>{t.status.addYourOwn.replace(/^\+\s*/, '')}</span>
            </button>

            {/* Script toggle: Both | Urdu | Roman */}
            <div className="inline-flex shrink-0 items-center gap-1 rounded-xl border border-slate-800 bg-[#07090E] p-1">
              {(['both', 'ur', 'roman'] as StatusLangFilter[]).map((mode) => (
                <button
                  key={mode}
                  type="button"
                  onClick={() => setLangFilter(mode)}
                  className={`h-9 rounded-lg px-3.5 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                    langFilter === mode
                      ? 'bg-[#151C28] text-[#00E5FF]'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  {mode === 'both'
                    ? t.status.langBoth
                    : mode === 'ur'
                      ? t.status.langUrdu
                      : t.status.langRoman}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Search Input */}
        <div className="relative mt-5 flex items-center">
          <Search className="pointer-events-none absolute left-4 h-4 w-4 text-slate-500" aria-hidden="true" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t.status.searchPlaceholder}
            className="h-12 w-full rounded-2xl border border-slate-800 bg-[#07090E] pl-11 pr-11 text-sm text-white placeholder:text-slate-500 transition-colors focus:border-[#00E5FF] focus:outline-none focus:ring-2 focus:ring-[#00E5FF]/20"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label={t.actions.clear}
              className="absolute right-2 inline-flex h-8 w-8 items-center justify-center rounded-lg text-slate-400 hover:bg-slate-800 hover:text-white cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>

      {/* Category Filter Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
        {STATUS_CATEGORIES.map((cat) => {
          const isActive = category === cat;
          const count =
            cat === 'all'
              ? allItems.length
              : cat === 'saved'
                ? savedIds.length
                : cat === 'custom'
                  ? customStatuses.length
                  : allItems.filter((s) => s.category === cat).length;

          return (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`inline-flex h-10 shrink-0 items-center gap-1.5 rounded-xl px-4 text-xs font-semibold transition-all duration-150 whitespace-nowrap cursor-pointer ${
                isActive
                  ? 'bg-[#00E5FF] text-[#07090E] shadow-[0_0_16px_rgba(0,229,255,0.28)]'
                  : 'border border-slate-800 bg-[#0F141D] text-slate-300 hover:border-slate-700 hover:text-white'
              }`}
            >
              <span>{t.status.categories[cat]}</span>
              <span className={`tabular-nums text-[11px] ${isActive ? 'text-[#07090E]/75' : 'text-slate-500'}`}>
                {count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Poetry Cards Grid */}
      {filtered.length === 0 ? (
        <div className="rounded-3xl border border-dashed border-slate-800 bg-[#0F141D]/50 px-6 py-12 text-center">
          <p className={`text-sm text-slate-400 ${isRtl ? 'font-urdu' : ''}`}>
            {category === 'saved'
              ? t.status.emptySaved
              : category === 'custom'
                ? 'No custom shayari added yet. Tap "+ Add Your Own Shayari" to save yours.'
                : t.status.emptyResult}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {filtered.map((item) => {
            const isCopied = copiedId === item.id;
            const isSaved = savedIds.includes(item.id);
            const sharePayload = formatShareText(item.urdu, item.roman);
            const dpSnippet =
              langFilter === 'roman'
                ? item.roman || item.urdu
                : item.urdu || item.roman;

            return (
              <article
                key={item.id}
                className="flex flex-col justify-between rounded-3xl border border-slate-800/90 bg-[#0F141D] p-5 transition-colors duration-150 hover:border-[#00E5FF]/35 sm:p-6"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs text-slate-400">
                    <span className="truncate">
                      {t.status.categories[item.category]}
                      {item.poet ? (
                        <>
                          {' '}
                          <span aria-hidden="true">·</span> {item.poet}
                        </>
                      ) : null}
                    </span>
                    <div className="flex items-center gap-1 shrink-0">
                      {item.isCustom && (
                        <button
                          type="button"
                          onClick={() => onDeleteCustomStatus(item.id)}
                          aria-label="Delete custom shayari"
                          className="inline-flex h-9 w-9 items-center justify-center rounded-xl text-slate-500 transition-colors hover:bg-rose-500/15 hover:text-rose-400 cursor-pointer"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => onToggleSave(item.id)}
                        aria-label={isSaved ? t.actions.saved : t.actions.save}
                        className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl transition-colors cursor-pointer ${
                          isSaved
                            ? 'text-[#FFB703]'
                            : 'text-slate-500 hover:bg-slate-800 hover:text-slate-200'
                        }`}
                      >
                        <Heart className="h-4 w-4" fill={isSaved ? 'currentColor' : 'none'} />
                      </button>
                    </div>
                  </div>

                  {langFilter !== 'roman' && item.urdu && (
                    <p
                      dir="rtl"
                      className="mt-3 whitespace-pre-line text-right font-urdu text-xl text-white sm:text-[22px]"
                    >
                      {item.urdu}
                    </p>
                  )}

                  {langFilter !== 'ur' && item.roman && (
                    <p
                      className={`whitespace-pre-line text-[15px] leading-relaxed ${
                        langFilter === 'both' && item.urdu
                          ? 'mt-4 border-t border-slate-800/80 pt-3.5 text-slate-300'
                          : 'mt-3 text-base font-medium text-white'
                      }`}
                    >
                      {item.roman}
                    </p>
                  )}
                </div>

                {/* Tactile Actions Bar */}
                <div className="mt-5 flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => handleCopy(item.id, item.urdu, item.roman)}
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

                  <a
                    href={buildWhatsAppUrl(sharePayload)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-11 flex-1 items-center justify-center gap-2 rounded-xl border border-[#10F5A0]/35 bg-[#10F5A0]/10 text-xs font-semibold text-[#10F5A0] transition-colors duration-150 hover:bg-[#10F5A0] hover:text-[#07090E] whitespace-nowrap"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    <span>{t.actions.whatsapp}</span>
                  </a>

                  <button
                    type="button"
                    onClick={() => onUseOnPoster(dpSnippet, item.poet)}
                    title="Make Poster Image"
                    aria-label="Make Poster Image"
                    className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-slate-800 bg-[#07090E] text-slate-300 transition-colors hover:border-[#00E5FF]/60 hover:text-[#00E5FF] cursor-pointer"
                  >
                    <FileImage className="h-4 w-4" aria-hidden="true" />
                  </button>

                  <button
                    type="button"
                    onClick={() => onUseOnDp(dpSnippet)}
                    title={t.actions.useOnDp}
                    aria-label={t.actions.useOnDp}
                    className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-slate-800 bg-[#07090E] text-slate-300 transition-colors hover:border-[#FFB703]/60 hover:text-[#FFB703] cursor-pointer"
                  >
                    <ImagePlus className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* Add Your Own Shayari Modal */}
      {showComposer && (
        <div
          className="fixed inset-0 z-50 flex items-end justify-center bg-black/75 p-4 backdrop-blur-sm sm:items-center"
          role="dialog"
          aria-modal="true"
          aria-label="Add your own shayari"
          onClick={() => setShowComposer(false)}
        >
          <form
            onSubmit={handleCreateCustom}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg rounded-3xl border border-slate-800 bg-[#0F141D] p-6 shadow-2xl animate-panel-in space-y-4"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2 className="font-display text-xl font-bold text-white">
                  {t.status.addYourOwn.replace(/^\+\s*/, '')}
                </h2>
                <p className="mt-1 text-xs text-slate-400">
                  Saved privately in your browser for copying, WhatsApp share, and DP maker.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowComposer(false)}
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl text-slate-400 hover:bg-slate-800 hover:text-white cursor-pointer"
                aria-label="Close"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div>
              <label htmlFor="custom-category" className="mb-1.5 block text-xs font-medium text-slate-300">
                Category
              </label>
              <select
                id="custom-category"
                value={newCat}
                onChange={(e) => setNewCat(e.target.value as BaseStatusCategory)}
                className="h-11 w-full rounded-xl border border-slate-700 bg-[#07090E] px-3 text-sm text-white focus:border-[#00E5FF] focus:outline-none"
              >
                {COMPOSER_CATEGORIES.map((c) => (
                  <option key={c} value={c}>
                    {t.status.categories[c]}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="custom-urdu" className="mb-1.5 block text-xs font-medium text-slate-300">
                Urdu Poetry (optional if Roman provided)
              </label>
              <textarea
                id="custom-urdu"
                dir="rtl"
                rows={2}
                value={newUrdu}
                onChange={(e) => setNewUrdu(e.target.value)}
                placeholder="اپنی اردو شاعری یہاں لکھیں..."
                className="w-full resize-none rounded-xl border border-slate-700 bg-[#07090E] p-3 font-urdu text-lg text-white placeholder:text-slate-500 focus:border-[#00E5FF] focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="custom-roman" className="mb-1.5 block text-xs font-medium text-slate-300">
                Roman English Poetry (optional if Urdu provided)
              </label>
              <textarea
                id="custom-roman"
                rows={2}
                value={newRoman}
                onChange={(e) => setNewRoman(e.target.value)}
                placeholder="Apni Roman English shayari yahan likhein..."
                className="w-full resize-none rounded-xl border border-slate-700 bg-[#07090E] p-3 text-sm text-white placeholder:text-slate-500 focus:border-[#00E5FF] focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="custom-poet" className="mb-1.5 block text-xs font-medium text-slate-300">
                Your Name / Poet (optional)
              </label>
              <input
                id="custom-poet"
                type="text"
                maxLength={40}
                value={newPoet}
                onChange={(e) => setNewPoet(e.target.value)}
                placeholder="e.g. Hamza Jatt"
                className="h-11 w-full rounded-xl border border-slate-700 bg-[#07090E] px-3 text-sm text-white placeholder:text-slate-500 focus:border-[#00E5FF] focus:outline-none"
              />
            </div>

            {composerError && (
              <p className="text-xs font-medium text-rose-400">{composerError}</p>
            )}

            <div className="flex items-center gap-2.5 pt-1">
              <button
                type="button"
                onClick={() => setShowComposer(false)}
                className="h-11 flex-1 rounded-xl border border-slate-700 bg-[#151C28] text-sm font-semibold text-slate-200 hover:bg-slate-800 cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="h-11 flex-1 rounded-xl bg-[#00E5FF] text-sm font-bold text-[#07090E] hover:bg-[#38EAFF] cursor-pointer"
              >
                Save Shayari
              </button>
            </div>
          </form>
        </div>
      )}
    </section>
  );
};
