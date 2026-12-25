window.CONTENT = window.CONTENT || {};
Object.assign(window.CONTENT, {
  "s2-k0": {
    topics: [
      { title: "REFramework state machine overview", explain: "The Robotic Enterprise Framework (REFramework) is a State Machine template with four states: Initialization, Get Transaction Data, Process Transaction and End Process. It separates setup, data retrieval, processing and cleanup, and adds built-in logging, exception handling and retry logic so every transaction is processed in a consistent, recoverable way.", example: "Init -> Get Transaction Data -> Process Transaction -> (loop back) ... -> End Process" },
      { title: "Initialization state", explain: "Init reads the configuration (InitAllSettings.xaml) only on the first run, when Config is Nothing, then kills interfering processes (KillAllProcesses.xaml) and opens the applications (InitAllApplications.xaml). If an exception occurs here, the framework transitions directly to End Process because the robot cannot work without a valid environment.", example: "If Config Is Nothing -> Invoke InitAllSettings.xaml (out_Config)" },
      { title: "Get Transaction Data state", explain: "GetTransactionData.xaml retrieves the next item using the in_TransactionNumber counter (by default Get Transaction Item from an Orchestrator queue). When out_TransactionItem is Nothing, there is no more data and the state machine transitions to End Process; otherwise it moves to Process Transaction. A Stop request from Orchestrator (Should Stop) is also checked here." },
      { title: "Process Transaction state and SetTransactionStatus", explain: "Process.xaml holds the business logic for one transaction. Its outcome is routed by SetTransactionStatus.xaml: success, BusinessRuleException (no retry, marked failed as business exception) or System Exception (applications are closed and reinitialized, and the transaction may be retried). After a system exception the flow returns to Initialization; otherwise it goes back to Get Transaction Data." },
      { title: "End Process state", explain: "End Process closes all applications gracefully via CloseAllApplications.xaml and, if that fails, forcefully kills them with KillAllProcesses.xaml. It is the final state reached after no more data, a fatal Init exception, or a stop request." },
      { title: "Config.xlsx: Settings, Constants, Assets", explain: "Config.xlsx has three sheets loaded into the Config dictionary (Dictionary<String, Object>). Settings holds environment-specific values (e.g., queue name, folder paths), Constants holds technical values rarely changed (e.g., MaxRetryNumber, log messages), and Assets lists Orchestrator asset names whose values are fetched at runtime and override sheet values with the same key. Credential assets should not be loaded this way; retrieve them with Get Credential where needed.", example: "Config(\"OrchestratorQueueName\").ToString" }
    ],
    resources: [
      { t: "REFramework on GitHub", u: "https://github.com/UiPath/ReFrameWork" },
      { t: "UiPath Studio documentation", u: "https://docs.uipath.com/studio" }
    ],
    quiz: [
      { q: "In the REFramework, which state is reached when an exception occurs in the Initialization state?", options: ["Get Transaction Data","Process Transaction","End Process","Initialization is retried indefinitely"], answer: 2, why: "A failure in Init means the robot cannot work, so the framework transitions directly to End Process." },
      { q: "How does the REFramework detect that there is no more data to process?", options: ["out_TransactionItem is Nothing","MaxRetryNumber is reached","The Config dictionary is empty","A BusinessRuleException is thrown"], answer: 0, why: "GetTransactionData returns Nothing for the transaction item when no data remains, triggering the transition to End Process." },
      { q: "Which Config.xlsx sheet should contain values like the Orchestrator queue name that may differ between environments?", options: ["Constants","Assets","Credentials","Settings"], answer: 3, why: "Settings holds environment/business-configurable values; Constants holds technical values rarely changed." },
      { q: "Why is InitAllSettings.xaml invoked only when Config is Nothing?", options: ["Because it can only run in Debug mode","So configuration is read once, not after every system-exception recovery","To prevent Assets from overriding Settings","Because Orchestrator blocks repeated reads"], answer: 1, why: "After a system exception the flow returns to Init; the check avoids re-reading the config file each time." },
      { q: "What happens after a System Exception in Process Transaction?", options: ["The process ends immediately","The item is marked as Business Exception","Applications are closed and the flow returns to Initialization, possibly retrying the item","The robot skips to the next item without reinitializing"], answer: 2, why: "System exceptions cause application restart through Init and the retry mechanism may reprocess the item." }
    ]
  },
  "s2-k1": {
    topics: [
      { title: "TransactionItem type", explain: "The REFramework variable TransactionItem defaults to type QueueItem. Changing the type (e.g., to DataRow or String) requires updating the argument types in GetTransactionData, Process and SetTransactionStatus, plus the variable in Main.xaml.", example: "TransactionItem As QueueItem  (default)" },
      { title: "QueueItem transactions", explain: "With queues, Get Transaction Item fetches the next New item and sets it to In Progress; Set Transaction Status marks it Successful or Failed (Business or Application exception). Data is read from SpecificContent.", example: "in_TransactionItem.SpecificContent(\"InvoiceNo\").ToString" },
      { title: "DataRow transactions", explain: "For tabular input, read the whole DataTable once (e.g., in Init or the first Get Transaction Data call) and return dt.Rows(in_TransactionNumber - 1) while in_TransactionNumber <= dt.Rows.Count; otherwise return Nothing to end. Status updates to Orchestrator are not applicable, so outcomes are typically logged or written to a report.", example: "If in_TransactionNumber <= dtInput.Rows.Count Then out_TransactionItem = dtInput.Rows(in_TransactionNumber - 1)" },
      { title: "Custom / single transactions", explain: "Other types like String, file paths, or a custom class can be used. For a linear single-transaction process, return the item only when in_TransactionNumber = 1 and Nothing afterwards so the loop executes once." },
      { title: "Retry mechanism", explain: "MaxRetryNumber in the Constants sheet controls framework retries for System Exceptions; RetryNumber tracks attempts. When using Orchestrator queues, set MaxRetryNumber to 0 and rely on the queue's Auto Retry setting, otherwise retries would be duplicated. Business Rule Exceptions are never retried.", example: "Constants: MaxRetryNumber = 0 when queue auto-retry is enabled" },
      { title: "Transaction counters", explain: "TransactionNumber increments when a transaction finishes (success, business exception, or system exception with no retries left) but not when the framework retries the same item; additionally, ConsecutiveSystemExceptions can stop the process when MaxConsecutiveSystemExceptions is reached, protecting against a broken environment." }
    ],
    resources: [
      { t: "REFramework on GitHub", u: "https://github.com/UiPath/ReFrameWork" },
      { t: "Orchestrator documentation (Queues)", u: "https://docs.uipath.com/orchestrator" }
    ],
    quiz: [
      { q: "You use the REFramework with an Orchestrator queue that has Auto Retry set to 2. What should MaxRetryNumber be in Config.xlsx?", options: ["2","1","Equal to the number of queue items","0"], answer: 3, why: "Queue retries are handled by Orchestrator; setting MaxRetryNumber to 0 prevents double retries." },
      { q: "When adapting REFramework to process rows of an Excel file, what should GetTransactionData return once all rows are processed?", options: ["Nothing","An empty DataRow","The last row again","A BusinessRuleException"], answer: 0, why: "Returning Nothing signals no more data and transitions the framework to End Process." },
      { q: "Which exception type is NOT retried by the REFramework retry mechanism?", options: ["SelectorNotFoundException","BusinessRuleException","TimeoutException","ApplicationException"], answer: 1, why: "Business rule exceptions indicate invalid data; retrying would give the same result." },
      { q: "Changing TransactionItem from QueueItem to DataRow requires updating what?", options: ["Only Main.xaml variable type","Only Config.xlsx","Nothing; the framework auto-detects type","The variable in Main and the arguments in GetTransactionData, Process and SetTransactionStatus"], answer: 3, why: "The type flows through multiple workflows' arguments, so all must match." },
      { q: "For a linear process that runs once, how is GetTransactionData typically configured?", options: ["Always return the same item","Throw an exception after the first run","Return the item only when in_TransactionNumber = 1, Nothing afterward","Set MaxRetryNumber to -1"], answer: 2, why: "Returning data only on the first iteration makes the loop execute exactly once." }
    ]
  },
  "s2-k2": {
    topics: [
      { title: "Dispatcher role", explain: "The Dispatcher collects input data (Excel, email, database, API) and pushes each unit of work into an Orchestrator queue using Add Queue Item or Bulk Add Queue Items. It does not process the business logic, which decouples data intake from processing.", example: "Bulk Add Queue Items with a DataTable for high-volume uploads" },
      { title: "Performer role", explain: "The Performer (usually a REFramework process) consumes items with Get Transaction Item, processes them and sets the status with Set Transaction Status. Multiple performer robots can process the same queue in parallel because Orchestrator hands each item to only one robot." },
      { title: "Benefits of the architecture", explain: "Separation enables scalability (add robots), resilience (failed items retry independently), monitoring (per-item status, SLA reports) and different schedules for intake and processing. It also allows mixed attended/unattended or different machine requirements per stage." },
      { title: "Queue item data", explain: "Each queue item has SpecificContent (key/value input), optional Reference, Priority, Deadline and Postpone. The Performer can write results to Output via Set Transaction Status output arguments or store Progress for long items.", example: "Add Queue Item: ItemInformation 'InvoiceNo' = row(\"InvoiceNo\").ToString" },
      { title: "Triggering performers", explain: "Performers are typically started by a Queue Trigger, which launches jobs when new items arrive, based on configured minimum items and maximum pending/running jobs. Time triggers are an alternative for batch windows." }
    ],
    resources: [
      { t: "Orchestrator documentation", u: "https://docs.uipath.com/orchestrator" },
      { t: "UiPath Academy", u: "https://academy.uipath.com/" }
    ],
    quiz: [
      { q: "What is the primary responsibility of a Dispatcher?", options: ["Processing queue items","Uploading work items to an Orchestrator queue","Setting transaction status","Managing robot licenses"], answer: 1, why: "The Dispatcher gathers data and adds it to a queue for performers." },
      { q: "Which activity does a Performer use to retrieve the next queue item?", options: ["Get Transaction Item","Add Queue Item","Get Queue Items","Postpone Transaction Item"], answer: 0, why: "Get Transaction Item fetches the next New item and sets it to In Progress." },
      { q: "Why can several performer robots safely work on the same queue simultaneously?", options: ["Each robot uses a different queue","Queue items are copied per robot","Orchestrator assigns each queue item to only one robot at a time","Robots lock the whole queue"], answer: 2, why: "Orchestrator ensures an item in progress is not delivered to another robot." },
      { q: "Which activity is most efficient to add thousands of items from a DataTable?", options: ["Bulk Add Queue Items","Add Transaction Item in a loop","Add Queue Item in a For Each","Invoke Workflow per row"], answer: 0, why: "Bulk Add Queue Items uploads a DataTable in one call, reducing API overhead." },
      { q: "Which mechanism is typically used to start Performers automatically when new items arrive?", options: ["Webhook","Alert subscription","Credential store","Queue Trigger"], answer: 3, why: "Queue triggers start jobs based on new items in the queue." }
    ]
  },
  "s2-k3": {
    topics: [
      { title: "Unique Reference", explain: "When a queue is created with Enforce Unique References, Orchestrator rejects items whose Reference already exists (with some status rules, e.g., deleted items can be re-added). This prevents duplicate processing of the same business entity.", example: "Add Queue Item: Reference = invoiceNumber" },
      { title: "Priority, Deadline and Postpone", explain: "Items are delivered by Deadline first, then Priority (High, Normal, Low), then creation order. Postpone sets the earliest time an item can be processed; Postpone Transaction Item can reschedule an in-progress item, useful for waiting on external events." },
      { title: "SLA and Risk SLA", explain: "Queue SLA defines the time within which items should be processed; Orchestrator uses it to predict robot needs and highlights items at risk. When an SLA is set, item priorities are managed by Orchestrator based on deadlines, and alerts are raised when the SLA or Risk SLA is breached." },
      { title: "Auto Retry", explain: "Queue Max # of retries automatically creates a new retry item when an item fails with an Application (system) exception. Business exceptions are not retried. Abandoned items (In Progress for over 24h) are not auto-retried either." },
      { title: "Queue item statuses", explain: "Statuses include New, In Progress, Successful, Failed, Abandoned, Retried, Deleted and Postponed. Items failing with a Business Exception keep Failed status with ExceptionType Business." },
      { title: "Queue triggers", explain: "A queue trigger starts a process when items are added. Settings include the minimum number of items to trigger the first job, additional jobs per N new items, and maximum pending and running jobs allowed simultaneously.", example: "Min items: 1, Max pending+running jobs: 3, Another job for each 50 new items" }
    ],
    resources: [
      { t: "Orchestrator documentation", u: "https://docs.uipath.com/orchestrator" }
    ],
    quiz: [
      { q: "In what order does Orchestrator deliver queue items to robots?", options: ["Priority, then Deadline","Deadline, then Priority, then creation order","Creation time only","Random"], answer: 1, why: "Items with deadlines are served first, then by priority, then FIFO." },
      { q: "A queue has Max # of retries = 1. An item fails with a Business Exception. What happens?", options: ["It is retried once","It becomes Abandoned","It is marked Failed and not retried","It is postponed for 24 hours"], answer: 2, why: "Auto retry applies only to application exceptions." },
      { q: "What does enabling Enforce Unique References prevent?", options: ["Two robots processing the same queue","Items without a priority","Using the same queue in two folders","Adding items with a Reference value that already exists in the queue"], answer: 3, why: "Unique references block duplicate references to avoid duplicate processing." },
      { q: "Which status is assigned to an item left In Progress for more than 24 hours?", options: ["Abandoned","Retried","Failed","Deleted"], answer: 0, why: "Orchestrator marks stale in-progress items as Abandoned." },
      { q: "Which queue trigger setting limits how many jobs it can create concurrently?", options: ["Minimum number of items to trigger","Maximum number of pending and running jobs allowed simultaneously","Unique Reference","SLA"], answer: 1, why: "This setting caps concurrent jobs launched by the trigger." }
    ]
  },
  "s2-k4": {
    topics: [
      { title: "Business vs System exceptions", explain: "A BusinessRuleException signals that data violates a business rule (e.g., missing invoice number); retrying won't help. System (application) exceptions come from technical issues like selectors not found or timeouts and may succeed on retry.", example: "Throw New BusinessRuleException(\"Invoice amount exceeds limit\")" },
      { title: "Try Catch, Throw and Rethrow", explain: "Try Catch handles exceptions by type, with the most specific catches first; Finally always runs. Throw raises a new exception, while Rethrow (only inside Catch) re-raises the caught exception preserving its details so higher levels like the REFramework can handle it." },
      { title: "Retry Scope and Global Exception Handler", explain: "Retry Scope re-executes actions until a condition is met or retries run out, useful for flaky UI steps. A Global Exception Handler workflow can decide Continue, Ignore, Retry or Abort for unhandled exceptions across a project.", example: "Global Exception Handler: set result to ErrorAction.Retry" },
      { title: "Screenshots on error", explain: "REFramework's TakeScreenshot.xaml captures the screen on system exceptions to a configured folder (ExScreenshotsFolderPath). Avoid capturing sensitive data where privacy rules apply; consider masking or disabling in production when needed." },
      { title: "Exception details and logging", explain: "Use exception.Message, exception.Source and exception.GetType.Name in logs. In the REFramework, BusinessExceptionMessage and SystemException variables carry details to SetTransactionStatus for logging and queue status.", example: "exception.Source + \": \" + exception.Message" },
      { title: "ContinueOnError and TimeoutMS", explain: "ContinueOnError suppresses errors for an activity and should be used sparingly (it hides failures). TimeoutMS controls how long an activity waits before throwing; adjust it with Element Exists/Check App State for controlled branching instead of relying on exceptions." }
    ],
    resources: [
      { t: "UiPath Studio documentation", u: "https://docs.uipath.com/studio" },
      { t: "REFramework on GitHub", u: "https://github.com/UiPath/ReFrameWork" }
    ],
    quiz: [
      { q: "A required field is empty in input data. Which exception should be thrown?", options: ["System.Exception","SelectorNotFoundException","TimeoutException","BusinessRuleException"], answer: 3, why: "Invalid data is a business rule violation; retrying won't help." },
      { q: "Where can the Rethrow activity be used?", options: ["Anywhere in a workflow","Only in Finally","Only inside a Catch block","Only in Global Exception Handler"], answer: 2, why: "Rethrow re-raises the exception currently being handled, so it must be inside Catch." },
      { q: "Which construct lets you define project-wide behavior for unhandled exceptions?", options: ["Retry Scope","Global Exception Handler","Pick Branch","Parallel"], answer: 1, why: "The Global Exception Handler intercepts unhandled exceptions and returns an ErrorAction." },
      { q: "In Try Catch, how should multiple catches be ordered?", options: ["Most specific exception types first","Most generic first","Alphabetically","Order doesn't matter"], answer: 0, why: "Specific types should precede System.Exception so they get handled correctly." },
      { q: "Why is ContinueOnError = True discouraged for critical steps?", options: ["It slows execution","It disables logging","It silently hides failures, leading to incorrect results","It throws BusinessRuleException"], answer: 2, why: "Suppressing errors can let the process continue in an invalid state." }
    ]
  },
  "s2-k5": {
    topics: [
      { title: "Full vs partial selectors", explain: "Full selectors include the top-level window and are used by standalone activities; partial selectors omit it and rely on the parent container (Use Application/Browser) to scope the search. Partial selectors are faster and more maintainable inside containers." },
      { title: "Dynamic selectors and wildcards", explain: "Use * (any characters) and ? (single character) for changing attributes, and variables/arguments to build dynamic selectors. Prefer stable attributes (automationid, id, name) over volatile ones (idx, dynamic titles).", example: "<webctrl tag='A' aaname='{{invoiceId}}' />" },
      { title: "Unified Target and anchors", explain: "Modern activities use Unified Target, combining strict selector, fuzzy selector, image and anchors. Anchors are stable nearby elements (like labels) used to identify the target relative to them; up to several anchors can be configured, improving reliability on changing layouts." },
      { title: "Fuzzy selector", explain: "A fuzzy selector matches attributes approximately using a matching accuracy (0 to 1) and is useful when text varies slightly. Attributes can be marked for fuzzy matching, and the selector can return multiple matches if accuracy is low." },
      { title: "Image and Computer Vision targeting", explain: "Image targeting matches visually and is a fallback when selectors fail. Computer Vision (CV) uses AI to detect UI elements in virtual environments like Citrix or RDP where selectors aren't available, via the CV Screen Scope or modern activities with CV-enabled targeting." },
      { title: "UI Explorer and validation", explain: "UI Explorer lets you inspect element attributes, view the visual tree, and fine-tune selectors. The Selection Options and Validate buttons confirm the target is unique and found reliably before running." }
    ],
    resources: [
      { t: "UiPath Studio documentation", u: "https://docs.uipath.com/studio" },
      { t: "UI Automation activities", u: "https://docs.uipath.com/activities" }
    ],
    quiz: [
      { q: "What distinguishes a partial selector from a full selector?", options: ["Partial selectors omit the top-level window and rely on a parent container","Partial selectors use images","Partial selectors can't use wildcards","Full selectors only work in Citrix"], answer: 0, why: "Partial selectors are scoped by containers like Use Application/Browser." },
      { q: "Which wildcard replaces exactly one character in a selector?", options: ["*","#","%","?"], answer: 3, why: "? matches a single character; * matches zero or more." },
      { q: "An application runs inside a Citrix session with no accessible selectors. What targeting method is most appropriate?", options: ["Strict selector","Computer Vision","Fuzzy selector on idx","Partial selector"], answer: 1, why: "CV identifies elements visually with AI in virtualized environments." },
      { q: "What is an anchor in Unified Target?", options: ["A wildcard character","A variable in a selector","A stable element near the target used to locate it","The top-level window"], answer: 2, why: "Anchors help find targets relative to reliable nearby elements." },
      { q: "Which attribute should generally be avoided for stable selectors?", options: ["automationid","id","name","idx"], answer: 3, why: "idx depends on element order and changes easily." }
    ]
  },
  "s2-k6": {
    topics: [
      { title: "Creating a Library project", explain: "A Library is a Studio project type that packages reusable workflows as activities. Each public workflow becomes an activity with its arguments as properties; workflows can be marked private (Ignore from Publish/private) to hide internal helpers." },
      { title: "Publishing libraries", explain: "Libraries are published as .nupkg packages to Orchestrator (tenant or host feed) or a custom/local feed. Publish increments the version; release notes help consumers understand changes.", example: "Publish -> Orchestrator Tenant Libraries Feed, version 1.2.0" },
      { title: "Consuming libraries", explain: "In a process, open Manage Packages, find the library in the configured feed and install it. Its workflows appear in the Activities panel and are used like any other activity." },
      { title: "Versioning and updates", explain: "Use semantic versioning (major.minor.patch). Consuming projects reference a specific version and must explicitly update it; breaking changes to arguments should increase the major version. Runtime rule 'Strict' vs 'Lowest Applicable' controls version resolution." },
      { title: "Library design best practices", explain: "Keep components small, single-purpose and well documented with argument annotations and descriptions. Include Object Repository UI descriptors in libraries to share UI elements across projects." }
    ],
    resources: [
      { t: "UiPath Studio documentation (Libraries)", u: "https://docs.uipath.com/studio" },
      { t: "Orchestrator documentation (Packages)", u: "https://docs.uipath.com/orchestrator" }
    ],
    quiz: [
      { q: "How do a library workflow's arguments appear to consumers?", options: ["As properties of the generated activity","As global variables","As Orchestrator assets","They are hidden"], answer: 0, why: "Library workflows become activities whose properties map to arguments." },
      { q: "What package format is produced when publishing a library?", options: [".xaml",".nupkg",".zip",".dll only"], answer: 1, why: "Libraries and processes are published as NuGet packages." },
      { q: "A library update changes a required argument's name. What version change is appropriate?", options: ["Patch","Minor","No change","Major"], answer: 3, why: "Breaking changes should increment the major version." },
      { q: "How does a process start using a newly published library version?", options: ["Automatically at runtime","By editing Config.xlsx","By updating the dependency in Manage Packages and republishing","Through an Orchestrator asset"], answer: 2, why: "Processes reference specific versions; they must be updated and republished." },
      { q: "How can UI elements be shared across multiple projects?", options: ["Copy-paste selectors","Publish UI descriptors from the Object Repository in a library","Store selectors in Orchestrator queues","Use Invoke Code"], answer: 1, why: "Object Repository descriptors packaged in libraries are reusable." }
    ]
  },
  "s2-k7": {
    topics: [
      { title: "Coded workflows", explain: "Coded workflows are C# (.cs) files in Studio that inherit from CodedWorkflow and contain a method marked [Workflow]. They can call activities via services (e.g., system, uiAutomation) and be invoked from or invoke XAML workflows.", example: "[Workflow] public string Execute(string name) { Log(\"Hi \" + name); return name; }" },
      { title: "Coded test cases and source files", explain: "Coded test cases use the [TestCase] attribute, and plain coded source files hold reusable classes or helpers. These allow strongly typed, reusable logic alongside low-code workflows in the same project." },
      { title: "Invoke Code activity", explain: "Invoke Code runs VB.NET or C# snippets with arguments (In, Out, In/Out). It is handy for small logic, but harder to debug and maintain than workflows or coded files.", example: "Arguments: in_dt (In), out_count (Out); Code: out_count = in_dt.Rows.Count" },
      { title: "LINQ on DataTables", explain: "LINQ queries DataTables via AsEnumerable(). Use Where for filtering, Select for projection, GroupBy for aggregation, and CopyToDataTable to convert results (it throws if empty, so check Any first).", example: "dt.AsEnumerable().Where(Function(r) CDbl(r(\"Amount\")) > 1000).CopyToDataTable()" },
      { title: "C# vs VB.NET projects", explain: "Studio projects choose an expression language (VB or C#) at creation. C# expressions are case-sensitive, use == for equality, and lambda syntax r => ...; VB uses = and Function(r) ...", example: "C#: dt.AsEnumerable().Where(r => r[\"Status\"].ToString() == \"Open\")" }
    ],
    resources: [
      { t: "UiPath Studio documentation (Coded automations)", u: "https://docs.uipath.com/studio" },
      { t: "C# documentation", u: "https://learn.microsoft.com/en-us/dotnet/csharp/" }
    ],
    quiz: [
      { q: "What attribute marks the entry method of a coded workflow?", options: ["[Workflow]","[TestCase]","[Activity]","[Main]"], answer: 0, why: "[Workflow] identifies the executable method of a coded workflow." },
      { q: "Which method converts LINQ results of DataRows back into a DataTable?", options: ["ToList()","ToDataTable()","CopyToDataTable()","Clone()"], answer: 2, why: "CopyToDataTable creates a DataTable from an IEnumerable<DataRow>." },
      { q: "What happens if CopyToDataTable is called on an empty sequence?", options: ["Throws an InvalidOperationException","Returns Nothing","Returns an empty table","Returns the original table"], answer: 0, why: "It throws when the source has no rows; check Any() first." },
      { q: "In Invoke Code, how do you return a value to the workflow?", options: ["Use a Return statement","Write to a global variable","Throw an exception","Assign to an Out or In/Out argument"], answer: 3, why: "Values come back through Out or In/Out arguments." },
      { q: "In a C# project, which expression is correct for filtering rows where Status equals Open?", options: ["r(\"Status\") = \"Open\"","r[\"Status\"].ToString() == \"Open\"","r.Status = 'Open'","Function(r) r(\"Status\") == \"Open\""], answer: 1, why: "C# uses indexer brackets, == for equality and lambda syntax." }
    ]
  },
  "s2-k8": {
    topics: [
      { title: "HTTP Request activity", explain: "The HTTP Request activity (Web API activities) calls REST endpoints with methods like GET, POST, PUT, DELETE, setting headers, body, authentication and parameters. It returns the response content, status code and headers.", example: "Method: POST, Endpoint: https://api.example.com/orders, Body: JSON string" },
      { title: "Deserialize JSON", explain: "Deserialize JSON converts a JSON string to a JObject (or JArray with Deserialize JSON Array). Access values with indexers and convert them explicitly.", example: "jObj(\"customer\")(\"name\").ToString" },
      { title: "Deserialize XML and XPath", explain: "Deserialize XML returns an XDocument; use Descendants/Elements or Execute XPath to read values. XML is common in SOAP and legacy integrations." },
      { title: "Integration Service connectors", explain: "Integration Service provides prebuilt connectors (e.g., Salesforce, Microsoft 365, Slack) with managed authentication via connections. Connector activities and triggers in Studio use those connections, removing the need to manage tokens manually.", example: "Microsoft Outlook 365 connector -> Send Email" },
      { title: "Authentication and status handling", explain: "APIs commonly use API keys, Basic, or OAuth 2.0 bearer tokens. Always check status codes (2xx success, 4xx client errors, 5xx server errors) and handle failures with retries for transient errors." }
    ],
    resources: [
      { t: "Integration Service documentation", u: "https://docs.uipath.com/integration-service" },
      { t: "Activities documentation", u: "https://docs.uipath.com/activities" }
    ],
    quiz: [
      { q: "What type does Deserialize JSON return for a JSON object?", options: ["DataTable","XDocument","JObject","Dictionary(Of String, String)"], answer: 2, why: "Deserialize JSON outputs a Newtonsoft JObject by default." },
      { q: "Which status code range indicates server-side errors?", options: ["2xx","3xx","4xx","5xx"], answer: 3, why: "5xx codes indicate server errors, often transient." },
      { q: "What is the main benefit of Integration Service connections?", options: ["Centralized, managed authentication to third-party apps","They replace robots","They store queue items","They generate selectors"], answer: 0, why: "Connections handle authentication for connector activities and triggers." },
      { q: "Which activity converts an XML string into an object you can query with LINQ to XML?", options: ["Deserialize JSON","Deserialize XML","Read Text File","HTTP Request"], answer: 1, why: "Deserialize XML returns an XDocument." },
      { q: "How do you read nested JSON value 'name' under 'customer' from JObject jObj?", options: ["jObj.customer.name","jObj.Get(\"name\")","jObj(\"customer.name\")","jObj(\"customer\")(\"name\").ToString"], answer: 3, why: "JObject values are accessed with chained indexers." }
    ]
  },
  "s2-k9": {
    topics: [
      { title: "Credential stores", explain: "Orchestrator can store credential assets and robot passwords in its own database or in external credential stores such as CyberArk, Azure Key Vault or HashiCorp Vault. External stores keep secrets in the organization's vault while Orchestrator references them." },
      { title: "Robot accounts vs user accounts", explain: "Robot accounts are non-human identities for unattended automation in modern folders. User accounts represent people and can be given attended or unattended robot capabilities. Both are assigned to folders with roles." },
      { title: "Roles and permissions", explain: "Orchestrator has tenant roles and folder roles; permissions (View, Edit, Create, Delete) apply per entity. Users/groups get roles at tenant level and per folder, following least privilege.", example: "Folder role 'Automation User' to run processes in a folder" },
      { title: "Webhooks", explain: "Webhooks send HTTP POST notifications to external systems when events occur (job finished, queue item failed, etc.), enabling integration with tools like ticketing systems without polling." },
      { title: "Alerts and notifications", explain: "Alerts notify users about events such as faulted jobs, robots disconnected, or SLA breaches. Users subscribe to alert types and can receive email summaries." },
      { title: "Assets", explain: "Assets store shared configuration (Text, Bool, Integer, Credential, Secret). Asset values can be global or per robot/user. Use Get Asset and Get Credential in workflows; credentials return a SecureString password.", example: "Get Credential -> out username, out SecureString password" }
    ],
    resources: [
      { t: "Orchestrator documentation", u: "https://docs.uipath.com/orchestrator" }
    ],
    quiz: [
      { q: "Which Orchestrator feature pushes event notifications to an external URL?", options: ["Alerts","Queue triggers","Webhooks","Credential stores"], answer: 2, why: "Webhooks POST event payloads to configured endpoints." },
      { q: "What identity type is intended for unattended automations without a human user?", options: ["Local user","Robot account","Directory group","Guest account"], answer: 1, why: "Robot accounts are non-human identities for unattended runs." },
      { q: "Which external system can be configured as an Orchestrator credential store?", options: ["Azure Key Vault","SharePoint","Google Drive","Jira"], answer: 0, why: "Azure Key Vault is a supported credential store, along with CyberArk and HashiCorp Vault." },
      { q: "What type does Get Credential output for the password?", options: ["String","Byte array","SecureString","Credential object only"], answer: 2, why: "Passwords are returned as SecureString to limit exposure." },
      { q: "Which principle should guide role assignment in Orchestrator?", options: ["Least privilege","Give all users Administrator","Use one shared account","Assign roles only at tenant level"], answer: 0, why: "Grant only the permissions needed for each user's tasks." }
    ]
  },
  "s2-k10": {
    topics: [
      { title: "Log levels", explain: "UiPath log levels are Trace, Verbose, Information, Warning, Error and Fatal. The robot's logging level setting determines the minimum level sent to Orchestrator; Information is the typical default." },
      { title: "Log Message and execution logs", explain: "Log Message writes user-defined logs; execution logs from the robot include process start/end and activity traces at Verbose level. Logs appear in Orchestrator Jobs and Logs pages." },
      { title: "Custom log fields", explain: "Add Log Fields adds custom fields to all subsequent logs until Remove Log Fields is called. In REFramework, transaction-specific fields (e.g., reference) are added and removed per transaction, enabling filtering and reporting.", example: "Add Log Fields: logF_BusinessProcessName = \"InvoiceProcessing\"" },
      { title: "Monitoring in Orchestrator", explain: "Orchestrator Monitoring shows job, process, machine and queue health, with dashboards for faulted jobs, SLA and capacity. Use it with alerts to react quickly to issues." },
      { title: "Insights basics", explain: "UiPath Insights provides analytics dashboards on robot jobs, queues and business data, including ROI tracking. Custom log fields and queue data can feed business KPIs in Insights." }
    ],
    resources: [
      { t: "Insights documentation", u: "https://docs.uipath.com/insights" },
      { t: "Robot documentation (Logging)", u: "https://docs.uipath.com/robot" }
    ],
    quiz: [
      { q: "Which log level is the least verbose that still records error events?", options: ["Trace","Information","Warning","Error"], answer: 3, why: "Setting the level to Error logs Error and Fatal events; Warning and lower levels add more noise, while Fatal alone would miss non-fatal errors." },
      { q: "What does Add Log Fields do?", options: ["Adds fields to the next log only","Adds custom fields to all subsequent logs until removed","Creates an Orchestrator asset","Adds columns to a DataTable"], answer: 1, why: "Custom fields persist until Remove Log Fields is executed." },
      { q: "Which tool provides business analytics dashboards and ROI on automations?", options: ["Test Manager","Action Center","Insights","UI Explorer"], answer: 2, why: "Insights is the analytics product for automation data." },
      { q: "At which level are activity execution details logged automatically?", options: ["Fatal","Information","Warning","Verbose/Trace"], answer: 3, why: "Activity start/end details are logged at Verbose and Trace." },
      { q: "In REFramework, why are transaction log fields removed after each transaction?", options: ["So data from one transaction does not appear in logs of the next","To save disk space","Orchestrator requires it","To trigger alerts"], answer: 0, why: "Fields are transaction-specific; removing prevents misleading logs." }
    ]
  },
  "s2-k11": {
    topics: [
      { title: "Test Cases in Studio", explain: "Test cases are workflows with Given/When/Then structure, using Verify activities (Verify Expression, Verify Control Attribute) to assert results. They can be data-driven using test data sources." },
      { title: "Mock testing", explain: "Mock testing creates a mock copy of a workflow where you replace activities or invoked workflows with simulated behavior. This isolates logic from external systems for repeatable tests." },
      { title: "Workflow Analyzer", explain: "Workflow Analyzer checks projects against rules (naming conventions, unused variables, hardcoded delays, etc.). Rules can be configured per project and enforced via governance policies before publishing.", example: "Rule ST-NMG-001 Variables Naming Convention" },
      { title: "Test Manager basics", explain: "Test Manager manages requirements, test cases, test sets and results, linking them to Studio and Orchestrator executions for traceability and reporting." },
      { title: "Running tests", explain: "Tests can be executed in Studio Test Explorer, published as test packages, and run through Orchestrator test sets or CI/CD pipelines for automated regression." }
    ],
    resources: [
      { t: "Test Manager documentation", u: "https://docs.uipath.com/test-manager" },
      { t: "UiPath Studio documentation", u: "https://docs.uipath.com/studio" }
    ],
    quiz: [
      { q: "What is the purpose of mock testing?", options: ["Test production data","Simulate dependencies to test logic in isolation","Publish packages","Monitor robots"], answer: 1, why: "Mocks replace external interactions with controlled behavior." },
      { q: "Which feature checks a project against coding standards before publish?", options: ["UI Explorer","Test Manager","Insights","Workflow Analyzer"], answer: 3, why: "Workflow Analyzer validates rules like naming and best practices." },
      { q: "Which activity asserts that an expression is true in a test case?", options: ["Log Message","Assign","Verify Expression","Retry Scope"], answer: 2, why: "Verify activities assert expected outcomes." },
      { q: "What does Test Manager primarily provide?", options: ["Robot licensing","Requirements-to-test traceability and result management","Selector generation","Queue management"], answer: 1, why: "Test Manager manages test artifacts and results." },
      { q: "What structure do UiPath test cases follow by default?", options: ["Given/When/Then","Init/Process/End","Try/Catch/Finally","Dispatcher/Performer"], answer: 0, why: "Test case templates use Given, When and Then sections." }
    ]
  },
  "s2-k12": {
    topics: [
      { title: "Git integration in Studio", explain: "Studio supports Git natively: initialize or clone repositories, commit, push, pull, branch and resolve conflicts from the Team tab. Commit frequently with meaningful messages." },
      { title: "Branching and merging", explain: "Use feature branches for changes and merge to main after review. XAML conflicts can be hard to resolve, so keep workflows small and coordinate work to reduce merges." },
      { title: "Project dependencies", explain: "Dependencies are listed in project.json and managed via Manage Packages. Each dependency has a version and a runtime rule (Strict or Lowest Applicable).", example: "\"UiPath.UIAutomation.Activities\": \"[23.10.3]\"" },
      { title: "Package feeds", explain: "Packages come from official UiPath feeds, Orchestrator feeds, or custom/local feeds. Organizations often restrict feeds via governance to approved sources." },
      { title: "Updating packages", explain: "Update dependencies deliberately, test after updates, and avoid prerelease versions in production. Version consistency across projects reduces runtime issues." }
    ],
    resources: [
      { t: "UiPath Studio documentation", u: "https://docs.uipath.com/studio" }
    ],
    quiz: [
      { q: "Where are a project's dependencies stored?", options: ["Config.xlsx","Main.xaml","project.json","Orchestrator assets"], answer: 2, why: "project.json lists dependencies and versions." },
      { q: "What runtime rule requires the exact specified version?", options: ["Strict","Lowest Applicable","Latest","Flexible"], answer: 0, why: "Strict uses exactly the specified version." },
      { q: "Why keep workflows small when using Git?", options: ["Git cannot store large files","Studio requires it","Faster publishing","Reduces XAML merge conflicts"], answer: 3, why: "Smaller files reduce conflicting changes." },
      { q: "Which tab in Studio provides Git operations?", options: ["Design","Team","Debug","Home"], answer: 1, why: "The Team tab exposes source control commands." },
      { q: "What is a best practice for package updates?", options: ["Always use prerelease versions","Never update","Update and test deliberately","Update in production first"], answer: 2, why: "Testing after updates prevents breakages." }
    ]
  },
  "s2-k13": {
    topics: [
      { title: "Long-running workflows", explain: "Long-running workflows can suspend execution while waiting for an external event (e.g., human input) and resume later without consuming a robot. They are built with the Orchestration Process template." },
      { title: "Action Center", explain: "Action Center lets humans handle tasks generated by automations, such as approvals or data validation. Tasks can be assigned to users or groups and tracked to completion." },
      { title: "Form tasks and wait activities", explain: "Create Form Task generates a task with a form, and Wait for Form Task and Resume suspends the workflow until the task completes, then returns the result data." },
      { title: "Persistence rules", explain: "Wait activities must be in the main workflow body (not inside certain scopes), and variables used across suspension must be serializable. Avoid UI automation in orchestration processes." },
      { title: "Other task types", explain: "Besides form tasks, there are external tasks and document validation tasks for Document Understanding, plus queue item and job wait activities for long-running orchestration." }
    ],
    resources: [
      { t: "Action Center documentation", u: "https://docs.uipath.com/action-center" }
    ],
    quiz: [
      { q: "Which project template supports long-running workflows with suspend/resume?", options: ["Process","Library","Test Automation","Orchestration Process"], answer: 3, why: "Orchestration Process supports persistence activities." },
      { q: "Which activity suspends a workflow until a form task is completed?", options: ["Wait for Form Task and Resume","Delay","Retry Scope","Wait Queue Item"], answer: 0, why: "It waits for the task and resumes with its output." },
      { q: "What requirement applies to variables across suspension?", options: ["Must be strings","Must be serializable","Must be global","Must be arguments"], answer: 1, why: "State is persisted, so data must be serializable." },
      { q: "What is the purpose of Action Center?", options: ["Monitoring robots","Selector design","Package management","Human-in-the-loop task handling"], answer: 3, why: "Action Center manages human tasks." },
      { q: "Why does a suspended long-running workflow not consume a robot?", options: ["It runs in the cloud","It uses attended robots","Its state is persisted and the job is released until resumed","It is paused in Studio"], answer: 2, why: "Persistence frees the robot until the event arrives." }
    ]
  },
  "s2-k14": {
    topics: [
      { title: "PDD", explain: "The Process Definition Document captures the as-is and to-be process, steps, exceptions, applications and volumes. It is the business-side description agreed with stakeholders." },
      { title: "SDD", explain: "The Solution Design Document describes the technical design: architecture, workflows, queues, assets, exception handling and logging. It guides development and maintenance." },
      { title: "Build and code review", explain: "Development follows the SDD with best practices, Workflow Analyzer checks, and peer reviews. Unit tests and test cases validate components before UAT." },
      { title: "UAT", explain: "User Acceptance Testing validates the automation with business users using production-like data. Sign-off is required before deployment." },
      { title: "Deployment and hypercare", explain: "Deploy packages to production Orchestrator folders with proper assets, queues and triggers. Hypercare monitors early runs and fixes issues before handover to support." }
    ],
    resources: [
      { t: "UiPath Academy", u: "https://academy.uipath.com/" },
      { t: "UiPath Forum", u: "https://forum.uipath.com/" }
    ],
    quiz: [
      { q: "Which document describes the business process steps and exceptions?", options: ["SDD","PDD","Release notes","Config.xlsx"], answer: 1, why: "The PDD defines the process from a business perspective." },
      { q: "Which document describes technical architecture and design?", options: ["SDD","PDD","UAT report","Runbook"], answer: 0, why: "The SDD contains technical design details." },
      { q: "What is the purpose of UAT?", options: ["Developer debugging","Production monitoring","Business validation and sign-off","Package publishing"], answer: 2, why: "UAT confirms the automation meets business needs." },
      { q: "What typically follows production deployment?", options: ["Hypercare period","PDD creation","Code review","Requirement gathering"], answer: 0, why: "Hypercare monitors initial production runs." },
      { q: "What is the correct lifecycle order?", options: ["SDD -> PDD -> UAT -> Build","Build -> PDD -> Deploy","UAT -> Build -> SDD","PDD -> SDD -> Build -> UAT -> Deploy"], answer: 3, why: "Design precedes build, then testing and deployment." }
    ]
  }
});
