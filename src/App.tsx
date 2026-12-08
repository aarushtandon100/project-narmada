import { useEffect, useState } from 'react';
import { Presentation } from 'lucide-react';
import {
  CitizenReport,
  FontScale,
  GhatInfo,
  Language,
  SimulationScenario,
  ViewMode,
} from './types/narmada';
import {
  INITIAL_CITIZEN_REPORTS,
  JABALPUR_DRAINS,
  JABALPUR_GHATS,
} from './data/riverData';
import { t, UI_COPY } from './data/translations';
import { SidebarNav } from './components/SidebarNav';
import { TopBar } from './components/TopBar';
import { HeroSection } from './components/HeroSection';
import { RiverHealthDashboard } from './components/RiverHealthDashboard';
import { CitizenReporter } from './components/CitizenReporter';
import { NarmadaSaathiAndQuiz } from './components/NarmadaSaathiAndQuiz';
import { JudgeDemoModal } from './components/JudgeDemoModal';
import { riverMelody } from './utils/riverMelody';

const STORAGE_REPORTS_KEY = 'narmadamitra_citizen_reports_v1';
const STORAGE_POINTS_KEY = 'narmadamitra_seva_points_v1';

export default function App() {
  const [lang, setLang] = useState<Language>('en');
  const [fontScale, setFontScale] = useState<FontScale>('normal');
  const [viewMode, setViewMode] = useState<ViewMode>('simple');
  const [selectedGhatId, setSelectedGhatId] = useState<GhatInfo['id']>('gwarighat');
  const [scenario, setScenario] = useState<SimulationScenario>('baseline');
  const [walkthroughOpen, setWalkthroughOpen] = useState<boolean>(false);
  const [mobileNavOpen, setMobileNavOpen] = useState<boolean>(false);
  const [melodyPlaying, setMelodyPlaying] = useState<boolean>(false);
  const [melodyManuallyMuted, setMelodyManuallyMuted] = useState<boolean>(false);

  const [reports, setReports] = useState<CitizenReport[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_REPORTS_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {
      // Fallback to seeded simulated reports
    }
    return INITIAL_CITIZEN_REPORTS;
  });

  const [sevaPoints, setSevaPoints] = useState<number>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_POINTS_KEY);
      if (saved) {
        const num = Number(saved);
        if (!Number.isNaN(num)) return num;
      }
    } catch {
      // Ignore storage error
    }
    return 150;
  });

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  useEffect(() => {
    document.documentElement.setAttribute('data-font-scale', fontScale);
  }, [fontScale]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_REPORTS_KEY, JSON.stringify(reports));
    } catch {
      // Ignore storage quota errors
    }
  }, [reports]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_POINTS_KEY, String(sevaPoints));
    } catch {
      // Ignore storage error
    }
  }, [sevaPoints]);

  useEffect(() => {
    if (melodyPlaying || melodyManuallyMuted) return;

    const handleFirstGesture = async () => {
      if (melodyManuallyMuted || riverMelody.getPlaying()) return;
      const started = await riverMelody.start();
      if (started) {
        setMelodyPlaying(true);
      }
    };

    window.addEventListener('pointerdown', handleFirstGesture, { once: true });
    return () => {
      window.removeEventListener('pointerdown', handleFirstGesture);
    };
  }, [melodyPlaying, melodyManuallyMuted]);

  useEffect(() => {
    return () => {
      riverMelody.stop();
    };
  }, []);

  const handleToggleMelody = async () => {
    if (melodyPlaying) {
      riverMelody.stop();
      setMelodyPlaying(false);
      setMelodyManuallyMuted(true);
    } else {
      setMelodyManuallyMuted(false);
      const started = await riverMelody.start();
      setMelodyPlaying(started);
    }
  };

  const handleSubmitReport = (newReport: CitizenReport) => {
    setReports((prev) => [newReport, ...prev]);
    setSevaPoints((prev) => prev + newReport.pointsAwarded);
  };

  const handleAdvanceStatus = (id: string) => {
    setReports((prev) =>
      prev.map((r) => {
        if (r.id !== id) return r;
        const nextStatus =
          r.status === 'reported'
            ? 'verified'
            : r.status === 'verified'
            ? 'cleanup_assigned'
            : 'cleanup_assigned';
        return { ...r, status: nextStatus };
      })
    );
  };

  const handleAwardQuizPoints = (points: number) => {
    setSevaPoints((prev) => prev + points);
  };

  return (
    <div className="min-h-screen xl:h-screen xl:overflow-hidden bg-[#111113] text-[#F2F2F2] grid grid-cols-1 xl:grid-cols-[240px_1fr_340px]">
      {/* Column 1: Left Sidebar Navigation */}
      <SidebarNav
        lang={lang}
        viewMode={viewMode}
        setViewMode={setViewMode}
        sevaPoints={sevaPoints}
        mobileOpen={mobileNavOpen}
        onCloseMobile={() => setMobileNavOpen(false)}
        onOpenWalkthrough={() => setWalkthroughOpen(true)}
      />

      {/* Column 2: Main Scrollable Workspace */}
      <div className="xl:h-screen xl:overflow-y-auto xl:border-r xl:border-white/10 flex flex-col">
        <TopBar
          lang={lang}
          setLang={setLang}
          fontScale={fontScale}
          setFontScale={setFontScale}
          viewMode={viewMode}
          setViewMode={setViewMode}
          scenario={scenario}
          sevaPoints={sevaPoints}
          melodyPlaying={melodyPlaying}
          onToggleMelody={handleToggleMelody}
          onOpenMobileNav={() => setMobileNavOpen(true)}
          onOpenWalkthrough={() => setWalkthroughOpen(true)}
        />

        <main className="flex-1 px-4 sm:px-6 lg:px-8 py-6 space-y-10">
          <HeroSection
            lang={lang}
            ghats={JABALPUR_GHATS}
            drains={JABALPUR_DRAINS}
            scenario={scenario}
            reportsCount={reports.length}
          />

          <RiverHealthDashboard
            lang={lang}
            viewMode={viewMode}
            ghats={JABALPUR_GHATS}
            drains={JABALPUR_DRAINS}
            selectedGhatId={selectedGhatId}
            setSelectedGhatId={setSelectedGhatId}
            scenario={scenario}
            setScenario={setScenario}
          />

          <NarmadaSaathiAndQuiz
            lang={lang}
            ghats={JABALPUR_GHATS}
            scenario={scenario}
            onAwardQuizPoints={handleAwardQuizPoints}
          />
        </main>

        <footer className="border-t border-white/10 px-4 sm:px-6 lg:px-8 py-6 space-y-3 bg-[#111113]">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="space-y-1">
              <p className="font-display font-bold text-sm text-[#50E3C2]">
                {t(UI_COPY.footer.tagline, lang)}
              </p>
              <p className="text-xs text-[#F2F2F2]/60">{t(UI_COPY.footer.privacyNote, lang)}</p>
            </div>

            <button
              type="button"
              onClick={() => setWalkthroughOpen(true)}
              className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-bold text-[#111113] bg-[#50E3C2] rounded hover:bg-[#6eead0] transition-colors self-start sm:self-auto cursor-pointer"
            >
              <Presentation className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>{t(UI_COPY.a11yBar.judgeWalkthrough, lang)}</span>
            </button>
          </div>

          <p className="font-mono-tabular text-[11px] text-[#F2F2F2]/50 pt-2 border-t border-white/10">
            {t(UI_COPY.disclaimerBanner, lang)}
          </p>
        </footer>
      </div>

      {/* Column 3: Right Action & Event-Log Pane */}
      <aside className="xl:h-screen xl:overflow-y-auto p-4 sm:p-6 space-y-6 bg-[#111113] border-t xl:border-t-0 border-white/10">
        <CitizenReporter
          lang={lang}
          reports={reports}
          onSubmitReport={handleSubmitReport}
          onAdvanceStatus={handleAdvanceStatus}
        />

        {/* Quick Saathi Offline Engine Teaser Card (Variation 3 Right Pane) */}
        <div className="bg-white/[0.03] border border-[#50E3C2]/45 rounded-lg p-4 space-y-3">
          <p className="font-mono-tabular text-[11px] uppercase tracking-[0.12em] text-[#50E3C2]">
            {lang === 'en' ? 'Saathi Offline Engine' : 'साथी ऑफ़लाइन इंजन'}
          </p>
          <p className="text-xs text-[#F2F2F2]/75 leading-relaxed">
            {lang === 'en'
              ? 'Ask about Gwarighat bathing safety, NGT drain gaps, or take the 2-minute family Eco-Quiz.'
              : 'ग्वारीघाट स्नान सुरक्षा, एनजीटी नाला स्थिति पूछें या 2-मिनट इको-क्विज़ खेलें।'}
          </p>
          <a
            href="#saathi"
            className="block w-full text-center py-2 px-3 text-xs font-bold uppercase tracking-wider text-[#111113] bg-[#F2F2F2] rounded hover:bg-[#50E3C2] transition-colors"
          >
            {lang === 'en' ? 'Open Saathi Engine' : 'नर्मदा साथी खोलें'}
          </a>
        </div>
      </aside>

      <JudgeDemoModal
        isOpen={walkthroughOpen}
        onClose={() => setWalkthroughOpen(false)}
        lang={lang}
        setLang={setLang}
        setFontScale={setFontScale}
        setViewMode={setViewMode}
        setScenario={setScenario}
        setSelectedGhatId={setSelectedGhatId}
      />
    </div>
  );
}
