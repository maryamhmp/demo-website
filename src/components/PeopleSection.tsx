import { useState } from 'react';
import { PEOPLE_PROFILES, type PersonProfile } from '../data/instituteData';

type DisciplineFilter = 'All' | PersonProfile['discipline'];

const DISCIPLINES: DisciplineFilter[] = [
  'All',
  'Philosophy & Epistemology',
  'Cognitive Science',
  'AI Systems',
  'Humanities & Art',
];

function DuotonePortrait({ accent, seed }: { accent: PersonProfile['accent']; seed: number }) {
  const accentHex =
    accent === 'teal'
      ? '#00B8B0'
      : accent === 'coral'
        ? '#FF655D'
        : accent === 'cyan'
          ? '#43CEE8'
          : '#C8A7E8';

  return (
    <svg
      viewBox="0 0 320 380"
      aria-hidden="true"
      className="w-full h-full object-cover bg-[#080B0E]"
    >
      <defs>
        <radialGradient id={`portrait-${seed}`} cx={seed % 2 === 0 ? '68%' : '32%'} cy="36%" r="60%">
          <stop offset="0%" stopColor={accentHex} stopOpacity="0.45" />
          <stop offset="60%" stopColor="#064D56" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#080B0E" stopOpacity="1" />
        </radialGradient>
      </defs>
      <rect width="320" height="380" fill={`url(#portrait-${seed})`} />
      {/* Monochromatic contemplative figure silhouette */}
      <circle cx="160" cy="134" r="46" fill="#080B0E" stroke={accentHex} strokeOpacity="0.55" strokeWidth="1" />
      <path
        d="M84 360 C84 268 116 216 160 216 C204 216 236 268 236 360 Z"
        fill="#080B0E"
        stroke={accentHex}
        strokeOpacity="0.4"
        strokeWidth="1"
      />
      {/* Subtle geometric measurement arc */}
      <circle
        cx="160"
        cy="176"
        r={96 + seed * 8}
        fill="none"
        stroke="#F1EFE8"
        strokeOpacity="0.12"
        strokeDasharray="3 7"
      />
    </svg>
  );
}

export function PeopleSection() {
  const [discipline, setDiscipline] = useState<DisciplineFilter>('All');

  const visiblePeople =
    discipline === 'All'
      ? PEOPLE_PROFILES
      : PEOPLE_PROFILES.filter((p) => p.discipline === discipline);

  return (
    <section
      id="people"
      className="bg-[#080B0E] text-[#F1EFE8] py-24 lg:py-32 border-b border-white/10"
    >
      <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-10 border-b border-white/10 mb-12">
          <div className="space-y-4">
            <span className="block font-mono text-xs tracking-[0.16em] uppercase text-[#C8A7E8]">
              07 · People &amp; Collaboration
            </span>
            <h2 className="font-display text-4xl sm:text-5xl font-bold tracking-[-0.025em]">
              Interdisciplinary Research Chairs
            </h2>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {DISCIPLINES.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setDiscipline(item)}
                className={`px-3 py-2 font-mono text-xs border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  discipline === item
                    ? 'border-[#00B8B0] text-[#00B8B0] bg-[#064D56]/25'
                    : 'border-white/15 text-[#F1EFE8]/65 hover:border-white/35'
                }`}
              >
                {item}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {visiblePeople.map((person) => (
            <article
              key={person.id}
              className="border border-white/15 bg-[#080B0E] flex flex-col justify-between"
            >
              <div className="aspect-[4/5] border-b border-white/10 overflow-hidden">
                <DuotonePortrait accent={person.accent} seed={person.portraitSeed} />
              </div>

              <div className="p-6 space-y-3">
                <p className="font-mono text-[11px] text-[#00B8B0]">{person.discipline}</p>
                <h3 className="font-display text-xl font-bold text-[#F1EFE8]">{person.name}</h3>
                <p className="font-mono text-xs text-[#F1EFE8]/60">{person.role}</p>
                <p className="text-sm text-[#F1EFE8]/75 leading-relaxed pt-1">{person.focus}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
