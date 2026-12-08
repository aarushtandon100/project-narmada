import React from 'react';
import {
  Activity,
  Award,
  Compass,
  GitBranch,
  HelpCircle,
  MessageSquare,
  Presentation,
  ShieldAlert,
  X,
} from 'lucide-react';
import { Language, ViewMode } from '../types/narmada';
import { t, UI_COPY } from '../data/translations';

interface SidebarNavProps {
  lang: Language;
  viewMode: ViewMode;
  setViewMode: (mode: ViewMode) => void;
  sevaPoints: number;
  mobileOpen: boolean;
  onCloseMobile: () => void;
  onOpenWalkthrough: () => void;
}

export const SidebarNav: React.FC<SidebarNavProps> = ({
  lang,
  viewMode,
  setViewMode,
  sevaPoints,
  mobileOpen,
  onCloseMobile,
  onOpenWalkthrough,
}) => {
  const routeMapLabel = {
    en: 'Narmada Route Map',
    hi: 'नर्मदा मार्ग मानचित्र',
    mr: 'नर्मदा मार्ग नकाशा',
    gu: 'નર્મદા માર્ગ નકશો',
  };

  const navItems = [
    {
      href: '#river-health',
      label: t(UI_COPY.nav.riverHealth, lang),
      Icon: Activity,
      active: true,
    },
    {
      href: '#route-map',
      label: t(routeMapLabel, lang),
      Icon: Compass,
      active: false,
    },
    {
      href: '#ngt-drains',
      label: t(UI_COPY.nav.drainTracker, lang),
      Icon: GitBranch,
      active: false,
    },
    {
      href: '#report',
      label: t(UI_COPY.nav.report, lang),
      Icon: ShieldAlert,
      active: false,
    },
    {
      href: '#saathi',
      label: t(UI_COPY.nav.saathi, lang),
      Icon: MessageSquare,
      active: false,
    },
    {
      href: '#quiz',
      label: t(UI_COPY.nav.quiz, lang),
      Icon: HelpCircle,
      active: false,
    },
  ];

  const sidebarContent = (
    <div className="h-full flex flex-col justify-between p-6 bg-[#111113] text-[#F2F2F2]">
      <div className="space-y-8">
        <div className="flex items-center justify-between gap-2">
          <a
            href="#top"
            onClick={onCloseMobile}
            className="font-display text-lg font-extrabold tracking-tight text-[#50E3C2] whitespace-nowrap"
          >
            {t(UI_COPY.brandName, lang)}
          </a>
          <button
            type="button"
            onClick={onCloseMobile}
            aria-label="Close menu"
            className="xl:hidden p-1.5 rounded border border-white/15 text-[#F2F2F2]/80 hover:text-white cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <nav aria-label="Primary Sidebar" className="space-y-1.5">
          <p className="font-mono-tabular text-[11px] uppercase tracking-[0.14em] text-[#F2F2F2]/50 px-2.5 pb-1.5">
            {t(UI_COPY.nav.navigationLabel, lang)}
          </p>
          {navItems.map((item) => {
            const Icon = item.Icon;
            return (
              <a
                key={item.href}
                href={item.href}
                onClick={onCloseMobile}
                className={`flex items-center gap-2.5 px-3 py-2 rounded-md text-sm font-medium transition-colors whitespace-nowrap ${
                  item.active
                    ? 'text-[#50E3C2] bg-[#50E3C2]/10'
                    : 'text-[#F2F2F2]/70 hover:text-[#F2F2F2] hover:bg-white/[0.06]'
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span className="truncate">{item.label}</span>
              </a>
            );
          })}
        </nav>

        <div className="space-y-2 pt-4 border-t border-white/10">
          <p className="font-mono-tabular text-[11px] uppercase tracking-[0.14em] text-[#F2F2F2]/50 px-1">
            {t(UI_COPY.a11yBar.modeLabel, lang)}
          </p>
          <div className="flex flex-col gap-1.5">
            <button
              type="button"
              onClick={() => {
                setViewMode('simple');
                onCloseMobile();
              }}
              aria-pressed={viewMode === 'simple'}
              className={`w-full text-left px-3 py-2 rounded-md text-xs font-semibold transition-colors cursor-pointer ${
                viewMode === 'simple'
                  ? 'bg-[#50E3C2] text-[#111113]'
                  : 'bg-white/[0.04] text-[#F2F2F2]/80 border border-white/10 hover:border-[#50E3C2]/50'
              }`}
            >
              {t(UI_COPY.a11yBar.simpleMode, lang)}
            </button>
            <button
              type="button"
              onClick={() => {
                setViewMode('analyst');
                onCloseMobile();
              }}
              aria-pressed={viewMode === 'analyst'}
              className={`w-full text-left px-3 py-2 rounded-md text-xs font-semibold transition-colors cursor-pointer ${
                viewMode === 'analyst'
                  ? 'bg-[#50E3C2] text-[#111113]'
                  : 'bg-white/[0.04] text-[#F2F2F2]/80 border border-white/10 hover:border-[#50E3C2]/50'
              }`}
            >
              {t(UI_COPY.a11yBar.analystMode, lang)}
            </button>
          </div>
        </div>
      </div>

      <div className="space-y-3 pt-6 border-t border-white/10">
        <div className="rounded-lg bg-white/[0.03] border border-white/10 p-3 space-y-1">
          <p className="font-mono-tabular text-[11px] uppercase tracking-[0.12em] text-[#F2F2F2]/55">
            {t(UI_COPY.nav.citizenRank, lang)}
          </p>
          <div className="flex items-center justify-between text-sm font-semibold">
            <span className="flex items-center gap-1.5 text-[#F2F2F2]">
              <Award className="w-4 h-4 text-[#50E3C2]" aria-hidden="true" />
              <span>{t(UI_COPY.a11yBar.sevaPoints, lang)}</span>
            </span>
            <span className="font-mono-tabular text-[#50E3C2]">{sevaPoints}</span>
          </div>
        </div>

        <button
          type="button"
          onClick={() => {
            onCloseMobile();
            onOpenWalkthrough();
          }}
          className="w-full inline-flex items-center justify-center gap-2 px-3 py-2.5 rounded-md text-xs font-semibold border border-[#50E3C2]/40 text-[#50E3C2] bg-[#50E3C2]/10 hover:bg-[#50E3C2]/20 transition-colors cursor-pointer"
        >
          <Presentation className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>{t(UI_COPY.a11yBar.judgeWalkthrough, lang)}</span>
        </button>
      </div>
    </div>
  );

  return (
    <>
      <aside className="hidden xl:block w-[240px] shrink-0 border-r border-white/10 h-full overflow-y-auto bg-[#111113]">
        {sidebarContent}
      </aside>

      {mobileOpen && (
        <div className="fixed inset-0 z-50 xl:hidden flex">
          <div
            className="fixed inset-0 bg-black/70"
            onClick={onCloseMobile}
            aria-hidden="true"
          />
          <aside className="relative w-72 max-w-[85vw] h-full border-r border-white/15 bg-[#111113] z-10 overflow-y-auto">
            {sidebarContent}
          </aside>
        </div>
      )}
    </>
  );
};
