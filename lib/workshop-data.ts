export interface ReflectionData {
  projectName: string;
  targetAudience: string;
  aiSystems: string;
  dataShared: string;
  ethicalConsiderations: string;
  audienceExpectations: string;
  aiContributions: string;
  verificationSteps: string;
  qualityStandards: string;
  responsibilityAssertion: string;
}

export interface PolicyAnswers {
  contextStandards: string;
  dataBoundaries: string;
  qualityControl: string;
  ethicalIssues: string;
  decisionCriteria: string;
  stakeholderPerspectives: string;
  disclosureRules: string;
  attestationLevel: string;
}

export interface FluencyPlan {
  delegationLevel: "novice" | "developing" | "confident";
  descriptionLevel: "novice" | "developing" | "confident";
  discernmentLevel: "novice" | "developing" | "confident";
  diligenceLevel: "novice" | "developing" | "confident";
  gaps: Record<string, string>;
  focusAreas: string[];
  actionSteps: string[];
}

export const emptyReflections: ReflectionData = {
  projectName: "",
  targetAudience: "",
  aiSystems: "",
  dataShared: "",
  ethicalConsiderations: "",
  audienceExpectations: "",
  aiContributions: "",
  verificationSteps: "",
  qualityStandards: "",
  responsibilityAssertion: "",
};

export const emptyPolicyAnswers: PolicyAnswers = {
  contextStandards: "",
  dataBoundaries: "",
  qualityControl: "",
  ethicalIssues: "",
  decisionCriteria: "",
  stakeholderPerspectives: "",
  disclosureRules: "",
  attestationLevel: "Co-Creative Model (Balanced)",
};

export const defaultFluencyPlan: FluencyPlan = {
  delegationLevel: "developing",
  descriptionLevel: "developing",
  discernmentLevel: "developing",
  diligenceLevel: "developing",
  gaps: {
    delegation: "Knowing when to delegate boilerplate versus original custom business logic.",
    description: "Formulating complete, multi-layered system prompts with strict visual output parameters.",
    discernment: "Detecting silent model hallucinations in complex relational algorithms.",
    diligence: "Ensuring proper disclosure metadata is embedded within team version histories."
  },
  focusAreas: ["Discernment", "Diligence"],
  actionSteps: [
    "Draft a personal Diligence statement for my current workspace.",
    "Compile 5 test edge cases for every machine-generated module before merging.",
    "Introduce a team-wide disclosure footer for collaborative repositories."
  ]
};

export const courseSampleReflections: ReflectionData = {
  projectName: "AI Collaboration Diligence Course Project",
  targetAudience: "Course Instructors, Academic Peers, and Professional Network",
  aiSystems: "Claude 3.5 Sonnet and Gemini 3.5 Flash",
  dataShared: "Course syllabus guidelines, project rubrics, and structural outline drafts. No personal data, user credentials, or secret keys were shared.",
  ethicalConsiderations: "Privacy assessment was conducted to ensure developer secrets were omitted. Standard developer API policies were reviewed to guarantee data is not used for model retraining.",
  audienceExpectations: "The audience expects transparent authorship and high-quality outputs. They require precise disclosure of which aspects are machine-assisted versus human-authored.",
  aiContributions: "Utilized Claude to brainstorm the layout of the diligence statement and outline key sections. Integrated Gemini 3.5 Flash to power the real-time AI drafting engine.",
  verificationSteps: "Conducted line-by-line inspection of all compiled TSX and API code. Fact-checked all conceptual guidelines against the core syllabus to prevent hallucinations.",
  qualityStandards: "Validated build compatibility using compile and lint systems. Tested mobile viewport responsiveness and contrast ratios for optimal accessibility.",
  responsibilityAssertion: "I maintain full accountability for the compiled codebase, accuracy, and presentation. AI assistance was used strictly to accelerate development, while all final evaluations were performed by me.",
};

export const courseSamplePolicy: PolicyAnswers = {
  contextStandards: "In academic courses, I use AI strictly as an analytical sounding board and structural outline helper. In professional development, I utilize it for boilerplate speedups while reviewing line-by-line. In personal sandbox experiments, I use AI for creative brainstorming and rapid prototyping.",
  dataBoundaries: "Under no circumstances will I copy confidential source code, internal API secrets, proprietary business datasets, or personal passwords into external prompts.",
  qualityControl: "Every AI suggestion must undergo independent verification: compiling the code locally, running comprehensive test suites, checking styling guides, and reading documentation for accuracy.",
  ethicalIssues: "In modern software development, issues include code plagiarism, reliance on outdated model weights (leading to insecure configurations), and biased machine-translated variables.",
  decisionCriteria: "If the origin of generated assets is ambiguous or risks copyright infringements, I will discard the draft and re-code the logic manually from scratch.",
  stakeholderPerspectives: "Client reviewers and peer developers value codebase safety, long-term maintainability, and honest disclosures above rapid delivery speed.",
  disclosureRules: "I will provide a formal markdown Diligence Statement in the footer of all repository documentation. I will also include attribution tags in file header comments whenever AI writes more than 30% of a critical component.",
  attestationLevel: "Responsible Human-Author (Strict Verification)",
};

export const coreCompetencies = [
  {
    id: "delegation",
    name: "Delegation",
    pillar: "Judgment & Agency",
    desc: "Deciding what tasks to hand over to AI, keeping your own expertise and judgment as the absolute baseline.",
    quote: "Our expertise remains the foundation of effective AI collaboration.",
    principle: "Delegate low-risk, high-toil processes. Never delegate raw creative intent, final judgment, or ultimate validation.",
    pitfall: "Over-reliance on AI decision-making or accepting logic blindly without understanding how it works.",
    color: "from-blue-500/10 to-indigo-500/10 border-blue-500/20 text-blue-400 dark:text-blue-300"
  },
  {
    id: "description",
    name: "Description",
    pillar: "Intentional Prompting",
    desc: "Communicating clearly, articulating goals, constraints, and contextual structures to guide the model precisely.",
    quote: "Bridges human intentions and machine capabilities.",
    principle: "Specify precise goals, constraints, audience, and structure. Avoid vague questions; design prompts like structured parameters.",
    pitfall: "Garbage-in, garbage-out. Vague prompts lead to generic, hallucinated, or irrelevant outputs.",
    color: "from-purple-500/10 to-pink-500/10 border-purple-500/20 text-purple-400 dark:text-purple-300"
  },
  {
    id: "discernment",
    name: "Discernment",
    pillar: "Critical Evaluation",
    desc: "Thoughtfully analyzing outputs, verifying correctness, testing boundaries, and refining styling to match quality.",
    quote: "Requires critical evaluation of outputs within system constraints.",
    principle: "Verify everything. Cross-reference official docs, test edges, check responsive grids, and prune away AI clutter.",
    pitfall: "Accepting superficial correctness. Models often write code that looks clean but fails in production edge cases.",
    color: "from-teal-500/10 to-cyan-500/10 border-teal-500/20 text-teal-400 dark:text-teal-300"
  },
  {
    id: "diligence",
    name: "Diligence",
    pillar: "Absolute Accountability",
    desc: "Owning your outputs, providing honest co-authorship disclosures, and ensuring data privacy limits.",
    quote: "Ensures accountability, transparency, and responsibility in our work.",
    principle: "Uphold absolute transparency with Diligence Statements. Claim 100% liability for the co-authored code.",
    pitfall: "Pretending work is 100% human-crafted, exposing proprietary credentials, or blame-shifting bugs to the model.",
    color: "from-emerald-500/10 to-green-500/10 border-emerald-500/20 text-emerald-400 dark:text-emerald-300"
  }
];

export const promptLibraryPresets = [
  {
    id: "boilerplate",
    title: "Pragmatic Code Boilerplate Generator",
    category: "Delegation & Description",
    description: "Safely delegate standard structures without compromising original visual architecture.",
    template: "I need a high-performance, responsive React TypeScript functional component for [Component Name] using Tailwind CSS. \n\nCONSTRAINTS:\n1. Only use standard lucide-react icons.\n2. Ensure high contrast ratio compliant with WCAG AAA standards.\n3. Include a detailed layout checklist inside a component comment.\n\nPLACEHOLDERS:\n- Component Purpose: [Provide purpose, e.g. interactive multi-select user list]",
    discernmentChecklist: [
      "Check if any simulated/mock API variables were hardcoded.",
      "Inspect the generated JSX to verify it supports small mobile viewports properly."
    ]
  },
  {
    id: "refactoring",
    title: "Security & Safety Audit Pattern",
    category: "Discernment",
    description: "Scan machine-authored outputs for potential structural or environmental vulnerabilities.",
    template: "Act as an expert static analyzer for TypeScript/Next.js code. Audit the following module for:\n1. Direct usage of env secrets on the client-side.\n2. Potential infinite re-render side-effects in useEffect dependencies.\n3. Typo paths in static configurations.\n\nCODE SUBMISSION:\n[Paste code block here]",
    discernmentChecklist: [
      "Ensure the analyzer does not recommend installing unverified packages.",
      "Verify that recommended changes preserve your existing TypeScript compilation parameters."
    ]
  },
  {
    id: "metaphor",
    title: "Conceptual Metaphor Translator",
    category: "Description",
    description: "Enforce strict description boundaries to explain complex concepts in clear, intuitive metaphors.",
    template: "Explain the concept of [Technical Concept, e.g. Asynchronous Promises] using strictly [Metaphor Realm, e.g. Restaurant Kitchen Service] analogies.\n\nCONSTRAINTS:\n- Avoid dry developer jargon.\n- Provide a three-column table mapping technical terms directly to the chosen metaphor.\n- Keep explanations brief and actionable.",
    discernmentChecklist: [
      "Does the analogy remain logical or does it break down in edge cases?",
      "Can this explanation be used directly in documentation to improve client comprehension?"
    ]
  }
];

export const riddlesList = [
  {
    id: "keyboard",
    clue: "Five-score and more drums I tap to paint a symphony of light. What am I doing?",
    answer: "Typing on a computer keyboard (usually 104 keys) to create pixels/text on a monitor.",
    hint: "Think about the inputs and outputs of a software workspace."
  },
  {
    id: "recursion",
    clue: "I look back at myself to find what is next, growing smaller with each step until I reach my anchor. What am I?",
    answer: "A recursive function (or recursion) which evaluates in terms of itself until hitting the base case.",
    hint: "A fundamental computer science algorithmic concept."
  },
  {
    id: "promise",
    clue: "I am a silent vow of future value, currently empty, but I will either deliver on my word or explain why I failed. What am I?",
    answer: "A JavaScript Promise (representing asynchronous eventual completion or failure).",
    hint: "Crucial for server fetching and non-blocking tasks."
  }
];
