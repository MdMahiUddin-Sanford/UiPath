window.CONTENT = window.CONTENT || {};
Object.assign(window.CONTENT, {
  "s1-k0": {
    "topics": [
      {
        "title": "Use Application/Browser scope",
        "explain": "In the modern experience, every UI activity lives inside a Use Application/Browser container. It identifies the target application or browser window, can open it if it is not running (Open option), and can close it at the end (Close option). All child activities target elements relative to this window.",
        "example": "Use Application/Browser > Browser URL: \"https://example.com\" > Open: IfNotOpen, Close: Never"
      },
      {
        "title": "Click and Type Into",
        "explain": "Click simulates a mouse click on an indicated element; Type Into writes text into a field. Both support input methods: Simulate and Chromium API are fast and work in the background, while Hardware Events imitates a real user and is the most compatible but slowest. Type Into has an Empty field option to clear existing text first.",
        "example": "Type Into > Text: in_Username, Empty field: Clear (Ctrl+A, Del)"
      },
      {
        "title": "Get Text and other extraction",
        "explain": "Get Text reads the visible text of a UI element and stores it in a String variable. For tabular data, use Table Extraction (Extract Table Data) which outputs a DataTable. Get Attribute returns a specific property such as 'aaname' or 'href'.",
        "example": "Get Text > Save to: strInvoiceTotal"
      },
      {
        "title": "Check App State",
        "explain": "Check App State waits (up to a timeout) for an element to appear or disappear and then branches into Target appears / Target does not appear. It replaces older Element Exists / On Element Appear patterns and is ideal for handling pop-ups or verifying that a page has loaded.",
        "example": "Check App State: Wait for 'appear', Timeout 5s -> handle optional pop-up"
      },
      {
        "title": "Targeting methods and verification",
        "explain": "Modern activities use a Unified Target: strict selector, fuzzy selector, image, and anchors can be combined for reliability. Many activities also offer Verify execution, which checks that the expected result appeared after the action (for example a new element after a click).",
        "example": "Click > Verify execution: element 'Welcome' appears"
      },
      {
        "title": "Input actions best practices",
        "explain": "Prefer background-capable input methods (Simulate/Chromium API) for unattended robots, use Hardware Events only when the app does not react to the others. Use Keyboard Shortcuts for hotkeys and set reasonable timeouts instead of fixed Delay activities.",
        "example": "Keyboard Shortcuts: [k(enter)]"
      }
    ],
    "resources": [
      {
        "t": "UiPath Studio documentation",
        "u": "https://docs.uipath.com/studio"
      },
      {
        "t": "UI Automation activities",
        "u": "https://docs.uipath.com/activities"
      },
      {
        "t": "UiPath Academy",
        "u": "https://academy.uipath.com/"
      }
    ],
    "quiz": [
      {
        "q": "Which activity must contain modern UI activities such as Click and Type Into?",
        "options": [
          "Attach Window",
          "Element Scope",
          "Open Browser",
          "Use Application/Browser"
        ],
        "answer": 3,
        "why": "In the modern experience, UI activities are placed inside Use Application/Browser, which defines the target window."
      },
      {
        "q": "Which input method is the most compatible but cannot run in the background?",
        "options": [
          "Simulate",
          "Chromium API",
          "Hardware Events",
          "Window Messages"
        ],
        "answer": 2,
        "why": "Hardware Events emulates real mouse/keyboard input, so it works with nearly every app but needs the window in the foreground."
      },
      {
        "q": "A pop-up appears only sometimes after login. Which activity best handles it?",
        "options": [
          "Delay",
          "Check App State",
          "Get Text",
          "Type Into"
        ],
        "answer": 1,
        "why": "Check App State waits for the element to appear or not and branches accordingly, without failing."
      },
      {
        "q": "What does Get Text return?",
        "options": [
          "A String with the element text",
          "A UiElement",
          "A DataTable",
          "A Boolean"
        ],
        "answer": 0,
        "why": "Get Text extracts the text of an element into a String variable."
      },
      {
        "q": "What is the purpose of the Verify execution option on modern activities?",
        "options": [
          "Logs the activity duration",
          "Validates the selector syntax at design time",
          "Retries the workflow on error",
          "Checks that an expected element appears/disappears after the action"
        ],
        "answer": 3,
        "why": "Verify execution confirms the action had the expected effect on the UI."
      }
    ]
  },
  "s1-k1": {
    "topics": [
      {
        "title": "What a selector is",
        "explain": "A selector is an XML fragment describing the path to a UI element through its attributes, such as app, title, tag, id, or aaname. The robot uses it at runtime to find the element. Attributes that are stable (id, name) are better than ones that change (idx, dynamic titles).",
        "example": "<html app='chrome.exe' title='Login' /><webctrl id='username' tag='INPUT' />"
      },
      {
        "title": "Full vs. partial selectors",
        "explain": "A full selector includes the top-level window node and is used by activities outside a container. A partial selector omits the window node because the parent container (Use Application/Browser) already identifies the window. Modern activities inside a scope use partial selectors.",
        "example": "Partial: <webctrl id='btnSubmit' tag='BUTTON' />"
      },
      {
        "title": "Wildcards",
        "explain": "Use * to replace zero or more characters and ? to replace exactly one character in attribute values. Wildcards make selectors resilient to changing parts such as invoice numbers in window titles.",
        "example": "<wnd app='notepad.exe' title='Invoice_* - Notepad' />"
      },
      {
        "title": "Dynamic selectors with variables",
        "explain": "You can insert variables or arguments into selector attributes so one activity can target different elements at runtime. In modern Studio you use the {{variableName}} syntax in the Selection Options/Selector editor.",
        "example": "<webctrl aaname='{{strCustomerName}}' tag='TD' />"
      },
      {
        "title": "UI Explorer and selector editing",
        "explain": "UI Explorer lets you inspect the UI tree, view all attributes of an element, and choose which attributes to include. Use it to remove volatile attributes like idx, add stable ones, and validate the selector (green = valid, red = not found, yellow = multiple matches)."
      },
      {
        "title": "Anchors and fuzzy selectors",
        "explain": "When an element has no unique attributes, use an anchor (a stable nearby element like a label) so the robot finds the target relative to it. Fuzzy selectors tolerate small differences in attribute values using a matching accuracy threshold."
      }
    ],
    "resources": [
      {
        "t": "Studio - Selectors",
        "u": "https://docs.uipath.com/studio"
      },
      {
        "t": "UiPath Forum",
        "u": "https://forum.uipath.com/"
      }
    ],
    "quiz": [
      {
        "q": "Which wildcard replaces exactly one character in a selector attribute?",
        "options": [
          "*",
          "#",
          "?",
          "%"
        ],
        "answer": 2,
        "why": "? matches exactly one character; * matches zero or more."
      },
      {
        "q": "Why do activities inside Use Application/Browser use partial selectors?",
        "options": [
          "Partial selectors are faster to type",
          "The container already identifies the top-level window",
          "Full selectors are deprecated",
          "Partial selectors don't need attributes"
        ],
        "answer": 1,
        "why": "The parent container provides the window node, so children only need the remaining path."
      },
      {
        "q": "Which attribute is generally the LEAST reliable to keep in a selector?",
        "options": [
          "idx",
          "name",
          "id",
          "tag"
        ],
        "answer": 0,
        "why": "idx depends on element order and often changes, making selectors fragile."
      },
      {
        "q": "How do you reference a variable named strName inside a modern selector?",
        "options": [
          "<strName>",
          "[strName]",
          "$strName",
          "{{strName}}"
        ],
        "answer": 3,
        "why": "Modern Studio uses double curly braces to insert variables in selectors."
      },
      {
        "q": "In UI Explorer, what does a yellow validation indicator mean?",
        "options": [
          "Selector is valid and unique",
          "Element not found",
          "Selector matches multiple elements",
          "Selector is partial"
        ],
        "answer": 2,
        "why": "Yellow means the selector is valid but ambiguous—more than one element matches."
      }
    ]
  },
  "s1-k2": {
    "topics": [
      {
        "title": "Object Repository purpose",
        "explain": "The Object Repository stores UI elements (with their selectors, anchors, and images) in a central place so they can be reused across workflows. If the UI changes, you fix the element once and every activity using it is updated."
      },
      {
        "title": "Hierarchy: Application > Version > Screen > Element",
        "explain": "Elements are organized as UI Applications, which have Versions, which contain Screens, which contain UI Elements. A screen usually maps to a window or page, and its selector is the scope for elements inside it.",
        "example": "SAP Web App > v1.0 > Login Screen > Username field"
      },
      {
        "title": "Creating elements",
        "explain": "You can capture elements with Capture Elements in the Object Repository panel, or add them from an activity's target with 'Add to Object Repository'. Then drag elements from the panel onto the canvas to create activities already bound to them."
      },
      {
        "title": "Sharing via UI Libraries",
        "explain": "A Library project can hold an Object Repository and be published as a NuGet package (UI Library). Other processes install the package as a dependency and see the elements in the UI Libraries section; updating the library version propagates UI changes."
      },
      {
        "title": "Local vs. library elements",
        "explain": "Elements in a process's Local Repository are only for that project. Elements coming from an installed UI Library are read-only in the consuming project; edit them in the library source and republish."
      }
    ],
    "resources": [
      {
        "t": "Studio - Object Repository",
        "u": "https://docs.uipath.com/studio"
      },
      {
        "t": "UiPath Academy",
        "u": "https://academy.uipath.com/"
      }
    ],
    "quiz": [
      {
        "q": "What is the correct Object Repository hierarchy?",
        "options": [
          "Screen > Application > Element > Version",
          "Application > Version > Screen > Element",
          "Version > Application > Element > Screen",
          "Element > Screen > Application > Version"
        ],
        "answer": 1,
        "why": "UI Applications contain Versions, which contain Screens, which contain Elements."
      },
      {
        "q": "How are Object Repository elements shared with other projects?",
        "options": [
          "Publish a Library containing them as a UI Library package",
          "Copy the .xaml files",
          "Export them as CSV",
          "Store them as Orchestrator Assets"
        ],
        "answer": 0,
        "why": "UI Libraries are published NuGet packages that other projects add as dependencies."
      },
      {
        "q": "A button's selector changed and 20 workflows use it from the Object Repository. What is the main benefit?",
        "options": [
          "Workflows auto-generate new selectors at runtime",
          "Orchestrator fixes it automatically",
          "No benefit; each activity must be edited",
          "You update the element once and all usages benefit"
        ],
        "answer": 3,
        "why": "Centralized elements mean a single update is reused everywhere."
      },
      {
        "q": "In a consuming process, elements from an installed UI Library are:",
        "options": [
          "Fully editable",
          "Deleted on publish",
          "Read-only; edit them in the library and republish",
          "Converted to local elements automatically"
        ],
        "answer": 2,
        "why": "Library elements are maintained in the source library and versioned."
      },
      {
        "q": "What does a Screen in the Object Repository usually represent?",
        "options": [
          "A single button",
          "A window or page that scopes its elements",
          "A robot machine",
          "A variable"
        ],
        "answer": 1,
        "why": "A Screen corresponds to an application window or page and defines the scope for its elements."
      }
    ]
  },
  "s1-k3": {
    "topics": [
      {
        "title": "Use Excel File (modern)",
        "explain": "Use Excel File is the modern container for Excel activities. It points to a workbook, gives it a reference name, and child activities pick ranges/sheets with the Plus menu. It requires Microsoft Excel installed; set Create if not exists or Read-only as needed.",
        "example": "Use Excel File: \"Data\\Invoices.xlsx\" Reference as: Invoices"
      },
      {
        "title": "Read Range and Write Range",
        "explain": "Read Range loads a sheet or range into a DataTable; enable Has headers to use the first row as column names. Write Range writes a DataTable to a starting cell, while Append Range adds rows after existing data.",
        "example": "Read Range: Invoices.Sheet(\"Sheet1\") -> dtInvoices"
      },
      {
        "title": "Filter and Sort in Excel",
        "explain": "Modern Excel activities include Filter (apply AutoFilter on a table/range column) and Sort Range. These operate directly in the workbook, while DataTable activities filter data in memory."
      },
      {
        "title": "Workbook activities (no Excel needed)",
        "explain": "The Workbook activities (Read Range Workbook, Write Range Workbook, Append Range Workbook, etc.) work directly on .xlsx files without Excel installed and without a scope. They are useful on robots without Office but have fewer features (no macros, no formula recalculation)."
      },
      {
        "title": "Other useful activities",
        "explain": "Write Cell writes a single value or formula, Read Cell Value reads one cell, Run Spreadsheet Macro executes VBA, Save Excel File saves changes, and For Each Excel Row iterates rows directly with column access by name.",
        "example": "For Each Excel Row: CurrentRow(\"Amount\")"
      }
    ],
    "resources": [
      {
        "t": "Excel activities",
        "u": "https://docs.uipath.com/activities"
      },
      {
        "t": "UiPath Academy - Excel",
        "u": "https://academy.uipath.com/"
      }
    ],
    "quiz": [
      {
        "q": "A robot machine has no Microsoft Excel installed. Which activities can still read an .xlsx file?",
        "options": [
          "Workbook Read Range",
          "Use Excel File + Read Range",
          "Run Spreadsheet Macro",
          "Excel Application Scope"
        ],
        "answer": 0,
        "why": "Workbook activities manipulate the file directly without Excel."
      },
      {
        "q": "What does the 'Has headers' option of Read Range do?",
        "options": [
          "Writes headers to the sheet",
          "Adds a header row with column indexes",
          "Skips the first column",
          "Uses the first row as DataTable column names"
        ],
        "answer": 3,
        "why": "With Has headers, the first row becomes column names instead of data."
      },
      {
        "q": "Which activity adds data below existing content without overwriting it?",
        "options": [
          "Write Range",
          "Write Cell",
          "Append Range",
          "Insert Column"
        ],
        "answer": 2,
        "why": "Append Range writes after the last used row."
      },
      {
        "q": "Which activity executes a VBA macro in a workbook?",
        "options": [
          "Invoke Code",
          "Run Spreadsheet Macro",
          "Execute Macro Workbook",
          "Start Process"
        ],
        "answer": 1,
        "why": "Run Spreadsheet Macro runs a macro from the workbook referenced by Use Excel File."
      },
      {
        "q": "Which is the modern container for Excel activities?",
        "options": [
          "Use Excel File",
          "Excel Application Scope only",
          "Use Application/Browser",
          "Workbook Scope"
        ],
        "answer": 0,
        "why": "Use Excel File is the modern-experience Excel scope."
      }
    ]
  },
  "s1-k4": {
    "topics": [
      {
        "title": "Build Data Table and Add Data Row",
        "explain": "Build Data Table defines columns and types (and optional rows) at design time. Add Data Row appends a row using an ArrayRow ({...}) or a DataRow object. Add Data Column adds a column at runtime.",
        "example": "Add Data Row > ArrayRow: {strName, intAge}, DataTable: dtPeople"
      },
      {
        "title": "For Each Row in Data Table",
        "explain": "For Each Row in Data Table iterates every DataRow; access values by column name or index. Values are Objects, so convert with .ToString or CInt when needed.",
        "example": "CurrentRow(\"Amount\").ToString"
      },
      {
        "title": "Filter and Sort Data Table",
        "explain": "Filter Data Table keeps or removes rows using a condition wizard and can also keep/remove columns. Sort Data Table orders by one column ascending or descending. For complex logic, use DataTable.Select or LINQ.",
        "example": "dt.Select(\"[Status] = 'Open'\").CopyToDataTable"
      },
      {
        "title": "Join Data Tables",
        "explain": "Join Data Tables combines two tables on matching columns with Inner, Left, or Full join types, similar to SQL. Inner keeps only matches; Left keeps all rows of the first table; Full keeps all rows from both."
      },
      {
        "title": "Lookup Data Table and others",
        "explain": "Lookup Data Table finds a value in a column and returns its row index or a value from another column (like VLOOKUP). Other helpers: Remove Duplicate Rows, Merge Data Table (append rows), Output Data Table (to string), Clear Data Table."
      }
    ],
    "resources": [
      {
        "t": "System activities (DataTable)",
        "u": "https://docs.uipath.com/activities"
      },
      {
        "t": "VB.NET documentation",
        "u": "https://learn.microsoft.com/en-us/dotnet/visual-basic/"
      }
    ],
    "quiz": [
      {
        "q": "Which join type keeps all rows from the first DataTable even when there is no match?",
        "options": [
          "Inner",
          "Cross",
          "Full",
          "Left"
        ],
        "answer": 3,
        "why": "A Left join keeps every row from the first table and fills non-matches with nulls."
      },
      {
        "q": "Which activity behaves most like Excel VLOOKUP?",
        "options": [
          "Join Data Tables",
          "Filter Data Table",
          "Lookup Data Table",
          "Merge Data Table"
        ],
        "answer": 2,
        "why": "Lookup Data Table searches a value and returns the row index or a related column value."
      },
      {
        "q": "How do you add a row with values name and age to dtPeople?",
        "options": [
          "Add Data Column",
          "Add Data Row with ArrayRow {name, age}",
          "Build Data Table at runtime",
          "Merge Data Table"
        ],
        "answer": 1,
        "why": "Add Data Row accepts an ArrayRow of values in column order."
      },
      {
        "q": "Inside For Each Row in Data Table, CurrentRow(\"Price\") returns which type?",
        "options": [
          "Object",
          "Double",
          "String",
          "Int32"
        ],
        "answer": 0,
        "why": "DataRow item values are Object and must be converted as needed."
      },
      {
        "q": "Which activity appends the rows of one DataTable into another with the same schema?",
        "options": [
          "Join Data Tables",
          "Sort Data Table",
          "Lookup Data Table",
          "Merge Data Table"
        ],
        "answer": 3,
        "why": "Merge Data Table adds the source table's rows to the destination table."
      }
    ]
  },
  "s1-k5": {
    "topics": [
      {
        "title": "Email protocols and packages",
        "explain": "UiPath supports desktop Outlook (via the installed Outlook client), Microsoft 365/Outlook and Gmail through Integration Service connectors, Exchange (EWS), IMAP/POP3 for reading and SMTP for sending. Choose based on what the environment allows; desktop Outlook requires Outlook installed and configured on the robot."
      },
      {
        "title": "Getting emails",
        "explain": "Activities like Get Outlook Mail Messages, Get IMAP Mail Messages, or the modern Get Email List return MailMessage objects. Options include folder, top count, OnlyUnreadMessages, and MarkAsRead. Use For Each Email or For Each to iterate.",
        "example": "Get Outlook Mail Messages > MailFolder: \"Inbox\", Top: 50, OnlyUnread: True"
      },
      {
        "title": "Filtering emails",
        "explain": "Filter at the source when possible: Outlook activities accept a Filter (e.g. DASL/Jet query) and modern activities provide a filter builder. You can also filter in memory using the MailMessage Subject, From, or Date properties.",
        "example": "mail.Subject.Contains(\"Invoice\")"
      },
      {
        "title": "Sending emails",
        "explain": "Send Outlook Mail Message, Send SMTP Mail Message, or the modern Send Email set To, Subject, Body, optional IsBodyHtml and attachments. SMTP requires server, port, and credentials—store them in Orchestrator assets, not in the workflow."
      },
      {
        "title": "Saving attachments",
        "explain": "Save Attachments (or Download Email Attachments in modern activities) saves a MailMessage's files to a folder, optionally filtered by file name pattern, and returns the list of saved file paths.",
        "example": "Save Attachments > Filter: \"*.pdf\", FolderPath: \"Input\""
      }
    ],
    "resources": [
      {
        "t": "Mail activities",
        "u": "https://docs.uipath.com/activities"
      },
      {
        "t": "Integration Service",
        "u": "https://docs.uipath.com/integration-service"
      }
    ],
    "quiz": [
      {
        "q": "Which protocol can ONLY be used for sending emails?",
        "options": [
          "IMAP",
          "POP3",
          "SMTP",
          "Exchange"
        ],
        "answer": 2,
        "why": "SMTP is the sending protocol; IMAP/POP3 are for retrieval."
      },
      {
        "q": "What type do classic Get Mail activities return?",
        "options": [
          "DataTable",
          "List<MailMessage>",
          "String[]",
          "Dictionary"
        ],
        "answer": 1,
        "why": "They output a list of System.Net.Mail.MailMessage objects."
      },
      {
        "q": "Where should SMTP credentials for an unattended process be stored?",
        "options": [
          "In an Orchestrator Credential asset",
          "In a Config Excel file in plain text",
          "Hard-coded in Send SMTP Mail Message",
          "In the email body"
        ],
        "answer": 0,
        "why": "Credential assets store secrets securely in Orchestrator."
      },
      {
        "q": "You need only PDF attachments from each email. What is best?",
        "options": [
          "Save all and delete non-PDFs manually",
          "Use Get Text on the email body",
          "Use Read PDF Text on the email",
          "Use Save Attachments with a *.pdf filter"
        ],
        "answer": 3,
        "why": "Save Attachments supports a filter pattern to save only matching files."
      },
      {
        "q": "Desktop Outlook activities require:",
        "options": [
          "Gmail API keys",
          "An IMAP server only",
          "Outlook installed and configured on the robot machine",
          "Integration Service connection"
        ],
        "answer": 2,
        "why": "Desktop Outlook activities automate the locally installed Outlook client."
      }
    ]
  },
  "s1-k6": {
    "topics": [
      {
        "title": "Read PDF Text",
        "explain": "Read PDF Text extracts text from native (digital) PDFs into a String. You can limit to a range of pages, e.g. \"1-3\" or \"All\". It is fast and accurate when the PDF contains a real text layer.",
        "example": "Read PDF Text > Range: \"All\" -> strPdfText"
      },
      {
        "title": "Read PDF with OCR",
        "explain": "Read PDF With OCR is used for scanned/image-based PDFs. It requires an OCR engine (e.g. UiPath OCR, Tesseract, Microsoft OCR) dropped inside it. It is slower and less exact than Read PDF Text."
      },
      {
        "title": "Regex: Matches and Is Match",
        "explain": "Matches returns all regex matches (IEnumerable<Match>) found in a string; Is Match returns True/False if the pattern appears. The Regex Builder helps create patterns. In expressions you can use System.Text.RegularExpressions.Regex directly.",
        "example": "Regex.Match(strText, \"Invoice No:\\s*(\\d+)\").Groups(1).Value"
      },
      {
        "title": "Regex Replace",
        "explain": "Replace substitutes every match of a pattern with a replacement string—useful for cleaning whitespace or removing characters.",
        "example": "Regex.Replace(strText, \"\\s+\", \" \")"
      },
      {
        "title": "Common regex tokens",
        "explain": "\\d digit, \\w word char, \\s whitespace, . any char, + one or more, * zero or more, ? optional, ( ) capture group, ^ and $ anchors. Use lookbehind (?<=Total: ) to match text after a label without including it.",
        "example": "(?<=Total:\\s)\\d+\\.\\d{2}"
      }
    ],
    "resources": [
      {
        "t": "Regular Expression Language - Quick Reference",
        "u": "https://learn.microsoft.com/en-us/dotnet/standard/base-types/regular-expression-language-quick-reference"
      },
      {
        "t": "PDF activities",
        "u": "https://docs.uipath.com/activities"
      }
    ],
    "quiz": [
      {
        "q": "A PDF is a scanned image with no selectable text. Which activity should you use?",
        "options": [
          "Read PDF Text",
          "Read PDF With OCR",
          "Read Text File",
          "Get Text"
        ],
        "answer": 1,
        "why": "Scanned PDFs have no text layer, so OCR is required."
      },
      {
        "q": "Which activity returns a Boolean indicating whether a pattern is found?",
        "options": [
          "Is Match",
          "Replace",
          "Matches",
          "Split"
        ],
        "answer": 0,
        "why": "Is Match returns True/False."
      },
      {
        "q": "Which regex matches one or more digits?",
        "options": [
          "[a-z]?",
          "\\w*",
          "\\s+",
          "\\d+"
        ],
        "answer": 3,
        "why": "\\d is a digit and + means one or more."
      },
      {
        "q": "What does Regex.Replace(s, \"\\s+\", \" \") do?",
        "options": [
          "Removes all digits",
          "Removes all letters",
          "Collapses consecutive whitespace into single spaces",
          "Splits the string"
        ],
        "answer": 2,
        "why": "\\s+ matches runs of whitespace, replaced by one space."
      },
      {
        "q": "What must be placed inside Read PDF With OCR?",
        "options": [
          "A Try Catch",
          "An OCR engine activity",
          "A Use Excel File",
          "A Delay"
        ],
        "answer": 1,
        "why": "The OCR engine performs character recognition for the activity."
      }
    ]
  },
  "s1-k7": {
    "topics": [
      {
        "title": "Path Exists",
        "explain": "Path Exists checks whether a file or folder exists and returns a Boolean. Set Path type to File or Folder. Use it before reading files or creating folders to avoid exceptions.",
        "example": "Path Exists > Path: \"Input\\data.xlsx\", Type: File -> boolExists"
      },
      {
        "title": "Create, Copy, Move, Delete",
        "explain": "Create Folder, Copy File, Move File, Delete (file/folder), and Rename File manage the file system. Copy/Move have an Overwrite option; without it, an existing destination raises an exception."
      },
      {
        "title": "Directory.GetFiles",
        "explain": "System.IO.Directory.GetFiles returns a String array of file paths in a folder, optionally filtered by a search pattern and SearchOption for subfolders. Loop with For Each to process each file.",
        "example": "Directory.GetFiles(\"Input\", \"*.pdf\", SearchOption.AllDirectories)"
      },
      {
        "title": "Path helpers",
        "explain": "System.IO.Path builds and inspects paths safely: Path.Combine joins parts, Path.GetFileName / GetFileNameWithoutExtension / GetExtension extract pieces. Relative paths resolve from the project/process folder.",
        "example": "Path.Combine(strFolder, \"Report_\" + Now.ToString(\"yyyyMMdd\") + \".xlsx\")"
      },
      {
        "title": "Modern For Each File in Folder",
        "explain": "The For Each File in Folder activity iterates files with a filter and optional subfolder inclusion, exposing each file as a FileInfo (CurrentFile.FullName, .Name, .Length)."
      }
    ],
    "resources": [
      {
        "t": "System activities",
        "u": "https://docs.uipath.com/activities"
      },
      {
        "t": "VB.NET documentation",
        "u": "https://learn.microsoft.com/en-us/dotnet/visual-basic/"
      }
    ],
    "quiz": [
      {
        "q": "What does Directory.GetFiles(\"C:\\In\", \"*.csv\") return?",
        "options": [
          "A String array of matching file paths",
          "A DataTable",
          "A List of FileInfo",
          "The number of files"
        ],
        "answer": 0,
        "why": "GetFiles returns String() with full paths of matching files."
      },
      {
        "q": "Which activity returns True if a folder exists?",
        "options": [
          "Create Folder",
          "Get Folder",
          "File Exists Scope",
          "Path Exists"
        ],
        "answer": 3,
        "why": "Path Exists (with Folder type) returns a Boolean."
      },
      {
        "q": "Copy File fails because the destination file already exists. What fixes this?",
        "options": [
          "Add a Delay",
          "Use Move File",
          "Enable Overwrite",
          "Use Path.Combine"
        ],
        "answer": 2,
        "why": "Overwrite allows replacing an existing destination file."
      },
      {
        "q": "Which method safely joins a folder and a file name?",
        "options": [
          "String.Concat only",
          "Path.Combine",
          "Directory.Join",
          "File.Merge"
        ],
        "answer": 1,
        "why": "Path.Combine inserts the proper separator between path segments."
      },
      {
        "q": "How do you include subfolders with Directory.GetFiles?",
        "options": [
          "Use SearchOption.AllDirectories",
          "Add \"\\*\" to the path",
          "Call it recursively only",
          "It's not possible"
        ],
        "answer": 0,
        "why": "The SearchOption.AllDirectories overload searches subfolders."
      }
    ]
  },
  "s1-k8": {
    "topics": [
      {
        "title": "Arguments vs. variables",
        "explain": "Variables are scoped inside a workflow; arguments pass data between workflows. Each argument has a direction: In (into the workflow), Out (returned to the caller), or In/Out (passed in, possibly modified, and returned). Naming convention prefixes: in_, out_, io_.",
        "example": "in_FilePath (In), out_Total (Out), io_dtData (In/Out)"
      },
      {
        "title": "Invoke Workflow File",
        "explain": "Invoke Workflow File runs another .xaml and maps its arguments through Import Arguments. Values for In arguments come from the caller; Out arguments are assigned to caller variables when the child finishes.",
        "example": "Invoke Workflow File: \"Framework\\Login.xaml\" > Import Arguments"
      },
      {
        "title": "Isolated execution",
        "explain": "The Isolated option runs the invoked workflow in a separate robot executor process, so a crash does not affect the main process. It adds overhead and arguments must be serializable."
      },
      {
        "title": "Modular design",
        "explain": "Split processes into small, reusable workflows, each doing one task (Login, ExtractData, CloseApp). This improves readability, testing, and reuse. Reusable components across projects can be published as Libraries."
      },
      {
        "title": "Workflow types",
        "explain": "Use Sequence for linear steps, Flowchart for branching logic, and State Machine for state-driven processes like the REFramework. Pick the simplest layout that keeps the logic clear."
      }
    ],
    "resources": [
      {
        "t": "Studio - Arguments",
        "u": "https://docs.uipath.com/studio"
      },
      {
        "t": "UiPath Academy",
        "u": "https://academy.uipath.com/"
      }
    ],
    "quiz": [
      {
        "q": "A child workflow receives a DataTable, adds rows, and the caller must see the changes. Best direction?",
        "options": [
          "In",
          "Out",
          "Property",
          "In/Out"
        ],
        "answer": 3,
        "why": "In/Out passes the value in and returns the modified value."
      },
      {
        "q": "How do you map arguments when invoking a workflow?",
        "options": [
          "Variables panel",
          "Project settings",
          "Import Arguments in Invoke Workflow File",
          "Orchestrator assets"
        ],
        "answer": 2,
        "why": "Import Arguments lists the child's arguments so you bind values/variables."
      },
      {
        "q": "What does the Isolated option of Invoke Workflow File do?",
        "options": [
          "Runs it on another robot",
          "Runs the workflow in a separate process",
          "Skips logging",
          "Runs it in parallel with the caller"
        ],
        "answer": 1,
        "why": "Isolated executes the child in a separate executor process."
      },
      {
        "q": "Which prefix convention indicates an Out argument?",
        "options": [
          "out_",
          "io_",
          "in_",
          "arg_"
        ],
        "answer": 0,
        "why": "out_ marks Out arguments by convention."
      },
      {
        "q": "Which layout best suits a process with distinct states and transitions?",
        "options": [
          "Sequence",
          "Flowchart",
          "Parallel",
          "State Machine"
        ],
        "answer": 3,
        "why": "State Machines model states and transitions explicitly, as in the REFramework."
      }
    ]
  },
  "s1-k9": {
    "topics": [
      {
        "title": "Try Catch",
        "explain": "Try Catch runs activities in Try; if an exception occurs, the first matching Catch (ordered from most specific to most generic, e.g. BusinessRuleException before System.Exception) handles it. Finally always runs, with or without an error.",
        "example": "Catches: BusinessRuleException, then System.Exception"
      },
      {
        "title": "Throw and Rethrow",
        "explain": "Throw raises a new exception you create, such as New BusinessRuleException(\"Invalid amount\"). Rethrow, used only inside a Catch block, re-raises the caught exception to the caller while preserving its details.",
        "example": "Throw > New BusinessRuleException(\"Invoice not found\")"
      },
      {
        "title": "Retry Scope",
        "explain": "Retry Scope repeats its Action block until the Condition is met or no exception is thrown, up to NumberOfRetries with RetryInterval between attempts. Use it for flaky steps like slow-loading pages."
      },
      {
        "title": "Global Exception Handler",
        "explain": "A Global Exception Handler is a special workflow (one per project) that catches unhandled exceptions at runtime. You set result to Continue, Ignore, Retry, or Abort. It does not apply to libraries."
      },
      {
        "title": "ContinueOnError and timeouts",
        "explain": "ContinueOnError = True suppresses errors from an activity, which can hide problems—use sparingly. Every UI activity also has a timeout; tune it instead of adding long Delays."
      }
    ],
    "resources": [
      {
        "t": "Studio - Exception handling",
        "u": "https://docs.uipath.com/studio"
      },
      {
        "t": "UiPath Forum",
        "u": "https://forum.uipath.com/"
      }
    ],
    "quiz": [
      {
        "q": "Where can Rethrow be used?",
        "options": [
          "Anywhere in a sequence",
          "Only in Finally",
          "Only inside a Catch block",
          "Only in the Global Exception Handler"
        ],
        "answer": 2,
        "why": "Rethrow re-raises the exception currently being handled, so it must be in a Catch."
      },
      {
        "q": "Which block of Try Catch always executes?",
        "options": [
          "Try",
          "Finally",
          "Catches",
          "None"
        ],
        "answer": 1,
        "why": "Finally runs regardless of whether an exception occurred (when not stopped abruptly)."
      },
      {
        "q": "Which activity repeats a step until a condition is true or attempts run out?",
        "options": [
          "Retry Scope",
          "Do While",
          "Parallel",
          "Trigger Scope"
        ],
        "answer": 0,
        "why": "Retry Scope retries the action based on exceptions and an optional condition."
      },
      {
        "q": "How many Global Exception Handlers can a process project have?",
        "options": [
          "Unlimited",
          "One per workflow",
          "Two",
          "One"
        ],
        "answer": 3,
        "why": "Only one workflow can be set as the Global Exception Handler."
      },
      {
        "q": "In what order should Catches be arranged?",
        "options": [
          "Generic first, specific last",
          "Alphabetical",
          "Specific first, generic (System.Exception) last",
          "Order doesn't matter"
        ],
        "answer": 2,
        "why": "The first matching catch wins, so specific types must come before System.Exception."
      }
    ]
  },
  "s1-k10": {
    "topics": [
      {
        "title": "Business exceptions",
        "explain": "A business exception (BusinessRuleException) happens when data or a business rule is invalid—e.g. missing invoice number or amount over limit. Retrying won't help, so the item is typically marked failed with a business reason and often needs human review."
      },
      {
        "title": "System (application) exceptions",
        "explain": "System exceptions come from technical problems: selectors not found, app crashes, timeouts, network issues. They are often transient, so retrying (after restarting applications) may succeed."
      },
      {
        "title": "Throwing a business exception",
        "explain": "Validate data and throw explicitly when a rule fails. Catch BusinessRuleException separately from System.Exception to apply different handling.",
        "example": "Throw New BusinessRuleException(\"Amount exceeds approval limit\")"
      },
      {
        "title": "Handling in queues and REFramework",
        "explain": "With Set Transaction Status, business exceptions set the item to Failed with ErrorType Business (no auto-retry), while application exceptions use ErrorType Application and can be retried automatically if the queue has retries configured. The REFramework does this in SetTransactionStatus.xaml."
      }
    ],
    "resources": [
      {
        "t": "Studio - Exception handling",
        "u": "https://docs.uipath.com/studio"
      },
      {
        "t": "Orchestrator - Queues",
        "u": "https://docs.uipath.com/orchestrator"
      }
    ],
    "quiz": [
      {
        "q": "An invoice has no PO number, which is required by policy. What type of exception is this?",
        "options": [
          "System exception",
          "Business exception",
          "Selector exception",
          "Timeout exception"
        ],
        "answer": 1,
        "why": "It's a data/rule violation, not a technical failure."
      },
      {
        "q": "A selector is not found because the app loaded slowly. This is:",
        "options": [
          "Application/System exception",
          "Business exception",
          "Not an exception",
          "Validation warning"
        ],
        "answer": 0,
        "why": "It's a technical, possibly transient issue."
      },
      {
        "q": "Which exception type is typically retried automatically by queue retry settings?",
        "options": [
          "Business",
          "Neither",
          "Both",
          "Application"
        ],
        "answer": 3,
        "why": "Orchestrator auto-retries items failed with Application exceptions; Business failures are not retried."
      },
      {
        "q": "Which class represents business exceptions in UiPath?",
        "options": [
          "System.Exception",
          "SelectorNotFoundException",
          "BusinessRuleException",
          "ApplicationException"
        ],
        "answer": 2,
        "why": "UiPath.Core.BusinessRuleException is used for business rule violations."
      },
      {
        "q": "Why handle business and system exceptions differently?",
        "options": [
          "They have different colors in logs",
          "Retrying fixes system issues but not invalid business data",
          "Business exceptions crash the robot",
          "System exceptions require human review always"
        ],
        "answer": 1,
        "why": "Transient technical errors may succeed on retry; bad data will not."
      }
    ]
  },
  "s1-k11": {
    "topics": [
      {
        "title": "Folders (modern)",
        "explain": "Modern folders organize processes, assets, queues, triggers, and other resources, and control access via role assignments to users/groups. Folders can have subfolders that inherit user access. Machines and users are assigned to folders to run jobs there."
      },
      {
        "title": "Robots and machines",
        "explain": "In modern folders, robots are tied to users (attended or unattended robot accounts). Machine templates (or machine objects) define runtime slots and connect robot hosts to Orchestrator using a machine key or client credentials. Unattended runs need the robot account with unattended setup and a machine with runtimes."
      },
      {
        "title": "Publishing packages and processes",
        "explain": "From Studio, Publish sends a versioned NuGet package to the Orchestrator feed (tenant or folder). You then create a Process in a folder, which binds a specific package version so it can run as jobs."
      },
      {
        "title": "Jobs",
        "explain": "A job is one execution of a process on a robot. Jobs can be started manually, by triggers, or via API, and have states like Pending, Running, Successful, Faulted, Stopped. Stop is graceful (checked by Should Stop); Kill terminates immediately."
      },
      {
        "title": "Triggers",
        "explain": "Time triggers start a process on a schedule (cron-like). Queue triggers start jobs when new items are added to a queue, scaling to a max number of jobs. Event triggers (via Integration Service) start jobs from external events like a new email."
      }
    ],
    "resources": [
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
        "q": "What must you create in Orchestrator after publishing a package so it can be run?",
        "options": [
          "A Process in a folder",
          "An Asset",
          "A Queue",
          "A Machine"
        ],
        "answer": 0,
        "why": "A Process links a package version to a folder so jobs can run it."
      },
      {
        "q": "Which trigger starts jobs when new items arrive in a queue?",
        "options": [
          "Time trigger",
          "API trigger",
          "Event trigger",
          "Queue trigger"
        ],
        "answer": 3,
        "why": "Queue triggers react to new queue items."
      },
      {
        "q": "What's the difference between Stop and Kill for a running job?",
        "options": [
          "No difference",
          "Kill is graceful; Stop is immediate",
          "Stop is graceful (process checks Should Stop); Kill terminates immediately",
          "Stop deletes the job"
        ],
        "answer": 2,
        "why": "Stop signals the process to end cleanly; Kill forces termination."
      },
      {
        "q": "What do machine templates define?",
        "options": [
          "The process logic",
          "Runtime licenses/slots and how robot hosts connect to Orchestrator",
          "Queue SLAs",
          "Asset values"
        ],
        "answer": 1,
        "why": "Machine templates hold runtimes and connection credentials for robot machines."
      },
      {
        "q": "In modern folders, how is access to resources controlled?",
        "options": [
          "By assigning users/groups with roles to folders",
          "By machine name",
          "By package version",
          "By queue priority"
        ],
        "answer": 0,
        "why": "Folder role assignments determine who sees and runs what."
      }
    ]
  },
  "s1-k12": {
    "topics": [
      {
        "title": "Assets",
        "explain": "Assets store shared configuration in Orchestrator: Text, Bool, Integer, and Credential types. Use Get Asset for values and Get Credential for username + SecureString password. Assets can have per-robot/user values.",
        "example": "Get Credential > AssetName: \"SAP_Login\" -> strUser, secPassword"
      },
      {
        "title": "Queues and Add Queue Item",
        "explain": "A queue holds transaction items for processing, enabling work distribution across robots. Add Queue Item creates an item with SpecificContent (a dictionary), Reference, Priority, and deadlines. Bulk Add Queue Items adds a DataTable at once.",
        "example": "ItemInformation: InvoiceNo = strInvoice, Reference: strInvoice"
      },
      {
        "title": "Get Transaction Item and Set Transaction Status",
        "explain": "Get Transaction Item fetches the next New item and sets it to In Progress. After processing, Set Transaction Status marks it Successful or Failed (with ErrorType Business or Application and a reason). Items left In Progress for 24h are Abandoned.",
        "example": "item.SpecificContent(\"InvoiceNo\").ToString"
      },
      {
        "title": "Queue settings",
        "explain": "Queues can enforce Unique Reference, set Auto Retry with a max number of retries (applies to Application exceptions), and define SLAs/risk SLAs. Retried items appear as new items linked to the original."
      },
      {
        "title": "Logs",
        "explain": "Log Message writes logs at levels Trace, Info, Warn, Error, Fatal; robot logs are sent to Orchestrator and viewable per job. Add Log Fields adds custom fields to subsequent logs. Default minimum level sent is Info."
      }
    ],
    "resources": [
      {
        "t": "Orchestrator - Assets, Queues, Logs",
        "u": "https://docs.uipath.com/orchestrator"
      },
      {
        "t": "UiPath Academy",
        "u": "https://academy.uipath.com/"
      }
    ],
    "quiz": [
      {
        "q": "Which asset type should store a username and password?",
        "options": [
          "Text",
          "Integer",
          "Bool",
          "Credential"
        ],
        "answer": 3,
        "why": "Credential assets store username and an encrypted password."
      },
      {
        "q": "What status does a queue item get immediately after Get Transaction Item?",
        "options": [
          "New",
          "Successful",
          "In Progress",
          "Retried"
        ],
        "answer": 2,
        "why": "Fetching an item locks it as In Progress."
      },
      {
        "q": "Which failed items are retried automatically when Auto Retry is enabled?",
        "options": [
          "Business exceptions",
          "Application exceptions",
          "All failed items",
          "Only Abandoned"
        ],
        "answer": 1,
        "why": "Auto Retry applies to Application exceptions only."
      },
      {
        "q": "How do you read a value named 'Amount' from a queue item?",
        "options": [
          "item.SpecificContent(\"Amount\")",
          "item.Reference(\"Amount\")",
          "item.Output(\"Amount\")",
          "item.Data.Amount"
        ],
        "answer": 0,
        "why": "Item data added via ItemInformation is in SpecificContent."
      },
      {
        "q": "Which activity sets a transaction as Failed with a reason?",
        "options": [
          "Log Message",
          "Delete Queue Items",
          "Postpone Transaction Item",
          "Set Transaction Status"
        ],
        "answer": 3,
        "why": "Set Transaction Status records Successful/Failed plus error type and reason."
      }
    ]
  },
  "s1-k13": {
    "topics": [
      {
        "title": "What Integration Service is",
        "explain": "Integration Service is an Automation Cloud service that provides pre-built connectors to SaaS and enterprise apps (Microsoft 365, Gmail, Salesforce, Slack, Jira, etc.) using APIs instead of UI automation. It handles authentication and exposes activities and triggers."
      },
      {
        "title": "Connectors",
        "explain": "A connector is the packaged integration for one application, offering activities (e.g. Send Email, Create Record) and events. Connectors are available in the catalog; custom connectors can be built with Connector Builder."
      },
      {
        "title": "Connections",
        "explain": "A connection is an authenticated instance of a connector (e.g. your Microsoft 365 account via OAuth). Connections live in folders in Orchestrator/Integration Service and can be shared. In Studio, connector activities select a connection."
      },
      {
        "title": "Event triggers",
        "explain": "Connectors can emit events (e.g. new email received, record created). Configure an event trigger in Orchestrator or Studio's trigger-based start so a process starts automatically when the event occurs."
      },
      {
        "title": "API vs UI automation",
        "explain": "Connector activities are generally more reliable and faster than UI automation since they call APIs, don't depend on selectors, and can run without a desktop session. Use UI automation when no API/connector exists."
      }
    ],
    "resources": [
      {
        "t": "Integration Service documentation",
        "u": "https://docs.uipath.com/integration-service"
      },
      {
        "t": "UiPath Academy",
        "u": "https://academy.uipath.com/"
      }
    ],
    "quiz": [
      {
        "q": "What is a connection in Integration Service?",
        "options": [
          "A network cable config",
          "A queue item",
          "An authenticated instance of a connector",
          "A robot license"
        ],
        "answer": 2,
        "why": "Connections store auth to a specific account for a connector."
      },
      {
        "q": "Which feature starts a process automatically when a new record is created in Salesforce?",
        "options": [
          "Time trigger",
          "Integration Service event trigger",
          "Queue trigger",
          "Retry Scope"
        ],
        "answer": 1,
        "why": "Event triggers fire processes based on connector events."
      },
      {
        "q": "Main advantage of connector activities over UI automation?",
        "options": [
          "API-based, faster and not dependent on selectors",
          "They need Hardware Events",
          "They require attended robots",
          "They only work offline"
        ],
        "answer": 0,
        "why": "APIs avoid UI fragility and are typically faster."
      },
      {
        "q": "What tool lets you create a custom connector for an API not in the catalog?",
        "options": [
          "UI Explorer",
          "Object Repository",
          "Workflow Analyzer",
          "Connector Builder"
        ],
        "answer": 3,
        "why": "Connector Builder creates custom connectors."
      },
      {
        "q": "Where are Integration Service connections scoped?",
        "options": [
          "To Windows users",
          "To Studio projects only",
          "To Orchestrator folders",
          "To queues"
        ],
        "answer": 2,
        "why": "Connections are created in and shared through folders."
      }
    ]
  },
  "s1-k14": {
    "topics": [
      {
        "title": "Workflow Analyzer",
        "explain": "Workflow Analyzer statically checks projects against rules for naming, design, maintainability, performance, and security. Run it from Studio (Analyze File / Analyze Project); results appear as errors, warnings, or info in the Error List. Rules can be configured in Project Settings and enforced via governance policies."
      },
      {
        "title": "Naming conventions",
        "explain": "Use descriptive names in PascalCase/camelCase. Prefix arguments by direction (in_, out_, io_); optionally prefix variables by type (str, int, dt, bool). Give activities meaningful DisplayNames describing what they do.",
        "example": "in_ConfigPath, out_dtResults, strCustomerName, Click 'Submit' button"
      },
      {
        "title": "Project structure",
        "explain": "Keep workflows small and modular, store reusable components in libraries, keep config values in a Config file or Orchestrator assets rather than hard-coding, and organize files into folders."
      },
      {
        "title": "Reliability practices",
        "explain": "Avoid hard-coded Delays—use timeouts and Check App State; avoid ContinueOnError except when justified; use reliable selectors; log key steps with meaningful messages; never store credentials in plain text."
      },
      {
        "title": "Annotations and readability",
        "explain": "Add annotations to explain complex logic, collapse unused sequences, and remove unused variables/dependencies (Remove Unused). Keep variable scope as narrow as possible."
      }
    ],
    "resources": [
      {
        "t": "Studio - Workflow Analyzer",
        "u": "https://docs.uipath.com/studio"
      },
      {
        "t": "UiPath Academy",
        "u": "https://academy.uipath.com/"
      }
    ],
    "quiz": [
      {
        "q": "What does Workflow Analyzer do?",
        "options": [
          "Runs the process in debug mode",
          "Statically checks projects against best-practice rules",
          "Publishes to Orchestrator",
          "Records UI actions"
        ],
        "answer": 1,
        "why": "It analyzes code without running it."
      },
      {
        "q": "Which is the best name for an In argument holding a file path?",
        "options": [
          "in_FilePath",
          "path",
          "out_FilePath",
          "Var1"
        ],
        "answer": 0,
        "why": "in_ prefix plus descriptive name follows conventions."
      },
      {
        "q": "Instead of a fixed 10-second Delay to wait for a page, you should:",
        "options": [
          "Use a longer Delay",
          "Use Kill Process",
          "Enable ContinueOnError",
          "Use activity timeouts or Check App State"
        ],
        "answer": 3,
        "why": "Waiting for the actual element is faster and more reliable."
      },
      {
        "q": "Where should environment-specific values like URLs be stored?",
        "options": [
          "Hard-coded in activities",
          "Annotations",
          "Config file or Orchestrator assets",
          "DisplayName"
        ],
        "answer": 2,
        "why": "Externalized config makes changes without code edits."
      },
      {
        "q": "Variable scope should be:",
        "options": [
          "Always the main workflow",
          "As narrow as possible",
          "Global by default",
          "Irrelevant"
        ],
        "answer": 1,
        "why": "Narrow scope reduces errors and clutter."
      }
    ]
  },
  "s1-k15": {
    "topics": [
      {
        "title": "REFramework overview",
        "explain": "The Robotic Enterprise Framework is a State Machine template for transactional processes. It provides config loading, application init, transaction fetching, processing, exception handling, retries, and logging out of the box, typically using Orchestrator queues."
      },
      {
        "title": "The four states",
        "explain": "Initialization reads Config.xlsx and assets and opens applications (InitAllSettings, InitAllApplications). Get Transaction Data fetches the next item (GetTransactionData.xaml). Process Transaction runs Process.xaml. End Process closes applications (CloseAllApplications) and ends."
      },
      {
        "title": "Config.xlsx and Config dictionary",
        "explain": "Config.xlsx has Settings, Constants, and Assets sheets loaded into a Dictionary(Of String, Object) called Config. Access values by key.",
        "example": "Config(\"OrchestratorQueueName\").ToString"
      },
      {
        "title": "Transitions and exceptions",
        "explain": "In Process Transaction: Success goes to Get Transaction Data; BusinessRuleException marks the item failed (business) and moves on; System exceptions mark it failed (application), restart applications via Initialization, and may retry. When there are no more items, it transitions to End Process."
      },
      {
        "title": "Key files",
        "explain": "Main.xaml (state machine), Process.xaml (your business logic), SetTransactionStatus.xaml (updates queue status and logs), RetryCurrentTransaction.xaml, KillAllProcesses.xaml, and TakeScreenshot.xaml. TransactionItem type defaults to QueueItem but can be changed (e.g. DataRow)."
      }
    ],
    "resources": [
      {
        "t": "Studio - REFramework",
        "u": "https://docs.uipath.com/studio"
      },
      {
        "t": "UiPath Academy - REFramework",
        "u": "https://academy.uipath.com/"
      }
    ],
    "quiz": [
      {
        "q": "Which state reads Config.xlsx and opens applications?",
        "options": [
          "Initialization",
          "Process Transaction",
          "Get Transaction Data",
          "End Process"
        ],
        "answer": 0,
        "why": "Initialization loads settings and initializes applications."
      },
      {
        "q": "After a System exception in Process Transaction, the framework goes to:",
        "options": [
          "End Process",
          "Process Transaction again immediately",
          "Get Transaction Data directly",
          "Initialization (to restart apps)"
        ],
        "answer": 3,
        "why": "System exceptions trigger re-initialization of applications before continuing."
      },
      {
        "q": "What is the default type of TransactionItem?",
        "options": [
          "DataRow",
          "String",
          "QueueItem",
          "Object"
        ],
        "answer": 2,
        "why": "The template uses Orchestrator QueueItem by default."
      },
      {
        "q": "Where should the main business logic for one transaction go?",
        "options": [
          "Main.xaml",
          "Process.xaml",
          "InitAllSettings.xaml",
          "KillAllProcesses.xaml"
        ],
        "answer": 1,
        "why": "Process.xaml contains the per-transaction steps."
      },
      {
        "q": "What data type is the Config variable?",
        "options": [
          "Dictionary(Of String, Object)",
          "DataTable",
          "List(Of String)",
          "JObject"
        ],
        "answer": 0,
        "why": "Config is a dictionary built from Config.xlsx and assets."
      }
    ]
  },
  "s1-k16": {
    "topics": [
      {
        "title": "Good candidate characteristics",
        "explain": "Ideal processes are rule-based, repetitive, high-volume, use structured digital inputs, have stable applications, and few exceptions. Clear, documented steps make development faster and more reliable."
      },
      {
        "title": "Poor candidates",
        "explain": "Processes needing subjective judgment, frequently changing applications or rules, unstructured inputs without AI support, or very low volume are weaker candidates. They may need redesign, AI (Document Understanding, agents), or human-in-the-loop."
      },
      {
        "title": "Assessing benefits and complexity",
        "explain": "Evaluate the business benefit (time saved, FTE, error reduction, compliance) against automation complexity (number of applications, steps, exceptions, input types). Quick wins have high benefit and low complexity."
      },
      {
        "title": "Documentation: PDD and SDD",
        "explain": "The Process Design Document (PDD) describes the AS-IS/TO-BE process from the business view; the Solution Design Document (SDD) describes the technical design. Tools like Task Mining, Process Mining, and Automation Hub help discover and prioritize ideas."
      },
      {
        "title": "Attended vs. unattended fit",
        "explain": "Unattended suits back-office processes with no human interaction, scheduled or queue-driven. Attended suits front-office tasks triggered by a user who stays in control, like call-center assistance."
      }
    ],
    "resources": [
      {
        "t": "UiPath Academy",
        "u": "https://academy.uipath.com/"
      },
      {
        "t": "Orchestrator documentation",
        "u": "https://docs.uipath.com/orchestrator"
      }
    ],
    "quiz": [
      {
        "q": "Which process is the BEST automation candidate?",
        "options": [
          "Negotiating supplier contracts",
          "A monthly task done once in 5 minutes with changing rules",
          "Designing marketing campaigns",
          "Copying 500 daily invoices from emails into an ERP using fixed rules"
        ],
        "answer": 3,
        "why": "High volume, rule-based, and digital inputs make it ideal."
      },
      {
        "q": "Which document describes the business process steps (AS-IS) for automation?",
        "options": [
          "SDD",
          "Config.xlsx",
          "PDD",
          "Release notes"
        ],
        "answer": 2,
        "why": "The Process Design Document captures the business process view."
      },
      {
        "q": "A process that requires a user to decide and then trigger the robot from their desktop suits:",
        "options": [
          "Unattended robot",
          "Attended robot",
          "No robot",
          "Queue trigger only"
        ],
        "answer": 1,
        "why": "Attended robots work alongside users who start them."
      },
      {
        "q": "Which factor INCREASES automation complexity?",
        "options": [
          "Many exception paths and unstructured inputs",
          "Few applications",
          "Structured inputs",
          "Stable UI"
        ],
        "answer": 0,
        "why": "More exceptions and unstructured data add development effort."
      },
      {
        "q": "What is a 'quick win' automation?",
        "options": [
          "High complexity, low benefit",
          "Low complexity, low benefit",
          "High complexity, high benefit",
          "Low complexity, high benefit"
        ],
        "answer": 3,
        "why": "Quick wins deliver high value with little effort."
      }
    ]
  }
});
