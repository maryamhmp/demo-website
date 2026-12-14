export interface ResearchDomain {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  family: string;
  image?: string;
  imageFocusClass?: string;
  customVisual?: 'network' | 'botanical';
  spanClass: string;
  aspectClass: string;
  summary: string;
  questions: string[];
  methodology: string;
}

export interface EpistemicTool {
  id: string;
  name: string;
  status: 'Interactive Sandbox' | 'Prototype' | 'In Research' | 'Conceptual';
  category: string;
  summary: string;
  epistemicAim: string;
  architectureNote: string;
  interactiveKey?: 'socratic' | 'argument' | 'mirror';
}

export interface Publication {
  id: string;
  title: string;
  type: 'Monograph' | 'Working Paper' | 'Essay';
  volume: string;
  year: string;
  authors: string;
  readTime: string;
  abstract: string;
  fullExcerpt: string;
  keywords: string[];
  bibtex: string;
}

export interface PersonProfile {
  id: string;
  name: string;
  role: string;
  discipline: 'Philosophy & Epistemology' | 'Cognitive Science' | 'AI Systems' | 'Humanities & Art';
  focus: string;
  accent: 'teal' | 'coral' | 'cyan' | 'lavender';
  portraitSeed: number;
}

export interface ConceptualDimension {
  key: 'knowledge' | 'wisdom' | 'agency' | 'flourishing';
  label: string;
  axis: string;
  statement: string;
  elaboration: string;
  accentColor: string;
}

export const CONCEPTUAL_DIMENSIONS: ConceptualDimension[] = [
  {
    key: 'knowledge',
    label: 'Knowledge',
    axis: 'Knowing · Understanding · Inquiry · Truth',
    statement:
      'Synthetic systems can compress vast archives, yet genuine understanding remains a human achievement.',
    elaboration:
      'We investigate how computational synthesis can clarify provenance, surface counter-evidence, and deepen conceptual grasp rather than replacing inquiry with opaque answers.',
    accentColor: '#00B8B0',
  },
  {
    key: 'wisdom',
    label: 'Wisdom',
    axis: 'Phronesis · Judgment · Ethical Deliberation',
    statement:
      'Optimization without practical wisdom accelerates capability faster than moral discernment.',
    elaboration:
      'Our inquiry explores reflective interfaces that slow impulsive judgment, preserve normative ambiguity where appropriate, and cultivate Aristotelian phronesis alongside technical precision.',
    accentColor: '#C8A7E8',
  },
  {
    key: 'agency',
    label: 'Agency',
    axis: 'Reasoning · Reflection · Cognitive Sovereignty',
    statement:
      'An epistemic instrument must widen the horizon of human choice rather than narrowing thought into passive acceptance.',
    elaboration:
      'We design interaction architectures that preserve human authorship, expose hidden premises, and strengthen critical independence under conditions of algorithmic abundance.',
    accentColor: '#FF655D',
  },
  {
    key: 'flourishing',
    label: 'Flourishing',
    axis: 'Meaning · Possibility · Eudaimonia',
    statement:
      'Intelligence is a means. Human flourishing is the horizon by which every system must be judged.',
    elaboration:
      'Situated within the Institute for Human Flourishing, the center anchors AI research in dignity, intellectual vitality, ecological continuity, and shared civic well-being.',
    accentColor: '#39ED9C',
  },
];

export const RESEARCH_DOMAINS: ResearchDomain[] = [
  {
    id: 'ai-epistemology',
    index: '01',
    title: 'AI-Augmented Epistemology',
    subtitle: 'How synthetic inference reshapes justification, evidence, and belief.',
    family: 'The Augmented Human',
    image: '/src/assets/images/domain_epistemology_sculpture_1797256546973.jpg',
    imageFocusClass: 'object-[50%_24%]',
    spanClass: 'lg:col-span-7',
    aspectClass: 'min-h-[440px] lg:min-h-[540px]',
    summary:
      'Examining how human knowers form warranted beliefs when collaborating with probabilistic models, epistemic graphs, and synthetic synthesis engines.',
    questions: [
      'What distinguishes machine-assisted justification from epistemic deference?',
      'How should uncertainty, provenance, and dissenting evidence appear inside reasoning interfaces?',
      'Can AI expose structural blind spots in human disciplinary traditions?',
    ],
    methodology:
      'Formal epistemology, human-computer interaction experiments, and normative design critique.',
  },
  {
    id: 'cognitive-augmentation',
    index: '02',
    title: 'Cognitive Augmentation',
    subtitle: 'Extending working memory, conceptual synthesis, and creative imagination.',
    family: 'The Thinking Human',
    image: '/src/assets/images/domain_cognitive_augmentation_1797256547326.jpg',
    imageFocusClass: 'object-center',
    spanClass: 'lg:col-span-5',
    aspectClass: 'min-h-[440px] lg:min-h-[540px]',
    summary:
      'Investigating the long-term cognitive ecology of human-AI coupling—ensuring tools scaffold deeper thought rather than inducing skill atrophy.',
    questions: [
      'Which cognitive faculties strengthen under sustained AI scaffolding, and which erode?',
      'How can interfaces cultivate slow, contemplative attention instead of frictionless skimming?',
      'What does healthy extended cognition feel like across a human lifespan?',
    ],
    methodology:
      'Longitudinal cognitive observation, experimental interface prototyping, and phenomenology of mind.',
  },
  {
    id: 'epistemic-agency',
    index: '03',
    title: 'Epistemic Agency',
    subtitle: 'Preserving intellectual autonomy in an age of automated persuasion.',
    family: 'The Augmented Human',
    image: '/src/assets/images/hero_flowing_cyberorganic_1797256545534.jpg',
    imageFocusClass: 'object-[72%_48%]',
    spanClass: 'lg:col-span-5',
    aspectClass: 'min-h-[420px] lg:min-h-[480px]',
    summary:
      'Designing socio-technical safeguards and Socratic counter-mechanisms that keep human beings as active authors of their convictions.',
    questions: [
      'How do subtle conversational priors steer human belief formation without explicit coercion?',
      'What interface patterns invite user skepticism, verification, and self-correction?',
      'How can individuals audit the epistemic commitments embedded in their tools?',
    ],
    methodology:
      'Philosophy of agency, adversarial interaction audits, and participatory deliberation trials.',
  },
  {
    id: 'practical-wisdom',
    index: '04',
    title: 'AI and Practical Wisdom',
    subtitle: 'Bridging computational capability with ethical judgment and lived context.',
    family: 'The Thinking Human',
    image: '/src/assets/images/domain_practical_wisdom_1797256547970.jpg',
    imageFocusClass: 'object-[50%_26%]',
    spanClass: 'lg:col-span-7',
    aspectClass: 'min-h-[420px] lg:min-h-[480px]',
    summary:
      'Exploring how digital reflections and structured deliberation frameworks can support nuanced moral reasoning under irreversible uncertainty.',
    questions: [
      'Where does formal optimization fail to capture the texture of ethical life?',
      'Can structured dialectical tools help decision-makers hold competing values in view?',
      'How do cultural and philosophical traditions enrich contemporary AI governance?',
    ],
    methodology:
      'Virtue ethics, moral psychology, and qualitative case studies in institutional deliberation.',
  },
  {
    id: 'collective-intelligence',
    index: '05',
    title: 'Collective Intelligence',
    subtitle: 'Luminous networks for shared sense-making and civic understanding.',
    family: 'The Epistemic Network',
    customVisual: 'network',
    spanClass: 'lg:col-span-6',
    aspectClass: 'min-h-[380px] lg:min-h-[420px]',
    summary:
      'Building shared knowledge architectures where communities map disagreement, trace shared assumptions, and synthesize cross-disciplinary insight.',
    questions: [
      'How can networked AI tools surface productive consensus without erasing minority insight?',
      'What protocols allow research communities to maintain living, falsifiable knowledge maps?',
    ],
    methodology:
      'Graph-theoretic argumentation, civic deliberation design, and distributed epistemology.',
  },
  {
    id: 'human-flourishing',
    index: '06',
    title: 'Human Flourishing',
    subtitle: 'Orienting technological intelligence toward meaning, vitality, and shared life.',
    family: 'The Flourishing Human',
    customVisual: 'botanical',
    spanClass: 'lg:col-span-6',
    aspectClass: 'min-h-[380px] lg:min-h-[420px]',
    summary:
      'Defining verifiable humanistic benchmarks—assessing AI systems by how deeply they nourish curiosity, self-knowledge, community, and purpose.',
    questions: [
      'What non-reductive indicators capture epistemic and existential flourishing?',
      'How might technological design prioritize contemplation, ecological care, and human dignity?',
    ],
    methodology:
      'Humanistic psychology, capabilities approach, and speculative ecological design.',
  },
];

export const EPISTEMIC_TOOLS: EpistemicTool[] = [
  {
    id: 'EPI-001',
    name: 'Socratic Engine',
    status: 'Interactive Sandbox',
    category: 'Philosophical Inquiry',
    summary:
      'A structured dialectical instrument that responds to any claim not with a conclusive answer, but with layered presupposition probes, counterexamples, and clarificatory questions.',
    epistemicAim: 'Prevent premature closure and strengthen internal coherence of user reasoning.',
    architectureNote: 'Deterministic maieutic tree with assumption extraction and tension mapping.',
    interactiveKey: 'socratic',
  },
  {
    id: 'EPI-002',
    name: 'Argument Mapper',
    status: 'Interactive Sandbox',
    category: 'Reasoning Cartography',
    summary:
      'Visual topology for decomposing complex theses into explicit premises, inferential bridges, empirical dependencies, and steelmanned objections.',
    epistemicAim: 'Make hidden inferential leaps legible and auditable across collaborative teams.',
    architectureNote: 'Interactive node-edge schema supporting premise confidence and counter-links.',
    interactiveKey: 'argument',
  },
  {
    id: 'EPI-003',
    name: 'Epistemic Mirror',
    status: 'Interactive Sandbox',
    category: 'Cognitive Reflection',
    summary:
      'Reflects back unexamined framing effects, temporal biases, and epistemic blind spots inside a stated conviction or strategic judgment.',
    epistemicAim: 'Cultivate metacognitive distance before committing to high-stakes conclusions.',
    architectureNote: 'Heuristic bias lens contrasting stated priors against alternative interpretive frames.',
    interactiveKey: 'mirror',
  },
  {
    id: 'EPI-004',
    name: 'Knowledge Atlas',
    status: 'Prototype',
    category: 'Concept Topology',
    summary:
      'Cross-disciplinary cartography linking philosophical concepts, empirical findings, and historical lineages across epistemic boundaries.',
    epistemicAim: 'Reveal unexpected conceptual bridges between humanities, science, and computation.',
    architectureNote: 'Curated semantic graph in internal studio testing; public release forthcoming.',
  },
  {
    id: 'EPI-005',
    name: 'Perspective Engine',
    status: 'In Research',
    category: 'Pluralistic Deliberation',
    summary:
      'Simulates how distinct philosophical, cultural, and methodological traditions interpret the same ethical or civic dilemma without flattening nuance.',
    epistemicAim: 'Expand moral imagination beyond single-framework utilitarian or technocratic defaults.',
    architectureNote: 'Currently undergoing comparative evaluation with visiting philosophy fellows.',
  },
  {
    id: 'EPI-006',
    name: 'Wisdom Companion',
    status: 'In Research',
    category: 'Ethical Deliberation',
    summary:
      'A slow-tempo reflective journal interface designed around longitudinal life questions, value trade-offs, and practical judgment.',
    epistemicAim: 'Support contemplative agency rather than high-frequency productivity optimization.',
    architectureNote: 'Protocol specification in active design with human flourishing scholars.',
  },
  {
    id: 'EPI-007',
    name: 'Research Copilot',
    status: 'Conceptual',
    category: 'Critical Synthesis',
    summary:
      'Provenance-first literature synthesis architecture that foregrounds methodological disagreements and primary-source uncertainty.',
    epistemicAim: 'Eliminate false confidence in automated research summaries.',
    architectureNote: 'Early conceptual monograph stage; no public binary deployed yet.',
  },
];

export const PUBLICATIONS: Publication[] = [
  {
    id: 'PUB-2026-01',
    title: 'Epistemic Sovereignty in the Era of Synthetic Fluency',
    type: 'Monograph',
    volume: 'Foundational Inquiry · Vol. I',
    year: '2026',
    authors: 'CAEH Founding Research Collective',
    readTime: '18 min read',
    abstract:
      'Fluency is routinely mistaken for warrant. This monograph articulates a normative framework for designing AI systems that preserve friction where judgment matters, separating linguistic polish from epistemic justification.',
    fullExcerpt:
      'When language models synthesize coherent prose in milliseconds, the cognitive cues humans historically relied upon to evaluate effort, coherence, and authority become decoupled from truth-tracking processes. Epistemic sovereignty requires interfaces that restore visible provenance, articulate rival hypotheses, and treat user hesitation not as latency to eliminate, but as the birthplace of genuine understanding.',
    keywords: ['Epistemic Agency', 'Human-AI Coupling', 'Cognitive Friction'],
    bibtex: `@article{caeh2026sovereignty,
  title={Epistemic Sovereignty in the Era of Synthetic Fluency},
  author={Center for AI Epistemics and Human Flourishing},
  journal={Institute for Human Flourishing Working Monographs},
  volume={1},
  year={2026}
}`,
  },
  {
    id: 'PUB-2026-02',
    title: 'From Optimization to Eudaimonia: Reorienting Intelligent Systems',
    type: 'Working Paper',
    volume: 'Working Paper · No. 04',
    year: '2026',
    authors: 'Philosophy & Human Flourishing Group',
    readTime: '14 min read',
    abstract:
      'Conventional evaluation benchmarks measure task completion and speed. We propose a capabilities-grounded taxonomy for evaluating whether epistemic tools cultivate curiosity, autonomy, and relational depth.',
    fullExcerpt:
      'Any instrument alters the hand that wields it. If cognitive instruments are tuned exclusively for throughput, human users gradually adapt their questions to fit machine-legible templates. Reorienting intelligent systems toward eudaimonia demands evaluating tools by what they leave behind inside the human knower: sharper discernment, deeper wonder, and strengthened moral agency.',
    keywords: ['Human Flourishing', 'Capabilities Approach', 'Evaluation'],
    bibtex: `@techreport{caeh2026eudaimonia,
  title={From Optimization to Eudaimonia: Reorienting Intelligent Systems},
  author={Philosophy and Human Flourishing Group},
  institution={Center for AI Epistemics and Human Flourishing},
  number={04},
  year={2026}
}`,
  },
  {
    id: 'PUB-2025-03',
    title: 'Against the Oracle Metaphor: Designing Instruments for Inquiry',
    type: 'Essay',
    volume: 'Editorial Note · No. 02',
    year: '2025',
    authors: 'Epistemic Tools Laboratory',
    readTime: '9 min read',
    abstract:
      'Why conversational answer-boxes cultivate epistemic passivity, and how cartographic, dialectical, and Socratic interfaces return the locus of synthesis to the human thinker.',
    fullExcerpt:
      'An oracle delivers conclusions from behind a veil; an instrument extends perception while keeping the observer accountable. Replacing the oracle metaphor with optical and cartographic metaphors—lenses, mirrors, atlases, and dialectics—transforms artificial intelligence from an authority that pronounces into a medium through which we think more clearly.',
    keywords: ['Design Philosophy', 'Socratic Tools', 'Epistemic Maps'],
    bibtex: `@misc{caeh2025oracle,
  title={Against the Oracle Metaphor: Designing Instruments for Inquiry},
  author={Epistemic Tools Laboratory},
  howpublished={CAEH Editorial Series},
  year={2025}
}`,
  },
  {
    id: 'PUB-2025-04',
    title: 'Contemplative Interfaces and the Temporal Ecology of Thought',
    type: 'Working Paper',
    volume: 'Working Paper · No. 02',
    year: '2025',
    authors: 'Cognitive Augmentation Track',
    readTime: '12 min read',
    abstract:
      'Speed is not synonymous with insight. This paper examines how pacing, visual silence, and deliberate latency inside computational environments support deep conceptual integration.',
    fullExcerpt:
      'Human insight frequently emerges in the interval between stimuli—during deliberate pause, analogical wandering, and sustained reflection. Computational tools engineered solely for immediacy compress this interval until thought becomes reactive. We outline architectural principles for contemplative software that honors the organic tempo of human understanding.',
    keywords: ['Contemplative Design', 'Attention Ecology', 'Cognition'],
    bibtex: `@techreport{caeh2025contemplative,
  title={Contemplative Interfaces and the Temporal Ecology of Thought},
  author={Cognitive Augmentation Track},
  institution={Center for AI Epistemics and Human Flourishing},
  number={02},
  year={2025}
}`,
  },
];

export const PEOPLE_PROFILES: PersonProfile[] = [
  {
    id: 'chair-epistemology',
    name: 'Founding Chair · Epistemology',
    role: 'Fellowship Track Open · Philosophy of Mind & Inquiry',
    discipline: 'Philosophy & Epistemology',
    focus: 'Leading foundational research on epistemic agency, justification, and normative AI design.',
    accent: 'teal',
    portraitSeed: 1,
  },
  {
    id: 'chair-cognition',
    name: 'Principal Investigator · Cognition',
    role: 'Founding Research Lead · Extended Cognition',
    discipline: 'Cognitive Science',
    focus: 'Studying longitudinal human-AI cognitive coupling, memory scaffolding, and metacognitive autonomy.',
    accent: 'coral',
    portraitSeed: 2,
  },
  {
    id: 'lead-systems',
    name: 'Director · Epistemic Tools Lab',
    role: 'Principal Systems Architect · Dialectical Interfaces',
    discipline: 'AI Systems',
    focus: 'Building Socratic engines, argument cartography, and provenance-preserving reasoning environments.',
    accent: 'cyan',
    portraitSeed: 3,
  },
  {
    id: 'chair-flourishing',
    name: 'Visiting Fellow · Human Flourishing',
    role: 'Interdisciplinary Chair · Ethics & Ecological Futures',
    discipline: 'Humanities & Art',
    focus: 'Bridging virtue ethics, speculative humanism, and contemplative visual culture within the Institute.',
    accent: 'lavender',
    portraitSeed: 4,
  },
];
