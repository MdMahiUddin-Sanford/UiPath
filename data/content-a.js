window.CONTENT = window.CONTENT || {};
Object.assign(window.CONTENT, {
  "s0-k0": {
    "topics": [
      {
        "title": "What is RPA?",
        "explain": "Robotic Process Automation (RPA) uses software robots to mimic the deterministic, rule-based steps a person performs in applications: clicking, typing, reading screens, moving data. Robots follow exactly the logic you design, so they are fast, consistent and auditable, but they cannot handle situations the developer did not anticipate."
      },
      {
        "title": "What is agentic automation?",
        "explain": "Agentic automation adds AI agents powered by large language models (LLMs) that can reason over unstructured input, decide which tools to call and adapt to variation. In UiPath, agents, robots and people are orchestrated together: agents handle judgment, robots execute reliable steps, and humans approve or handle exceptions.",
        "example": "Agent reads a free-text customer email, decides it is a refund request, then calls an RPA process to issue the refund."
      },
      {
        "title": "What is a process?",
        "explain": "A business process is a repeatable sequence of steps that turns inputs into an outcome, such as processing an invoice or onboarding an employee. In UiPath, 'process' also means a published automation package deployed to an Orchestrator folder so robots can run it as jobs."
      },
      {
        "title": "Good automation candidates",
        "explain": "Strong RPA candidates are rule-based, high-volume, repetitive, use digital and structured inputs, have stable applications and low exception rates. Processes involving unstructured data or judgment calls are better suited to agentic automation, Document Understanding, or human-in-the-loop designs."
      },
      {
        "title": "Attended vs. unattended",
        "explain": "Attended automations run on a user's machine, usually triggered by that user from UiPath Assistant, to help them work faster. Unattended automations run on their own on dedicated machines, triggered by Orchestrator schedules, queues or API calls, without a human present."
      }
    ],
    "resources": [
      {
        "t": "UiPath Academy",
        "u": "https://academy.uipath.com/"
      },
      {
        "t": "UiPath Agents documentation",
        "u": "https://docs.uipath.com/agents"
      }
    ],
    "quiz": [
      {
        "q": "Which process is the BEST candidate for traditional RPA?",
        "options": [
          "Negotiating supplier contracts",
          "Copying daily invoice data from a structured Excel file into an ERP",
          "Writing marketing strategy documents",
          "Interviewing job candidates"
        ],
        "answer": 1,
        "why": "It is rule-based, repetitive, structured and high-volume, the classic profile for RPA."
      },
      {
        "q": "What capability distinguishes an AI agent from a traditional robot?",
        "options": [
          "It can reason over unstructured input and decide which tools to use",
          "It can only click UI elements",
          "It runs faster",
          "It never needs governance"
        ],
        "answer": 0,
        "why": "Agents use LLMs to reason and choose actions dynamically, while robots execute predefined deterministic logic."
      },
      {
        "q": "In agentic automation, what role do humans typically play?",
        "options": [
          "They are removed entirely",
          "They replace Orchestrator",
          "They only write code",
          "They approve, review and handle exceptions or low-confidence decisions"
        ],
        "answer": 3,
        "why": "Human-in-the-loop keeps people in control for approvals, escalations and exceptions."
      },
      {
        "q": "An automation that a user triggers from UiPath Assistant on their own desktop is:",
        "options": [
          "Unattended",
          "Serverless",
          "Attended",
          "A test case"
        ],
        "answer": 2,
        "why": "Attended automations run alongside a human who starts them, typically via Assistant."
      },
      {
        "q": "Which characteristic makes a process a POOR fit for pure RPA?",
        "options": [
          "High volume",
          "Frequent judgment calls on unstructured inputs",
          "Stable applications",
          "Clear business rules"
        ],
        "answer": 1,
        "why": "Judgment on unstructured data needs AI, agents or humans rather than deterministic rules."
      }
    ]
  },
  "s0-k1": {
    "topics": [
      {
        "title": "Studio family",
        "explain": "UiPath Studio is the desktop IDE for designing automations; Studio Web is the browser-based designer, also used for Agent Builder, API workflows and apps. StudioX is the profile aimed at citizen developers. All produce packages that can be published to Orchestrator."
      },
      {
        "title": "Robots and Assistant",
        "explain": "The UiPath Robot is the execution agent that runs automation packages on a machine. UiPath Assistant is the desktop tray app where attended users see, start and schedule the processes available to them, and it also manages the robot's connection to Orchestrator."
      },
      {
        "title": "Orchestrator",
        "explain": "Orchestrator is the central management service: it stores packages, deploys processes to folders, starts and schedules jobs, manages robots, machines, assets, queues, triggers and logs. Modern folders organize resources and user access with role-based permissions."
      },
      {
        "title": "Automation Cloud",
        "explain": "UiPath Automation Cloud is the SaaS version of the platform, hosted and updated by UiPath. An organization contains tenants, and each tenant hosts services such as Orchestrator, Action Center, Integration Service, Document Understanding, Test Manager and Insights. Automation Suite is the self-hosted alternative."
      },
      {
        "title": "Other platform services",
        "explain": "Integration Service provides API connectors and triggers, Action Center handles human tasks, Document Understanding extracts data from documents, Maestro orchestrates long-running processes across agents, robots and people, and Insights provides analytics."
      }
    ],
    "resources": [
      {
        "t": "Studio documentation",
        "u": "https://docs.uipath.com/studio"
      },
      {
        "t": "Orchestrator documentation",
        "u": "https://docs.uipath.com/orchestrator"
      },
      {
        "t": "Robot documentation",
        "u": "https://docs.uipath.com/robot"
      }
    ],
    "quiz": [
      {
        "q": "Which component is used to design and build automation workflows?",
        "options": [
          "Studio",
          "Orchestrator",
          "Assistant",
          "Insights"
        ],
        "answer": 0,
        "why": "Studio (desktop or web) is the design environment for automations."
      },
      {
        "q": "Where do you schedule unattended jobs and manage queues and assets?",
        "options": [
          "UiPath Assistant",
          "Studio Activities panel",
          "Windows Task Scheduler",
          "Orchestrator"
        ],
        "answer": 3,
        "why": "Orchestrator centrally manages jobs, triggers, queues and assets."
      },
      {
        "q": "What is the role of the UiPath Robot?",
        "options": [
          "Store packages in a feed",
          "Design workflows",
          "Execute automation packages on a machine",
          "Train ML models"
        ],
        "answer": 2,
        "why": "The robot is the runtime that executes the automation."
      },
      {
        "q": "In Automation Cloud, what contains services such as Orchestrator?",
        "options": [
          "A package",
          "A tenant",
          "A folder",
          "A project"
        ],
        "answer": 1,
        "why": "An organization has tenants, and services like Orchestrator are enabled per tenant."
      },
      {
        "q": "Which service orchestrates long-running business processes that combine agents, robots and people?",
        "options": [
          "Maestro",
          "StudioX",
          "Assistant",
          "Robot JavaScript add-on"
        ],
        "answer": 0,
        "why": "Maestro is UiPath's agentic orchestration layer for end-to-end processes."
      }
    ]
  },
  "s0-k2": {
    "topics": [
      {
        "title": "Sign up for Automation Cloud",
        "explain": "Create a free account at cloud.uipath.com (Community or trial). This creates an organization with a default tenant that already includes Orchestrator and other services, so you can publish and run automations without installing a server."
      },
      {
        "title": "Install Studio",
        "explain": "Download the Studio installer (UiPathStudio.msi or the user-mode installer) from the Automation Cloud Home/Downloads area. The installer includes Studio, the Robot and Assistant. Install in user mode for a personal setup or per-machine mode (admin) for shared or unattended machines."
      },
      {
        "title": "Sign in and connect",
        "explain": "On first launch, sign in with your Automation Cloud account. Interactive sign-in automatically connects Studio and Assistant to Orchestrator in your tenant, licenses Studio and lets you publish directly to Orchestrator feeds.",
        "example": "Status in Assistant shows 'Connected, Licensed' once sign-in succeeds."
      },
      {
        "title": "Choose a profile",
        "explain": "Studio offers profiles such as Studio (professional developer) and StudioX (business user). The Studio profile exposes all project types, full expressions and debugging tools needed for the developer certifications."
      },
      {
        "title": "Install browser extensions",
        "explain": "To automate web pages, install the UiPath browser extension for Chrome or Edge from Studio's Home > Tools page. Without it, UI Automation activities cannot reliably identify browser elements."
      }
    ],
    "resources": [
      {
        "t": "Studio installation guide",
        "u": "https://docs.uipath.com/studio"
      },
      {
        "t": "UiPath Academy",
        "u": "https://academy.uipath.com/"
      }
    ],
    "quiz": [
      {
        "q": "What is the simplest way to connect Studio to your cloud Orchestrator?",
        "options": [
          "Edit the registry",
          "Copy a .nupkg manually",
          "Install SQL Server",
          "Sign in interactively with your Automation Cloud account"
        ],
        "answer": 3,
        "why": "Interactive sign-in connects and licenses Studio and the robot automatically."
      },
      {
        "q": "Which components are installed by the Studio installer?",
        "options": [
          "Only Studio",
          "Orchestrator and Studio",
          "Studio, Robot and Assistant",
          "Only the Robot"
        ],
        "answer": 2,
        "why": "The Studio installer includes Studio, the Robot service/executor and Assistant."
      },
      {
        "q": "Where are Studio browser extensions installed from?",
        "options": [
          "Orchestrator Packages page",
          "Home > Tools in Studio",
          "Assistant Preferences only",
          "Windows Control Panel"
        ],
        "answer": 1,
        "why": "Studio's Tools page under Home installs Chrome, Edge and other extensions."
      },
      {
        "q": "Which Studio profile is intended for professional RPA developers?",
        "options": [
          "Studio",
          "Assistant",
          "StudioX",
          "Studio Lite"
        ],
        "answer": 0,
        "why": "The Studio profile provides full developer capabilities."
      },
      {
        "q": "Per-machine (service mode) installation is mainly required for:",
        "options": [
          "Attended personal use only",
          "Browsing documentation",
          "Using StudioX",
          "Unattended robots that run without a logged-in user"
        ],
        "answer": 3,
        "why": "Service-mode robots can create sessions for unattended execution and require an admin, per-machine install."
      }
    ]
  },
  "s0-k3": {
    "topics": [
      {
        "title": "Ribbon and Backstage",
        "explain": "The ribbon at the top holds Design and Debug tabs: create new sequences, manage packages, publish, analyze files and run/debug. The Home (Backstage) view lets you open/create projects, change settings, manage tools and see help."
      },
      {
        "title": "Activities panel",
        "explain": "The Activities panel lists all activities from installed packages; you search and drag them into the Designer. If an activity is missing, add its package via Manage Packages (for example UiPath.Excel.Activities or UiPath.Mail.Activities)."
      },
      {
        "title": "Project panel",
        "explain": "The Project panel shows the files of your project (.xaml workflows, .cs files, project.json, folders) and its dependencies. From here you can set the Main entry point, open workflows and edit project settings."
      },
      {
        "title": "Properties panel",
        "explain": "The Properties panel shows the configurable settings of the selected activity, such as Input, Output, Target, Options and Common properties like DisplayName, ContinueOnError and Timeout. Many properties accept expressions or variables."
      },
      {
        "title": "Variables and Arguments panels",
        "explain": "The Variables panel defines variables with name, type, scope (the container where they are visible) and default value. The Arguments panel defines In, Out and In/Out arguments used to pass data between workflows (for example with Invoke Workflow File) or into a process from Orchestrator.",
        "example": "Variable: invoiceTotal | Double | Scope: Main Sequence"
      },
      {
        "title": "Outline, Output and Error List",
        "explain": "The Outline panel shows the workflow structure for navigation, the Output panel shows logs and messages from runs, and the Error List shows validation errors that must be fixed before running."
      }
    ],
    "resources": [
      {
        "t": "Studio user interface",
        "u": "https://docs.uipath.com/studio"
      }
    ],
    "quiz": [
      {
        "q": "An activity you need is not listed in the Activities panel. What should you do first?",
        "options": [
          "Reinstall Studio",
          "Create a new project type",
          "Install its activity package via Manage Packages",
          "Restart Orchestrator"
        ],
        "answer": 2,
        "why": "Activities come from NuGet packages added to the project's dependencies."
      },
      {
        "q": "Where do you change the DisplayName or Timeout of a selected activity?",
        "options": [
          "Variables panel",
          "Properties panel",
          "Output panel",
          "Project panel"
        ],
        "answer": 1,
        "why": "Activity configuration lives in the Properties panel."
      },
      {
        "q": "What does a variable's Scope determine?",
        "options": [
          "Where in the workflow it can be accessed",
          "Its data type",
          "Its default value",
          "Whether it is logged"
        ],
        "answer": 0,
        "why": "Scope is the container (sequence/activity) within which the variable is visible."
      },
      {
        "q": "Which panel would you use to define data passed INTO a workflow invoked by another workflow?",
        "options": [
          "Variables",
          "Outline",
          "Snippets",
          "Arguments"
        ],
        "answer": 3,
        "why": "Arguments (In, Out, In/Out) pass data between workflows."
      },
      {
        "q": "Where do you see Log Message output while running a workflow in Studio?",
        "options": [
          "Outline panel",
          "Properties panel",
          "Output panel",
          "Activities panel"
        ],
        "answer": 2,
        "why": "The Output panel displays logs and messages during execution."
      }
    ]
  },
  "s0-k4": {
    "topics": [
      {
        "title": "Process projects",
        "explain": "A Process is a standalone automation with an entry point (usually Main.xaml) that is published to Orchestrator and executed by robots as jobs. This is the most common project type."
      },
      {
        "title": "Library projects",
        "explain": "A Library packages reusable components (workflows exposed as activities) into a .nupkg. Other projects install it as a dependency through Manage Packages, promoting reuse and consistency. Libraries are not run directly as jobs."
      },
      {
        "title": "Test Automation projects",
        "explain": "Test Automation projects contain test cases built with Given-When-Then structure and Verify activities. They can be linked to Test Manager and executed from Orchestrator Test Sets, including data-driven tests."
      },
      {
        "title": "Compatibility: Windows vs. Windows-Legacy",
        "explain": "Windows compatibility uses modern .NET (currently .NET 6/8) and is the recommended default for desktop automations. Windows-Legacy uses .NET Framework 4.6.1 and exists only for older projects; new development should not use it."
      },
      {
        "title": "Cross-platform",
        "explain": "Cross-platform projects run on Windows, Linux and macOS robots (including serverless cloud robots), but support only activities that do not rely on Windows desktop UI, such as API, Integration Service, data and many web activities.",
        "example": "Use Cross-platform for an API-only integration that should run on Serverless robots."
      },
      {
        "title": "Expression language",
        "explain": "When creating a project you choose VB or C# as the expression language. It cannot be easily switched later, so choose based on your team's standard."
      }
    ],
    "resources": [
      {
        "t": "Studio: project types and compatibility",
        "u": "https://docs.uipath.com/studio"
      }
    ],
    "quiz": [
      {
        "q": "You want to share reusable login workflows across many projects. Which project type should you create?",
        "options": [
          "Process",
          "Library",
          "Test Automation",
          "Template only"
        ],
        "answer": 1,
        "why": "Libraries publish reusable components that other projects consume as dependencies."
      },
      {
        "q": "Which compatibility is recommended for NEW Windows desktop automations?",
        "options": [
          "Windows",
          "Windows-Legacy",
          "Cross-platform only",
          "Any; they are identical"
        ],
        "answer": 0,
        "why": "Windows compatibility uses modern .NET and is the current default; Legacy is for older projects."
      },
      {
        "q": "A project must run on Linux serverless robots. Which compatibility do you choose?",
        "options": [
          "Windows",
          "Windows-Legacy",
          "Library",
          "Cross-platform"
        ],
        "answer": 3,
        "why": "Only Cross-platform projects run on Linux/macOS and serverless robots."
      },
      {
        "q": "Which project type is built around verifying application behavior with test cases?",
        "options": [
          "Library",
          "Process",
          "Test Automation",
          "Agent"
        ],
        "answer": 2,
        "why": "Test Automation projects contain test cases with verification activities."
      },
      {
        "q": "What is true of a Library project?",
        "options": [
          "It is started as a job from Orchestrator",
          "It is consumed as a dependency by other projects",
          "It must use Windows-Legacy",
          "It cannot contain workflows"
        ],
        "answer": 1,
        "why": "Libraries are installed as packages and their workflows appear as activities."
      }
    ]
  },
  "s0-k5": {
    "topics": [
      {
        "title": "Variables",
        "explain": "A variable is a named container that stores a value during execution. Each variable has a name, a data type, a scope and an optional default value. Use clear naming conventions such as camelCase.",
        "example": "customerName (String) = \"John\""
      },
      {
        "title": "Basic types",
        "explain": "String holds text, Int32 holds whole numbers, Double/Decimal hold numbers with decimals, Boolean holds True/False, and DateTime holds dates and times. Convert between types with methods like CInt, .ToString, Convert.ToInt32 or DateTime.ParseExact.",
        "example": "CInt(\"42\") + 1  ' = 43"
      },
      {
        "title": "Arrays",
        "explain": "An Array has a fixed size and holds items of one type, accessed by a zero-based index. Use arrays when the number of items is known and will not change.",
        "example": "names = {\"Ana\", \"Ben\"} : names(0) = \"Ana\""
      },
      {
        "title": "List(Of T)",
        "explain": "A List is a dynamic collection that can grow and shrink. Initialize it before use (New List(Of String)) and use Add, Remove, Count and Contains. In Studio you can use the Append Item to List activity or invoke methods.",
        "example": "New List(Of String) From {\"a\", \"b\"}"
      },
      {
        "title": "Dictionary(Of TKey, TValue)",
        "explain": "A Dictionary stores key-value pairs with unique keys for fast lookups, such as configuration settings. Initialize it, then read values with dict(\"key\") and check keys with ContainsKey.",
        "example": "config(\"OrchestratorQueue\").ToString"
      },
      {
        "title": "GenericValue and Object",
        "explain": "GenericValue can hold several simple types and converts automatically, but explicit types are preferred for clarity and fewer errors. Object can hold anything but requires casting (for example CType or .ToString) before use."
      }
    ],
    "resources": [
      {
        "t": "Studio: variables and data types",
        "u": "https://docs.uipath.com/studio"
      },
      {
        "t": "Visual Basic documentation",
        "u": "https://learn.microsoft.com/en-us/dotnet/visual-basic/"
      }
    ],
    "quiz": [
      {
        "q": "Which data type should store whether an invoice is approved?",
        "options": [
          "Boolean",
          "Int32",
          "String",
          "DateTime"
        ],
        "answer": 0,
        "why": "Boolean stores True/False values."
      },
      {
        "q": "What is the main difference between an Array and a List?",
        "options": [
          "Arrays are dynamic, Lists are fixed",
          "Arrays only hold strings",
          "Lists cannot be indexed",
          "Lists can grow and shrink, Arrays have a fixed size"
        ],
        "answer": 3,
        "why": "Arrays have a fixed length; Lists resize dynamically."
      },
      {
        "q": "What happens if you call Add on a List variable that was never initialized?",
        "options": [
          "It works normally",
          "The list auto-converts to an array",
          "A NullReferenceException (Object reference not set) is thrown",
          "Studio adds a default value"
        ],
        "answer": 2,
        "why": "Collections must be instantiated (New List(Of T)) before use."
      },
      {
        "q": "Which collection is best for looking up a value by a unique name?",
        "options": [
          "Array",
          "Dictionary",
          "Int32",
          "Queue item"
        ],
        "answer": 1,
        "why": "Dictionaries map unique keys to values for fast lookup."
      },
      {
        "q": "Given names = {\"Ana\",\"Ben\",\"Cid\"}, what is names(1)?",
        "options": [
          "Ben",
          "Cid",
          "Ana",
          "An error"
        ],
        "answer": 0,
        "why": "Indexes are zero-based, so index 1 is the second element."
      }
    ]
  },
  "s0-k6": {
    "topics": [
      {
        "title": "String methods",
        "explain": "Common .NET string methods include Trim, ToUpper/ToLower, Contains, StartsWith, Replace, Substring, Split, IndexOf and String.Format. Strings are immutable, so methods return a new string you must assign.",
        "example": "fullName.Split(\" \"c)(0).Trim"
      },
      {
        "title": "Conditions and operators",
        "explain": "In VB.NET use =, <>, And/AndAlso, Or/OrElse, Not; in C# use ==, !=, &&, ||, !. AndAlso/OrElse (and C# &&/||) short-circuit, which avoids errors such as checking a property on Nothing.",
        "example": "VB: Not String.IsNullOrEmpty(x) AndAlso x.Length > 3"
      },
      {
        "title": "Type conversion and dates",
        "explain": "Convert text to numbers with CInt, CDbl, Int32.Parse or Convert.ToDecimal; use Int32.TryParse to avoid exceptions. Format and parse dates with ToString(\"yyyy-MM-dd\") and DateTime.ParseExact with a culture.",
        "example": "Now.AddDays(-1).ToString(\"dd/MM/yyyy\")"
      },
      {
        "title": "Ternary / inline If",
        "explain": "VB.NET uses If(condition, trueValue, falseValue) and C# uses condition ? a : b to assign values inline without an If activity.",
        "example": "status = If(amount > 1000, \"Review\", \"Auto\")"
      },
      {
        "title": "LINQ basics",
        "explain": "LINQ queries collections and DataTables concisely with methods like Where, Select, Any, Count, First/FirstOrDefault, OrderBy and Sum. Use AsEnumerable on a DataTable to query its rows, and CopyToDataTable to get a DataTable back (check rows exist first).",
        "example": "dt.AsEnumerable().Where(Function(r) r(\"Status\").ToString = \"Open\").Count"
      }
    ],
    "resources": [
      {
        "t": "Visual Basic language reference",
        "u": "https://learn.microsoft.com/en-us/dotnet/visual-basic/"
      },
      {
        "t": "C# documentation",
        "u": "https://learn.microsoft.com/en-us/dotnet/csharp/"
      }
    ],
    "quiz": [
      {
        "q": "Which VB.NET expression returns the first word of fullName = \"Jane Doe\"?",
        "options": [
          "fullName.Substring(1)",
          "fullName.Replace(\" \", \"\")",
          "fullName.Split(\" \"c)(1)",
          "fullName.Split(\" \"c)(0)"
        ],
        "answer": 3,
        "why": "Split on space produces an array; index 0 is the first word."
      },
      {
        "q": "Why use AndAlso instead of And in VB.NET?",
        "options": [
          "It is faster to type",
          "It evaluates both sides always",
          "It short-circuits, skipping the second condition if the first is False",
          "It works only with strings"
        ],
        "answer": 2,
        "why": "AndAlso stops evaluating when the result is already known, preventing errors."
      },
      {
        "q": "Which expression safely converts text to an integer without throwing on invalid input?",
        "options": [
          "CInt(text)",
          "Int32.TryParse(text, result)",
          "Int32.Parse(text)",
          "text.ToInt"
        ],
        "answer": 1,
        "why": "TryParse returns False instead of throwing on invalid input."
      },
      {
        "q": "What does dt.AsEnumerable().Any(Function(r) r(\"Amount\").ToString = \"0\") return?",
        "options": [
          "A Boolean",
          "An Int32 count",
          "A DataTable",
          "A List of rows"
        ],
        "answer": 0,
        "why": "Any returns True if at least one element matches."
      },
      {
        "q": "Which is the VB.NET inline conditional syntax?",
        "options": [
          "cond ? a : b",
          "Switch(cond)",
          "IIF cond THEN a",
          "If(cond, a, b)"
        ],
        "answer": 3,
        "why": "VB.NET uses the If(condition, trueValue, falseValue) operator."
      }
    ]
  },
  "s0-k7": {
    "topics": [
      {
        "title": "Sequence",
        "explain": "A Sequence runs activities one after another from top to bottom. It is ideal for simple, linear steps and is the most common container inside larger workflows."
      },
      {
        "title": "Flowchart",
        "explain": "A Flowchart connects activities with arrows and supports branching via Flow Decision and Flow Switch, and can loop back to earlier steps. It suits complex business logic with multiple decision points and is easier for business users to read."
      },
      {
        "title": "State Machine",
        "explain": "A State Machine models a process as a finite set of states with Entry, Exit and Transitions guarded by conditions. It is used for processes that move between well-defined states, such as the Robotic Enterprise (RE) Framework (Init, Get Transaction Data, Process Transaction, End Process)."
      },
      {
        "title": "Choosing the right type",
        "explain": "Use Sequences for linear steps, Flowcharts for decision-heavy logic, and State Machines for transactional or state-driven processes. Best practice is to combine them: a State Machine or Flowchart at the top level and Sequences for detailed steps."
      },
      {
        "title": "Global Exception Handler",
        "explain": "A Global Exception Handler is a special workflow type that catches unhandled exceptions at project level and decides to Continue, Ignore, Retry or Abort. Only one per project can be set."
      }
    ],
    "resources": [
      {
        "t": "Studio: workflow design",
        "u": "https://docs.uipath.com/studio"
      }
    ],
    "quiz": [
      {
        "q": "Which workflow type is the foundation of the REFramework?",
        "options": [
          "Sequence",
          "Flowchart",
          "State Machine",
          "Global Exception Handler"
        ],
        "answer": 2,
        "why": "REFramework is built as a State Machine with Init, Get Transaction Data, Process and End states."
      },
      {
        "q": "Which workflow type is best for a simple linear series of steps?",
        "options": [
          "State Machine",
          "Sequence",
          "Flowchart",
          "Library"
        ],
        "answer": 1,
        "why": "Sequences execute activities in order and suit linear logic."
      },
      {
        "q": "Which activity creates a two-way branch inside a Flowchart?",
        "options": [
          "Flow Decision",
          "If",
          "Switch",
          "Transition"
        ],
        "answer": 0,
        "why": "Flow Decision is the Flowchart branching node with True/False outputs."
      },
      {
        "q": "In a State Machine, what moves execution from one state to another?",
        "options": [
          "Flow Decisions",
          "Breakpoints",
          "Arguments",
          "Transitions with conditions"
        ],
        "answer": 3,
        "why": "Transitions, optionally guarded by conditions, connect states."
      },
      {
        "q": "How many Global Exception Handlers can a project have set?",
        "options": [
          "Unlimited",
          "One per workflow",
          "One per project",
          "None in modern projects"
        ],
        "answer": 2,
        "why": "Only one Global Exception Handler can be configured per project."
      }
    ]
  },
  "s0-k8": {
    "topics": [
      {
        "title": "If",
        "explain": "The If activity evaluates a Boolean condition and runs the Then branch when True and the Else branch when False. Use Else If (in modern Studio) for multiple conditions."
      },
      {
        "title": "Switch",
        "explain": "Switch selects one case based on a value of a given type (TypeArgument such as String or Int32). A Default case runs when no case matches. It is cleaner than nested Ifs for many discrete values.",
        "example": "Switch on status: \"New\", \"Pending\", \"Closed\", Default"
      },
      {
        "title": "For Each and For Each Row",
        "explain": "For Each iterates over every item in a collection (Array, List, etc.), setting the current item variable each iteration. For Each Row in Data Table iterates rows of a DataTable. An index output can give the current position."
      },
      {
        "title": "While and Do While",
        "explain": "While checks the condition BEFORE each iteration, so its body may run zero times. Do While checks the condition AFTER the body, so it always runs at least once. Ensure the condition eventually becomes False to avoid infinite loops."
      },
      {
        "title": "Break and Continue",
        "explain": "Break exits the current loop immediately. Continue skips the rest of the current iteration and moves to the next item. Both are used inside For Each, While and Do While loops."
      },
      {
        "title": "Retry Scope",
        "explain": "Retry Scope repeats its Action block until a Condition is met or the number of retries is reached, useful for unstable steps like waiting for an element or a slow system."
      }
    ],
    "resources": [
      {
        "t": "Workflow activities (control flow)",
        "u": "https://docs.uipath.com/activities"
      }
    ],
    "quiz": [
      {
        "q": "Which loop always executes its body at least once?",
        "options": [
          "While",
          "Do While",
          "For Each",
          "Switch"
        ],
        "answer": 1,
        "why": "Do While evaluates the condition after the body executes."
      },
      {
        "q": "Inside a For Each, you want to skip the current item and proceed to the next. Which activity?",
        "options": [
          "Continue",
          "Break",
          "Terminate Workflow",
          "Throw"
        ],
        "answer": 0,
        "why": "Continue skips the rest of the current iteration."
      },
      {
        "q": "When does the Default case of a Switch run?",
        "options": [
          "Always first",
          "Never",
          "When the expression is True",
          "When no case matches the expression"
        ],
        "answer": 3,
        "why": "Default handles values that do not match any defined case."
      },
      {
        "q": "A While loop's condition is False at the start. How many times does its body run?",
        "options": [
          "Once",
          "Until error",
          "Zero times",
          "Twice"
        ],
        "answer": 2,
        "why": "While checks the condition first, so the body is skipped."
      },
      {
        "q": "Which activity repeats an action until a condition is satisfied or a retry limit is reached?",
        "options": [
          "Parallel",
          "Retry Scope",
          "Pick",
          "Delay"
        ],
        "answer": 1,
        "why": "Retry Scope retries its action based on a condition and number of retries."
      }
    ]
  },
  "s0-k9": {
    "topics": [
      {
        "title": "Debug modes",
        "explain": "Run executes without debugging features; Debug File/Debug runs with breakpoints, highlighting and panels. Run to this Activity and Run from this Activity help focus on a specific part of a workflow."
      },
      {
        "title": "Breakpoints",
        "explain": "Toggle a breakpoint (F9) on an activity to pause execution before it runs. Conditional breakpoints pause only when an expression is True or after a hit count. Breakpoints are ignored when using Run instead of Debug."
      },
      {
        "title": "Step Into, Step Over, Step Out",
        "explain": "Step Into (F11) goes inside the next activity or invoked workflow one activity at a time. Step Over (F10) executes the next activity or container as a whole without opening it. Step Out (Shift+F11) finishes the current container and returns to the parent."
      },
      {
        "title": "Locals, Watch and Immediate panels",
        "explain": "While paused, the Locals panel shows current values of variables, arguments and the last exception. The Watch panel tracks chosen expressions, and the Immediate panel evaluates expressions on the fly.",
        "example": "Immediate panel: dtInvoices.Rows.Count"
      },
      {
        "title": "Logging with Log Message",
        "explain": "Log Message writes messages at levels Trace, Info, Warn, Error and Fatal. Logs appear in the Output panel in Studio and are sent to Orchestrator when running there; use Add Log Fields to include custom fields. Avoid logging sensitive data."
      },
      {
        "title": "Highlight, Slow Step and Continue on Exception",
        "explain": "Highlight Elements and Highlight Activities show what is executing; Slow Step slows execution for observation. When an exception occurs while debugging, you can Retry, Ignore, Continue or Stop to investigate."
      }
    ],
    "resources": [
      {
        "t": "Studio: debugging",
        "u": "https://docs.uipath.com/studio"
      }
    ],
    "quiz": [
      {
        "q": "You paused at an Invoke Workflow File activity and want to debug inside the invoked workflow. Which command?",
        "options": [
          "Step Into",
          "Step Over",
          "Step Out",
          "Continue"
        ],
        "answer": 0,
        "why": "Step Into enters the invoked workflow or container."
      },
      {
        "q": "Which panel shows current variable values while debugging is paused?",
        "options": [
          "Outline",
          "Activities",
          "Project",
          "Locals"
        ],
        "answer": 3,
        "why": "The Locals panel displays variables, arguments and exceptions in the current scope."
      },
      {
        "q": "Which panel lets you evaluate an expression like dt.Rows.Count during a pause?",
        "options": [
          "Output",
          "Error List",
          "Immediate",
          "Properties"
        ],
        "answer": 2,
        "why": "The Immediate panel evaluates expressions at runtime while paused."
      },
      {
        "q": "A breakpoint did not pause execution. What is the most likely reason?",
        "options": [
          "The variable was not initialized",
          "You used Run instead of Debug",
          "Orchestrator is offline",
          "The log level was Info"
        ],
        "answer": 1,
        "why": "Run ignores breakpoints; Debug honors them."
      },
      {
        "q": "Which Log Message level is appropriate for a recoverable unexpected situation that should be noticed?",
        "options": [
          "Warn",
          "Trace",
          "Info",
          "Verbose"
        ],
        "answer": 0,
        "why": "Warn indicates a potential issue that did not stop execution."
      }
    ]
  },
  "s3-k0": {
    "topics": [
      {
        "title": "Three kinds of workers",
        "explain": "In agentic automation, robots execute deterministic, rule-based steps reliably; AI agents handle reasoning, unstructured data and dynamic decisions; humans provide judgment, approvals and accountability. UiPath orchestrates all three together."
      },
      {
        "title": "When to use a robot",
        "explain": "Use RPA robots or API workflows when the steps are predictable, rules are clear and accuracy must be exact, such as entering data into a system of record or moving files."
      },
      {
        "title": "When to use an agent",
        "explain": "Use an agent when the task needs understanding of natural language, classification, summarization, choosing between options or planning which tools to call, for example triaging emails or researching a customer case."
      },
      {
        "title": "When to keep humans in the loop",
        "explain": "Involve humans for high-risk, regulated or low-confidence decisions, approvals, and exceptions. In UiPath this is typically done via Action Center tasks or agent escalations."
      },
      {
        "title": "Orchestrating with Maestro",
        "explain": "UiPath Maestro models end-to-end processes (BPMN-based) that combine agents, robots, API workflows and human tasks, with monitoring and process optimization across the lifecycle.",
        "example": "Maestro: Agent classifies claim -> Robot updates claims system -> Human approves payouts above a threshold."
      }
    ],
    "resources": [
      {
        "t": "UiPath Agents documentation",
        "u": "https://docs.uipath.com/agents"
      },
      {
        "t": "UiPath Maestro documentation",
        "u": "https://docs.uipath.com/maestro"
      }
    ],
    "quiz": [
      {
        "q": "Which task is best assigned to an AI agent rather than a robot?",
        "options": [
          "Copying fixed cells between spreadsheets",
          "Renaming files with a fixed pattern",
          "Clicking a static button every hour",
          "Classifying free-text customer emails by intent"
        ],
        "answer": 3,
        "why": "Understanding unstructured text and deciding intent requires LLM reasoning."
      },
      {
        "q": "Why keep a human in the loop for some agentic processes?",
        "options": [
          "Agents cannot read text",
          "Robots require human clicks",
          "For high-risk or low-confidence decisions requiring accountability",
          "To avoid using Orchestrator"
        ],
        "answer": 2,
        "why": "Humans provide oversight where errors are costly or confidence is low."
      },
      {
        "q": "Which UiPath component orchestrates long-running processes across agents, robots and people?",
        "options": [
          "Studio Desktop",
          "Maestro",
          "Assistant",
          "UI Explorer"
        ],
        "answer": 1,
        "why": "Maestro is the agentic orchestration layer."
      },
      {
        "q": "A step must update a financial ledger with exact, deterministic values. What should perform it?",
        "options": [
          "A robot or API workflow",
          "An LLM free-text response",
          "A human always",
          "An evaluation set"
        ],
        "answer": 0,
        "why": "Deterministic, precise updates are best done by robots/APIs."
      },
      {
        "q": "What is a key strength of agents compared to robots?",
        "options": [
          "Guaranteed identical output every run",
          "Running without any governance",
          "No need for prompts",
          "Adapting to variation and reasoning over context"
        ],
        "answer": 3,
        "why": "Agents reason and adapt; robots provide deterministic repeatability."
      }
    ]
  },
  "s3-k1": {
    "topics": [
      {
        "title": "Large language models",
        "explain": "An LLM is a model trained on vast text that predicts the next tokens. It can summarize, classify, extract and reason, but its output is probabilistic, so the same prompt may produce different answers."
      },
      {
        "title": "Prompts",
        "explain": "The system prompt defines the agent's role, goals, constraints, tone and output format; the user prompt supplies the specific task and input data. Clear, specific instructions with examples and explicit rules produce more reliable results."
      },
      {
        "title": "Context and tokens",
        "explain": "The model only knows what is in its training data plus the context you send (prompt, inputs, retrieved documents, tool results). The context window is limited in tokens, so provide relevant, concise information. Grounding with company data reduces guessing."
      },
      {
        "title": "Tools",
        "explain": "Tools let an agent act or fetch data beyond the model: calling processes, APIs, Integration Service activities or other agents. The LLM decides when to call a tool based on the tool's name, description and input schema, so describe tools clearly."
      },
      {
        "title": "Hallucinations",
        "explain": "A hallucination is confident but false or fabricated output. Mitigate it with context grounding, instructions to answer only from provided data or say 'I don't know', structured outputs, lower temperature and evaluations."
      },
      {
        "title": "Guardrails",
        "explain": "Guardrails constrain agent behavior: input/output validation, restrictions on tool calls, PII masking, escalation to humans and policy enforcement through the AI Trust Layer. They keep agents safe and compliant."
      }
    ],
    "resources": [
      {
        "t": "UiPath Agents documentation",
        "u": "https://docs.uipath.com/agents"
      }
    ],
    "quiz": [
      {
        "q": "Which part of an agent's prompt defines its role, rules and output format?",
        "options": [
          "User prompt",
          "Tool description",
          "System prompt",
          "Eval set"
        ],
        "answer": 2,
        "why": "The system prompt sets persistent instructions and constraints."
      },
      {
        "q": "What is a hallucination?",
        "options": [
          "A slow model response",
          "Confident output that is false or not supported by data",
          "A tool timeout",
          "A guardrail violation log"
        ],
        "answer": 1,
        "why": "Hallucinations are fabricated or unsupported outputs."
      },
      {
        "q": "Which technique MOST directly reduces hallucinations about company policy?",
        "options": [
          "Grounding the agent with an index of policy documents",
          "Increasing temperature",
          "Removing the system prompt",
          "Adding more tools unrelated to policy"
        ],
        "answer": 0,
        "why": "Context grounding provides authoritative data to base answers on."
      },
      {
        "q": "How does an agent decide which tool to call?",
        "options": [
          "Randomly",
          "Only the first tool listed",
          "Always calls all tools",
          "Based on the tool's name, description and schema in context"
        ],
        "answer": 3,
        "why": "The LLM uses tool metadata to choose the appropriate tool."
      },
      {
        "q": "Why might the same prompt yield different outputs?",
        "options": [
          "Prompts are encrypted",
          "Orchestrator caches responses",
          "LLM generation is probabilistic",
          "Tools change the model weights"
        ],
        "answer": 2,
        "why": "LLMs sample tokens, so outputs can vary between runs."
      }
    ]
  },
  "s3-k2": {
    "topics": [
      {
        "title": "Creating an agent",
        "explain": "In Studio Web, create a new Agent (autonomous low-code agent) inside a solution. Agent Builder provides a canvas to define prompts, inputs/outputs, tools, contexts, escalations and evaluations, and to choose the LLM model."
      },
      {
        "title": "System and user prompts",
        "explain": "The system prompt describes who the agent is, its goal, step-by-step instructions, constraints and how to use tools. The user prompt contains the task for each run and can reference input arguments with placeholders.",
        "example": "User prompt: Classify this email: {{emailBody}}"
      },
      {
        "title": "Input and output arguments",
        "explain": "Inputs define the data passed into the agent when it runs (from a process, Maestro, or Orchestrator); outputs define a structured schema the agent must return, such as category and confidence. Structured outputs make results easy for downstream automations to consume."
      },
      {
        "title": "Model settings",
        "explain": "You select the LLM and settings such as temperature and maximum iterations. Lower temperature gives more consistent, deterministic answers; max iterations limits how many reasoning/tool-call loops the agent can perform."
      },
      {
        "title": "Testing and debugging",
        "explain": "Use the Debug/Test run in Agent Builder with sample inputs to see the execution trace: the LLM calls, tool calls, inputs and outputs. Traces help refine prompts and tool descriptions before publishing."
      }
    ],
    "resources": [
      {
        "t": "UiPath Agents documentation",
        "u": "https://docs.uipath.com/agents"
      },
      {
        "t": "UiPath Academy",
        "u": "https://academy.uipath.com/"
      }
    ],
    "quiz": [
      {
        "q": "Where are low-code agents built in UiPath?",
        "options": [
          "UiPath Assistant",
          "Agent Builder in Studio Web",
          "Orchestrator Queues",
          "UI Explorer"
        ],
        "answer": 1,
        "why": "Agent Builder in Studio Web is the low-code agent design environment."
      },
      {
        "q": "How should a downstream robot reliably consume an agent's result?",
        "options": [
          "Define structured output arguments",
          "Parse free text with regex",
          "Read the trace log",
          "Screenshot the response"
        ],
        "answer": 0,
        "why": "Output arguments with a schema produce predictable, structured results."
      },
      {
        "q": "How do you inject an input argument into the user prompt?",
        "options": [
          "Hard-code values",
          "Put it in a queue item",
          "Use a Log Message",
          "Reference the argument with a placeholder in the prompt"
        ],
        "answer": 3,
        "why": "Prompts can reference input arguments so each run includes its specific data."
      },
      {
        "q": "You need more consistent, less creative answers. Which setting do you lower?",
        "options": [
          "Max iterations",
          "Number of tools",
          "Temperature",
          "Timeout"
        ],
        "answer": 2,
        "why": "Lower temperature reduces randomness in generation."
      },
      {
        "q": "What helps you understand which tools the agent called during a test run?",
        "options": [
          "The Variables panel",
          "The execution trace",
          "Package version notes",
          "Robot logs only"
        ],
        "answer": 1,
        "why": "Traces show each LLM step, tool call, input and output."
      }
    ]
  },
  "s3-k3": {
    "topics": [
      {
        "title": "Why tools matter",
        "explain": "Tools let an agent take action and retrieve data beyond what the LLM knows. Without tools an agent can only produce text; with tools it can query systems, update records or delegate work."
      },
      {
        "title": "Processes and automations as tools",
        "explain": "Published processes (RPA workflows, API workflows) deployed in Orchestrator can be added as tools. Their input/output arguments become the tool's schema, so keep arguments clearly named and documented."
      },
      {
        "title": "Integration Service activities",
        "explain": "Connector activities from Integration Service (e.g. Salesforce, ServiceNow, Gmail, Slack) can be added as tools using an existing connection. This gives agents API access to SaaS apps without building a workflow."
      },
      {
        "title": "Agents as tools",
        "explain": "Another published agent can be used as a tool, enabling multi-agent designs where a coordinator delegates specialized subtasks (e.g. a research agent and a writing agent)."
      },
      {
        "title": "Tool descriptions and guardrails",
        "explain": "Write a clear description of what each tool does and when to use it, because the LLM uses it to choose tools. Limit tools to what is needed, and add guardrails or escalations for risky actions such as payments.",
        "example": "Tool: GetInvoiceStatus - 'Returns status for a given invoice number. Use when the user asks about an invoice.'"
      }
    ],
    "resources": [
      {
        "t": "UiPath Agents documentation",
        "u": "https://docs.uipath.com/agents"
      },
      {
        "t": "Integration Service documentation",
        "u": "https://docs.uipath.com/integration-service"
      }
    ],
    "quiz": [
      {
        "q": "What defines the input schema of a process used as an agent tool?",
        "options": [
          "The process's input/output arguments",
          "The robot's machine name",
          "The queue name",
          "The Studio theme"
        ],
        "answer": 0,
        "why": "Process arguments are exposed as the tool's inputs and outputs."
      },
      {
        "q": "Which tool type gives an agent direct API access to apps like Salesforce through a configured connection?",
        "options": [
          "Breakpoint",
          "Log Message",
          "Local variable",
          "Integration Service activity"
        ],
        "answer": 3,
        "why": "Integration Service connectors provide API-based activities usable as tools."
      },
      {
        "q": "Why is a clear tool description important?",
        "options": [
          "It is shown only to admins",
          "It sets the robot license",
          "The LLM uses it to decide when and how to call the tool",
          "It encrypts tool data"
        ],
        "answer": 2,
        "why": "Tool selection relies on name and description."
      },
      {
        "q": "A coordinator agent delegates a specialized subtask to another published agent. This is:",
        "options": [
          "A queue trigger",
          "Using an agent as a tool",
          "A state machine transition",
          "An evaluator"
        ],
        "answer": 1,
        "why": "Agents can be added as tools to other agents."
      },
      {
        "q": "What must be true for an RPA process to be added as an agent tool?",
        "options": [
          "It must be published/deployed so it can be invoked",
          "It must be a Library",
          "It must use Windows-Legacy",
          "It cannot have arguments"
        ],
        "answer": 0,
        "why": "Tools reference published, deployable automations."
      }
    ]
  },
  "s3-k4": {
    "topics": [
      {
        "title": "What context grounding is",
        "explain": "Context grounding supplies an agent with relevant enterprise information at runtime so answers are based on your data, not just the model's training. It is UiPath's retrieval-augmented generation (RAG) capability."
      },
      {
        "title": "Indexes",
        "explain": "An index is created in Orchestrator from a data source such as an Orchestrator storage bucket or connected sources (e.g. SharePoint, Google Drive via Integration Service). Documents are ingested, chunked and embedded so they can be searched semantically."
      },
      {
        "title": "Adding context to an agent",
        "explain": "In Agent Builder you add a context that points to an index and describe when to use it. At runtime the agent retrieves the most relevant chunks for the query and includes them in its prompt."
      },
      {
        "title": "Keeping knowledge fresh",
        "explain": "Re-run or schedule index ingestion when source documents change so the agent uses up-to-date content. Remove outdated documents to avoid conflicting answers."
      },
      {
        "title": "Best practices",
        "explain": "Use clean, well-structured documents, scope indexes to a topic, instruct the agent to answer only from retrieved context and to cite or say it does not know, and verify with evaluations."
      }
    ],
    "resources": [
      {
        "t": "UiPath Agents documentation",
        "u": "https://docs.uipath.com/agents"
      },
      {
        "t": "Orchestrator documentation",
        "u": "https://docs.uipath.com/orchestrator"
      }
    ],
    "quiz": [
      {
        "q": "What is the main purpose of context grounding?",
        "options": [
          "Speed up robots",
          "Schedule jobs",
          "Encrypt prompts",
          "Base agent answers on relevant enterprise data"
        ],
        "answer": 3,
        "why": "Grounding retrieves relevant data to inform the LLM's response."
      },
      {
        "q": "Which is a common data source for a context grounding index?",
        "options": [
          "A Log Message",
          "A breakpoint",
          "An Orchestrator storage bucket",
          "A robot license"
        ],
        "answer": 2,
        "why": "Storage buckets (and connected sources) supply documents to indexes."
      },
      {
        "q": "Policy documents were updated. What should you do so the agent uses the new content?",
        "options": [
          "Raise temperature",
          "Re-sync/re-ingest the index",
          "Delete the agent",
          "Add a Switch activity"
        ],
        "answer": 1,
        "why": "Indexes must be re-ingested to reflect changed documents."
      },
      {
        "q": "Context grounding is an implementation of which pattern?",
        "options": [
          "Retrieval-augmented generation (RAG)",
          "Model fine-tuning",
          "Screen scraping",
          "Queue-based load balancing"
        ],
        "answer": 0,
        "why": "It retrieves relevant chunks and augments the prompt at runtime."
      },
      {
        "q": "Which instruction helps reduce hallucinations when using grounding?",
        "options": [
          "'Answer creatively'",
          "'Always call every tool'",
          "'Ignore retrieved documents'",
          "'Answer only from the provided context; say you don't know otherwise'"
        ],
        "answer": 3,
        "why": "Constraining answers to retrieved context limits fabrication."
      }
    ]
  },
  "s3-k5": {
    "topics": [
      {
        "title": "Why escalate",
        "explain": "Escalations hand control to a human when an agent lacks confidence, hits a policy boundary or needs approval. This keeps humans accountable for sensitive decisions."
      },
      {
        "title": "Action Center",
        "explain": "Action Center is where humans receive and complete tasks (actions) such as forms, approvals and validations. Tasks are assigned to users or groups, have priorities and can be tracked in Orchestrator folders."
      },
      {
        "title": "Configuring escalations in an agent",
        "explain": "In Agent Builder you add an escalation backed by an action app or form, define its inputs (what the human sees) and outputs (what the human returns), assign recipients and describe when the agent should escalate."
      },
      {
        "title": "Agent behavior during escalation",
        "explain": "When escalating, the agent run is suspended and waits for the human's response, then resumes using the returned data. Escalation outcomes can also be stored as agent memory to improve future decisions."
      },
      {
        "title": "Human-in-the-loop in RPA and Maestro",
        "explain": "In coded or RPA workflows, long-running orchestration processes use Create Form Task / Create Action App Task and Wait for Task and Resume, which suspend the job without consuming a robot. Maestro processes include user tasks for the same purpose."
      }
    ],
    "resources": [
      {
        "t": "Action Center documentation",
        "u": "https://docs.uipath.com/action-center"
      },
      {
        "t": "UiPath Agents documentation",
        "u": "https://docs.uipath.com/agents"
      }
    ],
    "quiz": [
      {
        "q": "Where does a human complete tasks created by an agent escalation?",
        "options": [
          "Test Manager",
          "Studio Output panel",
          "Action Center",
          "UI Explorer"
        ],
        "answer": 2,
        "why": "Action Center hosts human tasks such as approvals and validations."
      },
      {
        "q": "What happens to the agent run while waiting for a human response?",
        "options": [
          "It fails",
          "It is suspended and resumes after the task is completed",
          "It restarts from the beginning",
          "It continues with random data"
        ],
        "answer": 1,
        "why": "Escalations suspend the run until the human responds."
      },
      {
        "q": "In an RPA long-running workflow, which activity pauses the job until a human completes a task?",
        "options": [
          "Wait for Form Task and Resume",
          "Delay",
          "Retry Scope",
          "Message Box"
        ],
        "answer": 0,
        "why": "Wait for ... Task and Resume suspends the job without holding a robot."
      },
      {
        "q": "When is escalation MOST appropriate?",
        "options": [
          "For every trivial step",
          "Only during debugging",
          "Never in production",
          "For low-confidence or high-risk decisions"
        ],
        "answer": 3,
        "why": "Escalate where human judgment or approval adds value or is required."
      },
      {
        "q": "What defines what the human sees and returns in an agent escalation?",
        "options": [
          "The agent's temperature",
          "The robot's log level",
          "The escalation's input and output fields",
          "The package version"
        ],
        "answer": 2,
        "why": "Escalation inputs and outputs define the task data exchanged with the human."
      }
    ]
  },
  "s3-k6": {
    "topics": [
      {
        "title": "Why evaluate agents",
        "explain": "Because LLM outputs vary, you need systematic evaluations to measure quality and catch regressions when you change prompts, tools or models. Evaluations make agent quality measurable before and after publishing."
      },
      {
        "title": "Evaluation sets",
        "explain": "An evaluation set is a collection of test cases, each with inputs and the expected output or behavior. You can create them manually, or from debug runs and traces, and should include normal, edge and adversarial cases."
      },
      {
        "title": "Evaluators",
        "explain": "Evaluators score agent results. Deterministic evaluators include exact match or JSON similarity; LLM-as-a-judge evaluators score semantic similarity or correctness against criteria; trajectory evaluators check whether the agent used the expected tools and steps."
      },
      {
        "title": "Iterating on quality",
        "explain": "Run evaluations, review failures and traces, then refine prompts, tool descriptions, context or model settings and re-run. Track the score over time and require a target score before publishing a new version.",
        "example": "Score 72% -> clarify output format in system prompt -> re-run -> 91%"
      },
      {
        "title": "Production monitoring",
        "explain": "After deployment, monitor agent traces, feedback and health in Orchestrator/Agents views, and add real failing cases back into eval sets to continuously improve."
      }
    ],
    "resources": [
      {
        "t": "UiPath Agents documentation",
        "u": "https://docs.uipath.com/agents"
      }
    ],
    "quiz": [
      {
        "q": "What does an evaluation set contain?",
        "options": [
          "Robot licenses",
          "Test cases with inputs and expected outputs",
          "Queue items",
          "Orchestrator assets"
        ],
        "answer": 1,
        "why": "Eval sets are collections of inputs paired with expected results."
      },
      {
        "q": "Which evaluator checks whether the agent called the expected tools in the right order?",
        "options": [
          "Trajectory evaluator",
          "Exact match",
          "Log level evaluator",
          "Regex activity"
        ],
        "answer": 0,
        "why": "Trajectory evaluators assess the agent's path and tool usage."
      },
      {
        "q": "For free-text answers whose wording may differ but meaning should match, which evaluator fits best?",
        "options": [
          "Exact match",
          "No evaluator",
          "Boolean equality",
          "LLM-as-a-judge semantic similarity"
        ],
        "answer": 3,
        "why": "Semantic evaluators judge meaning instead of exact wording."
      },
      {
        "q": "Your eval score dropped after editing the system prompt. What is this an example of?",
        "options": [
          "Escalation",
          "Context grounding",
          "Detecting a regression",
          "Package versioning"
        ],
        "answer": 2,
        "why": "Re-running evals after changes reveals regressions."
      },
      {
        "q": "What is a good source of new evaluation cases after deployment?",
        "options": [
          "Random strings",
          "Real runs/traces that produced wrong results",
          "Studio themes",
          "Robot machine names"
        ],
        "answer": 1,
        "why": "Production failures make valuable test cases to prevent recurrence."
      }
    ]
  },
  "s3-k7": {
    "topics": [
      {
        "title": "What the AI Trust Layer is",
        "explain": "The AI Trust Layer is UiPath's governance layer for all generative AI traffic in the platform. It controls which models and features can be used, protects data and records usage for auditing."
      },
      {
        "title": "Data privacy",
        "explain": "Calls to third-party LLMs through UiPath use agreements so that customer data is not retained or used to train models. PII and sensitive data masking can be applied, and you can bring your own model or subscription (BYOM/BYOS) to keep data in your approved provider."
      },
      {
        "title": "Governance policies",
        "explain": "Admins use Automation Ops governance policies to enable or disable AI features and specific models per tenant, group or user, ensuring only approved AI capabilities are used."
      },
      {
        "title": "Auditing and observability",
        "explain": "The AI Trust Layer audit log records prompts, responses, the product/feature, user and model used, supporting compliance reviews. Usage summaries help track consumption of AI units."
      },
      {
        "title": "Responsible AI",
        "explain": "Responsible AI means designing agents that are transparent, fair, secure and accountable: limit permissions, keep humans in the loop for impactful decisions, validate outputs, test with evaluations and document intended use."
      }
    ],
    "resources": [
      {
        "t": "UiPath Agents documentation",
        "u": "https://docs.uipath.com/agents"
      }
    ],
    "quiz": [
      {
        "q": "What is the primary purpose of the AI Trust Layer?",
        "options": [
          "Govern and secure generative AI usage across the platform",
          "Design UI selectors",
          "Schedule robots",
          "Store packages"
        ],
        "answer": 0,
        "why": "It governs AI models, data handling and auditing."
      },
      {
        "q": "Where can an admin disable a specific generative AI feature for a group of users?",
        "options": [
          "Excel activities",
          "Studio Variables panel",
          "Robot settings file only",
          "Automation Ops governance policies"
        ],
        "answer": 3,
        "why": "Governance policies control AI feature and model availability."
      },
      {
        "q": "What does the AI Trust Layer audit log record?",
        "options": [
          "Only robot heartbeats",
          "Only failed jobs",
          "Prompts, responses, user, feature and model used",
          "Studio keyboard shortcuts"
        ],
        "answer": 2,
        "why": "The audit log tracks AI calls for compliance."
      },
      {
        "q": "Which option lets an organization use its own LLM subscription with UiPath?",
        "options": [
          "Windows-Legacy compatibility",
          "Bring your own model/subscription",
          "Global Exception Handler",
          "Attended robots"
        ],
        "answer": 1,
        "why": "BYOM/BYOS routes AI calls through the customer's approved provider."
      },
      {
        "q": "Which practice reflects responsible AI for agents?",
        "options": [
          "Keep humans in the loop for impactful decisions and evaluate outputs",
          "Give agents unrestricted access to all systems",
          "Disable all logging",
          "Never test agents"
        ],
        "answer": 0,
        "why": "Human oversight and evaluation are core responsible AI practices."
      }
    ]
  },
  "s3-k8": {
    "topics": [
      {
        "title": "Publishing an agent",
        "explain": "From Studio Web, publish the agent (within its solution) to the Orchestrator tenant feed or a personal workspace. Publishing creates a versioned package that can then be deployed to a folder."
      },
      {
        "title": "Deploying to a folder",
        "explain": "Deploy the published package as an agent process in an Orchestrator folder (often via solution deployment). Configure the resources it depends on, such as connections, processes used as tools, indexes and Action Center apps, in that folder."
      },
      {
        "title": "Running agents",
        "explain": "Agents run as jobs in Orchestrator. They can be started manually from Orchestrator or Assistant, by triggers (time, queue, Integration Service event), from another automation, from Maestro, or via the Orchestrator API with input arguments."
      },
      {
        "title": "Runtime and licensing",
        "explain": "Agents execute on UiPath-hosted serverless runtime and consume AI/agent units, plus robot units for any RPA tools they invoke. Ensure the folder has the needed runtime and the user/robot account has permissions."
      },
      {
        "title": "Monitoring and versions",
        "explain": "Monitor agent jobs, traces, escalations and costs in Orchestrator and the Agents views. Update to a newer package version or roll back to a previous one by changing the process version in the folder."
      }
    ],
    "resources": [
      {
        "t": "Orchestrator documentation",
        "u": "https://docs.uipath.com/orchestrator"
      },
      {
        "t": "UiPath Agents documentation",
        "u": "https://docs.uipath.com/agents"
      }
    ],
    "quiz": [
      {
        "q": "What must happen after publishing an agent before it can run as a job in a folder?",
        "options": [
          "Nothing; it runs automatically everywhere",
          "It must be converted to a Library",
          "It must be installed in Studio Desktop",
          "It must be deployed as a process in an Orchestrator folder"
        ],
        "answer": 3,
        "why": "Published packages must be deployed to a folder to run."
      },
      {
        "q": "Which is a valid way to start an agent job automatically when a new item is added to a queue?",
        "options": [
          "Log Message",
          "Breakpoint",
          "Queue trigger",
          "Variables panel"
        ],
        "answer": 2,
        "why": "Orchestrator queue triggers start processes, including agents, when items arrive."
      },
      {
        "q": "A new agent version performs worse. How do you revert quickly?",
        "options": [
          "Delete Orchestrator",
          "Change the process to the previous package version",
          "Reinstall Studio",
          "Edit the trace"
        ],
        "answer": 1,
        "why": "Processes can be rolled back to an earlier package version."
      },
      {
        "q": "Where do agent jobs typically execute?",
        "options": [
          "On UiPath-hosted serverless runtime",
          "Only on Windows-Legacy attended robots",
          "Inside the Studio Designer",
          "In Test Manager"
        ],
        "answer": 0,
        "why": "Agents run on cloud serverless runtime managed by UiPath."
      },
      {
        "q": "An agent uses a process as a tool but fails in production with 'process not found'. What is the likely cause?",
        "options": [
          "The agent has no system prompt",
          "Temperature too low",
          "Too many eval cases",
          "The tool process is not deployed in the agent's folder"
        ],
        "answer": 3,
        "why": "Tool dependencies must exist and be accessible in the folder where the agent runs."
      }
    ]
  }
});
