window.CONTENT = window.CONTENT || {};
Object.assign(window.CONTENT, {
  "s4-k0": {
    topics: [
      { title: "The DU framework pipeline", explain: "Document Understanding processes documents in a fixed sequence: define a taxonomy, digitize (OCR), classify, extract, validate (human-in-the-loop), and export. Each stage is implemented by dedicated activities from the IntelligentOCR / Document Understanding activity packages, so you can swap individual components without redesigning the workflow.", example: "Load Taxonomy -> Digitize Document -> Classify Document Scope -> Data Extraction Scope -> Present Validation Station -> Export Extraction Results" },
      { title: "Taxonomy", explain: "The taxonomy is the schema of the solution: document groups, categories, document types and the fields (with data types such as Text, Number, Date, Name, Address, Set, Boolean, Table) to extract from each type. It is created with the Taxonomy Manager in classic projects or defined inside a modern DU project, and every classifier and extractor maps its output to taxonomy document types and fields." },
      { title: "Digitization", explain: "Digitize Document converts a file (PDF, image) into machine-readable text plus a Document Object Model (DOM) that stores word positions and layout. It requires an OCR engine (e.g., UiPath Document OCR) for scanned content; native PDFs can provide text directly. The text and DOM outputs are inputs to all subsequent classification and extraction steps.", example: "Digitize Document -> outputs DocumentText (String) and DocumentObjectModel" },
      { title: "Classification and extraction scopes", explain: "Classify Document Scope runs one or more classifiers in a configurable priority/fallback order and returns ClassificationResults. Data Extraction Scope runs one or more extractors per document type and per field, with per-field minimum confidence thresholds, producing an ExtractionResult that maps values to taxonomy fields." },
      { title: "Validation and export", explain: "Validation lets a human confirm or correct classification and extraction results, either attended (Present Validation Station) or unattended through Action Center validation tasks. Export Extraction Results then converts the validated ExtractionResult into a DataSet (one table per field group/table) that downstream automation can consume.", example: "Export Extraction Results -> DataSet; access simple fields via dataSet.Tables(0)" }
    ],
    resources: [
      { t: "Document Understanding documentation", u: "https://docs.uipath.com/document-understanding" },
      { t: "UiPath Academy", u: "https://academy.uipath.com/" }
    ],
    quiz: [
      { q: "Which is the correct order of stages in the Document Understanding framework?", options: ["Digitize, Taxonomy, Extract, Classify, Validate, Export", "Taxonomy, Digitize, Classify, Extract, Validate, Export", "Classify, Digitize, Extract, Taxonomy, Export, Validate", "Taxonomy, Classify, Digitize, Validate, Extract, Export"], answer: 1, why: "The taxonomy is defined first, then the document is digitized, classified, extracted, validated and finally exported." },
      { q: "What does the Digitize Document activity output besides the document text?", options: ["An ExtractionResult", "A ClassificationResult array", "A Document Object Model (DOM)", "A DataSet"], answer: 2, why: "Digitize Document produces the text and a DOM containing layout and word position information used by later stages." },
      { q: "In the taxonomy, what does a document type contain?", options: ["The fields to be extracted and their data types", "The OCR engine configuration", "The list of validators", "The ML skill endpoint"], answer: 0, why: "Document types define the fields (and their data types) that extractors fill." },
      { q: "Which activity converts a validated ExtractionResult into a DataSet?", options: ["Data Extraction Scope", "Present Validation Station", "Load Taxonomy", "Export Extraction Results"], answer: 3, why: "Export Extraction Results transforms the ExtractionResult into a DataSet for downstream processing." },
      { q: "A scanned image-only PDF must be processed. What is required at the digitization step?", options: ["A regex extractor", "An OCR engine", "A Keyword Based Classifier", "An Action Center catalog"], answer: 1, why: "Scanned documents contain no native text, so an OCR engine is needed to digitize them." }
    ]
  },
  "s4-k1": {
    topics: [
      { title: "Classifier types", explain: "Common classifiers include the Keyword Based Classifier (keyword sets per document type), Intelligent Keyword Classifier (learns word vectors from samples), ML Classifier (trained ML model), and generative classification that uses an LLM with type descriptions. Multiple classifiers can be combined in Classify Document Scope with per-type enablement and confidence thresholds." },
      { title: "Extractor types", explain: "The Regex Based Extractor uses regular expressions for predictable patterns, the Form Extractor uses templates for fixed-layout forms, the ML Extractor uses pre-trained or custom-trained models (e.g., invoices, receipts), and generative extraction uses LLM prompts per field. Choose based on layout variability, volume, and accuracy needs.", example: "Regex Based Extractor field: InvoiceNo -> INV-\\d{6}" },
      { title: "Structured vs. semi-structured vs. unstructured", explain: "Structured documents (fixed forms) suit template/form extractors; semi-structured documents (invoices, purchase orders) with varying layouts suit ML extractors; unstructured text (letters, contracts) often suits generative extractors. Matching extractor type to document structure is a frequent exam theme." },
      { title: "Combining extractors and fallback", explain: "In Data Extraction Scope you can configure several extractors and, per field, choose which extractors are enabled and their minimum confidence. Extractors are evaluated in order; if the first returns no value or a value below threshold, the next one is used as fallback." },
      { title: "Generative classification and extraction", explain: "Generative extractors and classifiers rely on LLMs through the AI Trust Layer and are configured with natural-language prompts or field descriptions instead of training data. They are fast to set up for low-volume or highly variable documents, but confidence and cost should be evaluated, and human validation remains important." }
    ],
    resources: [
      { t: "Document Understanding documentation", u: "https://docs.uipath.com/document-understanding" }
    ],
    quiz: [
      { q: "Which extractor is best for a fixed-layout government form that never changes?", options: ["Generative extractor", "Form Extractor", "ML Extractor trained on invoices", "Intelligent Keyword Classifier"], answer: 1, why: "Form (template-based) extraction is ideal for fixed-layout structured documents." },
      { q: "Invoices from hundreds of vendors with varying layouts should be processed at high volume. Which extractor is most appropriate?", options: ["Regex Based Extractor", "Form Extractor", "ML Extractor", "Keyword Based Classifier"], answer: 2, why: "ML extractors generalize across varying layouts of semi-structured documents like invoices." },
      { q: "How does extractor fallback work in Data Extraction Scope?", options: ["All extractors run and their results are averaged", "Only the last extractor in the list is used", "The extractor with the lowest cost is chosen", "If a field is not returned above the minimum confidence by one extractor, the next enabled extractor is used"], answer: 3, why: "Extractors are tried in order per field, falling back when a value is missing or below threshold." },
      { q: "Which classifier requires only lists of words/phrases per document type?", options: ["Keyword Based Classifier", "ML Classifier", "Generative Classifier", "Form Extractor"], answer: 0, why: "The Keyword Based Classifier classifies using configured keyword sets per type." },
      { q: "What is a key advantage of generative extractors?", options: ["They never require validation", "They need no training data and are configured with prompts", "They run fully offline without any LLM", "They are always cheaper than regex"], answer: 1, why: "Generative extractors use LLM prompts, so they work without labeled training data." }
    ]
  },
  "s4-k2": {
    topics: [
      { title: "Purpose of validation", explain: "Validation is the human-in-the-loop step where a person confirms or corrects classification and extraction results. It ensures data quality for low-confidence or business-critical fields and produces corrected data that can also be used to retrain models." },
      { title: "Attended validation: Present Validation Station", explain: "Present Validation Station opens the Validation Station UI on the robot's machine, showing the document next to extracted fields. It suits attended scenarios where the user is present and blocks the workflow until the user submits." },
      { title: "Unattended validation with Action Center", explain: "For unattended robots, use Create Document Validation Action (or the newer validation task activities) to create a task in Action Center, then Wait for Document Validation Action and Resume to suspend the job until a human completes it. The process must be an Orchestration Process (long-running) with persistence enabled.", example: "Create Document Validation Action -> Wait for Document Validation Action and Resume" },
      { title: "Classification validation", explain: "Classification Station (attended) or document classification actions in Action Center let users confirm or correct document types and split multi-document files before extraction." },
      { title: "Task assignment and storage", explain: "Validation tasks require a storage bucket in Orchestrator to hold the document and data, and are assigned to users or groups in an Action Center catalog. Proper folder permissions and catalogs control who can see and complete tasks." }
    ],
    resources: [
      { t: "Action Center documentation", u: "https://docs.uipath.com/action-center" },
      { t: "Document Understanding documentation", u: "https://docs.uipath.com/document-understanding" }
    ],
    quiz: [
      { q: "An unattended robot must send extracted data to a human for review without blocking the robot. What should you use?", options: ["Present Validation Station", "Message Box", "Create Document Validation Action with Wait for Document Validation Action and Resume", "Classification Station"], answer: 2, why: "Action Center validation tasks with wait-and-resume let unattended processes suspend while humans validate." },
      { q: "Which project setting is required to use Wait for ... and Resume activities?", options: ["Supports Persistence (Orchestration Process)", "Windows - Legacy compatibility", "Enable PiP", "Global exception handler"], answer: 0, why: "Persistence activities require a long-running Orchestration Process with persistence support." },
      { q: "What Orchestrator resource stores documents for Action Center validation tasks?", options: ["Queue", "Asset", "Storage bucket", "Trigger"], answer: 2, why: "Document validation actions store document and extraction data in a storage bucket." },
      { q: "Which tool lets a user correct document types and split pages in attended mode?", options: ["Validation Station", "Taxonomy Manager", "Classification Station", "Data Manager"], answer: 2, why: "Classification Station is the attended UI for validating classification results." },
      { q: "Besides correcting data, what is an important secondary benefit of human validation?", options: ["It reduces OCR cost to zero", "Corrected data can be used to retrain ML models", "It removes the need for a taxonomy", "It disables confidence thresholds"], answer: 1, why: "Validated data feeds retraining loops that improve model accuracy over time." }
    ]
  },
  "s4-k3": {
    topics: [
      { title: "Modern DU projects", explain: "Modern Document Understanding projects are created in Automation Cloud and bring together document types, classification, extraction model training, and evaluation in one guided experience. You upload documents, annotate them, train/evaluate models, and publish a versioned project that workflows consume." },
      { title: "Project versions and consumption", explain: "After publishing, a project version (with a tag such as staging or live) is consumed from Studio using the modern DU activities, e.g., Extract Document Data, Classify Document, and Validate Document Data. This decouples model lifecycle from workflow code.", example: "Extract Document Data -> project: Invoices, version tag: live" },
      { title: "Measuring model quality in projects", explain: "Modern projects show measures such as project/field-level scores and recommendations for annotating more documents. Improving annotation consistency and adding representative samples are the primary ways to raise scores." },
      { title: "IXP (Intelligent Xperience Platform) basics", explain: "IXP is UiPath's unified platform for processing unstructured and complex content, bringing together document and communications understanding with generative models. It focuses on defining a taxonomy of fields with instructions, reviewing model predictions, and measuring performance before deploying to automations." },
      { title: "Choosing pre-trained vs. custom", explain: "Pre-trained (out-of-the-box) models cover common document types like invoices, receipts and IDs, while custom document types require annotated samples or generative definitions. Start with pre-trained models when available and customize only when field coverage or accuracy is insufficient." }
    ],
    resources: [
      { t: "Document Understanding documentation", u: "https://docs.uipath.com/document-understanding" },
      { t: "IXP documentation", u: "https://docs.uipath.com/ixp" }
    ],
    quiz: [
      { q: "How does a Studio workflow consume a trained modern DU project?", options: ["By copying the model files into the project folder", "By referencing a published project version (e.g., a tag) in the modern DU activities", "By uploading the taxonomy JSON to Orchestrator assets", "Through an Excel export"], answer: 1, why: "Modern activities reference a project and published version/tag." },
      { q: "What is the main way to improve a low field score in a modern project?", options: ["Increase robot count", "Lower the OCR resolution", "Add more consistently annotated, representative documents", "Delete the taxonomy"], answer: 2, why: "Model quality improves with more, consistent and representative annotated data." },
      { q: "Which statement best describes IXP?", options: ["A unified platform for understanding unstructured and complex content using AI models", "An RPA recorder", "A legacy OCR engine", "An Orchestrator queue type"], answer: 0, why: "IXP unifies document and communications understanding with generative and specialized models." },
      { q: "When should you start with a pre-trained model?", options: ["Never; always train from scratch", "Only for handwritten notes", "Only if no OCR is available", "When the document type is common (e.g., invoices) and supported out of the box"], answer: 3, why: "Pre-trained models give immediate value for common types; customize only if needed." },
      { q: "Why use version tags such as staging and live for a DU project?", options: ["To change OCR language", "To promote model versions without changing workflow code", "To encrypt documents", "To bypass validation"], answer: 1, why: "Tags let you promote new model versions while workflows keep referencing the same tag." }
    ]
  },
  "s4-k4": {
    topics: [
      { title: "Sources and datasets", explain: "In Communications Mining, a source is a collection of raw communications (emails, chats, tickets) ingested via integrations or upload. A dataset is built on one or more sources and holds the taxonomy (labels and fields) and the trained model." },
      { title: "Labels and taxonomy", explain: "Labels capture concepts such as intent, process or reason in a message, and can be hierarchical (Parent > Child). A good taxonomy has clear, non-overlapping labels aligned with business processes and value.", example: "Invoice > Payment Status Query" },
      { title: "General fields and extraction fields", explain: "General fields are entities like dates, amounts, IDs or names identified within communications. They can be pre-trained or custom-trained and are used to pass structured data to downstream automations." },
      { title: "Training phases", explain: "Training starts with Discover (clusters for bulk labeling), then Explore and Shuffle to label diverse examples, followed by Low Confidence, Teach and Rebalance modes to refine. This active-learning approach focuses effort on the examples that most improve the model." },
      { title: "Model Rating and validation", explain: "The Validation page provides an overall Model Rating plus factors such as balance, coverage, underperforming labels and all labels performance. Use its recommended actions to decide where to train next." }
    ],
    resources: [
      { t: "Communications Mining documentation", u: "https://docs.uipath.com/communications-mining" }
    ],
    quiz: [
      { q: "In Communications Mining, what holds the labels and the trained model?", options: ["Source", "Dataset", "Stream", "Bucket"], answer: 1, why: "Datasets contain the taxonomy and model built over one or more sources." },
      { q: "Which training mode uses clusters of similar messages for fast initial labeling?", options: ["Discover", "Rebalance", "Low Confidence", "Teach"], answer: 0, why: "Discover presents clusters to bootstrap labels quickly." },
      { q: "What are general fields used for?", options: ["Encrypting emails", "Grouping sources", "Identifying entities such as amounts, dates or IDs in messages", "Scheduling robots"], answer: 2, why: "General fields extract structured entities from communications." },
      { q: "Which page shows the Model Rating with factors like balance and coverage?", options: ["Reports", "Explore", "Settings", "Validation"], answer: 3, why: "The Validation page reports the overall rating and contributing factors." },
      { q: "What characterizes a good label taxonomy?", options: ["As many overlapping labels as possible", "Clear, distinct labels aligned to business processes", "Only one label for all messages", "Labels named after senders"], answer: 1, why: "Distinct, business-aligned labels make training effective and outputs actionable." }
    ]
  },
  "s4-k5": {
    topics: [
      { title: "AI Center purpose", explain: "AI Center lets you deploy, manage, and continuously improve machine learning models and consume them in RPA workflows. It organizes work in projects containing datasets, ML packages, pipelines and ML skills." },
      { title: "ML packages", explain: "An ML package is a versioned model artifact, either out-of-the-box (e.g., DU models, language analysis) or custom uploaded code with a main.py implementing predict and, optionally, train and evaluate. New minor versions are created when a package is retrained." },
      { title: "Pipelines", explain: "Pipelines run training, evaluation, or full (train then evaluate) jobs on a package version using a dataset. Outputs include a new package version and evaluation artifacts or scores." },
      { title: "ML skills", explain: "An ML skill is a deployed, live package version exposed as an endpoint. Workflows call it with the ML Skill activity, and skills can be updated to newer package versions without changing the workflow.", example: "ML Skill activity -> select skill -> input string/file -> JSON response" },
      { title: "Datasets", explain: "Datasets are folders of data in AI Center storage used by pipelines. Validated documents from DU can be exported to datasets to feed retraining." }
    ],
    resources: [
      { t: "AI Center documentation", u: "https://docs.uipath.com/ai-center" }
    ],
    quiz: [
      { q: "What is an ML skill in AI Center?", options: ["A dataset folder", "A deployed package version available for consumption", "A training pipeline", "A robot license"], answer: 1, why: "ML skills are live deployments of package versions callable from workflows." },
      { q: "Which pipeline type trains a model and then evaluates it in one run?", options: ["Training", "Evaluation", "Full pipeline", "Inference"], answer: 2, why: "A full pipeline performs training followed by evaluation." },
      { q: "Which activity calls an AI Center model from a workflow?", options: ["ML Skill", "Invoke Code", "HTTP Request only", "Get Asset"], answer: 0, why: "The ML Skill activity consumes deployed ML skills." },
      { q: "What must a custom ML package minimally implement for serving predictions?", options: ["A train function only", "An XAML file", "A Dockerfile only", "A main.py with a predict method"], answer: 3, why: "Custom packages require main.py with a class providing predict." },
      { q: "What happens to the package version after a successful training pipeline?", options: ["The original version is deleted", "A new minor version is produced", "The ML skill is deleted", "Nothing changes"], answer: 1, why: "Training produces a new minor package version." }
    ]
  },
  "s4-k6": {
    topics: [
      { title: "Reading extraction results", explain: "ExtractionResult exposes fields with values and confidence. After export to a DataSet, simple fields are typically in the first table and table fields in separate tables; access values by column name.", example: "ds.Tables(0).Rows(0)(\"Invoice Number\").ToString" },
      { title: "Confidence-based routing", explain: "Workflows can check field or document confidence and route documents straight through when above thresholds, or to human validation otherwise. This balances automation rate with accuracy." },
      { title: "Queue-based DU architecture", explain: "Robust DU solutions use a dispatcher/performer pattern: a dispatcher picks up files and adds queue items, and performers digitize, classify, extract, validate and post data. Queues provide retries, scalability and reporting.", example: "Dispatcher -> Add Queue Item (file path) -> Performer (REFramework) -> DU pipeline" },
      { title: "Exception handling", explain: "Distinguish business exceptions (e.g., missing mandatory field, unknown document type) from system exceptions (e.g., OCR service failure). Business exceptions should not be retried, while system exceptions can be retried by the queue." },
      { title: "Training data feedback", explain: "Machine Learning Extractor Trainer / Train Extractors Scope or modern project feedback lets validated results be collected to retrain models, closing the improvement loop from production." }
    ],
    resources: [
      { t: "Document Understanding documentation", u: "https://docs.uipath.com/document-understanding" }
    ],
    quiz: [
      { q: "A document has an unknown type after classification. How should it usually be handled?", options: ["As a system exception with infinite retries", "As a business exception or routed to human classification", "Ignored silently", "Deleted from the source"], answer: 1, why: "Unknown types are business issues; retrying won't help, so route to a human or flag as business exception." },
      { q: "Why use a dispatcher/performer architecture for DU?", options: ["It removes the need for OCR", "It enables scalability, retries, and tracking via queues", "It avoids using Orchestrator", "It disables validation"], answer: 1, why: "Queues provide scalable, trackable, retryable processing." },
      { q: "Where are simple (non-table) fields usually found after Export Extraction Results?", options: ["In the last table only", "In an Orchestrator asset", "In the first DataTable of the DataSet", "In the DOM"], answer: 2, why: "Simple fields are exported to the first table of the DataSet." },
      { q: "What is a typical straight-through processing rule?", options: ["Always validate every document", "Skip validation if all mandatory fields meet confidence thresholds and business rules", "Never validate", "Validate only on Fridays"], answer: 1, why: "High-confidence, rule-compliant documents can bypass human validation." },
      { q: "An OCR endpoint times out. How should this be classified?", options: ["Business exception", "Successful transaction", "Validation error", "System exception"], answer: 3, why: "Technical/infrastructure failures are system exceptions and are retryable." }
    ]
  },
  "s5-k0": {
    topics: [
      { title: "Agentic automation", explain: "Agentic automation combines AI agents (which reason and decide), robots (deterministic execution), people (judgment and approvals) and APIs. Agents are best for ambiguous, variable tasks, while robots and APIs handle deterministic, rule-based steps." },
      { title: "Agent anatomy", explain: "A UiPath agent has a system prompt, user prompt with inputs, output schema, tools (processes, other agents, API workflows, Integration Service activities), context grounding sources, escalations to humans, and guardrails. Clear input/output schemas make agents composable." },
      { title: "Design patterns", explain: "Common patterns include a single agent with tools, router/classifier agents that dispatch to specialists, supervisor (orchestrator) agents coordinating sub-agents, sequential pipelines, and human-in-the-loop checkpoints. Choose the simplest pattern that meets requirements." },
      { title: "Multi-agent solutions", explain: "Multi-agent designs split responsibilities into focused agents, each with narrow tools and prompts, coordinated by an orchestrator agent or by Maestro. This improves reliability, testability, and reuse but adds latency and cost, so keep boundaries purposeful." },
      { title: "Human in the loop and escalations", explain: "Escalations route decisions to humans via Action Center/Action apps when confidence is low or policy requires approval. Agent memory can learn from escalation outcomes to improve future behavior." }
    ],
    resources: [
      { t: "UiPath Agents documentation", u: "https://docs.uipath.com/agents" },
      { t: "Maestro documentation", u: "https://docs.uipath.com/maestro" }
    ],
    quiz: [
      { q: "Which task is best suited for an AI agent rather than a robot?", options: ["Copying a fixed cell range in Excel daily", "Interpreting varied customer emails and deciding next action", "Clicking a static button", "Moving files between fixed folders"], answer: 1, why: "Agents excel at ambiguous, variable reasoning tasks." },
      { q: "In a supervisor pattern, what does the supervisor agent do?", options: ["Performs OCR", "Stores credentials", "Delegates subtasks to specialist agents and combines results", "Replaces Orchestrator"], answer: 2, why: "A supervisor coordinates specialist sub-agents." },
      { q: "What is a trade-off of multi-agent solutions?", options: ["They always reduce cost", "They add latency and cost while improving modularity", "They remove the need for evaluations", "They cannot use tools"], answer: 1, why: "More agents mean more LLM calls, but better separation of concerns." },
      { q: "How should an agent handle a decision that requires human approval by policy?", options: ["Use an escalation to a human via Action Center", "Guess and proceed", "Fail silently", "Retry indefinitely"], answer: 0, why: "Escalations bring humans into the loop for required approvals." },
      { q: "Why define structured output schemas for agents?", options: ["To increase token usage", "To disable tools", "To hide outputs from logs", "To make agent outputs reliably consumable by downstream steps"], answer: 3, why: "Structured outputs make agents composable with workflows and other agents." }
    ]
  },
  "s5-k1": {
    topics: [
      { title: "Low-code agents", explain: "Low-code agents are built in Agent Builder (Studio Web) by configuring prompts, schemas, tools, context, escalations and guardrails visually. They are fast to build and govern and are ideal when built-in capabilities suffice." },
      { title: "Coded agents", explain: "Coded agents are written in code, typically Python using the UiPath Python SDK and frameworks such as LangGraph, LlamaIndex, or OpenAI Agents. They offer full control over logic, state, and integration and are packaged and deployed to Orchestrator like other processes." },
      { title: "UiPath Python SDK and CLI", explain: "The uipath Python package provides an SDK to access platform services (assets, queues, buckets, processes, context grounding) and a CLI to init, run, pack, and publish projects. Framework integrations like uipath-langchain help host LangGraph agents on the platform.", example: "uipath init -> uipath run agent '{\"query\":\"...\"}' -> uipath pack -> uipath publish" },
      { title: "Choosing between them", explain: "Choose low-code for speed, maintainability by citizen/RPA developers and standard tool use; choose coded for complex control flow, custom libraries, existing framework code, or fine-grained state management. Both can be orchestrated together and invoked as tools." },
      { title: "Interoperability", explain: "Both agent types run on the platform with Orchestrator, can call processes and other agents, emit traces, and are governed by the AI Trust Layer. A coded agent can be used as a tool by a low-code agent or within a Maestro process." }
    ],
    resources: [
      { t: "UiPath Python SDK (GitHub)", u: "https://github.com/UiPath/uipath-python" },
      { t: "UiPath Agents documentation", u: "https://docs.uipath.com/agents" }
    ],
    quiz: [
      { q: "A team has an existing LangGraph agent with custom state handling. What is the best way to bring it to UiPath?", options: ["Rebuild it as a Windows XAML workflow", "Package it as a coded agent using the UiPath Python SDK", "Convert it to a regex extractor", "Upload it as an Orchestrator asset"], answer: 1, why: "Coded agents host framework-based Python agents on the platform." },
      { q: "Where are low-code agents built?", options: ["Agent Builder in Studio Web", "Orchestrator Assets page", "Taxonomy Manager", "Windows Task Scheduler"], answer: 0, why: "Agent Builder is the low-code design surface for agents." },
      { q: "Which CLI step creates a deployable package from a coded agent project?", options: ["uipath run", "uipath auth", "uipath pack", "uipath eval"], answer: 2, why: "pack builds the package which publish then uploads." },
      { q: "When is a low-code agent usually preferable?", options: ["When custom Python libraries are mandatory", "When complex graph-based state machines are required", "When standard tools and fast, maintainable delivery are the priority", "Never"], answer: 2, why: "Low-code agents favor speed and maintainability for standard scenarios." },
      { q: "Which statement about coded and low-code agents is true?", options: ["Coded agents cannot be governed by the AI Trust Layer", "Low-code agents cannot call processes", "They can't be combined", "Both can be orchestrated together and used as tools"], answer: 3, why: "Both run on the platform and can interoperate." }
    ]
  },
  "s5-k2": {
    topics: [
      { title: "What Maestro is", explain: "UiPath Maestro is the orchestration layer for agentic automation, modeling long-running business processes in BPMN 2.0 that coordinate agents, robots, people, and APIs. It provides design, execution, monitoring, and process optimization." },
      { title: "BPMN building blocks", explain: "Processes use start/end events, tasks, gateways (exclusive, parallel, inclusive), intermediate events (timers, messages), and subprocesses. In Maestro, tasks are bound to implementations such as agents, RPA processes, API workflows, or human tasks." },
      { title: "Variables and data flow", explain: "Process variables carry data between tasks; task inputs and outputs are mapped to these variables, and gateways evaluate conditions on them to route the flow." },
      { title: "Human tasks and long-running execution", explain: "Maestro processes can wait for human actions (Action Center tasks) or external events, persisting state for hours or days. This makes them ideal for end-to-end cases like onboarding or claims." },
      { title: "Monitoring and optimization", explain: "Maestro shows running instances, incidents and history, allowing you to inspect, retry, or migrate instances. Process analytics help identify bottlenecks to improve the design." }
    ],
    resources: [
      { t: "Maestro documentation", u: "https://docs.uipath.com/maestro" }
    ],
    quiz: [
      { q: "Which modeling standard does Maestro use for processes?", options: ["UML sequence diagrams", "BPMN 2.0", "Flowchart XAML only", "SQL"], answer: 1, why: "Maestro processes are modeled in BPMN." },
      { q: "Which gateway executes all outgoing paths simultaneously?", options: ["Exclusive", "Event-based", "Parallel", "None"], answer: 2, why: "A parallel gateway activates all outgoing branches." },
      { q: "A Maestro task must have a person approve a loan. What implementation fits?", options: ["Human/user task through Action Center", "Timer event", "Exclusive gateway", "Regex extractor"], answer: 0, why: "Human tasks bring people into the process via Action Center." },
      { q: "How is data passed between tasks in Maestro?", options: ["Through Windows clipboard", "Through process variables mapped to task inputs/outputs", "Through screenshots", "It can't be"], answer: 1, why: "Process variables carry data across tasks." },
      { q: "An instance fails at a task due to a downstream outage. What can you do in Maestro monitoring?", options: ["Only delete the process", "Nothing", "Rewrite BPMN standard", "Inspect the incident and retry the instance after fixing the cause"], answer: 3, why: "Maestro supports incident inspection and retries." }
    ]
  },
  "s5-k3": {
    topics: [
      { title: "API workflows", explain: "API workflows are serverless, low-latency workflows built in Studio Web that orchestrate API calls and data transformations without UI automation. They are well-suited as fast, deterministic tools for agents." },
      { title: "Integration Service", explain: "Integration Service provides connectors to SaaS apps, connections with managed authentication, connector activities, and event triggers. Agents can use connector activities as tools, and processes can start from app events." },
      { title: "Agent tools from integrations", explain: "When exposing an API workflow or connector activity as an agent tool, give it a clear name, description and input schema. The LLM selects tools based on these descriptions, so precision drives correct tool use." },
      { title: "Maestro Flow / Automate flows", explain: "Flow-style orchestration lets you visually connect triggers, connectors, agents, and logic for event-driven automations. Choose BPMN processes for long-running, multi-party cases and flows for simpler event-driven integrations." },
      { title: "Connections and governance", explain: "Connections are stored in Orchestrator folders and shared under permissions, so agents use governed credentials instead of hard-coded secrets. Rotate or re-authenticate connections centrally." }
    ],
    resources: [
      { t: "Integration Service documentation", u: "https://docs.uipath.com/integration-service" },
      { t: "Maestro documentation", u: "https://docs.uipath.com/maestro" }
    ],
    quiz: [
      { q: "Why are API workflows good agent tools?", options: ["They automate UIs via screen scraping", "They are fast, serverless and deterministic", "They need attended robots", "They can't take inputs"], answer: 1, why: "API workflows run quickly without UI and give predictable results." },
      { q: "What does Integration Service manage for connectors?", options: ["Connections with authentication", "OCR engines", "BPMN gateways", "ML packages"], answer: 0, why: "Integration Service handles connector connections and auth." },
      { q: "What most influences whether an LLM chooses the right tool?", options: ["The tool's color in the UI", "The robot type", "Clear tool name, description and input schema", "The Orchestrator tenant name"], answer: 2, why: "LLMs select tools based on their descriptions and schemas." },
      { q: "A process must start whenever a new record is created in a CRM. What should you use?", options: ["A time trigger every second", "Integration Service event trigger", "Manual start only", "Excel macro"], answer: 1, why: "Event triggers start automations on app events." },
      { q: "Where should agent credentials for SaaS systems live?", options: ["Hard-coded in prompts", "In a public repo", "In the system prompt", "In governed Integration Service connections"], answer: 3, why: "Connections keep credentials managed and secure." }
    ]
  },
  "s5-k4": {
    topics: [
      { title: "Context grounding", explain: "Context grounding gives agents retrieval-augmented access to enterprise knowledge by indexing sources (e.g., storage buckets, connected repositories) into indexes queried at runtime. Grounding reduces hallucinations and keeps answers tied to authoritative content." },
      { title: "Index and retrieval tuning", explain: "Keep indexes focused, refresh them when content changes, use meaningful descriptions, and tune the number of results returned. Separate indexes per domain help agents retrieve relevant chunks." },
      { title: "Tool design", explain: "Design tools with single responsibility, explicit inputs/outputs, and descriptive names. Return concise, structured results and errors the agent can reason about; avoid overlapping tools that confuse selection." },
      { title: "Prompt engineering", explain: "Strong system prompts define role, goal, constraints, step-by-step instructions, tool-usage guidance, and output format. Include examples and explicit rules for when to escalate or refuse.", example: "Role: AP assistant. Always call GetVendor before approving. If amount > 10,000, escalate. Output JSON per schema." },
      { title: "Input arguments in prompts", explain: "Reference input arguments in the user prompt so each run gets specific data, and keep static policy in the system prompt. This separation improves reuse and testability." }
    ],
    resources: [
      { t: "UiPath Agents documentation", u: "https://docs.uipath.com/agents" }
    ],
    quiz: [
      { q: "What is the main purpose of context grounding?", options: ["Speed up OCR", "Ground agent responses in enterprise knowledge via retrieval", "Store robot logs", "Train ML extractors"], answer: 1, why: "Context grounding provides retrieval over indexed enterprise data." },
      { q: "Which tool design practice is recommended?", options: ["One tool that does everything", "Vague names to keep flexibility", "Single-responsibility tools with clear descriptions and schemas", "No outputs"], answer: 2, why: "Focused, well-described tools improve selection and reliability." },
      { q: "Where should stable business rules for an agent go?", options: ["System prompt", "Robot name", "Asset description", "Queue reference"], answer: 0, why: "The system prompt holds role, rules and constraints." },
      { q: "An index returns outdated policy answers. What should you do?", options: ["Increase temperature", "Delete tools", "Disable guardrails", "Refresh/re-ingest the index from updated sources"], answer: 3, why: "Indexes must be refreshed when source content changes." },
      { q: "Why include explicit escalation rules in the prompt?", options: ["To reduce token count to zero", "So the agent knows when to hand off to humans", "To bypass governance", "To disable tracing"], answer: 1, why: "Clear escalation criteria make agent behavior predictable and safe." }
    ]
  },
  "s5-k5": {
    topics: [
      { title: "Evaluations", explain: "Evaluations test agents against evaluation sets of inputs and expected outputs or criteria, using evaluators such as exact match, JSON similarity, LLM-as-a-judge, or trajectory checks. Run them before publishing and after changes to catch regressions." },
      { title: "Building evaluation sets", explain: "Include typical, edge, and adversarial cases; you can add runs from debugging or production traces to evaluation sets. Representative coverage matters more than size." },
      { title: "Tracing", explain: "Traces record each agent run step by step: LLM calls, tool calls, inputs/outputs, latency, and token usage. They are essential for debugging wrong tool choices or hallucinations." },
      { title: "Production observability", explain: "Monitor job outcomes, latency, cost, escalation rates and evaluation scores over time. Use Orchestrator jobs, agent traces, and analytics dashboards to detect drift and failures." },
      { title: "Continuous improvement loop", explain: "Turn production failures into new evaluation cases, adjust prompts/tools, re-run evaluations, and redeploy. This test-driven loop keeps quality measurable." }
    ],
    resources: [
      { t: "UiPath Agents documentation", u: "https://docs.uipath.com/agents" }
    ],
    quiz: [
      { q: "An agent called the wrong tool in production. What is the best first diagnostic?", options: ["Reinstall Studio", "Inspect the run trace", "Increase robot licenses", "Delete the evaluation set"], answer: 1, why: "Traces show each LLM decision and tool call." },
      { q: "Which evaluator type uses an LLM to score open-ended answers?", options: ["Exact match", "Regex", "LLM-as-a-judge", "Row count"], answer: 2, why: "LLM-as-a-judge evaluates semantic quality." },
      { q: "When should evaluations run?", options: ["Only once at project creation", "Before publishing and after every significant change", "Never in production projects", "Only when a robot crashes"], answer: 1, why: "Evaluations prevent regressions when prompts or tools change." },
      { q: "What should happen to a production failure case?", options: ["Ignore it", "Delete its trace", "Add it to the evaluation set to prevent regression", "Lower guardrails"], answer: 2, why: "Failures become test cases in the improvement loop." },
      { q: "Which metric is NOT typically part of agent observability?", options: ["Token usage", "Latency", "Escalation rate", "Monitor screen resolution"], answer: 3, why: "Screen resolution is irrelevant to agent observability." }
    ]
  },
  "s5-k6": {
    topics: [
      { title: "AI Trust Layer", explain: "The AI Trust Layer governs how UiPath products use LLMs: it provides managed access to models, data protections such as PII masking, auditing of prompts and responses, and usage controls. It is configured at organization/tenant level in Automation Cloud." },
      { title: "AI Trust Layer policies", explain: "Governance policies (managed via Automation Ops) can enable or disable AI features, restrict which models/providers are allowed, and apply settings to tenants, groups, or users. Bring-your-own LLM subscriptions can be configured where supported." },
      { title: "Access and tool-use policies", explain: "Access policies control which agents, processes and tools can be invoked and by whom, enforcing least privilege. Agents should run with robot accounts and folder permissions limited to what they need." },
      { title: "Guardrails", explain: "Guardrails apply checks to agent inputs, outputs, or tool calls, for example blocking PII, filtering harmful content, or requiring approval before sensitive actions. They complement prompt instructions with enforceable controls." },
      { title: "Auditability", explain: "Audit logs and traces record AI interactions for compliance reviews. Combine them with data retention policies and human approvals for high-risk decisions." }
    ],
    resources: [
      { t: "Automation Cloud documentation", u: "https://docs.uipath.com/automation-cloud" },
      { t: "UiPath Agents documentation", u: "https://docs.uipath.com/agents" }
    ],
    quiz: [
      { q: "What is a core function of the AI Trust Layer?", options: ["Recording UI selectors", "Governing LLM usage with data protection and auditing", "Managing robot licenses only", "Compiling XAML"], answer: 1, why: "The AI Trust Layer governs LLM access, protections, and audits." },
      { q: "A company must prevent use of a specific LLM provider for a tenant. Where is this enforced?", options: ["Agent prompt text", "AI Trust Layer governance policy", "Queue SLA", "Excel config file"], answer: 1, why: "Governance policies restrict allowed models and features." },
      { q: "Which control enforces blocking PII in an agent's output?", options: ["Guardrail", "Timer event", "Storage bucket", "Gateway"], answer: 0, why: "Guardrails enforce checks on inputs/outputs/tool calls." },
      { q: "What principle should agent permissions follow?", options: ["Full admin for simplicity", "Shared personal accounts", "Least privilege", "No authentication"], answer: 2, why: "Least privilege limits risk from agent actions." },
      { q: "Why are prompts alone insufficient for governance?", options: ["Prompts cannot contain text", "Prompts are always ignored", "Prompts disable tracing", "LLMs may not follow instructions reliably, so enforceable controls are needed"], answer: 3, why: "Guardrails and policies enforce rules that prompts can only suggest." }
    ]
  },
  "s5-k7": {
    topics: [
      { title: "Solutions", explain: "Solutions package related components (agents, processes, API workflows, apps, queues, assets, connections, triggers) together so they can be deployed as one unit across environments. Solution Management handles packaging and deployment." },
      { title: "Environments and promotion", explain: "Use separate folders or tenants for development, test, and production, and promote versioned packages through them. Configure environment-specific values (assets, connections) at deployment rather than in code." },
      { title: "Versioning and publishing", explain: "Publish agents and processes as versioned packages to Orchestrator feeds; processes reference a package version, so upgrades are explicit and rollbacks are possible." },
      { title: "CI/CD", explain: "Automation Ops pipelines and the UiPath CLI can automate analyze, test, pack, and deploy steps from source control. Include evaluations/tests as quality gates before promotion." },
      { title: "Lifecycle management", explain: "Monitor deployed agents, retire old versions, update prompts/models with evaluation evidence, and keep documentation of dependencies. Treat agent prompts and configurations as versioned code." }
    ],
    resources: [
      { t: "Automation Cloud documentation", u: "https://docs.uipath.com/automation-cloud" },
      { t: "UiPath Academy", u: "https://academy.uipath.com/" }
    ],
    quiz: [
      { q: "What is the main benefit of deploying a UiPath solution?", options: ["It removes the need for Orchestrator", "It deploys all related components together as one unit", "It disables versioning", "It trains ML models"], answer: 1, why: "Solutions bundle and deploy dependent components together." },
      { q: "How should environment-specific values like API endpoints be handled?", options: ["Hard-coded in the agent", "Configured per environment at deployment (assets/connections)", "Stored in the prompt", "Ignored"], answer: 1, why: "Externalized configuration supports promotion between environments." },
      { q: "A new agent version causes errors in production. What enables a quick fix?", options: ["Rolling back to the previous package version", "Deleting the tenant", "Retraining OCR", "Changing the robot's wallpaper"], answer: 0, why: "Versioned packages allow rollbacks." },
      { q: "What should act as a quality gate in agent CI/CD?", options: ["Robot uptime", "Number of folders", "Evaluations and tests", "File size"], answer: 2, why: "Passing evaluations/tests before promotion protects production." },
      { q: "Which is a good lifecycle practice for agents?", options: ["Editing prompts directly in production without tests", "Never retiring versions", "Sharing admin credentials", "Treating prompts and configuration as versioned artifacts"], answer: 3, why: "Versioning prompts/config supports traceable, controlled change." }
    ]
  },
  "s6-k0": {
    topics: [
      { title: "When to train custom extractors", explain: "Train custom ML extractors when pre-trained models lack required fields or accuracy on your documents. Start from a relevant base model and add custom fields to reduce data needs." },
      { title: "Data labeling", explain: "Use the annotation tools in a modern project (or Data Manager in classic) to label documents consistently. Labeling quality and consistency are more important than volume; follow written labeling guidelines." },
      { title: "Training and evaluation", explain: "Split data into training and evaluation sets, run training, and review field-level accuracy metrics. Evaluate on documents representative of production, including different vendors and layouts." },
      { title: "Retraining loop", explain: "Collect human-validated production documents, add them to the dataset, retrain, evaluate against the previous version, and promote only if better. This creates a closed feedback loop that improves models over time.", example: "Validate -> collect training data -> retrain -> evaluate -> promote tag" },
      { title: "Avoiding data issues", explain: "Watch for label inconsistency, class imbalance, and data leakage (same documents in train and evaluation). Keep a stable evaluation set to compare model versions fairly." }
    ],
    resources: [
      { t: "Document Understanding documentation", u: "https://docs.uipath.com/document-understanding" },
      { t: "AI Center documentation", u: "https://docs.uipath.com/ai-center" }
    ],
    quiz: [
      { q: "What most improves a custom extractor's accuracy?", options: ["More robots", "Consistent, high-quality labeled data", "Higher screen resolution", "Disabling validation"], answer: 1, why: "Model quality depends primarily on labeling quality." },
      { q: "Why keep a fixed evaluation set across retrains?", options: ["To compare versions fairly", "To speed OCR", "To reduce license cost", "It isn't needed"], answer: 0, why: "A stable evaluation set provides consistent benchmarks." },
      { q: "What is data leakage in model evaluation?", options: ["Exporting results to Excel", "Losing OCR text", "Including the same documents in training and evaluation", "Using a storage bucket"], answer: 2, why: "Leakage inflates scores because the model saw evaluation data." },
      { q: "When should a retrained model be promoted to production?", options: ["Always immediately", "Only on weekends", "When it is larger", "When evaluation shows it performs at least as well as the current version"], answer: 3, why: "Promote only on evidence of improvement." },
      { q: "What is the source of new training data in a retraining loop?", options: ["Random internet documents", "Human-validated production documents", "Robot logs", "Queue SLAs"], answer: 1, why: "Validated production data reflects real distribution with correct labels." }
    ]
  },
  "s6-k1": {
    topics: [
      { title: "Confidence scores", explain: "Classifiers and extractors return confidence values per result; OCR also has its own confidence. Confidence indicates model certainty, not guaranteed correctness, so thresholds must be calibrated on real data." },
      { title: "Setting thresholds", explain: "Set per-field thresholds based on business risk: critical fields (amounts, bank details) need higher thresholds or always-validate rules. Calibrate by comparing confidence to actual accuracy on a test set." },
      { title: "Validation strategies", explain: "Options include validating all documents, validating only low-confidence fields/documents, sampling high-confidence documents for QA, and business-rule validation (e.g., totals match line items). Combine confidence and rules to decide routing." },
      { title: "Business rules as safeguards", explain: "Cross-check extracted values: date formats, totals sums, vendor existence in master data, mandatory fields. Rule failures should route to humans even if confidence is high." },
      { title: "Exception handling for AI", explain: "Handle AI service errors (timeouts, quota) as retryable system exceptions with backoff, and data issues as business exceptions. Log decisions and confidence values for auditing and monitoring." }
    ],
    resources: [
      { t: "Document Understanding documentation", u: "https://docs.uipath.com/document-understanding" }
    ],
    quiz: [
      { q: "A field has 98% confidence but the invoice total doesn't match the line item sum. What should happen?", options: ["Post it automatically", "Route to human validation because a business rule failed", "Delete the document", "Lower the threshold"], answer: 1, why: "Business rules override confidence when inconsistencies appear." },
      { q: "How should confidence thresholds be determined?", options: ["Set all to 50%", "Copy from another project", "Calibrate against measured accuracy on representative data and business risk", "Set to 100% always"], answer: 2, why: "Thresholds should reflect observed accuracy and risk." },
      { q: "Which strategy monitors quality of auto-processed documents?", options: ["Random sampling of high-confidence documents for QA", "Disabling logs", "Ignoring outputs", "Removing validation entirely"], answer: 0, why: "Sampling catches silent errors in straight-through processing." },
      { q: "An AI extraction endpoint returns a rate limit error. Best handling?", options: ["Business exception, no retry", "Mark document as valid", "Delete the queue", "System exception retried with backoff"], answer: 3, why: "Transient service errors should be retried." },
      { q: "Which statement about confidence is correct?", options: ["High confidence guarantees correctness", "Confidence indicates certainty but must be calibrated", "Confidence is only for OCR", "Confidence is irrelevant"], answer: 1, why: "Confidence is a signal, not a guarantee." }
    ]
  },
  "s6-k2": {
    topics: [
      { title: "Advanced model quality", explain: "Improve Model Rating by addressing underperforming labels, increasing coverage, and rebalancing so training data reflects the real distribution. Use Teach and Low Confidence modes to target weak areas and check precision/recall per label." },
      { title: "Thresholds per label", explain: "Downstream automation uses per-label confidence thresholds, chosen to balance precision and recall for the business use case. High-precision thresholds suit automated actions; recall-oriented thresholds suit triage and routing." },
      { title: "Streams", explain: "Streams expose labeled and field-extracted communications for downstream consumption, with configured labels and thresholds. Automations fetch from a stream, process results, and advance the stream to mark items as consumed." },
      { title: "Integration with automations", explain: "Communications Mining integrates with UiPath via the dispatcher framework and activities that read from streams and add queue items, so performers handle each communication by label. Results can also feed analytics." },
      { title: "Analytics and monitoring", explain: "Reports show label volumes, trends, and quality over time, helping identify drivers of demand and automation opportunities. Monitor drift when new topics appear and retrain accordingly." }
    ],
    resources: [
      { t: "Communications Mining documentation", u: "https://docs.uipath.com/communications-mining" }
    ],
    quiz: [
      { q: "What is a stream used for in Communications Mining?", options: ["Uploading raw emails", "Exposing model predictions for downstream automation consumption", "Training labels", "Storing robot credentials"], answer: 1, why: "Streams deliver predictions to downstream systems." },
      { q: "Why must automations advance a stream after processing?", options: ["To delete the dataset", "To mark items consumed so they aren't processed again", "To retrain the model", "To change thresholds"], answer: 1, why: "Advancing moves the stream position forward." },
      { q: "For a fully automated action, which threshold strategy fits best?", options: ["High-precision thresholds", "Lowest possible thresholds", "No thresholds", "Random thresholds"], answer: 0, why: "Automated actions require high precision to avoid errors." },
      { q: "Which mode targets messages the model is least sure about?", options: ["Discover", "Shuffle", "Low Confidence", "Reports"], answer: 2, why: "Low Confidence surfaces uncertain predictions for labeling." },
      { q: "A new type of request appears in emails. What should you do?", options: ["Nothing", "Delete the source", "Disable the stream", "Add/train labels for it and update downstream routing"], answer: 3, why: "New concepts require taxonomy and model updates." }
    ]
  },
  "s6-k3": {
    topics: [
      { title: "Datasets in AI Center", explain: "Datasets store training and evaluation data in AI Center storage, organized in folders. They can be uploaded manually or populated automatically, e.g., from DU validation exports." },
      { title: "Pipeline types", explain: "Training pipelines produce a new package version from a dataset; evaluation pipelines score a version on an evaluation dataset; full pipelines train and then evaluate. Pipelines can be scheduled for recurring retraining." },
      { title: "Pipeline outputs", explain: "Pipeline runs produce logs, artifacts, and metrics (e.g., accuracy scores) to decide whether to deploy the new version. Review evaluation results before updating any ML skill." },
      { title: "Deploying ML skills", explain: "Deploy a package version as an ML skill, optionally with GPU and replica settings, then consume it from Studio. You can update a skill to a new version or roll back, keeping workflows unchanged." },
      { title: "Scheduled retraining", explain: "Combine scheduled pipelines with automated data collection to keep models fresh; set auto-update carefully and always validate metrics before promotion." }
    ],
    resources: [
      { t: "AI Center documentation", u: "https://docs.uipath.com/ai-center" }
    ],
    quiz: [
      { q: "Which pipeline only scores an existing package version?", options: ["Training", "Evaluation", "Full", "Deployment"], answer: 1, why: "Evaluation pipelines measure a version's performance." },
      { q: "How can you update a model without changing the workflow?", options: ["Edit XAML", "Update the ML skill to a new package version", "Rename the dataset", "Reinstall Robot"], answer: 1, why: "Workflows reference the skill, which can point to new versions." },
      { q: "What should be checked before deploying a retrained version?", options: ["Evaluation metrics from the pipeline", "Robot RAM", "Folder color", "Queue name"], answer: 0, why: "Metrics confirm the new version is better." },
      { q: "How can retraining run regularly?", options: ["Manually only", "It cannot", "Through Excel macros", "Schedule the pipeline"], answer: 3, why: "Pipelines support recurring schedules." },
      { q: "Where can DU validated data be sent for retraining in AI Center?", options: ["An Orchestrator asset", "A queue item", "An AI Center dataset", "A local temp folder only"], answer: 2, why: "Validated data is exported to AI Center datasets." }
    ]
  },
  "s6-k4": {
    topics: [
      { title: "Why models degrade", explain: "Model performance drifts as input data changes (new vendors, layouts, topics, language). Without monitoring, accuracy can silently drop while automations continue processing." },
      { title: "Key metrics", explain: "Track straight-through processing rate, human correction rate per field, confidence distributions, exception rates, and processing time. Rising corrections or falling confidence indicate drift." },
      { title: "Feedback loops", explain: "Capture human corrections from validation and escalations, add them to training data, retrain, and re-evaluate. For agents, convert failures into evaluation cases." },
      { title: "Dashboards and alerts", explain: "Use Insights/analytics dashboards and alerts on KPIs to detect issues quickly. Define thresholds for alerting, such as correction rate exceeding a baseline." },
      { title: "Controlled releases", explain: "Promote improved models gradually using version tags or skill updates, compare with baseline, and keep rollback options. Document changes for auditability." }
    ],
    resources: [
      { t: "AI Center documentation", u: "https://docs.uipath.com/ai-center" },
      { t: "Document Understanding documentation", u: "https://docs.uipath.com/document-understanding" }
    ],
    quiz: [
      { q: "Which signal most directly indicates extraction model drift?", options: ["Increasing human correction rate on fields", "More robot licenses", "Larger file names", "New Orchestrator folders"], answer: 0, why: "More corrections indicate the model is less accurate." },
      { q: "What is the purpose of a feedback loop?", options: ["To delete old data", "To use human corrections to retrain and improve models", "To disable validation", "To change OCR language"], answer: 1, why: "Feedback loops turn corrections into better models." },
      { q: "What should accompany model promotion?", options: ["No testing", "Deleting old versions immediately", "Baseline comparison and a rollback option", "Lower thresholds"], answer: 2, why: "Safe promotion requires comparison and rollback." },
      { q: "A new supplier with a novel layout causes low confidence. Best long-term action?", options: ["Ignore", "Set thresholds to 0", "Stop processing all invoices", "Add validated samples of the layout and retrain"], answer: 3, why: "Retraining with new samples adapts the model." },
      { q: "Why set alerts on KPIs?", options: ["To detect degradation quickly", "To increase costs", "To replace evaluations", "To hide errors"], answer: 0, why: "Alerts surface performance issues promptly." }
    ]
  },
  "s6-k5": {
    topics: [
      { title: "End-to-end design", explain: "Cognitive automations combine ingestion, AI understanding (DU, Communications Mining, IXP, agents), deterministic robots/APIs, and human validation, coordinated by queues or Maestro. Design from the business outcome backward, defining where AI adds value." },
      { title: "Choosing the right AI component", explain: "Use DU/IXP for documents, Communications Mining for message triage and intent, AI Center for custom ML models, and agents for reasoning and decisions. Use robots/APIs for deterministic system updates." },
      { title: "Human-in-the-loop placement", explain: "Place human checkpoints where confidence is low, risk is high, or regulation requires approval. Use Action Center tasks and capture outcomes as training data." },
      { title: "Scalability and resilience", explain: "Decouple stages with queues or orchestrated processes, handle retries for transient failures, and make steps idempotent. Monitor throughput and SLAs across stages." },
      { title: "Measuring value", explain: "Define KPIs such as straight-through rate, cycle time, accuracy, and cost per transaction. Use them to justify and continuously improve the solution." }
    ],
    resources: [
      { t: "Maestro documentation", u: "https://docs.uipath.com/maestro" },
      { t: "UiPath Academy", u: "https://academy.uipath.com/" }
    ],
    quiz: [
      { q: "Incoming customer emails must be triaged by intent, and attached invoices extracted. Which combination fits?", options: ["AI Center only", "Communications Mining for triage plus DU/IXP for invoices", "Regex only", "Agents only without data extraction"], answer: 1, why: "Each AI component matches its content type." },
      { q: "Where should human checkpoints be placed?", options: ["At every step", "Nowhere", "Where confidence is low, risk is high, or regulation requires", "Only at the end of the year"], answer: 2, why: "Targeted checkpoints balance efficiency and control." },
      { q: "Why decouple stages with queues or orchestration?", options: ["To improve scalability and resilience", "To prevent retries", "To reduce logging", "To avoid using AI"], answer: 0, why: "Decoupling enables scaling and independent retries." },
      { q: "Which component is best for deterministic updates in an ERP with an API?", options: ["Generative extractor", "Communications Mining", "LLM-as-a-judge", "API workflow or robot"], answer: 3, why: "Deterministic system updates belong to APIs/robots." },
      { q: "Which KPI best reflects automation efficiency of a cognitive process?", options: ["Number of Studio installs", "Straight-through processing rate", "Number of labels", "Monitor count"], answer: 1, why: "STP rate measures how many items complete without human touch." }
    ]
  }
});
