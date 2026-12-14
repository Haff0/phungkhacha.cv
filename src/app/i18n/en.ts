import type { Dict } from './types';

// Content rule: no client names, ticket keys, PR numbers or internal repo names.
// TODO(owner): fill every "TODO" below (dates, English level, education, contact details).
export const en: Dict = {
  lang: 'en',
  meta: {
    title: 'Phung Khac Ha · Backend .NET Engineer & AI Agent Orchestration',
    description:
      'Backend .NET engineer building payment, membership and ticketing services, and the tooling that lets AI coding agents work on them safely.',
  },
  nav: {
    summary: 'Summary',
    experience: 'Experience',
    projects: 'Projects',
    skills: 'Skills',
    education: 'Education',
    languages: 'Languages',
    contact: 'Contact',
  },
  ui: {
    skip: 'Skip to content',
    toggleTheme: 'Toggle light and dark theme',
    switchLang: 'VI',
    switchLangLabel: 'Xem bằng tiếng Việt',
    viewProjects: 'View projects',
    printCv: 'Print / save PDF',
    readCaseStudy: 'Read case study',
    backToProjects: 'All projects',
    nextProject: 'Next project',
    role: 'Role',
    context: 'Context',
    problem: 'The problem',
    approach: 'What I built',
    flow: 'How it flows',
    highlights: 'Also inside',
    results: 'Results',
    stack: 'Stack',
    progress: 'Delivery status',
    verified: 'Verified end-to-end',
    built: 'Built & tested',
    planned: 'Planned',
    notFoundTitle: 'Page not found',
    notFoundText: 'The page you are looking for does not exist or has moved.',
    goHome: 'Back to home',
    builtWith: 'Built with Angular · hosted on GitHub Pages',
    downloadPdf: 'Print / save PDF',
    github: 'GitHub',
    present: 'Present',
  },
  person: {
    name: 'Phung Khac Ha',
    role: 'Backend .NET Engineer · AI Agent Orchestration',
    location: 'Vietnam', // TODO(owner): city, if you want it shown
    summary: [
      'Backend .NET engineer who runs payment, membership and ticketing services in production: recurring Stripe billing, background jobs, database migrations and releases.',
      'Builds AI agent orchestration systems under real engineering controls: model routing, sandboxed execution, secret scanning, human approval and cost tracking.',
    ],
  },
  projects: [
    {
      slug: 'ai-orchestration',
      title: 'AI-Tool-Management',
      subtitle: 'A platform for orchestrating AI coding CLIs',
      year: '2026',
      summary:
        'A .NET platform that takes work requests from GitHub Issues, Jira or chat, picks a model by complexity, runs AI CLIs in a sandbox and returns a pull request — with budgets, audit and human approval built in.',
      role: 'Creator · architect and lead developer',
      tags: ['.NET', 'PostgreSQL', 'RabbitMQ', 'Docker', 'Angular'],
      cvBullets: [
        'Routes AI coding requests by complexity, runs each CLI in an isolated sandbox and returns a pull request behind human approval.',
        'RabbitMQ with the Outbox pattern, PostgreSQL row-level security for multi-tenant projects, OpenTelemetry traces and USD cost reports.',
        'Evaluation suite of 21 golden tasks with an LLM judge, gated in CI. 2,200+ .NET tests, zero build warnings.',
      ],
      context:
        'AI coding CLIs such as Claude Code and Codex are powerful on a laptop but hard to run as a team service: there is no shared queue, no cost limit, no audit trail and no guarantee that the output is safe to merge.',
      problem: 'Turn ad-hoc agent runs into a dependable service that a team can submit work to, trust and afford.',
      approach: [
        'A complexity router chooses the model and agent for each request; a Director dispatches multi-agent work.',
        'Every CLI runs in an isolated sandbox worker; RabbitMQ with the Outbox pattern keeps the queue reliable.',
        'Guardrails limit which files an agent may touch, detect prompt injection and scan output for secrets before anything is committed.',
        'Human approval gates for plans and diffs, backed by a full audit log.',
        'Multi-tenant projects isolated with PostgreSQL row-level security.',
        'An evaluation suite of 21 golden tasks with an LLM judge, gated in CI.',
        'A self-repair loop for failing builds and tests, best-of-N candidates, and a review loop that answers reviewer comments on the PR.',
      ],
      flow: [
        'GitHub Issues · Jira · Chat',
        'Complexity router',
        'Director dispatch',
        'Sandboxed AI CLIs',
        'Guardrails & secret scan',
        'Human approval',
        'Pull request',
      ],
      highlights: [
        'Provider fault tolerance: rate-limit handling, quotas and fallback between AI providers',
        'Cost and observability: structured logs, Prometheus metrics, OpenTelemetry traces and USD reports',
        'Transcripts and artifacts stored for every run so results can be debugged and replayed',
        'Release pipeline: SemVer, four container images, vulnerability scanning, staging and production with rollback',
        'A chat assistant on Rocket.Chat that calls AI over HTTP or CLI',
        'Adapters for Claude, Codex, Aider, Amazon Q, Ollama and LLM CLI',
      ],
      results: [
        { value: '2,200+', label: '.NET tests passing, zero build warnings' },
        { value: '17', label: 'features verified end-to-end in CI' },
        { value: '25', label: 'more features built and tested, awaiting live sign-off' },
      ],
      progress: { verified: 17, built: 25, planned: 36 },
      stack: [
        'C#',
        '.NET',
        'ASP.NET Core',
        'EF Core',
        'PostgreSQL',
        'RabbitMQ',
        'Docker Compose',
        'GitHub Actions',
        'Trivy',
        'Prometheus',
        'OpenTelemetry',
        'Angular',
        'Python',
      ],
    },
    {
      slug: 'ai-workspace-kit',
      title: 'AI Workspace Kit',
      subtitle: 'One engineering playbook for every AI coding tool',
      year: '2026',
      summary:
        'A portable kit of rules, hooks, skills and agents that lets Claude, Codex, Copilot, Cursor, Gemini and OpenCode work on the same repositories under the same conventions and safety guards.',
      role: 'Author',
      tags: ['PowerShell', '.NET', 'Python', 'Multi-agent'],
      cvBullets: [
        'One set of rules, hooks, skills and agents for Claude, Codex, Copilot, Cursor, Gemini and OpenCode.',
        '15 policy hooks enforce a git gateway, read-only database access and per-task token and time budgets.',
        'Six-step task workflow with a log per task and an isolated git worktree; runs dashboard with live logs.',
      ],
      context:
        'Every AI tool has its own configuration format. Rules drift between tools, agents run risky git or database commands, and nobody knows what a task actually cost.',
      problem: 'Give every agent one source of truth, and enforce it mechanically instead of hoping the prompt is followed.',
      approach: [
        'A neutral core (rules, hooks, skills, agents, tools) kept apart from project-specific config, so the kit installs into any workspace.',
        'Thin entry files for each tool (AGENTS.md, CLAUDE.md, GEMINI.md, .cursorrules…) that all point to the same core.',
        '15 hooks enforce policy: git only through a gateway, read-only database access, no direct builds, workspace-scoped search, auto-formatting, and per-turn token and time budgets.',
        'A six-step task workflow — intake, research, proposal, change, verify, hand-off — with a log per task and an isolated git worktree.',
        'Agent orchestration: one agent briefs another tool to read or write code, with a registry that routes work by tier and access.',
        'A lessons loop that turns every correction into a short, enforced rule.',
      ],
      flow: [
        'Task intake',
        'Isolated worktree',
        'Agent + shared rules & skills',
        'Hook guards',
        'Fast build & tests',
        'Commit, PR & ticket update',
      ],
      highlights: [
        '19 skills: planning, task workflow, migrations, fast builds, API collection runner and more',
        'One-command delivery: commit, build, push, open the PR and move the ticket to review',
        'Runs dashboard with live log streaming and a node graph of orchestrator runs',
        'Token reports per task, plus a pass to measure and cut token use across workflows',
        'Setup checks for portability, isolation and config drift between tools',
      ],
      results: [
        { value: '6', label: 'AI coding tools on one kit' },
        { value: '15', label: 'policy hooks' },
        { value: '19', label: 'reusable skills' },
      ],
      stack: ['PowerShell', '.NET', 'Python', 'Git worktrees', 'Claude Code', 'Codex', 'Copilot', 'Cursor', 'Gemini', 'OpenCode'],
    },
    {
      slug: 'enterprise-backend',
      year: 'TODO', // TODO(owner): years on the project entry
      title: 'Membership, ticketing & retail backends',
      subtitle: 'Production .NET services for UK heritage and rail operators',
      summary:
        'Features, bug fixes, investigations and release support across four .NET services that handle memberships, payments, bookings and on-board retail stock.',
      role: 'Backend engineer',
      tags: ['.NET', 'Stripe', 'Hangfire', 'EF Core', 'CI/CD'],
      cvBullets: [
        'Recurring Stripe payments and auto-renewal, with retries and webhooks; fixed renewal paths that could charge a card and then fail to save it.',
        'Membership plan changes with a nightly job that applies due changes before payments run.',
        'Shared main-database split across services and a .NET 10 upgrade; 40+ tickets delivered or investigated.',
      ],
      context:
        'Multi-client platforms: a membership API with recurring Stripe payments and Gift Aid, a ticketing and booking system, a stock and retail back office for train operators, and a partner API.',
      problem: 'Ship changes safely into live systems that take real money, for several clients on different release branches.',
      approach: [
        'Membership plan changes: a new data model for upgrades and downgrades, downgrades deferred to renewal, and a nightly job that applies due changes before payments run.',
        'Payment correctness: fixed renewal endpoints that could charge a card and then fail before saving the payment; moved upgrade pricing to the server.',
        'Data safety: traced lost member records to a cleanup job, narrowed its filter and added regression tests around it.',
        'Shared main-database split: cross-database synonyms, stored procedure updates and migration ordering across services.',
        'Upgraded a service to .NET 10 and resolved the deployment issues that followed.',
        'Release support: multi-ticket cherry-picks and hotfix branches per client, pre-live investigations with read-only SQL, and deploy pipeline improvements.',
      ],
      flow: ['Website · Back office · Devices', '.NET REST APIs', 'Hangfire jobs', 'Stripe', 'SQL databases', 'CI/CD per client'],
      highlights: [
        'Gift Aid allocation compliance fixes and refund handling',
        'Recurring payment and auto-renewal flows, including retries and webhooks',
        'Business documentation for renewal rules, payment timeouts and a 62-table customer schema',
        'Root-cause write-ups that separate backend, front-end and device-side causes',
      ],
      results: [
        { value: '4', label: 'backend services' },
        { value: '40+', label: 'tickets delivered or investigated' },
        { value: '.NET 10', label: 'service upgrade' },
      ],
      stack: ['C#', '.NET 8 / 10', 'ASP.NET Core', 'EF Core', 'Hangfire', 'Stripe', 'SQL', 'Bitbucket Pipelines', 'Postman'],
    },
  ],
  skills: [
    { group: 'Backend', items: ['C#', '.NET 8 / 10', 'ASP.NET Core', 'EF Core', 'Hangfire', 'REST & SSE', 'API versioning'] },
    { group: 'Data & messaging', items: ['PostgreSQL', 'Row-level security', 'SQL & stored procedures', 'EF migrations', 'RabbitMQ', 'Outbox pattern'] },
    { group: 'Payments', items: ['Stripe charges & refunds', 'Webhooks', 'Recurring billing', 'Direct Debit', 'Gift Aid'] },
    { group: 'DevOps', items: ['Docker & Compose', 'GitHub Actions', 'Bitbucket Pipelines', 'Container registry', 'Trivy', 'SemVer releases'] },
    { group: 'Observability', items: ['Serilog', 'Prometheus', 'OpenTelemetry', 'Audit logging'] },
    {
      group: 'AI engineering',
      items: ['Multi-agent orchestration', 'Model routing', 'Evals & LLM judge', 'Guardrails', 'Prompt versioning', 'Token & cost control'],
    },
    { group: 'Also', items: ['Angular', 'PowerShell', 'Python', 'Git worktrees', 'Postman'] },
  ],
  experience: [
    {
      period: 'TODO – present', // TODO(owner): start month/year
      title: 'Backend Engineer',
      org: 'Software company · platforms for UK heritage and rail operators',
      points: [
        'Build and maintain .NET REST APIs for membership, ticketing and stock across four backend services used by several clients.',
        'Delivered Stripe recurring payments and auto-renewal, including retries, webhooks and fixes that stop charges when a save fails.',
        'Designed membership plan changes, with a nightly job that applies due changes before payments run.',
        'Led the shared main-database split across services and upgraded one service to .NET 10.',
        'Ran release support: per-client cherry-picks and hotfixes, pre-live investigations and deploy pipeline improvements.',
      ],
    },
    {
      period: '2026',
      title: 'Creator',
      org: 'AI-Tool-Management & AI Workspace Kit · personal projects',
      points: [
        'Designed and built a .NET platform that runs AI coding CLIs as a governed team service, with 2,200+ automated tests.',
        'Wrote a portable kit that keeps six AI coding tools on one set of rules, hooks and skills.',
      ],
    },
  ],
  education: [], // TODO(owner): add entries; the section is hidden while this is empty
  languages: [
    { name: 'Vietnamese', level: 'Native' },
    { name: 'English', level: 'TODO' }, // TODO(owner): e.g. "Professional working proficiency" or an IELTS/TOEIC score
  ],
  contact: {
    heading: 'Contact',
    text: 'Open to backend and AI engineering roles and collaborations.',
    links: [{ label: 'GitHub', href: 'https://github.com/Haff0' }],
  },
};
