import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  CheckCircle2, 
  XCircle, 
  RotateCcw, 
  Send, 
  Clock, 
  MapPin, 
  Zap,
  ChevronRight,
  Trophy,
  AlertCircle
} from 'lucide-react';
import { questions, Question } from './data/questions';

export default function App() {
  const [userAnswers, setUserAnswers] = useState<Record<number, string>>({});
  const [submitted, setSubmitted] = useState(false);
  const [activeTab, setActiveTab] = useState<string>("Thời gian");

  const sections = ["Thời gian", "Địa điểm", "Phương thức, Nguyên nhân, Mục đích"];

  const handleInputChange = (id: number, value: string) => {
    if (submitted) return;
    setUserAnswers(prev => ({ ...prev, [id]: value }));
  };

  const checkAnswer = (question: Question) => {
    const userAnswer = (userAnswers[question.id] || "").trim().toLowerCase();
    return question.answers.some(ans => ans.toLowerCase() === userAnswer);
  };

  const score = useMemo(() => {
    const correctCount = questions.filter(q => checkAnswer(q)).length;
    return (10 * correctCount / questions.length).toFixed(1);
  }, [submitted, userAnswers]);

  const correctCount = useMemo(() => {
    return questions.filter(q => checkAnswer(q)).length;
  }, [submitted, userAnswers]);

  const resetQuiz = () => {
    setUserAnswers({});
    setSubmitted(false);
    setActiveTab("Thời gian");
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const filteredQuestions = questions.filter(q => q.section === activeTab);

  const progress = (Object.keys(userAnswers).length / questions.length) * 100;

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-900 font-sans pb-20">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200">
        <div className="max-w-4xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-indigo-600 p-2 rounded-lg">
              <Zap className="w-5 h-5 text-white" />
            </div>
            <h1 className="text-xl font-bold tracking-tight text-slate-800">Preposition Master</h1>
          </div>
          
          <div className="flex items-center gap-4">
            {!submitted ? (
              <div className="hidden sm:flex items-center gap-2 text-sm font-medium text-slate-500">
                <span>Tiến độ:</span>
                <div className="w-32 h-2 bg-slate-200 rounded-full overflow-hidden">
                  <motion.div 
                    className="h-full bg-indigo-500"
                    initial={{ width: 0 }}
                    animate={{ width: `${progress}%` }}
                  />
                </div>
                <span className="min-w-[3rem] text-right">{Math.round(progress)}%</span>
              </div>
            ) : (
              <div className="flex items-center gap-2 px-3 py-1 bg-indigo-50 text-indigo-700 rounded-full font-bold">
                <Trophy className="w-4 h-4" />
                <span>{score}/10</span>
              </div>
            )}
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 pt-8">
        {/* Intro Card */}
        {!submitted && (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-8 p-6 bg-indigo-600 rounded-2xl text-white shadow-xl shadow-indigo-200 relative overflow-hidden"
          >
            <div className="relative z-10">
              <h2 className="text-2xl font-bold mb-2">Kiểm tra kiến thức Giới từ</h2>
              <p className="text-indigo-100 opacity-90 max-w-2xl">
                Hoàn thành 100 câu hỏi về giới từ Thời gian, Địa điểm và Phương thức. 
                Hệ thống sẽ chấm điểm theo thang điểm 10 dựa trên độ chính xác của bạn.
              </p>
            </div>
            <Zap className="absolute -right-8 -bottom-8 w-48 h-48 text-white/10 rotate-12" />
          </motion.div>
        )}

        {/* Results Banner */}
        <AnimatePresence>
          {submitted && (
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="mb-8 p-8 bg-white border-2 border-indigo-100 rounded-3xl shadow-2xl text-center"
            >
              <div className="inline-flex items-center justify-center w-20 h-20 bg-indigo-100 rounded-full mb-4">
                <Trophy className="w-10 h-10 text-indigo-600" />
              </div>
              <h2 className="text-3xl font-black text-slate-800 mb-2">Kết quả của bạn</h2>
              <div className="text-6xl font-black text-indigo-600 mb-4">{score}</div>
              <p className="text-slate-500 mb-6">
                Bạn đã trả lời đúng <span className="font-bold text-slate-800">{correctCount}</span> trên <span className="font-bold text-slate-800">100</span> câu hỏi.
              </p>
              <button 
                onClick={resetQuiz}
                className="inline-flex items-center gap-2 px-6 py-3 bg-slate-800 text-white rounded-xl font-bold hover:bg-slate-900 transition-colors"
              >
                <RotateCcw className="w-5 h-5" />
                Làm lại từ đầu
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Tabs */}
        <div className="flex flex-wrap gap-2 mb-6 p-1 bg-slate-100 rounded-xl">
          {sections.map(section => (
            <button
              key={section}
              onClick={() => setActiveTab(section)}
              className={`flex-1 min-w-[120px] px-4 py-2.5 rounded-lg text-sm font-bold transition-all ${
                activeTab === section 
                  ? "bg-white text-indigo-600 shadow-sm" 
                  : "text-slate-500 hover:text-slate-700"
              }`}
            >
              <div className="flex items-center justify-center gap-2">
                {section === "Thời gian" && <Clock className="w-4 h-4" />}
                {section === "Địa điểm" && <MapPin className="w-4 h-4" />}
                {section === "Phương thức, Nguyên nhân, Mục đích" && <Zap className="w-4 h-4" />}
                <span>{section}</span>
              </div>
            </button>
          ))}
        </div>

        {/* Questions List */}
        <div className="space-y-4">
          {filteredQuestions.map((q, index) => {
            const isCorrect = submitted ? checkAnswer(q) : null;
            const hasValue = !!userAnswers[q.id];

            return (
              <motion.div 
                layout
                key={q.id}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.02 }}
                className={`group p-5 rounded-2xl border transition-all ${
                  submitted 
                    ? isCorrect 
                      ? "bg-emerald-50 border-emerald-200" 
                      : "bg-rose-50 border-rose-200"
                    : "bg-white border-slate-200 hover:border-indigo-200 hover:shadow-md"
                }`}
              >
                <div className="flex gap-4">
                  <span className="flex-shrink-0 w-8 h-8 flex items-center justify-center bg-slate-100 rounded-lg text-xs font-bold text-slate-500 group-hover:bg-indigo-100 group-hover:text-indigo-600 transition-colors">
                    {q.id}
                  </span>
                  
                  <div className="flex-grow">
                    <p className="text-slate-700 font-medium leading-relaxed mb-3">
                      {q.text.split('___').map((part, i, arr) => (
                        <React.Fragment key={i}>
                          {part}
                          {i < arr.length - 1 && (
                            <span className="inline-block mx-1">
                              <input
                                type="text"
                                value={userAnswers[q.id] || ""}
                                onChange={(e) => handleInputChange(q.id, e.target.value)}
                                disabled={submitted}
                                placeholder="..."
                                className={`w-24 px-2 py-1 text-center border-b-2 outline-none transition-all font-bold ${
                                  submitted
                                    ? isCorrect
                                      ? "border-emerald-500 text-emerald-700 bg-transparent"
                                      : "border-rose-500 text-rose-700 bg-transparent"
                                    : hasValue
                                      ? "border-indigo-500 text-indigo-700"
                                      : "border-slate-300 focus:border-indigo-500"
                                }`}
                              />
                            </span>
                          )}
                        </React.Fragment>
                      ))}
                    </p>

                    {submitted && (
                      <div className="flex items-center gap-2 mt-2">
                        {isCorrect ? (
                          <div className="flex items-center gap-1.5 text-emerald-600 text-sm font-bold">
                            <CheckCircle2 className="w-4 h-4" />
                            <span>Chính xác</span>
                          </div>
                        ) : (
                          <div className="flex items-center gap-1.5 text-rose-600 text-sm font-bold">
                            <XCircle className="w-4 h-4" />
                            <span>Chưa đúng</span>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Submit Section */}
        {!submitted && (
          <div className="mt-12 flex flex-col items-center gap-4">
            <div className="flex items-center gap-2 text-slate-500 text-sm">
              <AlertCircle className="w-4 h-4" />
              <span>Hãy chắc chắn bạn đã điền hết các câu hỏi trước khi nộp bài.</span>
            </div>
            <button
              onClick={() => {
                setSubmitted(true);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="group relative flex items-center gap-3 px-10 py-4 bg-indigo-600 text-white rounded-2xl font-black text-lg shadow-xl shadow-indigo-200 hover:bg-indigo-700 hover:-translate-y-1 active:translate-y-0 transition-all"
            >
              <Send className="w-6 h-6 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              Nộp bài & Chấm điểm
            </button>
          </div>
        )}

        {/* Footer Info */}
        <footer className="mt-20 py-8 border-t border-slate-200 text-center">
          <p className="text-slate-400 text-sm italic">
            "Practice makes perfect. Keep learning!"
          </p>
        </footer>
      </main>

      {/* Mobile Navigation Hint */}
      {!submitted && (
        <div className="fixed bottom-6 right-6 sm:hidden">
          <div className="bg-white p-3 rounded-full shadow-2xl border border-slate-100 flex items-center gap-2">
            <div className="w-10 h-10 rounded-full bg-indigo-600 flex items-center justify-center text-white font-bold text-xs">
              {Math.round(progress)}%
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
