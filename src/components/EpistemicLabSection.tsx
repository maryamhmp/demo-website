import { useState } from 'react';
import { RotateCcw, Plus, ArrowRight } from 'lucide-react';
import { EPISTEMIC_TOOLS, type EpistemicTool } from '../data/instituteData';

const SOCRATIC_PROMPTS = [
  'Artificial intelligence should automate expert judgment whenever benchmarks show higher accuracy.',
  'Faster access to synthesized knowledge automatically leads to wiser human decisions.',
  'Personal epistemic sovereignty is compatible with relying on opaque neural recommendations.',
];

interface ArgumentNode {
  id: string;
  kind: 'Thesis' | 'Premise' | 'Objection' | 'Synthesis';
  text: string;
  active: boolean;
}

const INITIAL_ARGUMENT_NODES: ArgumentNode[] = [
  {
    id: 'n1',
    kind: 'Thesis',
    text: 'Epistemic tools should optimize for human understanding rather than answer velocity.',
    active: true,
  },
  {
    id: 'n2',
    kind: 'Premise',
    text: 'Comprehension requires active reconstruction of reasons, not passive receipt of conclusions.',
    active: true,
  },
  {
    id: 'n3',
    kind: 'Objection',
    text: 'Time-critical domains (triage, crisis response) sometimes require immediate synthesis over deliberation.',
    active: true,
  },
  {
    id: 'n4',
    kind: 'Synthesis',
    text: 'Interfaces should separate rapid situational alerting from reflective epistemic deliberation modes.',
    active: true,
  },
];

function SocraticSandbox() {
  const [claim, setClaim] = useState(SOCRATIC_PROMPTS[0]);
  const [depth, setDepth] = useState(1);

  const normalized = claim.trim() || SOCRATIC_PROMPTS[0];
  const lower = normalized.toLowerCase();

  const probes = [
    {
      layer: '01 · Conceptual Clarification',
      question: lower.includes('accuracy') || lower.includes('benchmark')
        ? 'When you invoke "accuracy" or benchmarks, which dimensions of human context or value trade-offs are omitted from that metric?'
        : 'Which key term in your statement carries an unstated normative assumption?',
      tension: 'Definitions silently encode what a community chooses to count as evidence.',
    },
    {
      layer: '02 · Hidden Presupposition',
      question:
        'What must already be true about human cognition or institutional accountability for this claim to hold across edge cases?',
      tension: 'Examine whether fluency or efficiency is standing in for warranted trust.',
    },
    {
      layer: '03 · Steelman Counter-Hypothesis',
      question:
        'If a thoughtful critic argued the exact opposite—not out of fear of technology, but out of care for human agency—what would their strongest premise be?',
      tension: 'Holding the strongest counter-argument in view tests whether your thesis adapts or fractures.',
    },
  ];

  return (
    <div className="space-y-6">
      <div className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <label
            htmlFor="socratic-claim-input"
            className="font-mono text-xs uppercase tracking-[0.12em] text-[#00B8B0]"
          >
            Enter a claim to interrogate
          </label>
          <button
            type="button"
            onClick={() => {
              setClaim(SOCRATIC_PROMPTS[0]);
              setDepth(1);
            }}
            className="inline-flex items-center gap-1.5 font-mono text-xs text-[#F1EFE8]/60 hover:text-[#F1EFE8] cursor-pointer"
          >
            <RotateCcw className="w-3 h-3" />
            <span>Reset</span>
          </button>
        </div>

        <textarea
          id="socratic-claim-input"
          rows={2}
          value={claim}
          onChange={(e) => setClaim(e.target.value)}
          className="w-full bg-[#080B0E] border border-white/20 px-4 py-3 text-sm text-[#F1EFE8] focus:outline-none focus:border-[#00B8B0] resize-none"
          placeholder="State a thesis or technological assumption..."
        />

        <div className="flex flex-wrap gap-2">
          {SOCRATIC_PROMPTS.map((preset, index) => (
            <button
              key={index}
              type="button"
              onClick={() => {
                setClaim(preset);
                setDepth(1);
              }}
              className={`px-3 py-1.5 font-mono text-[11px] border transition-colors cursor-pointer ${
                claim === preset
                  ? 'border-[#00B8B0] text-[#00B8B0] bg-[#064D56]/25'
                  : 'border-white/15 text-[#F1EFE8]/60 hover:border-white/35'
              }`}
            >
              Prompt 0{index + 1}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-3 pt-2">
        {probes.slice(0, depth).map((probe) => (
          <div
            key={probe.layer}
            className="border border-white/15 bg-[#080B0E] p-5 space-y-2"
          >
            <p className="font-mono text-xs text-[#43CEE8]">{probe.layer}</p>
            <p className="font-serif italic text-xl text-[#F1EFE8] leading-snug">
              {probe.question}
            </p>
            <p className="text-xs text-[#F1EFE8]/60 pt-1">{probe.tension}</p>
          </div>
        ))}
      </div>

      {depth < probes.length && (
        <button
          type="button"
          onClick={() => setDepth((d) => Math.min(probes.length, d + 1))}
          className="inline-flex items-center gap-2 px-4 py-2.5 font-mono text-xs border border-[#00B8B0] text-[#00B8B0] hover:bg-[#00B8B0] hover:text-[#080B0E] transition-colors cursor-pointer"
        >
          <span>Deepen inquiry layer</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      )}
    </div>
  );
}

function ArgumentMapperSandbox() {
  const [nodes, setNodes] = useState<ArgumentNode[]>(INITIAL_ARGUMENT_NODES);
  const [newNodeText, setNewNodeText] = useState('');
  const [newNodeKind, setNewNodeKind] = useState<ArgumentNode['kind']>('Premise');

  const activeCount = nodes.filter((n) => n.active).length;

  const toggleNode = (id: string) => {
    setNodes((prev) =>
      prev.map((node) => (node.id === id ? { ...node, active: !node.active } : node))
    );
  };

  const handleAddNode = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = newNodeText.trim();
    if (!trimmed) return;
    setNodes((prev) => [
      ...prev,
      {
        id: `n-${Date.now()}`,
        kind: newNodeKind,
        text: trimmed,
        active: true,
      },
    ]);
    setNewNodeText('');
  };

  const kindColor = (kind: ArgumentNode['kind']) => {
    switch (kind) {
      case 'Thesis':
        return '#F1EFE8';
      case 'Premise':
        return '#00B8B0';
      case 'Objection':
        return '#FF655D';
      case 'Synthesis':
        return '#39ED9C';
    }
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-white/10">
        <span className="font-mono text-xs text-[#F1EFE8]/65 tabular-nums">
          Active nodes: {activeCount} / {nodes.length} · Click any node to test coherence
        </span>
        <button
          type="button"
          onClick={() => setNodes(INITIAL_ARGUMENT_NODES)}
          className="inline-flex items-center gap-1.5 font-mono text-xs text-[#F1EFE8]/60 hover:text-[#F1EFE8] cursor-pointer"
        >
          <RotateCcw className="w-3 h-3" />
          <span>Reset map</span>
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {nodes.map((node) => (
          <button
            key={node.id}
            type="button"
            onClick={() => toggleNode(node.id)}
            className={`text-left p-4 border transition-opacity cursor-pointer ${
              node.active
                ? 'border-white/20 bg-[#080B0E] opacity-100'
                : 'border-white/10 bg-[#080B0E]/40 opacity-45'
            }`}
          >
            <div className="flex items-center justify-between gap-2 mb-2">
              <span
                className="font-mono text-[11px] uppercase tracking-[0.12em]"
                style={{ color: kindColor(node.kind) }}
              >
                {node.kind}
              </span>
              <span className="font-mono text-[11px] text-[#F1EFE8]/45">
                {node.active ? 'Included' : 'Suspended'}
              </span>
            </div>
            <p className="text-sm text-[#F1EFE8]/85 leading-relaxed">{node.text}</p>
          </button>
        ))}
      </div>

      <form onSubmit={handleAddNode} className="pt-2 flex flex-col sm:flex-row gap-2">
        <select
          aria-label="Node type"
          value={newNodeKind}
          onChange={(e) => setNewNodeKind(e.target.value as ArgumentNode['kind'])}
          className="bg-[#080B0E] border border-white/20 px-3 py-2.5 font-mono text-xs text-[#F1EFE8] focus:outline-none focus:border-[#00B8B0]"
        >
          <option value="Premise">Premise</option>
          <option value="Objection">Objection</option>
          <option value="Synthesis">Synthesis</option>
        </select>
        <input
          type="text"
          value={newNodeText}
          onChange={(e) => setNewNodeText(e.target.value)}
          placeholder="Add a premise or objection to the argument graph..."
          className="flex-1 bg-[#080B0E] border border-white/20 px-3 py-2.5 text-sm text-[#F1EFE8] focus:outline-none focus:border-[#00B8B0]"
        />
        <button
          type="submit"
          className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 font-mono text-xs bg-[#F1EFE8] text-[#080B0E] hover:bg-[#00B8B0] transition-colors cursor-pointer shrink-0"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>Add node</span>
        </button>
      </form>
    </div>
  );
}

function EpistemicMirrorSandbox() {
  const [statement, setStatement] = useState(
    'We must adopt autonomous synthesis workflows immediately or risk intellectual irrelevance.'
  );

  const lower = statement.toLowerCase();
  const lenses = [
    {
      title: 'Urgency & Inevitability Framing',
      detected:
        lower.includes('must') || lower.includes('immediately') || lower.includes('risk'),
      reflection:
        'Phrasing signals forced binary urgency. What possibilities open up if institutional adoption is paced for epistemic verification rather than speed?',
    },
    {
      title: 'Instrument vs. Telos Check',
      detected: lower.includes('adopt') || lower.includes('workflow') || lower.includes('ai'),
      reflection:
        'Check whether a technological means is quietly displacing the human capacity it was meant to nourish.',
    },
    {
      title: 'Invisible Counter-Perspective',
      detected: true,
      reflection:
        'Consider how a scholar in 2040 might evaluate this belief: did it deepen human understanding, or merely accelerate output volume?',
    },
  ];

  return (
    <div className="space-y-5">
      <div className="space-y-2">
        <label
          htmlFor="mirror-statement"
          className="font-mono text-xs uppercase tracking-[0.12em] text-[#C8A7E8]"
        >
          Reflect on a working conviction
        </label>
        <textarea
          id="mirror-statement"
          rows={2}
          value={statement}
          onChange={(e) => setStatement(e.target.value)}
          className="w-full bg-[#080B0E] border border-white/20 px-4 py-3 text-sm text-[#F1EFE8] focus:outline-none focus:border-[#C8A7E8] resize-none"
        />
      </div>

      <div className="space-y-3">
        {lenses.map((lens) => (
          <div key={lens.title} className="border border-white/15 bg-[#080B0E] p-4 space-y-1.5">
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-xs text-[#C8A7E8]">{lens.title}</span>
              <span className="font-mono text-[11px] text-[#F1EFE8]/50">
                {lens.detected ? 'Active cue' : 'General lens'}
              </span>
            </div>
            <p className="text-sm text-[#F1EFE8]/80 leading-relaxed">{lens.reflection}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export function EpistemicLabSection() {
  const [selectedToolId, setSelectedToolId] = useState<string>('EPI-001');

  const selectedTool: EpistemicTool =
    EPISTEMIC_TOOLS.find((t) => t.id === selectedToolId) ?? EPISTEMIC_TOOLS[0];

  return (
    <section
      id="tools"
      className="bg-[#080B0E] text-[#F1EFE8] py-24 lg:py-32 border-b border-white/10"
    >
      <div className="max-w-[1440px] mx-auto px-6 lg:px-12">
        {/* Section Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pb-12 border-b border-white/10 mb-12 items-end">
          <div className="lg:col-span-7 space-y-4">
            <span className="block font-mono text-xs tracking-[0.16em] uppercase text-[#FF655D]">
              04 · Epistemic Tools Laboratory
            </span>
            <h2 className="font-display text-4xl sm:text-5xl font-bold tracking-[-0.025em]">
              Instruments for clearer thought.
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-base text-[#F1EFE8]/70 leading-relaxed">
              We build and test speculative cognitive instruments. Three interactive sandboxes are
              available below for direct exploration; remaining programs are documented transparently
              with their current research status.
            </p>
          </div>
        </div>

        {/* Lab Workspace Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left Rail: Tool Registry */}
          <div className="lg:col-span-5 border border-white/15 divide-y divide-white/10">
            {EPISTEMIC_TOOLS.map((tool) => {
              const isSelected = tool.id === selectedTool.id;
              return (
                <button
                  key={tool.id}
                  type="button"
                  onClick={() => setSelectedToolId(tool.id)}
                  className={`w-full text-left px-5 py-4 transition-colors flex items-center justify-between gap-4 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#00B8B0] ${
                    isSelected
                      ? 'bg-[#064D56]/35 text-[#F1EFE8]'
                      : 'bg-transparent text-[#F1EFE8]/75 hover:bg-white/[0.03]'
                  }`}
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 font-mono text-[11px] text-[#F1EFE8]/55">
                      <span className="tabular-nums text-[#00B8B0]">{tool.id}</span>
                      <span aria-hidden="true">·</span>
                      <span className="truncate">{tool.category}</span>
                    </div>
                    <p className="font-display text-lg font-semibold text-[#F1EFE8] mt-0.5 truncate">
                      {tool.name}
                    </p>
                  </div>

                  <span
                    className={`font-mono text-[11px] whitespace-nowrap shrink-0 ${
                      tool.status === 'Interactive Sandbox'
                        ? 'text-[#39ED9C]'
                        : tool.status === 'Prototype'
                          ? 'text-[#43CEE8]'
                          : 'text-[#F1EFE8]/50'
                    }`}
                  >
                    {tool.status}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Right Stage: Active Tool Laboratory */}
          <div className="lg:col-span-7 border border-white/15 bg-[#064D56]/10 p-6 sm:p-8 lg:p-10 flex flex-col justify-between gap-8">
            <div className="space-y-4 pb-6 border-b border-white/10">
              <div className="flex flex-wrap items-center justify-between gap-3 font-mono text-xs">
                <span className="text-[#00B8B0]">
                  {selectedTool.id} · {selectedTool.category}
                </span>
                <span
                  className={
                    selectedTool.status === 'Interactive Sandbox'
                      ? 'text-[#39ED9C]'
                      : 'text-[#F1EFE8]/70'
                  }
                >
                  Status: {selectedTool.status}
                </span>
              </div>

              <h3 className="font-display text-3xl font-bold">{selectedTool.name}</h3>
              <p className="text-base text-[#F1EFE8]/75 leading-relaxed">{selectedTool.summary}</p>
            </div>

            {/* Interactive Sandbox or Honest Architectural Dossier */}
            {selectedTool.interactiveKey === 'socratic' && <SocraticSandbox />}
            {selectedTool.interactiveKey === 'argument' && <ArgumentMapperSandbox />}
            {selectedTool.interactiveKey === 'mirror' && <EpistemicMirrorSandbox />}

            {!selectedTool.interactiveKey && (
              <div className="space-y-6 py-2">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="border border-white/10 bg-[#080B0E] p-5 space-y-2">
                    <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#F1EFE8]/50">
                      Epistemic Aim
                    </p>
                    <p className="text-sm text-[#F1EFE8]/85 leading-relaxed">
                      {selectedTool.epistemicAim}
                    </p>
                  </div>
                  <div className="border border-white/10 bg-[#080B0E] p-5 space-y-2">
                    <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#F1EFE8]/50">
                      System Architecture
                    </p>
                    <p className="text-sm text-[#F1EFE8]/85 leading-relaxed">
                      {selectedTool.architectureNote}
                    </p>
                  </div>
                </div>

                <div className="border border-white/10 bg-[#080B0E]/70 p-5 flex flex-wrap items-center justify-between gap-4">
                  <p className="font-mono text-xs text-[#F1EFE8]/65">
                    Public instrument link withheld until empirical verification and safety review
                    are complete.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSelectedToolId('EPI-001')}
                    className="font-mono text-xs text-[#00B8B0] hover:underline whitespace-nowrap cursor-pointer"
                  >
                    Try EPI-001 Sandbox →
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
