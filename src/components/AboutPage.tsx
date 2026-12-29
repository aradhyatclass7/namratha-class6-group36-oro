import React, { useEffect, useState } from 'react';
import { Award, CheckSquare, Phone, Printer, RotateCcw, Square } from 'lucide-react';

const PLEDGE_KEY = 'road-safety-heroes-pledge';

const PLEDGE_ITEMS = [
  'I will always cross at a zebra crossing, foot overbridge, or subway after looking right, left, and right again.',
  'I will walk on the footpath — or on the right side facing traffic when there is no footpath.',
  'I will wear a buckled ISI-marked helmet every time I ride a bicycle or sit on a scooter or motorbike.',
  'I will fasten my seat belt on every car ride, whether in the front seat or the back seat.',
  'I will never use a mobile phone, play games, or push friends while crossing the road or boarding a bus.',
  'I will politely remind my family and friends to follow traffic lights, respect silence zones, and avoid speeding.',
];

const PROJECT_CREDITS = [
  {
    name: 'Research & Safety Content',
    contribution: 'Collected Indian road rules, real-life school examples, and emergency helpline numbers.',
  },
  {
    name: 'Traffic Signs & Visual Design',
    contribution: 'Designed the transit-inspired colour system, zebra patterns, and 18 Indian road sign cards.',
  },
  {
    name: 'Quiz & Safety Drill Design',
    contribution: 'Wrote the 10-question quiz, instant feedback messages, and 4 real-world safety situations.',
  },
  {
    name: 'Web Building & Testing',
    contribution: 'Connected every flip card, filter, traffic signal animation, and the hero pledge certificate.',
  },
];

interface SavedPledge {
  studentName: string;
  className: string;
  date: string;
}

export const AboutPage: React.FC = () => {
  const [checked, setChecked] = useState<boolean[]>(() => PLEDGE_ITEMS.map(() => false));
  const [studentName, setStudentName] = useState<string>('');
  const [className, setClassName] = useState<string>('Class 6');
  const [savedPledge, setSavedPledge] = useState<SavedPledge | null>(null);
  const [formError, setFormError] = useState<string>('');

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(PLEDGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as SavedPledge;
        if (parsed.studentName && parsed.date) {
          setSavedPledge(parsed);
          setChecked(PLEDGE_ITEMS.map(() => true));
        }
      }
    } catch {
      // Ignore storage access errors
    }
  }, []);

  const allChecked = checked.every(Boolean);

  const toggleItem = (idx: number) => {
    setChecked((prev) => prev.map((val, i) => (i === idx ? !val : val)));
    setFormError('');
  };

  const handleCheckAll = () => {
    setChecked(PLEDGE_ITEMS.map(() => true));
    setFormError('');
  };

  const handleSubmitPledge = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanName = studentName.trim();
    const cleanClass = className.trim() || 'Class 6';

    if (!allChecked) {
      setFormError('Please tick all 6 promises before signing your Road Safety Hero pledge.');
      return;
    }
    if (cleanName.length < 2) {
      setFormError('Please type your name so we can put it on your certificate.');
      return;
    }

    const record: SavedPledge = {
      studentName: cleanName,
      className: cleanClass,
      date: new Date().toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
      }),
    };
    setSavedPledge(record);
    setFormError('');
    try {
      window.localStorage.setItem(PLEDGE_KEY, JSON.stringify(record));
    } catch {
      // Ignore storage access errors
    }
  };

  const handleResetPledge = () => {
    setSavedPledge(null);
    setChecked(PLEDGE_ITEMS.map(() => false));
    setStudentName('');
    setFormError('');
    try {
      window.localStorage.removeItem(PLEDGE_KEY);
    } catch {
      // Ignore storage access errors
    }
  };

  return (
    <div className="max-w-[1100px] mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14">
      {/* Purpose Section */}
      <section className="max-w-3xl">
        <p className="text-xs font-mono font-semibold text-slate-600">About This Project</p>
        <h1 className="mt-2 text-3xl sm:text-5xl font-extrabold text-[#161d24] tracking-tight leading-tight">
          Why road safety education starts in Class 6
        </h1>
        <p className="mt-4 text-base sm:text-lg text-slate-700 leading-relaxed">
          Around Class 6, many students begin walking to school with friends, cycling to tuition, or boarding school buses on their own. Learning how Indian roads work at this age builds lifelong habits of patience, alertness, and care for everyone around us.
        </p>
        <p className="mt-3 text-base text-slate-700 leading-relaxed">
          Road Safety Heroes turns everyday rules into simple visual cards, a working traffic signal, real Indian road scenarios, and a pledge you can share at home and in your classroom.
        </p>
      </section>

      {/* Emergency Helplines Strip */}
      <section className="mt-10 py-6 border-y border-dashed border-slate-300 grid grid-cols-1 sm:grid-cols-3 gap-6">
        <div className="flex items-start gap-3">
          <Phone className="w-5 h-5 text-[#d62828] mt-1 shrink-0" />
          <div>
            <p className="font-mono text-2xl font-bold text-[#161d24] tabular-nums">112</p>
            <p className="text-sm font-semibold text-slate-800">National Emergency Helpline</p>
            <p className="text-xs text-slate-600">Single toll-free number across India</p>
          </div>
        </div>
        <div className="flex items-start gap-3">
          <Phone className="w-5 h-5 text-[#147d43] mt-1 shrink-0" />
          <div>
            <p className="font-mono text-2xl font-bold text-[#161d24] tabular-nums">108</p>
            <p className="text-sm font-semibold text-slate-800">Ambulance Service</p>
            <p className="text-xs text-slate-600">Medical help for road injuries</p>
          </div>
        </div>
        <div className="flex items-start gap-3">
          <Phone className="w-5 h-5 text-[#1652a8] mt-1 shrink-0" />
          <div>
            <p className="font-mono text-2xl font-bold text-[#161d24] tabular-nums">103</p>
            <p className="text-sm font-semibold text-slate-800">Traffic Police</p>
            <p className="text-xs text-slate-600">Report hazards in most Indian cities</p>
          </div>
        </div>
      </section>

      {/* Promise to Be a Road Safety Hero */}
      <section className="mt-12" id="pledge">
        <div className="max-w-2xl">
          <p className="text-xs font-mono font-semibold text-slate-600">Student Pledge</p>
          <h2 className="mt-1.5 text-3xl sm:text-4xl font-bold text-[#161d24] tracking-tight">
            Promise to Be a Road Safety Hero
          </h2>
          <p className="mt-2 text-base text-slate-700">
            Read and tick every promise below, then sign your name to receive your printable pledge certificate.
          </p>
        </div>

        {!savedPledge ? (
          <form
            onSubmit={handleSubmitPledge}
            className="mt-6 bg-white border border-slate-200 rounded-2xl p-6 sm:p-8"
          >
            <div className="flex items-center justify-between gap-4 pb-4 border-b border-slate-100">
              <p className="text-sm font-semibold text-slate-700 tabular-nums">
                Ticked: {checked.filter(Boolean).length} of {PLEDGE_ITEMS.length} promises
              </p>
              {!allChecked && (
                <button
                  type="button"
                  onClick={handleCheckAll}
                  className="text-xs font-semibold text-[#1652a8] hover:underline cursor-pointer"
                >
                  Tick all promises
                </button>
              )}
            </div>

            <div className="mt-4 space-y-3">
              {PLEDGE_ITEMS.map((item, idx) => (
                <button
                  key={item}
                  type="button"
                  onClick={() => toggleItem(idx)}
                  aria-pressed={checked[idx]}
                  className={`w-full text-left p-4 rounded-xl border transition-colors flex items-start gap-3 cursor-pointer ${
                    checked[idx]
                      ? 'bg-emerald-50 border-[#147d43]/50 text-[#161d24]'
                      : 'bg-slate-50 border-slate-200 text-slate-800 hover:border-slate-400'
                  }`}
                >
                  {checked[idx] ? (
                    <CheckSquare className="w-5 h-5 text-[#147d43] shrink-0 mt-0.5" />
                  ) : (
                    <Square className="w-5 h-5 text-slate-400 shrink-0 mt-0.5" />
                  )}
                  <span className="text-sm sm:text-base leading-snug">{item}</span>
                </button>
              ))}
            </div>

            <div className="mt-6 pt-6 border-t border-slate-200 grid grid-cols-1 sm:grid-cols-12 gap-4 items-end">
              <div className="sm:col-span-6">
                <label htmlFor="hero-name" className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Student name
                </label>
                <input
                  id="hero-name"
                  type="text"
                  value={studentName}
                  onChange={(e) => {
                    setStudentName(e.target.value);
                    setFormError('');
                  }}
                  placeholder="Enter your first name"
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm text-[#161d24] bg-white focus:border-[#161d24]"
                />
              </div>
              <div className="sm:col-span-3">
                <label htmlFor="hero-class" className="block text-xs font-semibold text-slate-700 mb-1.5">
                  Class &amp; section
                </label>
                <input
                  id="hero-class"
                  type="text"
                  value={className}
                  onChange={(e) => setClassName(e.target.value)}
                  placeholder="Class 6-A"
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-300 text-sm text-[#161d24] bg-white focus:border-[#161d24]"
                />
              </div>
              <div className="sm:col-span-3">
                <button
                  type="submit"
                  className="w-full px-5 py-2.5 rounded-xl bg-[#f5b400] text-[#161d24] font-bold text-sm hover:bg-[#e0a400] transition-colors cursor-pointer whitespace-nowrap"
                >
                  Sign the Pledge
                </button>
              </div>
            </div>

            {formError && (
              <p className="mt-3 text-sm font-medium text-[#d62828]" role="alert">
                {formError}
              </p>
            )}
          </form>
        ) : (
          <div className="mt-6 print-certificate bg-white border-2 border-[#161d24] rounded-2xl overflow-hidden">
            <div className="zebra-stripe-amber" aria-hidden="true" />
            <div className="p-8 sm:p-10 text-center">
              <div className="w-14 h-14 mx-auto rounded-2xl bg-[#f5b400] text-[#161d24] flex items-center justify-center">
                <Award className="w-8 h-8" />
              </div>
              <p className="mt-4 text-xs font-mono font-semibold text-slate-600 tracking-wide">
                Certificate of Promise · Road Safety Heroes
              </p>
              <h3 className="mt-2 text-3xl sm:text-4xl font-extrabold text-[#161d24]">
                {savedPledge.studentName}
              </h3>
              <p className="mt-1 text-sm font-semibold text-slate-600">
                {savedPledge.className} · Signed on {savedPledge.date}
              </p>
              <p className="mt-5 text-base text-slate-800 max-w-xl mx-auto leading-relaxed">
                has promised to stay alert on Indian roads, follow traffic lights and road signs, wear a helmet and seat belt, cross at zebra crossings, and help keep friends and family safe.
              </p>

              <div className="mt-7 flex flex-wrap items-center justify-center gap-3 no-print">
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#161d24] text-white text-sm font-bold hover:bg-[#26313c] cursor-pointer"
                >
                  <Printer className="w-4 h-4" />
                  Print Certificate
                </button>
                <button
                  type="button"
                  onClick={handleResetPledge}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-slate-300 bg-white text-[#161d24] text-sm font-semibold hover:bg-slate-50 cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" />
                  Sign Again
                </button>
              </div>
            </div>
            <div className="zebra-band" aria-hidden="true" />
          </div>
        )}
      </section>

      {/* Equal Project Credits */}
      <section className="mt-14 pt-12 border-t border-slate-200">
        <div className="max-w-2xl">
          <p className="text-xs font-mono font-semibold text-slate-600">Equal Team Effort</p>
          <h2 className="mt-1.5 text-3xl font-bold text-[#161d24] tracking-tight">
            Project Credits
          </h2>
          <p className="mt-2 text-sm sm:text-base text-slate-700">
            Every role in this Class 6 Road Safety Heroes project contributed equally to research, design, testing, and teamwork.
          </p>
        </div>

        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {PROJECT_CREDITS.map((credit, idx) => (
            <div
              key={credit.name}
              className="bg-white border border-slate-200 rounded-2xl p-6 flex flex-col justify-between"
            >
              <div>
                <p className="font-mono text-xs font-semibold text-slate-500 tabular-nums">
                  Equal Partner 0{idx + 1}
                </p>
                <h3 className="mt-2 text-lg font-bold text-[#161d24] leading-snug">
                  {credit.name}
                </h3>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                  {credit.contribution}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
