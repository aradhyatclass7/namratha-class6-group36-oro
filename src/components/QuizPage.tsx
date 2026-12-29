import React, { useEffect, useState } from 'react';
import { AlertTriangle, ArrowRight, CheckCircle2, RotateCcw, Trophy, XCircle } from 'lucide-react';
import { QUIZ_QUESTIONS, SAFETY_DRILL_SCENARIOS } from '../data/quizData';

type QuizTab = 'quiz' | 'drill';

const BEST_SCORE_KEY = 'road-safety-heroes-best-score';

function getPerformanceMessage(score: number, total: number): { rank: string; message: string } {
  const ratio = score / total;
  if (ratio === 1) {
    return {
      rank: 'Gold Road Safety Champion',
      message: 'Amazing work! You answered every question right. You are ready to lead by example on every Indian road.',
    };
  }
  if (ratio >= 0.8) {
    return {
      rank: 'Senior Road Hero',
      message: 'Fantastic job! You know your traffic lights, crossings, helmets, and road signs very well.',
    };
  }
  if (ratio >= 0.5) {
    return {
      rank: 'Rising Road Hero',
      message: 'Good effort! Check the explanations below for the questions you missed and try once more for a top score.',
    };
  }
  return {
    rank: 'Safety Learner',
    message: 'Every hero starts by learning. Review the road signs page and replay the quiz to build strong habits.',
  };
}

export const QuizPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<QuizTab>('quiz');

  // Quiz state
  const [qIndex, setQIndex] = useState<number>(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [answers, setAnswers] = useState<number[]>([]);
  const [quizFinished, setQuizFinished] = useState<boolean>(false);
  const [bestScore, setBestScore] = useState<number | null>(null);

  // Safety Drill state
  const [drillIndex, setDrillIndex] = useState<number>(0);
  const [drillChoice, setDrillChoice] = useState<number | null>(null);
  const [drillSafeCount, setDrillSafeCount] = useState<number>(0);
  const [drillFinished, setDrillFinished] = useState<boolean>(false);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(BEST_SCORE_KEY);
      if (saved !== null) {
        const parsed = Number(saved);
        if (!Number.isNaN(parsed)) setBestScore(parsed);
      }
    } catch {
      // Ignore storage access errors
    }
  }, []);

  const currentQuestion = QUIZ_QUESTIONS[qIndex];
  const score = answers.reduce(
    (sum, chosen, idx) => sum + (chosen === QUIZ_QUESTIONS[idx].correctIndex ? 1 : 0),
    0
  );

  const handleSelectOption = (optionIdx: number) => {
    if (selectedOption !== null) return;
    setSelectedOption(optionIdx);
    setAnswers((prev) => {
      const next = [...prev];
      next[qIndex] = optionIdx;
      return next;
    });
  };

  const handleNextQuestion = () => {
    if (qIndex + 1 >= QUIZ_QUESTIONS.length) {
      const finalScore = answers.reduce(
        (sum, chosen, idx) => sum + (chosen === QUIZ_QUESTIONS[idx].correctIndex ? 1 : 0),
        0
      );
      if (bestScore === null || finalScore > bestScore) {
        setBestScore(finalScore);
        try {
          window.localStorage.setItem(BEST_SCORE_KEY, String(finalScore));
        } catch {
          // Ignore storage access errors
        }
      }
      setQuizFinished(true);
    } else {
      setQIndex((prev) => prev + 1);
      setSelectedOption(null);
    }
  };

  const handleRestartQuiz = () => {
    setQIndex(0);
    setSelectedOption(null);
    setAnswers([]);
    setQuizFinished(false);
  };

  // Drill handlers
  const currentDrill = SAFETY_DRILL_SCENARIOS[drillIndex];

  const handleSelectDrillChoice = (choiceIdx: number) => {
    if (drillChoice !== null) return;
    setDrillChoice(choiceIdx);
    if (currentDrill.choices[choiceIdx].verdict === 'safe') {
      setDrillSafeCount((c) => c + 1);
    }
  };

  const handleNextDrill = () => {
    if (drillIndex + 1 >= SAFETY_DRILL_SCENARIOS.length) {
      setDrillFinished(true);
    } else {
      setDrillIndex((prev) => prev + 1);
      setDrillChoice(null);
    }
  };

  const handleRestartDrill = () => {
    setDrillIndex(0);
    setDrillChoice(null);
    setDrillSafeCount(0);
    setDrillFinished(false);
  };

  const performance = getPerformanceMessage(score, QUIZ_QUESTIONS.length);

  return (
    <div className="max-w-[1000px] mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-mono font-semibold text-slate-600">
            Practice &amp; Self-Check · Class 6
          </p>
          <h1 className="mt-2 text-3xl sm:text-5xl font-extrabold text-[#161d24] tracking-tight">
            Quiz &amp; Safety Drill
          </h1>
        </div>
        {bestScore !== null && (
          <p className="text-sm text-slate-600 font-medium tabular-nums">
            Best quiz score: <span className="font-mono font-bold text-[#161d24]">{bestScore}/10</span>
          </p>
        )}
      </div>

      {/* Mode Switcher */}
      <div
        className="mt-7 inline-flex items-center gap-1 p-1 bg-slate-200/75 rounded-xl"
        role="tablist"
        aria-label="Choose quiz or safety drill"
      >
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'quiz'}
          onClick={() => setActiveTab('quiz')}
          className={`px-4 py-2 text-sm font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
            activeTab === 'quiz' ? 'bg-[#161d24] text-white' : 'text-slate-700 hover:bg-white/75'
          }`}
        >
          10-Question Quiz
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'drill'}
          onClick={() => setActiveTab('drill')}
          className={`px-4 py-2 text-sm font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
            activeTab === 'drill' ? 'bg-[#161d24] text-white' : 'text-slate-700 hover:bg-white/75'
          }`}
        >
          Interactive Safety Drill (4)
        </button>
      </div>

      {/* TAB 1: 10-QUESTION QUIZ */}
      {activeTab === 'quiz' && (
        <section className="mt-6">
          {!quizFinished ? (
            <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden">
              {/* Progress Bar Header */}
              <div className="px-6 py-4 border-b border-slate-200 bg-slate-50 flex flex-wrap items-center justify-between gap-3">
                <p className="text-sm font-semibold text-[#161d24] tabular-nums">
                  Question {qIndex + 1} of {QUIZ_QUESTIONS.length} · {currentQuestion.topic}
                </p>
                <p className="font-mono text-sm font-semibold text-slate-700 tabular-nums">
                  Score: {score} / {QUIZ_QUESTIONS.length}
                </p>
              </div>
              <div className="h-2 bg-slate-200">
                <div
                  className="h-full bg-[#f5b400] transition-all duration-300"
                  style={{ width: `${((qIndex + (selectedOption !== null ? 1 : 0)) / QUIZ_QUESTIONS.length) * 100}%` }}
                />
              </div>

              <div className="p-6 sm:p-8">
                <h2 className="text-2xl sm:text-3xl font-bold text-[#161d24] leading-snug">
                  {currentQuestion.question}
                </h2>

                <div className="mt-6 space-y-3">
                  {currentQuestion.options.map((option, idx) => {
                    const isAnswered = selectedOption !== null;
                    const isSelected = selectedOption === idx;
                    const isCorrect = idx === currentQuestion.correctIndex;

                    let styleClass =
                      'bg-white border-slate-300 text-[#161d24] hover:border-[#161d24] hover:bg-slate-50';
                    if (isAnswered) {
                      if (isCorrect) {
                        styleClass = 'bg-emerald-50 border-[#147d43] text-[#0f5132]';
                      } else if (isSelected && !isCorrect) {
                        styleClass = 'bg-red-50 border-[#d62828] text-[#842029]';
                      } else {
                        styleClass = 'bg-slate-50 border-slate-200 text-slate-500';
                      }
                    }

                    return (
                      <button
                        key={option}
                        type="button"
                        onClick={() => handleSelectOption(idx)}
                        disabled={isAnswered}
                        className={`w-full text-left px-5 py-4 rounded-xl border-2 transition-colors flex items-start justify-between gap-4 cursor-pointer disabled:cursor-default ${styleClass}`}
                      >
                        <div className="flex items-start gap-3">
                          <span className="font-mono text-sm font-semibold mt-0.5 shrink-0">
                            {String.fromCharCode(65 + idx)}.
                          </span>
                          <span className="text-sm sm:text-base font-medium leading-snug">
                            {option}
                          </span>
                        </div>
                        {isAnswered && isCorrect && (
                          <span className="inline-flex items-center gap-1 text-xs font-bold text-[#147d43] whitespace-nowrap shrink-0 mt-0.5">
                            <CheckCircle2 className="w-4 h-4" />
                            Correct
                          </span>
                        )}
                        {isAnswered && isSelected && !isCorrect && (
                          <span className="inline-flex items-center gap-1 text-xs font-bold text-[#d62828] whitespace-nowrap shrink-0 mt-0.5">
                            <XCircle className="w-4 h-4" />
                            Incorrect
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>

                {/* Instant Feedback Box */}
                {selectedOption !== null && (
                  <div
                    className={`mt-6 p-5 rounded-xl border ${
                      selectedOption === currentQuestion.correctIndex
                        ? 'bg-emerald-50 border-[#147d43]/40'
                        : 'bg-amber-50 border-[#d97706]/40'
                    }`}
                    role="status"
                  >
                    <p className="text-sm font-bold text-[#161d24]">
                      {selectedOption === currentQuestion.correctIndex
                        ? 'Great job — that is the safe choice!'
                        : 'Not quite — here is the safer rule:'}
                    </p>
                    <p className="mt-1.5 text-sm text-slate-800 leading-relaxed">
                      {currentQuestion.explanation}
                    </p>
                  </div>
                )}

                <div className="mt-6 flex items-center justify-between gap-4 pt-5 border-t border-slate-100">
                  <button
                    type="button"
                    onClick={handleRestartQuiz}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-600 hover:text-[#161d24] cursor-pointer"
                  >
                    <RotateCcw className="w-4 h-4" />
                    Restart Quiz
                  </button>

                  {selectedOption !== null && (
                    <button
                      type="button"
                      onClick={handleNextQuestion}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#161d24] text-white text-sm font-bold hover:bg-[#26313c] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      {qIndex + 1 === QUIZ_QUESTIONS.length ? 'See My Score' : 'Next Question'}
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </div>
            </div>
          ) : (
            /* Final Result View */
            <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden">
              <div className="bg-[#161d24] text-white p-8 sm:p-10 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
                <div>
                  <p className="inline-flex items-center gap-2 text-sm font-semibold text-[#f5b400]">
                    <Trophy className="w-4 h-4" />
                    {performance.rank}
                  </p>
                  <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold tabular-nums">
                    You scored {score} out of {QUIZ_QUESTIONS.length}
                  </h2>
                  <p className="mt-2 text-slate-300 text-sm sm:text-base max-w-xl leading-relaxed">
                    {performance.message}
                  </p>
                </div>
                <div className="flex flex-wrap gap-3 shrink-0">
                  <button
                    type="button"
                    onClick={handleRestartQuiz}
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#f5b400] text-[#161d24] text-sm font-bold hover:bg-[#e0a400] cursor-pointer whitespace-nowrap"
                  >
                    <RotateCcw className="w-4 h-4" />
                    Restart Quiz
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveTab('drill')}
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-white/25 text-white text-sm font-semibold hover:bg-white/10 cursor-pointer whitespace-nowrap"
                  >
                    Try Safety Drill
                  </button>
                </div>
              </div>

              {/* Answer Review List */}
              <div className="p-6 sm:p-8">
                <h3 className="text-lg font-bold text-[#161d24]">Review all 10 answers</h3>
                <div className="mt-4 divide-y divide-slate-200">
                  {QUIZ_QUESTIONS.map((q, idx) => {
                    const correct = answers[idx] === q.correctIndex;
                    return (
                      <div key={q.id} className="py-4 flex items-start gap-3">
                        <span className="mt-0.5 shrink-0">
                          {correct ? (
                            <CheckCircle2 className="w-5 h-5 text-[#147d43]" />
                          ) : (
                            <XCircle className="w-5 h-5 text-[#d62828]" />
                          )}
                        </span>
                        <div>
                          <p className="text-sm font-semibold text-[#161d24]">
                            {idx + 1}. {q.question}
                          </p>
                          <p className="mt-1 text-xs text-slate-600">
                            Right answer: <span className="font-semibold text-slate-900">{q.options[q.correctIndex]}</span>
                          </p>
                          <p className="mt-0.5 text-xs text-slate-500">{q.explanation}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}
        </section>
      )}

      {/* TAB 2: INTERACTIVE SAFETY DRILL */}
      {activeTab === 'drill' && (
        <section className="mt-6">
          {!drillFinished ? (
            <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden">
              <div className="px-6 py-4 border-b border-slate-200 bg-slate-50 flex flex-wrap items-center justify-between gap-3">
                <p className="text-sm font-semibold text-[#161d24] tabular-nums">
                  {currentDrill.title} · {drillIndex + 1} of {SAFETY_DRILL_SCENARIOS.length}
                </p>
                <p className="font-mono text-sm font-semibold text-slate-700 tabular-nums">
                  Safe choices: {drillSafeCount} / {SAFETY_DRILL_SCENARIOS.length}
                </p>
              </div>

              <div className="p-6 sm:p-8">
                <p className="text-xs font-mono font-semibold text-[#1652a8]">Road Situation</p>
                <h2 className="mt-1.5 text-2xl sm:text-3xl font-bold text-[#161d24] leading-snug">
                  {currentDrill.situation}
                </h2>
                <p className="mt-2 text-sm text-slate-600">
                  Pick the safest action to see what happens and why.
                </p>

                <div className="mt-6 space-y-3">
                  {currentDrill.choices.map((choice, idx) => {
                    const isPicked = drillChoice === idx;
                    const reveal = drillChoice !== null;

                    let cardStyle =
                      'bg-white border-slate-300 text-[#161d24] hover:border-[#161d24] hover:bg-slate-50';
                    if (reveal) {
                      if (choice.verdict === 'safe') {
                        cardStyle = 'bg-emerald-50 border-[#147d43] text-[#0f5132]';
                      } else if (isPicked && choice.verdict === 'risky') {
                        cardStyle = 'bg-amber-50 border-[#d97706] text-[#78350f]';
                      } else if (isPicked && choice.verdict === 'unsafe') {
                        cardStyle = 'bg-red-50 border-[#d62828] text-[#842029]';
                      } else {
                        cardStyle = 'bg-slate-50 border-slate-200 text-slate-500';
                      }
                    }

                    return (
                      <button
                        key={choice.label}
                        type="button"
                        onClick={() => handleSelectDrillChoice(idx)}
                        disabled={reveal}
                        className={`w-full text-left p-5 rounded-xl border-2 transition-colors cursor-pointer disabled:cursor-default ${cardStyle}`}
                      >
                        <div className="flex items-start justify-between gap-4">
                          <span className="text-sm sm:text-base font-medium leading-snug">
                            {choice.label}
                          </span>
                          {reveal && choice.verdict === 'safe' && (
                            <span className="inline-flex items-center gap-1 text-xs font-bold text-[#147d43] whitespace-nowrap shrink-0">
                              <CheckCircle2 className="w-4 h-4" />
                              Safest
                            </span>
                          )}
                          {reveal && isPicked && choice.verdict === 'risky' && (
                            <span className="inline-flex items-center gap-1 text-xs font-bold text-[#b45309] whitespace-nowrap shrink-0">
                              <AlertTriangle className="w-4 h-4" />
                              Risky
                            </span>
                          )}
                          {reveal && isPicked && choice.verdict === 'unsafe' && (
                            <span className="inline-flex items-center gap-1 text-xs font-bold text-[#d62828] whitespace-nowrap shrink-0">
                              <XCircle className="w-4 h-4" />
                              Unsafe
                            </span>
                          )}
                        </div>
                      </button>
                    );
                  })}
                </div>

                {drillChoice !== null && (
                  <div
                    className={`mt-6 p-5 rounded-xl border ${
                      currentDrill.choices[drillChoice].verdict === 'safe'
                        ? 'bg-emerald-50 border-[#147d43]/40'
                        : 'bg-amber-50 border-[#d97706]/40'
                    }`}
                    role="status"
                  >
                    <p className="text-sm font-bold text-[#161d24]">
                      Why:{' '}
                      {currentDrill.choices[drillChoice].verdict === 'safe'
                        ? 'Safest Action'
                        : currentDrill.choices[drillChoice].verdict === 'risky'
                          ? 'Risky Action'
                          : 'Unsafe Action'}
                    </p>
                    <p className="mt-1 text-sm text-slate-800 leading-relaxed">
                      {currentDrill.choices[drillChoice].feedback}
                    </p>
                  </div>
                )}

                <div className="mt-6 flex items-center justify-between pt-5 border-t border-slate-100">
                  <button
                    type="button"
                    onClick={handleRestartDrill}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-600 hover:text-[#161d24] cursor-pointer"
                  >
                    <RotateCcw className="w-4 h-4" />
                    Restart Drill
                  </button>
                  {drillChoice !== null && (
                    <button
                      type="button"
                      onClick={handleNextDrill}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#161d24] text-white text-sm font-bold hover:bg-[#26313c] cursor-pointer whitespace-nowrap"
                    >
                      {drillIndex + 1 === SAFETY_DRILL_SCENARIOS.length ? 'Finish Drill' : 'Next Situation'}
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </div>
            </div>
          ) : (
            <div className="bg-white border border-slate-200 rounded-2xl p-8 sm:p-10 text-center">
              <div className="w-14 h-14 mx-auto rounded-2xl bg-[#f5b400]/25 text-[#161d24] flex items-center justify-center">
                <Trophy className="w-7 h-7" />
              </div>
              <h2 className="mt-4 text-3xl font-extrabold text-[#161d24] tabular-nums">
                Safety Drill Complete: {drillSafeCount} of {SAFETY_DRILL_SCENARIOS.length} safest choices
              </h2>
              <p className="mt-2 text-base text-slate-700 max-w-lg mx-auto leading-relaxed">
                {drillSafeCount === SAFETY_DRILL_SCENARIOS.length
                  ? 'Excellent judgement! You made the smartest choice in every single road situation.'
                  : 'Nice practice! Replaying each drill helps your brain pick the safest move automatically on real roads.'}
              </p>
              <div className="mt-6 flex flex-wrap justify-center gap-3">
                <button
                  type="button"
                  onClick={handleRestartDrill}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#f5b400] text-[#161d24] text-sm font-bold hover:bg-[#e0a400] cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" />
                  Replay Safety Drill
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab('quiz')}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#161d24] text-white text-sm font-semibold hover:bg-[#26313c] cursor-pointer"
                >
                  Take the 10-Question Quiz
                </button>
              </div>
            </div>
          )}
        </section>
      )}
    </div>
  );
};
