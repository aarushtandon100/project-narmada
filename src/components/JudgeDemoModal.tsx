import React from 'react';
import {
  ArrowRight,
  BarChart3,
  Languages,
  MessageSquare,
  Presentation,
  ShieldAlert,
  X,
} from 'lucide-react';
import {
  FontScale,
  GhatInfo,
  Language,
  SimulationScenario,
  ViewMode,
} from '../types/narmada';

interface JudgeDemoModalProps {
  isOpen: boolean;
  onClose: () => void;
  lang: Language;
  setLang: (lang: Language) => void;
  setFontScale: (scale: FontScale) => void;
  setViewMode: (mode: ViewMode) => void;
  setScenario: (scenario: SimulationScenario) => void;
  setSelectedGhatId: (id: GhatInfo['id']) => void;
}

export const JudgeDemoModal: React.FC<JudgeDemoModalProps> = ({
  isOpen,
  onClose,
  lang,
  setLang,
  setFontScale,
  setViewMode,
  setScenario,
  setSelectedGhatId,
}) => {
  if (!isOpen) return null;

  const jumpToSection = (hash: string) => {
    onClose();
    setTimeout(() => {
      const el = document.querySelector(hash);
      el?.scrollIntoView({ behavior: 'smooth' });
    }, 80);
  };

  const walkthroughSteps = [
    {
      id: 'a11y',
      Icon: Languages,
      title:
        lang === 'en'
          ? '01. Universal Design & Bilingual Engine (Ages 12–60+)'
          : '01. सार्वभौमिक डिज़ाइन एवं द्विभाषी इंजन (आयु 12–60+)',
      problemSolved:
        lang === 'en'
          ? 'Solves digital exclusion for senior morning walkers and school students with instant English/Hindi switching, A / A+ / A++ text scaling, and Simple Citizen vs Analyst views.'
          : 'वरिष्ठ नागरिकों और विद्यार्थियों के लिए तत्काल हिंदी/अंग्रेजी अनुवाद, A / A+ / A++ अक्षर आकार और सरल बनाम विश्लेषक दृश्य प्रदान करता है।',
      actionLabel:
        lang === 'en' ? 'Demo Hindi + A++ Text Size' : 'हिंदी + बड़ा अक्षर (A++) आज़माएं',
      onAction: () => {
        setLang(lang === 'en' ? 'hi' : 'en');
        setFontScale('xlarge');
      },
    },
    {
      id: 'ngt',
      Icon: BarChart3,
      title:
        lang === 'en'
          ? '02. Virtual River Health & NGT Drain Diversion Intelligence'
          : '02. वर्चुअल नदी स्वास्थ्य एवं एनजीटी नाला डायवर्जन सिमुलेशन',
      problemSolved:
        lang === 'en'
          ? 'Addresses NGT Jabalpur drain interception gaps (Omti, Khandari, Gwarighat nallahs). Judges can simulate STP diversion in real time and watch Gwarighat recover from Moderate to Safe.'
          : 'जबलपुर के नालों (ओमती, खंदारी, ग्वारीघाट) की एनजीटी स्थिति दिखाता है। जज रियल-टाइम में STP डायवर्जन सिमुलेट करके जल सुधार देख सकते हैं।',
      actionLabel:
        lang === 'en'
          ? 'Activate Analyst View + Simulate STP Diversion'
          : 'विश्लेषक दृश्य + STP डायवर्जन चलाएं',
      onAction: () => {
        setViewMode('analyst');
        setSelectedGhatId('gwarighat');
        setScenario('diversion');
        jumpToSection('#river-health');
      },
    },
    {
      id: 'report',
      Icon: ShieldAlert,
      title:
        lang === 'en'
          ? '03. 3-Tap Citizen Pollution Reporting ("Narmada Prahari")'
          : '03. 3-टैप नागरिक प्रदूषण रिपोर्टिंग ("नर्मदा प्रहरी")',
      problemSolved:
        lang === 'en'
          ? 'Enables 15-second pollution reporting with zero confidential personal data (no Aadhaar/phone), live municipal workflow tracking, and a printable Narmada Guardian Certificate.'
          : 'बिना किसी निजी डेटा के 15 सेकंड में प्रदूषण रिपोर्ट, लाइव कार्रवाई ट्रैकर और प्रिंट करने योग्य नर्मदा रक्षक प्रमाणपत्र।',
      actionLabel:
        lang === 'en' ? 'Jump to 3-Tap Reporter' : '3-टैप रिपोर्टर पर जाएं',
      onAction: () => jumpToSection('#report'),
    },
    {
      id: 'saathi',
      Icon: MessageSquare,
      title:
        lang === 'en'
          ? '04. Zero-API Offline Awareness Assistant & Eco-Quiz'
          : '04. जीरो-API ऑफ़लाइन जागरूकता सहायक एवं इको-क्विज़',
      problemSolved:
        lang === 'en'
          ? 'Runs 100% client-side with zero paid API keys—featuring 6 one-tap questions for elders/kids, bilingual keyword intelligence, and a 5-question family Eco-Quiz.'
          : 'बिना किसी पेड API के 100% ऑफ़लाइन चलता है—6 त्वरित प्रश्न, द्विभाषी चैट और 5-प्रश्नों का पारिवारिक इको-क्विज़।',
      actionLabel:
        lang === 'en' ? 'Open Narmada Saathi & Quiz' : 'नर्मदा साथी और क्विज़ देखें',
      onAction: () => jumpToSection('#saathi'),
    },
  ];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Judge Demo Walkthrough"
      className="fixed inset-0 z-50 bg-black/75 flex items-center justify-center p-4"
    >
      <div className="bg-[#18181B] border border-white/15 rounded-xl max-w-3xl w-full max-h-[90vh] overflow-y-auto p-6 space-y-5 shadow-2xl text-[#F2F2F2]">
        <div className="flex items-start justify-between gap-4 pb-3 border-b border-white/10">
          <div className="flex items-center gap-2.5">
            <Presentation className="w-6 h-6 text-[#50E3C2] shrink-0" aria-hidden="true" />
            <div>
              <h2 className="font-display font-extrabold text-xl text-[#F2F2F2]">
                {lang === 'en'
                  ? 'Judge & Demo Walkthrough — Problem Statement 03'
                  : 'जज एवं डेमो वॉकथ्रू — समस्या विवरण 03'}
              </h2>
              <p className="font-mono-tabular text-xs text-[#F2F2F2]/60">
                {lang === 'en'
                  ? 'NarmadaMitra (Project Narmada) · Simulated Prototype Evaluation Guide'
                  : 'नर्मदा मित्र (प्रोजेक्ट नर्मदा) · प्रोटोटाइप मूल्यांकन गाइड'}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close walkthrough"
            className="p-2 rounded text-[#F2F2F2]/70 hover:bg-white/10 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="space-y-3">
          {walkthroughSteps.map((step) => {
            const Icon = step.Icon;
            return (
              <div
                key={step.id}
                className="rounded-lg border border-white/10 bg-white/[0.03] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div className="space-y-1.5">
                  <div className="flex items-center gap-2">
                    <Icon className="w-4 h-4 text-[#50E3C2] shrink-0" aria-hidden="true" />
                    <h3 className="font-bold text-sm sm:text-base text-[#F2F2F2]">
                      {step.title}
                    </h3>
                  </div>
                  <p className="text-xs sm:text-sm text-[#F2F2F2]/75 leading-relaxed">
                    {step.problemSolved}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={step.onAction}
                  className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 text-xs font-bold text-[#111113] bg-[#50E3C2] rounded hover:bg-[#6eead0] transition-colors shrink-0 whitespace-nowrap cursor-pointer"
                >
                  <span>{step.actionLabel}</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-white/10">
          <button
            type="button"
            onClick={() => {
              setLang('en');
              setFontScale('normal');
              setViewMode('simple');
              setScenario('baseline');
              setSelectedGhatId('gwarighat');
            }}
            className="text-xs font-semibold text-[#F2F2F2]/65 hover:text-[#50E3C2] hover:underline cursor-pointer"
          >
            {lang === 'en' ? 'Reset Demo Defaults' : 'डेमो रीसेट करें'}
          </button>
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 text-sm font-semibold text-[#F2F2F2] bg-white/[0.08] rounded hover:bg-white/[0.15] cursor-pointer"
          >
            {lang === 'en' ? 'Return to App' : 'ऐप पर लौटें'}
          </button>
        </div>
      </div>
    </div>
  );
};
