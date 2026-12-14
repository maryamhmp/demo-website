import { useRef, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import {
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react';
import { NeuralCanvas } from './NeuralCanvas';

interface HeroSectionProps {
  onExploreResearch: () => void;
  onExploreTools: () => void;
}

const CONCEPT_CHAIN = ['Human', 'Intelligence', 'Knowledge', 'Wisdom', 'Flourishing'];

export function HeroSection({ onExploreResearch, onExploreTools }: HeroSectionProps) {
  const [imageError, setImageError] = useState(false);
  const sectionRef = useRef<HTMLElement | null>(null);

  // Subtle pointer-reactive parallax for the blended hero sculpture
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const smoothX = useSpring(pointerX, { stiffness: 45, damping: 20 });
  const smoothY = useSpring(pointerY, { stiffness: 45, damping: 20 });

  // Scroll-linked cinematic depth
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });
  const scrollShiftY = useTransform(scrollYProgress, [0, 1], [0, 75]);
  const scrollScale = useTransform(scrollYProgress, [0, 1], [1, 1.07]);
  const scrollFade = useTransform(scrollYProgress, [0, 0.85], [1, 0.2]);

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    pointerX.set(nx * -26);
    pointerY.set(ny * -18);
  };

  const handlePointerLeave = () => {
    pointerX.set(0);
    pointerY.set(0);
  };

  return (
    <section
      ref={sectionRef}
      id="top"
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative min-h-screen bg-[#080B0E] text-[#F1EFE8] pt-24 pb-14 lg:pt-28 lg:pb-16 overflow-hidden border-b border-white/10"
    >
      {/* Ambient Neural Filament Particle Field */}
      <NeuralCanvas />

      {/* Flowing & Seamlessly Blended Cyber-Organic Background Artwork */}
      <motion.div
        aria-hidden="true"
        style={{
          x: smoothX,
          y: scrollShiftY,
          scale: scrollScale,
          opacity: scrollFade,
        }}
        className="pointer-events-none absolute inset-0 z-[1] flex items-center justify-end overflow-hidden"
      >
        <motion.div
          style={{ y: smoothY }}
          className="relative w-full h-full flex items-center justify-end"
        >
          {/* Breathing luminescence aura synced behind the cyber-organic figure */}
          <div
            className="animate-aura-drift absolute right-[6%] top-[16%] w-[680px] h-[680px] rounded-full blur-[130px]"
            style={{
              background:
                'radial-gradient(circle, rgba(0,184,176,0.42) 0%, rgba(255,101,93,0.34) 48%, rgba(67,206,232,0.12) 72%, transparent 82%)',
            }}
          />

          {/* Flowing SVG energy currents harmonizing with the sculpture ribbons */}
          <svg
            viewBox="0 0 1440 810"
            className="absolute inset-0 w-full h-full object-cover opacity-55 mix-blend-screen"
            preserveAspectRatio="xMidYMid slice"
          >
            <path
              d="M 1460 320 C 1180 280, 960 440, 740 560 C 560 650, 340 610, -40 720"
              fill="none"
              stroke="#00B8B0"
              strokeWidth="1.5"
              className="animate-ribbon-flow"
            />
            <path
              d="M 1480 410 C 1220 460, 1010 310, 810 420 C 620 520, 410 710, -40 640"
              fill="none"
              stroke="#FF655D"
              strokeWidth="1.25"
              className="animate-ribbon-flow"
              style={{ animationDelay: '-5s' }}
            />
            <path
              d="M 1440 240 C 1140 160, 920 260, 760 190 C 600 120, 380 220, 120 140"
              fill="none"
              stroke="#43CEE8"
              strokeWidth="1"
              className="animate-ribbon-flow"
              style={{ animationDelay: '-9s' }}
            />
          </svg>

          {/* High-res flowing cyber-organic sculpture blended directly into #080B0E */}
          {!imageError && (
            <div className="animate-float-breath relative w-full h-full">
              <img
                src="/src/assets/images/hero_flowing_cyberorganic_1797256545534.jpg"
                alt="Weightless cyber-organic human figure surrounded by flowing coral and teal light trails"
                referrerPolicy="no-referrer"
                onError={() => setImageError(true)}
                className="w-full h-full object-cover object-[76%_46%] lg:object-right mix-blend-screen opacity-85 lg:opacity-95 select-none"
                style={{
                  maskImage:
                    'radial-gradient(ellipse 78% 85% at 72% 48%, #000 52%, rgba(0,0,0,0.45) 75%, transparent 100%)',
                  WebkitMaskImage:
                    'radial-gradient(ellipse 78% 85% at 72% 48%, #000 52%, rgba(0,0,0,0.45) 75%, transparent 100%)',
                }}
              />
            </div>
          )}
        </motion.div>

        {/* Left & vertical editorial contrast scrim so typography stays crisp over any viewport width */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#080B0E] via-[#080B0E]/82 to-transparent lg:via-[#080B0E]/68"
        />
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#080B0E] to-transparent"
        />
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-[#080B0E]/90 to-transparent"
        />
      </motion.div>

      <div className="film-grain pointer-events-none absolute inset-0 z-[2] opacity-55" aria-hidden="true" />

      {/* Foreground Editorial Content */}
      <div className="relative z-10 max-w-[1440px] mx-auto px-6 lg:px-12 flex flex-col justify-between min-h-[calc(100vh-10rem)]">
        {/* Top institutional attribution strip */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-8 border-b border-white/10">
          <p className="font-mono text-xs tracking-[0.18em] text-[#F1EFE8]/65 uppercase">
            Institute for Human Flourishing
          </p>
          <p className="font-mono text-xs tracking-[0.14em] text-[#00B8B0]">
            Center for AI Epistemics &amp; Human Flourishing
          </p>
        </div>

        {/* Asymmetric Typographic Foreground */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 py-14 lg:py-20 items-center flex-1">
          <div className="lg:col-span-7 flex flex-col justify-between gap-10">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
              className="space-y-8"
            >
              <h1 className="font-display text-5xl sm:text-6xl lg:text-[4.85rem] xl:text-[5.5rem] font-bold tracking-[-0.03em] leading-[0.95] text-[#F1EFE8] max-w-2xl">
                Augmenting Human Understanding.
              </h1>

              <p className="font-serif italic text-2xl sm:text-3xl text-[#F1EFE8]/90 max-w-xl leading-snug">
                Artificial intelligence in service of knowledge, wisdom, and human flourishing.
              </p>

              <p className="text-base sm:text-lg text-[#F1EFE8]/75 max-w-xl leading-relaxed tracking-[0.01em]">
                AI is not the destination. We examine how synthetic intelligence can operate as an
                epistemic instrument—expanding perception, sharpening reasoning, and strengthening
                human agency.
              </p>
            </motion.div>

            {/* Primary CTA & Conceptual Chain */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
              className="space-y-8 pt-2"
            >
              <div className="flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={onExploreResearch}
                  className="inline-flex items-center gap-3 px-6 py-3.5 text-sm font-medium text-[#080B0E] bg-[#F1EFE8] hover:bg-[#00B8B0] hover:text-[#080B0E] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#00B8B0]"
                >
                  <span>Explore our research</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>

                <button
                  type="button"
                  onClick={onExploreTools}
                  className="inline-flex items-center gap-2 px-5 py-3.5 text-sm font-mono text-[#F1EFE8]/90 border border-white/25 bg-[#080B0E]/45 backdrop-blur-sm hover:border-[#FF655D] hover:text-[#FF655D] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF655D]"
                >
                  <span>Enter Epistemic Lab</span>
                </button>
              </div>

              <div className="pt-4 border-t border-white/10 flex flex-wrap items-center gap-x-3 gap-y-2 font-mono text-xs text-[#F1EFE8]/60 max-w-xl">
                {CONCEPT_CHAIN.map((term, index) => (
                  <span key={term} className="inline-flex items-center gap-3">
                    <span className={index === CONCEPT_CHAIN.length - 1 ? 'text-[#39ED9C]' : 'text-[#F1EFE8]/85'}>
                      {term}
                    </span>
                    {index < CONCEPT_CHAIN.length - 1 && (
                      <span aria-hidden="true" className="text-[#00B8B0]">
                        →
                      </span>
                    )}
                  </span>
                ))}
              </div>
            </motion.div>
          </div>
        </div>

        {/* Bottom Exhibition Index Line */}
        <div className="pt-6 border-t border-white/10 flex flex-wrap items-center justify-between gap-4 font-mono text-xs text-[#F1EFE8]/60">
          <span>01 / Human · Knowledge · Intelligence</span>
          <span>Better ways of knowing. Better ways of being.</span>
        </div>
      </div>
    </section>
  );
}
