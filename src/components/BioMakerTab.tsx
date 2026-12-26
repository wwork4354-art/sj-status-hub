import React, { useMemo, useState } from 'react';
import { Bookmark, Check, Copy, Trash2 } from 'lucide-react';
import { BioCategory, BioTemplate, UiLanguage } from '../types/app';
import { TRANSLATIONS } from '../data/i18n';
import { BIO_TEMPLATES } from '../data/bios';
import { BIO_FONT_OPTIONS } from '../utils/unicodeFonts';
import { copyText } from '../utils/clipboard';

interface BioMakerTabProps {
  uiLang: UiLanguage;
  savedBios: BioTemplate[];
  onSaveCustomBio: (bio: BioTemplate) => void;
  onDeleteCustomBio: (id: string) => void;
}

const BIO_CATEGORIES: BioCategory[] = [
  'all',
  'attitude',
  'royal',
  'islamic',
  'gaming',
  'minimal',
  'aesthetic',
  'saved',
];

export const BioMakerTab: React.FC<BioMakerTabProps> = ({
  uiLang,
  savedBios,
  onSaveCustomBio,
  onDeleteCustomBio,
}) => {
  const t = TRANSLATIONS[uiLang];
  const isRtl = uiLang === 'ur';

  const [category, setCategory] = useState<BioCategory>('all');
  const [editorText, setEditorText] = useState(BIO_TEMPLATES[0].text);
  const [previewHandle, setPreviewHandle] = useState('@jatt.official');
  const [selectedFontId, setSelectedFontId] = useState('normal');
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [justSavedBio, setJustSavedBio] = useState(false);

  const fontTransform = useMemo(() => {
    return BIO_FONT_OPTIONS.find((f) => f.id === selectedFontId)?.transform ?? ((s: string) => s);
  }, [selectedFontId]);

  const transformedBio = useMemo(() => fontTransform(editorText), [editorText, fontTransform]);

  const charLength = Array.from(transformedBio).length;
  const overTikTok = charLength > 80;
  const overInsta = charLength > 150;

  const filteredTemplates = useMemo(() => {
    if (category === 'saved') return savedBios;
    if (category === 'all') return BIO_TEMPLATES;
    return BIO_TEMPLATES.filter((b) => b.category === category);
  }, [category, savedBios]);

  const handleCopy = async (key: string, text: string) => {
    const ok = await copyText(text);
    if (ok) {
      setCopiedKey(key);
      window.setTimeout(() => {
        setCopiedKey((prev) => (prev === key ? null : prev));
      }, 1500);
    }
  };

  const handleSaveCurrent = () => {
    const trimmed = transformedBio.trim();
    if (!trimmed) return;
    onSaveCustomBio({
      id: `custom-${Date.now()}`,
      title: previewHandle || t.bio.customSaved,
      category: 'minimal',
      platform: 'Both',
      text: trimmed,
    });
    setJustSavedBio(true);
    window.setTimeout(() => setJustSavedBio(false), 1600);
  };

  return (
    <section className="animate-panel-in space-y-6">
      {/* Live Bio Editor & Profile Preview Split */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-stretch">
        {/* Left: Live Editor */}
        <div className="flex flex-col rounded-3xl border border-slate-800/90 bg-[#0F141D] p-5 sm:p-6 lg:col-span-7">
          <div className={isRtl ? 'text-right' : 'text-left'}>
            <h1
              className={`text-balance text-2xl font-bold tracking-tight text-white sm:text-3xl ${
                isRtl ? 'font-urdu leading-[1.9]' : 'font-display'
              }`}
            >
              {t.bio.heading}
            </h1>
            <p className={`mt-1.5 text-sm text-slate-400 ${isRtl ? 'font-urdu leading-[2.1]' : ''}`}>
              {t.bio.description}
            </p>
          </div>

          <div className="mt-5 flex flex-1 flex-col">
            <div className="mb-2 flex items-center justify-between text-xs text-slate-400">
              <span>{t.bio.editorTitle}</span>
              <span className="tabular-nums">
                {charLength} {t.bio.charCount}
              </span>
            </div>
            <textarea
              value={editorText}
              onChange={(e) => setEditorText(e.target.value)}
              rows={5}
              placeholder="Write or edit your TikTok / Instagram bio..."
              className="w-full flex-1 resize-none rounded-2xl border border-slate-700/80 bg-[#07090E] p-4 text-[15px] leading-relaxed text-white placeholder:text-slate-500 transition-colors focus:border-[#00E5FF] focus:outline-none focus:ring-2 focus:ring-[#00E5FF]/20"
            />

            {/* Font Selector Strip */}
            <div className="mt-4">
              <p className="mb-2 text-xs text-slate-400">{t.bio.fontTransform}</p>
              <div className="flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar">
                {BIO_FONT_OPTIONS.map((font) => (
                  <button
                    key={font.id}
                    type="button"
                    onClick={() => setSelectedFontId(font.id)}
                    className={`h-9 shrink-0 rounded-xl px-3.5 text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                      selectedFontId === font.id
                        ? 'bg-[#00E5FF] text-[#07090E]'
                        : 'border border-slate-800 bg-[#07090E] text-slate-300 hover:border-slate-700 hover:text-white'
                    }`}
                  >
                    {font.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Editor Primary Actions */}
            <div className="mt-5 flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={() => handleCopy('editor', transformedBio)}
                className={`inline-flex h-12 flex-1 min-w-[160px] items-center justify-center gap-2 rounded-xl text-sm font-semibold transition-all duration-150 active:scale-[0.98] whitespace-nowrap cursor-pointer ${
                  copiedKey === 'editor'
                    ? 'bg-[#10F5A0] text-[#07090E]'
                    : 'bg-[#00E5FF] text-[#07090E] hover:bg-[#38EAFF]'
                }`}
              >
                {copiedKey === 'editor' ? (
                  <>
                    <Check className="h-4 w-4" />
                    <span>{t.actions.copied}</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4" />
                    <span>{t.actions.copy}</span>
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={handleSaveCurrent}
                className="inline-flex h-12 items-center justify-center gap-2 rounded-xl border border-slate-700 bg-[#151C28] px-4 text-sm font-semibold text-white transition-colors hover:border-[#FFB703]/60 hover:text-[#FFB703] whitespace-nowrap cursor-pointer"
              >
                {justSavedBio ? (
                  <>
                    <Check className="h-4 w-4 text-[#10F5A0]" />
                    <span>{t.actions.saved}</span>
                  </>
                ) : (
                  <>
                    <Bookmark className="h-4 w-4" />
                    <span>{t.actions.saveCustomBio}</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Right: Clean Dark Profile Preview */}
        <div className="flex flex-col justify-between rounded-3xl border border-slate-800/90 bg-[#0F141D] p-5 sm:p-6 lg:col-span-5">
          <div>
            <div className="flex items-center justify-between gap-2 text-xs text-slate-400">
              <span>{t.bio.previewTitle}</span>
              <span>TikTok / Instagram</span>
            </div>

            <div className="mt-4 rounded-2xl border border-slate-800 bg-[#07090E] p-5">
              <div className="flex items-center gap-4">
                <div className="h-16 w-16 shrink-0 overflow-hidden rounded-full border-2 border-[#00E5FF] shadow-[0_0_16px_rgba(0,229,255,0.3)] bg-[#0F141D]">
                  <img
                    src="/src/assets/images/sample_dp_portrait_1798295943871.jpg"
                    alt="Profile avatar preview"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <input
                    type="text"
                    value={previewHandle}
                    onChange={(e) => setPreviewHandle(e.target.value)}
                    aria-label="Profile handle"
                    className="w-full truncate bg-transparent font-display text-base font-bold text-white focus:outline-none"
                  />
                  <div className="mt-1 flex items-center gap-3 text-xs tabular-nums text-slate-400">
                    <span><strong className="text-white">48.2K</strong> Followers</span>
                    <span aria-hidden="true">·</span>
                    <span><strong className="text-white">1.4M</strong> Likes</span>
                  </div>
                </div>
              </div>

              <p className="mt-4 whitespace-pre-line break-words text-[14px] leading-relaxed text-slate-200">
                {transformedBio || 'Your stylish bio preview appears here...'}
              </p>
            </div>
          </div>

          {/* Character Limit Indicators */}
          <div className="mt-5 space-y-2.5 border-t border-slate-800/80 pt-4 text-xs">
            <div className="flex items-center justify-between">
              <span className="text-slate-400">{t.bio.tiktokLimit} limit</span>
              <span className={`tabular-nums font-semibold ${overTikTok ? 'text-amber-400' : 'text-[#10F5A0]'}`}>
                {charLength} / 80 {overTikTok ? '(over)' : '✓'}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-slate-400">{t.bio.instaLimit} limit</span>
              <span className={`tabular-nums font-semibold ${overInsta ? 'text-rose-400' : 'text-[#10F5A0]'}`}>
                {charLength} / 150 {overInsta ? '(over)' : '✓'}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Template Categories */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
        {BIO_CATEGORIES.map((cat) => {
          const isActive = category === cat;
          const count =
            cat === 'all'
              ? BIO_TEMPLATES.length
              : cat === 'saved'
                ? savedBios.length
                : BIO_TEMPLATES.filter((b) => b.category === cat).length;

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
              <span>{t.bio.categories[cat]}</span>
              <span className={`tabular-nums text-[11px] ${isActive ? 'text-[#07090E]/75' : 'text-slate-500'}`}>
                {count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Template Grid */}
      {filteredTemplates.length === 0 ? (
        <div className="rounded-3xl border border-dashed border-slate-800 bg-[#0F141D]/50 px-6 py-12 text-center text-sm text-slate-400">
          No saved bios yet. Customize a bio above and tap Save Bio.
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
          {filteredTemplates.map((bio) => {
            const isCopied = copiedKey === bio.id;
            const isCustom = category === 'saved';

            return (
              <div
                key={bio.id}
                className="flex flex-col justify-between rounded-2xl border border-slate-800/90 bg-[#0F141D] p-5 transition-colors hover:border-[#00E5FF]/35"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs text-slate-400">
                    <span className="truncate font-medium text-slate-300">{bio.title}</span>
                    <span className="shrink-0">{bio.platform}</span>
                  </div>
                  <p className="mt-3 whitespace-pre-line break-words text-sm leading-relaxed text-white">
                    {bio.text}
                  </p>
                </div>

                <div className="mt-4 flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => handleCopy(bio.id, bio.text)}
                    className={`inline-flex h-10 flex-1 items-center justify-center gap-1.5 rounded-xl text-xs font-semibold transition-all whitespace-nowrap cursor-pointer ${
                      isCopied
                        ? 'bg-[#10F5A0] text-[#07090E]'
                        : 'bg-[#151C28] text-white hover:bg-[#00E5FF] hover:text-[#07090E]'
                    }`}
                  >
                    {isCopied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                    <span>{isCopied ? t.actions.copied : t.actions.copy}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setEditorText(bio.text);
                      setSelectedFontId('normal');
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="inline-flex h-10 items-center justify-center rounded-xl border border-slate-800 bg-[#07090E] px-3.5 text-xs font-medium text-slate-200 transition-colors hover:border-[#00E5FF]/50 hover:text-[#00E5FF] whitespace-nowrap cursor-pointer"
                  >
                    {t.actions.editBio}
                  </button>
                  {isCustom && (
                    <button
                      type="button"
                      onClick={() => onDeleteCustomBio(bio.id)}
                      aria-label="Delete saved bio"
                      className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-slate-800 bg-[#07090E] text-slate-400 transition-colors hover:border-rose-500/50 hover:text-rose-400 cursor-pointer"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
};
