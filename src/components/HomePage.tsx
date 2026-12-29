import React from 'react';
import { ArrowRight, CheckCircle2, Eye, ShieldCheck, TrafficCone } from 'lucide-react';
import { TrafficSignalDemo } from './TrafficSignalDemo';

export type PageId = 'home' | 'signs' | 'quiz' | 'about';

interface HomePageProps {
  onNavigate: (page: PageId) => void;
}

const THREE_RULES = [
  {
    number: '01',
    title: 'Stop, Look, Listen, Think',
    summary:
      'Before crossing any street, pause at the kerb, look right, then left, then right again. Listen for horns and never cross while looking at a phone.',
    icon: Eye,
  },
  {
    number: '02',
    title: 'Always Wear Safety Gear',
    summary:
      'Wear a buckled ISI-marked helmet on scooters and bicycles, and fasten your seat belt every time you sit in the front or back seat of a car.',
    icon: ShieldCheck,
  },
  {
    number: '03',
    title: 'Obey Signals and Road Signs',
    summary:
      'Red means stop, yellow means get ready to stop, and green means go carefully. Follow road signs even when no traffic police officer is standing nearby.',
    icon: TrafficCone,
  },
];

const SAFETY_ZONES = [
  {
    id: 'pedestrian',
    kicker: 'Walking to School',
    title: 'Pedestrian Safety',
    image: '/src/assets/images/scene_pedestrian_safety_1798528035971.jpg',
    alt: 'Two Indian schoolchildren walking safely on a raised footpath beside a street with a yellow and black kerb',
    intro: 'Walking is healthy and fun when you stay alert on busy Indian footpaths and crossings.',
    tips: [
      'Always walk on the raised footpath. If there is no footpath, walk on the right side facing traffic.',
      'Use zebra crossings, foot overbridges, or subways whenever you cross a wide road.',
      'Never dart out from behind a parked bus, van, or auto-rickshaw.',
    ],
  },
  {
    id: 'cyclist',
    kicker: 'Riding Two Wheels',
    title: 'Cyclist Safety',
    image: '/src/assets/images/scene_cyclist_safety_1798528035719.jpg',
    alt: 'An Indian student wearing a yellow helmet and reflective vest riding a blue bicycle in a marked green bicycle lane',
    intro: 'A smart cyclist stays visible, keeps to the left, and lets drivers know every turn early.',
    tips: [
      'Keep to the far left lane or marked bicycle track and always ride with the flow of traffic.',
      'Wear a fitted helmet, check your brakes and bell before leaving, and use reflectors after dusk.',
      'Give a clear left or right hand signal before turning at a junction.',
    ],
  },
  {
    id: 'passenger',
    kicker: 'Bus, Auto & Car Trips',
    title: 'Passenger Safety',
    image: '/src/assets/images/scene_passenger_safety_1798528034884.jpg',
    alt: 'Indian schoolchildren seated calmly wearing seat belts inside a yellow school bus and a family car',
    intro: 'Good passengers help drivers stay focused and protect everyone inside the vehicle.',
    tips: [
      'Stand in a neat queue at the bus stop and never climb in or jump off a moving bus.',
      'Buckle your seat belt in cars and keep your head, arms, and school bag inside windows.',
      'In an auto-rickshaw, sit back safely, hold the side rail over speed breakers, and step out on the left kerb side.',
    ],
  },
];

export const HomePage: React.FC<HomePageProps> = ({ onNavigate }) => {
  return (
    <div>
      {/* Hero Split */}
      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-12 lg:pt-14 lg:pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          <div className="lg:col-span-5 flex flex-col justify-center">
            <p className="text-xs font-mono font-semibold text-slate-600 tracking-wide">
              Class 6 Civic Guide · Indian Roads
            </p>
            <h1 className="mt-3 text-[clamp(2.25rem,4vw,3.45rem)] font-extrabold text-[#161d24] leading-[1.06] tracking-tight">
              Be Smart. Be Safe. Be a Road Hero!
            </h1>
            <p className="mt-5 text-base sm:text-lg text-slate-700 leading-relaxed max-w-[46ch]">
              Every day, millions of students walk, cycle, and ride buses on Indian roads. Knowing simple safety rules protects you, your classmates, and your family.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onNavigate('signs')}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#f5b400] text-[#161d24] font-bold text-sm hover:bg-[#e0a400] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Explore Road Signs
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('quiz')}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#161d24] text-white font-semibold text-sm hover:bg-[#26313c] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Take the Quiz
              </button>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="relative h-full min-h-[260px] rounded-2xl overflow-hidden border border-slate-200 bg-gradient-to-br from-sky-100 via-amber-50 to-emerald-50">
              <img
                src="/src/assets/images/hero_indian_crossing_1798528032782.jpg"
                alt="Cheerful Indian Class 6 students crossing a zebra crossing while an auto-rickshaw and car wait at a red signal"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-center"
              />
            </div>
          </div>
        </div>

        {/* Clean full-width key facts strip below hero split */}
        <div className="mt-10 pt-8 border-t border-dashed border-slate-300 grid grid-cols-2 lg:grid-cols-4 gap-6">
          <div>
            <p className="font-mono text-2xl font-bold text-[#161d24] tabular-nums">18 Signs</p>
            <p className="text-sm text-slate-600 mt-1">Mandatory, warning, and informatory flashcards</p>
          </div>
          <div>
            <p className="font-mono text-2xl font-bold text-[#161d24] tabular-nums">10 Questions</p>
            <p className="text-sm text-slate-600 mt-1">Quick quiz with instant answers and tips</p>
          </div>
          <div>
            <p className="font-mono text-2xl font-bold text-[#161d24] tabular-nums">4 Drills</p>
            <p className="text-sm text-slate-600 mt-1">Real Indian road situations to practise</p>
          </div>
          <div>
            <p className="font-mono text-2xl font-bold text-[#161d24] tabular-nums">112 · 108</p>
            <p className="text-sm text-slate-600 mt-1">National emergency and ambulance helplines</p>
          </div>
        </div>
      </section>

      <div className="zebra-band" aria-hidden="true" />

      {/* Why Road Safety Matters + Three Golden Rules */}
      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
        <div className="max-w-2xl">
          <p className="text-xs font-mono font-semibold text-slate-600">Why It Matters</p>
          <h2 className="mt-2 text-3xl sm:text-4xl font-bold text-[#161d24] tracking-tight">
            Small habits keep every journey safe
          </h2>
          <p className="mt-4 text-base text-slate-700 leading-relaxed">
            Indian roads are lively and shared by pedestrians, bicycles, auto-rickshaws, school buses, scooters, and cars all at once. Because everyone moves at a different speed, paying attention and following simple rules prevents accidents before they happen.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
          {THREE_RULES.map((rule) => {
            const Icon = rule.icon;
            return (
              <article
                key={rule.number}
                className="bg-white border border-slate-200 rounded-2xl p-6 flex flex-col"
              >
                <div className="flex items-center justify-between gap-4">
                  <span className="font-mono text-sm font-semibold text-slate-500 tabular-nums">
                    Rule {rule.number}
                  </span>
                  <span className="w-10 h-10 rounded-xl bg-[#f5b400]/20 text-[#161d24] flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5" />
                  </span>
                </div>
                <h3 className="mt-5 text-xl font-bold text-[#161d24] leading-snug">
                  {rule.title}
                </h3>
                <p className="mt-2.5 text-sm sm:text-base text-slate-700 leading-relaxed">
                  {rule.summary}
                </p>
              </article>
            );
          })}
        </div>
      </section>

      {/* Interactive Traffic Signal Demonstration */}
      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 pb-14 lg:pb-16">
        <TrafficSignalDemo />
      </section>

      <div className="zebra-stripe-amber" aria-hidden="true" />

      {/* Pedestrian, Cyclist & Passenger Safety */}
      <section className="bg-white border-b border-slate-200">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-mono font-semibold text-slate-600">Three Ways We Travel</p>
              <h2 className="mt-2 text-3xl sm:text-4xl font-bold text-[#161d24] tracking-tight">
                Stay safe however you go to school
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('quiz')}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1652a8] hover:underline whitespace-nowrap shrink-0 cursor-pointer"
            >
              Practise in the Safety Drill
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-7">
            {SAFETY_ZONES.map((zone) => (
              <article
                key={zone.id}
                className="flex flex-col bg-[#f7f8fa] border border-slate-200 rounded-2xl overflow-hidden"
              >
                <div className="aspect-[4/3] overflow-hidden bg-gradient-to-br from-slate-100 to-slate-200">
                  <img
                    src={zone.image}
                    alt={zone.alt}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-center"
                  />
                </div>
                <div className="p-6 flex flex-col flex-1">
                  <p className="text-xs font-mono font-semibold text-slate-500">{zone.kicker}</p>
                  <h3 className="mt-1.5 text-xl font-bold text-[#161d24]">{zone.title}</h3>
                  <p className="mt-2 text-sm text-slate-700 leading-relaxed">{zone.intro}</p>
                  <ul className="mt-4 pt-4 border-t border-slate-200 space-y-2.5 flex-1">
                    {zone.tips.map((tip) => (
                      <li key={tip} className="flex items-start gap-2.5 text-sm text-slate-800 leading-snug">
                        <CheckCircle2 className="w-4 h-4 text-[#147d43] shrink-0 mt-0.5" />
                        <span>{tip}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA Banner */}
      <section className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="bg-[#161d24] text-white rounded-2xl p-8 sm:p-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="max-w-xl">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
              Ready to spot every sign on your way home?
            </h2>
            <p className="mt-2 text-slate-300 text-sm sm:text-base leading-relaxed">
              Flip through 18 real Indian road signs, then challenge yourself with our 10-question Road Safety Heroes quiz.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => onNavigate('signs')}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#f5b400] text-[#161d24] font-bold text-sm hover:bg-[#e0a400] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Explore Road Signs
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
