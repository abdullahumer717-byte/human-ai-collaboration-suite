"use client";

import React, { useState, useEffect, useRef } from "react";
import { 
  ShieldCheck, 
  HelpCircle, 
  BookOpen, 
  FileText, 
  Sparkles, 
  ChevronRight, 
  ChevronLeft, 
  Copy, 
  Check, 
  Download, 
  RefreshCw, 
  MessageSquare, 
  Send, 
  Quote, 
  Fingerprint, 
  AlertCircle, 
  CheckCircle2, 
  FileCode2, 
  Compass, 
  Lightbulb,
  HeartHandshake,
  Sliders,
  Sparkle,
  Scale,
  Brain,
  Layers,
  Lock,
  Eye,
  ScrollText,
  BookmarkCheck,
  Moon,
  Sun,
  Menu,
  MoreVertical,
  X,
  Plus,
  Compass as GameIcon,
  Gamepad2,
  Trash2,
  Search,
  CheckCircle,
  Clock
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { useIsMobile } from "@/hooks/use-mobile";

// Static Data and Type Imports
import {
  ReflectionData,
  PolicyAnswers,
  FluencyPlan,
  emptyReflections,
  emptyPolicyAnswers,
  defaultFluencyPlan,
  courseSampleReflections,
  courseSamplePolicy,
  coreCompetencies,
  promptLibraryPresets,
  riddlesList
} from "@/lib/workshop-data";

const quoteText = "Although it remains difficult, I am striving for greater transparency. By proactively disclosing my usage, I can build trust and maintain professional integrity. This approach ensures clarity while fostering more honest communication about authorship. This shift towards openness will also encourage more authentic collaboration with peers. By embracing these standards, we can collectively navigate the complexities of AI development.";

export default function AIFluencyWorkshop() {
  const isMobile = useIsMobile();
  
  // Custom Tab States including newly requested pages
  const [activeTab, setActiveTab] = useState<"academy" | "coach" | "policy" | "diligence" | "plan" | "library" | "games">("academy");
  
  // Theme Toggle State (Controlled on container)
  const [theme, setTheme] = useState<"dark" | "light">("dark");

  // Dynamic Theme Synchronization
  useEffect(() => {
    if (typeof window !== "undefined") {
      const root = window.document.documentElement;
      if (theme === "dark") {
        root.classList.add("dark");
      } else {
        root.classList.remove("dark");
      }
      try {
        localStorage.setItem("ai_fluency_theme", theme);
      } catch (e) {
        console.error("Failed to save theme:", e);
      }
    }
  }, [theme]);

  // Core Workbook state
  const [reflections, setReflections] = useState<ReflectionData>(emptyReflections);
  const [policyAnswers, setPolicyAnswers] = useState<PolicyAnswers>(emptyPolicyAnswers);
  const [fluencyPlan, setFluencyPlan] = useState<FluencyPlan>(defaultFluencyPlan);

  const [customPrompts, setCustomPrompts] = useState<typeof promptLibraryPresets>(promptLibraryPresets);
  
  // Syncing Indicators
  const [lastSaved, setLastSaved] = useState<string>("");
  const [isSaving, setIsSaving] = useState<boolean>(false);

  // Safe on-mount state load from localStorage to prevent hydration errors
  useEffect(() => {
    const timer = setTimeout(() => {
      try {
        const storedTheme = localStorage.getItem("ai_fluency_theme");
        if (storedTheme) setTheme(storedTheme as "dark" | "light");

        const storedReflections = localStorage.getItem("ai_fluency_reflections");
        if (storedReflections) setReflections(JSON.parse(storedReflections));

        const storedPolicyAnswers = localStorage.getItem("ai_fluency_policy_answers");
        if (storedPolicyAnswers) setPolicyAnswers(JSON.parse(storedPolicyAnswers));

        const storedFluencyPlan = localStorage.getItem("ai_fluency_plan");
        if (storedFluencyPlan) setFluencyPlan(JSON.parse(storedFluencyPlan));

        setLastSaved(new Date().toLocaleTimeString());
      } catch (e) {
        console.error("Failed to load local storage state:", e);
      }
    }, 0);

    return () => clearTimeout(timer);
  }, []);

  // Core competency active flashcard
  const [selectedComp, setSelectedComp] = useState<string>("delegation");
  const [hoveredCompId, setHoveredCompId] = useState<string | null>(null);
  const [hoveredNavTab, setHoveredNavTab] = useState<string | null>(null);

  // Human-AI Synergy slider value
  const [synergyRatio, setSynergyRatio] = useState<number>(45);

  // Fluency Coach Chat state
  const [coachHistory, setCoachHistory] = useState<Array<{ role: "user" | "assistant"; content: string }>>([
    {
      role: "assistant",
      content: "Welcome to the AI Fluency Coach! I am your collaborative thinking partner. Together, we can explore how to apply the 4D Fluency Framework to your specific studies or career, analyze your past exercises, or build your professional standards. Choose a suggested topic below or ask any question!"
    }
  ]);
  const [coachMessage, setCoachMessage] = useState<string>("");
  const [isCoachGenerating, setIsCoachGenerating] = useState<boolean>(false);

  // Personal AI Policy Builder state
  const [policyStep, setPolicyStep] = useState<number>(1);
  const [generatedPolicy, setGeneratedPolicy] = useState<string>("");
  const [isGeneratingPolicy, setIsGeneratingPolicy] = useState<boolean>(false);
  const [copiedPolicy, setCopiedPolicy] = useState<boolean>(false);

  // Diligence Statement Studio state
  const [stylePreset, setStylePreset] = useState<string>("standard");
  const [statement, setStatement] = useState<string>("");
  const [isGeneratingStatement, setIsGeneratingStatement] = useState<boolean>(false);
  const [statementChatMessage, setStatementChatMessage] = useState<string>("");
  const [statementChatHistory, setStatementChatHistory] = useState<Array<{ role: "user" | "assistant"; content: string }>>([]);
  const [copiedStatement, setCopiedStatement] = useState<boolean>(false);

  // Newly requested pages states
  // Fluency Plan state modifiers
  const [newActionStep, setNewActionStep] = useState<string>("");
  // Prompt Pattern Library state modifiers
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [selectedPresetId, setSelectedPresetId] = useState<string>("boilerplate");
  const [editedTemplate, setEditedTemplate] = useState<string>("");
  const [copiedPromptId, setCopiedPromptId] = useState<string | null>(null);

  // Game Night Console States
  const [activeMiniGame, setActiveMiniGame] = useState<"riddles" | "crosswords" | "association">("riddles");
  // 1. Riddles
  const [selectedRiddleIdx, setSelectedRiddleIdx] = useState<number>(0);
  const [userRiddleAnswer, setUserRiddleAnswer] = useState<string>("");
  const [riddleResult, setRiddleResult] = useState<{ feedback: string; correct?: boolean } | null>(null);
  const [customRiddlePrompt, setCustomRiddlePrompt] = useState<string>("");
  const [riddleAIResponse, setRiddleAIResponse] = useState<string>("");
  const [isRiddleAILoading, setIsRiddleAILoading] = useState<boolean>(false);
  // 2. Crossword steer
  const [steerTopic, setSteerTopic] = useState<string>("swallow");
  const [steerGuidingPrompt, setSteerGuidingPrompt] = useState<string>("");
  const [steerResult, setSteerResult] = useState<string>("");
  const [isSteerLoading, setIsSteerLoading] = useState<boolean>(false);
  // 3. Word Association
  const [associationWords, setAssociationWords] = useState<string>("Compile, Refactor, Prompt, Deploy, Discern, Diligence");
  const [associationOutcome, setAssociationOutcome] = useState<string>("");
  const [isAssociationLoading, setIsAssociationLoading] = useState<boolean>(false);
  const [discernmentReview, setDiscernmentReview] = useState({ product: "", process: "", performance: "" });

  // Floating Action Menu state
  const [isFloatingMenuOpen, setIsFloatingMenuOpen] = useState<boolean>(false);

  // General UI/Notification states
  const [errorMessage, setErrorMessage] = useState<string>("");
  const chatEndRef = useRef<HTMLDivElement>(null);

  // Scroll to bottom helper for chat
  useEffect(() => {
    if (chatEndRef.current) {
      chatEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [coachHistory]);

  const saveToLocalStorage = () => {
    setIsSaving(true);
    try {
      localStorage.setItem("ai_fluency_reflections", JSON.stringify(reflections));
      localStorage.setItem("ai_fluency_policy_answers", JSON.stringify(policyAnswers));
      localStorage.setItem("ai_fluency_plan", JSON.stringify(fluencyPlan));
      localStorage.setItem("ai_fluency_theme", theme);

      const time = new Date().toLocaleTimeString();
      setLastSaved(time);
    } catch (e) {
      console.error("Auto sync failed:", e);
    } finally {
      setTimeout(() => setIsSaving(false), 800);
    }
  };

  // 10-Second Auto Sync implementation
  useEffect(() => {
    const syncInterval = setInterval(() => {
      setIsSaving(true);
      try {
        localStorage.setItem("ai_fluency_reflections", JSON.stringify(reflections));
        localStorage.setItem("ai_fluency_policy_answers", JSON.stringify(policyAnswers));
        localStorage.setItem("ai_fluency_plan", JSON.stringify(fluencyPlan));
        localStorage.setItem("ai_fluency_theme", theme);
        setLastSaved(new Date().toLocaleTimeString());
      } catch (e) {
        console.error("Auto sync failed:", e);
      } finally {
        setTimeout(() => setIsSaving(false), 800);
      }
    }, 10000);

    return () => clearInterval(syncInterval);
  }, [reflections, policyAnswers, fluencyPlan, theme]);

  const loadAllSamples = () => {
    setReflections(courseSampleReflections);
    setPolicyAnswers(courseSamplePolicy);
    setErrorMessage("");
    
    setCoachHistory(prev => [
      ...prev,
      {
        role: "assistant",
        content: "I've successfully loaded the core **AI Fluency Course Sample** into your workspace! You now have a complete, highly-reflective dataset loaded across your **Diligence Statement Sandbox** and your **Personal AI Policy Builder**. Go ahead and click generate in those modules to see how the AI compiles them!"
      }
    ]);
  };

  const clearAllWorkspace = () => {
    setReflections(emptyReflections);
    setPolicyAnswers(emptyPolicyAnswers);
    setFluencyPlan(defaultFluencyPlan);
    setStatement("");
    setGeneratedPolicy("");
    setStatementChatHistory([]);
    setErrorMessage("");
    localStorage.removeItem("ai_fluency_reflections");
    localStorage.removeItem("ai_fluency_policy_answers");
    localStorage.removeItem("ai_fluency_plan");
    
    setCoachHistory([
      {
        role: "assistant",
        content: "Workspace cleared successfully. Your templates, reflections, and drafts have been reset. Let's start a fresh exploration!"
      }
    ]);
  };

  // Compute progress indicator (gamified)
  const calculateProgress = () => {
    let completedPoints = 0;
    let totalPoints = 14;

    Object.values(reflections).forEach(val => {
      if (val.trim().length > 5) completedPoints++;
    });

    if (policyAnswers.contextStandards.trim().length > 5) completedPoints++;
    if (policyAnswers.dataBoundaries.trim().length > 5) completedPoints++;
    if (policyAnswers.qualityControl.trim().length > 5) completedPoints++;
    if (policyAnswers.disclosureRules.trim().length > 5) completedPoints++;

    return Math.min(Math.round((completedPoints / totalPoints) * 100), 100);
  };

  // Chat API contact
  const handleSendCoach = async (textToSend?: string) => {
    const text = (textToSend || coachMessage).trim();
    if (!text || isCoachGenerating) return;

    setCoachMessage("");
    setErrorMessage("");

    const updatedHistory = [
      ...coachHistory,
      { role: "user" as const, content: text }
    ];
    setCoachHistory(updatedHistory);
    setIsCoachGenerating(true);

    try {
      const response = await fetch("/api/gemini/coach", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: updatedHistory,
        })
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || "Failed to contact your AI Coach.");
      }

      setCoachHistory([
        ...updatedHistory,
        { role: "assistant", content: data.text }
      ]);
    } catch (err: any) {
      console.error(err);
      setErrorMessage(err.message || "An error occurred with the AI Coach.");
    } finally {
      setIsCoachGenerating(false);
    }
  };

  // Policy Builder API
  const compilePolicy = async () => {
    setIsGeneratingPolicy(true);
    setErrorMessage("");
    try {
      const response = await fetch("/api/gemini/policy", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(policyAnswers)
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || "Failed to compile your policy.");
      }

      setGeneratedPolicy(data.policy);
    } catch (err: any) {
      console.error(err);
      setErrorMessage(err.message || "An error occurred compiling your AI policy.");
    } finally {
      setIsGeneratingPolicy(false);
    }
  };

  // Statement Builder API
  const generateStatementDraft = async (presetOverride?: string) => {
    setIsGeneratingStatement(true);
    setErrorMessage("");
    const targetPreset = presetOverride || stylePreset;
    try {
      const response = await fetch("/api/gemini/draft", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          reflections,
          stylePreset: targetPreset,
          chatHistory: []
        })
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || "Failed to compile statement draft.");
      }

      setStatement(data.statement);
      setStatementChatHistory([
        { role: "assistant", content: data.statement }
      ]);
    } catch (err: any) {
      console.error(err);
      setErrorMessage(err.message || "An error occurred compiling statement draft.");
    } finally {
      setIsGeneratingStatement(false);
    }
  };

  const handleRefineStatement = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!statementChatMessage.trim() || isGeneratingStatement) return;

    const userMsg = statementChatMessage.trim();
    setStatementChatMessage("");

    const updatedHistory = [
      ...statementChatHistory,
      { role: "user" as const, content: userMsg }
    ];
    setStatementChatHistory(updatedHistory);
    setIsGeneratingStatement(true);
    setErrorMessage("");

    try {
      const response = await fetch("/api/gemini/draft", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          reflections,
          stylePreset,
          chatHistory: updatedHistory.slice(0, -1),
          message: userMsg
        })
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || "Failed to refine statement.");
      }

      setStatement(data.statement);
      setStatementChatHistory([
        ...updatedHistory,
        { role: "assistant", content: data.statement }
      ]);
    } catch (err: any) {
      console.error(err);
      setErrorMessage(err.message || "An error occurred refining statement.");
    } finally {
      setIsGeneratingStatement(false);
    }
  };

  // Riddles Interactive AI Agent
  const triggerRiddleSolver = async () => {
    if (!customRiddlePrompt.trim() || isRiddleAILoading) return;
    setIsRiddleAILoading(true);
    setRiddleAIResponse("");
    try {
      const response = await fetch("/api/gemini/coach", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: [
            {
              role: "user",
              content: `Here is a custom riddle: "${customRiddlePrompt}". Can you solve this, list your step-by-step reasoning, and guide me on how your chain of thought evolved?`
            }
          ]
        })
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error);
      setRiddleAIResponse(data.text);
    } catch (err: any) {
      setErrorMessage("Failed to analyze custom riddle.");
    } finally {
      setIsRiddleAILoading(false);
    }
  };

  // Crossword Steer Interactive API
  const runCrosswordSteering = async () => {
    if (isSteerLoading) return;
    setIsSteerLoading(true);
    setSteerResult("");
    try {
      const prompt = `Topic context clue: "${steerTopic}". User steering instructions: "${steerGuidingPrompt}". Analyze how changing perspective (e.g., word meaning, length limits, or subtle context changes) helps an AI model shift from a wrong answer to a highly precise one. Respond with deep analysis.`;
      const response = await fetch("/api/gemini/coach", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: [{ role: "user", content: prompt }]
        })
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error);
      setSteerResult(data.text);
    } catch (err: any) {
      setErrorMessage("Failed to run crossword steering test.");
    } finally {
      setIsSteerLoading(false);
    }
  };

  // Word Association AI Analyzer
  const runWordAssociation = async () => {
    if (isAssociationLoading) return;
    setIsAssociationLoading(true);
    setAssociationOutcome("");
    try {
      const prompt = `Let's play a Word Association & Discernment game. Here are 6 words: "${associationWords}". Suggest 3 highly creative, non-obvious thematic links between subsets of these words. Also write a meta-evaluation highlighting the Product, Process, and Performance Discernment for this reasoning.`;
      const response = await fetch("/api/gemini/coach", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: [{ role: "user", content: prompt }]
        })
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error);
      setAssociationOutcome(data.text);
    } catch (err: any) {
      setErrorMessage("Failed to generate word association connections.");
    } finally {
      setIsAssociationLoading(false);
    }
  };

  const copyToClipboard = (text: string, isStatement: boolean) => {
    navigator.clipboard.writeText(text);
    if (isStatement) {
      setCopiedStatement(true);
      setTimeout(() => setCopiedStatement(false), 2000);
    } else {
      setCopiedPolicy(true);
      setTimeout(() => setCopiedPolicy(false), 2000);
    }
  };

  const copyPromptPreset = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedPromptId(id);
    setTimeout(() => setCopiedPromptId(null), 1500);
  };

  // Compile full workbook to markdown download
  const handleDownloadAllWork = () => {
    const fullMD = `# AI Fluency Collaboration Portfolio & Charter
Generated on: ${new Date().toLocaleDateString()} ${new Date().toLocaleTimeString()}

## 1. Executive Summary & Co-Authorship Metrics
- **Assisted Synergy Ratio**: ${100 - synergyRatio}% Human Leadership / ${synergyRatio}% AI Delegation
- **Diligence Completion Index**: ${calculateProgress()}%

## 2. Personal AI Policy & Collaboration Charter
${generatedPolicy || "*(Not compiled yet - visit the Policy tab to create your policy!)*"}

## 3. Course Diligence Statement Reflections
### Project Name
${reflections.projectName || "Not specified"}

### Target Audience
${reflections.targetAudience || "Not specified"}

### AI Systems Involved
${reflections.aiSystems || "Not specified"}

### Verification & Validation Protocol
${reflections.verificationSteps || "Not specified"}

### Core Assertion of Responsibility
${reflections.responsibilityAssertion || "Not specified"}

## 4. Personal AI Fluency Plan
- **Delegation Level**: ${fluencyPlan.delegationLevel.toUpperCase()}
- **Description Level**: ${fluencyPlan.descriptionLevel.toUpperCase()}
- **Discernment Level**: ${fluencyPlan.discernmentLevel.toUpperCase()}
- **Diligence Level**: ${fluencyPlan.diligenceLevel.toUpperCase()}

### Specific Action Plan Timeline
${fluencyPlan.actionSteps.map((step, idx) => `${idx + 1}. ${step}`).join("\n")}

---
*Created in the AI Fluency 4D Framework Interactive Workshop*`;

    const blob = new Blob([fullMD], { type: "text/markdown;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.setAttribute("href", url);
    link.setAttribute("download", "AI_Fluency_Portfolio_Charter.md");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Safely Render inline markdown elements
  const renderInlineMarkdown = (text: string) => {
    const parts = text.split(/(\*\*.*?\*\*)/g);
    return parts.map((part, i) => {
      if (part.startsWith("**") && part.endsWith("**")) {
        return <strong key={i} className="font-semibold text-emerald-500 dark:text-emerald-400">{part.slice(2, -2)}</strong>;
      }
      const subParts = part.split(/(`.*?`)/g);
      return subParts.map((subPart, j) => {
        if (subPart.startsWith("`") && subPart.endsWith("`")) {
          return <code key={j} className="bg-slate-100 dark:bg-slate-900/80 text-emerald-600 dark:text-teal-300 px-1.5 py-0.5 rounded text-xs font-mono border border-slate-200 dark:border-slate-800/80">{subPart.slice(1, -1)}</code>;
        }
        return subPart;
      });
    });
  };

  // Safely Render blocks of markdown output
  const renderMarkdownText = (markdown: string, fallbackText: string) => {
    if (!markdown) return <p className="text-slate-500 italic text-xs">{fallbackText}</p>;
    
    const lines = markdown.split("\n");
    return (
      <div className="space-y-3.5 text-slate-800 dark:text-slate-300 leading-relaxed text-xs sm:text-sm font-sans">
        {lines.map((line, idx) => {
          const trimmed = line.trim();
          
          if (trimmed.startsWith("### ")) {
            return <h4 key={idx} className="text-xs font-bold text-indigo-600 dark:text-emerald-400 tracking-wider uppercase mt-4 mb-1">{trimmed.slice(4)}</h4>;
          }
          if (trimmed.startsWith("## ")) {
            return <h3 key={idx} className="text-sm font-bold text-slate-900 dark:text-white border-b border-slate-200 dark:border-slate-900 pb-1 mt-5 mb-2">{trimmed.slice(3)}</h3>;
          }
          if (trimmed.startsWith("# ")) {
            return <h2 key={idx} className="text-base font-bold text-emerald-600 dark:text-emerald-300 mt-5 mb-3">{trimmed.slice(2)}</h2>;
          }
          if (trimmed.startsWith("> ")) {
            return (
              <blockquote key={idx} className="border-l-2 border-emerald-500 bg-emerald-500/5 px-3 py-2 rounded-r italic text-slate-600 dark:text-slate-400 text-xs my-2">
                {trimmed.slice(2)}
              </blockquote>
            );
          }
          if (trimmed.startsWith("- ") || trimmed.startsWith("* ")) {
            return (
              <ul key={idx} className="list-disc pl-5 space-y-1 my-1">
                <li className="text-slate-700 dark:text-slate-300">{renderInlineMarkdown(trimmed.slice(2))}</li>
              </ul>
            );
          }
          const olMatch = trimmed.match(/^(\d+)\.\s(.*)/);
          if (olMatch) {
            return (
              <ol key={idx} className="list-decimal pl-5 space-y-1 my-1">
                <li className="text-slate-700 dark:text-slate-300">{renderInlineMarkdown(olMatch[2])}</li>
              </ol>
            );
          }
          if (trimmed === "") {
            return <div key={idx} className="h-1" />;
          }
          return <p key={idx} className="text-slate-800 dark:text-slate-300 text-xs sm:text-sm leading-relaxed">{renderInlineMarkdown(trimmed)}</p>;
        })}
      </div>
    );
  };

  const getSynergyDescription = (val: number) => {
    if (val < 20) {
      return {
        title: "Purely Human Authorship",
        desc: "AI is used strictly as a formatting tool or static corrector. The cognitive load, structure, and language are 100% human-crafted.",
        focus: "High focus on DESCRIPTION (providing correct parameters) and minimal DELEGATION."
      };
    } else if (val < 50) {
      return {
        title: "Assisted Co-Writing",
        desc: "AI assists with initial layout structures, suggests vocabulary, or helps with syntactic debugging. The core layout and design decisions are human-authoritative.",
        focus: "Excellent blend of DELEGATION (boilerplates) and DISCERNMENT (line-by-line review)."
      };
    } else if (val < 80) {
      return {
        title: "Hybrid Co-Creation",
        desc: "AI generates large contiguous parts of code or drafts based on structural parameters defined by you. You act as the editor-in-chief, refining, validating, and testing.",
        focus: "Critical need for DISCERNMENT (evaluating correctness) and DILIGENCE (full disclosure of collaboration)."
      };
    } else {
      return {
        title: "Model-Dominant Synthesis",
        desc: "AI handles the bulk of generation. The human role is supervisory—designing high-level architectures, prompts, and debugging outputs.",
        focus: "Extreme need for DILIGENCE and absolute accountability, as errors and biases must be vetted manually."
      };
    }
  };

  const synergyMeta = getSynergyDescription(synergyRatio);
  const progressPercent = calculateProgress();

  return (
    <div className={theme === "dark" ? "dark" : ""}>
      <main className="min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 flex flex-col font-sans relative overflow-hidden transition-colors duration-200" id="workshop-root">
        
        {/* Dynamic Background Mesh Grid */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#e2e8f0_1px,transparent_1px),linear-gradient(to_bottom,#e2e8f0_1px,transparent_1px)] dark:bg-[linear-gradient(to_right,#022c22_1px,transparent_1px),linear-gradient(to_bottom,#022c22_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-35 pointer-events-none" />
        <div className="absolute -top-[10%] left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-emerald-500/5 rounded-full blur-3xl pointer-events-none" />

        {/* Dynamic App Header */}
        <header className="border-b border-slate-200 dark:border-slate-900 bg-white/80 dark:bg-slate-950/80 backdrop-blur-md sticky top-0 z-40 px-4 py-4 sm:px-6" id="main-header">
          <div className="max-w-6xl mx-auto flex flex-col md:flex-row md:items-center justify-between gap-4">
            
            <div className="flex items-center gap-3">
              <div className="p-2 bg-emerald-500/10 rounded-xl border border-emerald-500/20 text-emerald-600 dark:text-emerald-400 shadow-md">
                <Brain className="h-6 w-6" />
              </div>
              <div>
                <h1 className="text-md sm:text-lg font-bold text-slate-900 dark:text-white tracking-tight flex items-center gap-2">
                  AI Fluency Workspace
                  <span className="text-[10px] font-mono font-medium bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 px-2 py-0.5 rounded-full border border-emerald-500/20">
                    4D Framework
                  </span>
                </h1>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5 max-w-md">
                  Deconstruct Delegation, Description, Discernment, and Diligence to build your ethical collaboration charter.
                </p>
              </div>
            </div>
            
            {/* Header Action Elements */}
            <div className="flex items-center gap-3 self-start md:self-center">
              
              {/* Theme Toggle */}
              <button
                onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
                className="p-2 bg-slate-100 dark:bg-slate-900 hover:bg-slate-200 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-400 rounded-lg transition-all border border-slate-200 dark:border-slate-800"
                title="Toggle visual style preset"
              >
                {theme === "dark" ? <Sun className="h-4 w-4 text-amber-400" /> : <Moon className="h-4 w-4 text-indigo-600" />}
              </button>

              {/* Saved Indicator */}
              <div className="flex items-center gap-1.5 text-[11px] font-mono text-slate-500" title="Automatic storage sync status">
                {isSaving ? (
                  <RefreshCw className="h-3 w-3 animate-spin text-emerald-500" />
                ) : (
                  <Clock className="h-3 w-3 text-emerald-400" />
                )}
                <span>Synced: {lastSaved || "Not yet"}</span>
              </div>

              {/* Progress Index bar */}
              <div className="flex items-center gap-2 bg-slate-100 dark:bg-slate-900/60 border border-slate-200 dark:border-slate-800 rounded-xl px-3 py-1.5" title="Diligence completing metrics">
                <div className="relative h-6 w-6 flex items-center justify-center">
                  <svg className="w-full h-full transform -rotate-90">
                    <circle cx="12" cy="12" r="9" stroke="currentColor" className="text-slate-200 dark:text-slate-800" strokeWidth="2" fill="transparent" />
                    <circle cx="12" cy="12" r="9" stroke="currentColor" className="text-emerald-500 dark:text-emerald-400" strokeWidth="2" strokeDasharray={56.5} strokeDashoffset={56.5 - (56.5 * progressPercent) / 100} fill="transparent" strokeLinecap="round" />
                  </svg>
                  <span className="absolute text-[8px] font-mono font-bold text-emerald-600 dark:text-emerald-400">{progressPercent}%</span>
                </div>
                <div className="text-left hidden sm:block">
                  <p className="text-[9px] uppercase tracking-wider text-slate-400 dark:text-slate-500 font-mono">Diligence Index</p>
                  <p className="text-[10px] font-bold text-slate-700 dark:text-slate-200 leading-none">Auto-Syncing</p>
                </div>
              </div>

              <button
                onClick={loadAllSamples}
                className="px-3 py-2 text-xs font-medium bg-slate-100 dark:bg-slate-900 hover:bg-slate-200 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-800 rounded-lg transition-all flex items-center gap-1.5"
                title="Pre-populate everything with course templates"
                id="btn-load-global-sample"
              >
                <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500 dark:text-emerald-400" />
                <span className="hidden sm:inline">Load Course Sample</span>
              </button>

            </div>
          </div>
        </header>

        {/* Navigation Tabs covering Academy, Coach, Policy, Statement AND newly requested sections */}
        <nav className="bg-white dark:bg-slate-950/60 border-b border-slate-200 dark:border-slate-900/60 px-4 py-2 overflow-x-auto md:overflow-visible z-30" id="primary-tabs">
          <div className="max-w-6xl mx-auto flex items-center gap-2 min-w-[700px] overflow-visible">
            
            <div className="relative overflow-visible">
              <button
                onClick={() => setActiveTab("academy")}
                onMouseEnter={() => setHoveredNavTab("academy")}
                onMouseLeave={() => setHoveredNavTab(null)}
                onFocus={() => setHoveredNavTab("academy")}
                onBlur={() => setHoveredNavTab(null)}
                className={`flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-lg transition-all border cursor-pointer ${
                  activeTab === "academy" 
                    ? "bg-slate-100 dark:bg-slate-900/90 text-emerald-600 dark:text-emerald-400 border-slate-200 dark:border-slate-800" 
                    : "text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200 border-transparent hover:bg-slate-100/30"
                }`}
              >
                <BookOpen className="h-3.5 w-3.5" />
                1. Academy
              </button>
              <AnimatePresence>
                {hoveredNavTab === "academy" && (
                  <motion.div
                    initial={{ opacity: 0, y: 6, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 6, scale: 0.95 }}
                    transition={{ duration: 0.12 }}
                    className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-64 bg-slate-950 dark:bg-slate-900 text-white rounded-xl p-3.5 shadow-2xl border border-slate-800/80 z-50 pointer-events-none text-left"
                    style={{ originX: 0.5, originY: 0 }}
                  >
                    <div className="font-bold text-[10px] text-emerald-400 uppercase tracking-wider mb-1 flex items-center gap-1 font-mono">
                      <BookOpen className="h-3 w-3" />
                      1. Academy Core
                    </div>
                    <p className="text-[11px] leading-relaxed text-slate-300 font-normal">
                      Explore the 4D AI Fluency Competency Framework, core takeaways, and dynamic Human-AI synergy.
                    </p>
                    <div className="absolute bottom-full left-1/2 -translate-x-1/2 -mb-1 w-0 h-0 border-l-4 border-l-transparent border-r-4 border-r-transparent border-b-4 border-b-slate-950 dark:border-b-slate-900" />
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <div className="relative overflow-visible">
              <button
                onClick={() => setActiveTab("coach")}
                onMouseEnter={() => setHoveredNavTab("coach")}
                onMouseLeave={() => setHoveredNavTab(null)}
                onFocus={() => setHoveredNavTab("coach")}
                onBlur={() => setHoveredNavTab(null)}
                className={`flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-lg transition-all border cursor-pointer ${
                  activeTab === "coach" 
                    ? "bg-slate-100 dark:bg-slate-900/90 text-emerald-600 dark:text-emerald-400 border-slate-200 dark:border-slate-800" 
                    : "text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200 border-transparent hover:bg-slate-100/30"
                }`}
              >
                <MessageSquare className="h-3.5 w-3.5" />
                2. Coach Chat
              </button>
              <AnimatePresence>
                {hoveredNavTab === "coach" && (
                  <motion.div
                    initial={{ opacity: 0, y: 6, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 6, scale: 0.95 }}
                    transition={{ duration: 0.12 }}
                    className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-64 bg-slate-950 dark:bg-slate-900 text-white rounded-xl p-3.5 shadow-2xl border border-slate-800/80 z-50 pointer-events-none text-left"
                    style={{ originX: 0.5, originY: 0 }}
                  >
                    <div className="font-bold text-[10px] text-emerald-400 uppercase tracking-wider mb-1 flex items-center gap-1 font-mono">
                      <MessageSquare className="h-3 w-3" />
                      2. Coach Chat
                    </div>
                    <p className="text-[11px] leading-relaxed text-slate-300 font-normal">
                      Consult the AI Mentor to receive custom guidance and analyze code or project reflections.
                    </p>
                    <div className="absolute bottom-full left-1/2 -translate-x-1/2 -mb-1 w-0 h-0 border-l-4 border-l-transparent border-r-4 border-r-transparent border-b-4 border-b-slate-950 dark:border-b-slate-900" />
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <div className="relative overflow-visible">
              <button
                onClick={() => setActiveTab("policy")}
                onMouseEnter={() => setHoveredNavTab("policy")}
                onMouseLeave={() => setHoveredNavTab(null)}
                onFocus={() => setHoveredNavTab("policy")}
                onBlur={() => setHoveredNavTab(null)}
                className={`flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-lg transition-all border cursor-pointer ${
                  activeTab === "policy" 
                    ? "bg-slate-100 dark:bg-slate-900/90 text-emerald-600 dark:text-emerald-400 border-slate-200 dark:border-slate-800" 
                    : "text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200 border-transparent hover:bg-slate-100/30"
                }`}
              >
                <ScrollText className="h-3.5 w-3.5" />
                3. Policy Builder
              </button>
              <AnimatePresence>
                {hoveredNavTab === "policy" && (
                  <motion.div
                    initial={{ opacity: 0, y: 6, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 6, scale: 0.95 }}
                    transition={{ duration: 0.12 }}
                    className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-64 bg-slate-950 dark:bg-slate-900 text-white rounded-xl p-3.5 shadow-2xl border border-slate-800/80 z-50 pointer-events-none text-left"
                    style={{ originX: 0.5, originY: 0 }}
                  >
                    <div className="font-bold text-[10px] text-emerald-400 uppercase tracking-wider mb-1 flex items-center gap-1 font-mono">
                      <ScrollText className="h-3 w-3" />
                      3. Policy Builder
                    </div>
                    <p className="text-[11px] leading-relaxed text-slate-300 font-normal">
                      Build standard rules regarding data boundaries, quality control, and attestation level metrics.
                    </p>
                    <div className="absolute bottom-full left-1/2 -translate-x-1/2 -mb-1 w-0 h-0 border-l-4 border-l-transparent border-r-4 border-r-transparent border-b-4 border-b-slate-950 dark:border-b-slate-900" />
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <div className="relative overflow-visible">
              <button
                onClick={() => setActiveTab("diligence")}
                onMouseEnter={() => setHoveredNavTab("diligence")}
                onMouseLeave={() => setHoveredNavTab(null)}
                onFocus={() => setHoveredNavTab("diligence")}
                onBlur={() => setHoveredNavTab(null)}
                className={`flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-lg transition-all border cursor-pointer ${
                  activeTab === "diligence" 
                    ? "bg-slate-100 dark:bg-slate-900/90 text-emerald-600 dark:text-emerald-400 border-slate-200 dark:border-slate-800" 
                    : "text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200 border-transparent hover:bg-slate-100/30"
                }`}
              >
                <FileText className="h-3.5 w-3.5" />
                4. Statement Studio
              </button>
              <AnimatePresence>
                {hoveredNavTab === "diligence" && (
                  <motion.div
                    initial={{ opacity: 0, y: 6, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 6, scale: 0.95 }}
                    transition={{ duration: 0.12 }}
                    className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-64 bg-slate-950 dark:bg-slate-900 text-white rounded-xl p-3.5 shadow-2xl border border-slate-800/80 z-50 pointer-events-none text-left"
                    style={{ originX: 0.5, originY: 0 }}
                  >
                    <div className="font-bold text-[10px] text-emerald-400 uppercase tracking-wider mb-1 flex items-center gap-1 font-mono">
                      <FileText className="h-3 w-3" />
                      4. Statement Studio
                    </div>
                    <p className="text-[11px] leading-relaxed text-slate-300 font-normal">
                      Draft a complete public disclosure statement of co-authorship using generative assistance.
                    </p>
                    <div className="absolute bottom-full left-1/2 -translate-x-1/2 -mb-1 w-0 h-0 border-l-4 border-l-transparent border-r-4 border-r-transparent border-b-4 border-b-slate-950 dark:border-b-slate-900" />
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <div className="h-4 w-px bg-slate-200 dark:bg-slate-800 mx-1 shrink-0" />

            <div className="relative overflow-visible">
              <button
                onClick={() => setActiveTab("plan")}
                onMouseEnter={() => setHoveredNavTab("plan")}
                onMouseLeave={() => setHoveredNavTab(null)}
                onFocus={() => setHoveredNavTab("plan")}
                onBlur={() => setHoveredNavTab(null)}
                className={`flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-lg transition-all border cursor-pointer ${
                  activeTab === "plan" 
                    ? "bg-slate-100 dark:bg-slate-900/90 text-indigo-600 dark:text-indigo-400 border-slate-200 dark:border-slate-800" 
                    : "text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200 border-transparent hover:bg-slate-100/30"
                }`}
              >
                <Sliders className="h-3.5 w-3.5" />
                5. Fluency Plan
              </button>
              <AnimatePresence>
                {hoveredNavTab === "plan" && (
                  <motion.div
                    initial={{ opacity: 0, y: 6, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 6, scale: 0.95 }}
                    transition={{ duration: 0.12 }}
                    className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-64 bg-slate-950 dark:bg-slate-900 text-white rounded-xl p-3.5 shadow-2xl border border-slate-800/80 z-50 pointer-events-none text-left"
                    style={{ originX: 0.5, originY: 0 }}
                  >
                    <div className="font-bold text-[10px] text-indigo-400 uppercase tracking-wider mb-1 flex items-center gap-1 font-mono">
                      <Sliders className="h-3 w-3" />
                      5. Fluency Plan
                    </div>
                    <p className="text-[11px] leading-relaxed text-slate-300 font-normal">
                      Detail progressive goals and milestones to continually expand your AI collaboration capacity.
                    </p>
                    <div className="absolute bottom-full left-1/2 -translate-x-1/2 -mb-1 w-0 h-0 border-l-4 border-l-transparent border-r-4 border-r-transparent border-b-4 border-b-slate-950 dark:border-b-slate-900" />
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <div className="relative overflow-visible">
              <button
                onClick={() => setActiveTab("library")}
                onMouseEnter={() => setHoveredNavTab("library")}
                onMouseLeave={() => setHoveredNavTab(null)}
                onFocus={() => setHoveredNavTab("library")}
                onBlur={() => setHoveredNavTab(null)}
                className={`flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-lg transition-all border cursor-pointer ${
                  activeTab === "library" 
                    ? "bg-slate-100 dark:bg-slate-900/90 text-indigo-600 dark:text-indigo-400 border-slate-200 dark:border-slate-800" 
                    : "text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200 border-transparent hover:bg-slate-100/30"
                }`}
              >
                <FileCode2 className="h-3.5 w-3.5" />
                6. Prompt Library
              </button>
              <AnimatePresence>
                {hoveredNavTab === "library" && (
                  <motion.div
                    initial={{ opacity: 0, y: 6, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 6, scale: 0.95 }}
                    transition={{ duration: 0.12 }}
                    className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-64 bg-slate-950 dark:bg-slate-900 text-white rounded-xl p-3.5 shadow-2xl border border-slate-800/80 z-50 pointer-events-none text-left"
                    style={{ originX: 0.5, originY: 0 }}
                  >
                    <div className="font-bold text-[10px] text-indigo-400 uppercase tracking-wider mb-1 flex items-center gap-1 font-mono">
                      <FileCode2 className="h-3 w-3" />
                      6. Prompt Library
                    </div>
                    <p className="text-[11px] leading-relaxed text-slate-300 font-normal">
                      Access and test verified prompt templates designed for high-quality structural co-creation.
                    </p>
                    <div className="absolute bottom-full left-1/2 -translate-x-1/2 -mb-1 w-0 h-0 border-l-4 border-l-transparent border-r-4 border-r-transparent border-b-4 border-b-slate-950 dark:border-b-slate-900" />
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <div className="relative overflow-visible">
              <button
                onClick={() => setActiveTab("games")}
                onMouseEnter={() => setHoveredNavTab("games")}
                onMouseLeave={() => setHoveredNavTab(null)}
                onFocus={() => setHoveredNavTab("games")}
                onBlur={() => setHoveredNavTab(null)}
                className={`flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-lg transition-all border cursor-pointer ${
                  activeTab === "games" 
                    ? "bg-slate-100 dark:bg-slate-900/90 text-indigo-600 dark:text-indigo-400 border-slate-200 dark:border-slate-800" 
                    : "text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200 border-transparent hover:bg-slate-100/30"
                }`}
              >
                <Gamepad2 className="h-3.5 w-3.5" />
                7. Game Night!
              </button>
              <AnimatePresence>
                {hoveredNavTab === "games" && (
                  <motion.div
                    initial={{ opacity: 0, y: 6, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 6, scale: 0.95 }}
                    transition={{ duration: 0.12 }}
                    className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-64 bg-slate-950 dark:bg-slate-900 text-white rounded-xl p-3.5 shadow-2xl border border-slate-800/80 z-50 pointer-events-none text-left"
                    style={{ originX: 0.5, originY: 0 }}
                  >
                    <div className="font-bold text-[10px] text-indigo-400 uppercase tracking-wider mb-1 flex items-center gap-1 font-mono">
                      <Gamepad2 className="h-3 w-3" />
                      7. Game Night!
                    </div>
                    <p className="text-[11px] leading-relaxed text-slate-300 font-normal">
                      Solve interactive cognitive riddles, word association links, and perspective alignment tasks.
                    </p>
                    <div className="absolute bottom-full left-1/2 -translate-x-1/2 -mb-1 w-0 h-0 border-l-4 border-l-transparent border-r-4 border-r-transparent border-b-4 border-b-slate-950 dark:border-b-slate-900" />
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

          </div>
        </nav>

        {/* Dynamic Workspace container */}
        <section className="flex-1 max-w-6xl w-full mx-auto p-4 sm:p-6 flex flex-col gap-6 overflow-visible" id="primary-workspace">
          
          {errorMessage && (
            <div className="bg-rose-500/10 border border-rose-500/20 text-rose-600 dark:text-rose-400 p-4 rounded-xl flex items-start gap-3 text-xs" id="global-error">
              <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" />
              <div>
                <span className="font-bold">System Connection Issue:</span> {errorMessage}
              </div>
            </div>
          )}

          {/* Framer-Motion Animated Content Container */}
          <div className="relative flex-1 min-h-[500px]">
            <AnimatePresence mode="wait">
              
              {/* TAB 1: ACADEMY (WITH TAKEAWAYS & DYNAMIC SLIDER) */}
              {activeTab === "academy" && (
                <motion.div
                  key="academy"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.25, ease: "easeInOut" }}
                  className="space-y-6"
                  layout
                >
                  <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-900 p-5 rounded-2xl relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/5 rounded-full blur-3xl pointer-events-none" />
                    <div className="flex items-center gap-2 text-xs font-mono text-emerald-600 dark:text-emerald-400 mb-2">
                      <Compass className="h-4 w-4" />
                      COURSE TAKEAWAY FRAMEWORK
                    </div>
                    <h2 className="text-xl sm:text-2xl font-bold text-slate-950 dark:text-white tracking-tight">
                      Upholding AI Fluency & Co-Creation
                    </h2>
                    <p className="text-slate-600 dark:text-slate-400 mt-1.5 text-xs sm:text-sm leading-relaxed max-w-3xl">
                      AI Fluency is not just about prompt formatting; it is an active cognitive discipline. 
                      By mastering the <strong>4D competencies</strong>, we ensure that our human expertise and judgment remain 
                      the definitive authors of all outputs we share.
                    </p>
                  </div>

                  {/* Core Takeaways Highlight Banner */}
                  <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800/80 rounded-xl p-4">
                    <h4 className="text-xs font-bold text-emerald-600 dark:text-emerald-400 uppercase font-mono mb-2">Key Framework Takeaways:</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 text-xs text-slate-600 dark:text-slate-300">
                      <div className="flex gap-2 items-start">
                        <Check className="h-3.5 w-3.5 text-emerald-500 shrink-0 mt-0.5" />
                        <span>AI Fluency develops purely through intentional, active practice of the four core competencies.</span>
                      </div>
                      <div className="flex gap-2 items-start">
                        <Check className="h-3.5 w-3.5 text-emerald-500 shrink-0 mt-0.5" />
                        <span>Our own human expertise and clinical judgment always remain the foundation of effective delegation.</span>
                      </div>
                      <div className="flex gap-2 items-start">
                        <Check className="h-3.5 w-3.5 text-emerald-500 shrink-0 mt-0.5" />
                        <span>The most powerful, reliable outcomes emerge when humans and AI actively build on each other&apos;s strengths.</span>
                      </div>
                      <div className="flex gap-2 items-start">
                        <Check className="h-3.5 w-3.5 text-emerald-500 shrink-0 mt-0.5" />
                        <span>The 4D framework is purposefully designed to remain relevant even as models and interfaces continue to evolve.</span>
                      </div>
                    </div>
                  </div>

                  {/* Competencies Interactive Cards */}
                  <div className="space-y-3">
                    <h3 className="text-xs font-bold font-mono text-slate-500 uppercase tracking-wider">
                      Select a Competency to Inspect:
                    </h3>
                    
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                      {coreCompetencies.map(comp => {
                        const isSelected = selectedComp === comp.id;
                        return (
                          <button
                            key={comp.id}
                            onClick={() => setSelectedComp(comp.id)}
                            onMouseEnter={() => setHoveredCompId(comp.id)}
                            onMouseLeave={() => setHoveredCompId(null)}
                            onFocus={() => setHoveredCompId(comp.id)}
                            onBlur={() => setHoveredCompId(null)}
                            className={`p-3 text-left rounded-xl transition-all border relative cursor-pointer ${
                              isSelected 
                                ? "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/40 shadow-lg shadow-emerald-500/5" 
                                : "bg-white dark:bg-slate-900 text-slate-500 dark:text-slate-400 border-slate-200 dark:border-slate-900 hover:border-slate-300 dark:hover:border-slate-800"
                            }`}
                          >
                            <span className="text-[10px] font-mono opacity-55 block uppercase leading-none mb-1">{comp.pillar}</span>
                            <span className="text-sm font-bold block">{comp.name}</span>

                            {/* Animated Custom Tooltip */}
                            <AnimatePresence>
                              {hoveredCompId === comp.id && (
                                <motion.div
                                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                                  animate={{ opacity: 1, y: 0, scale: 1 }}
                                  exit={{ opacity: 0, y: 10, scale: 0.95 }}
                                  transition={{ duration: 0.15 }}
                                  className="absolute bottom-full left-1/2 -translate-x-1/2 mb-3 w-64 bg-slate-950 dark:bg-slate-900 text-white rounded-xl p-3.5 shadow-2xl border border-slate-800/80 z-50 pointer-events-none text-left"
                                  style={{ originX: 0.5, originY: 1 }}
                                >
                                  <div className="font-bold text-[10px] text-emerald-400 uppercase tracking-wider mb-1 flex items-center gap-1 font-mono">
                                    <Sparkles className="h-3 w-3" />
                                    {comp.name} Quick-Ref
                                  </div>
                                  <div className="text-[11px] leading-relaxed text-slate-200 font-normal mb-2">
                                    {comp.desc}
                                  </div>
                                  <div className="border-t border-slate-800/60 pt-2 space-y-1.5">
                                    <div>
                                      <span className="text-[9px] font-mono uppercase text-emerald-400 block font-semibold">Principle:</span>
                                      <p className="text-[10px] text-slate-300 leading-normal font-normal">{comp.principle}</p>
                                    </div>
                                    <div>
                                      <span className="text-[9px] font-mono uppercase text-rose-400 block font-semibold">Pitfall:</span>
                                      <p className="text-[10px] text-slate-400 leading-normal font-normal italic">{comp.pitfall}</p>
                                    </div>
                                  </div>
                                  {/* Triangle Arrow */}
                                  <div className="absolute top-full left-1/2 -translate-x-1/2 -mt-1 w-0 h-0 border-l-4 border-l-transparent border-r-4 border-r-transparent border-t-4 border-t-slate-950 dark:border-t-slate-900" />
                                </motion.div>
                              )}
                            </AnimatePresence>
                          </button>
                        );
                      })}
                    </div>

                    {/* Expanded view for active competency card */}
                    <AnimatePresence mode="wait">
                      {coreCompetencies.map(comp => {
                        if (comp.id !== selectedComp) return null;
                        return (
                          <motion.div
                            key={comp.id}
                            initial={{ opacity: 0, y: 5 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -5 }}
                            transition={{ duration: 0.15 }}
                            className={`p-5 rounded-2xl bg-gradient-to-r ${comp.color} border flex flex-col md:flex-row gap-5 items-stretch`}
                          >
                            <div className="flex-1 space-y-3">
                              <div className="flex items-center gap-2">
                                <span className="text-[10px] font-mono uppercase bg-slate-200 dark:bg-slate-950/40 text-slate-700 dark:text-slate-300 px-2 py-0.5 rounded border border-slate-300 dark:border-slate-800">Competency Focus</span>
                                <span className="text-xs text-slate-500 dark:text-slate-400 font-mono">{comp.pillar}</span>
                              </div>
                              <h3 className="text-lg font-bold text-slate-950 dark:text-white">{comp.name}</h3>
                              <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">{comp.desc}</p>
                              <blockquote className="border-l-2 border-emerald-500/50 pl-3 italic text-xs text-slate-600 dark:text-slate-400">
                                &ldquo;{comp.quote}&rdquo;
                              </blockquote>
                            </div>
                            <div className="md:w-72 bg-white/60 dark:bg-slate-950/60 rounded-xl p-4 border border-slate-200 dark:border-slate-900/80 flex flex-col justify-between gap-3">
                              <div>
                                <span className="text-[10px] font-mono uppercase text-emerald-600 dark:text-emerald-400 block mb-1">Guiding Principle:</span>
                                <p className="text-xs text-slate-700 dark:text-slate-300">{comp.principle}</p>
                              </div>
                              <div className="border-t border-slate-200 dark:border-slate-900 pt-2.5">
                                <span className="text-[10px] font-mono uppercase text-rose-600 dark:text-rose-400 block mb-1">Common Pitfall:</span>
                                <p className="text-xs text-slate-500 dark:text-slate-400 italic">{comp.pitfall}</p>
                              </div>
                            </div>
                          </motion.div>
                        );
                      })}
                    </AnimatePresence>
                  </div>

                  {/* Interactive synergy calculator */}
                  <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-900 p-5 rounded-2xl space-y-4">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                      <div>
                        <h3 className="text-sm font-bold text-slate-950 dark:text-white flex items-center gap-2">
                          <Sliders className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                          Dynamic Human-AI Synergy Calculator
                        </h3>
                        <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                          Adjust the slider to simulate authorship balance and see how 4D framework rules apply.
                        </p>
                      </div>
                      <div className="bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20 px-3 py-1 rounded-lg text-xs font-mono font-bold shrink-0 self-start sm:self-auto">
                        Synergy Ratio: {100 - synergyRatio}% Human / {synergyRatio}% AI
                      </div>
                    </div>

                    <div className="space-y-2">
                      <input
                        type="range"
                        min="5"
                        max="95"
                        value={synergyRatio}
                        onChange={(e) => setSynergyRatio(parseInt(e.target.value))}
                        className="w-full accent-emerald-500 dark:accent-emerald-400 h-2 bg-slate-200 dark:bg-slate-950 rounded-lg appearance-none cursor-pointer border border-slate-300 dark:border-slate-900"
                      />
                      <div className="flex justify-between text-[10px] font-mono text-slate-400 dark:text-slate-600">
                        <span>100% Human Author</span>
                        <span>50/50 Co-Writing</span>
                        <span>100% AI Generation</span>
                      </div>
                    </div>

                    <div className="bg-slate-100 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-900 rounded-xl p-4 grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
                      <div className="md:col-span-4 border-b md:border-b-0 md:border-r border-slate-200 dark:border-slate-900 pb-3 md:pb-0 md:pr-4">
                        <span className="text-[10px] font-mono uppercase bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20 px-2 py-0.5 rounded leading-none">Collaboration State</span>
                        <h4 className="text-sm font-bold text-slate-950 dark:text-white mt-2 font-mono">{synergyMeta.title}</h4>
                      </div>
                      <div className="md:col-span-8 space-y-1">
                        <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">{synergyMeta.desc}</p>
                        <p className="text-[11px] text-emerald-600 dark:text-emerald-400 font-mono">{synergyMeta.focus}</p>
                      </div>
                    </div>
                  </div>

                  {/* Next Step Navigation helper */}
                  <div className="flex justify-end pt-2">
                    <button
                      onClick={() => setActiveTab("coach")}
                      className="px-5 py-2.5 bg-emerald-600 dark:bg-emerald-500 hover:bg-emerald-500 dark:hover:bg-emerald-400 text-white font-medium text-xs rounded-lg transition-all flex items-center gap-1.5 shadow-lg shadow-emerald-500/10"
                    >
                      Enter Conversation Simulator
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </div>
                </motion.div>
              )}

              {/* TAB 2: COACH SIMULATOR */}
              {activeTab === "coach" && (
                <motion.div
                  key="coach"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.25, ease: "easeInOut" }}
                  className="space-y-6"
                  layout
                >
                  <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-900 p-4 rounded-xl flex items-start gap-3">
                    <div className="p-1.5 bg-emerald-500/10 border border-emerald-500/20 rounded-lg text-emerald-600 dark:text-emerald-400 shrink-0">
                      <Brain className="h-5 w-5" />
                    </div>
                    <div className="text-xs">
                      <h4 className="font-semibold text-slate-950 dark:text-white">Exercise: Discuss the AI Fluency Course with Claude/Gemini</h4>
                      <p className="text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">
                        Engage in a meaningful conversation about the framework guidelines. Upload a copy of the framework from 
                        <span className="text-emerald-600 dark:text-teal-400 underline ml-1 font-mono">ringling.libguides.com/ai/framework</span> 
                        or choose one of our suggested templates below to start reflecting!
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
                    
                    {/* Left Panel: Conversation Starters */}
                    <div className="lg:col-span-4 flex flex-col gap-3">
                      <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400 dark:text-slate-500 font-bold block">
                        Suggested starters:
                      </span>
                      
                      {[
                        {
                          label: "Competencies application discussion",
                          title: "Degree & Career Application",
                          prompt: "I've just completed a course on AI Fluency covering Delegation, Description, Discernment, and Diligence. Let’s discuss how these competencies might apply to my future professional role."
                        },
                        {
                          label: "Explore framework evolution",
                          title: "Future of AI Fluency",
                          prompt: "Let's explore how the AI Fluency Framework might evolve as AI capabilities advance. What new competencies might become important in the future?"
                        },
                        {
                          label: "Identify 4D strengths and gaps",
                          title: "Assess My Competencies",
                          prompt: "Help me identify which of the 4D competencies I seem to understand well and which I might need to develop further, based on our guidelines."
                        },
                        {
                          label: "Analyze a previous exercise",
                          title: "Audit My Core Reflections",
                          prompt: "Here is my current course project. Let's analyze it to improve my core competencies."
                        }
                      ].map((starter, i) => (
                        <button
                          key={i}
                          onClick={() => handleSendCoach(starter.prompt)}
                          disabled={isCoachGenerating}
                          className="p-3 text-left bg-white dark:bg-slate-900/20 hover:bg-slate-100 dark:hover:bg-slate-900 border border-slate-200 dark:border-slate-900 hover:border-slate-300 dark:hover:border-slate-800 rounded-xl transition-all flex flex-col gap-1 text-xs group disabled:opacity-50"
                        >
                          <span className="text-[9px] font-mono text-emerald-600 dark:text-emerald-400 uppercase tracking-wide group-hover:text-emerald-500 transition-colors">
                            {starter.title}
                          </span>
                          <p className="text-slate-500 dark:text-slate-400 leading-normal group-hover:text-slate-700 dark:group-hover:text-slate-300 transition-colors">
                            &ldquo;{starter.label}&rdquo;
                          </p>
                        </button>
                      ))}
                    </div>

                    {/* Right Panel: Active chat */}
                    <div className="lg:col-span-8 bg-white dark:bg-slate-900/10 border border-slate-200 dark:border-slate-900 rounded-2xl p-4 flex flex-col justify-between min-h-[420px]">
                      
                      <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-900 mb-4">
                        <div className="flex items-center gap-2">
                          <span className="relative flex h-2 w-2 shrink-0">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500 animate-pulse"></span>
                          </span>
                          <span className="text-xs font-mono font-semibold text-slate-700 dark:text-slate-300">
                            AI Fluency Mentor Terminal
                          </span>
                        </div>
                        <span className="text-[10px] font-mono text-slate-400 dark:text-slate-500">
                          Gemini 2.5-Flash Active
                        </span>
                      </div>

                      {/* Chat feed */}
                      <div className="flex-1 overflow-y-auto max-h-[280px] space-y-4 pr-1 mb-4 custom-scrollbar">
                        {coachHistory.map((msg, i) => (
                          <div
                            key={i}
                            className={`flex flex-col gap-1.5 text-xs sm:text-sm max-w-[85%] rounded-xl p-3.5 ${
                              msg.role === "user"
                                ? "bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-800 dark:text-slate-200 ml-auto"
                                : "bg-emerald-500/5 border border-emerald-500/10 text-slate-700 dark:text-slate-300 mr-auto"
                            }`}
                          >
                            <span className="text-[9px] uppercase tracking-wider font-mono text-slate-400 dark:text-slate-500 leading-none">
                              {msg.role === "user" ? "You (Fluency Student)" : "Gemini Coach"}
                            </span>
                            <div className="mt-0.5 whitespace-pre-wrap leading-relaxed">
                              {msg.role === "assistant" ? renderMarkdownText(msg.content, "") : msg.content}
                            </div>
                          </div>
                        ))}
                        {isCoachGenerating && (
                          <div className="bg-emerald-500/5 border border-emerald-500/10 text-slate-400 mr-auto p-3.5 rounded-xl max-w-[80%] text-xs flex items-center gap-2">
                            <RefreshCw className="h-3.5 w-3.5 animate-spin text-emerald-500" />
                            <span className="font-mono text-slate-400 dark:text-slate-500 animate-pulse">Coach is typing...</span>
                          </div>
                        )}
                        <div ref={chatEndRef} />
                      </div>

                      {/* Chat typing box */}
                      <div className="border-t border-slate-100 dark:border-slate-900 pt-3">
                        <form
                          onSubmit={(e) => {
                            e.preventDefault();
                            handleSendCoach();
                          }}
                          className="flex gap-2"
                        >
                          <input
                            type="text"
                            placeholder="Ask the coach about any of the 4D parameters..."
                            value={coachMessage}
                            onChange={(e) => setCoachMessage(e.target.value)}
                            className="flex-1 bg-slate-100 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 focus:border-emerald-500/50 rounded-lg px-3 py-2 text-xs text-slate-900 dark:text-white focus:outline-none transition-all placeholder:text-slate-400 dark:placeholder:text-slate-600"
                          />
                          <button
                            type="submit"
                            disabled={!coachMessage.trim() || isCoachGenerating}
                            className="px-4 bg-emerald-600 dark:bg-emerald-500 hover:bg-emerald-500 dark:hover:bg-emerald-400 disabled:bg-slate-200 dark:disabled:bg-slate-900 disabled:text-slate-400 text-white font-medium text-xs rounded-lg transition-all flex items-center justify-center shrink-0"
                          >
                            <Send className="h-3.5 w-3.5" />
                          </button>
                        </form>
                      </div>

                    </div>

                  </div>

                  {/* Navigation footer */}
                  <div className="flex items-center justify-between pt-2">
                    <button
                      onClick={() => setActiveTab("academy")}
                      className="px-4 py-2 text-slate-400 hover:text-slate-600 dark:hover:text-white font-medium text-xs rounded-lg transition-all flex items-center gap-1"
                    >
                      <ChevronLeft className="h-4 w-4" />
                      Back to Takeaways
                    </button>
                    <button
                      onClick={() => setActiveTab("policy")}
                      className="px-5 py-2.5 bg-emerald-600 dark:bg-emerald-500 hover:bg-emerald-500 dark:hover:bg-emerald-400 text-white font-medium text-xs rounded-lg transition-all flex items-center gap-1.5 shadow-lg shadow-emerald-500/10"
                    >
                      Proceed to Policy Builder
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </div>
                </motion.div>
              )}

              {/* TAB 3: POLICY BUILDER */}
              {activeTab === "policy" && (
                <motion.div
                  key="policy"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.25, ease: "easeInOut" }}
                  className="space-y-6"
                  layout
                >
                  <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-900 p-4 rounded-xl flex items-start gap-3">
                    <div className="p-1.5 bg-emerald-500/10 border border-emerald-500/20 rounded-lg text-emerald-600 dark:text-emerald-400 shrink-0">
                      <Lock className="h-5 w-5" />
                    </div>
                    <div className="text-xs">
                      <h4 className="font-semibold text-slate-950 dark:text-white">Exercise: Build a Personal AI Policy</h4>
                      <p className="text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">
                        Create your own guidelines for responsible, secure, and ethical AI collaboration in your personal and professional contexts. 
                        Fill in standard triggers below, choose your attestation level, and compile a comprehensive custom Markdown Policy.
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
                    
                    {/* Left Form Panel */}
                    <div className="lg:col-span-5 space-y-4">
                      
                      <div className="bg-white dark:bg-slate-900/60 border border-slate-200 dark:border-slate-900 p-4 rounded-xl space-y-3">
                        <span className="text-[10px] font-mono uppercase tracking-wide text-indigo-600 dark:text-emerald-400">Policy Core Answers</span>
                        
                        <div className="space-y-1">
                          <label className="text-[10px] font-bold text-slate-600 dark:text-slate-400 block uppercase">1. Context-Specific Standards</label>
                          <textarea
                            rows={2}
                            value={policyAnswers.contextStandards}
                            onChange={(e) => setPolicyAnswers({ ...policyAnswers, contextStandards: e.target.value })}
                            placeholder="Example: Analytical helper for outlines, draft boilerplate corrector..."
                            className="w-full bg-slate-100 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded px-2.5 py-1.5 text-xs text-slate-900 dark:text-white focus:outline-none focus:border-emerald-500/30"
                          />
                        </div>

                        <div className="space-y-1">
                          <label className="text-[10px] font-bold text-slate-600 dark:text-slate-400 block uppercase">2. Sensitive Information Boundaries</label>
                          <textarea
                            rows={2}
                            value={policyAnswers.dataBoundaries}
                            onChange={(e) => setPolicyAnswers({ ...policyAnswers, dataBoundaries: e.target.value })}
                            placeholder="Example: Never paste secret credentials, private user emails..."
                            className="w-full bg-slate-100 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded px-2.5 py-1.5 text-xs text-slate-900 dark:text-white focus:outline-none focus:border-emerald-500/30"
                          />
                        </div>

                        <div className="space-y-1">
                          <label className="text-[10px] font-bold text-slate-600 dark:text-slate-400 block uppercase">3. Quality Control Protocols</label>
                          <textarea
                            rows={2}
                            value={policyAnswers.qualityControl}
                            onChange={(e) => setPolicyAnswers({ ...policyAnswers, qualityControl: e.target.value })}
                            placeholder="Example: Run dev compiler and check linter after each AI batch..."
                            className="w-full bg-slate-100 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded px-2.5 py-1.5 text-xs text-slate-900 dark:text-white focus:outline-none focus:border-emerald-500/30"
                          />
                        </div>

                        <div className="space-y-1">
                          <label className="text-[10px] font-bold text-slate-600 dark:text-slate-400 block uppercase">4. Disclosure Rules & Trigger Levels</label>
                          <textarea
                            rows={2}
                            value={policyAnswers.disclosureRules}
                            onChange={(e) => setPolicyAnswers({ ...policyAnswers, disclosureRules: e.target.value })}
                            placeholder="Example: Provide a footer Diligence tag on all projects containing co-creation..."
                            className="w-full bg-slate-100 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded px-2.5 py-1.5 text-xs text-slate-900 dark:text-white focus:outline-none focus:border-emerald-500/30"
                          />
                        </div>

                        <div className="space-y-1">
                          <label className="text-[10px] font-bold text-slate-600 dark:text-slate-400 block uppercase">Attestation Level Label</label>
                          <select
                            value={policyAnswers.attestationLevel}
                            onChange={(e) => setPolicyAnswers({ ...policyAnswers, attestationLevel: e.target.value })}
                            className="w-full bg-slate-100 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded px-2 py-1.5 text-xs text-slate-900 dark:text-white focus:outline-none focus:border-emerald-500/30"
                          >
                            <option>Responsible Human-Author (Strict Verification)</option>
                            <option>Co-Creative Model (Balanced)</option>
                            <option>Experimental Co-Authorship (AI-Dominant)</option>
                          </select>
                        </div>

                        <button
                          onClick={compilePolicy}
                          disabled={isGeneratingPolicy}
                          className="w-full py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-xs rounded-lg transition-all flex items-center justify-center gap-1.5 shadow-md shadow-emerald-500/10"
                        >
                          {isGeneratingPolicy ? (
                            <>
                              <RefreshCw className="h-3.5 w-3.5 animate-spin" />
                              Compiling AI Policy...
                            </>
                          ) : (
                            <>
                              <Sparkles className="h-3.5 w-3.5" />
                              Compile Policy Document
                            </>
                          )}
                        </button>
                      </div>

                    </div>

                    {/* Right Preview Panel */}
                    <div className="lg:col-span-7 bg-white dark:bg-slate-900/10 border border-slate-200 dark:border-slate-900 rounded-2xl p-4 flex flex-col justify-between min-h-[420px]">
                      
                      <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-900 mb-4">
                        <span className="text-xs font-mono font-semibold text-slate-700 dark:text-slate-300">
                          Compiled Policy Markdown Document
                        </span>
                        
                        {generatedPolicy && (
                          <div className="flex items-center gap-1.5">
                            <button
                              onClick={() => copyToClipboard(generatedPolicy, false)}
                              className="p-1.5 bg-slate-100 dark:bg-slate-900 hover:bg-slate-200 dark:hover:bg-slate-800 text-slate-500 dark:text-slate-400 rounded border border-slate-200 dark:border-slate-800"
                              title="Copy markdown to clipboard"
                            >
                              {copiedPolicy ? <Check className="h-3.5 w-3.5 text-emerald-500" /> : <Copy className="h-3.5 w-3.5" />}
                            </button>
                            <button
                              onClick={() => {
                                const blob = new Blob([generatedPolicy], { type: "text/markdown;charset=utf-8;" });
                                const url = URL.createObjectURL(blob);
                                const link = document.createElement("a");
                                link.setAttribute("href", url);
                                link.setAttribute("download", "Personal_AI_Policy.md");
                                document.body.appendChild(link);
                                link.click();
                                document.body.removeChild(link);
                              }}
                              className="p-1.5 bg-slate-100 dark:bg-slate-900 hover:bg-slate-200 dark:hover:bg-slate-800 text-slate-500 dark:text-slate-400 rounded border border-slate-200 dark:border-slate-800"
                              title="Download Markdown File"
                            >
                              <Download className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        )}
                      </div>

                      <div className="flex-1 overflow-y-auto max-h-[320px] pr-1 custom-scrollbar">
                        {renderMarkdownText(generatedPolicy, "Press 'Compile Policy Document' on the left side to compile your user-input rules into a comprehensive ethical standard charter.")}
                      </div>

                    </div>

                  </div>

                  {/* Navigation footer */}
                  <div className="flex items-center justify-between pt-2">
                    <button
                      onClick={() => setActiveTab("coach")}
                      className="px-4 py-2 text-slate-400 hover:text-slate-600 dark:hover:text-white font-medium text-xs rounded-lg transition-all flex items-center gap-1"
                    >
                      <ChevronLeft className="h-4 w-4" />
                      Back to Coach Simulator
                    </button>
                    <button
                      onClick={() => setActiveTab("diligence")}
                      className="px-5 py-2.5 bg-emerald-600 dark:bg-emerald-500 hover:bg-emerald-500 dark:hover:bg-emerald-400 text-white font-medium text-xs rounded-lg transition-all flex items-center gap-1.5 shadow-lg shadow-emerald-500/10"
                    >
                      Proceed to Statement Studio
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </div>
                </motion.div>
              )}

              {/* TAB 4: STATEMENT STUDIO */}
              {activeTab === "diligence" && (
                <motion.div
                  key="diligence"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.25, ease: "easeInOut" }}
                  className="space-y-6"
                  layout
                >
                  <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-900 p-4 rounded-xl flex items-start gap-3">
                    <div className="p-1.5 bg-emerald-500/10 border border-emerald-500/20 rounded-lg text-emerald-600 dark:text-emerald-400 shrink-0">
                      <Fingerprint className="h-5 w-5" />
                    </div>
                    <div className="text-xs">
                      <h4 className="font-semibold text-slate-950 dark:text-white">Active Diligence Statement Sandbox</h4>
                      <p className="text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">
                        Input details about your AI collaboration here. These inputs serve as the raw corpus for the real-time statement drafting compiler. Click **&ldquo;Load Course Sample&rdquo;** in the header if you want to inspect a perfect template.
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
                    
                    {/* Sandbox Input Fields */}
                    <div className="lg:col-span-5 space-y-3 max-h-[460px] overflow-y-auto pr-1 custom-scrollbar">
                      
                      <div className="bg-white dark:bg-slate-900/60 border border-slate-200 dark:border-slate-900 p-3.5 rounded-xl space-y-3 text-xs">
                        <span className="text-[10px] font-mono uppercase text-emerald-600 dark:text-emerald-400">Workspace Metadata</span>
                        
                        <div className="space-y-1">
                          <label className="text-[10px] uppercase font-semibold text-slate-500 dark:text-slate-400 block">Project Title</label>
                          <input
                            type="text"
                            value={reflections.projectName}
                            onChange={(e) => setReflections({ ...reflections, projectName: e.target.value })}
                            placeholder="e.g., Diligence Workshop Module"
                            className="w-full bg-slate-100 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded px-2.5 py-1 text-xs text-slate-900 dark:text-white"
                          />
                        </div>

                        <div className="space-y-1">
                          <label className="text-[10px] uppercase font-semibold text-slate-500 dark:text-slate-400 block">Target Audience</label>
                          <input
                            type="text"
                            value={reflections.targetAudience}
                            onChange={(e) => setReflections({ ...reflections, targetAudience: e.target.value })}
                            placeholder="e.g., Course Instructor, Peer Reviewer"
                            className="w-full bg-slate-100 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded px-2.5 py-1 text-xs text-slate-900 dark:text-white"
                          />
                        </div>

                        <div className="space-y-1">
                          <label className="text-[10px] uppercase font-semibold text-slate-500 dark:text-slate-400 block">AI Systems Used</label>
                          <input
                            type="text"
                            value={reflections.aiSystems}
                            onChange={(e) => setReflections({ ...reflections, aiSystems: e.target.value })}
                            placeholder="e.g., Claude 3.5 & Gemini 2.5"
                            className="w-full bg-slate-100 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded px-2.5 py-1 text-xs text-slate-900 dark:text-white"
                          />
                        </div>

                        <div className="space-y-1">
                          <label className="text-[10px] uppercase font-semibold text-slate-500 dark:text-slate-400 block">Specific Contributions</label>
                          <textarea
                            rows={2}
                            value={reflections.aiContributions}
                            onChange={(e) => setReflections({ ...reflections, aiContributions: e.target.value })}
                            placeholder="Detail what exactly was drafted by AI..."
                            className="w-full bg-slate-100 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded px-2.5 py-1 text-xs text-slate-900 dark:text-white"
                          />
                        </div>

                        <div className="space-y-1">
                          <label className="text-[10px] uppercase font-semibold text-slate-500 dark:text-slate-400 block">Verification Steps Conducted</label>
                          <textarea
                            rows={2}
                            value={reflections.verificationSteps}
                            onChange={(e) => setReflections({ ...reflections, verificationSteps: e.target.value })}
                            placeholder="e.g., Checked lines 1-1500, audited linter warnings..."
                            className="w-full bg-slate-100 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded px-2.5 py-1 text-xs text-slate-900 dark:text-white"
                          />
                        </div>

                        <div className="space-y-1">
                          <label className="text-[10px] uppercase font-semibold text-slate-500 dark:text-slate-400 block">Core Responsibility Assertion</label>
                          <textarea
                            rows={2}
                            value={reflections.responsibilityAssertion}
                            onChange={(e) => setReflections({ ...reflections, responsibilityAssertion: e.target.value })}
                            placeholder="A statement of final liability..."
                            className="w-full bg-slate-100 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded px-2.5 py-1 text-xs text-slate-900 dark:text-white"
                          />
                        </div>

                        <div className="pt-2 flex gap-2">
                          <select
                            value={stylePreset}
                            onChange={(e) => setStylePreset(e.target.value)}
                            className="flex-1 bg-slate-100 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded px-2 text-xs text-slate-900 dark:text-white"
                          >
                            <option value="standard">Standard Academic</option>
                            <option value="minimalist">Minimalist Dev Badge</option>
                            <option value="corporate">Corporate Compliance</option>
                          </select>
                          <button
                            onClick={() => generateStatementDraft()}
                            disabled={isGeneratingStatement}
                            className="px-3 py-1.5 bg-emerald-600 text-white hover:bg-emerald-500 font-semibold rounded transition-all text-[11px]"
                          >
                            Compile Draft
                          </button>
                        </div>

                      </div>

                    </div>

                    {/* Right Sandbox Draft Workspace */}
                    <div className="lg:col-span-7 bg-white dark:bg-slate-900/10 border border-slate-200 dark:border-slate-900 rounded-2xl p-4 flex flex-col justify-between min-h-[420px]">
                      
                      <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-900 mb-4">
                        <span className="text-xs font-mono font-semibold text-slate-700 dark:text-slate-300">
                          Active Statement Preview
                        </span>
                        
                        {statement && (
                          <div className="flex items-center gap-1.5">
                            <button
                              onClick={() => copyToClipboard(statement, true)}
                              className="p-1.5 bg-slate-100 dark:bg-slate-900 hover:bg-slate-200 dark:hover:bg-slate-800 text-slate-500 dark:text-slate-400 rounded border border-slate-200 dark:border-slate-800"
                              title="Copy Statement to Clipboard"
                            >
                              {copiedStatement ? <Check className="h-3.5 w-3.5 text-emerald-500" /> : <Copy className="h-3.5 w-3.5" />}
                            </button>
                          </div>
                        )}
                      </div>

                      <div className="flex-1 overflow-y-auto max-h-[220px] mb-4 pr-1 custom-scrollbar">
                        {renderMarkdownText(statement, "Your custom Diligence Statement will appear here once drafted or generated using the Sandbox inputs.")}
                      </div>

                      {/* Micro-Refinement chat inside tab */}
                      <form onSubmit={handleRefineStatement} className="border-t border-slate-100 dark:border-slate-900 pt-3">
                        <div className="flex items-center gap-2">
                          <input
                            type="text"
                            placeholder="Refine this statement (e.g., 'Make it sound more academic' or 'Shorten it')..."
                            value={statementChatMessage}
                            onChange={(e) => setStatementChatMessage(e.target.value)}
                            className="flex-1 bg-slate-100 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 focus:border-emerald-500/50 rounded-lg px-3 py-1.5 text-xs text-slate-900 dark:text-white focus:outline-none"
                          />
                          <button
                            type="submit"
                            disabled={!statementChatMessage.trim() || isGeneratingStatement}
                            className="p-2 bg-emerald-600 dark:bg-emerald-500 hover:bg-emerald-500 dark:hover:bg-emerald-400 rounded-lg text-white disabled:bg-slate-200 dark:disabled:bg-slate-900 disabled:text-slate-400"
                          >
                            <Send className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </form>

                    </div>

                  </div>

                  {/* Navigation footer */}
                  <div className="flex items-center justify-between pt-2">
                    <button
                      onClick={() => setActiveTab("policy")}
                      className="px-4 py-2 text-slate-400 hover:text-slate-600 dark:hover:text-white font-medium text-xs rounded-lg transition-all flex items-center gap-1"
                    >
                      <ChevronLeft className="h-4 w-4" />
                      Back to Policy Builder
                    </button>
                    <button
                      onClick={() => setActiveTab("plan")}
                      className="px-5 py-2.5 bg-indigo-600 dark:bg-indigo-500 hover:bg-indigo-500 dark:hover:bg-indigo-400 text-white font-medium text-xs rounded-lg transition-all flex items-center gap-1.5 shadow-lg shadow-indigo-500/10"
                    >
                      Proceed to Personal Fluency Plan
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </div>
                </motion.div>
              )}

              {/* TAB 5: PERSONAL AI FLUENCY PLAN */}
              {activeTab === "plan" && (
                <motion.div
                  key="plan"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.25, ease: "easeInOut" }}
                  className="space-y-6"
                  layout
                >
                  <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-900 p-5 rounded-2xl">
                    <div className="flex items-center gap-2 text-xs font-mono text-indigo-600 dark:text-indigo-400 mb-2">
                      <Sliders className="h-4 w-4" />
                      BUILD A PERSONAL AI FLUENCY PLAN
                    </div>
                    <h2 className="text-xl font-bold text-slate-950 dark:text-white">Structured Fluency Plan</h2>
                    <p className="text-slate-500 dark:text-slate-400 mt-1 text-xs leading-relaxed">
                      Rate your proficiency in each of the 4D competencies, identify focus development priorities, 
                      and outline specific actionable habits to elevate your human-AI co-creative performance.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
                    
                    {/* Level Rating Sliders */}
                    <div className="md:col-span-6 bg-white dark:bg-slate-900 p-5 border border-slate-200 dark:border-slate-900 rounded-xl space-y-4">
                      <h4 className="text-xs font-bold text-slate-800 dark:text-slate-300 uppercase tracking-wide">1. Current Competency Assessment</h4>
                      
                      {/* Competencies levels */}
                      {["delegation", "description", "discernment", "diligence"].map((compKey) => {
                        const lvl = fluencyPlan[`${compKey}Level` as keyof FluencyPlan] as string;
                        return (
                          <div key={compKey} className="space-y-1">
                            <div className="flex justify-between items-center text-xs">
                              <span className="font-bold uppercase text-slate-700 dark:text-slate-300 font-mono">{compKey}</span>
                              <span className="text-indigo-600 dark:text-indigo-400 font-mono font-semibold capitalize">{lvl}</span>
                            </div>
                            <select
                              value={lvl}
                              onChange={(e) => setFluencyPlan({
                                ...fluencyPlan,
                                [`${compKey}Level`]: e.target.value as "novice" | "developing" | "confident"
                              })}
                              className="w-full bg-slate-100 dark:bg-slate-950 text-slate-900 dark:text-slate-100 border border-slate-200 dark:border-slate-800 rounded px-2.5 py-1 text-xs focus:outline-none"
                            >
                              <option value="novice">Novice</option>
                              <option value="developing">Developing</option>
                              <option value="confident">Confident</option>
                            </select>
                          </div>
                        );
                      })}
                    </div>

                    {/* Focus Gaps & Growth Areas */}
                    <div className="md:col-span-6 bg-white dark:bg-slate-900 p-5 border border-slate-200 dark:border-slate-900 rounded-xl space-y-4">
                      <h4 className="text-xs font-bold text-slate-800 dark:text-slate-300 uppercase tracking-wide">2. Development Priorities & Gaps</h4>
                      
                      <div className="space-y-3 text-xs">
                        {["delegation", "description", "discernment", "diligence"].map((compKey) => (
                          <div key={compKey} className="space-y-1">
                            <span className="font-semibold text-slate-600 dark:text-slate-400 capitalize">{compKey} Growth Gap:</span>
                            <input
                              type="text"
                              value={fluencyPlan.gaps[compKey] || ""}
                              onChange={(e) => {
                                const nextGaps = { ...fluencyPlan.gaps, [compKey]: e.target.value };
                                setFluencyPlan({ ...fluencyPlan, gaps: nextGaps });
                              }}
                              className="w-full bg-slate-100 dark:bg-slate-950 text-slate-900 dark:text-slate-100 border border-slate-200 dark:border-slate-800 rounded px-2.5 py-1 text-xs focus:outline-none"
                              placeholder={`Specify target areas for ${compKey}...`}
                            />
                          </div>
                        ))}
                      </div>
                    </div>

                  </div>

                  {/* Actions Timeline */}
                  <div className="bg-white dark:bg-slate-900 p-5 border border-slate-200 dark:border-slate-900 rounded-xl space-y-3">
                    <h4 className="text-xs font-bold text-slate-800 dark:text-slate-300 uppercase tracking-wide">3. Action Steps and Practicing Timeline</h4>
                    
                    <div className="space-y-2">
                      {fluencyPlan.actionSteps.map((step, index) => (
                        <div key={index} className="flex gap-2 items-center text-xs bg-slate-100 dark:bg-slate-950 p-2 rounded border border-slate-200 dark:border-slate-800">
                          <CheckCircle className="h-4 w-4 text-emerald-500 shrink-0" />
                          <span className="flex-1 text-slate-700 dark:text-slate-300">{step}</span>
                          <button
                            onClick={() => {
                              const updated = fluencyPlan.actionSteps.filter((_, i) => i !== index);
                              setFluencyPlan({ ...fluencyPlan, actionSteps: updated });
                            }}
                            className="text-rose-500 hover:text-rose-400 p-1"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      ))}
                    </div>

                    <div className="flex gap-2">
                      <input
                        type="text"
                        placeholder="Add a new custom planning action step (e.g. Practicing riddle evaluation)..."
                        value={newActionStep}
                        onChange={(e) => setNewActionStep(e.target.value)}
                        className="flex-1 bg-slate-100 dark:bg-slate-950 text-slate-900 dark:text-white border border-slate-200 dark:border-slate-800 rounded px-2.5 py-1.5 text-xs focus:outline-none"
                      />
                      <button
                        onClick={() => {
                          if (!newActionStep.trim()) return;
                          setFluencyPlan({
                            ...fluencyPlan,
                            actionSteps: [...fluencyPlan.actionSteps, newActionStep.trim()]
                          });
                          setNewActionStep("");
                        }}
                        className="px-3 bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold rounded flex items-center gap-1"
                      >
                        <Plus className="h-3.5 w-3.5" />
                        Add Action
                      </button>
                    </div>
                  </div>

                  {/* Navigation footer */}
                  <div className="flex items-center justify-between pt-2">
                    <button
                      onClick={() => setActiveTab("diligence")}
                      className="px-4 py-2 text-slate-400 hover:text-slate-600 dark:hover:text-white font-medium text-xs rounded-lg transition-all flex items-center gap-1"
                    >
                      <ChevronLeft className="h-4 w-4" />
                      Back to Statement Studio
                    </button>
                    <button
                      onClick={() => setActiveTab("library")}
                      className="px-5 py-2.5 bg-indigo-600 dark:bg-indigo-500 hover:bg-indigo-500 dark:hover:bg-indigo-400 text-white font-medium text-xs rounded-lg transition-all flex items-center gap-1.5 shadow-lg shadow-indigo-500/10"
                    >
                      Proceed to Prompt Library
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </div>
                </motion.div>
              )}

              {/* TAB 6: PERSONAL PROMPT & PATTERN LIBRARY */}
              {activeTab === "library" && (
                <motion.div
                  key="library"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.25, ease: "easeInOut" }}
                  className="space-y-6"
                  layout
                >
                  <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-900 p-5 rounded-2xl">
                    <div className="flex items-center gap-2 text-xs font-mono text-indigo-600 dark:text-indigo-400 mb-2">
                      <FileCode2 className="h-4 w-4" />
                      PERSONAL PROMPT & PATTERN LIBRARY
                    </div>
                    <h2 className="text-xl font-bold text-slate-950 dark:text-white">Interactive Pattern Sandbox</h2>
                    <p className="text-slate-500 dark:text-slate-400 mt-1 text-xs leading-relaxed">
                      Collect highly reliable, structured templates for tasks you perform regularly. Check prompts against standard discernment principles to filter out generic logic.
                    </p>
                  </div>

                  {/* Search and Filters */}
                  <div className="flex items-center gap-3">
                    <div className="relative flex-1">
                      <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-slate-400" />
                      <input
                        type="text"
                        placeholder="Search templates or categories..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full bg-white dark:bg-slate-900 text-slate-950 dark:text-white border border-slate-200 dark:border-slate-800 rounded-lg pl-8.5 pr-4 py-2 text-xs focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
                    
                    {/* List of presets */}
                    <div className="md:col-span-5 space-y-2.5">
                      {customPrompts
                        .filter(p => p.title.toLowerCase().includes(searchQuery.toLowerCase()) || p.category.toLowerCase().includes(searchQuery.toLowerCase()))
                        .map(preset => (
                          <button
                            key={preset.id}
                            onClick={() => {
                              setSelectedPresetId(preset.id);
                              setEditedTemplate(preset.template);
                            }}
                            className={`w-full p-3.5 text-left rounded-xl transition-all border ${
                              selectedPresetId === preset.id 
                                ? "bg-indigo-50 dark:bg-indigo-500/10 text-indigo-700 dark:text-indigo-300 border-indigo-200 dark:border-indigo-500/30" 
                                : "bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-900 hover:border-slate-300 dark:hover:border-slate-800 text-slate-700 dark:text-slate-400"
                            }`}
                          >
                            <span className="text-[9px] font-mono uppercase bg-slate-200 dark:bg-slate-950 px-1.5 py-0.5 rounded mr-2 inline-block text-slate-500">{preset.category}</span>
                            <span className="text-xs font-bold block mt-1.5">{preset.title}</span>
                            <p className="text-[10px] text-slate-400 mt-1 leading-normal">{preset.description}</p>
                          </button>
                        ))}
                    </div>

                    {/* Active template editor panel */}
                    <div className="md:col-span-7 bg-white dark:bg-slate-900 p-5 border border-slate-200 dark:border-slate-900 rounded-2xl flex flex-col justify-between min-h-[380px]">
                      {(() => {
                        const activePreset = customPrompts.find(p => p.id === selectedPresetId);
                        if (!activePreset) return <div className="text-xs text-slate-500">Select a template to configure.</div>;
                        
                        return (
                          <div className="space-y-4 flex-1 flex flex-col justify-between">
                            <div className="space-y-3">
                              <div className="flex justify-between items-center">
                                <h3 className="text-sm font-bold text-slate-900 dark:text-white">{activePreset.title}</h3>
                                <button
                                  onClick={() => copyPromptPreset(activePreset.id, editedTemplate || activePreset.template)}
                                  className="px-2.5 py-1 bg-slate-100 dark:bg-slate-950 text-slate-500 hover:text-slate-700 dark:hover:text-slate-300 border border-slate-200 dark:border-slate-800 rounded flex items-center gap-1 text-[10px] font-semibold"
                                >
                                  {copiedPromptId === activePreset.id ? <Check className="h-3 w-3 text-emerald-500" /> : <Copy className="h-3 w-3" />}
                                  {copiedPromptId === activePreset.id ? "Copied" : "Copy Prompt"}
                                </button>
                              </div>

                              <textarea
                                rows={8}
                                value={editedTemplate || activePreset.template}
                                onChange={(e) => setEditedTemplate(e.target.value)}
                                className="w-full bg-slate-100 dark:bg-slate-950 text-slate-950 dark:text-white font-mono text-xs p-3 border border-slate-200 dark:border-slate-800 rounded-lg focus:outline-none"
                              />
                            </div>

                            {/* Discernment Checklist */}
                            <div className="bg-indigo-50/40 dark:bg-indigo-500/5 p-3.5 border border-indigo-200/50 dark:border-indigo-500/15 rounded-xl space-y-2 text-xs">
                              <span className="text-[10px] font-bold text-indigo-700 dark:text-indigo-400 block uppercase tracking-wider">Required Discernment Checks:</span>
                              <ul className="space-y-1.5 list-none pl-0">
                                {activePreset.discernmentChecklist.map((item, idx) => (
                                  <li key={idx} className="flex gap-2 items-start text-slate-600 dark:text-slate-400 leading-normal">
                                    <Check className="h-3.5 w-3.5 text-indigo-500 shrink-0 mt-0.5" />
                                    <span>{item}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          </div>
                        );
                      })()}
                    </div>

                  </div>

                  {/* Navigation footer */}
                  <div className="flex items-center justify-between pt-2">
                    <button
                      onClick={() => setActiveTab("plan")}
                      className="px-4 py-2 text-slate-400 hover:text-slate-600 dark:hover:text-white font-medium text-xs rounded-lg transition-all flex items-center gap-1"
                    >
                      <ChevronLeft className="h-4 w-4" />
                      Back to Fluency Plan
                    </button>
                    <button
                      onClick={() => setActiveTab("games")}
                      className="px-5 py-2.5 bg-indigo-600 dark:bg-indigo-500 hover:bg-indigo-500 dark:hover:bg-indigo-400 text-white font-medium text-xs rounded-lg transition-all flex items-center gap-1.5 shadow-lg shadow-indigo-500/10"
                    >
                      Proceed to Game Night!
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </div>
                </motion.div>
              )}

              {/* TAB 7: GAME NIGHT! */}
              {activeTab === "games" && (
                <motion.div
                  key="games"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.25, ease: "easeInOut" }}
                  className="space-y-6"
                  layout
                >
                  <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-900 p-5 rounded-2xl flex flex-col md:flex-row justify-between items-start md:items-center gap-3">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2 text-xs font-mono text-indigo-600 dark:text-indigo-400">
                        <Gamepad2 className="h-4 w-4 text-indigo-500" />
                        GAME NIGHT CONSOLE - PRACTICE DESCRIPTION & DISCERNMENT
                      </div>
                      <h2 className="text-xl font-bold text-slate-950 dark:text-white">Active Steering & Word Puzzles</h2>
                      <p className="text-slate-500 dark:text-slate-400 text-xs leading-relaxed">
                        Puzzles are excellent for sharpening clear description rules because they have rigid constraints. Engage in client-side mini games.
                      </p>
                    </div>

                    {/* Game Sub-navigation Tabs */}
                    <div className="flex bg-slate-100 dark:bg-slate-950 p-1 rounded-lg border border-slate-200 dark:border-slate-800">
                      <button
                        onClick={() => setActiveMiniGame("riddles")}
                        className={`px-3 py-1 text-xs font-semibold rounded ${activeMiniGame === "riddles" ? "bg-white dark:bg-slate-900 text-indigo-600 dark:text-indigo-400 shadow-sm" : "text-slate-500 hover:text-slate-700 dark:hover:text-slate-300"}`}
                      >
                        Riddles
                      </button>
                      <button
                        onClick={() => setActiveMiniGame("crosswords")}
                        className={`px-3 py-1 text-xs font-semibold rounded ${activeMiniGame === "crosswords" ? "bg-white dark:bg-slate-900 text-indigo-600 dark:text-indigo-400 shadow-sm" : "text-slate-500 hover:text-slate-700 dark:hover:text-slate-300"}`}
                      >
                        Crossword Steer
                      </button>
                      <button
                        onClick={() => setActiveMiniGame("association")}
                        className={`px-3 py-1 text-xs font-semibold rounded ${activeMiniGame === "association" ? "bg-white dark:bg-slate-900 text-indigo-600 dark:text-indigo-400 shadow-sm" : "text-slate-500 hover:text-slate-700 dark:hover:text-slate-300"}`}
                      >
                        Word Association
                      </button>
                    </div>
                  </div>

                  {/* Dynamic Render of Selected Sub-Game */}
                  <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-900 rounded-2xl p-5 min-h-[350px]">
                    
                    {/* RIDDLES SWAP MINI GAME */}
                    {activeMiniGame === "riddles" && (
                      <div className="space-y-4">
                        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 pb-2 border-b border-slate-200 dark:border-slate-800">
                          <h3 className="text-sm font-bold text-slate-900 dark:text-white">Active Riddle Resolver</h3>
                          <div className="flex gap-1.5">
                            {riddlesList.map((rid, i) => (
                              <button
                                key={rid.id}
                                onClick={() => {
                                  setSelectedRiddleIdx(i);
                                  setUserRiddleAnswer("");
                                  setRiddleResult(null);
                                }}
                                className={`px-2 py-1 text-[10px] font-bold rounded ${selectedRiddleIdx === i ? "bg-indigo-600 text-white" : "bg-slate-100 dark:bg-slate-950 text-slate-600 dark:text-slate-400 border border-slate-200 dark:border-slate-800"}`}
                              >
                                Riddle {i + 1}
                              </button>
                            ))}
                          </div>
                        </div>

                        <div className="bg-slate-50 dark:bg-slate-950 p-4 rounded-xl border border-slate-100 dark:border-slate-900">
                          <span className="text-[9px] font-mono text-indigo-500 uppercase tracking-wider block mb-1">Riddle Clue:</span>
                          <p className="text-xs sm:text-sm text-slate-800 dark:text-slate-200 italic font-medium leading-relaxed">
                            &ldquo;{riddlesList[selectedRiddleIdx].clue}&rdquo;
                          </p>
                        </div>

                        {/* Interactive Submit form */}
                        <div className="space-y-2">
                          <div className="flex gap-2">
                            <input
                              type="text"
                              value={userRiddleAnswer}
                              onChange={(e) => setUserRiddleAnswer(e.target.value)}
                              placeholder="Type your guess here..."
                              className="flex-1 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white border border-slate-200 dark:border-slate-800 rounded px-2.5 py-1.5 text-xs focus:outline-none"
                            />
                            <button
                              onClick={() => {
                                const ans = userRiddleAnswer.toLowerCase();
                                const actual = riddlesList[selectedRiddleIdx].answer.toLowerCase();
                                if (ans.includes("keyboard") || ans.includes("recursive") || ans.includes("recursion") || ans.includes("promise")) {
                                  setRiddleResult({
                                    feedback: "Incredible guess! You spotted the core metaphor perfectly. This requires great product discernment.",
                                    correct: true
                                  });
                                } else {
                                  setRiddleResult({
                                    feedback: `Not quite correct. Hint: ${riddlesList[selectedRiddleIdx].hint}. Try steering your thinking!`,
                                    correct: false
                                  });
                                }
                              }}
                              className="px-4 py-1.5 bg-indigo-600 text-white text-xs font-semibold rounded hover:bg-indigo-500"
                            >
                              Check Answer
                            </button>
                          </div>

                          {riddleResult && (
                            <div className={`p-3 rounded-lg text-xs ${riddleResult.correct ? "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20" : "bg-rose-500/10 text-rose-600 dark:text-rose-400 border border-rose-500/20"}`}>
                              {riddleResult.feedback}
                            </div>
                          )}
                        </div>

                        {/* Submit Riddle to Gemini */}
                        <div className="pt-3 border-t border-slate-100 dark:border-slate-800 space-y-2">
                          <span className="text-[10px] font-mono text-indigo-500 uppercase tracking-wider block">Write a Riddle for Gemini to Solve:</span>
                          <div className="flex gap-2">
                            <input
                              type="text"
                              value={customRiddlePrompt}
                              onChange={(e) => setCustomRiddlePrompt(e.target.value)}
                              placeholder="e.g. I tap light to print your dreams. What am I?..."
                              className="flex-1 bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white border border-slate-200 dark:border-slate-800 rounded px-2.5 py-1.5 text-xs focus:outline-none"
                            />
                            <button
                              onClick={triggerRiddleSolver}
                              disabled={isRiddleAILoading}
                              className="px-4 bg-indigo-600 text-white text-xs font-semibold rounded hover:bg-indigo-500 disabled:opacity-50 shrink-0"
                            >
                              Submit Riddle to AI
                            </button>
                          </div>

                          {riddleAIResponse && (
                            <div className="bg-slate-50 dark:bg-slate-950 p-4 rounded-xl border border-slate-100 dark:border-slate-900 text-xs max-h-[150px] overflow-y-auto custom-scrollbar">
                              <span className="text-[9px] font-mono text-emerald-500 uppercase tracking-wider block mb-1">AI Explanation & Guess:</span>
                              <div className="text-slate-700 dark:text-slate-300 whitespace-pre-wrap leading-relaxed">{riddleAIResponse}</div>
                            </div>
                          )}
                        </div>
                      </div>
                    )}

                    {/* CO-OPERATIVE CROSSWORD STEERING */}
                    {activeMiniGame === "crosswords" && (
                      <div className="space-y-4">
                        <h3 className="text-sm font-bold text-slate-900 dark:text-white pb-2 border-b border-slate-200 dark:border-slate-800">
                          Crossword steering Simulator
                        </h3>
                        <p className="text-xs text-slate-500 leading-normal">
                          Practice steering an AI solver through complex, ambiguous crossword clues (e.g. clue: <strong className="text-indigo-600 dark:text-indigo-400">“swallow”</strong> - is it the bird or the drinking action?).
                        </p>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <div className="space-y-2">
                            <label className="text-[10px] font-mono text-indigo-500 uppercase block">Ambigous Clue Topic</label>
                            <input
                              type="text"
                              value={steerTopic}
                              onChange={(e) => setSteerTopic(e.target.value)}
                              placeholder="e.g. swallow (bird vs drink), key (code vs locks)..."
                              className="w-full bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white border border-slate-200 dark:border-slate-800 rounded px-2.5 py-1.5 text-xs focus:outline-none"
                            />
                          </div>

                          <div className="space-y-2">
                            <label className="text-[10px] font-mono text-indigo-500 uppercase block">User Steering Instructions</label>
                            <input
                              type="text"
                              value={steerGuidingPrompt}
                              onChange={(e) => setSteerGuidingPrompt(e.target.value)}
                              placeholder="e.g. 'No, swallow like the swallow bird, 5 letters'..."
                              className="w-full bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white border border-slate-200 dark:border-slate-800 rounded px-2.5 py-1.5 text-xs focus:outline-none"
                            />
                          </div>
                        </div>

                        <button
                          onClick={runCrosswordSteering}
                          disabled={isSteerLoading || !steerGuidingPrompt.trim()}
                          className="w-full py-2 bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white font-semibold rounded text-xs transition-all flex items-center justify-center gap-1"
                        >
                          {isSteerLoading ? <RefreshCw className="h-3.5 w-3.5 animate-spin" /> : "Run Steering Simulation"}
                        </button>

                        {steerResult && (
                          <div className="bg-slate-50 dark:bg-slate-950 p-4 rounded-xl border border-slate-100 dark:border-slate-900 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                            {renderMarkdownText(steerResult, "")}
                          </div>
                        )}
                      </div>
                    )}

                    {/* WORD ASSOCIATION AND THREE TYPES OF DISCERNMENT */}
                    {activeMiniGame === "association" && (
                      <div className="space-y-4">
                        <h3 className="text-sm font-bold text-slate-900 dark:text-white pb-2 border-b border-slate-200 dark:border-slate-800">
                          Word Association and Discernment Analyzer
                        </h3>
                        <p className="text-xs text-slate-500 leading-normal">
                          Collaborate with the AI model to discover connections and evaluate them across Product, Process, and Performance discernment principles.
                        </p>

                        <div className="space-y-2">
                          <label className="text-[10px] font-mono text-indigo-500 uppercase block">Words Pool</label>
                          <input
                            type="text"
                            value={associationWords}
                            onChange={(e) => setAssociationWords(e.target.value)}
                            className="w-full bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-white border border-slate-200 dark:border-slate-800 rounded px-2.5 py-1.5 text-xs focus:outline-none"
                          />
                        </div>

                        <button
                          onClick={runWordAssociation}
                          disabled={isAssociationLoading}
                          className="w-full py-2 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold rounded text-xs transition-all flex items-center justify-center"
                        >
                          {isAssociationLoading ? "Analyzing Connections..." : "Suggest Connections & Run Discernment Audit"}
                        </button>

                        {associationOutcome && (
                          <div className="bg-slate-50 dark:bg-slate-950 p-4 rounded-xl border border-slate-100 dark:border-slate-900 text-xs leading-relaxed text-slate-700 dark:text-slate-300 max-h-[220px] overflow-y-auto custom-scrollbar">
                            {renderMarkdownText(associationOutcome, "")}
                          </div>
                        )}
                      </div>
                    )}

                  </div>

                  {/* Navigation footer */}
                  <div className="flex items-center justify-between pt-2">
                    <button
                      onClick={() => setActiveTab("library")}
                      className="px-4 py-2 text-slate-400 hover:text-slate-600 dark:hover:text-white font-medium text-xs rounded-lg transition-all flex items-center gap-1"
                    >
                      <ChevronLeft className="h-4 w-4" />
                      Back to Prompt Library
                    </button>
                    <button
                      onClick={() => setActiveTab("academy")}
                      className="px-5 py-2.5 bg-emerald-600 dark:bg-emerald-500 hover:bg-emerald-500 dark:hover:bg-emerald-400 text-white font-medium text-xs rounded-lg transition-all flex items-center gap-1.5 shadow-lg shadow-emerald-500/10"
                    >
                      Return to Academy
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </div>
                </motion.div>
              )}

            </AnimatePresence>
          </div>

        </section>

        {/* Dynamic App Footer with core Integrity Quote text */}
        <footer className="border-t border-slate-200 dark:border-slate-900 bg-white/40 dark:bg-slate-950/40 py-6 px-4">
          <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
            
            <div className="flex items-center gap-3">
              <Quote className="h-4 w-4 text-emerald-500 shrink-0 mt-1" />
              <div>
                <p className="text-xs italic text-slate-600 dark:text-slate-400 leading-relaxed max-w-xl font-mono">
                  &ldquo;{quoteText}&rdquo;
                </p>
                <span className="text-[9px] uppercase tracking-wider text-slate-400 dark:text-slate-500 mt-1 block font-mono">
                  — Personal Integrity commitment & Attestation
                </span>
              </div>
            </div>

            <div className="text-right">
              <span className="text-[10px] font-mono text-slate-400 dark:text-slate-500">
                AI Fluency Framework &copy; 2026. All rights reserved.
              </span>
            </div>

          </div>
        </footer>

        {/* FLOATING ACTION MENU IN BOTTOM-RIGHT CORNER */}
        <div className="fixed bottom-6 right-6 z-50">
          <AnimatePresence>
            {isFloatingMenuOpen && (
              <motion.div
                initial={{ opacity: 0, scale: 0.8, y: 15 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.8, y: 15 }}
                transition={{ duration: 0.15 }}
                className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-850 p-3 rounded-2xl shadow-2xl flex flex-col gap-2 mb-3 min-w-[200px]"
              >
                <span className="text-[9px] font-mono font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider px-2 block border-b border-slate-100 dark:border-slate-900 pb-1">Workspace Manager</span>
                
                <button
                  onClick={() => {
                    handleDownloadAllWork();
                    setIsFloatingMenuOpen(false);
                  }}
                  className="w-full text-left px-3 py-2 hover:bg-slate-100 dark:hover:bg-slate-950/80 rounded-xl text-xs font-semibold text-slate-700 dark:text-slate-200 transition-all flex items-center gap-2"
                >
                  <Download className="h-4 w-4 text-emerald-500" />
                  Download All Work (.md)
                </button>

                <button
                  onClick={() => {
                    if (confirm("Are you absolutely sure you want to reset your local workspace? This will delete all cached answers, policy guidelines, and current draft statements.")) {
                      clearAllWorkspace();
                    }
                    setIsFloatingMenuOpen(false);
                  }}
                  className="w-full text-left px-3 py-2 hover:bg-slate-100 dark:hover:bg-slate-950/80 rounded-xl text-xs font-semibold text-rose-600 dark:text-rose-400 transition-all flex items-center gap-2"
                >
                  <Trash2 className="h-4 w-4 text-rose-500" />
                  Reset Current Session
                </button>
              </motion.div>
            )}
          </AnimatePresence>

          <button
            onClick={() => setIsFloatingMenuOpen(!isFloatingMenuOpen)}
            className="p-3.5 bg-emerald-600 dark:bg-emerald-500 text-white rounded-full shadow-lg hover:scale-105 active:scale-95 transition-all flex items-center justify-center"
            title="Expand Workspace utilities menu"
          >
            {isFloatingMenuOpen ? <X className="h-5 w-5" /> : <Plus className="h-5 w-5" />}
          </button>
        </div>

      </main>
    </div>
  );
}
