import React, { useMemo, useState } from 'react';
import { ArrowRight, RotateCw, Search } from 'lucide-react';
import { INDIAN_ROAD_SIGNS, SIGN_CATEGORIES, SignCategory } from '../data/roadSigns';
import { IndianSignSvg } from './IndianSignSvg';
import type { PageId } from './HomePage';

interface SignsPageProps {
  onNavigate: (page: PageId) => void;
}

const CATEGORY_TEXT_COLOR: Record<SignCategory, string> = {
  mandatory: 'text-[#b91c1c]',
  warning: 'text-[#b45309]',
  informatory: 'text-[#1652a8]',
};

const CATEGORY_LABEL: Record<SignCategory, string> = {
  mandatory: 'Mandatory',
  warning: 'Warning',
  informatory: 'Informatory',
};

export const SignsPage: React.FC<SignsPageProps> = ({ onNavigate }) => {
  const [selectedCategory, setSelectedCategory] = useState<'all' | SignCategory>('all');
  const [query, setQuery] = useState<string>('');
  const [flippedIds, setFlippedIds] = useState<Record<string, boolean>>({});

  const filteredSigns = useMemo(() => {
    const cleanQuery = query.trim().toLowerCase();
    return INDIAN_ROAD_SIGNS.filter((sign) => {
      const matchesCategory = selectedCategory === 'all' || sign.category === selectedCategory;
      const matchesQuery =
        cleanQuery.length === 0 ||
        sign.name.toLowerCase().includes(cleanQuery) ||
        sign.meaning.toLowerCase().includes(cleanQuery) ||
        sign.indianExample.toLowerCase().includes(cleanQuery);
      return matchesCategory && matchesQuery;
    });
  }, [selectedCategory, query]);

  const countFor = (cat: 'all' | SignCategory) =>
    cat === 'all'
      ? INDIAN_ROAD_SIGNS.length
      : INDIAN_ROAD_SIGNS.filter((s) => s.category === cat).length;

  const toggleFlip = (id: string) => {
    setFlippedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const allFilteredFlipped =
    filteredSigns.length > 0 && filteredSigns.every((s) => Boolean(flippedIds[s.id]));

  const toggleFlipAll = () => {
    if (allFilteredFlipped) {
      setFlippedIds((prev) => {
        const next = { ...prev };
        filteredSigns.forEach((s) => delete next[s.id]);
        return next;
      });
    } else {
      setFlippedIds((prev) => {
        const next = { ...prev };
        filteredSigns.forEach((s) => {
          next[s.id] = true;
        });
        return next;
      });
    }
  };

  const activeCategoryMeta = SIGN_CATEGORIES.find((c) => c.id === selectedCategory)!;

  return (
    <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14">
      {/* Header */}
      <div className="max-w-2xl">
        <p className="text-xs font-mono font-semibold text-slate-600">
          Indian Road Signs · Interactive Cards
        </p>
        <h1 className="mt-2 text-3xl sm:text-5xl font-extrabold text-[#161d24] tracking-tight leading-tight">
          Learn to read every sign on the street
        </h1>
        <p className="mt-3 text-base text-slate-700 leading-relaxed">
          Tap or click any sign card to flip it over and discover its meaning, an Indian road example, and a quick safety tip.
        </p>
      </div>

      {/* Shape Quick Key */}
      <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4 border-y border-dashed border-slate-300 py-5">
        <div className="flex items-center gap-3.5">
          <div className="w-9 h-9 rounded-full border-[5px] border-[#d62828] bg-white shrink-0" aria-hidden="true" />
          <div>
            <p className="text-sm font-bold text-[#161d24]">Mandatory Signs</p>
            <p className="text-xs text-slate-600">Octagon, circle, or inverted triangle · Rules you must follow</p>
          </div>
        </div>
        <div className="flex items-center gap-3.5">
          <svg viewBox="0 0 36 36" className="w-9 h-9 shrink-0" aria-hidden="true">
            <polygon points="18,4 33,31 3,31" fill="#ffffff" stroke="#d62828" strokeWidth="4.5" strokeLinejoin="round" />
          </svg>
          <div>
            <p className="text-sm font-bold text-[#161d24]">Warning Signs</p>
            <p className="text-xs text-slate-600">Red-bordered triangle · Alerts you to hazards ahead</p>
          </div>
        </div>
        <div className="flex items-center gap-3.5">
          <div className="w-9 h-9 rounded-md bg-[#1652a8] shrink-0" aria-hidden="true" />
          <div>
            <p className="text-sm font-bold text-[#161d24]">Informatory Signs</p>
            <p className="text-xs text-slate-600">Blue rectangle · Points to helpful places nearby</p>
          </div>
        </div>
      </div>

      {/* Interactive Filter Toolbar */}
      <div className="mt-8 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div
          className="flex flex-wrap items-center gap-1 p-1 bg-slate-200/75 rounded-xl w-fit"
          role="tablist"
          aria-label="Filter road signs by category"
        >
          {SIGN_CATEGORIES.map((cat) => {
            const active = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-3.5 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-[#161d24] text-white'
                    : 'text-slate-700 hover:bg-white/75'
                }`}
              >
                {cat.label} ({countFor(cat.id)})
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <label className="relative flex-1 sm:flex-none">
            <span className="sr-only">Search road signs</span>
            <Search className="w-4 h-4 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search signs..."
              className="w-full sm:w-52 pl-9 pr-3 py-2 text-sm bg-white border border-slate-300 rounded-xl text-[#161d24] placeholder:text-slate-400 focus:border-[#161d24]"
            />
          </label>
          <button
            type="button"
            onClick={toggleFlipAll}
            disabled={filteredSigns.length === 0}
            className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-semibold rounded-xl border border-slate-300 bg-white text-[#161d24] hover:bg-slate-100 transition-colors whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-50"
          >
            <RotateCw className="w-4 h-4" />
            {allFilteredFlipped ? 'Reset Flips' : 'Flip All'}
          </button>
        </div>
      </div>

      <p className="mt-4 text-xs text-slate-600">
        {activeCategoryMeta.shapeHint} · Showing{' '}
        <span className="font-mono font-semibold text-[#161d24] tabular-nums">
          {filteredSigns.length}
        </span>{' '}
        {filteredSigns.length === 1 ? 'sign' : 'signs'}
      </p>

      {/* Sign Cards Grid */}
      {filteredSigns.length === 0 ? (
        <div className="mt-10 bg-white border border-slate-200 rounded-2xl p-10 text-center">
          <p className="text-lg font-bold text-[#161d24]">No road signs match “{query}”</p>
          <p className="mt-1 text-sm text-slate-600">Try a simpler word like “stop”, “school”, or “hospital”.</p>
          <button
            type="button"
            onClick={() => {
              setQuery('');
              setSelectedCategory('all');
            }}
            className="mt-4 px-4 py-2 rounded-xl bg-[#161d24] text-white text-sm font-semibold hover:bg-[#26313c] cursor-pointer"
          >
            Show All 18 Signs
          </button>
        </div>
      ) : (
        <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredSigns.map((sign) => {
            const isFlipped = Boolean(flippedIds[sign.id]);
            return (
              <div key={sign.id} className="flip-stage h-[310px]">
                <button
                  type="button"
                  onClick={() => toggleFlip(sign.id)}
                  aria-pressed={isFlipped}
                  aria-label={`${sign.name} sign card. ${isFlipped ? 'Showing meaning. Click to see the sign.' : 'Click to reveal meaning.'}`}
                  className="w-full h-full text-left cursor-pointer rounded-2xl focus-visible:outline-offset-4"
                >
                  <div className={`flip-inner ${isFlipped ? 'is-flipped' : ''}`}>
                    {/* FRONT FACE */}
                    <div className="flip-face bg-white border border-slate-200 rounded-2xl p-6 flex flex-col justify-between hover:border-slate-400 transition-colors">
                      <div className="flex items-center justify-between text-xs">
                        <span className={`font-semibold ${CATEGORY_TEXT_COLOR[sign.category]}`}>
                          {CATEGORY_LABEL[sign.category]}
                        </span>
                        <span className="text-slate-500">{sign.shapeLabel}</span>
                      </div>

                      <div className="flex items-center justify-center my-2">
                        <IndianSignSvg signId={sign.id} className="w-32 h-32" />
                      </div>

                      <div className="flex items-end justify-between gap-2 pt-3 border-t border-slate-100">
                        <h2 className="text-lg font-bold text-[#161d24] leading-tight">
                          {sign.name}
                        </h2>
                        <span className="inline-flex items-center gap-1 text-xs font-medium text-slate-500 whitespace-nowrap shrink-0">
                          <RotateCw className="w-3.5 h-3.5" />
                          Flip
                        </span>
                      </div>
                    </div>

                    {/* BACK FACE */}
                    <div className="flip-face flip-face-back bg-[#161d24] text-white rounded-2xl p-6 flex flex-col justify-between">
                      <div>
                        <div className="flex items-center justify-between text-xs text-slate-300">
                          <span>{CATEGORY_LABEL[sign.category]}</span>
                          <span>{sign.shapeLabel}</span>
                        </div>
                        <h3 className="mt-1.5 text-xl font-bold text-[#f5b400] leading-tight">
                          {sign.name}
                        </h3>
                        <p className="mt-3 text-sm text-white leading-relaxed">
                          {sign.meaning}
                        </p>
                        <div className="mt-3.5 pt-3 border-t border-white/15">
                          <p className="text-[11px] font-semibold text-slate-300">
                            Example in India
                          </p>
                          <p className="mt-0.5 text-xs text-slate-200 leading-relaxed">
                            {sign.indianExample}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center justify-between gap-2 pt-3 border-t border-white/15">
                        <p className="text-xs text-[#fde68a] leading-snug line-clamp-2">
                          Tip: {sign.safetyTip}
                        </p>
                        <span className="text-xs text-slate-300 whitespace-nowrap shrink-0">
                          Flip back
                        </span>
                      </div>
                    </div>
                  </div>
                </button>
              </div>
            );
          })}
        </div>
      )}

      {/* Next Step */}
      <div className="mt-14 bg-[#f5b400] rounded-2xl p-7 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
        <div>
          <h2 className="text-2xl font-extrabold text-[#161d24]">
            Remembered all 18 signs?
          </h2>
          <p className="mt-1 text-sm sm:text-base text-[#161d24]/85">
            Test what you learned with our 10-question quiz and road-crossing safety drill.
          </p>
        </div>
        <button
          type="button"
          onClick={() => onNavigate('quiz')}
          className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#161d24] text-white text-sm font-bold hover:bg-[#26313c] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          Go to Quiz &amp; Drill
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
