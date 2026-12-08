import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import Chart from 'chart.js/auto';
import {
  AlertTriangle,
  CheckCircle2,
  CloudRain,
  Droplets,
  Fish,
  GitBranch,
  MapPin,
  ShieldAlert,
  Sparkles,
  Waves,
} from 'lucide-react';
import {
  GhatInfo,
  JabalpurDrain,
  Language,
  SafetyStatus,
  SimulationScenario,
  ViewMode,
} from '../types/narmada';
import { SEVEN_DAY_LABELS, TWELVE_MONTH_LABELS } from '../data/riverData';
import { STATUS_LABELS, t, UI_COPY } from '../data/translations';

interface RiverHealthDashboardProps {
  lang: Language;
  viewMode: ViewMode;
  ghats: GhatInfo[];
  drains: JabalpurDrain[];
  selectedGhatId: GhatInfo['id'];
  setSelectedGhatId: (id: GhatInfo['id']) => void;
  scenario: SimulationScenario;
  setScenario: (scenario: SimulationScenario) => void;
}

const STATUS_STYLE: Record<
  SafetyStatus,
  { badge: string; activeBadge: string; bar: string; Icon: typeof CheckCircle2 }
> = {
  safe: {
    badge: 'bg-emerald-500/15 text-[#50E3C2] border-[#50E3C2]/35',
    activeBadge: 'bg-[#111113]/15 text-[#111113] border-[#111113]/30',
    bar: 'bg-[#50E3C2]',
    Icon: CheckCircle2,
  },
  moderate: {
    badge: 'bg-amber-500/15 text-amber-300 border-amber-400/35',
    activeBadge: 'bg-[#111113]/15 text-[#111113] border-[#111113]/30',
    bar: 'bg-amber-400',
    Icon: AlertTriangle,
  },
  critical: {
    badge: 'bg-red-500/15 text-red-400 border-red-400/35',
    activeBadge: 'bg-[#111113]/15 text-[#111113] border-[#111113]/30',
    bar: 'bg-red-400',
    Icon: ShieldAlert,
  },
};

const GHAT_COLORS: Record<GhatInfo['id'], string> = {
  bhedaghat: '#50E3C2',
  lamhetaghat: '#38BDF8',
  tilwaraghat: '#A78BFA',
  gwarighat: '#FBBF24',
  jamtara: '#F87171',
};

export const RiverHealthDashboard: React.FC<RiverHealthDashboardProps> = ({
  lang,
  viewMode,
  ghats,
  drains,
  selectedGhatId,
  setSelectedGhatId,
  scenario,
  setScenario,
}) => {
  const [chartRange, setChartRange] = useState<'7d' | '12m'>('7d');
  const [marbleImgError, setMarbleImgError] = useState(false);
  const chartCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const chartInstanceRef = useRef<Chart | null>(null);

  const activeGhat = ghats.find((g) => g.id === selectedGhatId) || ghats[1];
  const metrics = activeGhat.scenarios[scenario];
  const statusMeta = STATUS_STYLE[metrics.status];
  const StatusIcon = statusMeta.Icon;

  useEffect(() => {
    if (viewMode !== 'analyst' || !chartCanvasRef.current) {
      if (chartInstanceRef.current) {
        chartInstanceRef.current.destroy();
        chartInstanceRef.current = null;
      }
      return;
    }

    const ctx = chartCanvasRef.current.getContext('2d');
    if (!ctx) return;

    if (chartInstanceRef.current) {
      chartInstanceRef.current.destroy();
    }

    const labels =
      chartRange === '7d' ? SEVEN_DAY_LABELS[lang] : TWELVE_MONTH_LABELS[lang];

    const datasets = ghats.map((ghat) => {
      const isSelected = ghat.id === selectedGhatId;
      const series =
        chartRange === '7d'
          ? ghat.scenarios[scenario].sevenDayWqi
          : ghat.scenarios[scenario].twelveMonthWqi;

      return {
        label: t(ghat.name, lang),
        data: series,
        borderColor: GHAT_COLORS[ghat.id],
        backgroundColor: GHAT_COLORS[ghat.id],
        borderWidth: isSelected ? 3.5 : 1.75,
        pointRadius: isSelected ? 4 : 2.5,
        pointHoverRadius: 6,
        tension: 0.32,
        borderDash: isSelected ? undefined : [4, 3],
      };
    });

    chartInstanceRef.current = new Chart(ctx, {
      type: 'line',
      data: { labels, datasets },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        interaction: {
          mode: 'index',
          intersect: false,
        },
        plugins: {
          legend: {
            position: 'bottom',
            labels: {
              usePointStyle: true,
              boxWidth: 8,
              padding: 16,
              color: '#E5E7EB',
              font: {
                family: 'Plus Jakarta Sans, Noto Sans Devanagari, sans-serif',
                size: 12,
                weight: 600,
              },
            },
          },
          tooltip: {
            backgroundColor: '#18181B',
            borderColor: 'rgba(80, 227, 194, 0.35)',
            borderWidth: 1,
            padding: 10,
            titleColor: '#50E3C2',
            bodyColor: '#F2F2F2',
          },
        },
        scales: {
          y: {
            min: 20,
            max: 100,
            grid: { color: 'rgba(242, 242, 242, 0.08)' },
            title: {
              display: true,
              text: t(UI_COPY.dashboard.chartYAxis, lang),
              color: 'rgba(242, 242, 242, 0.65)',
              font: { size: 12, weight: 600 },
            },
            ticks: { color: 'rgba(242, 242, 242, 0.72)' },
          },
          x: {
            grid: { display: false },
            ticks: { color: 'rgba(242, 242, 242, 0.72)' },
          },
        },
      },
    });

    return () => {
      if (chartInstanceRef.current) {
        chartInstanceRef.current.destroy();
        chartInstanceRef.current = null;
      }
    };
  }, [viewMode, chartRange, lang, scenario, ghats, selectedGhatId]);

  const parameterCards = [
    {
      id: 'do',
      name: t(UI_COPY.dashboard.params.do.name, lang),
      value: metrics.doMgL.toFixed(1),
      unit: UI_COPY.dashboard.params.do.unit,
      target: t(UI_COPY.dashboard.params.do.target, lang),
      explain: t(UI_COPY.dashboard.params.do.simpleExplain, lang),
      percent: Math.min(100, Math.round((metrics.doMgL / 9.5) * 100)),
      status:
        metrics.doMgL >= 6.0
          ? ('safe' as const)
          : metrics.doMgL >= 4.8
          ? ('moderate' as const)
          : ('critical' as const),
      Icon: Fish,
    },
    {
      id: 'ph',
      name: t(UI_COPY.dashboard.params.ph.name, lang),
      value: metrics.ph.toFixed(1),
      unit: UI_COPY.dashboard.params.ph.unit,
      target: t(UI_COPY.dashboard.params.ph.target, lang),
      explain: t(UI_COPY.dashboard.params.ph.simpleExplain, lang),
      percent: Math.min(100, Math.max(15, Math.round(((metrics.ph - 5) / 5) * 100))),
      status:
        metrics.ph >= 6.5 && metrics.ph <= 8.2
          ? ('safe' as const)
          : ('moderate' as const),
      Icon: Droplets,
    },
    {
      id: 'turbidity',
      name: t(UI_COPY.dashboard.params.turbidity.name, lang),
      value: metrics.turbidityNtu.toFixed(1),
      unit: UI_COPY.dashboard.params.turbidity.unit,
      target: t(UI_COPY.dashboard.params.turbidity.target, lang),
      explain: t(UI_COPY.dashboard.params.turbidity.simpleExplain, lang),
      percent: Math.min(100, Math.round((metrics.turbidityNtu / 40) * 100)),
      status:
        metrics.turbidityNtu <= 10
          ? ('safe' as const)
          : metrics.turbidityNtu <= 22
          ? ('moderate' as const)
          : ('critical' as const),
      Icon: Waves,
    },
    {
      id: 'coliform',
      name: t(UI_COPY.dashboard.params.coliform.name, lang),
      value: metrics.fecalColiformMpn.toLocaleString(),
      unit: UI_COPY.dashboard.params.coliform.unit,
      target: t(UI_COPY.dashboard.params.coliform.target, lang),
      explain: t(UI_COPY.dashboard.params.coliform.simpleExplain, lang),
      percent: Math.min(100, Math.round((metrics.fecalColiformMpn / 3000) * 100)),
      status:
        metrics.fecalColiformMpn <= 500
          ? ('safe' as const)
          : metrics.fecalColiformMpn <= 1200
          ? ('moderate' as const)
          : ('critical' as const),
      Icon: ShieldAlert,
    },
  ];

  return (
    <section id="river-health" className="space-y-6">
      {/* Header + Scenario Simulation Controls */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div className="space-y-1.5 max-w-2xl">
          <h2 className="font-display text-xl sm:text-2xl font-extrabold text-[#F2F2F2]">
            {t(UI_COPY.dashboard.sectionTitle, lang)}
          </h2>
          <p className="text-sm text-[#F2F2F2]/65">
            {t(UI_COPY.dashboard.sectionDesc, lang)}
          </p>
        </div>

        <div className="bg-white/[0.03] border border-white/10 rounded-lg p-3 space-y-2">
          <p className="font-mono-tabular text-[11px] uppercase tracking-[0.12em] text-[#F2F2F2]/60">
            {t(UI_COPY.dashboard.scenarioLabel, lang)}
          </p>
          <div className="flex flex-wrap gap-1.5" role="group" aria-label="Simulation Scenario">
            <button
              type="button"
              onClick={() => setScenario('baseline')}
              className={`px-3 py-1.5 text-xs font-semibold rounded transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                scenario === 'baseline'
                  ? 'bg-[#50E3C2] text-[#111113]'
                  : 'bg-white/[0.05] text-[#F2F2F2]/80 hover:bg-white/[0.1]'
              }`}
            >
              {t(UI_COPY.dashboard.scenarioBaseline, lang)}
            </button>
            <button
              type="button"
              onClick={() => setScenario('diversion')}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                scenario === 'diversion'
                  ? 'bg-[#50E3C2] text-[#111113] border-[#50E3C2]'
                  : 'bg-[#50E3C2]/10 text-[#50E3C2] border-[#50E3C2]/30 hover:bg-[#50E3C2]/20'
              }`}
            >
              <GitBranch className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>{t(UI_COPY.dashboard.scenarioDiversion, lang)}</span>
            </button>
            <button
              type="button"
              onClick={() => setScenario('monsoon')}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                scenario === 'monsoon'
                  ? 'bg-amber-400 text-[#111113] border-amber-400'
                  : 'bg-amber-500/10 text-amber-300 border-amber-400/30 hover:bg-amber-500/20'
              }`}
            >
              <CloudRain className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>{t(UI_COPY.dashboard.scenarioMonsoon, lang)}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Live Scenario Callout */}
      {scenario === 'diversion' && (
        <div className="rounded-lg bg-[#50E3C2]/10 border border-[#50E3C2]/35 px-4 py-3 text-sm text-[#50E3C2] font-medium">
          {t(UI_COPY.dashboard.diversionCallout, lang)}
        </div>
      )}
      {scenario === 'monsoon' && (
        <div className="rounded-lg bg-amber-500/10 border border-amber-400/35 px-4 py-3 text-sm text-amber-200 font-medium">
          {t(UI_COPY.dashboard.monsoonCallout, lang)}
        </div>
      )}

      {/* Live Ghat Monitor Panel (Variation 3 ghat-card stack + active #50E3C2 row) */}
      <div className="bg-white/[0.03] border border-white/10 rounded-lg p-5 space-y-3">
        <div className="flex items-center justify-between gap-2 pb-1">
          <h3 className="font-display text-base font-bold text-[#F2F2F2]">
            {t(UI_COPY.dashboard.ghatSelectorHeading, lang)}
          </h3>
          <span className="font-mono-tabular text-[11px] uppercase tracking-[0.12em] text-[#F2F2F2]/55">
            {t(UI_COPY.dashboard.locationsBadge, lang)}
          </span>
        </div>

        <div className="space-y-2">
          {ghats.map((ghat) => {
            const gMetrics = ghat.scenarios[scenario];
            const gStyle = STATUS_STYLE[gMetrics.status];
            const GIcon = gStyle.Icon;
            const isSelected = ghat.id === selectedGhatId;

            return (
              <button
                key={ghat.id}
                type="button"
                onClick={() => setSelectedGhatId(ghat.id)}
                aria-pressed={isSelected}
                className={`w-full text-left px-4 py-3 rounded-md border transition-all duration-150 flex flex-wrap items-center justify-between gap-3 cursor-pointer ${
                  isSelected
                    ? 'bg-[#50E3C2] text-[#111113] border-[#50E3C2] font-semibold'
                    : 'bg-white/[0.02] text-[#F2F2F2] border-white/10 hover:border-[#50E3C2]/60'
                }`}
              >
                <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-3">
                  <span className="text-sm sm:text-base font-bold">{t(ghat.name, lang)}</span>
                  <span
                    className={`text-xs ${
                      isSelected ? 'text-[#111113]/80' : 'text-[#F2F2F2]/60'
                    }`}
                  >
                    {t(ghat.sector, lang)}
                  </span>
                </div>

                <div className="flex items-center gap-3 shrink-0">
                  <span className="font-mono-tabular text-sm font-bold">{gMetrics.wqi}</span>
                  <span
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded border text-xs font-mono-tabular font-semibold ${
                      isSelected ? gStyle.activeBadge : gStyle.badge
                    }`}
                  >
                    <GIcon className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>{t(STATUS_LABELS[gMetrics.status], lang)}</span>
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Detailed Metrics Panel for Selected Ghat */}
      <motion.div
        key={`${selectedGhatId}-${scenario}`}
        initial={{ opacity: 0.45, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
        className="bg-white/[0.03] border border-white/10 rounded-lg p-5 sm:p-6 space-y-5"
      >
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-white/10">
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-3">
              <h3 className="font-display text-xl sm:text-2xl font-extrabold text-[#F2F2F2]">
                {t(activeGhat.name, lang)}
              </h3>
              <span
                className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded border text-xs font-mono-tabular font-bold ${statusMeta.badge}`}
              >
                <StatusIcon className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>{t(STATUS_LABELS[metrics.status], lang)}</span>
              </span>
            </div>
            <p className="text-xs sm:text-sm text-[#F2F2F2]/65 flex flex-wrap items-center gap-2">
              <MapPin className="w-4 h-4 text-[#50E3C2] shrink-0" aria-hidden="true" />
              <span>{t(activeGhat.sector, lang)}</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono-tabular text-xs">{activeGhat.coordinates}</span>
            </p>
            <p className="text-sm text-[#F2F2F2]/80 pt-1">{t(activeGhat.summary, lang)}</p>
          </div>

          <div className="bg-white/[0.04] border border-white/15 rounded-lg px-5 py-3 shrink-0">
            <p className="font-mono-tabular text-[11px] uppercase tracking-[0.12em] text-[#F2F2F2]/60">
              {t(UI_COPY.dashboard.wqiScoreLabel, lang)}
            </p>
            <p className="font-mono-tabular text-3xl font-bold text-[#50E3C2]">
              {metrics.wqi}
              <span className="text-xs font-normal text-[#F2F2F2]/55"> / 100</span>
            </p>
          </div>
        </div>

        {/* Citizen Plain-Language Verdicts */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          <div className={`rounded-lg border p-4 ${statusMeta.badge}`}>
            <p className="font-mono-tabular text-[11px] uppercase tracking-[0.1em] opacity-85">
              {t(UI_COPY.dashboard.bathingSafetyLabel, lang)}
            </p>
            <p className="mt-1.5 text-sm sm:text-base font-bold flex items-center gap-2">
              <StatusIcon className="w-5 h-5 shrink-0" aria-hidden="true" />
              <span>{t(metrics.bathingVerdict, lang)}</span>
            </p>
          </div>

          <div className="rounded-lg border border-white/10 bg-white/[0.03] p-4 text-[#F2F2F2]">
            <p className="font-mono-tabular text-[11px] uppercase tracking-[0.1em] text-[#F2F2F2]/60">
              {t(UI_COPY.dashboard.aquaticHealthLabel, lang)}
            </p>
            <p className="mt-1.5 text-sm sm:text-base font-bold flex items-center gap-2">
              <Fish className="w-5 h-5 text-[#50E3C2] shrink-0" aria-hidden="true" />
              <span>{t(metrics.aquaticVerdict, lang)}</span>
            </p>
          </div>
        </div>

        {/* 4 Parameter Cards */}
        <div className="space-y-3">
          <h4 className="font-mono-tabular text-xs uppercase tracking-[0.12em] text-[#F2F2F2]/65">
            {t(UI_COPY.dashboard.parametersHeading, lang)}
          </h4>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {parameterCards.map((param) => {
              const pStyle = STATUS_STYLE[param.status];
              const PIcon = param.Icon;
              return (
                <div
                  key={param.id}
                  className="rounded-lg border border-white/10 bg-white/[0.02] p-4 flex flex-col justify-between gap-3"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <PIcon className="w-4 h-4 text-[#50E3C2] shrink-0" aria-hidden="true" />
                        <span className="text-sm font-bold text-[#F2F2F2]">{param.name}</span>
                      </div>
                      <span
                        className={`text-[11px] font-mono-tabular font-semibold px-2 py-0.5 rounded border ${pStyle.badge}`}
                      >
                        {t(STATUS_LABELS[param.status], lang)}
                      </span>
                    </div>

                    <p className="font-mono-tabular text-2xl font-bold text-[#F2F2F2]">
                      {param.value}{' '}
                      <span className="text-xs font-normal text-[#F2F2F2]/60">{param.unit}</span>
                    </p>

                    <div className="w-full h-1.5 rounded-full bg-white/10 overflow-hidden">
                      <div
                        className={`h-full rounded-full transition-all duration-300 ${pStyle.bar}`}
                        style={{ width: `${param.percent}%` }}
                      />
                    </div>
                  </div>

                  <div className="space-y-1 pt-2 border-t border-white/10">
                    <p className="text-xs text-[#F2F2F2]/75 leading-relaxed">{param.explain}</p>
                    {viewMode === 'analyst' && (
                      <p className="text-xs font-mono-tabular text-[#50E3C2]">{param.target}</p>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </motion.div>

      {/* Chart.js Trend Graph in Analyst View; clean prompt in Simple View */}
      {viewMode === 'analyst' ? (
        <div className="bg-white/[0.03] border border-white/10 rounded-lg p-5 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <h3 className="font-display text-base sm:text-lg font-bold text-[#F2F2F2]">
              {t(UI_COPY.dashboard.chartHeading, lang)}
            </h3>
            <div className="inline-flex p-0.5 bg-white/[0.05] rounded border border-white/15 self-start">
              <button
                type="button"
                onClick={() => setChartRange('7d')}
                className={`px-3 py-1 text-xs font-semibold rounded transition-colors cursor-pointer ${
                  chartRange === '7d'
                    ? 'bg-[#50E3C2] text-[#111113]'
                    : 'text-[#F2F2F2]/80 hover:text-white'
                }`}
              >
                {t(UI_COPY.dashboard.chart7Day, lang)}
              </button>
              <button
                type="button"
                onClick={() => setChartRange('12m')}
                className={`px-3 py-1 text-xs font-semibold rounded transition-colors cursor-pointer ${
                  chartRange === '12m'
                    ? 'bg-[#50E3C2] text-[#111113]'
                    : 'text-[#F2F2F2]/80 hover:text-white'
                }`}
              >
                {t(UI_COPY.dashboard.chart12Month, lang)}
              </button>
            </div>
          </div>

          <div className="h-[280px] sm:h-[320px] w-full">
            <canvas ref={chartCanvasRef} />
          </div>
        </div>
      ) : (
        <div className="bg-white/[0.03] border border-white/10 rounded-lg p-4 flex items-center gap-3">
          <Sparkles className="w-5 h-5 text-[#50E3C2] shrink-0" aria-hidden="true" />
          <p className="text-sm text-[#F2F2F2]/80">{t(UI_COPY.dashboard.simpleChartPrompt, lang)}</p>
        </div>
      )}

      {/* NGT Drain Diversion Tracker & Upstream Reference */}
      <div id="ngt-drains" className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        <div className="lg:col-span-8 bg-white/[0.03] border border-white/10 rounded-lg p-5 space-y-4">
          <div className="space-y-1">
            <h3 className="font-display text-lg font-bold text-[#F2F2F2]">
              {t(UI_COPY.dashboard.drainTrackerHeading, lang)}
            </h3>
            <p className="text-xs sm:text-sm text-[#F2F2F2]/65">
              {t(UI_COPY.dashboard.drainTrackerDesc, lang)}
            </p>
          </div>

          {/* River Flow Schematic Corridor */}
          <div className="rounded-md bg-[#111113] border border-white/10 p-3.5 overflow-x-auto">
            <div className="min-w-[500px] flex items-center justify-between gap-2">
              {ghats.map((ghat, idx) => {
                const gm = ghat.scenarios[scenario];
                const gs = STATUS_STYLE[gm.status];
                const selected = ghat.id === selectedGhatId;
                return (
                  <React.Fragment key={ghat.id}>
                    <button
                      type="button"
                      onClick={() => setSelectedGhatId(ghat.id)}
                      className={`px-3 py-2 rounded border text-center transition-colors cursor-pointer ${
                        selected
                          ? 'bg-[#50E3C2] text-[#111113] border-[#50E3C2]'
                          : 'bg-white/[0.03] text-[#F2F2F2] border-white/15 hover:border-[#50E3C2]/60'
                      }`}
                    >
                      <p className="text-xs font-bold whitespace-nowrap">{t(ghat.name, lang)}</p>
                      <p
                        className={`mt-1 text-[10px] font-mono-tabular font-semibold px-1.5 py-0.5 rounded border ${
                          selected ? gs.activeBadge : gs.badge
                        }`}
                      >
                        {t(STATUS_LABELS[gm.status], lang)}
                      </p>
                    </button>
                    {idx < ghats.length - 1 && (
                      <svg
                        viewBox="0 0 40 12"
                        className="flex-1 min-w-[20px] h-3 overflow-visible"
                        aria-hidden="true"
                      >
                        <line
                          x1="0"
                          y1="6"
                          x2="40"
                          y2="6"
                          stroke="#50E3C2"
                          strokeOpacity="0.55"
                          strokeWidth="2"
                          strokeLinecap="round"
                          className="animate-river-dash"
                        />
                      </svg>
                    )}
                  </React.Fragment>
                );
              })}
            </div>
          </div>

          {/* Drains List */}
          <div className="divide-y divide-white/10 border border-white/10 rounded-md overflow-hidden">
            {drains.map((drain) => {
              const effectiveStatus =
                scenario === 'diversion' && drain.divertedInSimulation
                  ? 'connected'
                  : drain.status;

              const badgeStyle =
                effectiveStatus === 'connected'
                  ? 'bg-emerald-500/15 text-[#50E3C2] border-[#50E3C2]/35'
                  : effectiveStatus === 'partial'
                  ? 'bg-amber-500/15 text-amber-300 border-amber-400/35'
                  : 'bg-red-500/15 text-red-400 border-red-400/35';

              return (
                <div
                  key={drain.id}
                  className="p-3.5 bg-white/[0.02] hover:bg-white/[0.04] transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                >
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-semibold text-sm text-[#F2F2F2]">
                        {t(drain.name, lang)}
                      </span>
                      <span className="text-xs text-[#F2F2F2]/55">
                        · {t(drain.nearestGhatName, lang)}
                      </span>
                    </div>
                    <p className="text-xs text-[#F2F2F2]/65">{t(drain.ngtNote, lang)}</p>
                  </div>

                  <div className="flex flex-wrap sm:flex-col sm:items-end gap-1.5 shrink-0">
                    <span
                      className={`inline-flex items-center px-2.5 py-0.5 rounded border text-xs font-mono-tabular font-semibold ${badgeStyle}`}
                    >
                      {t(UI_COPY.dashboard.drainStatusLabels[effectiveStatus], lang)}
                    </span>
                    {viewMode === 'analyst' && (
                      <p className="font-mono-tabular text-[11px] text-[#F2F2F2]/65">
                        {drain.flowMld} MLD → {t(drain.stpTarget, lang)}
                      </p>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Upstream Benchmark Visual Card */}
        <div className="lg:col-span-4 bg-white/[0.03] border border-white/10 rounded-lg overflow-hidden">
          <div className="aspect-[4/3] relative bg-[#18181B]">
            {!marbleImgError ? (
              <img
                src="/src/assets/images/ghat_bhedaghat_marble_1796708099299.jpg"
                alt="Bhedaghat Marble Rocks canyon along the Narmada River in Jabalpur"
                referrerPolicy="no-referrer"
                onError={() => setMarbleImgError(true)}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center p-6 text-[#50E3C2]">
                <Waves className="w-8 h-8" aria-hidden="true" />
              </div>
            )}
          </div>
          <div className="p-4 space-y-2">
            <h4 className="font-bold text-sm text-[#F2F2F2]">
              {t(UI_COPY.dashboard.marbleCardTitle, lang)}
            </h4>
            <p className="text-xs text-[#F2F2F2]/65 leading-relaxed">
              {t(UI_COPY.dashboard.marbleCardText, lang)}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
