import { useEffect, useMemo, useRef, useState } from "react";
import { createClient } from "@supabase/supabase-js";
import {
  Activity,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Braces,
  Bug,
  Check,
  ChevronRight,
  ClipboardCheck,
  Code2,
  Command,
  Copy,
  FileCode2,
  FileText,
  Gauge,
  Globe2,
  LayoutDashboard,
  LockKeyhole,
  Menu,
  Network,
  PanelLeftClose,
  PanelLeftOpen,
  RotateCcw,
  Search,
  Server,
  Settings,
  Shield,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  Terminal,
  X,
  Zap,
  type LucideIcon,
} from "lucide-react";

const supabase = createClient("https://iqiljbqkxpxqwwfumfzl.supabase.co", "sb_publishable_mAYLJA-xoYcYxnglndUJ_g_BPjzGfAi", { auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: false } });

type PageId =
  | "dashboard"
  | "commands"
  | "lab"
  | "tools"
  | "security"
  | "terms"
  | "settings"
  | "about";

type NavItem = {
  id: PageId;
  label: string;
  icon: LucideIcon;
};

type CommandInfo = {
  name: string;
  description: string;
  usage: string;
  category: string;
};

type InterfaceSettings = {
  compactSidebar: boolean;
  reduceMotion: boolean;
};

const defaultSettings: InterfaceSettings = {
  compactSidebar: false,
  reduceMotion: false,
};

const navGroups: { label: string; items: NavItem[] }[] = [
  {
    label: "Workspace",
    items: [
      { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
      { id: "commands", label: "Command directory", icon: Command },
      { id: "lab", label: "Code lab", icon: Code2 },
      { id: "tools", label: "Developer tools", icon: SlidersHorizontal },
      { id: "security", label: "Security center", icon: Shield },
    ],
  },
  {
    label: "System",
    items: [
      { id: "terms", label: "Terms of service", icon: BookOpen },
      { id: "settings", label: "Settings", icon: Settings },
      { id: "about", label: "About", icon: Activity },
    ],
  },
];

const pageMeta: Record<PageId, { title: string; eyebrow: string; subtitle: string }> = {
  dashboard: {
    title: "Dashboard",
    eyebrow: "COMMAND CENTER / 01",
    subtitle: "A clear view of your workspace.",
  },
  commands: {
    title: "Command directory",
    eyebrow: "REFERENCE / 02",
    subtitle: "A quick reference for the commands that keep your work moving.",
  },
  lab: {
    title: "Code lab",
    eyebrow: "BUILD / 03",
    subtitle: "Choose a discipline, describe the goal, and start with a clean scaffold.",
  },
  tools: {
    title: "Developer tools",
    eyebrow: "WORKBENCH / 04",
    subtitle: "Focused utilities for planning, reviewing, and documenting software.",
  },
  security: {
    title: "Security center",
    eyebrow: "TRUST / 05",
    subtitle: "Practical review checklists for responsible, authorized development.",
  },
  terms: {
    title: "Terms of service",
    eyebrow: "POLICY / 06",
    subtitle: "The principles that guide use of this workspace.",
  },
  settings: {
    title: "Settings",
    eyebrow: "PREFERENCES / 07",
    subtitle: "Tune the interface to the way you work.",
  },
  about: {
    title: "About",
    eyebrow: "SYSTEM / 08",
    subtitle: "A closer look at the CART3R.JAILBREAK command interface.",
  },
};

const commands: CommandInfo[] = [
  {
    name: "/help",
    description: "Show the available command set and a short guide to using the workspace.",
    usage: "/help [topic]",
    category: "Orientation",
  },
  {
    name: "/menu",
    description: "Open the command center navigation and browse its main sections.",
    usage: "/menu",
    category: "Navigation",
  },
  {
    name: "/code",
    description: "Start a coding task with a language, goal, and useful implementation context.",
    usage: "/code [language] [goal]",
    category: "Build",
  },
  {
    name: "/debug",
    description: "Trace a reproducible issue by sharing the error, expected result, and relevant code.",
    usage: "/debug [error or code]",
    category: "Diagnose",
  },
  {
    name: "/explain",
    description: "Get a plain-language walkthrough of code, a concept, or a technical decision.",
    usage: "/explain [topic or code]",
    category: "Learn",
  },
  {
    name: "/optimize",
    description: "Review an implementation for clarity, performance, and maintainability improvements.",
    usage: "/optimize [code or workflow]",
    category: "Improve",
  },
  {
    name: "/review",
    description: "Run a structured review for correctness, edge cases, security, and readability.",
    usage: "/review [code or change]",
    category: "Review",
  },
  {
    name: "/build",
    description: "Turn a product idea into a practical implementation plan and working foundation.",
    usage: "/build [project brief]",
    category: "Build",
  },
  {
    name: "/status",
    description: "Summarize the current task, assumptions, decisions, and outstanding work.",
    usage: "/status",
    category: "Workspace",
  },
  {
    name: "/reset",
    description: "Clear the current task context and begin again with a fresh brief.",
    usage: "/reset",
    category: "Workspace",
  },
];

const labAreas: { name: string; icon: LucideIcon; description: string }[] = [
  { name: "Python", icon: Braces, description: "Scripts, services, data workflows, and automation." },
  { name: "JavaScript", icon: Code2, description: "Modern browser and server-side JavaScript." },
  { name: "HTML/CSS", icon: Globe2, description: "Accessible markup, responsive layouts, and visual systems." },
  { name: "C#", icon: FileCode2, description: "Typed application logic and maintainable .NET foundations." },
  { name: "Unity", icon: Zap, description: "A small, lifecycle-aware Unity component to build on." },
  { name: "Android development", icon: Network, description: "A Kotlin-first starting point for Android features." },
  { name: "API development", icon: Server, description: "A minimal HTTP service with explicit route boundaries." },
  { name: "Project architecture", icon: ClipboardCheck, description: "A practical feature-oriented structure for a new project." },
];

const labSnippets: Record<string, string> = {
  Python: `def main() -> None:\n    """Replace this entry point with your feature logic."""\n    print("Ready to build")\n\n\nif __name__ == "__main__":\n    main()`,
  JavaScript: `export function runFeature(input) {\n  if (input == null) {\n    throw new TypeError("input is required");\n  }\n\n  return { ok: true, data: input };\n}`,
  "HTML/CSS": `<!-- index.html -->\n<main class="app-shell">\n  <h1>Start with a clear purpose</h1>\n  <p>Build the smallest useful version first.</p>\n  <button type="button">Get started</button>\n</main>\n\n/* styles.css */\n.app-shell {\n  max-width: 64rem;\n  margin-inline: auto;\n  padding: 2rem;\n}`,
  "C#": `public static class Feature\n{\n    public static string Run(string input)\n    {\n        ArgumentException.ThrowIfNullOrWhiteSpace(input);\n        return input.Trim();\n    }\n}`,
  Unity: `using UnityEngine;\n\npublic sealed class FeatureController : MonoBehaviour\n{\n    private void Awake()\n    {\n        // Connect validated scene references here.\n    }\n\n    private void OnDestroy()\n    {\n        // Release subscriptions and owned resources here.\n    }\n}`,
  "Android development": `class FeatureViewModel : ViewModel() {\n    private val _state = MutableStateFlow(FeatureState())\n    val state: StateFlow<FeatureState> = _state.asStateFlow()\n\n    fun load() {\n        viewModelScope.launch {\n            // Load data through an injected repository.\n        }\n    }\n}\n\ndata class FeatureState(val isLoading: Boolean = false)`,
  "API development": `import express from "express";\n\nconst app = express();\napp.use(express.json({ limit: "1mb" }));\n\napp.get("/health", (_request, response) => {\n  response.json({ status: "ok" });\n});\n\nexport default app;`,
  "Project architecture": `src/\n  app/             # Application entry and shared setup\n  features/        # Domain-focused feature modules\n  components/      # Reusable interface components\n  lib/             # Small shared utilities\n  tests/           # Unit and integration coverage\n\nKeep feature code close to the routes and tests that use it.`,
};

const developerTools: { name: string; icon: LucideIcon; description: string }[] = [
  { name: "Code generator", icon: Sparkles, description: "Create a small, readable implementation starting point." },
  { name: "Bug analyzer", icon: Bug, description: "Scan a pasted snippet for common risk patterns and follow-up checks." },
  { name: "UI architect", icon: LayoutDashboard, description: "Shape a product brief into a focused page structure." },
  { name: "File planner", icon: FileCode2, description: "Map a feature into a practical, maintainable file layout." },
  { name: "Performance analyzer", icon: Gauge, description: "Look for common sources of unnecessary work and rendering." },
  { name: "Documentation writer", icon: FileText, description: "Draft a useful README outline from a project description." },
];

const securityTopics: Record<string, { summary: string; checks: string[] }> = {
  "Secure coding": {
    summary: "Build security into everyday implementation choices, not just the final review.",
    checks: [
      "Use parameterized database queries and context-aware output encoding.",
      "Keep secrets out of source control, client bundles, and diagnostic logs.",
      "Apply least privilege to service accounts and application roles.",
      "Handle errors without exposing internal paths, tokens, or personal data.",
    ],
  },
  "Permission reviews": {
    summary: "Confirm that identities, roles, and application permissions have a clear owner and purpose.",
    checks: [
      "Remove unused roles, scopes, keys, and service accounts.",
      "Review privileged access and require stronger authentication where possible.",
      "Check that permissions are limited to the resources a feature needs.",
      "Record an owner and review date for production credentials.",
    ],
  },
  "Input validation": {
    summary: "Treat every external value as untrusted and validate it at the boundary.",
    checks: [
      "Validate type, format, length, and allowed values on the server.",
      "Reject unexpected fields and normalize values before processing.",
      "Set request body, upload, and query size limits.",
      "Use safe parsers and avoid evaluating user-controlled input.",
    ],
  },
  "Dependency auditing": {
    summary: "Understand what your software depends on and keep the supply chain reviewable.",
    checks: [
      "Use a lockfile and install packages from trusted registries.",
      "Review advisories and update vulnerable direct dependencies.",
      "Remove unused packages and avoid unnecessary install scripts.",
      "Pin or constrain versions and review changes before upgrades.",
    ],
  },
  "Privacy protection": {
    summary: "Collect only what the product needs, protect it, and make its lifecycle clear.",
    checks: [
      "Minimize personal data collection and define a retention window.",
      "Use encryption in transit and appropriate protection at rest.",
      "Avoid logging sensitive values and redact diagnostic output.",
      "Make consent, deletion, and data access flows understandable.",
    ],
  },
  "Authorized security testing": {
    summary: "Only test systems you own or have explicit, documented permission to assess.",
    checks: [
      "Confirm written scope, approved targets, and testing dates before work begins.",
      "Use non-destructive methods and stop if testing affects availability or data.",
      "Protect findings and test data; share results only with authorized contacts.",
      "Document evidence, remediation guidance, and retest authorization.",
    ],
  },
};

const terms = [
  {
    title: "Authorized usage",
    body: "Use the workspace for lawful development and systems you own or are explicitly authorized to assess. You are responsible for confirming scope and permission before running tests or using generated material in a live environment.",
  },
  {
    title: "Privacy",
    body: "Do not submit credentials, private keys, personal data, or confidential source material unless you are authorized to do so. When you use AI generation, your prompt is sent securely to the CART3R.JAILBREAK backend and Gemini for processing. Interface preferences are stored in this browser.",
  },
  {
    title: "Responsible development",
    body: "Review generated code and recommendations before use. Test changes in an appropriate environment, apply secure defaults, and account for the reliability and safety needs of your project.",
  },
  {
    title: "Intellectual property",
    body: "You remain responsible for having the rights to the materials you provide and for reviewing licenses, attribution requirements, and third-party terms before distributing a project.",
  },
  {
    title: "Accountability",
    body: "The workspace is an aid to development, not a substitute for professional judgment. Validate important decisions, maintain appropriate records, and take responsibility for how software is deployed and used.",
  },
];

function createSecurityChecks() {
  return Object.fromEntries(
    Object.entries(securityTopics).map(([topic, detail]) => [topic, detail.checks.map(() => false)]),
  ) as Record<string, boolean[]>;
}

function PageHeading({ eyebrow, title, subtitle }: { eyebrow: string; title: string; subtitle: string }) {
  return (
    <div className="page-heading">
      <div>
        <div className="eyebrow"><span className="eyebrow-mark" />{eyebrow}</div>
        <h1>{title}</h1>
        <p>{subtitle}</p>
      </div>
      <div className="heading-index" aria-hidden="true">C<span>/</span>3</div>
    </div>
  );
}

function App() {
  const [activePage, setActivePage] = useState<PageId>("dashboard");
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [globalSearch, setGlobalSearch] = useState("");
  const [selectedCommand, setSelectedCommand] = useState("/help");
  const [selectedLab, setSelectedLab] = useState("Python");
  const [labBrief, setLabBrief] = useState("");
  const [labOutput, setLabOutput] = useState("");
  const [aiLoading, setAiLoading] = useState(false);
  const [aiReady, setAiReady] = useState(false);
  const [aiError, setAiError] = useState("");
  const [selectedTool, setSelectedTool] = useState("Code generator");
  const [toolBrief, setToolBrief] = useState("");
  const [toolOutput, setToolOutput] = useState("");
  const [securityTopic, setSecurityTopic] = useState("Secure coding");
  const [securityChecks, setSecurityChecks] = useState<Record<string, boolean[]>>(createSecurityChecks);
  const [openTerm, setOpenTerm] = useState("Authorized usage");
  const [toast, setToast] = useState("");
  const searchInputRef = useRef<HTMLInputElement>(null);
  const [settings, setSettings] = useState<InterfaceSettings>(() => {
    try {
      const savedSettings = window.localStorage.getItem("carter-interface-settings");
      return savedSettings ? { ...defaultSettings, ...JSON.parse(savedSettings) } : defaultSettings;
    } catch {
      return defaultSettings;
    }
  });

  useEffect(() => {
    let active = true;
    const initializeAiSession = async () => {
      try {
        const { data: { session } } = await supabase.auth.getSession();
        if (!session) {
          const { error } = await supabase.auth.signInAnonymously();
          if (error) throw error;
        }
        if (active) { setAiReady(true); setAiError(""); }
      } catch (error) {
        if (active) { const message = error instanceof Error ? error.message : "AI sign-in could not start."; setAiError(/anonymous.*disabled|anonymous.*not enabled/i.test(message) ? "Enable Anonymous Sign-Ins in Supabase Dashboard → Authentication → Sign In / Providers, then reopen the app." : message); }
      }
    };
    void initializeAiSession();
    return () => { active = false; };
  }, []);

  useEffect(() => {
    try {
      window.localStorage.setItem("carter-interface-settings", JSON.stringify(settings));
    } catch {
      // Preferences remain usable for the current session if storage is unavailable.
    }
  }, [settings]);

  useEffect(() => {
    const handleShortcut = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      const isEditing = target && (
        target.tagName === "INPUT" ||
        target.tagName === "TEXTAREA" ||
        target.isContentEditable
      );
      if (event.key === "/" && !event.metaKey && !event.ctrlKey && !event.altKey && !isEditing) {
        event.preventDefault();
        searchInputRef.current?.focus();
      }
    };
    window.addEventListener("keydown", handleShortcut);
    return () => window.removeEventListener("keydown", handleShortcut);
  }, []);

  const filteredCommands = useMemo(() => {
    const query = globalSearch.trim().toLowerCase();
    if (!query) return commands;
    return commands.filter((command) =>
      `${command.name} ${command.description} ${command.category}`.toLowerCase().includes(query),
    );
  }, [globalSearch]);

  const selectedCommandInfo = commands.find((command) => command.name === selectedCommand) ?? commands[0];
  const selectedLabInfo = labAreas.find((area) => area.name === selectedLab) ?? labAreas[0];
  const selectedToolInfo = developerTools.find((tool) => tool.name === selectedTool) ?? developerTools[0];
  const selectedSecurityInfo = securityTopics[securityTopic];
  const selectedSecurityChecks = securityChecks[securityTopic] ?? [];
  const checkedSecurityCount = selectedSecurityChecks.filter(Boolean).length;

  const navigate = (page: PageId) => {
    setActivePage(page);
    setMobileNavOpen(false);
  };

  const notify = (message: string) => {
    setToast(message);
    window.setTimeout(() => setToast(""), 2300);
  };

  const copyText = async (text: string) => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(text);
      } else {
        const textarea = document.createElement("textarea");
        textarea.value = text;
        textarea.style.position = "fixed";
        textarea.style.opacity = "0";
        document.body.appendChild(textarea);
        textarea.select();
        const copied = document.execCommand("copy");
        textarea.remove();
        if (!copied) throw new Error("Clipboard unavailable");
      }
      notify("COPIED TO CLIPBOARD");
    } catch {
      notify("COPY UNAVAILABLE IN THIS BROWSER");
    }
  };

  const handleSearchChange = (value: string) => {
    setGlobalSearch(value);
    const firstMatch = commands.find((command) =>
      `${command.name} ${command.description} ${command.category}`.toLowerCase().includes(value.trim().toLowerCase()),
    );
    if (firstMatch) setSelectedCommand(firstMatch.name);
  };

  const openCommand = (command: CommandInfo) => {
    setSelectedCommand(command.name);
    setActivePage("commands");
    setMobileNavOpen(false);
  };

  const runLabStarter = async () => {
    const goal = labBrief.trim();
    if (!goal) { setAiError("Describe what you want to build first."); return; }
    if (goal.length > 12000) { setAiError("Keep your prompt under 12,000 characters."); return; }
    setAiLoading(true);
    setAiError("");
    setLabOutput("");
    try {
      let { data: { session } } = await supabase.auth.getSession();
      if (!session) {
        const signedIn = await supabase.auth.signInAnonymously();
        if (signedIn.error) throw signedIn.error;
        session = signedIn.data.session;
      }
      if (!session?.access_token) throw new Error("Could not create a secure AI session. Check Supabase anonymous sign-in settings.");
      const { data, error } = await supabase.functions.invoke("ai-developer", { body: { prompt: goal, language: selectedLab } });
      if (error) {
        let detail = error.message;
        try { const body = await error.context?.json(); if (body?.error) detail = body.error; } catch { /* keep SDK message */ }
        throw new Error(detail);
      }
      if (!data?.files?.length) throw new Error(data?.error || "AI returned no project files. Please try a more specific prompt.");
      const output = [
        "CART3R.JAILBREAK / AI DEVELOPER",
        `LANGUAGE: ${selectedLab}`,
        `MODEL: ${data.model || "Gemini"}`,
        "",
        data.summary || "Generated project files:",
        "",
        ...data.files.flatMap((file: { path: string; content: string }) => [
          `========== ${file.path} ==========`,
          file.content,
          ""
        ]),
        ...(data.runInstructions?.length ? ["RUN INSTRUCTIONS", ...data.runInstructions.map((line: string, i: number) => `${i + 1}. ${line}`)] : []),
        ...(data.notes?.length ? ["", "NOTES", ...data.notes.map((line: string) => `- ${line}`)] : [])
      ].join("\n");
      setLabOutput(output);
    } catch (error) {
      setAiError(error instanceof Error ? error.message : "AI generation failed. Please try again.");
    } finally {
      setAiLoading(false);
    }
  };

  const runDeveloperTool = () => {
    const brief = toolBrief.trim() || "a small, focused web application";
    const safeTitle = brief.replace(/[\r\n]+/g, " ").slice(0, 90);
    let result = "";

    if (selectedTool === "Code generator") {
      result = `// STARTER: ${safeTitle}\n// Replace the example domain logic with validated, project-specific behavior.\n\nexport function runFeature(input) {\n  if (input == null) {\n    throw new TypeError("input is required");\n  }\n\n  return { ok: true, data: input };\n}`;
    } else if (selectedTool === "Bug analyzer") {
      const findings: string[] = [];
      if (/\beval\s*\(/i.test(brief)) findings.push("Review dynamic evaluation. Avoid evaluating untrusted input.");
      if (/\bconsole\.(log|debug)\s*\(/i.test(brief)) findings.push("Check that debug output does not expose secrets or personal data.");
      if (/\bTODO\b|\bFIXME\b/i.test(brief)) findings.push("Resolve or track the unfinished TODO/FIXME markers before release.");
      if (/(^|[^=!])==([^=]|$)/.test(brief)) findings.push("Check equality semantics; use strict comparison where appropriate.");
      if (!findings.length) findings.push("No common text patterns were detected in this quick scan.");
      result = `BUG ANALYZER / QUICK SCAN\nInput length: ${brief.length} characters\n\n${findings.map((finding, index) => `${String(index + 1).padStart(2, "0")}  ${finding}`).join("\n")}\n\nThis lightweight scan is heuristic only. Run tests and review the full code path before shipping.`;
    } else if (selectedTool === "UI architect") {
      result = `UI ARCHITECT / ${safeTitle.toUpperCase()}\n\n01  Entry point\n    One clear headline, a short explanation, and a primary action.\n\n02  Core workflow\n    Organize the main task in the order users need to complete it.\n\n03  Feedback states\n    Design loading, empty, success, and recoverable error states.\n\n04  Accessibility\n    Confirm keyboard flow, visible focus, labels, and sufficient contrast.\n\nKeep secondary actions quiet until the primary workflow is understood.`;
    } else if (selectedTool === "File planner") {
      result = `FILE PLAN / ${safeTitle}\n\nsrc/\n  app/\n    routes/                 # Route entry points and page composition\n  features/\n    feature-name/\n      components/           # Feature-specific interface pieces\n      hooks/                # Reusable feature behavior\n      services/             # API and persistence boundaries\n      types.ts              # Feature contracts\n      tests/                # Focused behavior tests\n  components/               # Shared UI primitives\n  lib/                       # Small cross-feature utilities\n\nKeep domain logic inside the feature that owns it; promote code only when reuse is real.`;
    } else if (selectedTool === "Performance analyzer") {
      const findings: string[] = [];
      if (/\.map\s*\(/.test(brief)) findings.push("Review mapped collections for stable keys and avoid rebuilding expensive values on every render.");
      if (/for\s*\(/.test(brief) && /\.find\s*\(|\.filter\s*\(/.test(brief)) findings.push("Check whether nested scans can be replaced with a Set or Map lookup.");
      if (/JSON\.parse|JSON\.stringify/.test(brief)) findings.push("Measure serialization cost and avoid repeating it inside hot paths.");
      if (!findings.length) findings.push("No common performance patterns were detected. Profile a representative workload before optimizing.");
      result = `PERFORMANCE ANALYZER / QUICK PASS\n\n${findings.map((finding, index) => `${String(index + 1).padStart(2, "0")}  ${finding}`).join("\n\n")}\n\nRecommendations are static hints, not benchmark results.`;
    } else {
      result = `# ${safeTitle}\n\nA concise description of the project and the problem it solves.\n\n## Getting started\n\n- List prerequisites and supported runtime versions.\n- Document install, configuration, and local run steps.\n\n## Usage\n\nAdd the smallest working example and explain its inputs and outputs.\n\n## Development\n\nDescribe tests, linting, and contribution workflow.\n\n## Security and license\n\nState how to report security issues and include the project license.`;
    }

    setToolOutput(result);
  };

  const toggleSecurityCheck = (index: number) => {
    setSecurityChecks((current) => ({
      ...current,
      [securityTopic]: current[securityTopic].map((checked, checkIndex) =>
        checkIndex === index ? !checked : checked,
      ),
    }));
  };

  const updateSetting = (key: keyof InterfaceSettings) => {
    setSettings((current) => ({ ...current, [key]: !current[key] }));
  };

  const resetSelections = () => {
    setGlobalSearch("");
    setSelectedCommand("/help");
    setSelectedLab("Python");
    setLabBrief("");
    setLabOutput("");
    setSelectedTool("Code generator");
    setToolBrief("");
    setToolOutput("");
    setSecurityTopic("Secure coding");
    setSecurityChecks(createSecurityChecks());
    setOpenTerm("Authorized usage");
    setSettings(defaultSettings);
    notify("WORKSPACE SELECTIONS RESET");
  };

  const renderDashboard = () => (
    <>
      <section className="dashboard-hero">
        <div className="hero-copy">
          <div className="eyebrow hero-eyebrow"><span className="eyebrow-mark" />COMMAND CENTER / BUILD WITH INTENT</div>
          <h1 className="hero-title"><span>CART3R</span><em>.JAILBREAK</em></h1>
          <p className="hero-description">A focused command surface for building, reviewing, and shipping better software.</p>
          <div className="hero-actions">
            <button className="button-primary" onClick={() => navigate("commands")}>
              <Terminal size={15} /> OPEN COMMANDS <ArrowUpRight size={15} />
            </button>
            <button className="button-quiet" onClick={() => navigate("lab")}>
              ENTER CODE LAB <ArrowRight size={15} />
            </button>
          </div>
        </div>
        <div className="hero-art" aria-hidden="true">
          <div className="orbit orbit-outer" />
          <div className="orbit orbit-middle" />
          <div className="orbit orbit-inner" />
          <div className="orbit-cross orbit-cross-horizontal" />
          <div className="orbit-cross orbit-cross-vertical" />
          <div className="orbit-scan" />
          <div className="orbit-node orbit-node-one" />
          <div className="orbit-node orbit-node-two" />
          <div className="orbit-core"><span>C3</span><i /></div>
        </div>
      </section>

      <section className="overview-section">
        <div className="section-heading-row">
          <div>
            <div className="eyebrow"><span className="eyebrow-mark" />SYSTEM OVERVIEW</div>
            <h2>Everything in its place.</h2>
          </div>
          <div className="system-state"><span className="pulse-dot" /> ALL SYSTEMS OPERATIONAL</div>
        </div>
        <div className="overview-grid">
          <div className="health-list">
            <div className="health-row">
              <span className="health-icon"><Server size={17} /></span>
              <div className="health-copy"><strong>Core runtime</strong><span>Interface services</span></div>
              <span className="health-value"><i /> READY</span>
            </div>
            <div className="health-row">
              <span className="health-icon"><Activity size={17} /></span>
              <div className="health-copy"><strong>Workspace state</strong><span>Local session</span></div>
              <span className="health-value"><i /> ACTIVE</span>
            </div>
            <div className="health-row">
              <span className="health-icon"><ShieldCheck size={17} /></span>
              <div className="health-copy"><strong>Security posture</strong><span>Review tools available</span></div>
              <span className="health-value"><i /> ENABLED</span>
            </div>
          </div>
          <div className="quick-access">
            <div className="quick-access-heading">QUICK ACCESS <span>03</span></div>
            <button className="quick-link" onClick={() => navigate("lab")}>
              <span><Code2 size={16} /> Build a starter</span><ArrowUpRight size={15} />
            </button>
            <button className="quick-link" onClick={() => navigate("security")}>
              <span><Shield size={16} /> Review security</span><ArrowUpRight size={15} />
            </button>
            <button className="quick-link" onClick={() => navigate("commands")}>
              <span><Command size={16} /> Browse commands</span><ArrowUpRight size={15} />
            </button>
          </div>
        </div>
      </section>
      <div className="dashboard-footnote"><span>LOCAL INTERFACE / RESPONSIBLE DEVELOPMENT</span><span>VERSION 1.8.4</span></div>
    </>
  );

  const renderCommands = () => (
    <>
      <PageHeading {...pageMeta.commands} />
      <div className="command-workspace">
        <section className="command-list-panel">
          <div className="list-panel-heading">
            <span>AVAILABLE COMMANDS</span>
            <span>{filteredCommands.length.toString().padStart(2, "0")} / {commands.length.toString().padStart(2, "0")}</span>
          </div>
          <div className="command-list">
            {filteredCommands.length ? filteredCommands.map((command, index) => (
              <div className={`command-row ${selectedCommand === command.name ? "is-selected" : ""}`} key={command.name}>
                <button className="command-select" onClick={() => setSelectedCommand(command.name)}>
                  <span className="command-index">{String(index + 1).padStart(2, "0")}</span>
                  <span className="command-name">{command.name}</span>
                  <span className="command-row-description">{command.description}</span>
                  <span className="command-category">{command.category}</span>
                </button>
                <button
                  className="icon-button row-copy"
                  aria-label={`Copy ${command.name}`}
                  title={`Copy ${command.name}`}
                  onClick={() => void copyText(command.name)}
                >
                  <Copy size={15} />
                </button>
              </div>
            )) : (
              <div className="empty-search"><Search size={18} /><span>No commands match this search.</span><button onClick={() => setGlobalSearch("")}>Clear search</button></div>
            )}
          </div>
          <div className="list-panel-foot">SELECT A COMMAND TO VIEW ITS FORMAT <span>CLICK COPY TO SAVE</span></div>
        </section>

        <aside className="command-detail-panel">
          <div className="detail-kicker"><span>COMMAND DETAILS</span><span className="detail-index">01 / 10</span></div>
          <div className="command-detail-icon"><Terminal size={18} /></div>
          <div className="detail-command-name">{selectedCommandInfo.name}</div>
          <h2>{selectedCommandInfo.category}</h2>
          <p>{selectedCommandInfo.description}</p>
          <div className="usage-block">
            <div>FORMAT <button className="inline-copy" onClick={() => void copyText(selectedCommandInfo.usage)} aria-label="Copy command format"><Copy size={13} /></button></div>
            <code>{selectedCommandInfo.usage}</code>
          </div>
          <button className="button-primary detail-copy-button" onClick={() => void copyText(selectedCommandInfo.name)}>
            <Copy size={15} /> COPY COMMAND
          </button>
        </aside>
      </div>
    </>
  );

  const renderLab = () => (
    <>
      <PageHeading {...pageMeta.lab} />
      <div className="lab-layout">
        <aside className="lab-nav-panel">
          <div className="list-panel-heading"><span>DISCIPLINES</span><span>08</span></div>
          <div className="lab-area-list">
            {labAreas.map((area, index) => {
              const Icon = area.icon;
              return (
                <button className={`lab-area-button ${selectedLab === area.name ? "is-selected" : ""}`} key={area.name} onClick={() => { setSelectedLab(area.name); setLabOutput(""); }}>
                  <span className="command-index">{String(index + 1).padStart(2, "0")}</span>
                  <Icon size={16} />
                  <span>{area.name}</span>
                  <ChevronRight size={14} />
                </button>
              );
            })}
          </div>
        </aside>
        <section className="lab-builder-panel">
          <div className="builder-heading">
            <div className="builder-icon"><selectedLabInfo.icon size={20} /></div>
            <div><div className="eyebrow">STARTER GENERATOR</div><h2>{selectedLabInfo.name}</h2></div>
          </div>
          <p className="builder-description">Describe the app, website, feature, or code you want. Gemini AI will create real project files for your selected discipline instead of a placeholder template.</p>
          <div className="security-scope"><Sparkles size={15} /><p>{aiReady ? "AI ENGINE CONNECTED · Gemini-powered generation is ready." : "CONNECTING TO AI ENGINE · Preparing a secure session..."}</p></div>
          <label className="field-label" htmlFor="lab-brief">BUILD BRIEF <span>OPTIONAL</span></label>
          <textarea
            id="lab-brief"
            className="text-input brief-input"
            value={labBrief}
            onChange={(event) => setLabBrief(event.target.value)}
            placeholder="Example: Build a complete Android expense tracker with login, dashboard, SQLite storage, charts, and export..."
            rows={7}
            maxLength={12000}
          />
          {aiError && <div className="security-scope" role="alert"><Bug size={15} /><p>{aiError}</p></div>}
          <div className="form-actions">
            <button className="button-primary" onClick={() => void runLabStarter()} disabled={aiLoading || !aiReady}><Sparkles size={15} /> {aiLoading ? "GENERATING WITH AI..." : "GENERATE WITH AI"} <ArrowRight size={15} /></button>
            <button className="button-quiet" onClick={() => { setLabBrief(""); setLabOutput(""); }}>CLEAR</button>
          </div>
          {labOutput && (
            <div className="output-panel">
              <div className="output-heading"><span><i className="terminal-dot" /> AI GENERATED PROJECT</span><button className="inline-copy" onClick={() => void copyText(labOutput)}><Copy size={13} /> COPY ALL</button></div>
              <pre>{labOutput}</pre>
            </div>
          )}
        </section>
      </div>
    </>
  );

  const renderTools = () => (
    <>
      <PageHeading {...pageMeta.tools} />
      <div className="tools-layout">
        <aside className="tools-nav-panel">
          <div className="list-panel-heading"><span>AVAILABLE TOOLS</span><span>06</span></div>
          <div className="tool-list">
            {developerTools.map((tool) => {
              const Icon = tool.icon;
              return (
                <button className={`tool-choice ${selectedTool === tool.name ? "is-selected" : ""}`} key={tool.name} onClick={() => { setSelectedTool(tool.name); setToolOutput(""); }}>
                  <Icon size={16} /><span>{tool.name}</span><ChevronRight size={14} />
                </button>
              );
            })}
          </div>
        </aside>
        <section className="tool-workbench">
          <div className="builder-heading">
            <div className="builder-icon"><selectedToolInfo.icon size={20} /></div>
            <div><div className="eyebrow">LOCAL WORKBENCH</div><h2>{selectedToolInfo.name}</h2></div>
          </div>
          <p className="builder-description">{selectedToolInfo.description} The selected tool processes the text you provide; AI-powered generation uses the secure Gemini backend.</p>
          <label className="field-label" htmlFor="tool-brief">INPUT <span>CODE OR PROJECT BRIEF</span></label>
          <textarea
            id="tool-brief"
            className="text-input tool-input"
            value={toolBrief}
            onChange={(event) => setToolBrief(event.target.value)}
            placeholder="Paste a snippet, describe the feature, or outline your project..."
            rows={7}
          />
          <div className="form-actions">
            <button className="button-primary" onClick={runDeveloperTool}><Zap size={15} /> RUN {selectedTool.toUpperCase()} <ArrowRight size={15} /></button>
            <span className="local-note"><LockKeyhole size={13} /> PROCESSED IN THIS INTERFACE</span>
          </div>
          {toolOutput && (
            <div className="output-panel">
              <div className="output-heading"><span><i className="terminal-dot" /> RESULT / {selectedTool.toUpperCase()}</span><button className="inline-copy" onClick={() => void copyText(toolOutput)}><Copy size={13} /> COPY</button></div>
              <pre>{toolOutput}</pre>
            </div>
          )}
        </section>
      </div>
    </>
  );

  const renderSecurity = () => (
    <>
      <PageHeading {...pageMeta.security} />
      <div className="security-layout">
        <aside className="security-nav-panel">
          <div className="list-panel-heading"><span>REVIEW AREAS</span><span>06</span></div>
          <div className="security-topic-list">
            {Object.keys(securityTopics).map((topic, index) => (
              <button className={`security-topic-button ${securityTopic === topic ? "is-selected" : ""}`} key={topic} onClick={() => setSecurityTopic(topic)}>
                <span className="command-index">{String(index + 1).padStart(2, "0")}</span><span>{topic}</span><ChevronRight size={14} />
              </button>
            ))}
          </div>
          <div className="security-scope"><LockKeyhole size={15} /><p>Use these checks only within systems and environments you are authorized to assess.</p></div>
        </aside>
        <section className="security-review-panel">
          <div className="security-review-top">
            <div className="builder-heading">
              <div className="builder-icon"><ShieldCheck size={20} /></div>
              <div><div className="eyebrow">REVIEW CHECKLIST</div><h2>{securityTopic}</h2></div>
            </div>
            <div className="review-progress"><strong>{checkedSecurityCount.toString().padStart(2, "0")}</strong><span>/ {selectedSecurityInfo.checks.length.toString().padStart(2, "0")} COMPLETE</span></div>
          </div>
          <p className="builder-description">{selectedSecurityInfo.summary}</p>
          <div className="checklist-items">
            {selectedSecurityInfo.checks.map((check, index) => (
              <button className={`checklist-item ${selectedSecurityChecks[index] ? "is-checked" : ""}`} key={check} onClick={() => toggleSecurityCheck(index)}>
                <span className="check-box">{selectedSecurityChecks[index] && <Check size={14} />}</span>
                <span className="check-index">{String(index + 1).padStart(2, "0")}</span>
                <span>{check}</span>
              </button>
            ))}
          </div>
          <div className="security-review-footer">
            <span><span className="pulse-dot" /> {checkedSecurityCount === selectedSecurityInfo.checks.length ? "REVIEW COMPLETE" : "REVIEW IN PROGRESS"}</span>
            <button className="button-quiet" onClick={() => void copyText(`SECURITY REVIEW / ${securityTopic}\n\n${selectedSecurityInfo.checks.map((check, index) => `${selectedSecurityChecks[index] ? "[x]" : "[ ]"} ${check}`).join("\n")}`)}><Copy size={14} /> COPY REVIEW</button>
          </div>
        </section>
      </div>
    </>
  );

  const renderTerms = () => (
    <>
      <PageHeading {...pageMeta.terms} />
      <section className="terms-layout">
        <div className="terms-intro">
          <div className="terms-mark"><BookOpen size={22} /></div>
          <div className="eyebrow">THE WORKING AGREEMENT</div>
          <h2>Build thoughtfully.<br /><span>Ship responsibly.</span></h2>
          <p>These principles describe the intended use of this local interface. They are a practical guide, not legal advice.</p>
          <div className="terms-version">POLICY SET / 1.0 <span>INTERFACE GUIDANCE</span></div>
        </div>
        <div className="terms-accordion">
          {terms.map((term, index) => {
            const isOpen = openTerm === term.title;
            return (
              <section className={`term-item ${isOpen ? "is-open" : ""}`} key={term.title}>
                <button className="term-trigger" aria-expanded={isOpen} onClick={() => setOpenTerm(isOpen ? "" : term.title)}>
                  <span className="term-number">0{index + 1}</span><span>{term.title}</span><span className="term-toggle">{isOpen ? <X size={15} /> : <ChevronRight size={16} />}</span>
                </button>
                {isOpen && <p className="term-body">{term.body}</p>}
              </section>
            );
          })}
        </div>
      </section>
    </>
  );

  const renderSettings = () => (
    <>
      <PageHeading {...pageMeta.settings} />
      <div className="settings-layout">
        <section className="settings-column">
          <div className="list-panel-heading"><span>INTERFACE SETTINGS</span><span>01</span></div>
          <div className="setting-row">
            <div className="setting-icon"><PanelLeftClose size={17} /></div>
            <div className="setting-copy"><strong>Compact sidebar</strong><span>Keep navigation icons visible while reducing its width.</span></div>
            <button className={`switch ${settings.compactSidebar ? "is-on" : ""}`} role="switch" aria-checked={settings.compactSidebar} aria-label="Compact sidebar" onClick={() => updateSetting("compactSidebar")}><span /></button>
          </div>
          <div className="setting-row">
            <div className="setting-icon"><Activity size={17} /></div>
            <div className="setting-copy"><strong>Reduce motion</strong><span>Use a still interface and remove decorative movement.</span></div>
            <button className={`switch ${settings.reduceMotion ? "is-on" : ""}`} role="switch" aria-checked={settings.reduceMotion} aria-label="Reduce motion" onClick={() => updateSetting("reduceMotion")}><span /></button>
          </div>
          <div className="settings-note"><Check size={14} /> Preferences are saved in this browser.</div>
        </section>
        <section className="settings-column theme-info-column">
          <div className="list-panel-heading"><span>THEME INFORMATION</span><span>02</span></div>
          <div className="theme-preview">
            <div className="theme-preview-top"><span className="theme-preview-mark">C3</span><span>ACTIVE INTERFACE</span></div>
            <div className="theme-preview-name">Obsidian / Signal Red</div>
            <div className="theme-swatches"><i /><i /><i /><i /><span>HIGH CONTRAST / DARK</span></div>
          </div>
          <div className="setting-row reset-row">
            <div className="setting-icon"><RotateCcw size={17} /></div>
            <div className="setting-copy"><strong>Reset selections</strong><span>Restore interface preferences and workspace defaults.</span></div>
            <button className="text-action" onClick={resetSelections}>RESET <ArrowRight size={14} /></button>
          </div>
        </section>
      </div>
    </>
  );

  const renderAbout = () => (
    <>
      <PageHeading {...pageMeta.about} />
      <section className="about-layout">
        <div className="about-brand-panel">
          <div className="about-brand-symbol"><span>C3</span><i /></div>
          <div className="eyebrow"><span className="eyebrow-mark" />INDEPENDENT DEVELOPER WORKSPACE</div>
          <h2>CART3R<span>.JAILBREAK</span></h2>
          <p>A compact, human-led command center for practical software work: build with clarity, review with care, and keep responsibility in the loop.</p>
          <button className="button-quiet" onClick={() => navigate("dashboard")}>RETURN TO DASHBOARD <ArrowUpRight size={15} /></button>
        </div>
        <div className="about-specs">
          <div className="list-panel-heading"><span>INTERFACE DETAILS</span><span>04</span></div>
          <div className="spec-row"><span>PRODUCT</span><strong>CART3R.JAILBREAK</strong></div>
          <div className="spec-row"><span>DEVELOPER</span><strong>Command Center Interface</strong></div>
          <div className="spec-row"><span>VERSION</span><strong>1.8.4 <i className="version-dot" /> STABLE</strong></div>
          <div className="spec-row"><span>RUNTIME</span><strong>LOCAL / CLIENT-SIDE</strong></div>
          <div className="about-note"><LockKeyhole size={15} /><span>AI generation sends prompts to the secure backend and Gemini. Never include passwords, private keys, or other secrets in prompts.</span></div>
        </div>
      </section>
    </>
  );

  const renderActivePage = () => {
    switch (activePage) {
      case "dashboard": return renderDashboard();
      case "commands": return renderCommands();
      case "lab": return renderLab();
      case "tools": return renderTools();
      case "security": return renderSecurity();
      case "terms": return renderTerms();
      case "settings": return renderSettings();
      case "about": return renderAbout();
      default: return renderDashboard();
    }
  };

  const activeMeta = pageMeta[activePage];

  return (
    <div className={`app-shell ${settings.compactSidebar ? "sidebar-compact" : ""} ${settings.reduceMotion ? "reduce-motion" : ""}`}>
      <aside className={`sidebar ${mobileNavOpen ? "mobile-open" : ""}`}>
        <div className="brand-row">
          <div className="brand-emblem"><span /><i /></div>
          <div className="brand-name"><strong>CART3R</strong><span>.JAILBREAK</span></div>
          <button className="sidebar-close mobile-only" aria-label="Close navigation" onClick={() => setMobileNavOpen(false)}><X size={17} /></button>
        </div>
        <div className="sidebar-live"><span className="pulse-dot" /><span>SYSTEM ONLINE</span><span className="live-version">1.8.4</span></div>
        <nav className="main-nav" aria-label="Main navigation">
          {navGroups.map((group) => (
            <div className="nav-group" key={group.label}>
              <div className="nav-group-label">{group.label}</div>
              {group.items.map((item) => {
                const Icon = item.icon;
                return (
                  <button className={`nav-item ${activePage === item.id ? "is-active" : ""}`} key={item.id} onClick={() => navigate(item.id)} aria-current={activePage === item.id ? "page" : undefined} title={item.label}>
                    <Icon size={17} strokeWidth={1.7} /><span>{item.label}</span><i className="nav-active-indicator" />
                  </button>
                );
              })}
            </div>
          ))}
        </nav>
        <div className="sidebar-bottom">
          <div className="sidebar-mode"><span className="mode-line" /><div><span>MODE</span><strong>HUMAN-LED</strong></div><ShieldCheck size={16} /></div>
          <div className="sidebar-footer"><span>BUILD / REVIEW / SHIP</span><button aria-label={settings.compactSidebar ? "Expand sidebar" : "Compact sidebar"} title={settings.compactSidebar ? "Expand sidebar" : "Compact sidebar"} onClick={() => updateSetting("compactSidebar")}>{settings.compactSidebar ? <PanelLeftOpen size={15} /> : <PanelLeftClose size={15} />}</button></div>
        </div>
      </aside>

      {mobileNavOpen && <button className="mobile-scrim" aria-label="Close navigation" onClick={() => setMobileNavOpen(false)} />}

      <div className="app-main">
        <header className="topbar">
          <div className="topbar-left">
            <button className="mobile-menu-button" aria-label="Open navigation" onClick={() => setMobileNavOpen(true)}><Menu size={19} /></button>
            <div className="breadcrumb"><span>WORKSPACE</span><ChevronRight size={13} /><strong>{activeMeta.title.toUpperCase()}</strong></div>
          </div>
          <div className="topbar-right">
            <div className="global-search-wrap">
              <label className="global-search" htmlFor="global-command-search">
                <Search size={16} />
                <input
                  id="global-command-search"
                  ref={searchInputRef}
                  type="search"
                  value={globalSearch}
                  onChange={(event) => handleSearchChange(event.target.value)}
                  onKeyDown={(event) => {
                    if (event.key === "Enter" && filteredCommands.length) openCommand(filteredCommands[0]);
                    if (event.key === "Escape") setGlobalSearch("");
                  }}
                  placeholder="Search commands..."
                  autoComplete="off"
                />
                {globalSearch ? <button className="search-clear" aria-label="Clear search" onClick={() => setGlobalSearch("")}><X size={14} /></button> : <kbd>/</kbd>}
              </label>
              {globalSearch.trim() && activePage !== "commands" && (
                <div className="search-results" role="listbox" aria-label="Command search results">
                  <div className="search-results-label">COMMAND MATCHES <span>{filteredCommands.length.toString().padStart(2, "0")}</span></div>
                  {filteredCommands.slice(0, 5).map((command) => (
                    <button key={command.name} role="option" aria-selected={selectedCommand === command.name} onClick={() => openCommand(command)}>
                      <code>{command.name}</code><span>{command.description}</span><ArrowUpRight size={14} />
                    </button>
                  ))}
                  {!filteredCommands.length && <div className="no-search-results">No commands found. Try /help or /code.</div>}
                  {filteredCommands.length > 5 && <div className="search-results-foot">ENTER TO OPEN FULL DIRECTORY</div>}
                </div>
              )}
            </div>
            <div className="topbar-status"><span className="pulse-dot" /> LIVE <i /> 1.8.4</div>
          </div>
        </header>

        <main className="main-content" key={activePage}>
          <div className="page-enter">{renderActivePage()}</div>
          <footer className="content-footer"><span>CART3R.JAILBREAK <i /> COMMAND CENTER</span><span>BUILT FOR RESPONSIBLE DEVELOPMENT</span></footer>
        </main>
      </div>

      {toast && <div className="toast-message" role="status"><span className="toast-symbol"><Check size={14} /></span>{toast}</div>}
    </div>
  );
}

export default App;