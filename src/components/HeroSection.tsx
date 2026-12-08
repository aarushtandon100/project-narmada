import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowDownRight, Info, ShieldAlert, Waves } from 'lucide-react';
import { GhatInfo, JabalpurDrain, Language, SimulationScenario } from '../types/narmada';
import { t, UI_COPY } from '../data/translations';

interface HeroSectionProps {
  lang: Language;
  ghats: GhatInfo[];
  drains: JabalpurDrain[];
  scenario: SimulationScenario;
  reportsCount: number;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  lang,
  ghats,
  drains,
  scenario,
  reportsCount,
}) => {
  const [heroImgError, setHeroImgError] = useState(false);

  const avgWqi = (
    ghats.reduce((acc, ghat) => acc + ghat.scenarios[scenario].wqi, 0) / ghats.length
  ).toFixed(1);

  const connectedDrainsCount = drains.filter((drain) => {
    if (scenario === 'diversion') {
      return drain.status === 'connected' || drain.divertedInSimulation;
    }
    return drain.status === 'connected';
  }).length;

  const stpUplinkPct = Math.round((connectedDrainsCount / drains.length) * 100);

  return (
    <section id="top" className="space-y-6">
      {/* Synthetic Prototype Notice Banner */}
      <motion.div
        initial={{ opacity: 0, y: -6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
        role="note"
        className="flex items-start gap-3 px-4 py-3 rounded-lg bg-amber-500/10 border border-amber-400/30 text-amber-200 text-xs sm:text-sm"
      >
        <Info className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" aria-hidden="true" />
        <p className="font-medium leading-snug">{t(UI_COPY.disclaimerBanner, lang)}</p>
      </motion.div>

      {/* Systematic Dark Hero Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-7 relative overflow-hidden bg-white/[0.03] border border-white/10 rounded-lg p-6 sm:p-8 flex flex-col justify-between gap-6"
        >
          <div className="relative space-y-3 z-10">
            <p className="font-mono-tabular text-[11px] uppercase tracking-[0.14em] text-[#50E3C2]">
              {t(UI_COPY.hero.kicker, lang)}
            </p>
            <h1 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold tracking-tight text-[#F2F2F2] leading-[1.08] max-w-xl">
              {t(UI_COPY.hero.title, lang)}
            </h1>
            <p className="text-sm sm:text-base text-[#F2F2F2]/70 leading-relaxed max-w-xl">
              {t(UI_COPY.hero.subtitle, lang)}
            </p>
          </div>

          <div className="relative flex flex-wrap items-center gap-3 pt-2 z-10">
            <a
              href="#river-health"
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-bold text-[#111113] bg-[#50E3C2] rounded-md hover:bg-[#6eead0] transition-colors whitespace-nowrap shrink-0"
            >
              <Waves className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{t(UI_COPY.hero.primaryBtn, lang)}</span>
            </a>
            <a
              href="#report"
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-[#F2F2F2] bg-white/[0.05] border border-white/15 rounded-md hover:border-[#50E3C2] transition-colors whitespace-nowrap shrink-0"
            >
              <ShieldAlert className="w-4 h-4 text-[#50E3C2] shrink-0" aria-hidden="true" />
              <span>{t(UI_COPY.hero.secondaryBtn, lang)}</span>
              <ArrowDownRight className="w-4 h-4 shrink-0" aria-hidden="true" />
            </a>
          </div>

          {/* Flowing River Accent Waves */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-0 inset-x-0 h-10 overflow-hidden opacity-20"
          >
            <svg
              viewBox="0 0 1200 60"
              preserveAspectRatio="none"
              className="w-[115%] h-full animate-river-wave"
            >
              <path
                d="M0,32 C180,55 340,10 540,34 C720,56 920,12 1200,32 L1200,60 L0,60 Z"
                fill="#50E3C2"
              />
            </svg>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.985 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.45, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-5 relative rounded-lg overflow-hidden border border-white/10 min-h-[240px] lg:min-h-full bg-[#18181B] group"
        >
          {!heroImgError ? (
            <img
              src="/src/assets/images/hero_narmada_gwarighat_1796708100183.jpg"
              alt="Morning sunrise along stone ghats of the Narmada River in Jabalpur"
              referrerPolicy="no-referrer"
              onError={() => setHeroImgError(true)}
              className="w-full h-full object-cover lg:absolute lg:inset-0 transition-transform duration-700 ease-out group-hover:scale-[1.03]"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center p-8 bg-[#18181B] text-[#50E3C2]">
              <Waves className="w-10 h-10" aria-hidden="true" />
            </div>
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-[#111113]/90 via-[#111113]/30 to-transparent pointer-events-none" />
          <div className="absolute bottom-0 inset-x-0 p-4">
            <p className="font-mono-tabular text-xs text-[#F2F2F2]/90">
              {t(UI_COPY.hero.photoCaption, lang)}
            </p>
          </div>
        </motion.div>
      </div>

      {/* 4-Column Systematic Dashboard KPI Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5">
        {[
          {
            label: t(UI_COPY.hero.kpi1Label, lang),
            value: avgWqi,
            suffix: '/ 100',
            accent: true,
          },
          {
            label: t(UI_COPY.hero.kpi2Label, lang),
            value: '05',
            suffix: '/ 05',
            accent: false,
          },
          {
            label: t(UI_COPY.hero.kpi3Label, lang),
            value: `${stpUplinkPct}%`,
            suffix: `(${connectedDrainsCount}/${drains.length})`,
            accent: false,
          },
          {
            label: t(UI_COPY.hero.kpi4Label, lang),
            value: String(reportsCount).padStart(2, '0'),
            suffix: '',
            accent: false,
          },
        ].map((kpi, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.08 + idx * 0.05, ease: [0.16, 1, 0.3, 1] }}
            className="bg-white/[0.03] border border-white/10 rounded-lg p-4 sm:p-5 hover:border-[#50E3C2]/45 transition-colors"
          >
            <p className="font-mono-tabular text-[11px] uppercase tracking-[0.12em] text-[#F2F2F2]/60">
              {kpi.label}
            </p>
            <p
              className={`mt-2 font-mono-tabular text-2xl sm:text-3xl font-bold ${
                kpi.accent ? 'text-[#50E3C2]' : 'text-[#F2F2F2]'
              }`}
            >
              {kpi.value}{' '}
              {kpi.suffix && (
                <span className="text-xs font-normal text-[#F2F2F2]/55">{kpi.suffix}</span>
              )}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
};
