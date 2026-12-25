window.CONTENT = window.CONTENT || {};
Object.assign(window.CONTENT, {
  "s7-k0": {
    topics: [
      { title: "The agentic automation spectrum", explain: "Agentic solutions combine deterministic robots (RPA/API workflows) for rule-based, repeatable steps, AI agents for judgment on unstructured inputs, and humans for approvals and exceptions. A good design assigns each step to the cheapest reliable actor: use deterministic automation wherever rules are clear and reserve agents for reasoning tasks.", example: "Invoice intake: DU extracts fields (AI), agent decides on mismatch handling (reasoning), robot posts to ERP (deterministic), human approves > $10k (HITL)." },
      { title: "Agents and their tools", explain: "A UiPath agent (low-code in Agent Builder or a coded agent) uses an LLM plus a system prompt, inputs/outputs schema, context (e.g., Context Grounding indexes) and tools. Tools can be processes, API workflows, Integration Service activities, other agents or escalations, so the agent acts through governed, already-built automations rather than raw system access." },
      { title: "Human-in-the-loop (HITL)", explain: "Escalations and Action Center tasks let a human review, correct or approve agent decisions. HITL is used for low-confidence outputs, high-risk actions, and policy-mandated approvals, and human feedback can be fed back to improve agent behavior over time." },
      { title: "Orchestrating the whole process", explain: "UiPath Maestro coordinates long-running end-to-end processes across agents, robots, people and APIs using BPMN models or case management. Maestro provides process-level visibility, while individual robots and agents execute the tasks it assigns." },
      { title: "APIs and integration choices", explain: "Prefer APIs (Integration Service connectors, API workflows, HTTP requests) over UI automation when stable APIs exist because they are faster and less brittle. UI automation remains appropriate for legacy or API-less applications." },
      { title: "Design for control and trust", explain: "Bound agent autonomy with clear instructions, guardrails, limited tool sets, structured outputs and escalation paths. Define success criteria and evaluations up front so the agent can be tested before production." }
    ],
    resources: [
      { t: "UiPath Agents documentation", u: "https://docs.uipath.com/agents" },
      { t: "UiPath Maestro documentation", u: "https://docs.uipath.com/maestro" },
      { t: "UiPath Certification", u: "https://www.uipath.com/learning/certification" }
    ],
    quiz: [
      { q: "Which step of a claims process is the BEST candidate for an AI agent rather than an RPA robot?", options: ["Copying a claim ID from one system to another", "Deciding how to respond to a free-text customer complaint based on policy documents", "Logging in to a web portal on a schedule", "Exporting a daily report to Excel"], answer: 1, why: "Agents add value where judgment over unstructured content is required; deterministic copy/login/export steps are better done by robots." },
      { q: "An agent must update records in an ERP that has a stable REST API. What is the preferred way to expose this capability to the agent?", options: ["Let the LLM generate raw SQL against the ERP database", "Record a UI automation of the ERP screens", "Provide a tool such as an Integration Service activity or API workflow", "Ask a human to perform every update"], answer: 2, why: "Tools built on governed APIs/connectors are reliable, auditable and less brittle than UI automation or unrestricted access." },
      { q: "What is the primary purpose of an escalation in an agentic workflow?", options: ["To route decisions to a human when confidence is low or risk is high", "To increase the LLM temperature", "To restart the robot service", "To publish the package to Orchestrator"], answer: 0, why: "Escalations implement human-in-the-loop so people review uncertain or high-impact decisions." },
      { q: "Which UiPath component provides end-to-end orchestration of long-running processes spanning agents, robots and people?", options: ["UiPath Assistant", "Studio Web Recorder", "Task Capture", "UiPath Maestro"], answer: 3, why: "Maestro is UiPath's agentic orchestration layer for modeling and running end-to-end processes." },
      { q: "Which design principle BEST reduces risk when introducing agents?", options: ["Give the agent access to every available tool", "Remove all output schemas so the agent is flexible", "Limit the agent's tools, define structured outputs and add escalation paths", "Skip testing because LLMs are self-correcting"], answer: 2, why: "Bounded autonomy with limited tools, structured outputs and escalations makes agent behavior controllable and testable." }
    ]
  },
  "s7-k1": {
    topics: [
      { title: "Maestro overview", explain: "UiPath Maestro is the orchestration layer for agentic processes: you model a process, bind each task to an agent, robot, API workflow or human action, then run, monitor and optimize it. It supports long-running instances with state, so processes can wait for events or human tasks over days." },
      { title: "BPMN modeling", explain: "Maestro uses BPMN 2.0 notation: start/end events, tasks (service, user, agent, etc.), gateways (exclusive, parallel, inclusive), sub-processes, timers and message events. Gateways control branching and joining, and variables/data mapping pass information between tasks.", example: "Exclusive gateway: amount > 10000 -> Approval user task; else -> Auto-post service task." },
      { title: "Case management", explain: "Case management handles non-linear, knowledge-driven work where the path is not fully predictable (e.g., disputes, onboarding exceptions). A case groups stages, tasks and data around an entity, and tasks may be triggered by conditions or chosen by people/agents rather than following a fixed sequence." },
      { title: "Process instances and monitoring", explain: "Each execution of a Maestro process is an instance that can be inspected for current state, variables, history and incidents. Operators can diagnose failures, retry or migrate instances, and see which element (agent, robot or human task) is in progress." },
      { title: "Process apps and analytics", explain: "Process apps (built on UiPath Process Mining) and Maestro's process analytics give KPIs such as throughput time, bottlenecks and conformance. These insights drive optimization of the model, for example moving a slow manual step to an agent." }
    ],
    resources: [
      { t: "UiPath Maestro documentation", u: "https://docs.uipath.com/maestro" },
      { t: "UiPath Academy", u: "https://academy.uipath.com/" }
    ],
    quiz: [
      { q: "In a Maestro BPMN model, which element should you use to run two independent tasks at the same time and wait for both to finish?", options: ["Exclusive gateway", "Parallel gateway", "Timer start event", "End event"], answer: 1, why: "A parallel gateway splits into concurrent branches and joins only when all incoming branches complete." },
      { q: "Which scenario is best modeled with case management rather than a strict BPMN sequence?", options: ["A nightly fixed data export", "A simple two-step approval", "A dispute investigation where next steps depend on evolving evidence", "Moving files between folders"], answer: 2, why: "Case management suits unpredictable, knowledge-driven work whose path changes based on information gathered." },
      { q: "A Maestro process must pause until a manager approves a request. Which task type fits?", options: ["User (human) task, e.g., an Action Center action", "Script task", "Parallel gateway", "Error end event"], answer: 0, why: "User/human tasks create work for people and the instance waits until it is completed." },
      { q: "What does a Maestro process instance represent?", options: ["A robot license", "A published NuGet package", "A Studio project template", "One running or completed execution of a process model with its state and history"], answer: 3, why: "Instances are individual executions that carry variables, state and an execution history for monitoring." },
      { q: "Which capability helps identify bottlenecks across end-to-end processes orchestrated with Maestro?", options: ["Object Repository", "Process analytics / process apps", "Workflow Analyzer", "Robot JS"], answer: 1, why: "Process analytics and process mining apps surface KPIs and bottlenecks for optimization." }
    ]
  },
  "s7-k2": {
    topics: [
      { title: "What UiPath for Coding Agents is", explain: "UiPath for Coding Agents lets AI coding assistants (e.g., GitHub Copilot, Claude Code, Cursor) build and operate UiPath automations. It combines the `uip` command-line interface with packaged skills that teach the coding agent UiPath-specific procedures and conventions." },
      { title: "The uip CLI", explain: "The `uip` CLI exposes UiPath platform operations (authentication, project scaffolding, validation, packaging, publishing, running and inspecting resources) as commands a coding agent can call. Because outputs are machine-readable, the agent can chain commands and verify results instead of guessing.", example: "uip login  ->  scaffold/validate a project  ->  pack/publish  ->  run and inspect the result" },
      { title: "Coding agent skills", explain: "Skills are curated instruction packs (markdown guides, references, templates) the coding agent loads on demand for a domain such as RPA workflows, coded agents, Maestro flows or Orchestrator operations. They ground the agent in correct UiPath patterns, reducing hallucinated APIs and invalid files." },
      { title: "Human oversight of AI-generated automations", explain: "The developer remains accountable: review generated code/workflows, run Workflow Analyzer or validation, execute tests and evaluations, and use source control with pull requests. Treat agent output like any contributor's work before promoting it." },
      { title: "Fitting into the SDLC", explain: "AI-assisted development fits existing practice: projects live in Git, changes go through code review, and CI/CD pipelines pack, test and deploy them. Credentials and tenant access used by the CLI should follow least privilege and never be committed to repos." }
    ],
    resources: [
      { t: "UiPath Studio documentation", u: "https://docs.uipath.com/studio" },
      { t: "UiPath Agents documentation", u: "https://docs.uipath.com/agents" },
      { t: "UiPath Academy", u: "https://academy.uipath.com/" }
    ],
    quiz: [
      { q: "What is the main role of skills in UiPath for Coding Agents?", options: ["They replace Orchestrator queues", "They provide UiPath-specific instructions and references the coding agent loads to work correctly", "They are robot licenses", "They encrypt credentials"], answer: 1, why: "Skills ground the coding agent with domain procedures and conventions so its output is valid." },
      { q: "Why is a CLI such as `uip` well suited to AI coding agents?", options: ["It requires a graphical designer", "It only works offline", "It exposes platform operations as scriptable commands with outputs the agent can verify", "It removes the need for authentication"], answer: 2, why: "Scriptable, machine-readable commands let agents act and check results programmatically." },
      { q: "A coding agent generated a new workflow. What should happen before production deployment?", options: ["Review, validate/analyze, test, and merge via the normal source-control and CI/CD process", "Deploy immediately since AI output is pre-validated", "Delete the tests to speed release", "Email the package to users"], answer: 0, why: "AI-generated assets follow the same quality gates as any human-written change." },
      { q: "Which practice is correct for credentials used by the CLI in pipelines?", options: ["Hardcode them in the project.json", "Commit them to Git for convenience", "Share one admin account for everyone", "Store them as pipeline secrets / use least-privilege external apps"], answer: 3, why: "Secrets belong in secure stores with least-privilege scopes, never in source." },
      { q: "Which tools can typically drive UiPath for Coding Agents?", options: ["Only UiPath Assistant", "General AI coding assistants such as GitHub Copilot or Claude Code", "Only Excel macros", "Only Task Mining"], answer: 1, why: "It is designed so mainstream AI coding agents can build and operate UiPath automations." }
    ]
  },
  "s7-k3": {
    topics: [
      { title: "Why evaluation-driven development", explain: "LLM-based agents are non-deterministic, so correctness must be measured statistically against test data rather than assumed. Evaluation-driven development means defining evaluation sets and success criteria first, then iterating on prompts, tools and context until scores meet the bar." },
      { title: "Evaluation sets", explain: "An evaluation set is a collection of test cases with inputs and expected outputs or behaviors. Good sets include typical, edge, adversarial and previously failing cases; real run traces can be promoted into evaluation cases." },
      { title: "Evaluators", explain: "Evaluators score agent outputs: deterministic ones (exact match, JSON similarity) for structured fields, LLM-as-a-judge for semantic quality, and trajectory evaluators that check whether the agent used the right tools in a sensible order.", example: "Exact match on 'category'; LLM-judge on 'reply quality'; trajectory check that 'LookupCustomer' tool was called." },
      { title: "Iterate and prevent regressions", explain: "After each change to the prompt, model, tools or context, rerun evaluations and compare scores to the baseline. Gate publishing on evaluation thresholds, similar to unit tests in CI, to catch regressions." },
      { title: "Simulation and mocking tools", explain: "During evaluations, tool calls can be simulated/mocked so tests are repeatable and do not touch production systems. This isolates the agent's reasoning from external system variability." }
    ],
    resources: [
      { t: "UiPath Agents documentation", u: "https://docs.uipath.com/agents" },
      { t: "UiPath Academy", u: "https://academy.uipath.com/" }
    ],
    quiz: [
      { q: "Which evaluator is most appropriate to check that an agent returned the correct invoice number?", options: ["LLM-as-a-judge for tone", "Exact match / deterministic comparison", "Trajectory evaluator", "No evaluator is needed"], answer: 1, why: "Structured, single-correct-value fields are best checked deterministically." },
      { q: "What does a trajectory evaluation assess?", options: ["The agent's path: which tools it called and in what order", "Robot CPU usage", "Orchestrator license count", "Network latency"], answer: 0, why: "Trajectory evaluators judge the sequence of reasoning steps and tool calls, not just the final answer." },
      { q: "You changed the agent's system prompt. What should you do next?", options: ["Publish immediately", "Delete the evaluation set", "Increase temperature to 1.0", "Rerun the evaluation set and compare against the baseline"], answer: 3, why: "Re-evaluating after every change detects regressions." },
      { q: "Why mock tools during evaluation runs?", options: ["To make the agent faster in production", "To avoid needing an evaluation set", "To make runs repeatable and avoid side effects on real systems", "To bypass governance policies"], answer: 2, why: "Simulated tools isolate agent logic and protect production systems." },
      { q: "A good evaluation set should include:", options: ["Only the happy path", "Typical, edge-case and adversarial inputs, plus previously observed failures", "Only one test case", "Only production passwords"], answer: 1, why: "Broad coverage, including past failures, gives a realistic measure of quality." }
    ]
  },
  "s7-k4": {
    topics: [
      { title: "Agent traces", explain: "Traces record each agent run step by step: LLM calls, prompts, tool invocations, inputs/outputs, latency and errors. They are the primary tool for debugging why an agent made a decision and can be turned into evaluation cases." },
      { title: "UiPath Insights", explain: "Insights provides dashboards and analytics over Orchestrator, robots, queues, processes and agents, including ROI and performance KPIs. It supports real-time monitoring and custom dashboards for business and operations stakeholders." },
      { title: "Alerts and monitoring", explain: "Orchestrator alerts and Insights alerts notify teams about failed jobs, faulted queue items, SLA breaches or threshold violations via email or integrations. Configure alerts on meaningful thresholds to avoid alert fatigue." },
      { title: "Governance policies", explain: "Automation Ops governance policies enforce rules for Studio, Robot, Assistant and agents, such as allowed activity packages, required Workflow Analyzer rules, or restricted feeds. AI Trust Layer policies control which LLM models and features can be used and how data is handled." },
      { title: "AI Trust Layer and auditing", explain: "The AI Trust Layer governs generative AI usage: model access, PII masking options, and audit logging of LLM calls. Combined with Orchestrator audit logs, it provides accountability for who did what and which AI interactions occurred." }
    ],
    resources: [
      { t: "UiPath Insights documentation", u: "https://docs.uipath.com/insights" },
      { t: "Automation Ops documentation", u: "https://docs.uipath.com/automation-ops" },
      { t: "Orchestrator documentation", u: "https://docs.uipath.com/orchestrator" }
    ],
    quiz: [
      { q: "An agent gave an unexpected answer in production. Where do you look first to see which tools it called and with what inputs?", options: ["Agent run traces", "The license page", "Studio's Activities panel", "The NuGet feed"], answer: 0, why: "Traces capture the step-by-step execution, including tool calls and LLM interactions." },
      { q: "Which service lets you define policies such as restricting which activity packages developers can use?", options: ["Insights", "Test Manager", "Automation Ops governance", "Document Understanding"], answer: 2, why: "Automation Ops governance policies control Studio/Robot/Assistant behavior." },
      { q: "Which component controls which generative AI models may be used and provides audit logging of LLM usage?", options: ["Robot JS", "Object Repository", "Queue triggers", "AI Trust Layer"], answer: 3, why: "The AI Trust Layer governs gen-AI model access, data handling and auditing." },
      { q: "What is the primary purpose of UiPath Insights?", options: ["Designing BPMN diagrams", "Analytics dashboards and KPI monitoring for automations", "Storing credentials", "Building test cases"], answer: 1, why: "Insights provides analytics, dashboards and alerting over automation performance and ROI." },
      { q: "Which practice helps avoid alert fatigue?", options: ["Alert on every log message", "Disable all alerts", "Alert on meaningful thresholds and route to the right owners", "Send all alerts to all users"], answer: 2, why: "Targeted, threshold-based alerts keep signals actionable." }
    ]
  },
  "s7-k5": {
    topics: [
      { title: "Staged rollout", explain: "Promote agents and processes through dev, test and production environments (often separate Orchestrator folders or tenants). Use evaluations and UAT as release gates, and consider limited rollouts before full traffic." },
      { title: "Versioning and rollback", explain: "Packages and agents are versioned; processes in Orchestrator can be pointed back to a previous package version to roll back quickly. Keep release notes and do not overwrite versions so rollback is always possible." },
      { title: "Error handling and resilience", explain: "Design for failure: retries for transient errors, business vs system exception separation, queue item retry policies, and escalation to humans for unresolved cases. Agents should have fallback paths when tools fail or confidence is low." },
      { title: "Incident handling", explain: "When an incident occurs: detect (alerts), triage using logs and traces, contain (pause triggers, stop jobs, disable the agent), fix and verify, then resume and run a post-incident review. In Maestro, failed instances can be inspected and retried once the cause is fixed." },
      { title: "Guardrails in production", explain: "Limit blast radius with least-privilege robot/agent accounts, approval gates for high-impact actions, rate limits, and input/output guardrails. Monitor cost and token usage as well as success rates." }
    ],
    resources: [
      { t: "Orchestrator documentation", u: "https://docs.uipath.com/orchestrator" },
      { t: "UiPath Maestro documentation", u: "https://docs.uipath.com/maestro" }
    ],
    quiz: [
      { q: "A newly deployed version is causing failures. What is the fastest safe remediation?", options: ["Delete the Orchestrator tenant", "Roll the process back to the previous package version", "Rewrite the process in production", "Disable all alerts"], answer: 1, why: "Version rollback restores a known-good state quickly while the issue is investigated." },
      { q: "During an incident, an agent is taking incorrect actions on live records. What is the FIRST priority?", options: ["Contain it by pausing triggers or disabling the agent", "Write the post-mortem", "Add more tools to the agent", "Increase robot count"], answer: 0, why: "Containment limits damage before root-cause analysis and fixing." },
      { q: "Which exception type should typically NOT be retried automatically?", options: ["Application timeout", "Network glitch", "Business rule exception (e.g., invalid data)", "Selector not found due to slow load"], answer: 2, why: "Business exceptions are data/rule problems; retrying won't help, so route them to humans." },
      { q: "Why use least-privilege accounts for production agents and robots?", options: ["To increase speed", "To reduce license cost", "To simplify Studio", "To limit the blast radius if something goes wrong"], answer: 3, why: "Restricting permissions limits damage from errors or misuse." },
      { q: "What should follow resolution of a significant production incident?", options: ["Nothing", "A post-incident review with corrective actions such as new evaluation cases or alerts", "Deleting logs", "Removing human approvals"], answer: 1, why: "Reviews capture lessons and prevent recurrence." }
    ]
  },
  "s8-k0": {
    topics: [
      { title: "Phases of the methodology", explain: "UiPath's implementation methodology flows through discovery/assessment, solution design, build (development), testing (including UAT), deployment, and hypercare before handover to support. Each phase has defined deliverables and quality gates." },
      { title: "Discovery and assessment", explain: "Identify and prioritize opportunities using Automation Hub, Task Mining, Process Mining and stakeholder interviews. Assess feasibility, complexity and benefit, and document the as-is process in a Process Definition Document (PDD)." },
      { title: "Design and build", explain: "The Solution Design Document (SDD) translates the PDD into a technical to-be design: architecture, components, exception handling and environments. Build follows standards such as REFramework or approved templates, reusable libraries and peer code reviews." },
      { title: "Testing", explain: "Testing includes unit/component tests, integration tests, and User Acceptance Testing (UAT) with business owners on representative data. UAT sign-off is the gate for production deployment." },
      { title: "Deployment and hypercare", explain: "Deployment moves packages to production with configured assets, queues and triggers. Hypercare is a period of heightened monitoring and rapid fixes after go-live, ending with formal handover to the operations/support team." }
    ],
    resources: [
      { t: "UiPath Academy", u: "https://academy.uipath.com/" },
      { t: "UiPath Certification", u: "https://www.uipath.com/learning/certification" }
    ],
    quiz: [
      { q: "Which document captures the as-is business process from the business perspective?", options: ["SDD", "PDD", "Release notes", "Runbook"], answer: 1, why: "The Process Definition Document describes the current process and requirements." },
      { q: "What is hypercare?", options: ["A period of intensive monitoring and support right after go-live", "A type of robot license", "The discovery workshop", "A Studio debugging mode"], answer: 0, why: "Hypercare stabilizes the automation after deployment before handover to support." },
      { q: "Which activity formally gates production deployment from the business side?", options: ["Code review", "Workflow Analyzer", "Task Mining", "UAT sign-off"], answer: 3, why: "Business owners validate the solution in UAT and sign off before go-live." },
      { q: "Which tools support the discovery phase?", options: ["Insights only", "Robot JS and Assistant", "Automation Hub, Task Mining and Process Mining", "Test Manager only"], answer: 2, why: "These tools identify, collect and prioritize automation opportunities." },
      { q: "Which phase directly follows solution design?", options: ["Hypercare", "Build/development", "Discovery", "Decommissioning"], answer: 1, why: "After the SDD is approved, developers build the solution." }
    ]
  },
  "s8-k1": {
    topics: [
      { title: "Purpose of the SDD", explain: "The Solution Design Document describes how the automation will be built: to-be process, components, applications, architecture, environments, exception handling and reporting. It is the technical contract between architect, developers and operations." },
      { title: "Typical SDD contents", explain: "Includes process flow, workflow/component breakdown, chosen framework (e.g., REFramework, dispatcher/performer), Orchestrator objects (queues, assets, triggers, folders), credentials approach, logging, error handling and scaling assumptions." },
      { title: "Architecture decisions", explain: "Key decisions include attended vs unattended, UI vs API integration, queue-based vs linear design, where AI/DU/agents fit, and deployment platform. Record each decision with alternatives and rationale (an architecture decision record)." },
      { title: "Exception handling design", explain: "The SDD should classify business exceptions (data/rule violations, handled by business) vs system/application exceptions (technical, retriable). Define retry counts, notifications and manual-handling paths for each." },
      { title: "Non-functional requirements", explain: "Capture volumes, SLAs, peak loads, security/compliance, availability and auditability. These drive robot count, scheduling and infrastructure sizing." }
    ],
    resources: [
      { t: "UiPath Studio documentation", u: "https://docs.uipath.com/studio" },
      { t: "UiPath Academy", u: "https://academy.uipath.com/" }
    ],
    quiz: [
      { q: "Which item belongs in an SDD rather than a PDD?", options: ["Business owner's description of current manual steps", "Breakdown of workflows, queues and assets to be built", "Process screenshots of the as-is", "Business volumes reported by users only"], answer: 1, why: "The SDD documents the technical to-be design including Orchestrator objects." },
      { q: "Splitting a process into a dispatcher that loads queue items and performers that process them mainly enables:", options: ["Scalability and retry at item level", "Fewer logs", "Attended-only execution", "Avoiding Orchestrator"], answer: 0, why: "Queues decouple loading from processing, allowing parallel robots and per-item retries." },
      { q: "An input file has a missing mandatory field. How should this be classified?", options: ["System exception, retry 3 times", "Fatal robot crash", "Business exception routed to business handling", "Ignore and continue silently"], answer: 2, why: "Data/rule violations are business exceptions; retrying won't fix them." },
      { q: "What is the value of recording architecture decisions with alternatives and rationale?", options: ["It replaces testing", "It is required to obtain robot licenses", "It speeds up robot execution", "It makes trade-offs traceable for reviewers and future maintainers"], answer: 3, why: "Decision records explain why choices were made, aiding governance and maintenance." },
      { q: "Which non-functional requirement most directly drives the number of unattended robots?", options: ["Volume and SLA/processing window", "Logo color", "Developer's preferred IDE", "Number of PDD screenshots"], answer: 0, why: "Throughput needed within the SLA window determines robot capacity." }
    ]
  },
  "s8-k2": {
    topics: [
      { title: "Automation Cloud", explain: "UiPath Automation Cloud is the SaaS platform hosted and maintained by UiPath, giving fastest access to new features (agents, Maestro, AI services) with no infrastructure to manage. Regional data residency options and dedicated offerings help meet compliance needs." },
      { title: "Automation Suite", explain: "Automation Suite is the self-hosted, Kubernetes-based deployment of the UiPath platform, run on-premises or in a private cloud (including managed Kubernetes such as AKS/EKS or OpenShift). It suits organizations with strict data, network or regulatory constraints but requires the customer to operate and upgrade the infrastructure." },
      { title: "Standalone deployments", explain: "Standalone products such as standalone Orchestrator on Windows/IIS with SQL Server are a legacy-style option with a smaller footprint. They lack many newer platform services, so new implementations typically choose Automation Cloud or Automation Suite." },
      { title: "Choosing a platform", explain: "Decision factors include data residency and regulation, internet connectivity/air-gapped needs, operational capacity, time-to-value, feature availability and total cost of ownership. Many organizations choose cloud for the control plane while running robots on their own machines." },
      { title: "Robots and hybrid models", explain: "Robots can run on customer-managed machines connecting to Cloud Orchestrator, or on UiPath-managed cloud robots (serverless/VM). This hybrid model keeps execution close to on-prem applications while the platform is SaaS." }
    ],
    resources: [
      { t: "Automation Cloud documentation", u: "https://docs.uipath.com/automation-cloud" },
      { t: "Automation Suite documentation", u: "https://docs.uipath.com/automation-suite" },
      { t: "Orchestrator documentation", u: "https://docs.uipath.com/orchestrator" }
    ],
    quiz: [
      { q: "A bank must keep the entire platform inside its own data center with no SaaS dependency. Which option fits?", options: ["Automation Cloud", "Automation Suite", "UiPath Assistant only", "Community Edition"], answer: 1, why: "Automation Suite is self-hosted, including offline/on-prem deployments." },
      { q: "Which is a key advantage of Automation Cloud?", options: ["Customer manages Kubernetes upgrades", "Requires SQL Server installation", "UiPath manages infrastructure and new features arrive quickly", "Only works air-gapped"], answer: 2, why: "SaaS removes infrastructure operations and offers fastest feature access." },
      { q: "What technology underpins Automation Suite?", options: ["Kubernetes", "Windows IIS only", "Mainframe CICS", "A single desktop install"], answer: 0, why: "Automation Suite runs as containerized services on Kubernetes." },
      { q: "A company uses Automation Cloud but its target apps are only reachable on the internal network. What is a typical solution?", options: ["Move to standalone Orchestrator", "Expose apps publicly", "Abandon automation", "Run robots on internal machines that connect outbound to Cloud Orchestrator"], answer: 3, why: "Hybrid execution keeps robots near on-prem apps while using SaaS orchestration." },
      { q: "Which is a drawback of standalone Orchestrator for new projects?", options: ["It cannot run unattended robots", "It lacks many newer platform services available in Cloud/Suite", "It requires Kubernetes", "It cannot use SQL Server"], answer: 1, why: "Standalone has a narrower service set than the full platform offerings." }
    ]
  },
  "s8-k3": {
    topics: [
      { title: "Robot sizing", explain: "Estimate capacity as total work time (volume x average handling time) divided by the available execution window, plus buffer for exceptions, retries and peaks. Consider application constraints such as single-session licenses that limit parallelism.", example: "2,000 items x 3 min = 100 hours; 10-hour window -> 10 robots + ~20% buffer = 12." },
      { title: "Queues for scale", explain: "Orchestrator queues distribute work items across multiple robots, track status, support priorities, deadlines/SLAs and automatic retries. Queue triggers start jobs automatically when items arrive, scaling robot usage with load." },
      { title: "Workload balancing", explain: "Use machine templates, folders and runtimes so any available robot can pick up jobs. Priorities, SLA-driven queue settings and trigger concurrency limits control how capacity is shared between processes." },
      { title: "High availability", explain: "For self-hosted platforms, HA means multi-node deployments (e.g., multi-node Automation Suite or Orchestrator behind a load balancer) with HA SQL Server and redundant cache. Automation Cloud provides platform HA as part of the service; robot-level resilience comes from multiple machines/robots." },
      { title: "Elastic and cloud robots", explain: "Cloud robots (serverless or VM-based) and elastic robot pools can scale execution capacity up or down with demand, reducing idle infrastructure." }
    ],
    resources: [
      { t: "Orchestrator documentation", u: "https://docs.uipath.com/orchestrator" },
      { t: "Automation Suite documentation", u: "https://docs.uipath.com/automation-suite" }
    ],
    quiz: [
      { q: "1,200 items take 5 minutes each and must finish in a 4-hour window. Minimum robots (no buffer)?", options: ["10", "25", "5", "50"], answer: 1, why: "1,200 x 5 = 6,000 minutes = 100 hours; 100 / 4 = 25 robots." },
      { q: "Which Orchestrator feature automatically starts jobs when new work items arrive?", options: ["Time trigger", "Asset", "Queue trigger", "Credential store"], answer: 2, why: "Queue triggers start processes based on pending queue items." },
      { q: "What does item-level retry in queues provide?", options: ["Failed items can be retried automatically without rerunning the whole batch", "Faster robot logins", "Unlimited licenses", "Automatic code fixes"], answer: 0, why: "Queues track each item and can retry failed ones individually." },
      { q: "In a self-hosted Orchestrator, which is required for high availability?", options: ["A single server with more RAM", "Studio on every node", "Disabling logging", "Multiple nodes behind a load balancer with HA database and cache"], answer: 3, why: "Redundant nodes plus HA dependencies remove single points of failure." },
      { q: "Which factor can limit parallel robot execution regardless of robot count?", options: ["Queue item priority", "Target application constraints such as concurrent session limits", "Number of log levels", "Studio theme"], answer: 1, why: "Application or license constraints can cap concurrency." }
    ]
  },
  "s8-k4": {
    topics: [
      { title: "Credential management", explain: "Never hardcode credentials; store them as Orchestrator credential assets or in an external credential store (e.g., CyberArk, Azure Key Vault, HashiCorp Vault) integrated with Orchestrator. Retrieve them at runtime with Get Credential and keep passwords as SecureString." },
      { title: "Role-based access control", explain: "Orchestrator uses tenant- and folder-level roles assigned to users, groups and robot accounts. Apply least privilege, use modern folders to isolate environments/business units, and prefer directory groups for assignment." },
      { title: "Identity", explain: "Integrate with enterprise identity (Microsoft Entra ID / Azure AD, SAML, or Active Directory) for SSO and centralized user lifecycle. Use robot accounts for unattended work and external applications (OAuth client credentials) for API/CI-CD access instead of personal accounts." },
      { title: "Network considerations", explain: "Robots communicate outbound over HTTPS to Orchestrator; firewall allowlisting, proxies and TLS must be configured. IP restriction and private connectivity options can further limit access to the platform." },
      { title: "Data protection and audit", explain: "Avoid logging sensitive data, use Protected logging options/ masking where available, and encrypt data at rest and in transit. Orchestrator audit logs and the AI Trust Layer support compliance reviews." }
    ],
    resources: [
      { t: "Orchestrator documentation", u: "https://docs.uipath.com/orchestrator" },
      { t: "Automation Cloud documentation", u: "https://docs.uipath.com/automation-cloud" }
    ],
    quiz: [
      { q: "Where should an unattended robot's application password be stored?", options: ["In a Config.xlsx file", "In a credential asset or external credential store", "Hardcoded in an Assign activity", "In the project README"], answer: 1, why: "Credential assets/vaults secure secrets and allow rotation without code changes." },
      { q: "A CI/CD pipeline needs to deploy packages via Orchestrator APIs. What identity should it use?", options: ["An external application with scoped OAuth access", "The architect's personal account", "A shared admin password", "An attended robot"], answer: 0, why: "External apps with limited scopes provide auditable, least-privilege API access." },
      { q: "Which data type should hold a password retrieved at runtime?", options: ["String", "Int32", "DataTable", "SecureString"], answer: 3, why: "SecureString limits exposure of the password in memory and logs." },
      { q: "What is the best way to separate access between Finance and HR automations in Orchestrator?", options: ["Use one folder with all users as admins", "Separate tenants for every process", "Separate folders with role assignments per group", "Disable RBAC"], answer: 2, why: "Folders with role assignments isolate resources while keeping administration manageable." },
      { q: "Robots connect to Orchestrator primarily via:", options: ["Inbound RDP from Orchestrator", "Outbound HTTPS", "FTP", "SMB shares"], answer: 1, why: "Robots initiate outbound HTTPS connections, simplifying firewall rules." }
    ]
  },
  "s8-k5": {
    topics: [
      { title: "Libraries and templates", explain: "Package reusable logic (login, navigation, common business functions) as Studio Library projects published to a feed and consumed as dependencies. Use project templates (e.g., REFramework-based) to standardize structure for new projects." },
      { title: "Object Repository and snippets", explain: "The Object Repository stores UI descriptors for applications so selectors are defined once and shared via UI libraries. When an app changes, update the library rather than every workflow." },
      { title: "Versioning reusable components", explain: "Libraries follow semantic versioning; consumers pin versions and upgrade deliberately. Breaking changes require a major version and communication to dependent teams." },
      { title: "CoE standards", explain: "The Center of Excellence defines naming conventions, coding standards, logging and exception patterns, documentation and governance policies. Standards are enforced with Workflow Analyzer rules and Automation Ops policies." },
      { title: "Code reviews", explain: "Peer reviews check adherence to standards, maintainability, error handling, security (no hardcoded secrets) and performance. Combine automated checks (Workflow Analyzer in CI) with human review via pull requests." }
    ],
    resources: [
      { t: "UiPath Studio documentation", u: "https://docs.uipath.com/studio" },
      { t: "Automation Ops documentation", u: "https://docs.uipath.com/automation-ops" }
    ],
    quiz: [
      { q: "Ten processes log in to the same SAP system. What is the best reuse approach?", options: ["Copy-paste the login workflow into each project", "Create a shared library with the login component and publish it", "Use a different login for each", "Put the login in an Orchestrator asset"], answer: 1, why: "Libraries centralize reusable logic and simplify maintenance." },
      { q: "How can the CoE automatically enforce naming and best-practice rules across developers?", options: ["Workflow Analyzer rules enforced through Automation Ops governance policies", "Email reminders", "Robot logs", "Queue SLAs"], answer: 0, why: "Governance policies can enforce Workflow Analyzer rule sets in Studio and pipelines." },
      { q: "A library change removes an argument used by consumers. How should it be versioned?", options: ["Patch version", "No version change", "Major version with communication to consumers", "Overwrite the existing version"], answer: 2, why: "Breaking changes warrant a major version bump so consumers upgrade deliberately." },
      { q: "What is the benefit of the Object Repository in UI libraries?", options: ["Encrypts credentials", "Schedules jobs", "Generates PDDs", "Defines UI elements once so selector changes are fixed in one place"], answer: 3, why: "Centralized descriptors improve resilience and maintainability." },
      { q: "Which item is a typical code review finding to reject?", options: ["Hardcoded password in a workflow", "Descriptive activity names", "Try Catch around unstable steps", "Use of config file for settings"], answer: 0, why: "Hardcoded secrets violate security standards." }
    ]
  },
  "s8-k6": {
    topics: [
      { title: "UiPath CLI", explain: "The UiPath CLI (uipcli) packs projects, runs Workflow Analyzer, deploys packages to Orchestrator, and runs tests from pipelines. It authenticates with Orchestrator, typically via an external application.", example: "uipcli package pack <project.json> -o <outputDir>; uipcli package deploy ...; uipcli test run ..." },
      { title: "CI/CD integrations", explain: "UiPath provides extensions/plugins for Azure DevOps and Jenkins, and GitHub Actions or other tools can call the CLI. A typical pipeline: checkout -> analyze -> pack -> run tests -> deploy to test -> approval -> deploy to production." },
      { title: "Environments", explain: "Separate Dev, Test/UAT and Prod using different Orchestrator folders or tenants with their own assets, queues and credentials. Code stays the same across environments; configuration differs via assets." },
      { title: "Source control and branching", explain: "Studio integrates with Git (and TFS/SVN). Use branches and pull requests, protect main, and trigger builds on merge. Version numbers should be generated by the pipeline for traceability." },
      { title: "Release management", explain: "Promote the same built artifact through environments with approval gates; do not rebuild per environment. Automation Ops pipelines can also orchestrate build and deploy from Git sources, and rollback is done by redeploying the previous version." }
    ],
    resources: [
      { t: "CI/CD Integrations documentation", u: "https://docs.uipath.com/cicd-integrations" },
      { t: "Automation Ops documentation", u: "https://docs.uipath.com/automation-ops" }
    ],
    quiz: [
      { q: "Which tool is used in pipelines to pack and deploy UiPath projects?", options: ["UiPath Assistant", "UiPath CLI", "Task Capture", "Insights"], answer: 1, why: "The UiPath CLI provides pack, analyze, deploy and test commands for CI/CD." },
      { q: "Best practice for promoting a release from Test to Prod?", options: ["Rebuild the package from source for Prod", "Edit the package in Prod", "Deploy the same tested artifact after approval", "Copy the Studio project folder"], answer: 2, why: "Promoting the identical artifact ensures what was tested is what runs in production." },
      { q: "How should environment-specific values like URLs differ between Test and Prod?", options: ["Through Orchestrator assets per environment/folder", "Different code branches per environment", "Hardcoded in workflows", "Through robot names"], answer: 0, why: "Assets externalize configuration so code is identical across environments." },
      { q: "Which pipeline step should run BEFORE deployment to catch standards violations?", options: ["Hypercare", "UAT sign-off", "License allocation", "Workflow Analyzer"], answer: 3, why: "Static analysis gates quality early in the pipeline." },
      { q: "Which CI/CD platforms have official UiPath integrations?", options: ["Only Excel", "Azure DevOps and Jenkins (with GitHub Actions also supported via the CLI)", "Only Task Mining", "None"], answer: 1, why: "UiPath offers Azure DevOps and Jenkins extensions and a CLI usable from GitHub and other tools." }
    ]
  },
  "s8-k7": {
    topics: [
      { title: "Document Understanding in architecture", explain: "Document Understanding (and IXP) handles classification, extraction and validation of documents using ML models and generative extractors. Architect a pipeline with confidence thresholds and Validation Station/Action Center for human review of low-confidence fields." },
      { title: "AI and agents", explain: "Agents add reasoning over unstructured data and can call tools (processes, APIs, connectors). Position them where judgment is needed, bounded by guardrails, with Maestro orchestrating end-to-end flows and the AI Trust Layer governing model use." },
      { title: "APIs and Integration Service", explain: "Integration Service offers prebuilt connectors with managed authentication and event triggers, while API workflows and HTTP activities handle custom APIs. API-first integration improves speed and reliability versus UI automation." },
      { title: "Context grounding and data", explain: "Context Grounding indexes enterprise knowledge (documents, storage buckets, connectors) so agents and gen-AI activities answer from approved sources. Consider data residency, access permissions and freshness of indexes." },
      { title: "Enterprise considerations", explain: "Assess security, compliance, cost (AI units/tokens), latency, monitoring and fallback paths. Expose automations to other systems through Orchestrator APIs, webhooks or triggers so they integrate into enterprise event flows." }
    ],
    resources: [
      { t: "UiPath Agents documentation", u: "https://docs.uipath.com/agents" },
      { t: "UiPath Maestro documentation", u: "https://docs.uipath.com/maestro" },
      { t: "Orchestrator documentation", u: "https://docs.uipath.com/orchestrator" }
    ],
    quiz: [
      { q: "Extracted invoice fields have low confidence. What should the architecture do?", options: ["Post them anyway", "Route to human validation (Validation Station / Action Center)", "Delete the document", "Retry extraction forever"], answer: 1, why: "Human validation of low-confidence fields maintains accuracy and can provide training feedback." },
      { q: "What is the main benefit of Integration Service connectors?", options: ["Prebuilt API integrations with managed authentication and triggers", "They replace Orchestrator", "They are UI selectors", "They provide robot licenses"], answer: 0, why: "Connectors simplify API integration and support event-based triggers." },
      { q: "Which capability lets agents answer using a company's own policy documents?", options: ["Workflow Analyzer", "Queue triggers", "Context Grounding", "Robot JS"], answer: 2, why: "Context Grounding indexes enterprise data for retrieval-augmented responses." },
      { q: "How can an external system start a UiPath automation in response to its own events?", options: ["Only by email", "Manual start in Assistant only", "By editing the package", "Via Orchestrator APIs, Integration Service triggers or webhooks"], answer: 3, why: "API- and event-based triggers integrate automations into enterprise flows." },
      { q: "Which component governs which LLMs can be used across the organization?", options: ["AI Trust Layer", "Object Repository", "Test Manager", "Task Capture"], answer: 0, why: "The AI Trust Layer controls model access and gen-AI governance." }
    ]
  },
  "s9-k0": {
    topics: [
      { title: "Test Manager overview", explain: "Test Manager is UiPath's test management application (part of Test Cloud) for planning, organizing and reporting on testing. It manages requirements, test cases, test sets, executions and results with traceability." },
      { title: "Requirements and traceability", explain: "Requirements capture what must be tested and are linked to test cases, giving coverage reports. Integrations with ALM tools such as Jira or Azure DevOps can sync requirements and defects." },
      { title: "Test cases", explain: "Test cases can be manual (steps) or automated, where they are linked to Studio test cases published to Orchestrator. Test Manager shows which cases are automated and their latest results." },
      { title: "Test sets and executions", explain: "Test sets group test cases for execution (e.g., regression or smoke). They can run manually, automated through Orchestrator robots, or on a schedule, producing test executions with per-case results." },
      { title: "Results and defects", explain: "Execution results include status, logs, screenshots and attachments. Failed results can be used to create defects in connected tools, and dashboards report pass rates and coverage." }
    ],
    resources: [
      { t: "Test Manager documentation", u: "https://docs.uipath.com/test-manager" },
      { t: "Test Suite documentation", u: "https://docs.uipath.com/test-suite" }
    ],
    quiz: [
      { q: "How is requirement coverage measured in Test Manager?", options: ["By counting robots", "By linking test cases to requirements", "By Orchestrator queue size", "By Studio theme"], answer: 1, why: "Linking requirements to test cases provides traceability and coverage reports." },
      { q: "What is a test set?", options: ["A group of test cases executed together", "A robot license", "A Studio activity", "A requirement document"], answer: 0, why: "Test sets organize test cases for execution such as regression runs." },
      { q: "How does an automated test case in Test Manager get executed?", options: ["It runs inside Test Manager's browser only", "By emailing the tester", "Via its linked Studio test case published to Orchestrator and run by robots", "It cannot be executed"], answer: 2, why: "Automated test cases are linked to published Studio test cases executed by robots." },
      { q: "A test fails. What Test Manager capability helps track the fix?", options: ["Deleting the result", "Changing the requirement", "Disabling the test set", "Creating a defect in a connected tool like Jira"], answer: 3, why: "Defect integration links failures to tracked issues." },
      { q: "Test Manager is part of which UiPath offering?", options: ["Test Cloud / Test Suite", "Process Mining", "Communications Mining", "Assistant"], answer: 0, why: "Test Manager is a component of UiPath's testing offering (Test Cloud/Test Suite)." }
    ]
  },
  "s9-k1": {
    topics: [
      { title: "Test Automation projects", explain: "Studio offers a Test Automation project type designed for test cases, with test-specific activities, mocking and Test Explorer. Process projects can also contain test cases to test their own workflows." },
      { title: "Test case structure", explain: "Test cases follow Given-When-Then: set up preconditions, perform the action, then verify the expected result. Each test case should be independent and leave the system in a known state." },
      { title: "UI test automation", explain: "UI tests use modern UI activities and the Object Repository for resilient selectors across web, desktop and SAP apps. Verification activities with screenshots document results." },
      { title: "API test automation", explain: "API tests call endpoints with HTTP Request activities or Integration Service connectors, then verify status codes, headers and response bodies (e.g., deserialized JSON). API tests are faster and more stable than UI tests and suit service-layer validation." },
      { title: "Running and reviewing locally", explain: "Use Test Explorer to run, filter and review test results and activity coverage in Studio. Publish the project so test cases appear in Orchestrator and Test Manager." }
    ],
    resources: [
      { t: "UiPath Studio documentation", u: "https://docs.uipath.com/studio" },
      { t: "Test Suite documentation", u: "https://docs.uipath.com/test-suite" }
    ],
    quiz: [
      { q: "Which pattern structures a UiPath test case?", options: ["Dispatcher-Performer", "Given-When-Then", "Init-Process-End", "Try-Catch-Finally"], answer: 1, why: "Test cases use Given (setup), When (action), Then (verification)." },
      { q: "Which Studio panel shows test results and activity coverage?", options: ["Test Explorer", "Snippets", "Data Manager only", "Output panel only"], answer: 0, why: "Test Explorer runs tests and displays results and coverage." },
      { q: "Why prefer API tests for service-layer validation?", options: ["They require screenshots", "They need more robots", "They are faster and less brittle than UI tests", "They cannot be automated"], answer: 2, why: "API tests avoid UI fragility and execute quickly." },
      { q: "What improves UI test resilience to application UI changes?", options: ["Hardcoded click coordinates", "Long fixed delays", "Disabling verification", "Object Repository descriptors shared across tests"], answer: 3, why: "Centralized, reliable descriptors reduce maintenance when UIs change." },
      { q: "What must happen for Studio test cases to be available in Test Manager?", options: ["Publish the project to Orchestrator", "Print them", "Convert to a library", "Export as XAML zip by email"], answer: 0, why: "Published test cases become available for linking and execution." }
    ]
  },
  "s9-k2": {
    topics: [
      { title: "Data-driven testing", explain: "Data-driven test cases run the same logic with multiple data variations imported from Excel/CSV/JSON or generated test data. Each variation becomes a separate execution result, increasing coverage without duplicating test logic." },
      { title: "Test data sources", explain: "Data can come from files attached to the test case, Orchestrator Test Data Queues, or Data Fabric entities. Test data queues are useful when data should be consumed once across parallel runs." },
      { title: "Generating test data", explain: "Studio can generate data variations (including with AI assistance) and functions such as random values. Synthetic data avoids using sensitive production data." },
      { title: "Mock testing", explain: "Mock testing in Studio creates a mock copy of a workflow where selected activities are surrounded by a mock so external dependencies (emails, APIs, databases) are replaced by controlled behavior. This lets you test logic without side effects.", example: "Right-click a workflow > Mock workflow under test; then surround 'Send Email' with a mock that only logs." },
      { title: "Isolation and repeatability", explain: "Mocks and controlled data make tests deterministic and repeatable. Reset or clean up test data after runs so subsequent executions start from a known state." }
    ],
    resources: [
      { t: "UiPath Studio documentation", u: "https://docs.uipath.com/studio" },
      { t: "Test Suite documentation", u: "https://docs.uipath.com/test-suite" }
    ],
    quiz: [
      { q: "You need to run the same login test with 20 username/password combinations. What should you use?", options: ["20 copies of the test case", "A data-driven test case with imported test data", "A parallel gateway", "A queue trigger"], answer: 1, why: "Data-driven tests reuse one logic block across many data variations." },
      { q: "Which Orchestrator feature lets parallel test runs consume unique test data items?", options: ["Assets", "Storage buckets only", "Test Data Queues", "Libraries"], answer: 2, why: "Test data queues provide items that can be consumed once across executions." },
      { q: "What is the purpose of mock testing?", options: ["Replace external dependencies with controlled behavior to test logic in isolation", "Increase production robot count", "Encrypt credentials", "Generate PDDs"], answer: 0, why: "Mocks isolate the workflow from side effects and external variability." },
      { q: "Why prefer synthetic test data over production data?", options: ["It is required by Orchestrator", "It runs faster on robots", "It removes the need for verification", "It avoids exposing sensitive data and can target edge cases"], answer: 3, why: "Synthetic data protects privacy and allows deliberate coverage of edge cases." },
      { q: "In data-driven tests, how are results reported?", options: ["Only one result for the whole set", "A result per data variation", "No results are stored", "Only in email"], answer: 1, why: "Each data variation produces its own execution result." }
    ]
  },
  "s9-k3": {
    topics: [
      { title: "Verification activities", explain: "Testing activities such as Verify Expression, Verify Expression With Operator, Verify Control Attribute and Verify Range assert expected outcomes. They record pass/fail in results and can take screenshots, without necessarily stopping the test.", example: "Verify Expression With Operator: FirstExpression = totalAmount, Operator = Equality, SecondExpression = 150" },
      { title: "Reusable test components", explain: "Put common steps (login, navigation, setup/teardown) into shared workflows or test libraries consumed by multiple test projects. This reduces duplication and maintenance cost." },
      { title: "Object Repository reuse", explain: "UI libraries with Object Repository descriptors can be shared between process and test projects, ensuring tests and automations use the same UI definitions." },
      { title: "Setup and cleanup", explain: "Use consistent setup (preconditions) and cleanup (reset state, close apps) components. Test frameworks and templates can encapsulate this pattern." },
      { title: "Continue on failure and reporting", explain: "Verification activities let you continue after a failed assertion to collect multiple findings in one run. Meaningful output messages make results easy to interpret in Test Manager." }
    ],
    resources: [
      { t: "UiPath Studio documentation", u: "https://docs.uipath.com/studio" },
      { t: "Test Manager documentation", u: "https://docs.uipath.com/test-manager" }
    ],
    quiz: [
      { q: "Which activity checks that a value is between two bounds?", options: ["Verify Range", "Log Message", "Assign", "Invoke Code"], answer: 0, why: "Verify Range asserts that an expression is within (or outside) a range." },
      { q: "Which activity verifies a UI element property such as its text or enabled state?", options: ["Verify Expression", "Verify Control Attribute", "Get Credential", "Add Queue Item"], answer: 1, why: "Verify Control Attribute reads and asserts a UI element's attribute." },
      { q: "What is the main benefit of placing login steps in a shared test library?", options: ["Faster licenses", "Encrypted logs", "Reuse and single-point maintenance across tests", "Avoiding publishing"], answer: 2, why: "Reusable components reduce duplication and maintenance effort." },
      { q: "Why might you configure a verification to continue on failure?", options: ["To hide failures", "To make tests pass", "To skip reporting", "To collect multiple assertion results in one run"], answer: 3, why: "Continuing lets the test report all failing checks rather than stopping at the first." },
      { q: "How can process and test projects share the same UI definitions?", options: ["Through a UI library with Object Repository descriptors", "By copying selectors manually", "Through Orchestrator queues", "It is not possible"], answer: 0, why: "Shared UI libraries keep descriptors consistent across projects." }
    ]
  },
  "s9-k4": {
    topics: [
      { title: "AI across the test lifecycle", explain: "UiPath Test Cloud applies AI (Autopilot and testing agents) across planning, design, automation, execution and analysis. Examples include assessing requirements quality, generating manual test cases from requirements, and generating test data." },
      { title: "Generating tests", explain: "AI can draft manual test steps from requirements and help convert manual tests or natural language into automated test cases in Studio. Testers review and refine generated content before use." },
      { title: "Self-healing and resilience", explain: "AI-driven UI automation (e.g., Healing Agent and resilient targeting) can recover from minor UI changes during execution and suggest fixes, reducing flaky failures and maintenance." },
      { title: "Result analysis", explain: "AI can summarize test execution results, cluster failures, and suggest likely root causes, helping teams triage large regression runs faster." },
      { title: "Testing agentic automations", explain: "Agents themselves require evaluation: evaluation sets, evaluators and traces measure agent quality. Combine conventional tests for deterministic parts with evaluations for AI behavior." }
    ],
    resources: [
      { t: "Test Manager documentation", u: "https://docs.uipath.com/test-manager" },
      { t: "Test Suite documentation", u: "https://docs.uipath.com/test-suite" },
      { t: "UiPath Agents documentation", u: "https://docs.uipath.com/agents" }
    ],
    quiz: [
      { q: "Which AI capability helps at the start of the test lifecycle?", options: ["Assessing requirement quality and generating test cases from requirements", "Rotating credentials", "Allocating licenses", "Archiving logs"], answer: 0, why: "AI can evaluate requirements and draft test cases early in the lifecycle." },
      { q: "What is the main goal of self-healing UI automation?", options: ["Increase test data volume", "Recover from minor UI changes and reduce flaky failures", "Skip verifications", "Remove the need for Orchestrator"], answer: 1, why: "Healing reduces failures caused by small UI changes." },
      { q: "After AI generates test cases, what should testers do?", options: ["Execute in production without review", "Delete requirements", "Review and refine them before use", "Disable reporting"], answer: 2, why: "Human review ensures generated tests are correct and relevant." },
      { q: "How should the non-deterministic behavior of an AI agent be tested?", options: ["Only with a single UI test", "It cannot be tested", "With exact screenshots", "With evaluation sets, evaluators and traces"], answer: 3, why: "Evaluations measure agent quality statistically across many cases." },
      { q: "How can AI assist after a large regression run?", options: ["Summarizing results and grouping failures with likely causes", "Increasing robot count automatically", "Rewriting requirements", "Removing failed tests"], answer: 0, why: "AI-driven analysis speeds triage of many results." }
    ]
  },
  "s9-k5": {
    topics: [
      { title: "Executing test sets", explain: "Test sets can be run from Test Manager or Orchestrator Testing, using robots in a folder that has the published test package. Executions produce results visible in both Orchestrator and Test Manager." },
      { title: "Scheduling", explain: "Test schedules in Orchestrator (or Test Manager) run test sets at defined times, e.g., nightly regression. Choose execution targets and robots so scheduled tests don't compete with production workloads." },
      { title: "Parallel execution", explain: "Running test cases across multiple robots in parallel shortens feedback time. Ensure tests are independent and use unique test data so parallel runs don't conflict." },
      { title: "CI/CD integration", explain: "The UiPath CLI and Azure DevOps/Jenkins integrations can run test sets after deployment and fail the pipeline if tests fail. Results can be published in JUnit format for the CI tool's reports.", example: "uipcli test run <orchestratorUrl> <tenant> --testset \"Regression\" --out junit --result_path results.xml" },
      { title: "Quality gates", explain: "Use test pass thresholds as gates before promoting to the next environment. Track trends and flaky tests over time to maintain trust in the suite." }
    ],
    resources: [
      { t: "CI/CD Integrations documentation", u: "https://docs.uipath.com/cicd-integrations" },
      { t: "Orchestrator documentation", u: "https://docs.uipath.com/orchestrator" },
      { t: "Test Manager documentation", u: "https://docs.uipath.com/test-manager" }
    ],
    quiz: [
      { q: "How can a nightly regression test set be executed automatically?", options: ["A test schedule in Orchestrator", "A queue item", "An asset", "A Studio snippet"], answer: 0, why: "Test schedules run test sets at defined times." },
      { q: "A pipeline must stop deployment to production if regression tests fail. What should it do?", options: ["Ignore test results", "Run the test set via the UiPath CLI and fail the stage on test failures", "Email results manually", "Deploy first and test later"], answer: 1, why: "Using tests as a pipeline gate blocks bad releases." },
      { q: "Which output format lets CI tools like Azure DevOps or Jenkins display UiPath test results?", options: ["XAML", "NUPKG", "JUnit XML", "PDF"], answer: 2, why: "CI servers natively parse JUnit results for test reporting." },
      { q: "What is required for parallel test execution to be reliable?", options: ["Shared mutable test data", "A single robot", "Disabled verifications", "Independent tests with unique data"], answer: 3, why: "Independence prevents interference between concurrent runs." },
      { q: "Where must the test package be for robots to run its test sets?", options: ["Only on the developer's desktop", "Published to Orchestrator and available in the target folder", "In Test Manager attachments", "In an email"], answer: 1, why: "Robots execute published test packages from Orchestrator folders." }
    ]
  }
});
