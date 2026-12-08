import React, { useRef, useState } from 'react';
import { motion } from 'motion/react';
import {
  Award,
  Camera,
  CheckCircle2,
  Download,
  Droplet,
  FishOff,
  FlaskConical,
  Lock,
  MapPin,
  Printer,
  Trash2,
  X,
} from 'lucide-react';
import {
  CitizenReport,
  Language,
  PollutionIssueType,
  ReportSeverity,
} from '../types/narmada';
import { REPORT_LOCATIONS } from '../data/riverData';
import {
  ISSUE_LABELS,
  SEVERITY_LABELS,
  t,
  UI_COPY,
  WORKFLOW_LABELS,
} from '../data/translations';

interface CitizenReporterProps {
  lang: Language;
  reports: CitizenReport[];
  onSubmitReport: (report: CitizenReport) => void;
  onAdvanceStatus: (id: string) => void;
}

const ISSUE_CARDS: {
  id: PollutionIssueType;
  Icon: typeof Droplet;
}[] = [
  { id: 'sewage_drain', Icon: Droplet },
  { id: 'plastic_religious', Icon: Trash2 },
  { id: 'industrial_foam', Icon: FlaskConical },
  { id: 'dead_fish_algae', Icon: FishOff },
];

export const CitizenReporter: React.FC<CitizenReporterProps> = ({
  lang,
  reports,
  onSubmitReport,
  onAdvanceStatus,
}) => {
  const [selectedIssue, setSelectedIssue] = useState<PollutionIssueType>('sewage_drain');
  const [locationId, setLocationId] = useState<string>('gwarighat');
  const [demoPinUsed, setDemoPinUsed] = useState<boolean>(false);
  const [severity, setSeverity] = useState<ReportSeverity>('urgent');
  const [photoPreview, setPhotoPreview] = useState<string | undefined>(undefined);
  const [reporterName, setReporterName] = useState<string>('');
  const [note, setNote] = useState<string>('');
  const [latestTicket, setLatestTicket] = useState<CitizenReport | null>(null);
  const [showCertificate, setShowCertificate] = useState<boolean>(false);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const selectedLocationObj =
    REPORT_LOCATIONS.find((l) => l.id === locationId) || REPORT_LOCATIONS[0];

  const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setPhotoPreview(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleUseDemoPin = () => {
    setLocationId('gwarighat');
    setDemoPinUsed(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const randomDigits = Math.floor(100 + Math.random() * 900);
    const ticketId = `NRM-2026-${randomDigits}`;
    const now = new Date();
    const formattedTime = `${now.toISOString().slice(0, 10)} ${now
      .toTimeString()
      .slice(0, 5)} IST`;

    const cleanName =
      reporterName.trim() || t(UI_COPY.reporter.defaultReporter, lang);

    const newReport: CitizenReport = {
      id: ticketId,
      issueType: selectedIssue,
      locationId: selectedLocationObj.id,
      locationLabel: {
        en: selectedLocationObj.en,
        hi: selectedLocationObj.hi,
        mr: selectedLocationObj.mr,
        gu: selectedLocationObj.gu,
      },
      demoPinUsed,
      coordinates: selectedLocationObj.coords,
      severity,
      note: note.trim(),
      photoDataUrl: photoPreview,
      status: 'reported',
      timestamp: formattedTime,
      pointsAwarded: 50,
      reporterName: cleanName,
    };

    onSubmitReport(newReport);
    setLatestTicket(newReport);
    setNote('');
    setPhotoPreview(undefined);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleDownloadCertificateSvg = () => {
    if (!latestTicket) return;
    const safeName = latestTicket.reporterName.replace(/[<>&"]/g, '');
    const safeLocation = t(latestTicket.locationLabel, lang).replace(/[<>&"]/g, '');
    const svgContent = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="900" height="580" viewBox="0 0 900 580">
  <rect width="900" height="580" fill="#111113"/>
  <rect x="28" y="28" width="844" height="524" rx="16" fill="#18181B" stroke="#50E3C2" stroke-width="4"/>
  <text x="450" y="108" text-anchor="middle" font-family="sans-serif" font-size="16" font-weight="700" fill="#50E3C2">NARMADAMITRA · PROJECT NARMADA · JABALPUR</text>
  <text x="450" y="160" text-anchor="middle" font-family="sans-serif" font-size="36" font-weight="800" fill="#F2F2F2">Narmada Guardian Certificate</text>
  <text x="450" y="218" text-anchor="middle" font-family="sans-serif" font-size="18" fill="#A1A1AA">Proudly awarded to</text>
  <text x="450" y="272" text-anchor="middle" font-family="sans-serif" font-size="32" font-weight="700" fill="#50E3C2">${safeName}</text>
  <text x="450" y="330" text-anchor="middle" font-family="sans-serif" font-size="17" fill="#E4E4E7">For protecting the Narmada River by logging civic alert ${latestTicket.id}</text>
  <text x="450" y="362" text-anchor="middle" font-family="sans-serif" font-size="17" fill="#E4E4E7">Location: ${safeLocation} · +50 Narmada Seva Points</text>
  <rect x="330" y="405" width="240" height="48" rx="8" fill="#50E3C2"/>
  <text x="450" y="435" text-anchor="middle" font-family="sans-serif" font-size="16" font-weight="700" fill="#111113">Verified Citizen Action</text>
  <text x="450" y="502" text-anchor="middle" font-family="monospace" font-size="14" fill="#A1A1AA">Date: ${latestTicket.timestamp} · Ticket: ${latestTicket.id}</text>
</svg>`;
    const blob = new Blob([svgContent], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${latestTicket.id}-Narmada-Guardian.svg`;
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <section id="report" className="space-y-6">
      {/* Variation 3 Highlighted #50E3C2 Accent Reporter Card */}
      <div className="bg-[#50E3C2] text-[#111113] rounded-lg p-5 space-y-4">
        <div className="space-y-1">
          <div className="flex items-center justify-between gap-2">
            <h2 className="font-display text-lg font-extrabold tracking-tight">
              {t(UI_COPY.reporter.sectionTitle, lang)}
            </h2>
            <span className="font-mono-tabular text-[10px] uppercase tracking-[0.12em] font-bold opacity-80">
              3-TAP PRAHARI
            </span>
          </div>
          <p className="text-xs font-medium text-[#111113]/85 flex items-center gap-1.5">
            <Lock className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>{t(UI_COPY.reporter.privacyPromise, lang)}</span>
          </p>
        </div>

        {latestTicket ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="bg-[#111113] text-[#F2F2F2] rounded-md p-4 space-y-3"
          >
            <div className="flex items-center gap-2 text-[#50E3C2] font-bold text-sm">
              <CheckCircle2 className="w-5 h-5 shrink-0" aria-hidden="true" />
              <span>{t(UI_COPY.reporter.ticketSuccessTitle, lang)}</span>
            </div>
            <p className="text-xs text-[#F2F2F2]/85">
              {t(UI_COPY.reporter.ticketIdLabel, lang)}:{' '}
              <span className="font-mono-tabular font-bold text-[#50E3C2]">{latestTicket.id}</span>
              <br />
              {t(latestTicket.locationLabel, lang)} · {t(UI_COPY.reporter.pointsEarnedText, lang)}
            </p>
            <div className="flex flex-col gap-2 pt-1">
              <button
                type="button"
                onClick={() => setShowCertificate(true)}
                className="w-full inline-flex items-center justify-center gap-2 px-3 py-2.5 text-xs font-bold text-[#111113] bg-[#50E3C2] rounded hover:bg-[#6eead0] cursor-pointer"
              >
                <Award className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{t(UI_COPY.reporter.viewCertificateBtn, lang)}</span>
              </button>
              <button
                type="button"
                onClick={() => setLatestTicket(null)}
                className="w-full px-3 py-2 text-xs font-semibold text-[#F2F2F2] bg-white/10 rounded hover:bg-white/20 cursor-pointer"
              >
                {t(UI_COPY.reporter.newReportBtn, lang)}
              </button>
            </div>
          </motion.div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Step 1: 4 Issue Buttons */}
            <div className="space-y-2">
              <p className="font-mono-tabular text-[11px] uppercase tracking-[0.1em] font-bold opacity-85">
                {t(UI_COPY.reporter.step1Title, lang)}
              </p>
              <div className="grid grid-cols-2 gap-2">
                {ISSUE_CARDS.map((card) => {
                  const Icon = card.Icon;
                  const meta = ISSUE_LABELS[card.id];
                  const active = selectedIssue === card.id;
                  return (
                    <button
                      key={card.id}
                      type="button"
                      onClick={() => setSelectedIssue(card.id)}
                      aria-pressed={active}
                      className={`text-left p-2.5 rounded border transition-all cursor-pointer flex flex-col gap-1.5 min-h-[68px] ${
                        active
                          ? 'bg-[#111113] text-[#50E3C2] border-[#111113]'
                          : 'bg-[#111113]/10 text-[#111113] border-[#111113]/20 hover:bg-[#111113]/20'
                      }`}
                    >
                      <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
                      <span className="text-xs font-bold leading-tight">
                        {t(meta, lang)}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 2: Location, Pin, Severity */}
            <div className="space-y-2.5 pt-2 border-t border-[#111113]/15">
              <label
                htmlFor="ghat-select"
                className="block font-mono-tabular text-[11px] uppercase tracking-[0.1em] font-bold opacity-85"
              >
                {t(UI_COPY.reporter.locationLabel, lang)}
              </label>
              <select
                id="ghat-select"
                value={locationId}
                onChange={(e) => {
                  setLocationId(e.target.value);
                  setDemoPinUsed(false);
                }}
                className="w-full px-3 py-2 text-xs sm:text-sm font-semibold rounded bg-[#111113]/15 text-[#111113] border border-[#111113]/20 focus-visible:outline-2 focus-visible:outline-[#111113]"
              >
                {REPORT_LOCATIONS.map((loc) => (
                  <option key={loc.id} value={loc.id} className="bg-[#18181B] text-[#F2F2F2]">
                    {t(loc, lang)}
                  </option>
                ))}
              </select>

              <button
                type="button"
                onClick={handleUseDemoPin}
                className={`w-full inline-flex items-center justify-center gap-1.5 px-3 py-2 text-xs font-bold rounded border transition-colors cursor-pointer ${
                  demoPinUsed
                    ? 'bg-[#111113] text-[#50E3C2] border-[#111113]'
                    : 'bg-[#111113]/10 text-[#111113] border-[#111113]/25 hover:bg-[#111113]/20'
                }`}
              >
                <MapPin className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>
                  {demoPinUsed
                    ? `${t(UI_COPY.reporter.demoPinActive, lang)} (${selectedLocationObj.coords})`
                    : t(UI_COPY.reporter.demoPinBtn, lang)}
                </span>
              </button>

              {/* Severity */}
              <div className="grid grid-cols-3 gap-1.5" role="group" aria-label="Severity">
                {(['low', 'medium', 'urgent'] as const).map((lvl) => {
                  const active = severity === lvl;
                  return (
                    <button
                      key={lvl}
                      type="button"
                      onClick={() => setSeverity(lvl)}
                      aria-pressed={active}
                      className={`py-1.5 px-2 rounded text-xs font-bold border transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#111113] text-[#50E3C2] border-[#111113]'
                          : 'bg-[#111113]/10 text-[#111113] border-[#111113]/20 hover:bg-[#111113]/20'
                      }`}
                    >
                      {t(SEVERITY_LABELS[lvl], lang)}
                    </button>
                  );
                })}
              </div>

              {/* Optional Name, Note, Photo */}
              <input
                type="text"
                value={reporterName}
                onChange={(e) => setReporterName(e.target.value)}
                aria-label={t(UI_COPY.reporter.nameLabel, lang)}
                placeholder={t(UI_COPY.reporter.nameLabel, lang)}
                className="w-full px-3 py-2 text-xs font-semibold rounded bg-[#111113]/10 placeholder-[#111113]/60 text-[#111113] border border-[#111113]/15"
              />

              <input
                type="text"
                value={note}
                onChange={(e) => setNote(e.target.value)}
                aria-label={t(UI_COPY.reporter.noteLabel, lang)}
                placeholder={t(UI_COPY.reporter.notePlaceholder, lang)}
                className="w-full px-3 py-2 text-xs font-semibold rounded bg-[#111113]/10 placeholder-[#111113]/60 text-[#111113] border border-[#111113]/15"
              />

              <div className="flex flex-wrap items-center gap-2">
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handlePhotoChange}
                  className="hidden"
                  id="local-photo-upload"
                />
                <label
                  htmlFor="local-photo-upload"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold bg-[#111113]/15 text-[#111113] rounded border border-[#111113]/20 hover:bg-[#111113]/25 cursor-pointer"
                >
                  <Camera className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>{t(UI_COPY.reporter.photoBtn, lang)}</span>
                </label>
                {photoPreview && (
                  <div className="flex items-center gap-2">
                    <img
                      src={photoPreview}
                      alt="Local citizen pollution preview"
                      className="w-9 h-9 object-cover rounded border border-[#111113]"
                    />
                    <button
                      type="button"
                      onClick={() => {
                        setPhotoPreview(undefined);
                        if (fileInputRef.current) fileInputRef.current.value = '';
                      }}
                      className="text-xs font-bold underline cursor-pointer"
                    >
                      {t(UI_COPY.reporter.removePhoto, lang)}
                    </button>
                  </div>
                )}
              </div>
            </div>

            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 text-xs sm:text-sm font-bold uppercase tracking-wide text-[#F2F2F2] bg-[#111113] rounded hover:bg-[#18181B] transition-colors cursor-pointer"
            >
              <CheckCircle2 className="w-4 h-4 text-[#50E3C2] shrink-0" aria-hidden="true" />
              <span>{t(UI_COPY.reporter.submitBtn, lang)}</span>
            </button>
          </form>
        )}
      </div>

      {/* Live Event Log / Recent Citizen Reports & Action Tracker */}
      <div className="space-y-4">
        <h3 className="font-display text-sm uppercase tracking-wider font-extrabold text-[#F2F2F2]">
          {t(UI_COPY.reporter.feedTitle, lang)}
        </h3>

        <div className="space-y-4">
          {reports.map((rep) => {
            const issueMeta = ISSUE_LABELS[rep.issueType];
            const stepIndex =
              rep.status === 'reported' ? 1 : rep.status === 'verified' ? 2 : 3;

            return (
              <article
                key={rep.id}
                className="border-l-2 border-[#50E3C2] pl-3.5 py-0.5 space-y-2"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="font-mono-tabular text-[11px] text-[#F2F2F2]/55">
                      {rep.id} · {rep.timestamp}
                    </p>
                    <h4 className="font-bold text-xs sm:text-sm text-[#F2F2F2] mt-0.5">
                      {t(issueMeta, lang)}
                    </h4>
                    <p className="text-xs text-[#F2F2F2]/65">
                      {t(rep.locationLabel, lang)} · {rep.reporterName}
                    </p>
                  </div>
                  <span className="font-mono-tabular text-[10px] uppercase font-bold px-1.5 py-0.5 rounded bg-white/[0.06] text-[#F2F2F2]/85 shrink-0">
                    {t(SEVERITY_LABELS[rep.severity], lang)}
                  </span>
                </div>

                {rep.note && <p className="text-xs text-[#F2F2F2]/75">{rep.note}</p>}

                {rep.photoDataUrl && (
                  <img
                    src={rep.photoDataUrl}
                    alt="Citizen uploaded incident preview"
                    className="w-full h-24 object-cover rounded border border-white/15"
                  />
                )}

                <div className="space-y-1.5 pt-1">
                  <div className="grid grid-cols-3 gap-1 text-[10px] font-mono-tabular font-semibold">
                    {(['reported', 'verified', 'cleanup_assigned'] as const).map((st, idx) => {
                      const completed = idx + 1 <= stepIndex;
                      return (
                        <div
                          key={st}
                          className={`px-1.5 py-1 rounded text-center truncate ${
                            completed
                              ? 'bg-[#50E3C2] text-[#111113]'
                              : 'bg-white/[0.06] text-[#F2F2F2]/55'
                          }`}
                        >
                          {t(WORKFLOW_LABELS[st], lang)}
                        </div>
                      );
                    })}
                  </div>

                  {rep.status !== 'cleanup_assigned' && (
                    <button
                      type="button"
                      onClick={() => onAdvanceStatus(rep.id)}
                      className="text-[11px] font-mono-tabular font-semibold text-[#50E3C2] hover:underline cursor-pointer"
                    >
                      {t(UI_COPY.reporter.advanceStatusBtn, lang)} →
                    </button>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Guardian Certificate Modal */}
      {showCertificate && latestTicket && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Narmada Guardian Certificate"
          className="fixed inset-0 z-50 bg-black/75 flex items-center justify-center p-4"
        >
          <div className="bg-[#18181B] border border-white/15 rounded-xl max-w-2xl w-full p-6 space-y-5 shadow-2xl text-[#F2F2F2]">
            <div className="flex items-center justify-between">
              <h3 className="font-display font-bold text-lg text-[#F2F2F2]">
                {t(UI_COPY.certificate.title, lang)}
              </h3>
              <button
                type="button"
                onClick={() => setShowCertificate(false)}
                aria-label={t(UI_COPY.certificate.closeBtn, lang)}
                className="p-2 rounded text-[#F2F2F2]/70 hover:bg-white/10 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div
              id="printable-certificate"
              className="border-2 border-[#50E3C2] rounded-lg p-6 sm:p-8 bg-[#111113] text-center space-y-4"
            >
              <p className="font-mono-tabular text-xs font-bold tracking-wider text-[#50E3C2]">
                {t(UI_COPY.certificate.subtitle, lang)}
              </p>
              <Award className="w-12 h-12 mx-auto text-[#50E3C2]" aria-hidden="true" />
              <h4 className="font-display text-2xl sm:text-3xl font-extrabold text-[#F2F2F2]">
                {t(UI_COPY.certificate.title, lang)}
              </h4>
              <p className="text-sm text-[#F2F2F2]/65">
                {t(UI_COPY.certificate.presentedTo, lang)}
              </p>
              <p className="font-display text-2xl font-bold text-[#50E3C2]">
                {latestTicket.reporterName}
              </p>
              <p className="text-sm text-[#F2F2F2]/80 max-w-md mx-auto">
                {t(UI_COPY.certificate.bodyPrefix, lang)}
              </p>
              <div className="pt-2 flex flex-wrap items-center justify-center gap-4 text-xs font-mono-tabular text-[#F2F2F2]/65">
                <span>
                  {t(UI_COPY.reporter.ticketIdLabel, lang)}: {latestTicket.id}
                </span>
                <span>·</span>
                <span>{t(latestTicket.locationLabel, lang)}</span>
                <span>·</span>
                <span>+50 {t(UI_COPY.a11yBar.sevaPoints, lang)}</span>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-end gap-3">
              <button
                type="button"
                onClick={handleDownloadCertificateSvg}
                className="inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold text-[#F2F2F2] bg-white/[0.06] border border-white/15 rounded-md hover:border-[#50E3C2] cursor-pointer"
              >
                <Download className="w-4 h-4" aria-hidden="true" />
                <span>{t(UI_COPY.certificate.downloadBtn, lang)}</span>
              </button>
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center gap-2 px-4 py-2 text-sm font-bold text-[#111113] bg-[#50E3C2] rounded-md hover:bg-[#6eead0] cursor-pointer"
              >
                <Printer className="w-4 h-4" aria-hidden="true" />
                <span>{t(UI_COPY.certificate.printBtn, lang)}</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
