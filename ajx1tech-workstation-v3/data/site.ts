// ============ EDIT THIS FILE: it is the only place your information lives. ============
// Any field left as "" (or removed) is hidden on the site automatically.

export const site = {
  name: "Ajit Sharma",
  handle: "ajx1tech",
  role: "B.Tech Information Technology student",
  focus: "LLM pipelines, agents and security",
  location: "Solapur, India",
  intro:
    "2nd-year IT student building AI systems that keep working when things go wrong: rate limits, oversized payloads, messy data, flaky APIs. Research consultant at WorldQuant on the side. Projects below link to their source where it is public.",
  education: { degree: "B.Tech, Information Technology", institution: "Walchand Institute of Technology, Solapur", period: "Sep 2025 to present", cgpa: "9.49" },
};

export const links = {
  github: "https://github.com/ajx1tech",
  linkedin: "https://www.linkedin.com/in/ajit-sharma-94a578277/",
  email: "ajitsharma00045@gmail.com",
  phone: "+91 8446428357",      // optional. Left empty so your number is not public. Add "+91..." to show it.
  resume: "https://drive.google.com/file/d/1f0lzrVTjglfTDR6V91eLqnPfd1D120DA/view?usp=drivesdk",
};

export type Project = {
  slug: string; title: string; kind: "Featured" | "Lab"; summary: string; year?: string;
  context?: string; how?: string[]; stack: string[]; role?: string; origin?: string;
  repos: { label: string; url: string }[]; demo?: string; status?: string;
};

export const projects: Project[] = [
  {
    slug: "frontieratlas", title: "FrontierAtlas", kind: "Featured", year: "Nov 2026",
    summary: "Async ingestion pipeline for AI and venture data: startups, products, research papers, jobs and news, collected into validated schemas.",
    how: [
      "Collected 1,100 startups (Y Combinator), 1,100 products (Hugging Face Spaces) and 1,100 research papers with live GitHub stars via GraphQL (50 repos per call), plus 24-hour-fresh jobs and news from 10 sources.",
      "Three-tier LLM extraction: Gemini, then Groq Llama 3.3, then a rule-based fallback. HTML is stripped and input cut to 4,000 characters (head and tail) to avoid 413 errors. Exponential backoff with jitter handles 429s.",
      "Entity resolver with suffix normalisation, alias lookup against 55+ canonical AI startups and RapidFuzz at 88 or higher. It logged 2,300 raw-to-canonical mappings. Dates are normalised to UTC and a SQLite seen-URL ledger tracks freshness.",
      "A Pydantic grounding gate and HEAD checks block ungrounded data (0 invalid URLs). curl_cffi TLS impersonation and Playwright cover anti-bot pages. 5 of 5 tests pass.",
    ],
    stack: ["Python 3.13", "asyncio", "httpx", "Pydantic v2", "Gemini", "Groq", "Playwright", "curl_cffi", "RapidFuzz", "SQLite", "pytest"],
    repos: [], // add { label: "FrontierAtlas", url: "https://github.com/ajx1tech/..." }
  },
  {
    slug: "forge-agent", title: "Forge Agent", kind: "Featured", year: "2026",
    summary: "VS Code extension that works as an AI software-engineering agent. Built for the TrueFoundry Forge-a-thon at Techfest IIT Bombay.",
    how: [
      "Written from scratch: an MCP tool server, a token-budgeted BM25 context engine, and per-hunk diff review where nothing is written to disk until you accept it.",
      "Multi-model failover (Gemini, then Groq) with six error classes (auth, rate limit, context too long and others), exponential backoff and clean cancellation.",
    ],
    stack: ["TypeScript", "TrueForge", "MCP", "Gemini", "Groq", "vitest"],
    repos: [],
  },
  {
    slug: "councilai", title: "CouncilAI", kind: "Featured", year: "2026",
    summary: "Multi-agent decision council. Agents analyse a scenario in parallel, debate, and produce an auditable decision brief.",
    context: "Built for the BUILD 2036 hackathon.",
    how: [
      "Agents debate adversarially, then a cross-provider Auditor checks the result.",
      "Approvals are SHA-256 stamped. Replay modes run without live API keys.",
    ],
    stack: ["Next.js", "TypeScript", "Gemini", "Groq", "vitest"],
    repos: [],
  },
  {
    slug: "equidex", title: "EquiDex (FairProbe)", kind: "Featured", year: "Apr 2026",
    summary: "Evaluation middleware that audits hiring-algorithm outputs for bias using Gemini.",
    how: [
      "Handles strict API quotas and latency.",
      "Containerised with Docker and deployed to serverless Google Cloud Run.",
      "Write-ups published on Medium and DEV Community.",
    ],
    stack: ["Gemini", "Docker", "Google Cloud Run", "JavaScript"],
    origin: "The repository on this profile is a fork of Assassin61/EquiDex.",
    repos: [{ label: "EquiDex_refined", url: "https://github.com/ajx1tech/EquiDex_refined" }],
  },
  {
    slug: "arbitr", title: "ARBITR", kind: "Featured",
    summary: "Escrow and dispute resolution on Weilchain, settled in WUSD. An AI agent (Icarus) analyses evidence and recommends a resolution.",
    context: "A Weilchain project. The profile also holds a fork of the Xpecto Weilliptic Hackathon 2026 (IIT Mandi) submission repository.",
    how: [
      "Funds are locked in an escrow smart contract on Weilchain, denominated in WUSD.",
      "Either party can raise a dispute and submit evidence.",
      "The Icarus AI agent analyses the evidence and recommends a resolution that is settled on-chain.",
    ],
    stack: ["Rust", "Weilchain", "WUSD", "AI agent"],
    status: "Hackathon build",
    repos: [
      { label: "ARBITR---AI-AGENT-ESCROW", url: "https://github.com/ajx1tech/ARBITR---AI-AGENT-ESCROW" },
      { label: "ARBITR--AI-AGENT-W", url: "https://github.com/ajx1tech/ARBITR--AI-AGENT-W" },
      { label: "Submission-dystopia_qz", url: "https://github.com/ajx1tech/Submission-dystopia_qz" },
      { label: "weil-hackathon (fork)", url: "https://github.com/ajx1tech/weil-hackathon" },
    ],
  },
  {
    slug: "bypeel", title: "bypeel", kind: "Featured", year: "Sep 2026",
    summary: "Offline platform that joins P2P network metadata with blockchain data to analyse Bitcoin transaction traffic.",
    how: [
      "FastAPI backend with graph pipelines built on NetworkX.",
      "Isolation Forest anomaly detection with explainable risk scoring.",
    ],
    stack: ["Python", "FastAPI", "NetworkX", "joblib"],
    repos: [],
  },
  {
    slug: "navismart", title: "navismart", kind: "Lab",
    summary: "TypeScript application. The repository has no written description yet, so the source is the reference.",
    stack: ["TypeScript"],
    repos: [{ label: "navismart", url: "https://github.com/ajx1tech/navismart" }],
  },
];

export const experience = [
  { role: "Research Consultant", org: "WorldQuant", period: "Jul 2026 to present", note: "Part-time, remote", link: "",
    points: ["Develop and backtest predictive alphas across global equity universes on the WorldQuant BRAIN platform, using fundamental, analyst and alternative datasets.",
      "Stress-test out-of-sample robustness with risk neutralisation and multi-region simulations, tuning against Sharpe, turnover and concentration constraints."] },
  { role: "Cybersecurity Intern", org: "InternPe", period: "Apr 14 to May 10, 2026", note: "Remote, Top Performer", link: "",
    points: ["PTES-aligned black-box assessments with Nmap and Searchsploit: 15 vulnerabilities found (average CVSS 7.74) including RCE, SQLi and CSRF.",
      "Simulated attacks and mapped 10 IOCs to 7 MITRE ATT&CK techniques."] },
  { role: "Blockchain Intern", org: "EtherAuthority", period: "Apr to Jun 2026", note: "Project-based, remote. Web3 training", link: "", points: [] as string[] },
];

export const competitions = [
  { name: "National-Level Symposium", result: "1st Prize", link: "" },
  { name: "Weilliptic Hackathon, IIT Mandi", result: "Finalist", link: "https://github.com/ajx1tech/weil-hackathon" },
  { name: "TrueFoundry Forge-a-thon, Techfest IIT Bombay", result: "Participant (built Forge Agent)", link: "" },
  { name: "TryHackMe", result: "Top 3% globally", link: "" },
  { name: "IQC 2026, global quant finance event", result: "Top 15%", link: "" },
  { name: "AgentX", result: "Qualified for the finals", link: "" },
  { name: "Code Auditor", result: "Qualified for the finals", link: "" },
  { name: "AWS Campus Cloud", result: "Qualified for the finals", link: "" },
  { name: "Algorithmic Trading", result: "Qualified for the finals", link: "" },
];

export const certifications = [
  "Google Cloud Skills (ADK, Build with AI)", "Google Solution Challenge", "Google PromptWars Build with AI (3+ times, Top Performer category)",
  "IBM Bob", "GfG AI Agent Builder Camp", "HackerRank Orchestrate", "TryHackMe Pre-Security and Cyber101", "TCM Security Practical Security Fundamentals",
];

export const levelText = { lab: "Practised in labs or training", project: "Used in a project", work: "Used in an internship or consulting role" } as const;
type Skill = { name: string; level?: keyof typeof levelText; proof?: string };
export const skills: { group: string; items: Skill[] }[] = [
  { group: "AI and LLM engineering", items: [
    { name: "Multi-model orchestration (Gemini, Groq Llama, OpenAI)", level: "project", proof: "frontieratlas" },
    { name: "Structured JSON extraction and fallback chains", level: "project", proof: "frontieratlas" },
    { name: "AI agents and MCP", level: "project", proof: "forge-agent" },
    { name: "Google ADK, prompt engineering, LLM evals, guardrails, red teaming" } ] },
  { group: "Backend and data", items: [
    { name: "Python (asyncio, httpx, FastAPI, Pydantic v2, pandas)", level: "project", proof: "frontieratlas" },
    { name: "Playwright, curl_cffi, trafilatura, RapidFuzz", level: "project", proof: "frontieratlas" },
    { name: "SQLite, SQL, REST, GitHub GraphQL, pytest", level: "project", proof: "frontieratlas" } ] },
  { group: "Full-stack and cloud", items: [
    { name: "TypeScript, Next.js, React", level: "project", proof: "councilai" },
    { name: "VS Code Extension API", level: "project", proof: "forge-agent" },
    { name: "Docker, Google Cloud Run", level: "project", proof: "equidex" },
    { name: "Git, Linux, C, Java" } ] },
  { group: "Security", items: [
    { name: "Nmap, Searchsploit, MITRE ATT&CK", level: "work" },
    { name: "Burp Suite, Wireshark, Metasploit" } ] },
  { group: "Quant and blockchain", items: [
    { name: "Alpha research and backtesting", level: "work" },
    { name: "Solidity (Remix)", level: "lab" },
    { name: "Rust on Weilchain", level: "project", proof: "arbitr" } ] },
];
