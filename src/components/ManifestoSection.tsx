import { useState } from 'react';
import { CONCEPTUAL_DIMENSIONS, type ConceptualDimension } from '../data/instituteData';

export function ManifestoSection() {
  const [activeKey, setActiveKey] = useState<ConceptualDimension['key']>('knowledge');
  const activeDimension =
    CONCEPTUAL_DIMENSIONS.find((item) => item.key === activeKey) ?? CONCEPTUAL_DIMENSIONS[0];

  return (
    <section
      id="about"
      className="bg-[#080B0E] text-[#F1EFE8] py-24 lg:py-32 border-b border-white/10"
    >
      <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
        <div className="flex flex-wrap items-center justify-between gap-4 pb-8 border-b border-white/10 mb-14">
          <span className="font-mono text-xs tracking-[0.16em] uppercase text-[#F1EFE8]/60">
            02 · Institutional Manifesto
          </span>
          <span className="font-mono text-xs text-[#F1EFE8]/60">
            Center for AI Epistemics &amp; Human Flourishing
          </span>
        </div>

        {/* Monumental Manifesto Statement */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          <div className="lg:col-span-8">
            <h2 className="font-serif text-4xl sm:text-5xl lg:text-[3.5rem] leading-[1.12] tracking-[-0.015em] font-normal text-[#F1EFE8]">
              The future of AI should not be measured solely by what machines can do, but by{' '}
              <span className="italic text-[#00B8B0]">what humans can become.</span>
            </h2>
          </div>

          <div className="lg:col-span-4 space-y-5 pt-2">
            <p className="text-base text-[#F1EFE8]/75 leading-relaxed">
              Operating within the Institute for Human Flourishing, our center brings together
              epistemologists, cognitive scientists, AI architects, and humanists around a single
              premise: technology is an epistemic medium, never an end in itself.
            </p>
            <p className="font-mono text-xs text-[#F1EFE8]/55 leading-relaxed">
              30% Futuristic Technology · 30% Philosophical Depth · 25% Humanistic Art · 15%
              Academic Minimalism
            </p>
          </div>
        </div>

        {/* Interactive Conceptual Dimensions Explorer */}
        <div className="mt-16 pt-12 border-t border-white/10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          <div className="lg:col-span-5 flex flex-col justify-between gap-4">
            <p className="font-mono text-xs text-[#F1EFE8]/55 uppercase tracking-[0.14em] mb-2">
              Select a conceptual axis
            </p>
            <div className="grid grid-cols-2 gap-3">
              {CONCEPTUAL_DIMENSIONS.map((dim) => {
                const isActive = dim.key === activeDimension.key;
                return (
                  <button
                    key={dim.key}
                    type="button"
                    onClick={() => setActiveKey(dim.key)}
                    className={`text-left px-5 py-4 border transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#00B8B0] ${
                      isActive
                        ? 'bg-[#064D56]/35 border-[#00B8B0] text-[#F1EFE8]'
                        : 'bg-transparent border-white/10 text-[#F1EFE8]/65 hover:border-white/30 hover:text-[#F1EFE8]'
                    }`}
                  >
                    <span className="block font-display text-xl font-semibold">
                      {dim.label}
                    </span>
                    <span className="block font-mono text-[11px] text-[#F1EFE8]/55 mt-1 truncate">
                      {dim.axis.split(' · ')[0]}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-7 border border-white/10 bg-[#064D56]/10 p-8 lg:p-10 flex flex-col justify-between gap-6">
            <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-white/10">
              <span
                className="font-mono text-xs uppercase tracking-[0.14em]"
                style={{ color: activeDimension.accentColor }}
              >
                Axis · {activeDimension.label}
              </span>
              <span className="font-mono text-xs text-[#F1EFE8]/55">{activeDimension.axis}</span>
            </div>

            <blockquote className="font-serif italic text-2xl sm:text-3xl text-[#F1EFE8] leading-snug">
              “{activeDimension.statement}”
            </blockquote>

            <p className="text-base text-[#F1EFE8]/75 leading-relaxed max-w-2xl">
              {activeDimension.elaboration}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
