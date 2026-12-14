import { useState } from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import { RESEARCH_DOMAINS, type ResearchDomain } from '../data/instituteData';

function NetworkExhibitionArtwork() {
  const nodes = [
    { cx: 140, cy: 110, r: 5, color: '#43CEE8' },
    { cx: 280, cy: 75, r: 7, color: '#00B8B0' },
    { cx: 430, cy: 135, r: 5, color: '#39ED9C' },
    { cx: 205, cy: 225, r: 6, color: '#FF655D' },
    { cx: 365, cy: 255, r: 8, color: '#00B8B0' },
    { cx: 510, cy: 215, r: 5, color: '#43CEE8' },
    { cx: 120, cy: 310, r: 4, color: '#C8A7E8' },
    { cx: 295, cy: 345, r: 6, color: '#39ED9C' },
  ];

  const edges = [
    [0, 1],
    [1, 2],
    [0, 3],
    [1, 3],
    [1, 4],
    [2, 4],
    [2, 5],
    [3, 4],
    [3, 6],
    [4, 5],
    [4, 7],
    [6, 7],
  ];

  return (
    <svg
      viewBox="0 0 640 420"
      aria-hidden="true"
      className="w-full h-full object-cover bg-gradient-to-br from-[#064D56]/60 via-[#080B0E] to-[#080B0E]"
    >
      <defs>
        <radialGradient id="networkGlow" cx="55%" cy="45%" r="55%">
          <stop offset="0%" stopColor="#00B8B0" stopOpacity="0.28" />
          <stop offset="55%" stopColor="#43CEE8" stopOpacity="0.08" />
          <stop offset="100%" stopColor="#080B0E" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="640" height="420" fill="url(#networkGlow)" />
      {edges.map(([a, b], idx) => (
        <line
          key={idx}
          x1={nodes[a].cx}
          y1={nodes[a].cy}
          x2={nodes[b].cx}
          y2={nodes[b].cy}
          stroke="#43CEE8"
          strokeOpacity="0.28"
          strokeWidth="1.2"
        />
      ))}
      <path
        d="M 90 190 Q 290 60 540 245"
        fill="none"
        stroke="#00B8B0"
        strokeOpacity="0.35"
        strokeWidth="1"
        strokeDasharray="4 6"
      />
      <path
        d="M 110 290 Q 320 380 515 140"
        fill="none"
        stroke="#FF655D"
        strokeOpacity="0.25"
        strokeWidth="1"
      />
      {nodes.map((node, i) => (
        <g key={i}>
          <circle cx={node.cx} cy={node.cy} r={node.r * 3} fill={node.color} fillOpacity="0.12" />
          <circle cx={node.cx} cy={node.cy} r={node.r} fill={node.color} />
        </g>
      ))}
    </svg>
  );
}

function BotanicalPreviewArtwork() {
  return (
    <svg
      viewBox="0 0 640 420"
      aria-hidden="true"
      className="w-full h-full object-cover bg-gradient-to-br from-[#F1EFE8] via-[#F4C3B6]/45 to-[#C8A7E8]/35"
    >
      <defs>
        <radialGradient id="petalLight" cx="52%" cy="42%" r="48%">
          <stop offset="0%" stopColor="#F4C3B6" stopOpacity="0.85" />
          <stop offset="60%" stopColor="#C8A7E8" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#F1EFE8" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="640" height="420" fill="url(#petalLight)" />
      {/* Contemplative botanical silhouette */}
      <path
        d="M320 96 C292 96 276 118 276 144 C276 168 292 184 300 202 C258 214 236 254 238 320 L402 320 C404 254 382 214 340 202 C348 184 364 168 364 144 C364 118 348 96 320 96 Z"
        fill="#080B0E"
        fillOpacity="0.12"
      />
      {/* Organic stems & blooming petals */}
      <path
        d="M320 340 C320 280 318 220 320 148"
        stroke="#064D56"
        strokeOpacity="0.45"
        strokeWidth="1.5"
        fill="none"
      />
      <path
        d="M320 265 C290 245 268 218 262 186"
        stroke="#064D56"
        strokeOpacity="0.35"
        strokeWidth="1.2"
        fill="none"
      />
      <path
        d="M320 242 C352 222 376 198 384 166"
        stroke="#064D56"
        strokeOpacity="0.35"
        strokeWidth="1.2"
        fill="none"
      />
      <ellipse cx="262" cy="180" rx="22" ry="12" transform="rotate(-25 262 180)" fill="#FF655D" fillOpacity="0.28" />
      <ellipse cx="384" cy="162" rx="24" ry="13" transform="rotate(24 384 162)" fill="#00B8B0" fillOpacity="0.25" />
      <ellipse cx="320" cy="134" rx="18" ry="28" fill="#C8A7E8" fillOpacity="0.45" />
      <ellipse cx="298" cy="144" rx="14" ry="22" transform="rotate(-24 298 144)" fill="#F4C3B6" fillOpacity="0.65" />
      <ellipse cx="342" cy="144" rx="14" ry="22" transform="rotate(24 342 144)" fill="#9FE3CF" fillOpacity="0.55" />
    </svg>
  );
}

export function ResearchDomainsSection() {
  const [selectedDomain, setSelectedDomain] = useState<ResearchDomain | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  return (
    <section
      id="research"
      className="bg-[#080B0E] text-[#F1EFE8] py-24 lg:py-32 border-b border-white/10"
    >
      <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
        {/* Section Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pb-12 border-b border-white/10 mb-14 items-end">
          <div className="lg:col-span-7 space-y-4">
            <span className="block font-mono text-xs tracking-[0.16em] uppercase text-[#00B8B0]">
              03 · Research Domains
            </span>
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-[-0.025em] text-[#F1EFE8]">
              Six inquiries into augmented knowing.
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-base text-[#F1EFE8]/70 leading-relaxed">
              Proposed interdisciplinary programs framing our inquiry across epistemology, extended
              cognition, moral judgment, collective sense-making, and human flourishing. Select any
              plate to inspect its foundational questions.
            </p>
          </div>
        </div>

        {/* Asymmetric 12-column Exhibition Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {RESEARCH_DOMAINS.map((domain) => {
            const isLightCard = domain.customVisual === 'botanical';
            const imgFailed = failedImages[domain.id];

            return (
              <article
                key={domain.id}
                className={`${domain.spanClass} ${domain.aspectClass} exhibition-plate group relative border ${
                  isLightCard ? 'border-[#080B0E]/15 bg-[#F1EFE8]' : 'border-white/15 bg-[#080B0E]'
                } overflow-hidden flex flex-col justify-between`}
              >
                {/* Full-bleed Visual Layer */}
                <div className="absolute inset-0 overflow-hidden">
                  {domain.image && !imgFailed ? (
                    <img
                      src={domain.image}
                      alt={`${domain.title} — ${domain.family}`}
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setFailedImages((prev) => ({ ...prev, [domain.id]: true }))
                      }
                      className={`w-full h-full object-cover ${domain.imageFocusClass ?? 'object-center'}`}
                    />
                  ) : domain.customVisual === 'network' ? (
                    <NetworkExhibitionArtwork />
                  ) : domain.customVisual === 'botanical' ? (
                    <BotanicalPreviewArtwork />
                  ) : (
                    <div className="w-full h-full bg-gradient-to-br from-[#064D56] via-[#080B0E] to-[#FF655D]/25" />
                  )}

                  {/* Measured Contrast Scrims for WCAG AA typography over crisp full-bleed plates */}
                  {!isLightCard ? (
                    <>
                      <div
                        aria-hidden="true"
                        className="absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-[#080B0E]/75 to-transparent"
                      />
                      <div
                        aria-hidden="true"
                        className="absolute inset-x-0 bottom-0 h-52 bg-gradient-to-t from-[#080B0E] via-[#080B0E]/75 to-transparent"
                      />
                    </>
                  ) : (
                    <div
                      aria-hidden="true"
                      className="absolute inset-x-0 bottom-0 h-52 bg-gradient-to-t from-[#F1EFE8] via-[#F1EFE8]/85 to-transparent"
                    />
                  )}
                </div>

                {/* Top Monospace Index */}
                <div className="relative z-10 p-6 lg:p-8 flex items-center justify-between gap-4">
                  <span
                    className={`font-mono text-xs tracking-[0.12em] ${
                      isLightCard ? 'text-[#080B0E]/75' : 'text-[#F1EFE8]/80'
                    }`}
                  >
                    DOM-{domain.index} · {domain.family}
                  </span>
                </div>

                {/* Bottom Title & Interactive Trigger */}
                <div className="relative z-10 p-6 lg:p-8 flex flex-col sm:flex-row sm:items-end justify-between gap-6">
                  <div className="space-y-2 max-w-lg">
                    <h3
                      className={`font-display text-2xl sm:text-3xl font-bold tracking-tight leading-tight ${
                        isLightCard ? 'text-[#080B0E]' : 'text-[#F1EFE8]'
                      }`}
                    >
                      {domain.title}
                    </h3>
                    <p
                      className={`text-sm leading-relaxed ${
                        isLightCard ? 'text-[#080B0E]/75' : 'text-[#F1EFE8]/75'
                      }`}
                    >
                      {domain.subtitle}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => setSelectedDomain(domain)}
                    aria-label={`Inspect ${domain.title} research dossier`}
                    className={`inline-flex items-center gap-2 px-4 py-2.5 font-mono text-xs whitespace-nowrap shrink-0 border transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 ${
                      isLightCard
                        ? 'border-[#080B0E]/30 text-[#080B0E] hover:bg-[#080B0E] hover:text-[#F1EFE8] focus-visible:outline-[#080B0E]'
                        : 'border-white/30 text-[#F1EFE8] hover:border-[#00B8B0] hover:text-[#00B8B0] focus-visible:outline-[#00B8B0]'
                    }`}
                  >
                    <span>Inspect inquiry</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Exhibition Domain Dossier Modal */}
      {selectedDomain && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="domain-modal-title"
          className="fixed inset-0 z-50 bg-[#080B0E]/85 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
          onClick={() => setSelectedDomain(null)}
        >
          <div
            className="w-full max-w-2xl bg-[#080B0E] border border-white/20 text-[#F1EFE8] p-6 sm:p-10 space-y-6 max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 pb-5 border-b border-white/10">
              <div className="space-y-1">
                <p className="font-mono text-xs text-[#00B8B0]">
                  DOM-{selectedDomain.index} · {selectedDomain.family}
                </p>
                <h3 id="domain-modal-title" className="font-display text-2xl sm:text-3xl font-bold">
                  {selectedDomain.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedDomain(null)}
                aria-label="Close research dossier"
                className="w-10 h-10 inline-flex items-center justify-center border border-white/20 text-[#F1EFE8] hover:border-[#FF655D] hover:text-[#FF655D] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <p className="font-serif italic text-xl text-[#F1EFE8]/90 leading-relaxed">
              {selectedDomain.summary}
            </p>

            <div className="space-y-3 pt-2">
              <h4 className="font-mono text-xs uppercase tracking-[0.14em] text-[#F1EFE8]/55">
                Foundational Research Questions
              </h4>
              <ul className="space-y-3">
                {selectedDomain.questions.map((question, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-3 text-sm sm:text-base text-[#F1EFE8]/80 pb-3 border-b border-white/10 last:border-b-0"
                  >
                    <span className="font-mono text-xs text-[#00B8B0] mt-1 tabular-nums">
                      0{idx + 1}
                    </span>
                    <span>{question}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#F1EFE8]/50">
                  Methodological Posture
                </p>
                <p className="text-sm text-[#F1EFE8]/80 mt-1">{selectedDomain.methodology}</p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedDomain(null)}
                className="px-4 py-2 font-mono text-xs border border-white/25 hover:border-[#00B8B0] hover:text-[#00B8B0] cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
