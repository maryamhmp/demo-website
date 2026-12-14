import { useState } from 'react';

const FLOURISHING_PILLARS = [
  {
    index: 'I',
    title: 'Intellectual Vitality',
    detail: 'Curiosity that deepens rather than atrophies when knowledge is abundant.',
  },
  {
    index: 'II',
    title: 'Contemplative Depth',
    detail: 'Protected space for unhurried reflection, wonder, and meaning-making.',
  },
  {
    index: 'III',
    title: 'Ecological & Civic Continuity',
    detail: 'Tools accountable to living communities and shared planetary flourishing.',
  },
];

export function FlourishingSection() {
  const [activeLayer, setActiveLayer] = useState<'roots' | 'canopy' | 'bloom'>('bloom');

  return (
    <section
      id="flourishing"
      className="relative bg-[#F1EFE8] text-[#11161A] py-28 lg:py-36 border-b border-[#11161A]/15 overflow-hidden"
    >
      {/* Subtle botanical ambient gradients (Botanical Peach, Soft Lavender, Mint) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-[-8%] w-[520px] h-[520px] rounded-full opacity-55 blur-[120px]"
        style={{
          background:
            'radial-gradient(circle, rgba(244,195,182,0.85) 0%, rgba(200,167,232,0.45) 50%, transparent 75%)',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-[-10%] right-[-6%] w-[540px] h-[540px] rounded-full opacity-55 blur-[120px]"
        style={{
          background:
            'radial-gradient(circle, rgba(159,227,207,0.75) 0%, rgba(244,195,182,0.4) 55%, transparent 75%)',
        }}
      />

      <div className="relative z-10 max-w-[1440px] mx-auto px-6 lg:px-12">
        <div className="flex flex-wrap items-center justify-between gap-4 pb-8 border-b border-[#11161A]/15 mb-14">
          <span className="font-mono text-xs tracking-[0.16em] uppercase text-[#064D56]">
            05 · The Flourishing Human
          </span>
          <span className="font-mono text-xs text-[#11161A]/65">
            From Artificial Intelligence to Eudaimonia
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Botanical Artwork Plate */}
          <div className="lg:col-span-6">
            <div className="border border-[#11161A]/15 bg-[#F7F5EE] p-6 sm:p-8">
              <div className="relative aspect-[4/5] w-full overflow-hidden bg-gradient-to-b from-[#F4C3B6]/35 via-[#F1EFE8] to-[#9FE3CF]/35 border border-[#11161A]/10">
                <svg
                  viewBox="0 0 480 600"
                  role="img"
                  aria-label="Contemplative human silhouette interwoven with translucent botanical roots, stems, and blossoms"
                  className="w-full h-full"
                >
                  <defs>
                    <radialGradient id="auraPeach" cx="50%" cy="38%" r="48%">
                      <stop offset="0%" stopColor="#F4C3B6" stopOpacity="0.9" />
                      <stop offset="55%" stopColor="#C8A7E8" stopOpacity="0.45" />
                      <stop offset="100%" stopColor="#F1EFE8" stopOpacity="0" />
                    </radialGradient>
                    <linearGradient id="silhouetteGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#064D56" stopOpacity="0.18" />
                      <stop offset="100%" stopColor="#11161A" stopOpacity="0.08" />
                    </linearGradient>
                  </defs>

                  <rect width="480" height="600" fill="url(#auraPeach)" />

                  {/* Contemplative human figure silhouette */}
                  <path
                    d="M240 128 C206 128 184 154 184 188 C184 218 202 240 212 262 C156 280 128 334 130 436 L350 436 C352 334 324 280 268 262 C278 240 296 218 296 188 C296 154 274 128 240 128 Z"
                    fill="url(#silhouetteGrad)"
                    stroke="#064D56"
                    strokeOpacity="0.22"
                    strokeWidth="1"
                  />

                  {/* Organic Root System */}
                  <g
                    opacity={activeLayer === 'roots' ? 1 : 0.45}
                    className="transition-opacity duration-300"
                  >
                    <path
                      d="M240 420 C240 465 215 495 168 538 M240 420 C240 475 268 505 314 544 M240 432 C236 485 232 515 224 560 M220 460 C196 486 168 492 138 504 M262 458 C288 486 318 494 348 510"
                      fill="none"
                      stroke="#064D56"
                      strokeWidth="1.5"
                    />
                  </g>

                  {/* Ascending Stems & Vascular Branches */}
                  <g
                    opacity={activeLayer === 'canopy' ? 1 : 0.65}
                    className="transition-opacity duration-300"
                  >
                    <path
                      d="M240 425 C238 350 242 275 240 185"
                      fill="none"
                      stroke="#064D56"
                      strokeWidth="1.6"
                    />
                    <path
                      d="M240 315 C205 288 176 254 164 214 M240 285 C276 260 306 232 322 190 M240 245 C216 218 202 188 198 152"
                      fill="none"
                      stroke="#064D56"
                      strokeOpacity="0.7"
                      strokeWidth="1.2"
                    />
                  </g>

                  {/* Translucent Botanical Blossoms */}
                  <g
                    opacity={activeLayer === 'bloom' ? 1 : 0.55}
                    className="transition-opacity duration-300"
                  >
                    <ellipse
                      cx="240"
                      cy="158"
                      rx="22"
                      ry="36"
                      fill="#C8A7E8"
                      fillOpacity="0.65"
                    />
                    <ellipse
                      cx="212"
                      cy="174"
                      rx="18"
                      ry="30"
                      transform="rotate(-28 212 174)"
                      fill="#F4C3B6"
                      fillOpacity="0.82"
                    />
                    <ellipse
                      cx="268"
                      cy="174"
                      rx="18"
                      ry="30"
                      transform="rotate(28 268 174)"
                      fill="#9FE3CF"
                      fillOpacity="0.78"
                    />
                    <ellipse
                      cx="164"
                      cy="210"
                      rx="26"
                      ry="14"
                      transform="rotate(-22 164 210)"
                      fill="#FF655D"
                      fillOpacity="0.32"
                    />
                    <ellipse
                      cx="322"
                      cy="188"
                      rx="26"
                      ry="14"
                      transform="rotate(24 322 188)"
                      fill="#00B8B0"
                      fillOpacity="0.34"
                    />
                    <circle cx="240" cy="182" r="7" fill="#064D56" fillOpacity="0.55" />
                  </g>
                </svg>

                {/* Layer focus buttons */}
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-2 bg-[#F1EFE8]/90 backdrop-blur-sm border border-[#11161A]/15 px-3 py-2">
                  <span className="font-mono text-[11px] text-[#11161A]/70">
                    Plate 05 · Botanical Horizon
                  </span>
                  <div className="flex items-center gap-1">
                    {(['roots', 'canopy', 'bloom'] as const).map((layer) => (
                      <button
                        key={layer}
                        type="button"
                        onClick={() => setActiveLayer(layer)}
                        className={`px-2.5 py-1 font-mono text-[11px] capitalize transition-colors cursor-pointer ${
                          activeLayer === layer
                            ? 'bg-[#11161A] text-[#F1EFE8]'
                            : 'text-[#11161A]/65 hover:text-[#11161A]'
                        }`}
                      >
                        {layer}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Editorial Narrative */}
          <div className="lg:col-span-6 space-y-10">
            <div className="space-y-6">
              <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-[-0.025em] leading-[1.02] text-[#11161A]">
                Beyond artificial intelligence.{' '}
                <span className="font-serif italic font-normal text-[#064D56]">
                  Toward human flourishing.
                </span>
              </h2>

              <p className="text-lg text-[#11161A]/80 leading-relaxed max-w-xl">
                This shift in light marks the center’s philosophical core: computational power is
                meaningful only to the degree that it deepens human wisdom, strengthens agency, and
                enriches the lived fabric of human life.
              </p>
            </div>

            <div className="divide-y divide-[#11161A]/15 border-t border-b border-[#11161A]/15">
              {FLOURISHING_PILLARS.map((pillar) => (
                <div key={pillar.index} className="py-5 flex items-start gap-6">
                  <span className="font-mono text-xs text-[#064D56] pt-1 w-6 shrink-0">
                    {pillar.index}
                  </span>
                  <div className="space-y-1">
                    <h3 className="font-display text-xl font-semibold text-[#11161A]">
                      {pillar.title}
                    </h3>
                    <p className="text-sm sm:text-base text-[#11161A]/75 leading-relaxed">
                      {pillar.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
