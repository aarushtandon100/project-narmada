import React from 'react';
import { Award, Menu, Music2, Presentation, Volume2 } from 'lucide-react';
import { FontScale, Language, SimulationScenario, ViewMode } from '../types/narmada';
import { LANGUAGE_OPTIONS, t, UI_COPY } from '../data/translations';

interface TopBarProps {
  lang: Language;
  setLang: (lang: Language) => void;
  fontScale: FontScale;
  setFontScale: (scale: FontScale) => void;
  viewMode: ViewMode;
  setViewMode: (mode: ViewMode) => void;
  scenario: SimulationScenario;
  sevaPoints: number;
  melodyPlaying: boolean;
  onToggleMelody: () => void;
  onOpenMobileNav: () => void;
  onOpenWalkthrough: () => void;
}

export const TopBar: React.FC<TopBarProps> = ({
  lang,
  setLang,
  fontScale,
  setFontScale,
  viewMode,
  setViewMode,
  scenario,
  sevaPoints,
  melodyPlaying,
  onToggleMelody,
  onOpenMobileNav,
  onOpenWalkthrough,
}) => {
  const scenarioLabel =
    scenario === 'diversion'
      ? t(UI_COPY.dashboard.scenarioDiversion, lang)
      : scenario === 'monsoon'
      ? t(UI_COPY.dashboard.scenarioMonsoon, lang)
      : t(UI_COPY.dashboard.scenarioBaseline, lang);

  return (
    <header className="sticky top-0 z-30 bg-[#111113]/95 backdrop-blur border-b border-white/10">
      <div className="px-4 sm:px-6 lg:px-8 py-3 flex flex-wrap items-center justify-between gap-3">
        {/* Left: Mobile Drawer Trigger + Scenario Readout */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onOpenMobileNav}
            aria-label="Open navigation menu"
            className="xl:hidden inline-flex items-center justify-center w-10 h-10 rounded-md border border-white/15 text-[#F2F2F2] hover:border-[#50E3C2] cursor-pointer"
          >
            <Menu className="w-5 h-5" />
          </button>

          <a
            href="#top"
            className="xl:hidden font-display text-base font-extrabold text-[#50E3C2] whitespace-nowrap"
          >
            {t(UI_COPY.brandName, lang)}
          </a>

          <span className="hidden lg:inline-block font-mono-tabular text-[11px] uppercase tracking-[0.12em] text-[#F2F2F2]/65">
            {scenarioLabel}
          </span>
        </div>

        {/* Right: 4-Language Switcher (EN / हिंदी / मराठी / ગુજરાતી) + Accessibility */}
        <div className="flex flex-wrap items-center gap-2 sm:gap-2.5">
          {/* 4-Language Selector */}
          <div
            className="inline-flex p-0.5 rounded-md bg-white/[0.04] border border-white/15"
            role="group"
            aria-label="Narmada riparian language switcher"
          >
            {LANGUAGE_OPTIONS.map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setLang(opt.id)}
                aria-pressed={lang === opt.id}
                title={opt.stateLabel}
                className={`px-2 sm:px-2.5 py-1 text-xs font-semibold rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  lang === opt.id
                    ? 'bg-[#50E3C2] text-[#111113]'
                    : 'text-[#F2F2F2]/80 hover:text-white'
                }`}
              >
                {opt.shortLabel}
              </button>
            ))}
          </div>

          {/* Font Size A / A+ / A++ */}
          <div
            className="inline-flex p-0.5 rounded-md bg-white/[0.04] border border-white/15"
            role="group"
            aria-label="Font size switcher"
          >
            {(
              [
                { id: 'normal', label: 'A' },
                { id: 'large', label: 'A+' },
                { id: 'xlarge', label: 'A++' },
              ] as const
            ).map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setFontScale(item.id)}
                aria-pressed={fontScale === item.id}
                className={`px-2 py-1 text-xs font-bold rounded transition-colors cursor-pointer ${
                  fontScale === item.id
                    ? 'bg-[#50E3C2] text-[#111113]'
                    : 'text-[#F2F2F2]/80 hover:text-white'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          {/* Quick View Mode Toggle on mobile */}
          <div
            className="xl:hidden inline-flex p-0.5 rounded-md bg-white/[0.04] border border-white/15"
            role="group"
            aria-label="Display mode toggle"
          >
            <button
              type="button"
              onClick={() => setViewMode('simple')}
              className={`px-2.5 py-1 text-xs font-semibold rounded transition-colors cursor-pointer ${
                viewMode === 'simple'
                  ? 'bg-[#50E3C2] text-[#111113]'
                  : 'text-[#F2F2F2]/80 hover:text-white'
              }`}
            >
              {t(UI_COPY.a11yBar.simpleShort, lang)}
            </button>
            <button
              type="button"
              onClick={() => setViewMode('analyst')}
              className={`px-2.5 py-1 text-xs font-semibold rounded transition-colors cursor-pointer ${
                viewMode === 'analyst'
                  ? 'bg-[#50E3C2] text-[#111113]'
                  : 'text-[#F2F2F2]/80 hover:text-white'
              }`}
            >
              {t(UI_COPY.a11yBar.analystShort, lang)}
            </button>
          </div>

          {/* River Melody Toggle */}
          <button
            type="button"
            onClick={onToggleMelody}
            aria-pressed={melodyPlaying}
            className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-semibold rounded-md border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              melodyPlaying
                ? 'bg-[#50E3C2] text-[#111113] border-[#50E3C2]'
                : 'bg-white/[0.04] text-[#F2F2F2] border-white/15 hover:border-[#50E3C2]/60'
            }`}
          >
            {melodyPlaying ? (
              <>
                <Volume2 className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span className="hidden sm:inline">{t(UI_COPY.a11yBar.melodyPlaying, lang)}</span>
                <span className="inline-flex items-end gap-0.5 h-3" aria-hidden="true">
                  <span className="w-0.5 h-full bg-[#111113] rounded-full animate-sound-bar-1" />
                  <span className="w-0.5 h-full bg-[#111113] rounded-full animate-sound-bar-2" />
                  <span className="w-0.5 h-full bg-[#111113] rounded-full animate-sound-bar-3" />
                </span>
              </>
            ) : (
              <>
                <Music2 className="w-3.5 h-3.5 text-[#50E3C2] shrink-0" aria-hidden="true" />
                <span className="hidden sm:inline">{t(UI_COPY.a11yBar.melodyPlay, lang)}</span>
              </>
            )}
          </button>

          <span className="xl:hidden inline-flex items-center gap-1 text-xs font-mono-tabular font-bold text-[#50E3C2]">
            <Award className="w-3.5 h-3.5" aria-hidden="true" />
            {sevaPoints}
          </span>

          <button
            type="button"
            onClick={onOpenWalkthrough}
            className="hidden sm:inline-flex xl:hidden items-center gap-1.5 px-2.5 py-1.5 text-xs font-semibold rounded-md border border-[#50E3C2]/40 text-[#50E3C2] hover:bg-[#50E3C2]/10 cursor-pointer"
          >
            <Presentation className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{t(UI_COPY.a11yBar.demoShort, lang)}</span>
          </button>
        </div>
      </div>
    </header>
  );
};
