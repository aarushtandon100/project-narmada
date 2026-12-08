import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  Award,
  CheckCircle2,
  HelpCircle,
  MessageSquare,
  RotateCcw,
  Send,
  XCircle,
} from 'lucide-react';
import {
  AssistantMessage,
  GhatInfo,
  Language,
  SimulationScenario,
} from '../types/narmada';
import {
  ECO_QUIZ_QUESTIONS,
  generateSaathiResponse,
  ONE_TAP_QUESTIONS,
} from '../data/awarenessEngine';
import { t, UI_COPY } from '../data/translations';

interface NarmadaSaathiAndQuizProps {
  lang: Language;
  ghats: GhatInfo[];
  scenario: SimulationScenario;
  onAwardQuizPoints: (points: number) => void;
}

export const NarmadaSaathiAndQuiz: React.FC<NarmadaSaathiAndQuizProps> = ({
  lang,
  ghats,
  scenario,
  onAwardQuizPoints,
}) => {
  const [messages, setMessages] = useState<AssistantMessage[]>([]);
  const [inputValue, setInputValue] = useState('');

  const welcomeMessage: AssistantMessage = {
    id: 'welcome',
    sender: 'assistant',
    text:
      lang === 'hi'
        ? 'नमस्ते! मैं नर्मदा साथी हूँ। मैं ग्वारीघाट जल सुरक्षा, एनजीटी नालों और नदी संरक्षण से जुड़े प्रश्नों का 100% ऑफ़लाइन उत्तर दे सकता हूँ।'
        : 'Namaste! I am Narmada Saathi. Ask me anything about Gwarighat bathing safety, NGT Jabalpur drains, Dissolved Oxygen, or eco-friendly pooja practices—100% offline.',
  };
  const displayedMessages = [welcomeMessage, ...messages];

  const [quizIndex, setQuizIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [quizFinished, setQuizFinished] = useState(false);
  const [quizRewarded, setQuizRewarded] = useState(false);

  const askQuestion = (questionText: string) => {
    const trimmed = questionText.trim();
    if (!trimmed) return;

    const userMsg: AssistantMessage = {
      id: `u-${Date.now()}`,
      sender: 'user',
      text: trimmed,
    };
    const reply = generateSaathiResponse(trimmed, lang, ghats, scenario);
    const botMsg: AssistantMessage = {
      id: `a-${Date.now() + 1}`,
      sender: 'assistant',
      text: reply.text,
      highlights: reply.highlights,
      recommendedAction: reply.recommendedAction,
    };

    setMessages((prev) => [...prev, userMsg, botMsg]);
    setInputValue('');
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    askQuestion(inputValue);
  };

  const currentQuestion = ECO_QUIZ_QUESTIONS[quizIndex];

  const handleSelectQuizOption = (optionIdx: number) => {
    if (selectedOption !== null) return;
    setSelectedOption(optionIdx);
    if (optionIdx === currentQuestion.correctIndex) {
      setScore((prev) => prev + 1);
    }
  };

  const handleNextQuizStep = () => {
    if (quizIndex < ECO_QUIZ_QUESTIONS.length - 1) {
      setQuizIndex((prev) => prev + 1);
      setSelectedOption(null);
    } else {
      setQuizFinished(true);
      if (!quizRewarded) {
        onAwardQuizPoints(score * 10 + 10);
        setQuizRewarded(true);
      }
    }
  };

  const handleRestartQuiz = () => {
    setQuizIndex(0);
    setSelectedOption(null);
    setScore(0);
    setQuizFinished(false);
    setQuizRewarded(false);
  };

  return (
    <section id="saathi" className="space-y-6">
      <div className="space-y-1.5 max-w-2xl">
        <h2 className="font-display text-xl sm:text-2xl font-extrabold text-[#F2F2F2]">
          {t(UI_COPY.saathi.sectionTitle, lang)}
        </h2>
        <p className="text-sm text-[#F2F2F2]/65">{t(UI_COPY.saathi.sectionDesc, lang)}</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* Offline Narmada Saathi Assistant */}
        <div className="lg:col-span-7 bg-white/[0.03] border border-white/10 rounded-lg p-5 space-y-4">
          <div className="flex items-center gap-2.5 pb-3 border-b border-white/10">
            <MessageSquare className="w-5 h-5 text-[#50E3C2] shrink-0" aria-hidden="true" />
            <h3 className="font-display font-bold text-base text-[#F2F2F2]">
              {lang === 'en' ? 'Narmada Saathi Engine' : 'नर्मदा साथी इंजन'}
            </h3>
          </div>

          <div className="space-y-2">
            <p className="font-mono-tabular text-[11px] uppercase tracking-[0.12em] text-[#F2F2F2]/60">
              {t(UI_COPY.saathi.oneTapLabel, lang)}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {ONE_TAP_QUESTIONS.map((q) => (
                <button
                  key={q.id}
                  type="button"
                  onClick={() => askQuestion(lang === 'en' ? q.en : q.hi)}
                  className="text-left px-3 py-2.5 rounded-md border border-white/10 bg-white/[0.03] hover:border-[#50E3C2] hover:bg-[#50E3C2]/10 text-xs sm:text-sm font-medium text-[#F2F2F2] transition-colors cursor-pointer"
                >
                  {lang === 'en' ? q.en : q.hi}
                </button>
              ))}
            </div>
          </div>

          <div
            aria-live="polite"
            className="rounded-md bg-[#111113] border border-white/10 p-4 space-y-3 max-h-[320px] overflow-y-auto"
          >
            {displayedMessages.map((msg) => (
              <motion.div
                key={msg.id}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[90%] rounded-lg px-4 py-3 text-sm space-y-2 ${
                    msg.sender === 'user'
                      ? 'bg-[#50E3C2] text-[#111113] font-semibold'
                      : 'bg-white/[0.05] border border-white/10 text-[#F2F2F2]'
                  }`}
                >
                  <p className="leading-relaxed">{msg.text}</p>
                  {msg.highlights && msg.highlights.length > 0 && (
                    <ul className="list-disc list-inside text-xs text-[#F2F2F2]/80 space-y-1 pt-1.5 border-t border-white/10">
                      {msg.highlights.map((h, i) => (
                        <li key={i}>{h}</li>
                      ))}
                    </ul>
                  )}
                  {msg.recommendedAction && (
                    <p className="text-xs font-semibold text-[#50E3C2]">{msg.recommendedAction}</p>
                  )}
                </div>
              </motion.div>
            ))}
          </div>

          <form onSubmit={handleFormSubmit} className="flex gap-2">
            <label htmlFor="saathi-input" className="sr-only">
              {t(UI_COPY.saathi.inputPlaceholder, lang)}
            </label>
            <input
              id="saathi-input"
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder={t(UI_COPY.saathi.inputPlaceholder, lang)}
              className="flex-1 px-3.5 py-2.5 text-sm bg-[#111113] border border-white/15 rounded-md text-[#F2F2F2] placeholder-[#F2F2F2]/45 focus-visible:outline-2 focus-visible:outline-[#50E3C2]"
            />
            <button
              type="submit"
              className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs sm:text-sm font-bold text-[#111113] bg-[#50E3C2] rounded-md hover:bg-[#6eead0] transition-colors shrink-0 cursor-pointer"
            >
              <Send className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{t(UI_COPY.saathi.askBtn, lang)}</span>
            </button>
          </form>
        </div>

        {/* 2-Minute Eco-Quiz */}
        <div
          id="quiz"
          className="lg:col-span-5 bg-white/[0.03] border border-white/10 rounded-lg p-5 space-y-4"
        >
          <div className="flex items-start justify-between gap-3 pb-3 border-b border-white/10">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <HelpCircle className="w-5 h-5 text-[#50E3C2] shrink-0" aria-hidden="true" />
                <h3 className="font-display font-bold text-base text-[#F2F2F2]">
                  {t(UI_COPY.saathi.quizTitle, lang)}
                </h3>
              </div>
              <p className="text-xs text-[#F2F2F2]/65">{t(UI_COPY.saathi.quizDesc, lang)}</p>
            </div>
            {!quizFinished && (
              <span className="font-mono-tabular text-xs font-bold text-[#50E3C2] shrink-0">
                {quizIndex + 1} / {ECO_QUIZ_QUESTIONS.length}
              </span>
            )}
          </div>

          {quizFinished ? (
            <div className="rounded-md bg-[#50E3C2]/10 border border-[#50E3C2]/35 p-5 text-center space-y-4">
              <Award className="w-10 h-10 mx-auto text-[#50E3C2]" aria-hidden="true" />
              <div className="space-y-1">
                <p className="font-display text-xl font-extrabold text-[#F2F2F2]">
                  {lang === 'en'
                    ? `Score: ${score} / ${ECO_QUIZ_QUESTIONS.length}`
                    : `स्कोर: ${score} / ${ECO_QUIZ_QUESTIONS.length}`}
                </p>
                <p className="text-xs sm:text-sm text-[#F2F2F2]/80">
                  {lang === 'en'
                    ? 'Bonus Narmada Seva Points added to your Guardian profile.'
                    : 'आपके नर्मदा प्रहरी प्रोफ़ाइल में बोनस सेवा अंक जोड़े गए।'}
                </p>
              </div>
              <button
                type="button"
                onClick={handleRestartQuiz}
                className="inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-bold text-[#111113] bg-[#50E3C2] rounded-md hover:bg-[#6eead0] cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" aria-hidden="true" />
                <span>{t(UI_COPY.saathi.retakeQuiz, lang)}</span>
              </button>
            </div>
          ) : (
            <motion.div
              key={currentQuestion.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
              className="space-y-3.5"
            >
              <p className="font-semibold text-sm sm:text-base text-[#F2F2F2] leading-snug">
                {t(currentQuestion.question, lang)}
              </p>

              <div className="space-y-2">
                {currentQuestion.options.map((opt, idx) => {
                  const isAnswered = selectedOption !== null;
                  const isChosen = selectedOption === idx;
                  const isCorrect = idx === currentQuestion.correctIndex;

                  let btnClass =
                    'bg-white/[0.03] border-white/15 text-[#F2F2F2] hover:border-[#50E3C2]';
                  if (isAnswered) {
                    if (isCorrect) {
                      btnClass =
                        'bg-[#50E3C2]/15 border-[#50E3C2] text-[#50E3C2] font-semibold';
                    } else if (isChosen && !isCorrect) {
                      btnClass = 'bg-red-500/15 border-red-400/50 text-red-300';
                    } else {
                      btnClass = 'bg-white/[0.02] border-white/10 text-[#F2F2F2]/45';
                    }
                  }

                  return (
                    <button
                      key={idx}
                      type="button"
                      disabled={isAnswered}
                      onClick={() => handleSelectQuizOption(idx)}
                      className={`w-full text-left px-3.5 py-2.5 rounded-md border text-xs sm:text-sm transition-colors flex items-center justify-between gap-3 cursor-pointer disabled:cursor-default ${btnClass}`}
                    >
                      <span>{t(opt, lang)}</span>
                      {isAnswered && isCorrect && (
                        <CheckCircle2 className="w-4 h-4 text-[#50E3C2] shrink-0" aria-hidden="true" />
                      )}
                      {isAnswered && isChosen && !isCorrect && (
                        <XCircle className="w-4 h-4 text-red-400 shrink-0" aria-hidden="true" />
                      )}
                    </button>
                  );
                })}
              </div>

              {selectedOption !== null && (
                <div className="rounded-md bg-[#111113] border border-white/15 p-3.5 space-y-3">
                  <p className="text-xs text-[#F2F2F2]/80 leading-relaxed">
                    {t(currentQuestion.explanation, lang)}
                  </p>
                  <button
                    type="button"
                    onClick={handleNextQuizStep}
                    className="w-full py-2 px-4 text-xs sm:text-sm font-bold text-[#111113] bg-[#50E3C2] rounded-md hover:bg-[#6eead0] cursor-pointer"
                  >
                    {quizIndex < ECO_QUIZ_QUESTIONS.length - 1
                      ? t(UI_COPY.saathi.nextQuestion, lang)
                      : t(UI_COPY.saathi.finishQuiz, lang)}
                  </button>
                </div>
              )}
            </motion.div>
          )}
        </div>
      </div>
    </section>
  );
};
