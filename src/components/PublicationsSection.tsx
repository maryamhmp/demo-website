import { useState } from 'react';
import { ArrowUpRight, Check, Copy, X } from 'lucide-react';
import { PUBLICATIONS, type Publication } from '../data/instituteData';

type FilterType = 'All' | Publication['type'];

const FILTERS: FilterType[] = ['All', 'Monograph', 'Working Paper', 'Essay'];

export function PublicationsSection() {
  const [filter, setFilter] = useState<FilterType>('All');
  const [activePub, setActivePub] = useState<Publication | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const visiblePublications =
    filter === 'All' ? PUBLICATIONS : PUBLICATIONS.filter((p) => p.type === filter);

  const handleCopyBibtex = async (pub: Publication) => {
    try {
      await navigator.clipboard.writeText(pub.bibtex);
      setCopiedId(pub.id);
      setTimeout(() => setCopiedId(null), 2200);
    } catch {
      setCopiedId(null);
    }
  };

  return (
    <section
      id="publications"
      className="bg-[#F1EFE8] text-[#11161A] py-24 lg:py-32 border-b border-[#11161A]/15"
    >
      <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
        {/* Journal Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-10 border-b border-[#11161A]/20">
          <div className="space-y-4">
            <span className="block font-mono text-xs tracking-[0.16em] uppercase text-[#064D56]">
              06 · Publications &amp; Intellectual Work
            </span>
            <h2 className="font-display text-4xl sm:text-5xl font-bold tracking-[-0.025em]">
              Working Monographs &amp; Essays
            </h2>
          </div>

          {/* Filter Tabs */}
          <div
            role="tablist"
            aria-label="Filter publications by format"
            className="flex flex-wrap items-center gap-1 p-1 border border-[#11161A]/20 bg-[#EBE8DF]"
          >
            {FILTERS.map((tab) => (
              <button
                key={tab}
                role="tab"
                aria-selected={filter === tab}
                type="button"
                onClick={() => setFilter(tab)}
                className={`px-3.5 py-2 font-mono text-xs transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  filter === tab
                    ? 'bg-[#11161A] text-[#F1EFE8]'
                    : 'text-[#11161A]/70 hover:text-[#11161A]'
                }`}
              >
                {tab === 'All' ? 'All Works' : `${tab}s`}
              </button>
            ))}
          </div>
        </div>

        {/* Academic Broadsheet List */}
        <div className="divide-y divide-[#11161A]/15">
          {visiblePublications.map((pub) => (
            <article
              key={pub.id}
              className="py-10 lg:py-12 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start"
            >
              {/* Left Monospace Metadata Column */}
              <div className="lg:col-span-3 space-y-2 font-mono text-xs text-[#11161A]/65">
                <p className="text-[#064D56] font-medium">{pub.id}</p>
                <p>{pub.volume}</p>
                <p className="tabular-nums">
                  {pub.year} · {pub.readTime}
                </p>
              </div>

              {/* Center Title & Serif Abstract */}
              <div className="lg:col-span-7 space-y-4">
                <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-tight leading-tight text-[#11161A]">
                  {pub.title}
                </h3>
                <p className="font-serif text-xl sm:text-[1.35rem] leading-relaxed text-[#11161A]/85 max-w-prose">
                  {pub.abstract}
                </p>
                <div className="flex flex-wrap items-center gap-2 font-mono text-xs text-[#11161A]/55 pt-1">
                  <span>{pub.authors}</span>
                  {pub.keywords.map((kw) => (
                    <span key={kw} className="inline-flex items-center gap-2">
                      <span aria-hidden="true">·</span>
                      <span>{kw}</span>
                    </span>
                  ))}
                </div>
              </div>

              {/* Right Action */}
              <div className="lg:col-span-2 flex lg:justify-end">
                <button
                  type="button"
                  onClick={() => setActivePub(pub)}
                  className="inline-flex items-center gap-2 px-4 py-2.5 font-mono text-xs border border-[#11161A]/30 text-[#11161A] hover:bg-[#11161A] hover:text-[#F1EFE8] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Read excerpt</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Archival Reading Room Modal */}
      {activePub && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="pub-modal-title"
          className="fixed inset-0 z-50 bg-[#080B0E]/80 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
          onClick={() => setActivePub(null)}
        >
          <div
            className="w-full max-w-2xl bg-[#F1EFE8] text-[#11161A] border border-[#11161A]/25 p-6 sm:p-10 space-y-6 max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 pb-5 border-b border-[#11161A]/15">
              <div className="space-y-1.5">
                <p className="font-mono text-xs text-[#064D56]">
                  {activePub.id} · {activePub.volume} · {activePub.year}
                </p>
                <h3
                  id="pub-modal-title"
                  className="font-display text-2xl sm:text-3xl font-bold leading-tight"
                >
                  {activePub.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActivePub(null)}
                aria-label="Close publication excerpt"
                className="w-10 h-10 inline-flex items-center justify-center border border-[#11161A]/20 hover:bg-[#11161A] hover:text-[#F1EFE8] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-4">
              <p className="font-mono text-xs uppercase tracking-[0.12em] text-[#11161A]/55">
                Opening Excerpt
              </p>
              <p className="font-serif text-xl sm:text-2xl leading-relaxed text-[#11161A]/90 first-letter:text-5xl first-letter:font-serif first-letter:font-semibold first-letter:float-left first-letter:mr-3 first-letter:leading-none">
                {activePub.fullExcerpt}
              </p>
            </div>

            <div className="pt-5 border-t border-[#11161A]/15 flex flex-wrap items-center justify-between gap-4">
              <button
                type="button"
                onClick={() => handleCopyBibtex(activePub)}
                className="inline-flex items-center gap-2 px-4 py-2 font-mono text-xs border border-[#11161A]/25 hover:bg-[#11161A] hover:text-[#F1EFE8] transition-colors cursor-pointer"
              >
                {copiedId === activePub.id ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-[#064D56]" />
                    <span>BibTeX copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span>Copy BibTeX citation</span>
                  </>
                )}
              </button>

              <span className="font-mono text-xs text-[#11161A]/60">
                {activePub.authors}
              </span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
