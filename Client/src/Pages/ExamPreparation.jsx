import React, { useState, useEffect } from 'react';
import MainNav from '../components/MainNav';
import Footer from '../components/Footer';
import {
  GraduationCap,
  CheckCircle2,
  XCircle,
  ExternalLink,
  Award,
  RotateCcw,
  BookOpen,
  PlayCircle,
} from 'lucide-react';

const examData = {
  IELTS: {
    description:
      'IELTS (International English Language Testing System) measures English proficiency across Listening, Reading, Writing, and Speaking for study, work, and PR.',
    targetScore: 'Band 7.0 – 8.5 (CLB 9+)',
    tips: [
      'Skim headings first in Academic Reading before scanning for keywords.',
      'Use complex clauses and cohesive linkers in Writing Task 2.',
      'Listen carefully for distractors and self-corrections in Part 1 & 3.',
      'Speak fluently in Part 2 using a 60-second structured story arc.',
    ],
    resources: [
      { name: 'IELTS Official Portal', url: 'https://www.ielts.org' },
      { name: 'IELTS Liz Lessons', url: 'https://ieltsliz.com' },
      { name: 'Cambridge Practice Tests', url: 'https://www.cambridgeenglish.org' },
    ],
    quiz: [
      {
        q: 'In IELTS Academic Writing Task 2, what is the minimum recommended word count?',
        options: ['150 words', '200 words', '250 words', '350 words'],
        answer: 2,
        explanation: 'Task 2 requires at least 250 words; Task 1 requires at least 150 words.',
      },
      {
        q: 'Which IELTS score profile corresponds to Canadian CLB 9 (Express Entry high points)?',
        options: ['L:7, R:7, W:7, S:7', 'L:8.0, R:7.0, W:7.0, S:7.0', 'L:6.5, R:6.5, W:6.5, S:6.5', 'L:7.5, R:6.5, W:6.5, S:6.5'],
        answer: 1,
        explanation: 'CLB 9 requires Listening 8.0 and Reading/Writing/Speaking 7.0 each.',
      },
      {
        q: 'In IELTS Reading, what is the difference between FALSE and NOT GIVEN?',
        options: [
          'They mean the exact same thing',
          'FALSE contradicts the passage; NOT GIVEN is not mentioned',
          'NOT GIVEN means the author disagrees',
          'FALSE is used only for numbers',
        ],
        answer: 1,
        explanation: 'FALSE means the text directly contradicts the statement; NOT GIVEN means there is no evidence either way.',
      },
      {
        q: 'How long is the IELTS Speaking Part 2 individual long-turn monologue?',
        options: ['30 seconds', '1–2 minutes', '4–5 minutes', '8 minutes'],
        answer: 1,
        explanation: 'You get 1 minute to prepare notes and speak for 1 to 2 minutes on the cue card.',
      },
    ],
  },
  PTE: {
    description:
      'PTE Academic is a computer-based, AI-scored English test widely accepted for Australian SkillSelect PR, UK visas, and Canadian SDS/Express Entry.',
    targetScore: '65 – 79+ (Superior English)',
    tips: [
      'Maintain steady speaking pace and clarity; avoid long pauses (>3 seconds).',
      'Master Write From Dictation — it contributes heavily to both Listening and Writing.',
      'Use structured templates for Describe Image and Essay tasks.',
      'Manage Reading & Writing Fill in the Blanks with collocation practice.',
    ],
    resources: [
      { name: 'Pearson PTE Official', url: 'https://www.pearsonpte.com' },
      { name: 'E2 PTE Coaching', url: 'https://www.e2language.com' },
      { name: 'PTE Tutorials', url: 'https://ptetutorials.com' },
    ],
    quiz: [
      {
        q: 'Which PTE Academic score equals IELTS 8.0+ (20 Superior English points in Australia)?',
        options: ['50+', '65+', '73+', '79+'],
        answer: 3,
        explanation: 'PTE 79+ in all four communicative skills earns the maximum 20 points for Superior English in Australia.',
      },
      {
        q: 'In PTE Speaking, what happens if your microphone stays silent for more than 3 seconds?',
        options: [
          'Nothing happens',
          'The microphone automatically stops recording',
          'You get extra prep time',
          'The question resets',
        ],
        answer: 1,
        explanation: 'PTE automatically closes the mic after 3 seconds of continuous silence.',
      },
      {
        q: 'Which high-weight PTE task affects both Listening and Writing scores?',
        options: ['Read Aloud', 'Write From Dictation', 'Re-order Paragraphs', 'Answer Short Question'],
        answer: 1,
        explanation: 'Write From Dictation carries critical marks toward both Listening and Writing.',
      },
      {
        q: 'What is the maximum score scale in PTE Academic?',
        options: ['0–9', '10–90', '0–120', '100–990'],
        answer: 1,
        explanation: 'PTE Academic uses the Global Scale of English from 10 to 90.',
      },
    ],
  },
  TOEFL: {
    description:
      'TOEFL iBT evaluates academic English across Reading, Listening, Speaking, and Writing for U.S., Canadian, UK, and Australian university admissions.',
    targetScore: '95 – 115 / 120',
    tips: [
      'Take structured shorthand notes during Listening & Integrated Speaking.',
      'Practice Writing for an Academic Discussion within the 10-minute timer.',
      'Synthesize reading + lecture points clearly without personal opinion in Integrated tasks.',
      'Familiarize yourself with academic vocabulary in science and humanities.',
    ],
    resources: [
      { name: 'ETS TOEFL Official', url: 'https://www.ets.org/toefl' },
      { name: 'Notefull TOEFL', url: 'https://www.notefull.com' },
      { name: 'Magoosh TOEFL Blog', url: 'https://magoosh.com/toefl' },
    ],
    quiz: [
      {
        q: 'What is the total maximum score on the TOEFL iBT exam?',
        options: ['90', '100', '120', '160'],
        answer: 2,
        explanation: 'Each of the 4 sections is scored 0–30, giving a total maximum of 120.',
      },
      {
        q: 'In TOEFL Writing for an Academic Discussion, how much time do you have?',
        options: ['10 minutes', '20 minutes', '30 minutes', '45 minutes'],
        answer: 0,
        explanation: 'The Academic Discussion task gives 10 minutes to read prompts and write a concise response.',
      },
      {
        q: 'In Integrated Speaking Task 2/3, should you include your personal opinion?',
        options: [
          'Yes, focus mainly on your own life',
          'No, accurately summarize the reading and lecture points',
          'Only if you disagree with the professor',
          'Yes, for at least 50% of the response',
        ],
        answer: 1,
        explanation: 'Integrated tasks test your ability to synthesize source materials objectively.',
      },
      {
        q: 'What TOEFL iBT score is typically competitive for top U.S. Master’s programs?',
        options: ['60+', '75+', '100+', '45+'],
        answer: 2,
        explanation: 'Most top-tier U.S. and Russell Group universities look for 95–100+.',
      },
    ],
  },
};

const ExamPreparation = () => {
  const [activeExam, setActiveExam] = useState('IELTS');
  const [practiceMode, setPracticeMode] = useState(false);
  const [answers, setAnswers] = useState({});
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const current = examData[activeExam];
  const quiz = current.quiz;

  const switchExam = (exam) => {
    setActiveExam(exam);
    setAnswers({});
    setSubmitted(false);
  };

  const correctCount = quiz.reduce(
    (acc, q, idx) => (answers[idx] === q.answer ? acc + 1 : acc),
    0
  );

  const estimatedResult = () => {
    const ratio = correctCount / quiz.length;
    if (activeExam === 'IELTS') {
      return ratio === 1 ? 'Band 8.5 Ready' : ratio >= 0.75 ? 'Band 7.5 Ready' : ratio >= 0.5 ? 'Band 6.5' : 'Band 5.5 (Review Strategy)';
    }
    if (activeExam === 'PTE') {
      return ratio === 1 ? 'PTE 84+ Ready' : ratio >= 0.75 ? 'PTE 73+' : ratio >= 0.5 ? 'PTE 62' : 'PTE 50 (Keep Practicing)';
    }
    return ratio === 1 ? 'TOEFL 112+ Ready' : ratio >= 0.75 ? 'TOEFL 100+' : ratio >= 0.5 ? 'TOEFL 85' : 'TOEFL 70';
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F5]">
      <MainNav />

      <main className="flex-grow max-w-5xl w-full mx-auto px-4 sm:px-6 pt-28 pb-16">
        <div className="bg-white rounded-3xl shadow-2xl border border-[#D4AF37]/40 overflow-hidden">
          {/* Header */}
          <div className="royal-gradient p-7 sm:p-10 text-white text-center">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-white/10 border border-[#D4AF37]/40 text-[#F3D97D] text-xs font-bold uppercase tracking-widest mb-3">
              <GraduationCap className="w-3.5 h-3.5" /> Interactive Language Studio
            </span>
            <h1 className="text-2xl sm:text-4xl font-bold">
              IELTS, PTE & TOEFL Coaching Studio
            </h1>
            <p className="text-sm text-slate-300 mt-2 max-w-2xl mx-auto">
              Switch between official prep strategies and our live scored diagnostic practice test.
            </p>

            {/* Exam Tabs */}
            <div className="flex flex-wrap justify-center gap-3 mt-6">
              {Object.keys(examData).map((exam) => (
                <button
                  key={exam}
                  onClick={() => switchExam(exam)}
                  className={`px-6 py-2.5 rounded-xl text-sm font-bold transition cursor-pointer ${
                    activeExam === exam
                      ? 'royal-gold-gradient text-[#071327] shadow-lg'
                      : 'bg-white/10 text-slate-200 hover:bg-white/20'
                  }`}
                >
                  {exam}
                </button>
              ))}
            </div>
          </div>

          {/* Mode Toggle */}
          <div className="px-6 sm:px-10 pt-6 flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 pb-4">
            <div className="flex gap-2">
              <button
                onClick={() => setPracticeMode(false)}
                className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 cursor-pointer transition ${
                  !practiceMode
                    ? 'bg-[#0B1D3A] text-[#F3D97D]'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                <BookOpen className="w-3.5 h-3.5" /> Study Guide & Resources
              </button>
              <button
                onClick={() => setPracticeMode(true)}
                className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 cursor-pointer transition ${
                  practiceMode
                    ? 'bg-[#9E1B24] text-white'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                <PlayCircle className="w-3.5 h-3.5" /> Interactive Practice Test
              </button>
            </div>
            <span className="text-xs font-bold text-[#9E1B24] bg-rose-50 px-3 py-1 rounded-full">
              Target: {current.targetScore}
            </span>
          </div>

          <div className="p-6 sm:p-10">
            {!practiceMode ? (
              <div className="space-y-8">
                <p className="text-slate-700 text-base leading-relaxed">{current.description}</p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="p-6 rounded-2xl bg-[#FAF8F5] border border-[#D4AF37]/30">
                    <h3 className="text-lg font-bold text-[#0B1D3A] mb-3 font-editorial">
                      High-Scoring Tactics
                    </h3>
                    <ul className="space-y-2.5 text-sm text-slate-700">
                      {current.tips.map((tip, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                          <span>{tip}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="p-6 rounded-2xl bg-[#FAF8F5] border border-[#D4AF37]/30">
                    <h3 className="text-lg font-bold text-[#0B1D3A] mb-3 font-editorial">
                      Curated Official Resources
                    </h3>
                    <ul className="space-y-3">
                      {current.resources.map((res, idx) => (
                        <li key={idx}>
                          <a
                            href={res.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center justify-between p-3 rounded-xl bg-white border border-slate-200 hover:border-[#D4AF37] text-sm font-semibold text-[#0B1D3A] transition"
                          >
                            <span>{res.name}</span>
                            <ExternalLink className="w-4 h-4 text-[#9E1B24]" />
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="text-center pt-2">
                  <button
                    onClick={() => setPracticeMode(true)}
                    className="px-8 py-3.5 rounded-xl royal-gradient text-[#F3D97D] font-bold text-sm hover:brightness-110 transition shadow-lg cursor-pointer inline-flex items-center gap-2"
                  >
                    <PlayCircle className="w-4 h-4" /> Launch {activeExam} Diagnostic Test
                  </button>
                </div>
              </div>
            ) : (
              <div className="space-y-6">
                {submitted && (
                  <div className="royal-gradient text-white rounded-2xl p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border border-[#D4AF37]/50">
                    <div className="flex items-center gap-4">
                      <Award className="w-10 h-10 text-[#D4AF37] shrink-0" />
                      <div>
                        <p className="text-xs uppercase tracking-widest text-[#F3D97D]">Diagnostic Result</p>
                        <h3 className="text-xl font-bold">
                          {correctCount} / {quiz.length} Correct — {estimatedResult()}
                        </h3>
                      </div>
                    </div>
                    <button
                      onClick={() => {
                        setAnswers({});
                        setSubmitted(false);
                      }}
                      className="px-4 py-2 rounded-xl bg-white/15 hover:bg-white/25 text-xs font-bold flex items-center gap-1.5 cursor-pointer self-start sm:self-center"
                    >
                      <RotateCcw className="w-3.5 h-3.5" /> Retake Test
                    </button>
                  </div>
                )}

                {quiz.map((item, qIdx) => (
                  <div
                    key={qIdx}
                    className="p-5 rounded-2xl bg-[#FAF8F5] border border-slate-200 space-y-3"
                  >
                    <p className="font-bold text-[#0B1D3A] text-sm sm:text-base">
                      Q{qIdx + 1}. {item.q}
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {item.options.map((opt, oIdx) => {
                        const chosen = answers[qIdx] === oIdx;
                        const isCorrect = item.answer === oIdx;
                        let style =
                          'bg-white border-slate-200 text-slate-700 hover:border-[#D4AF37]';
                        if (submitted) {
                          if (isCorrect) style = 'bg-emerald-50 border-emerald-500 text-emerald-900 font-semibold';
                          else if (chosen) style = 'bg-rose-50 border-rose-400 text-rose-800';
                        } else if (chosen) {
                          style = 'bg-[#0B1D3A] border-[#D4AF37] text-[#F3D97D] font-semibold';
                        }
                        return (
                          <button
                            key={oIdx}
                            disabled={submitted}
                            onClick={() => setAnswers((prev) => ({ ...prev, [qIdx]: oIdx }))}
                            className={`p-3 rounded-xl border text-left text-xs sm:text-sm transition flex items-center justify-between cursor-pointer ${style}`}
                          >
                            <span>{opt}</span>
                            {submitted && isCorrect && <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />}
                            {submitted && chosen && !isCorrect && <XCircle className="w-4 h-4 text-rose-500 shrink-0" />}
                          </button>
                        );
                      })}
                    </div>
                    {submitted && (
                      <p className="text-xs text-slate-600 bg-white p-3 rounded-xl border border-slate-200">
                        <strong>Explanation:</strong> {item.explanation}
                      </p>
                    )}
                  </div>
                ))}

                {!submitted && (
                  <div className="flex justify-end">
                    <button
                      onClick={() => setSubmitted(true)}
                      disabled={Object.keys(answers).length < quiz.length}
                      className="px-7 py-3 rounded-xl bg-[#9E1B24] text-white font-bold text-sm hover:brightness-110 transition cursor-pointer disabled:opacity-45"
                    >
                      Submit & View Band Estimate ({Object.keys(answers).length}/{quiz.length})
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default ExamPreparation;
