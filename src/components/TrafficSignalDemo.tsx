import React, { useEffect, useState } from 'react';
import { Pause, Play, RotateCcw } from 'lucide-react';

type SignalPhase = 'red' | 'yellow' | 'green';

interface PhaseConfig {
  label: string;
  durationSec: number;
  driverAction: string;
  pedestrianAction: string;
  pedWalk: boolean;
  headline: string;
  accentHex: string;
  badgeText: string;
}

const PHASE_CONFIG: Record<SignalPhase, PhaseConfig> = {
  red: {
    label: 'Red Light',
    durationSec: 5,
    headline: 'Stop behind the white line',
    driverAction: 'Cars, buses, and auto-rickshaws must halt completely behind the stop line.',
    pedestrianAction: 'Wait for vehicles to stop fully, then cross safely inside the zebra crossing.',
    pedWalk: true,
    accentHex: '#D62828',
    badgeText: 'STOP · WAIT',
  },
  yellow: {
    label: 'Yellow Light',
    durationSec: 3,
    headline: 'Slow down and get ready to stop',
    driverAction: 'Release the accelerator and brake smoothly. Never race through a yellow light.',
    pedestrianAction: 'Stop at the kerb and wait — do not start a new crossing now.',
    pedWalk: false,
    accentHex: '#D97706',
    badgeText: 'CAUTION · READY',
  },
  green: {
    label: 'Green Light',
    durationSec: 5,
    headline: 'Vehicles move carefully — pedestrians wait',
    driverAction: 'Go only after checking that the crossing ahead is clear of pedestrians.',
    pedestrianAction: 'Stay safely on the footpath while vehicles pass in front of you.',
    pedWalk: false,
    accentHex: '#147D43',
    badgeText: 'GO · CLEAR ROAD',
  },
};

const NEXT_PHASE: Record<SignalPhase, SignalPhase> = {
  red: 'green',
  green: 'yellow',
  yellow: 'red',
};

export const TrafficSignalDemo: React.FC = () => {
  const [signalState, setSignalState] = useState<{ phase: SignalPhase; secondsLeft: number }>({
    phase: 'red',
    secondsLeft: PHASE_CONFIG.red.durationSec,
  });
  const [isPlaying, setIsPlaying] = useState<boolean>(true);

  const { phase, secondsLeft } = signalState;

  useEffect(() => {
    if (!isPlaying) return;

    const timer = window.setInterval(() => {
      setSignalState((prev) => {
        if (prev.secondsLeft <= 1) {
          const next = NEXT_PHASE[prev.phase];
          return {
            phase: next,
            secondsLeft: PHASE_CONFIG[next].durationSec,
          };
        }
        return {
          phase: prev.phase,
          secondsLeft: prev.secondsLeft - 1,
        };
      });
    }, 1000);

    return () => window.clearInterval(timer);
  }, [isPlaying]);

  const selectPhase = (target: SignalPhase) => {
    setSignalState({
      phase: target,
      secondsLeft: PHASE_CONFIG[target].durationSec,
    });
    setIsPlaying(false);
  };

  const resetDemo = () => {
    setSignalState({
      phase: 'red',
      secondsLeft: PHASE_CONFIG.red.durationSec,
    });
    setIsPlaying(true);
  };

  const current = PHASE_CONFIG[phase];

  // Auto-rickshaw stops behind the white line on red, rolls slowly on yellow, drives across on green
  const autoTransform =
    phase === 'red'
      ? 'translateX(0px)'
      : phase === 'yellow'
        ? 'translateX(14px)'
        : 'translateX(210px)';

  return (
    <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden">
      {/* Top control bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 px-6 py-4 border-b border-slate-200 bg-slate-50">
        <div>
          <p className="text-xs font-medium text-slate-500">Interactive Simulation · Indian Junction</p>
          <h3 className="text-xl font-bold text-[#161d24] mt-0.5">Live Traffic Signal Demonstration</h3>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <div className="flex items-center gap-1 p-1 bg-slate-200/75 rounded-lg">
            {(['red', 'yellow', 'green'] as SignalPhase[]).map((p) => (
              <button
                key={p}
                type="button"
                onClick={() => selectPhase(p)}
                className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  phase === p
                    ? p === 'red'
                      ? 'bg-[#d62828] text-white'
                      : p === 'yellow'
                        ? 'bg-[#f5b400] text-[#161d24]'
                        : 'bg-[#147d43] text-white'
                    : 'text-slate-700 hover:bg-white/70'
                }`}
              >
                {p === 'red' ? 'Red' : p === 'yellow' ? 'Yellow' : 'Green'}
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={() => setIsPlaying((v) => !v)}
            className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-lg border border-slate-300 bg-white text-[#161d24] hover:bg-slate-100 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            {isPlaying ? 'Pause' : 'Auto Play'}
          </button>
          <button
            type="button"
            onClick={resetDemo}
            aria-label="Reset traffic signal demonstration"
            className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-lg border border-slate-300 bg-white text-[#161d24] hover:bg-slate-100 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset
          </button>
        </div>
      </div>

      {/* Main Two-Zone Interactive Stage */}
      <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
        {/* Left: Visual Junction & Animated Traffic Lights */}
        <div className="lg:col-span-7 relative bg-[#e9eef4] p-6 sm:p-8 flex flex-col justify-between min-h-[340px] overflow-hidden">
          <div className="flex items-start justify-between gap-6">
            {/* Main Vehicle Signal Housing */}
            <div className="flex items-end gap-5 z-10">
              <div className="flex flex-col items-center">
                <div className="bg-[#161d24] p-3 rounded-2xl border-2 border-[#334155] flex flex-col gap-3 shadow-sm">
                  {/* Red Lamp */}
                  <button
                    type="button"
                    onClick={() => selectPhase('red')}
                    aria-label="Switch to red light"
                    className={`w-12 h-12 rounded-full border-2 border-black/30 transition-all cursor-pointer ${
                      phase === 'red'
                        ? 'bg-[#ef4444] shadow-[0_0_24px_rgba(239,68,68,0.85)]'
                        : 'bg-[#3f1d1d] opacity-60 hover:opacity-85'
                    }`}
                  />
                  {/* Yellow Lamp */}
                  <button
                    type="button"
                    onClick={() => selectPhase('yellow')}
                    aria-label="Switch to yellow light"
                    className={`w-12 h-12 rounded-full border-2 border-black/30 transition-all cursor-pointer ${
                      phase === 'yellow'
                        ? 'bg-[#facc15] shadow-[0_0_24px_rgba(250,204,21,0.85)]'
                        : 'bg-[#3f3512] opacity-60 hover:opacity-85'
                    }`}
                  />
                  {/* Green Lamp */}
                  <button
                    type="button"
                    onClick={() => selectPhase('green')}
                    aria-label="Switch to green light"
                    className={`w-12 h-12 rounded-full border-2 border-black/30 transition-all cursor-pointer ${
                      phase === 'green'
                        ? 'bg-[#22c55e] shadow-[0_0_24px_rgba(34,197,94,0.85)]'
                        : 'bg-[#123821] opacity-60 hover:opacity-85'
                    }`}
                  />
                </div>
                <div className="w-3 h-10 bg-[#334155]" />
              </div>

              {/* Pedestrian Signal Box */}
              <div className="flex flex-col items-center mb-2">
                <div className="bg-[#161d24] px-3 py-2.5 rounded-xl border-2 border-[#334155] flex flex-col items-center gap-1.5">
                  <svg viewBox="0 0 36 36" className="w-8 h-8" aria-hidden="true">
                    {current.pedWalk ? (
                      <g fill="#22c55e">
                        <circle cx="18" cy="7" r="3.2" />
                        <path d="M18,11 L16,21 L11,31 M16,21 L24,30 M13,15 L23,16" stroke="#22c55e" strokeWidth="3" strokeLinecap="round" fill="none" />
                      </g>
                    ) : (
                      <g fill="#ef4444">
                        <circle cx="18" cy="7" r="3.2" />
                        <path d="M18,11 L18,22 M14,31 L16,22 L20,22 L22,31 M12,17 L24,17" stroke="#ef4444" strokeWidth="3" strokeLinecap="round" fill="none" />
                      </g>
                    )}
                  </svg>
                  <span
                    className={`text-[10px] font-bold tracking-wide whitespace-nowrap ${
                      current.pedWalk ? 'text-[#4ade80]' : 'text-[#f87171]'
                    }`}
                  >
                    {current.pedWalk ? 'WALK' : 'WAIT'}
                  </span>
                </div>
                <div className="w-2.5 h-8 bg-[#334155]" />
              </div>
            </div>

            {/* Countdown Timer */}
            <div className="bg-[#161d24] text-white px-4 py-2.5 rounded-xl text-right shrink-0">
              <p className="text-[11px] text-slate-300 font-medium">
                {isPlaying ? 'Next change in' : 'Paused on'}
              </p>
              <p
                className="font-mono text-2xl font-semibold tabular-nums leading-tight"
                style={{ color: current.accentHex === '#D62828' ? '#f87171' : current.accentHex === '#D97706' ? '#facc15' : '#4ade80' }}
              >
                {isPlaying ? `0${secondsLeft}s` : current.label.split(' ')[0]}
              </p>
            </div>
          </div>

          {/* Animated Indian Roadway & Zebra Crossing */}
          <div className="relative mt-6 -mx-6 sm:-mx-8 -mb-6 sm:-mb-8 bg-[#2c3640] h-32 border-t-4 border-[#f5b400] overflow-hidden flex items-center">
            {/* White stop line */}
            <div className="absolute left-[46%] top-0 bottom-0 w-2 bg-white/95" />

            {/* Zebra crossing stripes */}
            <div className="absolute left-[50%] right-[24%] top-0 bottom-0 flex flex-col justify-between py-2.5 pointer-events-none">
              {[0, 1, 2, 3, 4].map((stripe) => (
                <div key={stripe} className="h-3.5 bg-white/95 rounded-[1px]" />
              ))}
            </div>

            {/* Dashed lane markings */}
            <div className="absolute left-0 right-[58%] top-1/2 -translate-y-1/2 h-1 flex gap-4 px-3">
              <span className="h-1 w-8 bg-slate-200/70 rounded" />
              <span className="h-1 w-8 bg-slate-200/70 rounded" />
              <span className="h-1 w-8 bg-slate-200/70 rounded" />
            </div>

            {/* Yellow-Black Indian Auto-Rickshaw */}
            <div
              className="absolute left-8 sm:left-14 top-1/2 -translate-y-1/2 traffic-vehicle-moving"
              style={{ transform: `translateY(-50%) ${autoTransform}` }}
            >
              <svg viewBox="0 0 116 70" className="w-28 sm:w-32 h-auto" aria-label="Auto-rickshaw">
                {/* Shadow */}
                <ellipse cx="58" cy="64" rx="46" ry="5" fill="rgba(0,0,0,0.3)" />
                {/* Body bottom green/black */}
                <path d="M12,42 L100,42 L104,54 L12,54 Z" fill="#161d24" />
                <rect x="14" y="34" width="84" height="9" rx="2" fill="#f5b400" />
                {/* Canopy */}
                <path d="M14,34 L20,12 Q24,6 34,6 L78,6 Q88,6 92,16 L98,34 Z" fill="#161d24" />
                <rect x="24" y="12" width="28" height="19" rx="3" fill="#dbeafe" />
                <rect x="57" y="12" width="24" height="19" rx="3" fill="#bae6fd" />
                {/* Headlight */}
                <circle cx="101" cy="44" r="4" fill="#fef08a" />
                {/* Wheels */}
                <circle cx="29" cy="56" r="9" fill="#0f172a" stroke="#94a3b8" strokeWidth="2.5" />
                <circle cx="88" cy="56" r="9" fill="#0f172a" stroke="#94a3b8" strokeWidth="2.5" />
              </svg>
            </div>

            {/* Crossing Student Figure */}
            <div
              className={`absolute left-[59%] transition-transform duration-700 ${
                current.pedWalk ? 'translate-y-0 pedestrian-step' : '-translate-y-12 opacity-90'
              }`}
              aria-hidden="true"
            >
              <div className="flex flex-col items-center">
                <div className="w-5 h-5 rounded-full bg-[#f59e0b] border-2 border-white shadow" />
                <div className="w-6 h-7 rounded-md bg-[#1652a8] border border-white -mt-0.5 flex items-center justify-center">
                  <span className="w-3 h-3 bg-[#f5b400] rounded-sm" />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Clear Rule Card */}
        <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between bg-white border-t lg:border-t-0 lg:border-l border-slate-200">
          <div>
            <p className="text-xs font-mono font-semibold tracking-wide text-slate-600 tabular-nums">
              {current.label} · {current.badgeText}
            </p>
            <h4 className="text-2xl font-bold text-[#161d24] mt-2 leading-tight">
              {current.headline}
            </h4>

            <div className="mt-6 space-y-5">
              <div className="pb-5 border-b border-dashed border-slate-300">
                <p className="text-xs font-semibold text-slate-500">What drivers must do</p>
                <p className="text-sm sm:text-base text-slate-800 mt-1.5 leading-relaxed">
                  {current.driverAction}
                </p>
              </div>

              <div>
                <p className="text-xs font-semibold text-slate-500">What students on foot must do</p>
                <p className="text-sm sm:text-base text-slate-800 mt-1.5 leading-relaxed">
                  {current.pedestrianAction}
                </p>
              </div>
            </div>
          </div>

          <p className="text-xs text-slate-500 mt-6 pt-4 border-t border-slate-100">
            Click Red, Yellow, or Green above (or tap the lamps directly) to practise every light.
          </p>
        </div>
      </div>
    </div>
  );
};
