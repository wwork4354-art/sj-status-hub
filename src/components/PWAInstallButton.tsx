import React, { useState } from 'react';
import { Download, Share, X } from 'lucide-react';
import { usePWAInstall } from '../hooks/usePWAInstall';

interface PWAInstallButtonProps {
  label: string;
  compact?: boolean;
}

export const PWAInstallButton: React.FC<PWAInstallButtonProps> = ({ label, compact = false }) => {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showIOSGuide, setShowIOSGuide] = useState(false);

  if (isInstalled) {
    return null;
  }

  if (isInstallable) {
    return (
      <button
        type="button"
        onClick={install}
        className={`inline-flex items-center justify-center gap-2 rounded-xl bg-[#00E5FF] font-semibold text-[#07090E] shadow-[0_0_20px_rgba(0,229,255,0.28)] transition-all duration-150 hover:bg-[#38EAFF] active:scale-[0.97] whitespace-nowrap shrink-0 cursor-pointer ${
          compact ? 'h-9 px-3 text-xs' : 'h-10 px-4 text-sm'
        }`}
      >
        <Download className="h-4 w-4" aria-hidden="true" />
        <span>{label}</span>
      </button>
    );
  }

  if (isIOS) {
    return (
      <>
        <button
          type="button"
          onClick={() => setShowIOSGuide(true)}
          className={`inline-flex items-center justify-center gap-1.5 rounded-xl border border-[#00E5FF]/40 bg-[#00E5FF]/10 font-medium text-[#00E5FF] transition-colors duration-150 hover:bg-[#00E5FF]/20 whitespace-nowrap shrink-0 cursor-pointer ${
            compact ? 'h-9 px-3 text-xs' : 'h-10 px-4 text-sm'
          }`}
        >
          <Download className="h-3.5 w-3.5" aria-hidden="true" />
          <span>{label}</span>
        </button>

        {showIOSGuide && (
          <div
            className="fixed inset-0 z-50 flex items-end justify-center bg-black/70 p-4 backdrop-blur-sm sm:items-center"
            role="dialog"
            aria-modal="true"
            aria-label="Install app on iPhone or iPad"
            onClick={() => setShowIOSGuide(false)}
          >
            <div
              className="w-full max-w-sm rounded-3xl border border-slate-800 bg-[#0F141D] p-6 shadow-2xl animate-panel-in"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-start justify-between gap-4">
                <h3 className="font-display text-lg font-bold text-white">
                  Add to Home Screen
                </h3>
                <button
                  type="button"
                  onClick={() => setShowIOSGuide(false)}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-xl text-slate-400 hover:bg-slate-800 hover:text-white cursor-pointer"
                  aria-label="Close"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              <ol className="mt-4 space-y-3 text-sm leading-relaxed text-slate-300">
                <li className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-[#00E5FF]/15 text-xs font-bold text-[#00E5FF]">
                    1
                  </span>
                  <span>
                    Tap the <strong className="inline-flex items-center gap-1 text-white"><Share className="h-3.5 w-3.5" /> Share</strong> icon in Safari&apos;s toolbar.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-[#00E5FF]/15 text-xs font-bold text-[#00E5FF]">
                    2
                  </span>
                  <span>
                    Scroll down and select <strong className="text-white">Add to Home Screen</strong>.
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-[#00E5FF]/15 text-xs font-bold text-[#00E5FF]">
                    3
                  </span>
                  <span>
                    Tap <strong className="text-white">Add</strong> to launch SJ Status Hub like a native app.
                  </span>
                </li>
              </ol>
              <button
                type="button"
                onClick={() => setShowIOSGuide(false)}
                className="mt-6 flex h-11 w-full items-center justify-center rounded-xl bg-[#00E5FF] text-sm font-semibold text-[#07090E] transition-colors hover:bg-[#38EAFF] cursor-pointer"
              >
                Got it
              </button>
            </div>
          </div>
        )}
      </>
    );
  }

  return null;
};
