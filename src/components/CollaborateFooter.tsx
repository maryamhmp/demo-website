import { useState } from 'react';
import { ArrowUpRight, CheckCircle2 } from 'lucide-react';

interface CollaborateFooterProps {
  onNavigate: (id: string) => void;
}

const INQUIRY_TRACKS = [
  'Visiting Fellowship',
  'Epistemic Tool Co-Design',
  'Academic Partnership',
  'General Dialogue',
];

export function CollaborateFooter({ onNavigate }: CollaborateFooterProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [affiliation, setAffiliation] = useState('');
  const [track, setTrack] = useState(INQUIRY_TRACKS[0]);
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setSubmitted(true);
  };

  return (
    <>
      {/* Section 08: Institutional Collaboration */}
      <section
        id="collaborate"
        className="bg-[#080B0E] text-[#F1EFE8] py-24 lg:py-32 border-b border-white/10"
      >
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            {/* Closing Philosophical Invitation */}
            <div className="lg:col-span-6 space-y-8">
              <span className="block font-mono text-xs tracking-[0.16em] uppercase text-[#39ED9C]">
                08 · Collaborate
              </span>
              <h2 className="font-serif italic text-4xl sm:text-5xl lg:text-[3.5rem] leading-[1.1] text-[#F1EFE8]">
                What could humanity become with better tools for knowing?
              </h2>
              <p className="text-base sm:text-lg text-[#F1EFE8]/75 leading-relaxed max-w-xl">
                We welcome dialogue with philosophers, cognitive scientists, artists, designers, and
                technologists interested in building epistemic instruments that strengthen human
                flourishing.
              </p>

              <div className="pt-4 border-t border-white/10 grid grid-cols-1 sm:grid-cols-2 gap-6 font-mono text-xs text-[#F1EFE8]/65">
                <div>
                  <p className="text-[#F1EFE8]/45 uppercase tracking-wider mb-1">Parent Institution</p>
                  <p className="text-[#F1EFE8]/85">Institute for Human Flourishing</p>
                </div>
                <div>
                  <p className="text-[#F1EFE8]/45 uppercase tracking-wider mb-1">Center Motto</p>
                  <p className="text-[#F1EFE8]/85">Better ways of knowing. Better ways of being.</p>
                </div>
              </div>
            </div>

            {/* Institutional Inquiry Form */}
            <div className="lg:col-span-6 border border-white/15 bg-[#064D56]/10 p-6 sm:p-10">
              {submitted ? (
                <div className="py-10 space-y-5">
                  <CheckCircle2 className="w-8 h-8 text-[#39ED9C]" />
                  <h3 className="font-display text-2xl font-bold">Inquiry recorded.</h3>
                  <p className="text-base text-[#F1EFE8]/75 leading-relaxed">
                    Thank you, {name}. Your note regarding <span className="text-[#F1EFE8]">{track}</span>{' '}
                    has been prepared for review by the Center for AI Epistemics and Human
                    Flourishing.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setName('');
                      setEmail('');
                      setAffiliation('');
                      setMessage('');
                    }}
                    className="px-4 py-2.5 font-mono text-xs border border-white/25 hover:border-[#00B8B0] hover:text-[#00B8B0] cursor-pointer"
                  >
                    Submit another inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label htmlFor="collab-name" className="block font-mono text-xs text-[#F1EFE8]/70">
                        Full Name
                      </label>
                      <input
                        id="collab-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Dr. / Prof. / Name"
                        className="w-full bg-[#080B0E] border border-white/20 px-4 py-3 text-sm text-[#F1EFE8] focus:outline-none focus:border-[#00B8B0]"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label htmlFor="collab-email" className="block font-mono text-xs text-[#F1EFE8]/70">
                        Institutional Email
                      </label>
                      <input
                        id="collab-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="name@institution.edu"
                        className="w-full bg-[#080B0E] border border-white/20 px-4 py-3 text-sm text-[#F1EFE8] focus:outline-none focus:border-[#00B8B0]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label htmlFor="collab-affiliation" className="block font-mono text-xs text-[#F1EFE8]/70">
                        Affiliation / Studio
                      </label>
                      <input
                        id="collab-affiliation"
                        type="text"
                        value={affiliation}
                        onChange={(e) => setAffiliation(e.target.value)}
                        placeholder="University, Lab, or Independent"
                        className="w-full bg-[#080B0E] border border-white/20 px-4 py-3 text-sm text-[#F1EFE8] focus:outline-none focus:border-[#00B8B0]"
                      />
                    </div>

                    <div className="space-y-1.5">
                      <label htmlFor="collab-track" className="block font-mono text-xs text-[#F1EFE8]/70">
                        Collaboration Track
                      </label>
                      <select
                        id="collab-track"
                        value={track}
                        onChange={(e) => setTrack(e.target.value)}
                        className="w-full bg-[#080B0E] border border-white/20 px-4 py-3 text-sm text-[#F1EFE8] focus:outline-none focus:border-[#00B8B0]"
                      >
                        {INQUIRY_TRACKS.map((option) => (
                          <option key={option} value={option}>
                            {option}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="collab-message" className="block font-mono text-xs text-[#F1EFE8]/70">
                      Research Question or Proposal
                    </label>
                    <textarea
                      id="collab-message"
                      rows={4}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Share your epistemic inquiry, fellowship interest, or collaboration proposal..."
                      className="w-full bg-[#080B0E] border border-white/20 px-4 py-3 text-sm text-[#F1EFE8] focus:outline-none focus:border-[#00B8B0] resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 font-mono text-xs uppercase tracking-wider bg-[#F1EFE8] text-[#080B0E] hover:bg-[#00B8B0] transition-colors cursor-pointer"
                  >
                    <span>Send inquiry</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Section 09: Minimal Institutional Footer */}
      <footer className="bg-[#080B0E] text-[#F1EFE8] py-12">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-1">
            <p className="font-display text-base font-bold">
              Center for AI Epistemics and Human Flourishing
            </p>
            <p className="font-mono text-xs text-[#F1EFE8]/55">
              Within the Institute for Human Flourishing · Better ways of knowing. Better ways of
              being.
            </p>
          </div>

          <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-6 font-mono text-xs text-[#F1EFE8]/65">
            {['research', 'tools', 'publications', 'people', 'about'].map((section) => (
              <a
                key={section}
                href={`#${section}`}
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate(section);
                }}
                className="capitalize hover:text-[#00B8B0] transition-colors"
              >
                {section}
              </a>
            ))}
          </nav>
        </div>
      </footer>
    </>
  );
}
