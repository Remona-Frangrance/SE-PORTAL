export const PRACTICALS_DATA = [
  {
    "number": 1,
    "unitNumber": 1,
    "hours": 2,
    "sessionNumber": 1,
    "sessionNumbers": "1",
    "title": "Concept Map of Software Characteristics and Types",
    "description": "Create a concept map illustrating software characteristics and types, showing relationships between system software, application software, and development tools.",
    "aim": "To create a concept map that illustrates the characteristics and types of software and shows the relationship between system software, application software and development tools.",
    "theory": "1. Software is a set of instructions, data and documentation that tells hardware what to do. Unlike hardware, software is developed or engineered; it is not manufactured in the classical sense.\n2. Key characteristics: software does not wear out (but it deteriorates due to change), it is logical rather than physical, most software is custom-built, and its cost is concentrated in development rather than production.\n3. Software is broadly classified into System Software (OS, device drivers, utilities), Application Software (general-purpose and domain-specific) and Development Tools (compilers, IDEs, debuggers, version control).\n4. A concept map is a graphical tool that shows concepts as nodes and the relationships between them as labelled links.",
    "instructions": "1. Open Canva (or PowerPoint) and select a blank landscape page/slide.\n2. Place the central node \"Software\" in the middle of the page.\n3. Add three main branches: Characteristics, Types, and Relationship with Hardware/User.\n4. Under Types, add System Software, Application Software and Development Tools; add 3-4 examples under each.\n5. Under Characteristics, add the nodes listed in the table below.\n6. Join the nodes with arrows and write a linking phrase on every arrow (e.g., \"is classified into\", \"is built using\", \"runs on\").\n7. Use different colours for each branch, export as PNG and paste it in the figure box below.",
    "toolsUsed": "Canva / MS PowerPoint",
    "toolType": "FLOWCHART",
    "externalTools": [
      {
        "name": "Canva Whiteboards",
        "url": "https://www.canva.com/whiteboards/",
        "purpose": "Concept maps, paper prototypes & visual flows"
      },
      {
        "name": "Google Slides / MS PowerPoint",
        "url": "https://slides.google.com/",
        "purpose": "Concept maps, WBS hierarchy & visual presentations"
      },
      {
        "name": "Software Engineering Virtual Lab (IIT KGP)",
        "url": "https://se-iitkgp.vlabs.ac.in/",
        "purpose": "Official Virtual Lab experiments across SDLC, UML & testing"
      }
    ],
    "observationTemplate": {
      "notes": [
        "Content to be shown in the concept map"
      ],
      "tables": [
        {
          "heading": "Content to be shown in the concept map",
          "rows": [
            [
              "Branch",
              "Nodes",
              "Linking phrase"
            ],
            [
              "Characteristics",
              "Intangible / logical; Does not wear out; Engineered, not manufactured; Custom-built; Complex and changeable; Costly to maintain",
              "\"Software ... has\""
            ],
            [
              "System Software",
              "Operating System (Windows, Linux, Android); Device Drivers; Utility programs (antivirus, disk cleanup)",
              "\"manages and provides platform for\""
            ],
            [
              "Application Software",
              "General purpose (MS Office, Browsers); Domain specific (ERP, Hospital System); Web / Mobile apps; Embedded software",
              "\"runs on\" System Software"
            ],
            [
              "Development Tools",
              "Compiler / Interpreter; IDE (VS Code, IntelliJ); Debugger; Git; Testing tools",
              "\"is used to build\" Application & System Software"
            ]
          ]
        }
      ]
    },
    "conclusion": "The concept map clearly shows that software has unique characteristics compared to hardware and that system software, application software and development tools are interrelated: development tools create software, application software runs on system software, and system software controls the hardware."
  },
  {
    "number": 2,
    "unitNumber": 1,
    "hours": 2,
    "sessionNumber": 1,
    "sessionNumbers": "1",
    "title": "Categorizing Types of Software",
    "description": "Identify and categorize different types of software by listing real examples and classifying them based on their purpose and usage in MS Excel.",
    "aim": "To list real-world software examples and classify them according to their type, purpose and usage using MS Excel.",
    "theory": "1. Software can be classified by purpose: system software, application software, programming (development) software, embedded software, web applications, AI/ML software and engineering/scientific software.\n2. Classification may also be done by licensing (open source / proprietary / freeware) and by deployment (desktop, web, mobile, cloud).\n3. Pressman identifies application domains such as system software, application software, engineering/scientific software, embedded software, product-line software, web/mobile apps and artificial intelligence software.",
    "instructions": "1. Open MS Excel and create columns: Sr. No., Software Name, Category, Purpose, Usage/Users, Licence, Platform.\n2. Enter at least 20 real software examples.\n3. Apply Data > Filter to filter by Category.\n4. Create a PivotTable (Insert > PivotTable) to count software per category and add a column chart.\n5. Take a screenshot of the sheet and the chart and paste in the figure boxes.",
    "toolsUsed": "MS Excel",
    "toolType": "MATRIX",
    "externalTools": [
      {
        "name": "Google Sheets / MS Excel",
        "url": "https://sheets.google.com/",
        "purpose": "Classification tables, burndown, RTM, FP/LOC, Risk & Test matrices"
      },
      {
        "name": "Software Engineering Virtual Lab (IIT KGP)",
        "url": "https://se-iitkgp.vlabs.ac.in/",
        "purpose": "Official Virtual Lab experiments across SDLC, UML & testing"
      }
    ],
    "observationTemplate": {
      "notes": [
        "Classification Table (sample - extend to your own 20+ entries)"
      ],
      "tables": [
        {
          "heading": "Classification Table (sample - extend to your own 20+ entries)",
          "rows": [
            [
              "Sr.",
              "Software",
              "Category",
              "Purpose",
              "Licence",
              "Platform"
            ],
            [
              "1",
              "Windows 11",
              "System Software",
              "Manages hardware and provides user interface",
              "Proprietary",
              "Desktop"
            ],
            [
              "2",
              "Linux (Ubuntu)",
              "System Software",
              "Open-source operating system",
              "Open source",
              "Desktop/Server"
            ],
            [
              "3",
              "Android",
              "System Software",
              "Mobile operating system",
              "Open source (AOSP)",
              "Mobile"
            ],
            [
              "4",
              "Windows Defender / Antivirus",
              "System (Utility)",
              "Protects system from malware",
              "Proprietary",
              "Desktop"
            ],
            [
              "5",
              "MS Word",
              "Application (General)",
              "Document processing",
              "Proprietary",
              "Desktop/Web"
            ],
            [
              "6",
              "Google Chrome",
              "Application (General)",
              "Web browsing",
              "Freeware",
              "Desktop/Mobile"
            ],
            [
              "7",
              "Tally Prime",
              "Application (Domain)",
              "Accounting and GST",
              "Proprietary",
              "Desktop"
            ],
            [
              "8",
              "SAP ERP",
              "Application (Enterprise)",
              "Enterprise resource planning",
              "Proprietary",
              "Web/Cloud"
            ],
            [
              "9",
              "IRCTC App",
              "Web/Mobile App",
              "Railway ticket reservation",
              "Government",
              "Web/Mobile"
            ],
            [
              "10",
              "Visual Studio Code",
              "Development Tool",
              "Source code editor / IDE",
              "Open source",
              "Desktop"
            ],
            [
              "11",
              "GCC / javac",
              "Development Tool",
              "Compile source code",
              "Open source",
              "Desktop"
            ],
            [
              "12",
              "Git / GitHub",
              "Development Tool",
              "Version control and collaboration",
              "Open source / SaaS",
              "Desktop/Web"
            ],
            [
              "13",
              "MATLAB",
              "Engineering / Scientific",
              "Numerical computing and simulation",
              "Proprietary",
              "Desktop"
            ],
            [
              "14",
              "AutoCAD",
              "Engineering / Scientific",
              "2D/3D design and drafting",
              "Proprietary",
              "Desktop"
            ],
            [
              "15",
              "Washing machine controller firmware",
              "Embedded Software",
              "Controls wash cycles",
              "Proprietary",
              "Embedded"
            ],
            [
              "16",
              "Anti-lock Braking System (ABS) firmware",
              "Embedded Software",
              "Prevents wheel lock-up",
              "Proprietary",
              "Embedded"
            ],
            [
              "17",
              "ChatGPT / Claude",
              "AI Software",
              "Conversational AI assistant",
              "Proprietary (SaaS)",
              "Web/Mobile"
            ],
            [
              "18",
              "TensorFlow",
              "AI / ML Framework",
              "Build machine-learning models",
              "Open source",
              "Library"
            ],
            [
              "19",
              "Zoom / Google Meet",
              "Application (Communication)",
              "Video conferencing",
              "Freemium",
              "Web/Desktop/Mobile"
            ],
            [
              "20",
              "MySQL",
              "System (Database)",
              "Relational database management",
              "Open source",
              "Server"
            ]
          ]
        }
      ]
    },
    "conclusion": "Different software was identified and classified by category, purpose and licence using MS Excel. The exercise showed that the same product can be viewed from several angles (purpose, licence, platform) and that the PivotTable helps in summarising the data."
  },
  {
    "number": 3,
    "unitNumber": 1,
    "hours": 2,
    "sessionNumber": 2,
    "sessionNumbers": "2",
    "title": "Case Study: Software Crisis and Evolution of Software Engineering",
    "description": "Prepare a short case study document explaining the software crisis and how software engineering principles evolved to address it using MS Word.",
    "aim": "To prepare a short case study on the software crisis and to understand how software engineering principles evolved to overcome it.",
    "theory": "1. Software crisis is the term used (late 1960s) for the situation in which software projects were delivered late, over budget, unreliable and hard to maintain.\n2. The term \"software engineering\" was popularised at the NATO Software Engineering Conference in 1968 to promote a disciplined, engineering-based approach to software development.\n3. Software engineering applies systematic, disciplined and quantifiable approaches to the development, operation and maintenance of software (IEEE definition).",
    "instructions": "1. Collect information about the software crisis from textbooks and reliable websites.\n2. Prepare the document in MS Word using the headings given below (Introduction, Symptoms, Causes, Examples, Evolution of solutions, Conclusion).\n3. Insert a timeline table/graphic and the references.\n4. Save as PDF/Word and attach the printout.",
    "toolsUsed": "MS Word",
    "toolType": "REPORT",
    "externalTools": [
      {
        "name": "Google Docs / MS Word",
        "url": "https://docs.google.com/",
        "purpose": "IEEE SRS, case studies, reports, RMMM & checklists"
      },
      {
        "name": "Software Engineering Virtual Lab (IIT KGP)",
        "url": "https://se-iitkgp.vlabs.ac.in/",
        "purpose": "Official Virtual Lab experiments across SDLC, UML & testing"
      }
    ],
    "observationTemplate": {
      "notes": [
        "1. Introduction",
        "In the 1960s hardware became faster and cheaper, which made it possible to build very large software systems. Programmers however continued to use ad-hoc, \"code-and-fix\" methods. As a result projects like IBM OS/360 were delivered very late and with large overruns, creating what was called the software crisis.",
        "2. Symptoms of the Software Crisis",
        "Projects running over budget and over schedule.",
        "Software of low quality with many defects.",
        "Software not meeting user requirements.",
        "Code difficult to maintain and enhance; documentation missing or outdated.",
        "Software not delivered at all (project cancelled).",
        "3. Causes",
        "4. Well-known Examples",
        "5. Evolution of Software Engineering Principles"
      ],
      "tables": [
        {
          "heading": "3. Causes",
          "rows": [
            [
              "Cause",
              "Explanation"
            ],
            [
              "Increasing size and complexity",
              "Systems grew from thousands to millions of lines of code; individual programmers could no longer understand the whole system."
            ],
            [
              "Poor requirements",
              "Requirements were unclear, incomplete and changed frequently without control."
            ],
            [
              "No proper process",
              "Absence of planning, design and testing phases; direct coding was common."
            ],
            [
              "Inaccurate estimation",
              "Cost, effort and schedule were guessed rather than measured."
            ],
            [
              "Lack of skilled people and tools",
              "Few trained engineers; no CASE tools or version control."
            ]
          ]
        },
        {
          "heading": "4. Well-known Examples",
          "rows": [
            [
              "Project",
              "What happened",
              "Lesson"
            ],
            [
              "IBM OS/360 (1960s)",
              "Delivered years late with large cost overrun; described by Fred Brooks in \"The Mythical Man-Month\".",
              "Adding manpower to a late project makes it later; need for planning."
            ],
            [
              "Therac-25 (1985-87)",
              "Software race condition in a radiation-therapy machine caused patients to receive massive overdoses.",
              "Safety-critical software needs rigorous testing and hazard analysis."
            ],
            [
              "Ariane 5 Flight 501 (1996)",
              "Reused code caused a 64-bit to 16-bit conversion overflow; the rocket self-destructed about 40 seconds after launch.",
              "Reused components must be re-validated for the new environment."
            ]
          ]
        },
        {
          "heading": "5. Evolution of Software Engineering Principles",
          "rows": [
            [
              "Period",
              "Development",
              "Contribution"
            ],
            [
              "1968",
              "NATO Conference",
              "Term \"Software Engineering\" introduced."
            ],
            [
              "1970s",
              "Structured programming, Waterfall model",
              "Top-down design, modularity, phased life cycle."
            ],
            [
              "1980s",
              "Object-oriented methods, CASE tools, CMM",
              "Reuse, encapsulation, process maturity."
            ],
            [
              "1990s",
              "UML, Rational Unified Process, design patterns",
              "Standard modelling notation."
            ],
            [
              "2000s onward",
              "Agile, Scrum, DevOps, CI/CD, cloud",
              "Iterative delivery, customer collaboration, automation."
            ]
          ]
        }
      ]
    },
    "conclusion": "The software crisis arose from uncontrolled complexity and the lack of a disciplined process. Software engineering evolved through structured methods, process models, modelling languages, quality standards and agile practices to deliver reliable, maintainable software on time and within budget."
  },
  {
    "number": 4,
    "unitNumber": 1,
    "hours": 2,
    "sessionNumber": 3,
    "sessionNumbers": "3",
    "title": "Analysis of a Real Software Failure and Software Myths",
    "description": "Analyze a real software failure case to understand contributing factors and identify common software myths that impacted the project in MS Word.",
    "aim": "To analyse a real software failure, identify the contributing factors and relate them to common software myths.",
    "theory": "1. A software failure occurs when the software does not perform its required function. Root-cause analysis identifies why the failure happened (technical, process or management reasons).\n2. Software myths are misleading beliefs about software and its development. They are of three types: management myths, customer myths and practitioner myths.\n3. Recognising myths early avoids poor decisions such as adding people to a late project or skipping testing.",
    "instructions": "1. Select a documented software failure (here: Knight Capital trading incident, 2012).\n2. Study the sequence of events from reliable sources (SEC report, news articles).\n3. Identify technical, process and management causes.\n4. Map the causes to software myths.\n5. Write the lessons learned and compile in MS Word.",
    "toolsUsed": "MS Word",
    "toolType": "REPORT",
    "externalTools": [
      {
        "name": "Google Docs / MS Word",
        "url": "https://docs.google.com/",
        "purpose": "IEEE SRS, case studies, reports, RMMM & checklists"
      },
      {
        "name": "Software Engineering Virtual Lab (IIT KGP)",
        "url": "https://se-iitkgp.vlabs.ac.in/",
        "purpose": "Official Virtual Lab experiments across SDLC, UML & testing"
      }
    ],
    "observationTemplate": {
      "notes": [
        "Case: Knight Capital Group Trading Failure (1 August 2012)",
        "Knight Capital, a US financial firm, deployed new trading software to its servers. The new code was installed on only seven of eight servers; the eighth still contained old, unused code that was accidentally re-activated by a reused configuration flag. When the market opened the old code sent a flood of unintended orders, and in about 45 minutes the firm lost roughly US$440 million, which almost caused its collapse.",
        "Contributing Factors",
        "Software Myths That Affected the Project",
        "Lessons Learned",
        "Automate deployment and verify every server.",
        "Remove dead code and never repurpose old flags.",
        "Provide monitoring, a kill-switch and a rollback plan.",
        "Treat testing and review as continuous activities."
      ],
      "tables": [
        {
          "heading": "Contributing Factors",
          "rows": [
            [
              "Type",
              "Factor"
            ],
            [
              "Technical",
              "Obsolete code left in the system; reuse of an old flag for a new feature."
            ],
            [
              "Process",
              "Manual deployment with no checklist or second-person verification; no automated deployment."
            ],
            [
              "Testing",
              "No complete end-to-end testing of the deployment; inadequate regression testing."
            ],
            [
              "Management",
              "No kill-switch or real-time alerting; slow incident response and no rollback plan."
            ]
          ]
        },
        {
          "heading": "Software Myths That Affected the Project",
          "rows": [
            [
              "Myth (type)",
              "Reality",
              "How it applied here"
            ],
            [
              "\"Once we write the program and get it to work, our job is done.\" (Practitioner)",
              "60-80% of the effort is spent after delivery (maintenance and operation).",
              "Dead code was never removed and was risky in production."
            ],
            [
              "\"Until I get the program running I have no way of assessing its quality.\" (Practitioner)",
              "Quality assurance (reviews, tests) can start from the first phase.",
              "Reviews would have caught the unverified server."
            ],
            [
              "\"If we are behind schedule, we can add more programmers.\" (Management)",
              "Adding people to a late project makes it later.",
              "Rushed deployment before the new trading programme launch."
            ],
            [
              "\"We already have a book of standards; people will follow them.\" (Management)",
              "Standards must be practised, not just documented.",
              "Deployment procedure was manual and not enforced."
            ]
          ]
        }
      ]
    },
    "conclusion": "The analysis shows that large failures are rarely caused by one bug; they result from a combination of technical, process and management weaknesses, many of which come from believing common software myths. Disciplined engineering practice could have prevented the incident."
  },
  {
    "number": 5,
    "unitNumber": 1,
    "hours": 2,
    "sessionNumber": 4,
    "sessionNumbers": "4",
    "title": "Visual Representation of SDLC Phases",
    "description": "Create a visual representation of the SDLC phases to illustrate the sequential stages of software development from requirements to maintenance.",
    "aim": "To create a diagram that illustrates the phases of the Software Development Life Cycle (SDLC) from requirement gathering to maintenance.",
    "theory": "1. SDLC is a structured framework that defines the phases through which software passes from conception to retirement.\n2. Typical phases: Planning, Requirement Analysis, Design, Implementation (Coding), Testing, Deployment and Maintenance.\n3. Each phase has defined inputs, activities and deliverables; the output of one phase becomes the input of the next.",
    "instructions": "1. Open Draw.io (diagrams.net) and select a blank diagram.\n2. Draw seven rounded rectangles in sequence (or in a circular layout) for the phases.\n3. Add arrows between phases and a feedback arrow from Maintenance back to Planning/Requirements.\n4. Write the key activity and deliverable below each phase.\n5. Export as PNG and paste below.",
    "toolsUsed": "Lucidchart / Draw.io / Canva / PowerPoint / Miro",
    "toolType": "FLOWCHART",
    "externalTools": [
      {
        "name": "draw.io (diagrams.net)",
        "url": "https://app.diagrams.net/",
        "purpose": "UML, ER, Flowchart, DFD, Decision Tree & WBS diagrams"
      },
      {
        "name": "Lucidchart",
        "url": "https://www.lucidchart.com/",
        "purpose": "SDLC, process flow & ER diagramming"
      },
      {
        "name": "Canva Whiteboards",
        "url": "https://www.canva.com/whiteboards/",
        "purpose": "Concept maps, paper prototypes & visual flows"
      },
      {
        "name": "Miro",
        "url": "https://miro.com/",
        "purpose": "Collaborative SDLC & flowchart boards"
      },
      {
        "name": "Google Slides / MS PowerPoint",
        "url": "https://slides.google.com/",
        "purpose": "Concept maps, WBS hierarchy & visual presentations"
      },
      {
        "name": "Software Engineering Virtual Lab (IIT KGP)",
        "url": "https://se-iitkgp.vlabs.ac.in/",
        "purpose": "Official Virtual Lab experiments across SDLC, UML & testing"
      }
    ],
    "observationTemplate": {
      "notes": [
        "SDLC Phases with Activities and Deliverables"
      ],
      "tables": [
        {
          "heading": "SDLC Phases with Activities and Deliverables",
          "rows": [
            [
              "Phase",
              "Main activities",
              "Deliverable"
            ],
            [
              "1. Planning / Feasibility",
              "Study feasibility (technical, economic, operational); estimate cost and time.",
              "Feasibility report, project plan"
            ],
            [
              "2. Requirement Analysis",
              "Gather and analyse user needs; document requirements.",
              "SRS document"
            ],
            [
              "3. Design",
              "Architecture, database, UI and module design.",
              "SDD, UML/ER diagrams"
            ],
            [
              "4. Implementation",
              "Write code as per design using coding standards.",
              "Source code"
            ],
            [
              "5. Testing",
              "Unit, integration, system and acceptance testing; fix defects.",
              "Test cases, test report"
            ],
            [
              "6. Deployment",
              "Install on production, data migration, user training.",
              "Working system, user manual"
            ],
            [
              "7. Maintenance",
              "Corrective, adaptive, perfective and preventive changes.",
              "Updated versions, change log"
            ]
          ]
        }
      ]
    },
    "conclusion": "The SDLC diagram shows the ordered phases of software development, their activities and deliverables. Following the SDLC gives control over cost, time and quality of the software project."
  },
  {
    "number": 6,
    "unitNumber": 1,
    "hours": 2,
    "sessionNumber": 7,
    "sessionNumbers": "7",
    "title": "Paper-Based Prototype of a Simple Application",
    "description": "Create a paper-based prototype to visually simulate the user interface and workflow of a simple application for early feedback.",
    "aim": "To design a paper-based (low-fidelity) prototype of a simple application and simulate its workflow to obtain early user feedback.",
    "theory": "1. Prototyping is building a quick, partial model of the software so that users can see and react to it before full development.\n2. A paper prototype is a low-fidelity prototype made of hand-drawn screens. It is cheap, quick to change and good for validating requirements and navigation.\n3. During a walkthrough one person acts as the \"computer\" and replaces the paper screens as the user \"taps\" on them.",
    "instructions": "1. Select the application: \"Student Attendance App\".\n2. List the screens and the elements on each screen (table below).\n3. Draw each screen on a separate card/paper (mobile frame 9 cm x 16 cm).\n4. Prepare a user flow showing the navigation between screens.\n5. Ask 2-3 classmates to perform the task \"Mark attendance of a class\" and note their feedback.\n6. Photograph the screens and paste in the figure boxes.",
    "toolsUsed": "Paper and pencil / Canva Whiteboard",
    "toolType": "WIREFRAME",
    "externalTools": [
      {
        "name": "Canva Whiteboards",
        "url": "https://www.canva.com/whiteboards/",
        "purpose": "Concept maps, paper prototypes & visual flows"
      },
      {
        "name": "Pencil Project",
        "url": "https://pencil.evolus.vn/",
        "purpose": "Open-source UI mockup & wireframe tool"
      },
      {
        "name": "Software Engineering Virtual Lab (IIT KGP)",
        "url": "https://se-iitkgp.vlabs.ac.in/",
        "purpose": "Official Virtual Lab experiments across SDLC, UML & testing"
      }
    ],
    "observationTemplate": {
      "notes": [
        "Screens of the Prototype",
        "Feedback Collected"
      ],
      "tables": [
        {
          "heading": "Screens of the Prototype",
          "rows": [
            [
              "Screen",
              "Elements",
              "Next screen"
            ],
            [
              "S1 Login",
              "App logo, Username, Password, Login button, \"Forgot password\"",
              "S2"
            ],
            [
              "S2 Dashboard",
              "Welcome text, tiles: Mark Attendance, Reports, Profile",
              "S3 / S5"
            ],
            [
              "S3 Select Class",
              "Drop-downs: Course, Subject, Date; \"Next\" button",
              "S4"
            ],
            [
              "S4 Mark Attendance",
              "Student list with Present/Absent toggle, \"Submit\" button",
              "S4a Confirmation"
            ],
            [
              "S5 Report",
              "Student name search, % attendance bar, Download button",
              "S2"
            ]
          ]
        },
        {
          "heading": "Feedback Collected",
          "rows": [
            [
              "User",
              "Task performed",
              "Problem faced",
              "Improvement"
            ],
            [
              "User 1",
              "Mark attendance",
              "Could not find the Submit button",
              "Make button bigger and fixed at bottom"
            ],
            [
              "User 2",
              "View report",
              "Unsure what the % bar meant",
              "Add label and colour (red below 75%)"
            ],
            [
              "User 3",
              "Login",
              "No message on wrong password",
              "Add error message"
            ]
          ]
        }
      ]
    },
    "conclusion": "A paper prototype of the attendance application was prepared and tested with users. Early feedback revealed usability problems that were corrected before any coding, which saves time and cost."
  },
  {
    "number": 7,
    "unitNumber": 1,
    "hours": 2,
    "sessionNumber": 6,
    "sessionNumbers": "6, 7",
    "title": "Comparison of Software Process Models",
    "description": "Compare major software process models in a structured table to highlight their steps, usage scenarios, strengths, and limitations in Excel or Word.",
    "aim": "To compare the Waterfall, Incremental, Spiral, Prototyping and Agile process models in a structured table.",
    "theory": "1. A software process model is an abstract representation of the process that describes the order of activities in software development.\n2. Choice of the model depends on the stability of requirements, size and risk of the project, customer involvement and delivery time.\n3. Models can be linear (Waterfall), iterative/incremental (Incremental, Spiral, Prototyping) or adaptive (Agile).",
    "instructions": "1. Study the five models from the textbook.\n2. Create a table with columns: Model, Steps/Phases, When to use, Strengths, Limitations.\n3. Format with borders and heading shading; add a selection guide.",
    "toolsUsed": "MS Excel / MS Word",
    "toolType": "MATRIX",
    "externalTools": [
      {
        "name": "Google Sheets / MS Excel",
        "url": "https://sheets.google.com/",
        "purpose": "Classification tables, burndown, RTM, FP/LOC, Risk & Test matrices"
      },
      {
        "name": "Google Docs / MS Word",
        "url": "https://docs.google.com/",
        "purpose": "IEEE SRS, case studies, reports, RMMM & checklists"
      },
      {
        "name": "Software Engineering Virtual Lab (IIT KGP)",
        "url": "https://se-iitkgp.vlabs.ac.in/",
        "purpose": "Official Virtual Lab experiments across SDLC, UML & testing"
      }
    ],
    "observationTemplate": {
      "notes": [
        "Model Selection Guide"
      ],
      "tables": [
        {
          "heading": "",
          "rows": [
            [
              "Model",
              "Steps / Phases",
              "When to use",
              "Strengths",
              "Limitations"
            ],
            [
              "Waterfall",
              "Requirements -> Design -> Coding -> Testing -> Deployment -> Maintenance (sequential)",
              "Small projects with stable, well-understood requirements",
              "Simple, easy to manage, clear documentation",
              "No working software until late; changes are costly; high risk"
            ],
            [
              "Incremental",
              "Requirements split into increments; each increment goes through design, code, test and is delivered",
              "Need early delivery of core features; staff limited",
              "Early working software; easier testing; risk spread",
              "Needs good planning and modular architecture; integration issues"
            ],
            [
              "Spiral",
              "Four quadrants per loop: Planning -> Risk analysis -> Engineering -> Customer evaluation",
              "Large, high-risk, expensive projects",
              "Strong risk management; accommodates change",
              "Complex, costly; needs risk-analysis experts"
            ],
            [
              "Prototyping",
              "Quick plan -> Quick design -> Build prototype -> User evaluation -> Refine",
              "Requirements unclear; UI-intensive systems",
              "Better requirement clarity; user involvement",
              "Throw-away code may be reused wrongly; scope creep"
            ],
            [
              "Agile (Scrum)",
              "Sprints of 1-4 weeks: Backlog -> Sprint planning -> Daily scrum -> Review -> Retrospective",
              "Rapidly changing requirements; active customer available",
              "Fast delivery; adapts to change; customer collaboration",
              "Less documentation; hard for fixed-price contracts; needs experienced team"
            ]
          ]
        },
        {
          "heading": "Model Selection Guide",
          "rows": [
            [
              "Situation",
              "Suitable model"
            ],
            [
              "Requirements fixed and clear",
              "Waterfall"
            ],
            [
              "Quick partial release needed",
              "Incremental"
            ],
            [
              "High technical or business risk",
              "Spiral"
            ],
            [
              "Requirements unclear / UI heavy",
              "Prototyping"
            ],
            [
              "Frequent changes, close customer contact",
              "Agile"
            ]
          ]
        }
      ]
    },
    "conclusion": "The comparison shows that no single model is best for all projects. The model must be chosen according to requirement stability, risk, project size and customer involvement."
  },
  {
    "number": 8,
    "unitNumber": 1,
    "hours": 2,
    "sessionNumber": 9,
    "sessionNumbers": "9",
    "title": "Agile Scrum Workflow Using a Task Board",
    "description": "Simulate an Agile Scrum workflow using a task board to visualize task progress through To-Do, Doing, and Done stages in Jira or Excel.",
    "aim": "To simulate a Scrum sprint and visualise the progress of tasks on a To-Do / Doing / Done task board.",
    "theory": "1. Scrum is an Agile framework in which work is done in fixed-length iterations called sprints (1-4 weeks).\n2. Roles: Product Owner, Scrum Master, Development Team. Events: Sprint Planning, Daily Scrum, Sprint Review, Sprint Retrospective. Artifacts: Product Backlog, Sprint Backlog, Increment.\n3. A task board (Kanban/Scrum board) shows work items in columns To Do, In Progress (Doing) and Done.",
    "instructions": "1. Create a Scrum project \"Online Library System\" in Jira (or three columns in Excel).\n2. Add 8 user stories to the product backlog and select them in Sprint 1.\n3. Break stories into tasks, assign owners and story points.\n4. Move cards across the columns on each day and take board snapshots on Day 1, Day 5 and Day 10.",
    "toolsUsed": "Jira (Scrum project) / Trello / MS Excel",
    "toolType": "KANBAN",
    "externalTools": [
      {
        "name": "Trello",
        "url": "https://trello.com/",
        "purpose": "Agile Kanban & Scrum task boards"
      },
      {
        "name": "Jira Software",
        "url": "https://www.atlassian.com/software/jira",
        "purpose": "Scrum sprints, backlog, burndown & bug tracking"
      },
      {
        "name": "Google Sheets / MS Excel",
        "url": "https://sheets.google.com/",
        "purpose": "Classification tables, burndown, RTM, FP/LOC, Risk & Test matrices"
      },
      {
        "name": "Software Engineering Virtual Lab (IIT KGP)",
        "url": "https://se-iitkgp.vlabs.ac.in/",
        "purpose": "Official Virtual Lab experiments across SDLC, UML & testing"
      }
    ],
    "observationTemplate": {
      "notes": [
        "Product / Sprint Backlog",
        "Task Board Snapshots"
      ],
      "tables": [
        {
          "heading": "Product / Sprint Backlog",
          "rows": [
            [
              "ID",
              "User story / Task",
              "Owner",
              "Points"
            ],
            [
              "US-1",
              "As a member I can register and log in",
              "Amit",
              "5"
            ],
            [
              "US-2",
              "As a member I can search books by title",
              "Neha",
              "8"
            ],
            [
              "US-3",
              "As a librarian I can add a new book",
              "Rahul",
              "5"
            ],
            [
              "US-4",
              "As a librarian I can issue a book",
              "Priya",
              "8"
            ],
            [
              "US-5",
              "As a librarian I can return a book and calculate fine",
              "Amit",
              "8"
            ],
            [
              "US-6",
              "As a member I can view my issued books",
              "Neha",
              "5"
            ],
            [
              "US-7",
              "As an admin I can generate reports",
              "Rahul",
              "8"
            ],
            [
              "US-8",
              "As a user I can reset password",
              "Priya",
              "3"
            ]
          ]
        },
        {
          "heading": "Task Board Snapshots",
          "rows": [
            [
              "Column",
              "Day 1",
              "Day 5",
              "Day 10 (end)"
            ],
            [
              "To Do",
              "US-1 ... US-8",
              "US-5, US-6, US-7, US-8",
              "-"
            ],
            [
              "Doing",
              "-",
              "US-3, US-4",
              "-"
            ],
            [
              "Done",
              "-",
              "US-1, US-2",
              "US-1 to US-8 (or carried-over items)"
            ]
          ]
        }
      ]
    },
    "conclusion": "The Scrum workflow was simulated using a task board. The board gives a transparent, real-time view of who is doing what, helps detect bottlenecks and supports daily stand-up meetings."
  },
  {
    "number": 9,
    "unitNumber": 1,
    "hours": 2,
    "sessionNumber": 9,
    "sessionNumbers": "9",
    "title": "Burndown Chart for a Scrum Sprint",
    "description": "Create a burndown chart for a hypothetical Scrum sprint using Excel to track remaining work over time.",
    "aim": "To create a burndown chart in Excel that tracks the remaining work in a 10-day sprint.",
    "theory": "1. A burndown chart plots the remaining work (story points or hours) on the Y-axis against time (days of the sprint) on the X-axis.\n2. The ideal line goes straight from the total work to zero; the actual line shows real progress. If actual is above ideal the team is behind; below means ahead.\n3. It is used in the Daily Scrum and the Sprint Review to forecast whether the sprint goal will be met.",
    "instructions": "1. Enter Day 0 to Day 10 in column A.\n2. In column B (Ideal) type =50-50/10*A2 and fill down.\n3. In column C enter actual remaining points at the end of each day.\n4. Select A:C, Insert > Line Chart.\n5. Add axis titles \"Sprint Day\" and \"Remaining Story Points\", title \"Sprint 1 Burndown\".",
    "toolsUsed": "MS Excel",
    "toolType": "KANBAN",
    "externalTools": [
      {
        "name": "Google Sheets / MS Excel",
        "url": "https://sheets.google.com/",
        "purpose": "Classification tables, burndown, RTM, FP/LOC, Risk & Test matrices"
      },
      {
        "name": "Software Engineering Virtual Lab (IIT KGP)",
        "url": "https://se-iitkgp.vlabs.ac.in/",
        "purpose": "Official Virtual Lab experiments across SDLC, UML & testing"
      }
    ],
    "observationTemplate": {
      "notes": [
        "Data (Sprint of 10 days, 50 story points)"
      ],
      "tables": [
        {
          "heading": "Data (Sprint of 10 days, 50 story points)",
          "rows": [
            [
              "Day",
              "Ideal remaining",
              "Actual remaining",
              "Remark"
            ],
            [
              "0",
              "50",
              "50",
              "Sprint start"
            ],
            [
              "1",
              "45",
              "50",
              "No story finished"
            ],
            [
              "2",
              "40",
              "46",
              ""
            ],
            [
              "3",
              "35",
              "42",
              ""
            ],
            [
              "4",
              "30",
              "42",
              "Blocked on API"
            ],
            [
              "5",
              "25",
              "35",
              ""
            ],
            [
              "6",
              "20",
              "30",
              ""
            ],
            [
              "7",
              "15",
              "28",
              ""
            ],
            [
              "8",
              "10",
              "20",
              "Team catches up"
            ],
            [
              "9",
              "5",
              "10",
              ""
            ],
            [
              "10",
              "0",
              "0",
              "All stories done"
            ]
          ]
        }
      ]
    },
    "conclusion": "The burndown chart shows the team was slightly behind the ideal line during days 1-7 but recovered and completed all 50 points by day 10. Such a chart gives early warning about schedule slippage."
  },
  {
    "number": 10,
    "unitNumber": 1,
    "hours": 2,
    "sessionNumber": 5,
    "sessionNumbers": "5",
    "title": "SQA and Risk Management Tables",
    "description": "Prepare basic SQA and risk management tables to track quality checks and identify potential project risks with their impact and preventive measures in Excel or Jira.",
    "aim": "To prepare a basic Software Quality Assurance (SQA) checklist table and a risk management table for a software project.",
    "theory": "1. Software Quality Assurance (SQA) is an umbrella activity that applies throughout the process to ensure the product meets quality standards (reviews, audits, testing, metrics).\n2. Risk management identifies uncertain events that may harm the project, estimates their probability and impact and plans preventive (mitigation) measures.\n3. Both SQA and risk tables are living documents and are updated in each phase.",
    "instructions": "1. Take the project \"Online Library System\".\n2. Create sheet 1 \"SQA\" with quality activities, responsible person and status.\n3. Create sheet 2 \"Risk Register\" with probability, impact, exposure and preventive action.\n4. Apply conditional formatting to colour High exposure in red.",
    "toolsUsed": "MS Excel / Jira",
    "toolType": "MATRIX",
    "externalTools": [
      {
        "name": "Jira Software",
        "url": "https://www.atlassian.com/software/jira",
        "purpose": "Scrum sprints, backlog, burndown & bug tracking"
      },
      {
        "name": "Google Sheets / MS Excel",
        "url": "https://sheets.google.com/",
        "purpose": "Classification tables, burndown, RTM, FP/LOC, Risk & Test matrices"
      },
      {
        "name": "Software Engineering Virtual Lab (IIT KGP)",
        "url": "https://se-iitkgp.vlabs.ac.in/",
        "purpose": "Official Virtual Lab experiments across SDLC, UML & testing"
      }
    ],
    "observationTemplate": {
      "notes": [
        "SQA Table",
        "Risk Management Table (Probability and Impact on scale 1-5)"
      ],
      "tables": [
        {
          "heading": "SQA Table",
          "rows": [
            [
              "Sr.",
              "Quality activity",
              "Phase",
              "Standard / Criteria",
              "Responsible",
              "Status"
            ],
            [
              "1",
              "Requirement review (SRS inspection)",
              "Requirements",
              "All requirements testable and unambiguous",
              "Analyst",
              "Done"
            ],
            [
              "2",
              "Design walkthrough",
              "Design",
              "Design traceable to SRS",
              "Architect",
              "Done"
            ],
            [
              "3",
              "Code review / coding standard check",
              "Coding",
              "Naming and indentation standard",
              "Peer",
              "In progress"
            ],
            [
              "4",
              "Unit testing",
              "Coding",
              "80% code coverage",
              "Developer",
              "In progress"
            ],
            [
              "5",
              "System testing",
              "Testing",
              "No open critical defects",
              "Tester",
              "Planned"
            ],
            [
              "6",
              "Configuration audit",
              "All",
              "Version control used for all artifacts",
              "SQA lead",
              "Planned"
            ]
          ]
        },
        {
          "heading": "Risk Management Table (Probability and Impact on scale 1-5)",
          "rows": [
            [
              "ID",
              "Risk",
              "Category",
              "P",
              "I",
              "Exposure (PxI)",
              "Preventive measure"
            ],
            [
              "R1",
              "Requirements change frequently",
              "Project",
              "4",
              "4",
              "16 (High)",
              "Change control board; prototype early"
            ],
            [
              "R2",
              "Key developer leaves",
              "People",
              "3",
              "4",
              "12 (Medium)",
              "Pair programming; documentation"
            ],
            [
              "R3",
              "Database server failure",
              "Technical",
              "2",
              "5",
              "10 (Medium)",
              "Daily backup; replication"
            ],
            [
              "R4",
              "Underestimated effort",
              "Schedule",
              "3",
              "3",
              "9 (Medium)",
              "Use FP/COCOMO; add buffer"
            ],
            [
              "R5",
              "Users find UI confusing",
              "Business",
              "2",
              "3",
              "6 (Medium)",
              "Usability test with prototype"
            ]
          ]
        }
      ]
    },
    "conclusion": "SQA and risk tables were prepared. They help the team monitor quality activities and handle potential problems before they become real issues."
  },
  {
    "number": 11,
    "unitNumber": 2,
    "hours": 2,
    "sessionNumber": 10,
    "sessionNumbers": "10",
    "title": "Flow Diagram of the Requirements Engineering Process",
    "description": "Create a visual flow diagram of the Requirements Engineering process to represent how requirements are elicited, analyzed, documented, validated, and managed.",
    "aim": "To draw a flow diagram of the Requirements Engineering (RE) process showing elicitation, analysis, specification, validation and management.",
    "theory": "1. Requirements Engineering is the systematic process of finding out, analysing, documenting and maintaining what the stakeholders need from a system.\n2. Main RE activities: Feasibility study, Elicitation, Analysis and Negotiation, Specification (SRS), Validation and Requirements Management.\n3. Requirements management continues through the whole project because requirements keep changing.",
    "instructions": "1. Open Draw.io and create a new blank diagram.\n2. Draw the process boxes in order and connect them with arrows.\n3. Add the decision diamond \"Requirements valid?\" after validation with a loop back to elicitation/analysis.\n4. Add the inputs and outputs of each activity.\n5. Export as PNG.",
    "toolsUsed": "Draw.io / Lucidchart / Canva",
    "toolType": "FLOWCHART",
    "externalTools": [
      {
        "name": "draw.io (diagrams.net)",
        "url": "https://app.diagrams.net/",
        "purpose": "UML, ER, Flowchart, DFD, Decision Tree & WBS diagrams"
      },
      {
        "name": "Lucidchart",
        "url": "https://www.lucidchart.com/",
        "purpose": "SDLC, process flow & ER diagramming"
      },
      {
        "name": "Canva Whiteboards",
        "url": "https://www.canva.com/whiteboards/",
        "purpose": "Concept maps, paper prototypes & visual flows"
      },
      {
        "name": "Software Engineering Virtual Lab (IIT KGP)",
        "url": "https://se-iitkgp.vlabs.ac.in/",
        "purpose": "Official Virtual Lab experiments across SDLC, UML & testing"
      }
    ],
    "observationTemplate": {
      "notes": [],
      "tables": [
        {
          "heading": "",
          "rows": [
            [
              "Activity",
              "Input",
              "Technique",
              "Output"
            ],
            [
              "Feasibility Study",
              "Problem statement",
              "Cost-benefit, technical study",
              "Feasibility report"
            ],
            [
              "Elicitation",
              "Stakeholders, existing documents",
              "Interview, questionnaire, observation, record review",
              "Raw requirements"
            ],
            [
              "Analysis & Negotiation",
              "Raw requirements",
              "Classification, prioritisation, conflict resolution",
              "Agreed requirements"
            ],
            [
              "Specification",
              "Agreed requirements",
              "IEEE SRS template, UML",
              "SRS document"
            ],
            [
              "Validation",
              "SRS",
              "Review, prototype, checklist",
              "Validated SRS"
            ],
            [
              "Management",
              "Change requests",
              "Traceability matrix, version control",
              "Baseline and change log"
            ]
          ]
        }
      ]
    },
    "conclusion": "The RE process flow shows that requirements are not collected only once; they are repeatedly elicited, analysed, validated and managed, and feedback loops ensure the final SRS is correct and complete."
  },
  {
    "number": 12,
    "unitNumber": 2,
    "hours": 2,
    "sessionNumber": 11,
    "sessionNumbers": "11",
    "title": "Requirement Gathering Report - Interview Method (SMS)",
    "description": "Prepare a requirement gathering report for a Student Management System using the interview method, documenting stakeholder questions and collected requirements.",
    "aim": "To prepare a requirement gathering report for the Student Management System (SMS) using the interview technique.",
    "theory": "1. An interview is a face-to-face (or online) conversation between the analyst and a stakeholder to obtain detailed information about needs and problems.\n2. Interviews may be structured (fixed questions), unstructured (open discussion) or semi-structured.\n3. Advantages: detailed answers, clarification of doubts, discovery of hidden needs. Limitations: time consuming, depends on the interviewer skill, can be biased.",
    "instructions": "1. Identify stakeholders (Admin Officer, Faculty, Student).\n2. Prepare question list and schedule the interviews (20 minutes each).\n3. Conduct the interviews and record answers.\n4. Convert answers into requirements and review them with the interviewee.",
    "toolsUsed": "MS Word / Google Docs / Draw.io",
    "toolType": "REPORT",
    "externalTools": [
      {
        "name": "draw.io (diagrams.net)",
        "url": "https://app.diagrams.net/",
        "purpose": "UML, ER, Flowchart, DFD, Decision Tree & WBS diagrams"
      },
      {
        "name": "Google Docs / MS Word",
        "url": "https://docs.google.com/",
        "purpose": "IEEE SRS, case studies, reports, RMMM & checklists"
      },
      {
        "name": "Software Engineering Virtual Lab (IIT KGP)",
        "url": "https://se-iitkgp.vlabs.ac.in/",
        "purpose": "Official Virtual Lab experiments across SDLC, UML & testing"
      }
    ],
    "observationTemplate": {
      "notes": [
        "Interview Details",
        "Questions and Responses",
        "Consolidated Requirements",
        "Maintain student profile and admission records.",
        "Record attendance and calculate percentage.",
        "Enter marks and generate result/mark sheet.",
        "Record fees and generate receipts.",
        "Role-based login for Admin, Faculty and Student."
      ],
      "tables": [
        {
          "heading": "Interview Details",
          "rows": [
            [
              "Interviewee",
              "Role",
              "Date",
              "Duration"
            ],
            [
              "Mr. A. Shah",
              "Admin Officer (Office)",
              "__ / __ / ____",
              "20 min"
            ],
            [
              "Dr. P. Mehta",
              "Faculty",
              "__ / __ / ____",
              "20 min"
            ],
            [
              "Ms. R. Patel",
              "Student",
              "__ / __ / ____",
              "15 min"
            ]
          ]
        },
        {
          "heading": "Questions and Responses",
          "rows": [
            [
              "Q.",
              "Question asked",
              "Response (summary)",
              "Requirement derived"
            ],
            [
              "1",
              "How is student admission data currently stored? (Admin)",
              "In paper files and a few Excel sheets; searching is slow.",
              "Central database for student records with search."
            ],
            [
              "2",
              "What problems do you face in fee collection? (Admin)",
              "Manual receipts, errors in pending-fee list.",
              "Online fee recording, receipt generation, pending-fee report."
            ],
            [
              "3",
              "How is attendance taken and reported? (Faculty)",
              "Paper register; monthly calculation takes days.",
              "Electronic attendance entry with automatic percentage."
            ],
            [
              "4",
              "How are marks submitted? (Faculty)",
              "Given on paper to exam section.",
              "Online marks entry and result generation."
            ],
            [
              "5",
              "What information do you want to see online? (Student)",
              "Timetable, attendance, results, notices.",
              "Student login with dashboard."
            ],
            [
              "6",
              "Any security concerns? (Admin)",
              "Only authorised staff should edit marks.",
              "Role-based access control and audit log."
            ]
          ]
        }
      ]
    },
    "conclusion": "The interview method gave detailed first-hand information about the problems of the manual system and helped identify the main functional requirements of the Student Management System (SMS)."
  },
  {
    "number": 13,
    "unitNumber": 2,
    "hours": 2,
    "sessionNumber": 11,
    "sessionNumbers": "11",
    "title": "Requirement Gathering Report - Questionnaire Method (SMS)",
    "description": "Prepare a requirement gathering report for a Student Management System using the questionnaire method, including designed questions and analyzed responses.",
    "aim": "To gather requirements for the Student Management System (SMS) using a questionnaire and analyse the responses.",
    "theory": "1. A questionnaire is a set of written questions distributed to many stakeholders to collect data quickly.\n2. Questions may be open-ended or closed-ended (Yes/No, multiple choice, rating scale).\n3. It is useful when stakeholders are many and geographically spread; the analysis is done by counting and percentage.",
    "instructions": "1. Design 8-10 closed questions.\n2. Distribute to 30 respondents (10 staff, 20 students) through Google Forms or on paper.\n3. Tabulate responses and calculate percentage.\n4. Derive requirements from the analysis.",
    "toolsUsed": "MS Word / Google Docs / Draw.io",
    "toolType": "REPORT",
    "externalTools": [
      {
        "name": "draw.io (diagrams.net)",
        "url": "https://app.diagrams.net/",
        "purpose": "UML, ER, Flowchart, DFD, Decision Tree & WBS diagrams"
      },
      {
        "name": "Google Docs / MS Word",
        "url": "https://docs.google.com/",
        "purpose": "IEEE SRS, case studies, reports, RMMM & checklists"
      },
      {
        "name": "Software Engineering Virtual Lab (IIT KGP)",
        "url": "https://se-iitkgp.vlabs.ac.in/",
        "purpose": "Official Virtual Lab experiments across SDLC, UML & testing"
      }
    ],
    "observationTemplate": {
      "notes": [
        "Note: The response figures below are sample data for illustration. Replace them with the actual responses you collect.",
        "Analysis and Requirements Derived",
        "Majority are not satisfied with the manual system, so computerisation is justified.",
        "Mobile-friendly web interface is required (57% prefer mobile).",
        "Notification (SMS/e-mail) module required.",
        "High security and fast response (< 2 s) are important non-functional requirements.",
        "Export of reports in PDF/Excel must be provided."
      ],
      "tables": [
        {
          "heading": "",
          "rows": [
            [
              "Q.",
              "Question",
              "Options",
              "Responses (n = 30)",
              "%"
            ],
            [
              "1",
              "How satisfied are you with the present manual system?",
              "Satisfied / Neutral / Not satisfied",
              "3 / 5 / 22",
              "73% not satisfied"
            ],
            [
              "2",
              "Which feature is most important?",
              "Attendance / Results / Fees / Timetable",
              "9 / 10 / 6 / 5",
              "Results 33%"
            ],
            [
              "3",
              "Do you want to access information online?",
              "Yes / No",
              "28 / 2",
              "93% Yes"
            ],
            [
              "4",
              "Preferred device",
              "Mobile / Laptop / Both",
              "17 / 4 / 9",
              "Mobile 57%"
            ],
            [
              "5",
              "Do you need SMS/e-mail alerts for low attendance and fee due?",
              "Yes / No",
              "25 / 5",
              "83% Yes"
            ],
            [
              "6",
              "How important is data security?",
              "High / Medium / Low",
              "24 / 5 / 1",
              "80% High"
            ],
            [
              "7",
              "Acceptable response time of a page",
              "< 2 s / 2-5 s / > 5 s",
              "20 / 8 / 2",
              "< 2 s 67%"
            ],
            [
              "8",
              "Do you need report export (PDF/Excel)?",
              "Yes / No",
              "21 / 9",
              "70% Yes"
            ]
          ]
        }
      ]
    },
    "conclusion": "Questionnaire responses were collected and analysed with percentages. The method quickly captured the opinions of many users and gave measurable support to the requirements."
  },
  {
    "number": 14,
    "unitNumber": 2,
    "hours": 2,
    "sessionNumber": 12,
    "sessionNumbers": "12",
    "title": "Requirement Gathering Report - Observation Method (SMS)",
    "description": "Prepare a requirement gathering report for a Student Management System using the observation method, recording user activities and system interactions.",
    "aim": "To gather requirements for the Student Management System (SMS) by observing users while they perform their normal work.",
    "theory": "1. Observation means watching users perform their tasks in the real environment without interfering, to understand actual work practices.\n2. It reveals problems users may not mention in interviews (workarounds, delays, errors). It may be passive or active.\n3. Limitations: time consuming, users may behave differently when observed (Hawthorne effect).",
    "instructions": "1. Take permission and decide the places to observe: admission office, accounts counter, class room.\n2. Observe for fixed duration and record activities.\n3. Note delays, errors and interactions with the existing system.\n4. Convert observations into requirements.",
    "toolsUsed": "MS Word / Google Docs / Draw.io",
    "toolType": "REPORT",
    "externalTools": [
      {
        "name": "draw.io (diagrams.net)",
        "url": "https://app.diagrams.net/",
        "purpose": "UML, ER, Flowchart, DFD, Decision Tree & WBS diagrams"
      },
      {
        "name": "Google Docs / MS Word",
        "url": "https://docs.google.com/",
        "purpose": "IEEE SRS, case studies, reports, RMMM & checklists"
      },
      {
        "name": "Software Engineering Virtual Lab (IIT KGP)",
        "url": "https://se-iitkgp.vlabs.ac.in/",
        "purpose": "Official Virtual Lab experiments across SDLC, UML & testing"
      }
    ],
    "observationTemplate": {
      "notes": [],
      "tables": [
        {
          "heading": "",
          "rows": [
            [
              "Place / User",
              "Activity observed",
              "Time taken",
              "Problem noticed",
              "Requirement"
            ],
            [
              "Admission office clerk",
              "Entering new admission details in Excel and file",
              "12 min per student",
              "Same data written twice; typing errors",
              "Single data-entry screen with validation"
            ],
            [
              "Accounts counter",
              "Receiving fees and writing receipt",
              "5 min per student; long queue",
              "Handwritten receipt; no pending list",
              "Auto receipt generation; fee dues report"
            ],
            [
              "Faculty in class",
              "Taking attendance in paper register",
              "6-8 min per lecture",
              "Time lost in class; later re-entered in Excel",
              "Quick mobile/web attendance entry"
            ],
            [
              "Exam section",
              "Preparing result from marks sheets",
              "2 days per class",
              "Calculation mistakes",
              "Automatic total, percentage and grade"
            ],
            [
              "Student at notice board",
              "Searching for timetable/results",
              "Variable",
              "Information not available remotely",
              "Online notices and results"
            ]
          ]
        }
      ]
    },
    "conclusion": "Observation of real activities exposed the delays and duplication in the manual process and provided accurate requirements for automation in the Student Management System (SMS)."
  },
  {
    "number": 15,
    "unitNumber": 2,
    "hours": 2,
    "sessionNumber": 12,
    "sessionNumbers": "12",
    "title": "Requirement Gathering Report - Record Review Method (SMS)",
    "description": "Prepare a requirement gathering report for a Student Management System using the record review method, analyzing existing documents, forms, or reports.",
    "aim": "To gather requirements for the Student Management System (SMS) by reviewing existing documents, forms and reports.",
    "theory": "1. Record review (document analysis) is studying existing forms, registers, reports, policies and manuals to find what data is processed and what rules apply.\n2. It provides exact data fields, formats and business rules and is a good starting point before interviews.\n3. Limitation: documents may be outdated or may not show informal practices.",
    "instructions": "1. Collect sample forms and reports (blank/anonymised).\n2. List data fields and rules in each document.\n3. Find missing, duplicate or inconsistent information.\n4. Prepare the requirement list.",
    "toolsUsed": "MS Word / Google Docs / Draw.io",
    "toolType": "REPORT",
    "externalTools": [
      {
        "name": "draw.io (diagrams.net)",
        "url": "https://app.diagrams.net/",
        "purpose": "UML, ER, Flowchart, DFD, Decision Tree & WBS diagrams"
      },
      {
        "name": "Google Docs / MS Word",
        "url": "https://docs.google.com/",
        "purpose": "IEEE SRS, case studies, reports, RMMM & checklists"
      },
      {
        "name": "Software Engineering Virtual Lab (IIT KGP)",
        "url": "https://se-iitkgp.vlabs.ac.in/",
        "purpose": "Official Virtual Lab experiments across SDLC, UML & testing"
      }
    ],
    "observationTemplate": {
      "notes": [],
      "tables": [
        {
          "heading": "",
          "rows": [
            [
              "Document reviewed",
              "Data fields found",
              "Business rule / observation",
              "Requirement"
            ],
            [
              "Admission form",
              "Name, DOB, address, category, previous marks, course, photo",
              "Seat allotment by merit and category",
              "Student profile module; merit list generation"
            ],
            [
              "Attendance register",
              "Date, subject, student roll no., P/A",
              "Minimum 75% attendance for exam",
              "Attendance % calculation with shortage alert"
            ],
            [
              "Mark sheet",
              "Enrollment no., subject, internal, external, total, grade",
              "Pass = 40%; grade scale defined",
              "Result processing with grade rule"
            ],
            [
              "Fee receipt",
              "Receipt no., date, amount, mode, balance",
              "Installments allowed; late fee after due date",
              "Fee module with receipt and late-fee rule"
            ],
            [
              "Timetable sheet",
              "Day, period, subject, faculty, room",
              "No faculty clash",
              "Timetable module with clash check"
            ],
            [
              "Monthly report to Dean",
              "Strength, attendance, results summary",
              "Prepared manually each month",
              "Auto-generated management reports"
            ]
          ]
        }
      ]
    },
    "conclusion": "Reviewing the existing records gave exact data items and business rules (75% attendance, 40% pass mark, fee installments) that must be implemented in the new system."
  },
  {
    "number": 16,
    "unitNumber": 2,
    "hours": 2,
    "sessionNumber": 12,
    "sessionNumbers": "12",
    "title": "Requirement Gathering Report - Task Analysis (SMS)",
    "description": "Prepare a requirement gathering report for a Student Management System using task analysis, breaking down user tasks and workflows.",
    "aim": "To perform task analysis for the Student Management System (SMS) and break user goals into tasks and sub-tasks.",
    "theory": "1. Task analysis decomposes a user goal into the tasks and sub-tasks needed to achieve it. The result is often a hierarchy (Hierarchical Task Analysis - HTA).\n2. It identifies the sequence, frequency, inputs, outputs and problems of each task.\n3. It helps design the system functions and screens that match user workflow.",
    "instructions": "1. Select user roles and their main goals.\n2. Decompose each goal into tasks and sub-tasks.\n3. Record the sequence, data used and difficulty.\n4. Draw the task hierarchy.",
    "toolsUsed": "MS Word / Google Docs / Draw.io",
    "toolType": "REPORT",
    "externalTools": [
      {
        "name": "draw.io (diagrams.net)",
        "url": "https://app.diagrams.net/",
        "purpose": "UML, ER, Flowchart, DFD, Decision Tree & WBS diagrams"
      },
      {
        "name": "Google Docs / MS Word",
        "url": "https://docs.google.com/",
        "purpose": "IEEE SRS, case studies, reports, RMMM & checklists"
      },
      {
        "name": "Software Engineering Virtual Lab (IIT KGP)",
        "url": "https://se-iitkgp.vlabs.ac.in/",
        "purpose": "Official Virtual Lab experiments across SDLC, UML & testing"
      }
    ],
    "observationTemplate": {
      "notes": [
        "Hierarchical Task Analysis - Goal: \"Record attendance for a lecture\" (Faculty)",
        "0. Record attendance",
        "1. Log in to system",
        "1.1 Enter user id and password",
        "1.2 Click Login",
        "2. Select lecture",
        "2.1 Choose class/division",
        "2.2 Choose subject and date",
        "3. Mark attendance",
        "3.1 View student list",
        "3.2 Mark Present/Absent for each student",
        "4. Submit and verify",
        "4.1 Review summary (present / absent count)",
        "4.2 Click Submit",
        "5. Log out",
        "Task Summary for Other Users"
      ],
      "tables": [
        {
          "heading": "Task Summary for Other Users",
          "rows": [
            [
              "User",
              "Goal",
              "Main sub-tasks",
              "Frequency",
              "Required function"
            ],
            [
              "Student",
              "Check result",
              "Login -> Select exam -> View -> Print",
              "Per exam",
              "Result view and print"
            ],
            [
              "Admin officer",
              "Admit a student",
              "Enter details -> Upload documents -> Allot class -> Generate ID",
              "Yearly (bulk)",
              "Admission module"
            ],
            [
              "Accountant",
              "Collect fee",
              "Search student -> Enter amount -> Select mode -> Print receipt",
              "Daily",
              "Fee module"
            ],
            [
              "Faculty",
              "Enter marks",
              "Select exam -> Enter marks -> Validate -> Submit",
              "Per exam",
              "Marks entry"
            ]
          ]
        }
      ]
    },
    "conclusion": "Task analysis broke the user goals into small steps and showed the workflow that the screens of the Student Management System (SMS) must support."
  },
  {
    "number": 17,
    "unitNumber": 2,
    "hours": 2,
    "sessionNumber": 11,
    "sessionNumbers": "11",
    "title": "Designing a Questionnaire (10-15 Questions)",
    "description": "Design a questionnaire with 10-15 questions to collect requirements for a chosen system.",
    "aim": "To design a questionnaire of 10-15 questions for collecting requirements of a chosen system (Library Management System).",
    "theory": "1. A good questionnaire has clear, short, unbiased questions, logical order and a mix of closed and open questions.\n2. Types: dichotomous (Yes/No), multiple choice, rating (Likert) scale and open-ended.\n3. The questionnaire should be piloted with a few users before the final distribution.",
    "instructions": "1. Decide the objective: find needs for a Library Management System.\n2. Write the questions grouped under sections.\n3. Select the question type for each.\n4. Test with 2-3 users and refine the wording.",
    "toolsUsed": "MS Word / MS Excel",
    "toolType": "REPORT",
    "externalTools": [
      {
        "name": "Google Sheets / MS Excel",
        "url": "https://sheets.google.com/",
        "purpose": "Classification tables, burndown, RTM, FP/LOC, Risk & Test matrices"
      },
      {
        "name": "Google Docs / MS Word",
        "url": "https://docs.google.com/",
        "purpose": "IEEE SRS, case studies, reports, RMMM & checklists"
      },
      {
        "name": "Software Engineering Virtual Lab (IIT KGP)",
        "url": "https://se-iitkgp.vlabs.ac.in/",
        "purpose": "Official Virtual Lab experiments across SDLC, UML & testing"
      }
    ],
    "observationTemplate": {
      "notes": [
        "(You may replace the Library Management System with your own mini-project.)"
      ],
      "tables": [
        {
          "heading": "(You may replace the Library Management System with your own mini-project.)",
          "rows": [
            [
              "Q.",
              "Question",
              "Type"
            ],
            [
              "1",
              "Your role (Student / Faculty / Librarian / Other)",
              "Multiple choice"
            ],
            [
              "2",
              "How often do you visit the library per month?",
              "Multiple choice"
            ],
            [
              "3",
              "How do you currently search for a book?",
              "Multiple choice"
            ],
            [
              "4",
              "Rate the present book issue/return process (1 = poor, 5 = excellent)",
              "Rating scale"
            ],
            [
              "5",
              "Do you face difficulty in finding whether a book is available?",
              "Yes / No"
            ],
            [
              "6",
              "Would you like to reserve a book online?",
              "Yes / No"
            ],
            [
              "7",
              "Do you want e-mail/SMS reminders for due date?",
              "Yes / No"
            ],
            [
              "8",
              "How many books should a member be allowed to issue at a time?",
              "Number"
            ],
            [
              "9",
              "Which payment mode do you prefer for fine?",
              "Multiple choice"
            ],
            [
              "10",
              "Which reports does the librarian need (issued, overdue, popular books, fine)?",
              "Checkbox"
            ],
            [
              "11",
              "Which device will you mostly use to access the system?",
              "Multiple choice"
            ],
            [
              "12",
              "How important is it that the system works without delay (1-5)?",
              "Rating scale"
            ],
            [
              "13",
              "Do you need e-books / digital resources access?",
              "Yes / No"
            ],
            [
              "14",
              "What problems do you face in the present system?",
              "Open ended"
            ],
            [
              "15",
              "Any additional feature you suggest?",
              "Open ended"
            ]
          ]
        }
      ]
    },
    "conclusion": "A structured questionnaire of 15 questions with different question types was designed to collect functional and non-functional requirements of the chosen system."
  },
  {
    "number": 18,
    "unitNumber": 2,
    "hours": 2,
    "sessionNumber": 11,
    "sessionNumbers": "11",
    "title": "Sample Interview and Interview Summary",
    "description": "Conduct a sample interview and prepare an interview summary highlighting key user requirements.",
    "aim": "To conduct a sample interview with a stakeholder and prepare an interview summary with the key requirements.",
    "theory": "1. The interview process consists of preparation, conducting, documenting and follow-up.\n2. Good practice: begin with background questions, use open questions, listen actively, avoid leading questions, summarise at the end and get the notes confirmed.\n3. An interview summary records who, when, topics, main points, decisions and open issues.",
    "instructions": "1. Select the interviewee (Librarian of the college library).\n2. Prepare 8 questions and take permission.\n3. Conduct the interview, take notes (or record with consent).\n4. Prepare the summary and send it to the interviewee for confirmation.",
    "toolsUsed": "MS Word / MS Excel",
    "toolType": "REPORT",
    "externalTools": [
      {
        "name": "Google Sheets / MS Excel",
        "url": "https://sheets.google.com/",
        "purpose": "Classification tables, burndown, RTM, FP/LOC, Risk & Test matrices"
      },
      {
        "name": "Google Docs / MS Word",
        "url": "https://docs.google.com/",
        "purpose": "IEEE SRS, case studies, reports, RMMM & checklists"
      },
      {
        "name": "Software Engineering Virtual Lab (IIT KGP)",
        "url": "https://se-iitkgp.vlabs.ac.in/",
        "purpose": "Official Virtual Lab experiments across SDLC, UML & testing"
      }
    ],
    "observationTemplate": {
      "notes": [
        "Interview Summary Sheet",
        "Questions and Answers",
        "Key Requirements Identified",
        "Catalogue management and quick search of books.",
        "Issue/return with rule-based due date and automatic fine (Rs. 2 per day).",
        "Reminder notification for overdue books.",
        "Role-based access (Librarian, Member).",
        "Barcode support; simple, easy-to-learn user interface.",
        "Reports: issued, overdue, new arrivals."
      ],
      "tables": [
        {
          "heading": "Interview Summary Sheet",
          "rows": [
            [
              "Item",
              "Details"
            ],
            [
              "Project",
              "Library Management System"
            ],
            [
              "Interviewee / Role",
              "Librarian (name: __________)"
            ],
            [
              "Interviewer",
              "Student name"
            ],
            [
              "Date and duration",
              "__ / __ / ____ ; 25 minutes"
            ],
            [
              "Mode",
              "Face to face"
            ]
          ]
        },
        {
          "heading": "Questions and Answers",
          "rows": [
            [
              "Q.",
              "Question",
              "Answer (summary)"
            ],
            [
              "1",
              "Please describe your daily work.",
              "Issue/return books, register new members, update stock, collect fine."
            ],
            [
              "2",
              "How do you track books now?",
              "Accession register and Excel; takes long to find the status."
            ],
            [
              "3",
              "What are the biggest problems?",
              "Lost books not noticed early; manual fine calculation; no overdue reminders."
            ],
            [
              "4",
              "What rules do you follow for issuing?",
              "Student 3 books for 14 days; faculty 5 books for 30 days; Rs. 2/day fine."
            ],
            [
              "5",
              "What reports do you prepare?",
              "Monthly issue report, overdue list, new arrivals list."
            ],
            [
              "6",
              "What would you like in the new system?",
              "Barcode scanning, search catalogue, auto fine, reminders."
            ],
            [
              "7",
              "Who should access which functions?",
              "Only librarian can edit stock; members can only search/reserve."
            ],
            [
              "8",
              "Any constraints?",
              "Should run on existing college PCs; staff have little training time."
            ]
          ]
        }
      ]
    },
    "conclusion": "The interview summary captured the librarian's problems, rules and expectations, which were converted into clear user requirements for the Library Management System."
  },
  {
    "number": 19,
    "unitNumber": 2,
    "hours": 2,
    "sessionNumber": 12,
    "sessionNumbers": "12",
    "title": "Online Survey for Mini Project Requirements",
    "description": "Collect real user requirements through a structured online survey to understand needs and expectations for a mini project.",
    "aim": "To create and run a structured online survey (Google Forms) to collect real user requirements for a mini project.",
    "theory": "1. An online survey allows fast collection of data from many users and automatic summarisation of responses.\n2. Survey design: define objective, target users, short form (5-10 minutes), mix of closed and open questions, and a thank-you message.\n3. Collected data must be analysed to identify the frequent needs, which become the high-priority requirements.",
    "instructions": "1. Select the mini project (example: Fitness Tracker App).\n2. Create a Google Form with title, description and sections.\n3. Add the questions given below; mark essential ones as Required.\n4. Share the link with at least 15-20 target users.\n5. Open the Responses tab, take screenshots of summary charts and write the analysis.",
    "toolsUsed": "Google Forms / Microsoft Forms",
    "toolType": "REPORT",
    "externalTools": [
      {
        "name": "Google Forms",
        "url": "https://docs.google.com/forms/",
        "purpose": "Online requirement elicitation surveys"
      },
      {
        "name": "Microsoft Forms",
        "url": "https://forms.office.com/",
        "purpose": "Structured online surveys & polls"
      },
      {
        "name": "Software Engineering Virtual Lab (IIT KGP)",
        "url": "https://se-iitkgp.vlabs.ac.in/",
        "purpose": "Official Virtual Lab experiments across SDLC, UML & testing"
      }
    ],
    "observationTemplate": {
      "notes": [
        "Survey Questions (Fitness Tracker App)",
        "Sample Result Analysis (replace with your actual data)"
      ],
      "tables": [
        {
          "heading": "Survey Questions (Fitness Tracker App)",
          "rows": [
            [
              "Q.",
              "Question",
              "Type"
            ],
            [
              "1",
              "Age group",
              "Multiple choice"
            ],
            [
              "2",
              "Do you currently track your fitness?",
              "Yes / No"
            ],
            [
              "3",
              "Which activities do you want to track? (steps, workout, water, sleep, calories)",
              "Checkboxes"
            ],
            [
              "4",
              "Do you want daily goals and reminders?",
              "Yes / No"
            ],
            [
              "5",
              "Which device do you use? (Android / iPhone / Smart-watch)",
              "Multiple choice"
            ],
            [
              "6",
              "Importance of offline use (1-5)",
              "Linear scale"
            ],
            [
              "7",
              "Do you want to share progress with friends?",
              "Yes / No"
            ],
            [
              "8",
              "Are you concerned about the privacy of health data?",
              "Multiple choice"
            ],
            [
              "9",
              "Most annoying problem in existing apps?",
              "Short answer"
            ],
            [
              "10",
              "Any feature you would like?",
              "Paragraph"
            ]
          ]
        },
        {
          "heading": "Sample Result Analysis (replace with your actual data)",
          "rows": [
            [
              "Finding",
              "Result",
              "Requirement"
            ],
            [
              "Most wanted trackers",
              "Steps 80%, Water 65%, Sleep 55%",
              "Steps, water and sleep tracking are Must-have"
            ],
            [
              "Daily reminders",
              "75% Yes",
              "Notification feature"
            ],
            [
              "Offline use importance",
              "Average 4.2 / 5",
              "Offline mode with later sync"
            ],
            [
              "Privacy concern",
              "70% concerned",
              "Data encryption and consent screen"
            ]
          ]
        }
      ]
    },
    "conclusion": "The online survey gave real user opinions in a short time. The results were converted into prioritised requirements for the fitness tracker mini project."
  },
  {
    "number": 20,
    "unitNumber": 2,
    "hours": 2,
    "sessionNumber": 13,
    "sessionNumbers": "13",
    "title": "Decision Tree for a Decision-Making Scenario",
    "description": "Create a decision tree for a selected decision-making scenario in your system.",
    "aim": "To create a decision tree for the scenario \"Eligibility of a student to appear in the final examination\" in the Student Management System (SMS).",
    "theory": "1. A decision tree is a graphical tool that shows conditions (decision nodes), the alternative outcomes (branches) and the final actions (leaf nodes).\n2. It is useful for documenting complex business rules and verifying them with users before coding.\n3. It is read from the root to the leaf; each path represents one rule.",
    "instructions": "1. Collect the rule: A student must have at least 75% attendance and at least 40% internal marks. Attendance between 65% and 74% can be condoned if a valid medical certificate is submitted.\n2. Identify the conditions: attendance, medical certificate, internal marks.\n3. Draw the tree starting with the most important condition.\n4. Mark the actions at the leaf nodes.",
    "toolsUsed": "Draw.io / PowerPoint",
    "toolType": "FLOWCHART",
    "externalTools": [
      {
        "name": "draw.io (diagrams.net)",
        "url": "https://app.diagrams.net/",
        "purpose": "UML, ER, Flowchart, DFD, Decision Tree & WBS diagrams"
      },
      {
        "name": "Google Slides / MS PowerPoint",
        "url": "https://slides.google.com/",
        "purpose": "Concept maps, WBS hierarchy & visual presentations"
      },
      {
        "name": "Software Engineering Virtual Lab (IIT KGP)",
        "url": "https://se-iitkgp.vlabs.ac.in/",
        "purpose": "Official Virtual Lab experiments across SDLC, UML & testing"
      }
    ],
    "observationTemplate": {
      "notes": [
        "Decision Tree (text form)",
        "Attendance >= 75% ?",
        "|-- YES --> Internal marks >= 40% ?",
        "|             |-- YES --> ALLOW to appear in exam",
        "|             |-- NO  --> NOT ALLOWED (low internal marks)",
        "|-- NO  --> Attendance >= 65% and Medical certificate valid ?",
        "|-- YES --> Internal marks >= 40% ?",
        "|             |-- YES --> ALLOW with condonation",
        "|             |-- NO  --> NOT ALLOWED (low internal marks)",
        "|-- NO  --> DETAINED (attendance shortage)"
      ],
      "tables": []
    },
    "conclusion": "The decision tree represents the examination eligibility rules clearly with every possible path. It removes ambiguity and can be used directly for coding the rule in the system."
  },
  {
    "number": 21,
    "unitNumber": 2,
    "hours": 2,
    "sessionNumber": 13,
    "sessionNumbers": "13",
    "title": "Decision Table for the Same Scenario",
    "description": "Prepare a decision table showing conditions and actions for the same scenario used in the decision tree.",
    "aim": "To prepare a decision table for the exam-eligibility scenario of Practical 20.",
    "theory": "1. A decision table lists all combinations of conditions (as rules in columns) and the actions to be taken for each rule.\n2. With n binary conditions there are 2^n rules. Tables can be simplified by combining rules that give the same action (using \"-\" as don't-care).\n3. Decision tables are compact, complete and easy to convert into test cases.",
    "instructions": "1. List the conditions: C1 Attendance >= 75%, C2 Valid medical certificate with attendance >= 65%, C3 Internal marks >= 40%.\n2. List the actions: A1 Allow, A2 Allow with condonation, A3 Detain (attendance), A4 Not allowed (internal marks).\n3. Create 2^3 = 8 rules and mark actions with X.\n4. Check the table against the decision tree.",
    "toolsUsed": "MS Word / MS Excel",
    "toolType": "MATRIX",
    "externalTools": [
      {
        "name": "Google Sheets / MS Excel",
        "url": "https://sheets.google.com/",
        "purpose": "Classification tables, burndown, RTM, FP/LOC, Risk & Test matrices"
      },
      {
        "name": "Google Docs / MS Word",
        "url": "https://docs.google.com/",
        "purpose": "IEEE SRS, case studies, reports, RMMM & checklists"
      },
      {
        "name": "Software Engineering Virtual Lab (IIT KGP)",
        "url": "https://se-iitkgp.vlabs.ac.in/",
        "purpose": "Official Virtual Lab experiments across SDLC, UML & testing"
      }
    ],
    "observationTemplate": {
      "notes": [
        "Simplified Table (don't-care condition \"-\")"
      ],
      "tables": [
        {
          "heading": "",
          "rows": [
            [
              "",
              "R1",
              "R2",
              "R3",
              "R4",
              "R5",
              "R6",
              "R7",
              "R8"
            ],
            [
              "C1 Attendance >= 75%",
              "Y",
              "Y",
              "Y",
              "Y",
              "N",
              "N",
              "N",
              "N"
            ],
            [
              "C2 Medical cert. & attendance >= 65%",
              "Y",
              "Y",
              "N",
              "N",
              "Y",
              "Y",
              "N",
              "N"
            ],
            [
              "C3 Internal marks >= 40%",
              "Y",
              "N",
              "Y",
              "N",
              "Y",
              "N",
              "Y",
              "N"
            ],
            [
              "A1 Allow to appear",
              "X",
              "",
              "X",
              "",
              "",
              "",
              "",
              ""
            ],
            [
              "A2 Allow with condonation",
              "",
              "",
              "",
              "",
              "X",
              "",
              "",
              ""
            ],
            [
              "A3 Detain - attendance shortage",
              "",
              "",
              "",
              "",
              "",
              "",
              "X",
              "X"
            ],
            [
              "A4 Not allowed - low internal marks",
              "",
              "X",
              "",
              "X",
              "",
              "X",
              "",
              "X"
            ]
          ]
        },
        {
          "heading": "Simplified Table (don't-care condition \"-\")",
          "rows": [
            [
              "",
              "Rule 1",
              "Rule 2",
              "Rule 3",
              "Rule 4",
              "Rule 5"
            ],
            [
              "C1 Attendance >= 75%",
              "Y",
              "Y",
              "N",
              "N",
              "N"
            ],
            [
              "C2 Medical cert. & >= 65%",
              "-",
              "-",
              "Y",
              "Y",
              "N"
            ],
            [
              "C3 Internal >= 40%",
              "Y",
              "N",
              "Y",
              "N",
              "-"
            ],
            [
              "Action",
              "Allow",
              "Not allowed (marks)",
              "Allow with condonation",
              "Not allowed (marks)",
              "Detained"
            ]
          ]
        }
      ]
    },
    "conclusion": "The decision table covers all 8 combinations of conditions and gives exactly the same outcomes as the decision tree. Rules R1-R8 can be directly used as test cases for the eligibility function."
  },
  {
    "number": 22,
    "unitNumber": 2,
    "hours": 2,
    "sessionNumber": 16,
    "sessionNumbers": "16",
    "title": "Software Requirements Specification (SRS) in IEEE Format",
    "description": "Prepare a software requirements specification (SRS) in IEEE format to formally document system requirements, descriptions, interfaces, and constraints.",
    "aim": "To prepare an SRS document for the Student Management System (SMS) as per the IEEE (IEEE 830 / ISO-IEC-IEEE 29148) structure.",
    "theory": "1. An SRS is a complete description of the behaviour of the system to be developed. It is the agreement between customer and developer.\n2. IEEE Std 830-1998 defined the classic SRS template (Introduction, Overall Description, Specific Requirements). It has been superseded by ISO/IEC/IEEE 29148:2018 but the 830 structure is still widely taught and used.\n3. A good SRS is correct, unambiguous, complete, consistent, ranked, verifiable, modifiable and traceable.",
    "instructions": "1. Collect the requirements from Practicals 12-16.\n2. Use the template headings below.\n3. Write each requirement as a uniquely numbered \"shall\" statement.\n4. Add diagrams (ER, use case) in the appendix and get the document reviewed.",
    "toolsUsed": "MS Word",
    "toolType": "SRS",
    "externalTools": [
      {
        "name": "Google Docs / MS Word",
        "url": "https://docs.google.com/",
        "purpose": "IEEE SRS, case studies, reports, RMMM & checklists"
      },
      {
        "name": "Software Engineering Virtual Lab (IIT KGP)",
        "url": "https://se-iitkgp.vlabs.ac.in/",
        "purpose": "Official Virtual Lab experiments across SDLC, UML & testing"
      }
    ],
    "observationTemplate": {
      "notes": [
        "SRS - Student Management System, Version 1.0",
        "1. Introduction",
        "1.1 Purpose: This document specifies the requirements of the Student Management System (SMS) for a college. It is intended for developers, testers, faculty and the administration.",
        "1.2 Scope: SMS is a web-based system to manage student admission, attendance, marks/results, fees and notices. It replaces the present paper and Excel based process. It does not include the library or hostel management.",
        "1.3 Definitions: SMS - Student Management System; SRS - Software Requirements Specification; RBAC - Role Based Access Control; DB - Database.",
        "1.4 References: IEEE Std 830-1998; ISO/IEC/IEEE 29148:2018; college admission and exam rules.",
        "1.5 Overview: Section 2 gives the general description, Section 3 the specific requirements, Section 4 the appendices.",
        "2. Overall Description",
        "2.1 Product perspective: Stand-alone web application with a central relational database, accessed through a browser on the campus network or the internet.",
        "2.2 Product functions: Student profile and admission; attendance; marks and result; fee management; timetable and notices; reports; user and role management.",
        "2.3 Operating environment: Chrome/Edge/Firefox browsers; server with Linux/Windows; MySQL database.",
        "2.4 Design and implementation constraints: Must follow the university grading rules; use open-source technology; data stored in India.",
        "2.5 Assumptions and dependencies: Users have internet access; the college provides the master data of courses; e-mail/SMS gateway is available.",
        "3. Specific Requirements",
        "3.1 External interface requirements: User interface - responsive web pages with a consistent menu; Hardware interface - barcode/ID card reader (optional); Software interface - MySQL, e-mail/SMS gateway API; Communication - HTTPS.",
        "3.2 Functional requirements (see Practical 25 for the complete list):",
        "FR-1: The system shall allow an authorised user to log in using a user id and password.",
        "FR-2: The system shall allow the administrator to add, update and search student records.",
        "FR-3: The system shall allow faculty to record attendance by subject and date.",
        "FR-4: The system shall calculate attendance percentage and flag students below 75%.",
        "FR-5: The system shall allow marks entry and generate the result and mark sheet.",
        "FR-6: The system shall record fee payments and generate a receipt.",
        "3.3 Non-functional requirements (see Practical 26): Performance - page response within 2 seconds for 500 concurrent users; Security - passwords stored hashed, RBAC, HTTPS; Reliability - 99% availability, daily backup; Usability - a new user performs main tasks after 30 minutes of training; Portability - runs on all modern browsers.",
        "4. Appendices",
        "Appendix A: ER Diagram (Practical 30)",
        "Appendix B: Use case diagram (Practical 40)",
        "Appendix C: Requirements Traceability Matrix (Practical 29)"
      ],
      "tables": [
        {
          "heading": "2. Overall Description",
          "rows": [
            [
              "User class",
              "Characteristics"
            ],
            [
              "Administrator",
              "Manages users, master data, admissions and fees; technically moderate"
            ],
            [
              "Faculty",
              "Marks attendance and enters marks; basic computer skill"
            ],
            [
              "Student",
              "Views attendance, result, fees, notices; mobile user"
            ],
            [
              "Accountant",
              "Records fee payments and receipts"
            ]
          ]
        }
      ]
    },
    "conclusion": "An SRS following the IEEE structure was prepared for the Student Management System (SMS). It forms the baseline for design, testing and later change control."
  },
  {
    "number": 23,
    "unitNumber": 2,
    "hours": 2,
    "sessionNumber": 16,
    "sessionNumbers": "16",
    "title": "Components of SRS and Mapping to the System",
    "description": "List all components of your SRS document and map them to the corresponding sections of your system.",
    "aim": "To list the components of an SRS and map each of them to the corresponding section of the Student Management System (SMS) SRS.",
    "theory": "1. An SRS has three main parts: introduction, overall description and specific requirements, plus appendices and index.\n2. Each component has a specific purpose; mapping shows where the information about the system is written.\n3. Mapping also helps reviewers check that no component is missing.",
    "instructions": "1. Take the IEEE SRS template.\n2. For each component write what it contains for the SMS.\n3. Record the section number in your SRS document.",
    "toolsUsed": "MS Word / MS Excel",
    "toolType": "SRS",
    "externalTools": [
      {
        "name": "Google Sheets / MS Excel",
        "url": "https://sheets.google.com/",
        "purpose": "Classification tables, burndown, RTM, FP/LOC, Risk & Test matrices"
      },
      {
        "name": "Google Docs / MS Word",
        "url": "https://docs.google.com/",
        "purpose": "IEEE SRS, case studies, reports, RMMM & checklists"
      },
      {
        "name": "Software Engineering Virtual Lab (IIT KGP)",
        "url": "https://se-iitkgp.vlabs.ac.in/",
        "purpose": "Official Virtual Lab experiments across SDLC, UML & testing"
      }
    ],
    "observationTemplate": {
      "notes": [],
      "tables": [
        {
          "heading": "",
          "rows": [
            [
              "SRS component",
              "Purpose",
              "Content for SMS",
              "Section in SRS"
            ],
            [
              "Purpose",
              "Why the document exists",
              "Specify SMS requirements for college",
              "1.1"
            ],
            [
              "Scope",
              "Boundaries of the product",
              "Admission, attendance, marks, fees, notices",
              "1.2"
            ],
            [
              "Definitions, acronyms",
              "Common vocabulary",
              "SMS, SRS, RBAC, DB",
              "1.3"
            ],
            [
              "References",
              "Source documents",
              "IEEE 830, university rules",
              "1.4"
            ],
            [
              "Product perspective",
              "Context of the system",
              "Web app with central database",
              "2.1"
            ],
            [
              "Product functions",
              "Summary of features",
              "Six major modules",
              "2.2"
            ],
            [
              "User characteristics",
              "Who uses the system",
              "Admin, faculty, student, accountant",
              "2.2"
            ],
            [
              "Constraints",
              "Limits on design",
              "Grading rules, open-source tools",
              "2.4"
            ],
            [
              "Assumptions and dependencies",
              "Factors assumed true",
              "Internet, SMS gateway",
              "2.5"
            ],
            [
              "External interfaces",
              "UI, hardware, software, communication",
              "Web UI, MySQL, SMS API, HTTPS",
              "3.1"
            ],
            [
              "Functional requirements",
              "What the system shall do",
              "FR-1 to FR-15",
              "3.2"
            ],
            [
              "Non-functional requirements",
              "Quality attributes",
              "Performance, security, reliability",
              "3.3"
            ],
            [
              "Appendices",
              "Supporting material",
              "ER diagram, use case diagram, RTM",
              "4"
            ]
          ]
        }
      ]
    },
    "conclusion": "All components of the SRS were listed and mapped to sections of the SMS document, which confirms that the SRS is complete as per the IEEE structure."
  },
  {
    "number": 24,
    "unitNumber": 2,
    "hours": 2,
    "sessionNumber": 17,
    "sessionNumbers": "17",
    "title": "Verification and Validation of Requirements Using a Checklist",
    "description": "Verify and validate documented requirements using a checklist to ensure they are complete, consistent, unambiguous, and properly reviewed.",
    "aim": "To verify and validate the SRS of the Student Management System (SMS) using a requirements review checklist.",
    "theory": "1. Verification checks that requirements are written correctly (complete, consistent, unambiguous, testable); validation checks that they represent what the user really wants.\n2. Techniques: reviews/inspections, walkthroughs, prototyping, test-case generation and checklists.\n3. Finding errors in requirements is far cheaper than finding them in code.",
    "instructions": "1. Take the SRS from Practical 22.\n2. Review every requirement against each checklist item.\n3. Mark Yes/No/NA and write the corrective action for every \"No\".\n4. Get the sign-off of the reviewer and the customer.",
    "toolsUsed": "MS Word / MS Excel",
    "toolType": "MATRIX",
    "externalTools": [
      {
        "name": "Google Sheets / MS Excel",
        "url": "https://sheets.google.com/",
        "purpose": "Classification tables, burndown, RTM, FP/LOC, Risk & Test matrices"
      },
      {
        "name": "Google Docs / MS Word",
        "url": "https://docs.google.com/",
        "purpose": "IEEE SRS, case studies, reports, RMMM & checklists"
      },
      {
        "name": "Software Engineering Virtual Lab (IIT KGP)",
        "url": "https://se-iitkgp.vlabs.ac.in/",
        "purpose": "Official Virtual Lab experiments across SDLC, UML & testing"
      }
    ],
    "observationTemplate": {
      "notes": [],
      "tables": [
        {
          "heading": "",
          "rows": [
            [
              "Sr.",
              "Checklist item",
              "Yes / No / NA",
              "Remark / Action"
            ],
            [
              "1",
              "Is every requirement uniquely identified (FR-1, NFR-1)?",
              "Yes",
              ""
            ],
            [
              "2",
              "Is every requirement stated clearly with only one interpretation?",
              "No",
              "NFR \"fast response\" replaced by \"within 2 s\""
            ],
            [
              "3",
              "Are all requirements complete (no TBD)?",
              "Yes",
              ""
            ],
            [
              "4",
              "Are there any conflicting requirements?",
              "No",
              "None found"
            ],
            [
              "5",
              "Is every requirement testable?",
              "Yes",
              "Acceptance criteria added"
            ],
            [
              "6",
              "Are requirements prioritised (MoSCoW)?",
              "Yes",
              "See Practical 27"
            ],
            [
              "7",
              "Are all user classes and their needs covered?",
              "Yes",
              ""
            ],
            [
              "8",
              "Are external interfaces defined?",
              "Yes",
              ""
            ],
            [
              "9",
              "Are the non-functional requirements measurable?",
              "Yes",
              ""
            ],
            [
              "10",
              "Is each requirement traceable to a source and to a test case?",
              "Yes",
              "RTM prepared"
            ],
            [
              "11",
              "Is the SRS reviewed and approved by the stakeholders?",
              "Yes",
              "Signed by faculty-in-charge"
            ],
            [
              "12",
              "Is the requirement feasible within the budget and time?",
              "Yes",
              ""
            ]
          ]
        }
      ]
    },
    "conclusion": "The checklist review found one ambiguous requirement, which was corrected. After verification and validation the SRS is complete, consistent, unambiguous and approved."
  },
  {
    "number": 25,
    "unitNumber": 2,
    "hours": 2,
    "sessionNumber": 15,
    "sessionNumbers": "15",
    "title": "Functional Requirements of the Student Management System",
    "description": "List the functional requirements for a Student Management System to clearly specify what the software must do.",
    "aim": "To list the functional requirements of the Student Management System (SMS).",
    "theory": "1. Functional requirements describe the services, functions and behaviour that the system must provide.\n2. Each requirement should be a single, testable \"The system shall...\" statement with a unique ID.\n3. They are grouped by module for readability.",
    "instructions": "1. Group the system into modules.\n2. Write the requirements module-wise.\n3. Assign ID, priority and the user role.",
    "toolsUsed": "MS Word / MS Excel",
    "toolType": "SRS",
    "externalTools": [
      {
        "name": "Google Sheets / MS Excel",
        "url": "https://sheets.google.com/",
        "purpose": "Classification tables, burndown, RTM, FP/LOC, Risk & Test matrices"
      },
      {
        "name": "Google Docs / MS Word",
        "url": "https://docs.google.com/",
        "purpose": "IEEE SRS, case studies, reports, RMMM & checklists"
      },
      {
        "name": "Software Engineering Virtual Lab (IIT KGP)",
        "url": "https://se-iitkgp.vlabs.ac.in/",
        "purpose": "Official Virtual Lab experiments across SDLC, UML & testing"
      }
    ],
    "observationTemplate": {
      "notes": [],
      "tables": [
        {
          "heading": "",
          "rows": [
            [
              "ID",
              "Module",
              "Requirement - The system shall...",
              "User"
            ],
            [
              "FR-1",
              "Authentication",
              "allow users to log in with user id and password and log out",
              "All"
            ],
            [
              "FR-2",
              "Authentication",
              "allow users to change/reset password via e-mail OTP",
              "All"
            ],
            [
              "FR-3",
              "Student",
              "allow the admin to add, edit, delete and search student records",
              "Admin"
            ],
            [
              "FR-4",
              "Student",
              "allow the admin to upload student documents and photograph",
              "Admin"
            ],
            [
              "FR-5",
              "Admission",
              "generate a unique enrollment number and merit list",
              "Admin"
            ],
            [
              "FR-6",
              "Attendance",
              "allow faculty to mark attendance subject-wise and date-wise",
              "Faculty"
            ],
            [
              "FR-7",
              "Attendance",
              "calculate attendance % and list students below 75%",
              "System"
            ],
            [
              "FR-8",
              "Marks",
              "allow faculty to enter internal and external marks",
              "Faculty"
            ],
            [
              "FR-9",
              "Result",
              "calculate total, percentage, grade, pass/fail and generate mark sheet in PDF",
              "System"
            ],
            [
              "FR-10",
              "Fees",
              "record fee payment and generate a receipt",
              "Accountant"
            ],
            [
              "FR-11",
              "Fees",
              "display pending fees and send reminders",
              "System"
            ],
            [
              "FR-12",
              "Timetable",
              "allow admin to create timetable and prevent faculty/room clash",
              "Admin"
            ],
            [
              "FR-13",
              "Notice",
              "allow admin to publish notices visible to students",
              "Admin"
            ],
            [
              "FR-14",
              "Student view",
              "allow students to view profile, attendance, result, fee status",
              "Student"
            ],
            [
              "FR-15",
              "Reports",
              "generate attendance, result and fee reports and export to PDF/Excel",
              "Admin"
            ],
            [
              "FR-16",
              "Security",
              "maintain an audit log of changes to marks and fee records",
              "System"
            ]
          ]
        }
      ]
    },
    "conclusion": "Sixteen functional requirements covering all modules were documented. They define clearly what the system must do and form the basis for design and test cases."
  },
  {
    "number": 26,
    "unitNumber": 2,
    "hours": 2,
    "sessionNumber": 15,
    "sessionNumbers": "15",
    "title": "Non-Functional Requirements of the Student Management System",
    "description": "List the non-functional requirements for a Student Management System to clearly specify the quality attributes and constraints the software must meet.",
    "aim": "To list the non-functional requirements (quality attributes and constraints) of the Student Management System (SMS).",
    "theory": "1. Non-functional requirements (NFRs) describe how well the system performs its functions: performance, security, usability, reliability, etc.\n2. NFRs must be measurable (e.g., \"within 2 seconds\") so that they can be verified.\n3. NFRs often affect the architecture of the system more than the functional requirements.",
    "instructions": "1. Take each quality attribute category.\n2. Write a measurable statement for the SMS.\n3. Decide how each will be verified.",
    "toolsUsed": "MS Word / MS Excel",
    "toolType": "SRS",
    "externalTools": [
      {
        "name": "Google Sheets / MS Excel",
        "url": "https://sheets.google.com/",
        "purpose": "Classification tables, burndown, RTM, FP/LOC, Risk & Test matrices"
      },
      {
        "name": "Google Docs / MS Word",
        "url": "https://docs.google.com/",
        "purpose": "IEEE SRS, case studies, reports, RMMM & checklists"
      },
      {
        "name": "Software Engineering Virtual Lab (IIT KGP)",
        "url": "https://se-iitkgp.vlabs.ac.in/",
        "purpose": "Official Virtual Lab experiments across SDLC, UML & testing"
      }
    ],
    "observationTemplate": {
      "notes": [],
      "tables": [
        {
          "heading": "",
          "rows": [
            [
              "ID",
              "Category",
              "Requirement",
              "How verified"
            ],
            [
              "NFR-1",
              "Performance",
              "Any page shall load within 2 seconds for up to 500 concurrent users.",
              "Load test"
            ],
            [
              "NFR-2",
              "Performance",
              "Result generation for 1000 students shall complete within 30 seconds.",
              "Performance test"
            ],
            [
              "NFR-3",
              "Security",
              "Passwords shall be stored hashed (bcrypt); all traffic over HTTPS; role-based access.",
              "Security review/test"
            ],
            [
              "NFR-4",
              "Security",
              "Account locks for 15 minutes after 5 failed login attempts.",
              "Functional test"
            ],
            [
              "NFR-5",
              "Reliability",
              "System availability shall be at least 99% during working hours.",
              "Monitoring"
            ],
            [
              "NFR-6",
              "Reliability",
              "Automatic daily backup; recovery within 4 hours of failure.",
              "Recovery drill"
            ],
            [
              "NFR-7",
              "Usability",
              "A new user shall perform the main tasks after 30 minutes of training; interface in English and Gujarati.",
              "Usability test"
            ],
            [
              "NFR-8",
              "Portability",
              "The application shall run on Chrome, Edge, Firefox and mobile browsers.",
              "Compatibility test"
            ],
            [
              "NFR-9",
              "Maintainability",
              "Code shall follow the coding standard and be modular; each module documented.",
              "Code review"
            ],
            [
              "NFR-10",
              "Scalability",
              "The system shall support growth to 10,000 students without redesign.",
              "Capacity test"
            ]
          ]
        }
      ]
    },
    "conclusion": "Ten measurable non-functional requirements were specified for performance, security, reliability, usability, portability, maintainability and scalability."
  },
  {
    "number": 27,
    "unitNumber": 2,
    "hours": 2,
    "sessionNumber": 14,
    "sessionNumbers": "14",
    "title": "Prioritizing Requirements Using the MoSCoW Method",
    "description": "Prioritize software requirements using the MoSCoW method to categorize them as Must-Have, Should-Have, Could-Have, or Won't-Have for better project planning.",
    "aim": "To prioritise the requirements of the Student Management System (SMS) using the MoSCoW technique.",
    "theory": "1. MoSCoW is a prioritisation method: Must have (essential), Should have (important but not vital), Could have (desirable if time permits) and Won't have (this time).\n2. It helps decide the scope of each release when time and budget are limited.\n3. Must-haves should normally be about 60% of the effort so that there is room for contingency.",
    "instructions": "1. Take the list of functional requirements (Practical 25).\n2. Discuss the value and urgency with the stakeholders.\n3. Assign each requirement to a MoSCoW category and give a reason.",
    "toolsUsed": "MS Word / MS Excel",
    "toolType": "MATRIX",
    "externalTools": [
      {
        "name": "Google Sheets / MS Excel",
        "url": "https://sheets.google.com/",
        "purpose": "Classification tables, burndown, RTM, FP/LOC, Risk & Test matrices"
      },
      {
        "name": "Google Docs / MS Word",
        "url": "https://docs.google.com/",
        "purpose": "IEEE SRS, case studies, reports, RMMM & checklists"
      },
      {
        "name": "Software Engineering Virtual Lab (IIT KGP)",
        "url": "https://se-iitkgp.vlabs.ac.in/",
        "purpose": "Official Virtual Lab experiments across SDLC, UML & testing"
      }
    ],
    "observationTemplate": {
      "notes": [],
      "tables": [
        {
          "heading": "",
          "rows": [
            [
              "Category",
              "Requirements",
              "Reason"
            ],
            [
              "Must have",
              "FR-1 Login; FR-3 Student records; FR-6 Attendance; FR-8 Marks entry; FR-9 Result; FR-10 Fee receipt; NFR-3 Security",
              "Core operations; system unusable without them"
            ],
            [
              "Should have",
              "FR-7 Attendance shortage list; FR-11 Fee reminders; FR-14 Student view; FR-15 Reports; FR-16 Audit log",
              "Important value, workaround possible for a short time"
            ],
            [
              "Could have",
              "FR-12 Timetable clash check; FR-13 Notices; FR-4 Document upload; Gujarati interface",
              "Nice to have if time and budget permit"
            ],
            [
              "Won't have (this release)",
              "Mobile app; online payment gateway; biometric attendance; parent portal",
              "Planned for a later release"
            ]
          ]
        }
      ]
    },
    "conclusion": "Requirements were prioritised with MoSCoW. The Must-have set defines the minimum viable release and the other categories are scheduled according to available time."
  },
  {
    "number": 28,
    "unitNumber": 2,
    "hours": 2,
    "sessionNumber": 15,
    "sessionNumbers": "15",
    "title": "Design Constraints, Implementation Constraints and External Interfaces",
    "description": "Prepare a table describing design constraints, implementation constraints, and external interface requirements for the system.",
    "aim": "To prepare a table of design constraints, implementation constraints and external interface requirements of the Student Management System (SMS).",
    "theory": "1. Design constraints limit the choices of the designer (standards, regulations, hardware limits). Implementation constraints limit how the system is built (language, tools, database).\n2. External interface requirements describe how the system interacts with users, hardware, other software and networks.\n3. These are written in Section 2 and Section 3.1 of the SRS.",
    "instructions": "1. Identify the constraints from the organisation and the rules.\n2. Identify all external entities the system communicates with.\n3. Write them in tabular form.",
    "toolsUsed": "MS Word / MS Excel",
    "toolType": "MATRIX",
    "externalTools": [
      {
        "name": "Google Sheets / MS Excel",
        "url": "https://sheets.google.com/",
        "purpose": "Classification tables, burndown, RTM, FP/LOC, Risk & Test matrices"
      },
      {
        "name": "Google Docs / MS Word",
        "url": "https://docs.google.com/",
        "purpose": "IEEE SRS, case studies, reports, RMMM & checklists"
      },
      {
        "name": "Software Engineering Virtual Lab (IIT KGP)",
        "url": "https://se-iitkgp.vlabs.ac.in/",
        "purpose": "Official Virtual Lab experiments across SDLC, UML & testing"
      }
    ],
    "observationTemplate": {
      "notes": [
        "Design Constraints",
        "Implementation Constraints",
        "External Interface Requirements"
      ],
      "tables": [
        {
          "heading": "Design Constraints",
          "rows": [
            [
              "ID",
              "Constraint",
              "Source"
            ],
            [
              "DC-1",
              "Must follow university grading and attendance regulations",
              "University"
            ],
            [
              "DC-2",
              "Personal data must be protected as per the Digital Personal Data Protection Act, 2023",
              "Law"
            ],
            [
              "DC-3",
              "Three-tier architecture with separate database server",
              "Organisation policy"
            ],
            [
              "DC-4",
              "Responsive UI usable on 5-inch screens and above",
              "User need"
            ]
          ]
        },
        {
          "heading": "Implementation Constraints",
          "rows": [
            [
              "ID",
              "Constraint",
              "Reason"
            ],
            [
              "IC-1",
              "Java (Spring Boot) for back-end; HTML/CSS/JS for front-end",
              "Available skills"
            ],
            [
              "IC-2",
              "MySQL as database",
              "Open source, low cost"
            ],
            [
              "IC-3",
              "Hosted on the college server (Linux)",
              "Budget"
            ],
            [
              "IC-4",
              "Code in Git repository, following the coding standard",
              "Quality control"
            ],
            [
              "IC-5",
              "Delivery within 14 weeks",
              "Academic session start"
            ]
          ]
        },
        {
          "heading": "External Interface Requirements",
          "rows": [
            [
              "Type",
              "Interface",
              "Description"
            ],
            [
              "User interface",
              "Web pages",
              "Consistent header/menu, error messages, help links"
            ],
            [
              "Hardware interface",
              "Printer, barcode/ID card reader",
              "Print receipts and mark sheets; scan ID (optional)"
            ],
            [
              "Software interface",
              "MySQL; SMS/e-mail gateway; PDF library",
              "JDBC connection; REST API for messages"
            ],
            [
              "Communication interface",
              "HTTPS / TLS 1.2",
              "Secure browser-server communication"
            ]
          ]
        }
      ]
    },
    "conclusion": "The constraints and interface requirements were documented in tabular form so that designers and developers know the limits and the external connections of the system."
  },
  {
    "number": 29,
    "unitNumber": 2,
    "hours": 2,
    "sessionNumber": 17,
    "sessionNumbers": "17",
    "title": "Requirements Traceability Matrix (RTM)",
    "description": "Create a Requirements Traceability Matrix (RTM) linking user requirements, system requirements, use cases, and test cases.",
    "aim": "To create an RTM for the Student Management System (SMS) linking user requirements, system requirements, use cases and test cases.",
    "theory": "1. An RTM is a table that links each requirement forward to design, code and test and backward to its source.\n2. It ensures that every requirement is implemented and tested and helps in impact analysis when a requirement changes.\n3. Typical columns: requirement ID, description, source, use case, design element, test case, status.",
    "instructions": "1. List the user requirements (UR) and the related system requirements (SR).\n2. Identify the use case for each.\n3. Write the test case ID(s) that verify each requirement.\n4. Update the status column during the project.",
    "toolsUsed": "MS Excel",
    "toolType": "MATRIX",
    "externalTools": [
      {
        "name": "Google Sheets / MS Excel",
        "url": "https://sheets.google.com/",
        "purpose": "Classification tables, burndown, RTM, FP/LOC, Risk & Test matrices"
      },
      {
        "name": "Software Engineering Virtual Lab (IIT KGP)",
        "url": "https://se-iitkgp.vlabs.ac.in/",
        "purpose": "Official Virtual Lab experiments across SDLC, UML & testing"
      }
    ],
    "observationTemplate": {
      "notes": [],
      "tables": [
        {
          "heading": "",
          "rows": [
            [
              "UR ID",
              "User requirement",
              "SR ID",
              "System requirement",
              "Use case",
              "Test case",
              "Status"
            ],
            [
              "UR-1",
              "Only authorised users must access the system",
              "FR-1",
              "Login with id and password",
              "UC-01 Login",
              "TC-01, TC-02",
              "Tested"
            ],
            [
              "UR-2",
              "Office wants one place for student data",
              "FR-3",
              "Add/edit/search student",
              "UC-02 Manage student",
              "TC-03, TC-04",
              "Tested"
            ],
            [
              "UR-3",
              "Faculty want quick attendance",
              "FR-6",
              "Mark attendance",
              "UC-03 Mark attendance",
              "TC-05, TC-06",
              "In test"
            ],
            [
              "UR-3",
              "Shortage must be known early",
              "FR-7",
              "Attendance % and alert",
              "UC-03 / UC-07",
              "TC-07",
              "In test"
            ],
            [
              "UR-4",
              "Result without calculation errors",
              "FR-9",
              "Auto result and mark sheet",
              "UC-05 Generate result",
              "TC-08, TC-09",
              "Coded"
            ],
            [
              "UR-5",
              "Fee receipt immediately",
              "FR-10",
              "Record fee, receipt",
              "UC-06 Collect fee",
              "TC-10",
              "Coded"
            ],
            [
              "UR-6",
              "Students want to see status online",
              "FR-14",
              "Student dashboard",
              "UC-08 View status",
              "TC-11",
              "Planned"
            ],
            [
              "UR-7",
              "System must be secure",
              "NFR-3",
              "Hashed password, HTTPS",
              "All",
              "TC-12",
              "Planned"
            ]
          ]
        }
      ]
    },
    "conclusion": "The RTM shows that each user requirement is traced to a system requirement, use case and test case, ensuring complete coverage and easy impact analysis for changes."
  },
  {
    "number": 30,
    "unitNumber": 2,
    "hours": 2,
    "sessionNumber": 18,
    "sessionNumbers": "18",
    "title": "Entity-Relationship (ER) Diagram",
    "description": "Draw an Entity-Relationship (ER) Diagram for your selected system using a suitable tool.",
    "aim": "To draw an ER diagram for the Student Management System (SMS).",
    "theory": "1. An ER diagram models the data of a system as entities (things), attributes (properties) and relationships (associations) with cardinality.\n2. Notation (Chen): rectangle = entity, ellipse = attribute, diamond = relationship, underlined attribute = primary key, double rectangle = weak entity.\n3. Cardinality types: one-to-one (1:1), one-to-many (1:N), many-to-many (M:N).",
    "instructions": "1. Identify entities from the SRS nouns.\n2. Identify attributes and the primary key of each entity.\n3. Identify relationships and cardinalities.\n4. Draw the diagram in Draw.io and resolve M:N relationships.",
    "toolsUsed": "Draw.io / Lucidchart / MS Visio",
    "toolType": "ER",
    "externalTools": [
      {
        "name": "draw.io (diagrams.net)",
        "url": "https://app.diagrams.net/",
        "purpose": "UML, ER, Flowchart, DFD, Decision Tree & WBS diagrams"
      },
      {
        "name": "Lucidchart",
        "url": "https://www.lucidchart.com/",
        "purpose": "SDLC, process flow & ER diagramming"
      },
      {
        "name": "Microsoft Visio",
        "url": "https://www.microsoft.com/en-us/microsoft-365/visio/flowchart-software",
        "purpose": "Official syllabus UML & architecture tool"
      },
      {
        "name": "Software Engineering Virtual Lab (IIT KGP)",
        "url": "https://se-iitkgp.vlabs.ac.in/",
        "purpose": "Official Virtual Lab experiments across SDLC, UML & testing"
      }
    ],
    "observationTemplate": {
      "notes": [
        "Entities and Attributes",
        "Relationships"
      ],
      "tables": [
        {
          "heading": "Entities and Attributes",
          "rows": [
            [
              "Entity",
              "Attributes (PK underlined as *)"
            ],
            [
              "Student",
              "*student_id, enrollment_no, name, dob, gender, address, phone, email, course_id"
            ],
            [
              "Course",
              "*course_id, course_name, duration, department"
            ],
            [
              "Subject",
              "*subject_id, subject_name, credits, course_id, semester"
            ],
            [
              "Faculty",
              "*faculty_id, name, department, phone, email"
            ],
            [
              "Attendance",
              "*attendance_id, student_id, subject_id, date, status"
            ],
            [
              "Marks",
              "*mark_id, student_id, subject_id, exam_type, internal, external, total"
            ],
            [
              "Fee",
              "*fee_id, student_id, amount, date, mode, receipt_no, balance"
            ],
            [
              "User",
              "*user_id, username, password_hash, role"
            ]
          ]
        },
        {
          "heading": "Relationships",
          "rows": [
            [
              "Relationship",
              "Entities",
              "Cardinality"
            ],
            [
              "enrolled in",
              "Student - Course",
              "N : 1 (many students in one course)"
            ],
            [
              "has",
              "Course - Subject",
              "1 : N"
            ],
            [
              "teaches",
              "Faculty - Subject",
              "M : N (resolved by Teaching table)"
            ],
            [
              "attends",
              "Student - Attendance",
              "1 : N"
            ],
            [
              "for (subject)",
              "Attendance - Subject",
              "N : 1"
            ],
            [
              "scores",
              "Student - Marks",
              "1 : N"
            ],
            [
              "pays",
              "Student - Fee",
              "1 : N"
            ],
            [
              "logs in as",
              "User - Student/Faculty",
              "1 : 1"
            ]
          ]
        }
      ]
    },
    "conclusion": "The ER diagram models the data requirements of the system with entities, attributes and relationships. It will be converted into relational tables during database design."
  },
  {
    "number": 31,
    "unitNumber": 3,
    "hours": 2,
    "sessionNumber": 19,
    "sessionNumbers": "19, 20",
    "title": "Key Design Concepts: Abstraction, Modularity, Cohesion and Coupling",
    "description": "Illustrate key design concepts - abstraction, modularity, cohesion, and coupling - through simple visual examples to demonstrate good software design practices.",
    "aim": "To illustrate abstraction, modularity, cohesion and coupling with simple examples and visuals.",
    "theory": "1. Abstraction hides unnecessary details and shows only the essential features (e.g., a Student class exposes getAttendance() but hides the calculation).\n2. Modularity divides the system into independent modules that can be developed and tested separately.\n3. Cohesion is the degree to which the elements of a module belong together (aim: high cohesion). Coupling is the degree of dependency between modules (aim: low coupling).\n4. Good design = high cohesion + low coupling.",
    "instructions": "1. Take one example for each concept.\n2. Draw a before/after diagram for cohesion and coupling.\n3. Write the short code example and compare bad and good design.",
    "toolsUsed": "Draw.io / PowerPoint, Java",
    "toolType": "FLOWCHART",
    "externalTools": [
      {
        "name": "draw.io (diagrams.net)",
        "url": "https://app.diagrams.net/",
        "purpose": "UML, ER, Flowchart, DFD, Decision Tree & WBS diagrams"
      },
      {
        "name": "Google Slides / MS PowerPoint",
        "url": "https://slides.google.com/",
        "purpose": "Concept maps, WBS hierarchy & visual presentations"
      },
      {
        "name": "JDoodle Java Online IDE",
        "url": "https://www.jdoodle.com/online-java-compiler/",
        "purpose": "Compile & run Java lab programs online"
      },
      {
        "name": "Software Engineering Virtual Lab (IIT KGP)",
        "url": "https://se-iitkgp.vlabs.ac.in/",
        "purpose": "Official Virtual Lab experiments across SDLC, UML & testing"
      }
    ],
    "observationTemplate": {
      "notes": [
        "Examples",
        "Code Illustration of Low Coupling (Java)",
        "// High coupling - ReportService depends on a concrete class",
        "class ReportService {",
        "MySqlDatabase db = new MySqlDatabase();",
        "}",
        "// Low coupling - depends on an interface (abstraction)",
        "interface Database { String read(String q); }",
        "class MySqlDatabase implements Database { public String read(String q) { return \"data\"; } }",
        "class ReportService {",
        "private final Database db;",
        "ReportService(Database db) { this.db = db; }   // can be replaced easily",
        "}"
      ],
      "tables": [
        {
          "heading": "Examples",
          "rows": [
            [
              "Concept",
              "Poor design",
              "Good design"
            ],
            [
              "Abstraction",
              "Caller needs to know how the % is calculated",
              "Caller just calls student.getAttendancePercent()"
            ],
            [
              "Modularity",
              "One big program doing login, attendance, fees",
              "Separate modules: Auth, Attendance, Fees, Reports"
            ],
            [
              "Cohesion",
              "Class \"Utility\" has sendMail(), calcFine() and printReport()",
              "Classes MailService, FineCalculator, ReportPrinter - each has one purpose"
            ],
            [
              "Coupling",
              "Fee module directly changes variables inside Attendance module",
              "Fee module calls Attendance through a defined interface"
            ]
          ]
        }
      ]
    },
    "conclusion": "The examples show that abstraction and modularity make a system understandable and manageable, while high cohesion and low coupling make it easy to modify, test and reuse."
  },
  {
    "number": 32,
    "unitNumber": 3,
    "hours": 2,
    "sessionNumber": 21,
    "sessionNumbers": "21",
    "title": "Diagrams of Software Architectural Styles",
    "description": "Create diagrams of major software architectural styles (Layered, MVC, Client-Server, Microservices) to visually understand system organization and communication flow.",
    "aim": "To draw diagrams of the Layered, MVC, Client-Server and Microservices architectural styles.",
    "theory": "1. Software architecture is the high-level structure of a system: its components and how they communicate.\n2. Layered: components are organised in layers; each layer uses only the layer below. MVC: separates Model (data), View (UI) and Controller (logic).\n3. Client-Server: clients request services from a central server. Microservices: the application is a set of small independent services, each with its own database, communicating via APIs.",
    "instructions": "1. Draw each diagram on a separate page in Draw.io.\n2. Label components and the direction of communication.\n3. Apply the style to the SMS in each diagram.",
    "toolsUsed": "Draw.io / Visio / Canva",
    "toolType": "FLOWCHART",
    "externalTools": [
      {
        "name": "draw.io (diagrams.net)",
        "url": "https://app.diagrams.net/",
        "purpose": "UML, ER, Flowchart, DFD, Decision Tree & WBS diagrams"
      },
      {
        "name": "Canva Whiteboards",
        "url": "https://www.canva.com/whiteboards/",
        "purpose": "Concept maps, paper prototypes & visual flows"
      },
      {
        "name": "Microsoft Visio",
        "url": "https://www.microsoft.com/en-us/microsoft-365/visio/flowchart-software",
        "purpose": "Official syllabus UML & architecture tool"
      },
      {
        "name": "Software Engineering Virtual Lab (IIT KGP)",
        "url": "https://se-iitkgp.vlabs.ac.in/",
        "purpose": "Official Virtual Lab experiments across SDLC, UML & testing"
      }
    ],
    "observationTemplate": {
      "notes": [],
      "tables": [
        {
          "heading": "",
          "rows": [
            [
              "Style",
              "Components in SMS",
              "Communication",
              "Advantage",
              "Limitation"
            ],
            [
              "Layered",
              "Presentation -> Business logic -> Data access -> Database",
              "Top-down calls",
              "Easy to understand and test",
              "Can be slow; changes ripple through layers"
            ],
            [
              "MVC",
              "Model: Student, Marks; View: JSP/HTML pages; Controller: servlets",
              "User -> Controller -> Model -> View",
              "Parallel UI and logic work",
              "More classes for small apps"
            ],
            [
              "Client-Server",
              "Browser (client), Web/App server, DB server",
              "HTTP request-response",
              "Central control, easy data sharing",
              "Server is a single point of failure"
            ],
            [
              "Microservices",
              "Auth, Student, Attendance, Fee, Notification services behind API Gateway",
              "REST APIs / messaging",
              "Independent deployment and scaling",
              "Complex deployment and testing"
            ]
          ]
        }
      ]
    },
    "conclusion": "The four architectural styles were drawn and compared. The Layered/MVC style suits a small SMS, while microservices suit large systems requiring independent scaling."
  },
  {
    "number": 33,
    "unitNumber": 3,
    "hours": 2,
    "sessionNumber": 22,
    "sessionNumbers": "22",
    "title": "Component-Level Block Diagram",
    "description": "Develop a component-level block diagram to visually represent software modules and their input/output interfaces for clear structural design.",
    "aim": "To develop a component-level block diagram of the Student Management System (SMS) showing modules and their interfaces.",
    "theory": "1. Component-level design defines the internal details of each module: its data, operations and interfaces.\n2. A component is a replaceable part of the system that hides its implementation and exposes provided and required interfaces.\n3. In UML a component has a component symbol with lollipop (provided) and socket (required) interfaces.",
    "instructions": "1. List the modules of the SMS.\n2. Write the inputs, outputs and the interface of each.\n3. Draw each as a block and connect the interfaces.",
    "toolsUsed": "Draw.io / Visio",
    "toolType": "FLOWCHART",
    "externalTools": [
      {
        "name": "draw.io (diagrams.net)",
        "url": "https://app.diagrams.net/",
        "purpose": "UML, ER, Flowchart, DFD, Decision Tree & WBS diagrams"
      },
      {
        "name": "Microsoft Visio",
        "url": "https://www.microsoft.com/en-us/microsoft-365/visio/flowchart-software",
        "purpose": "Official syllabus UML & architecture tool"
      },
      {
        "name": "Software Engineering Virtual Lab (IIT KGP)",
        "url": "https://se-iitkgp.vlabs.ac.in/",
        "purpose": "Official Virtual Lab experiments across SDLC, UML & testing"
      }
    ],
    "observationTemplate": {
      "notes": [],
      "tables": [
        {
          "heading": "",
          "rows": [
            [
              "Component",
              "Responsibility",
              "Input",
              "Output",
              "Provided interface",
              "Required interface"
            ],
            [
              "Authentication",
              "Verify user and role",
              "user id, password",
              "session token, role",
              "login(), logout()",
              "UserRepository"
            ],
            [
              "Student Management",
              "Maintain student data",
              "student details",
              "student record",
              "addStudent(), search()",
              "Database"
            ],
            [
              "Attendance",
              "Record and compute attendance",
              "subject, date, status",
              "attendance %",
              "mark(), getPercent()",
              "Student, Database"
            ],
            [
              "Marks & Result",
              "Marks entry and result",
              "marks",
              "mark sheet, grade",
              "enterMarks(), getResult()",
              "Student, Database"
            ],
            [
              "Fee",
              "Fee collection",
              "student id, amount",
              "receipt, dues",
              "pay(), getDues()",
              "Student, Notification"
            ],
            [
              "Notification",
              "Send mail/SMS",
              "message, recipient",
              "delivery status",
              "send()",
              "SMS/E-mail gateway"
            ],
            [
              "Report",
              "Generate reports",
              "filters",
              "PDF/Excel",
              "generate()",
              "All data components"
            ]
          ]
        }
      ]
    },
    "conclusion": "The component diagram shows the modules, their responsibilities and interfaces. Interfaces keep coupling low and allow modules to be modified or replaced independently."
  },
  {
    "number": 34,
    "unitNumber": 3,
    "hours": 2,
    "sessionNumber": 22,
    "sessionNumbers": "22",
    "title": "User Interface Design Applying UI Principles",
    "description": "Design simple user interface screens while applying core UI principles such as consistency, simplicity, visibility, feedback, and error prevention.",
    "aim": "To design simple UI screens for the Student Management System (SMS) applying the principles of consistency, simplicity, visibility, feedback and error prevention.",
    "theory": "1. UI design principles: Consistency (same layout and terms everywhere), Simplicity (minimal, clear), Visibility of system status, Feedback (response to every action), Error prevention and easy recovery.\n2. Golden rules of Shneiderman and heuristics of Nielsen guide the design of usable interfaces.\n3. Wireframes are made first, then refined to high-fidelity screens.",
    "instructions": "1. Design three screens: Login, Dashboard and Mark Attendance.\n2. Use the same colours, fonts and button positions on all screens.\n3. Add messages for success and error.\n4. Annotate the principle applied on each screen.",
    "toolsUsed": "Figma / Canva / Draw.io / Pencil",
    "toolType": "WIREFRAME",
    "externalTools": [
      {
        "name": "draw.io (diagrams.net)",
        "url": "https://app.diagrams.net/",
        "purpose": "UML, ER, Flowchart, DFD, Decision Tree & WBS diagrams"
      },
      {
        "name": "Canva Whiteboards",
        "url": "https://www.canva.com/whiteboards/",
        "purpose": "Concept maps, paper prototypes & visual flows"
      },
      {
        "name": "Figma",
        "url": "https://www.figma.com/",
        "purpose": "UI screens & interactive wireframes"
      },
      {
        "name": "Pencil Project",
        "url": "https://pencil.evolus.vn/",
        "purpose": "Open-source UI mockup & wireframe tool"
      },
      {
        "name": "Software Engineering Virtual Lab (IIT KGP)",
        "url": "https://se-iitkgp.vlabs.ac.in/",
        "purpose": "Official Virtual Lab experiments across SDLC, UML & testing"
      }
    ],
    "observationTemplate": {
      "notes": [],
      "tables": [
        {
          "heading": "",
          "rows": [
            [
              "Screen",
              "Elements",
              "Principle applied"
            ],
            [
              "Login",
              "Logo, user id, password (masked), Login button, \"Forgot password?\"",
              "Simplicity (only needed fields); error prevention (masked password, disabled button until filled); feedback (\"Invalid password\" message)"
            ],
            [
              "Dashboard",
              "Top menu, welcome name, 4 tiles (Attendance, Marks, Fees, Reports), notice panel",
              "Consistency (same menu on all pages); visibility (pending tasks/notice count shown)"
            ],
            [
              "Mark Attendance",
              "Class/subject/date selectors, student list with Present/Absent toggle (default Present), Select All, Submit",
              "Error prevention (confirmation dialog before Submit); feedback (\"Attendance saved for 58 students\")"
            ]
          ]
        }
      ]
    },
    "conclusion": "UI screens were designed with the core usability principles. Consistent layout, clear feedback and error prevention make the system easy to learn and reduce user mistakes."
  },
  {
    "number": 35,
    "unitNumber": 3,
    "hours": 2,
    "sessionNumber": 23,
    "sessionNumbers": "23",
    "title": "Secure Design Principles Checklist",
    "description": "Apply core secure design principles through a structured checklist to ensure safe input handling, restricted access, and secure system behavior.",
    "aim": "To apply secure design principles to the Student Management System (SMS) using a structured checklist.",
    "theory": "1. Secure design principles include least privilege, defence in depth, fail-safe defaults, complete mediation, economy of mechanism, separation of duties and never trusting user input.\n2. Common threats: SQL injection, cross-site scripting (XSS), broken authentication, insecure data storage (OWASP Top 10).\n3. Security must be designed in from the beginning, not added at the end.",
    "instructions": "1. List the principles.\n2. Write how the SMS implements each one.\n3. Mark the status and verify during testing.",
    "toolsUsed": "MS Word / MS Excel",
    "toolType": "MATRIX",
    "externalTools": [
      {
        "name": "Google Sheets / MS Excel",
        "url": "https://sheets.google.com/",
        "purpose": "Classification tables, burndown, RTM, FP/LOC, Risk & Test matrices"
      },
      {
        "name": "Google Docs / MS Word",
        "url": "https://docs.google.com/",
        "purpose": "IEEE SRS, case studies, reports, RMMM & checklists"
      },
      {
        "name": "Software Engineering Virtual Lab (IIT KGP)",
        "url": "https://se-iitkgp.vlabs.ac.in/",
        "purpose": "Official Virtual Lab experiments across SDLC, UML & testing"
      }
    ],
    "observationTemplate": {
      "notes": [],
      "tables": [
        {
          "heading": "",
          "rows": [
            [
              "Sr.",
              "Principle / Area",
              "Check applied to SMS",
              "Status"
            ],
            [
              "1",
              "Input validation",
              "All inputs validated on client and server (type, length, range); whitelist approach",
              "[ ]"
            ],
            [
              "2",
              "SQL injection",
              "Use prepared statements/ORM; no string concatenation in queries",
              "[ ]"
            ],
            [
              "3",
              "XSS",
              "Output encoding of user data; content security policy",
              "[ ]"
            ],
            [
              "4",
              "Authentication",
              "Strong password policy; hashed passwords (bcrypt); account lock after 5 failures",
              "[ ]"
            ],
            [
              "5",
              "Authorization / least privilege",
              "RBAC: students cannot edit marks; faculty only their subjects",
              "[ ]"
            ],
            [
              "6",
              "Session management",
              "Secure random session id; timeout after 15 minutes; logout invalidates session",
              "[ ]"
            ],
            [
              "7",
              "Data protection",
              "HTTPS everywhere; sensitive data encrypted at rest; mask Aadhaar/phone in views",
              "[ ]"
            ],
            [
              "8",
              "Fail-safe defaults",
              "Access denied by default; generic error messages (no stack traces)",
              "[ ]"
            ],
            [
              "9",
              "Auditing",
              "Log marks and fee changes with user, time, old and new value",
              "[ ]"
            ],
            [
              "10",
              "Separation of duties",
              "Person who enters marks cannot approve the result",
              "[ ]"
            ],
            [
              "11",
              "Dependency security",
              "Keep libraries updated; scan for vulnerabilities",
              "[ ]"
            ],
            [
              "12",
              "Backup",
              "Encrypted daily backups with tested restore",
              "[ ]"
            ]
          ]
        }
      ]
    },
    "conclusion": "A secure design checklist covering input handling, access control, session, data protection and auditing was prepared. Applying it reduces the vulnerabilities of the system."
  },
  {
    "number": 36,
    "unitNumber": 3,
    "hours": 2,
    "sessionNumber": 23,
    "sessionNumbers": "23",
    "title": "Scalability and Reliability Plan",
    "description": "Prepare a basic scalability and reliability plan to ensure the software can handle growth and maintain consistent performance and availability.",
    "aim": "To prepare a basic scalability and reliability plan for the Student Management System (SMS).",
    "theory": "1. Scalability is the ability of a system to handle increased load by adding resources (vertical: bigger server; horizontal: more servers).\n2. Reliability is the probability of failure-free operation; availability = uptime / (uptime + downtime).\n3. Techniques: load balancing, caching, database indexing/replication, stateless services, redundancy, backups and monitoring.",
    "instructions": "1. Estimate the present and future load.\n2. Identify bottlenecks.\n3. Select techniques and set targets.\n4. Define monitoring and recovery steps.",
    "toolsUsed": "MS Word / MS Excel",
    "toolType": "MATRIX",
    "externalTools": [
      {
        "name": "Google Sheets / MS Excel",
        "url": "https://sheets.google.com/",
        "purpose": "Classification tables, burndown, RTM, FP/LOC, Risk & Test matrices"
      },
      {
        "name": "Google Docs / MS Word",
        "url": "https://docs.google.com/",
        "purpose": "IEEE SRS, case studies, reports, RMMM & checklists"
      },
      {
        "name": "Software Engineering Virtual Lab (IIT KGP)",
        "url": "https://se-iitkgp.vlabs.ac.in/",
        "purpose": "Official Virtual Lab experiments across SDLC, UML & testing"
      }
    ],
    "observationTemplate": {
      "notes": [
        "Load Estimate",
        "Plan"
      ],
      "tables": [
        {
          "heading": "Load Estimate",
          "rows": [
            [
              "Item",
              "Now",
              "After 3 years"
            ],
            [
              "Students",
              "2,000",
              "10,000"
            ],
            [
              "Peak concurrent users (result day)",
              "300",
              "1,500"
            ],
            [
              "Database size",
              "2 GB",
              "15 GB"
            ]
          ]
        },
        {
          "heading": "Plan",
          "rows": [
            [
              "Area",
              "Technique",
              "Target"
            ],
            [
              "Scalability - application",
              "Stateless application servers behind a load balancer; add servers when CPU > 70%",
              "Handle 1,500 users"
            ],
            [
              "Scalability - database",
              "Indexes on student_id, subject_id, date; read replica for reports",
              "Query < 1 s"
            ],
            [
              "Performance",
              "Cache static pages and master data (Redis); pagination of lists",
              "Page < 2 s"
            ],
            [
              "Reliability - redundancy",
              "Two application servers; database replication with failover",
              "Availability 99.5%"
            ],
            [
              "Reliability - backup",
              "Daily full and hourly incremental backup, stored off-site; quarterly restore test",
              "RPO 1 h, RTO 4 h"
            ],
            [
              "Fault handling",
              "Retry and timeouts for SMS gateway; queue messages if the gateway is down",
              "No message loss"
            ],
            [
              "Monitoring",
              "Health checks, log monitoring, alerts on errors and slow queries",
              "Detect issue < 5 min"
            ]
          ]
        }
      ]
    },
    "conclusion": "The plan identifies the expected growth and describes load balancing, caching, replication and backups to maintain performance and availability as the number of users increases."
  },
  {
    "number": 37,
    "unitNumber": 3,
    "hours": 2,
    "sessionNumber": 25,
    "sessionNumbers": "25",
    "title": "Class Diagram for the Student Management System",
    "description": "Design a Class Diagram for a Student Management System to visually represent the system's classes, attributes, methods, and relationships.",
    "aim": "To design a UML class diagram for the core classes of the Student Management System (SMS).",
    "theory": "1. A class diagram shows the static structure of the system: classes (name, attributes, operations) and relationships.\n2. Visibility: + public, - private, # protected. Relationships: association, aggregation (hollow diamond), composition (filled diamond), generalization/inheritance (hollow triangle) and dependency (dashed arrow).\n3. Multiplicity (1, 0..*, 1..*) shows how many objects take part in a relationship.",
    "instructions": "1. Identify the classes from the nouns of the SRS.\n2. Add attributes and methods with visibility and types.\n3. Add the relationships and multiplicities.\n4. Draw in the tool.",
    "toolsUsed": "Draw.io / MS Visio / Visual Paradigm Online",
    "toolType": "CLASS",
    "externalTools": [
      {
        "name": "draw.io (diagrams.net)",
        "url": "https://app.diagrams.net/",
        "purpose": "UML, ER, Flowchart, DFD, Decision Tree & WBS diagrams"
      },
      {
        "name": "Visual Paradigm Online",
        "url": "https://online.visual-paradigm.com/",
        "purpose": "UML & ER modeling studio"
      },
      {
        "name": "Microsoft Visio",
        "url": "https://www.microsoft.com/en-us/microsoft-365/visio/flowchart-software",
        "purpose": "Official syllabus UML & architecture tool"
      },
      {
        "name": "Software Engineering Virtual Lab (IIT KGP)",
        "url": "https://se-iitkgp.vlabs.ac.in/",
        "purpose": "Official Virtual Lab experiments across SDLC, UML & testing"
      }
    ],
    "observationTemplate": {
      "notes": [
        "Relationships",
        "Student and Faculty inherit from Person (generalization).",
        "Student N --- 1 Course : association \"enrolled in\".",
        "Course 1 <>--- 1..* Subject : composition (a subject cannot exist without its course).",
        "Faculty 1 --- 0..* Subject : association \"teaches\".",
        "Student 1 --- 0..* Attendance, Attendance * --- 1 Subject : associations.",
        "User 1 --- 1 Person : association \"account of\"."
      ],
      "tables": [
        {
          "heading": "",
          "rows": [
            [
              "Class",
              "Attributes",
              "Methods"
            ],
            [
              "Person (abstract)",
              "-id: int, -name: String, -email: String, -phone: String",
              "+getProfile(): String"
            ],
            [
              "Student (extends Person)",
              "-enrollmentNo: String, -dob: Date, -address: String",
              "+enroll(c: Course), +getAttendancePercent(): double, +viewResult()"
            ],
            [
              "Faculty (extends Person)",
              "-department: String, -designation: String",
              "+markAttendance(), +enterMarks()"
            ],
            [
              "Course",
              "-courseId: int, -courseName: String, -duration: int",
              "+addSubject(s: Subject), +getSubjects()"
            ],
            [
              "Subject",
              "-subjectId: int, -name: String, -credits: int",
              "+getFaculty()"
            ],
            [
              "Attendance",
              "-date: Date, -status: boolean",
              "+mark(), +update()"
            ],
            [
              "User",
              "-username: String, -passwordHash: String, -role: String",
              "+login(), +logout(), +changePassword()"
            ]
          ]
        }
      ]
    },
    "conclusion": "The class diagram represents the main classes, their attributes, behaviour and relationships and forms the basis for writing the code of the system."
  },
  {
    "number": 38,
    "unitNumber": 3,
    "hours": 2,
    "sessionNumber": 27,
    "sessionNumbers": "27",
    "title": "Sequence Diagram - Teacher Marks Attendance",
    "description": "Design a Sequence Diagram for a Student Management System to show interactions between objects for a specific use case or scenario.",
    "aim": "To design a UML sequence diagram for the use case \"Faculty marks attendance\" in the Student Management System (SMS).",
    "theory": "1. A sequence diagram shows the time-ordered exchange of messages between actors and objects for one scenario.\n2. Elements: lifelines (vertical dashed lines), activation bars, synchronous messages (solid arrow), return messages (dashed arrow) and fragments (alt, loop, opt).\n3. Time flows from top to bottom.",
    "instructions": "1. Select the scenario and the participants.\n2. Draw the lifelines.\n3. Add the messages in order with return values.\n4. Add an alt fragment for the error case.",
    "toolsUsed": "Draw.io / MS Visio / Visual Paradigm Online",
    "toolType": "SEQUENCE",
    "externalTools": [
      {
        "name": "draw.io (diagrams.net)",
        "url": "https://app.diagrams.net/",
        "purpose": "UML, ER, Flowchart, DFD, Decision Tree & WBS diagrams"
      },
      {
        "name": "Visual Paradigm Online",
        "url": "https://online.visual-paradigm.com/",
        "purpose": "UML & ER modeling studio"
      },
      {
        "name": "Microsoft Visio",
        "url": "https://www.microsoft.com/en-us/microsoft-365/visio/flowchart-software",
        "purpose": "Official syllabus UML & architecture tool"
      },
      {
        "name": "Software Engineering Virtual Lab (IIT KGP)",
        "url": "https://se-iitkgp.vlabs.ac.in/",
        "purpose": "Official Virtual Lab experiments across SDLC, UML & testing"
      }
    ],
    "observationTemplate": {
      "notes": [
        "Participants: Faculty (actor), AttendanceUI, AttendanceController, AttendanceService, Database."
      ],
      "tables": [
        {
          "heading": "",
          "rows": [
            [
              "Step",
              "From",
              "To",
              "Message"
            ],
            [
              "1",
              "Faculty",
              "AttendanceUI",
              "selectClassSubjectDate()"
            ],
            [
              "2",
              "AttendanceUI",
              "AttendanceController",
              "getStudentList(classId)"
            ],
            [
              "3",
              "AttendanceController",
              "AttendanceService",
              "fetchStudents(classId)"
            ],
            [
              "4",
              "AttendanceService",
              "Database",
              "SELECT students"
            ],
            [
              "5",
              "Database",
              "AttendanceService",
              "student list (return)"
            ],
            [
              "6",
              "AttendanceUI",
              "Faculty",
              "display list (return)"
            ],
            [
              "7",
              "Faculty",
              "AttendanceUI",
              "markPresentAbsent(); submit()"
            ],
            [
              "8",
              "AttendanceController",
              "AttendanceService",
              "saveAttendance(list)"
            ],
            [
              "9 (loop)",
              "AttendanceService",
              "Database",
              "INSERT attendance for each student"
            ],
            [
              "10 (alt)",
              "AttendanceService",
              "AttendanceController",
              "[success] \"Saved\" / [failure] error message"
            ],
            [
              "11",
              "AttendanceUI",
              "Faculty",
              "display confirmation"
            ]
          ]
        }
      ]
    },
    "conclusion": "The sequence diagram shows how the objects collaborate over time to mark attendance and helps in defining the methods of each class."
  },
  {
    "number": 39,
    "unitNumber": 3,
    "hours": 2,
    "sessionNumber": 26,
    "sessionNumbers": "26",
    "title": "Activity Diagram - Student Admission Process",
    "description": "Design an Activity Diagram for a Student Management System to model the workflow and sequence of activities for a particular process.",
    "aim": "To design a UML activity diagram for the admission process in the Student Management System (SMS).",
    "theory": "1. An activity diagram models the workflow of a process: actions, decisions, parallel flows and the order of control.\n2. Elements: initial node (filled circle), action (rounded rectangle), decision/merge (diamond), fork/join (thick bar), final node (circle with dot), swim lanes (responsibility).\n3. It is similar to a flowchart but supports concurrency and swim lanes.",
    "instructions": "1. Write the steps of the admission process.\n2. Identify decisions and parallel activities.\n3. Draw with swim lanes: Applicant, Admin Office, Accounts.",
    "toolsUsed": "Draw.io / MS Visio / Visual Paradigm Online",
    "toolType": "ACTIVITY",
    "externalTools": [
      {
        "name": "draw.io (diagrams.net)",
        "url": "https://app.diagrams.net/",
        "purpose": "UML, ER, Flowchart, DFD, Decision Tree & WBS diagrams"
      },
      {
        "name": "Visual Paradigm Online",
        "url": "https://online.visual-paradigm.com/",
        "purpose": "UML & ER modeling studio"
      },
      {
        "name": "Microsoft Visio",
        "url": "https://www.microsoft.com/en-us/microsoft-365/visio/flowchart-software",
        "purpose": "Official syllabus UML & architecture tool"
      },
      {
        "name": "Software Engineering Virtual Lab (IIT KGP)",
        "url": "https://se-iitkgp.vlabs.ac.in/",
        "purpose": "Official Virtual Lab experiments across SDLC, UML & testing"
      }
    ],
    "observationTemplate": {
      "notes": [
        "Start",
        "-> [Applicant] Fill application form",
        "-> [Applicant] Upload documents",
        "-> [Admin] Verify documents",
        "<decision> Documents valid?",
        "No  -> Send correction request -> back to Upload documents",
        "Yes -> [Admin] Check merit / seat availability",
        "<decision> Seat available?",
        "No  -> Add to waiting list -> End",
        "Yes -> FORK",
        "[Admin] Generate enrollment number",
        "[Accounts] Collect admission fee",
        "JOIN",
        "-> [Admin] Issue ID card and confirmation",
        "-> [System] Send e-mail/SMS to student",
        "End"
      ],
      "tables": []
    },
    "conclusion": "The activity diagram models the admission workflow with decisions and parallel activities and clarifies the responsibility of each department."
  },
  {
    "number": 40,
    "unitNumber": 3,
    "hours": 2,
    "sessionNumber": 24,
    "sessionNumbers": "24",
    "title": "Use Case Diagram for the Student Management System",
    "description": "Create a Use Case Diagram for a Student Management System to visually represent the system's functionality and interactions with users.",
    "aim": "To create a UML use case diagram of the Student Management System (SMS).",
    "theory": "1. A use case diagram shows the functions (use cases) of a system and the external actors that use them.\n2. Relationships: association (actor - use case), include (mandatory reuse, dashed arrow <<include>>), extend (optional behaviour, <<extend>>) and generalization.\n3. The system boundary is drawn as a rectangle.",
    "instructions": "1. Identify actors.\n2. Identify the use cases for each actor.\n3. Find include/extend relations.\n4. Draw the diagram with the boundary.",
    "toolsUsed": "Draw.io / MS Visio / Visual Paradigm Online",
    "toolType": "UML",
    "externalTools": [
      {
        "name": "draw.io (diagrams.net)",
        "url": "https://app.diagrams.net/",
        "purpose": "UML, ER, Flowchart, DFD, Decision Tree & WBS diagrams"
      },
      {
        "name": "Visual Paradigm Online",
        "url": "https://online.visual-paradigm.com/",
        "purpose": "UML & ER modeling studio"
      },
      {
        "name": "Microsoft Visio",
        "url": "https://www.microsoft.com/en-us/microsoft-365/visio/flowchart-software",
        "purpose": "Official syllabus UML & architecture tool"
      },
      {
        "name": "Software Engineering Virtual Lab (IIT KGP)",
        "url": "https://se-iitkgp.vlabs.ac.in/",
        "purpose": "Official Virtual Lab experiments across SDLC, UML & testing"
      }
    ],
    "observationTemplate": {
      "notes": [
        "Relationships",
        "All use cases <<include>> UC-01 Login.",
        "UC-04 Enter marks <<include>> Validate marks.",
        "UC-13 Download mark sheet <<extend>> UC-08 View result.",
        "UC-06 Collect fee <<include>> UC-14 Generate receipt; <<extend>> Send reminder."
      ],
      "tables": [
        {
          "heading": "",
          "rows": [
            [
              "Actor",
              "Use cases"
            ],
            [
              "Administrator",
              "UC-02 Manage students; UC-09 Manage courses/subjects; UC-10 Manage users; UC-11 Publish notice; UC-12 Generate reports"
            ],
            [
              "Faculty",
              "UC-03 Mark attendance; UC-04 Enter marks; UC-08 View student details"
            ],
            [
              "Student",
              "UC-08 View attendance/result/fees; UC-13 Download mark sheet"
            ],
            [
              "Accountant",
              "UC-06 Collect fee; UC-14 Generate receipt"
            ],
            [
              "All actors",
              "UC-01 Login (included by every other use case)"
            ],
            [
              "External: SMS/E-mail gateway",
              "UC-15 Send notification (secondary actor)"
            ]
          ]
        }
      ]
    },
    "conclusion": "The use case diagram identifies the actors and the functions of the system and gives a clear picture of the functional scope."
  },
  {
    "number": 41,
    "unitNumber": 3,
    "hours": 2,
    "sessionNumber": 25,
    "sessionNumbers": "25",
    "title": "Class Diagram - Fee and Examination Modules",
    "description": "Create a Class Diagram for a Student Management System to model the system's structure, including classes, attributes, methods, and relationships.",
    "aim": "To create a UML class diagram for the Fee and Examination (result) modules of the Student Management System (SMS), showing inheritance, aggregation and composition.",
    "theory": "1. This diagram extends the core class diagram of Practical 37 with the fee and examination modules.\n2. Inheritance represents \"is-a\"; aggregation \"has-a\" (parts can exist independently); composition \"owns-a\" (parts cannot exist without the whole).\n3. Association classes are used when a relationship has its own attributes.",
    "instructions": "1. Identify the classes of the two modules.\n2. Add attributes/methods.\n3. Show inheritance for Payment types.\n4. Show composition of MarkSheet and its entries.",
    "toolsUsed": "Draw.io / MS Visio / Visual Paradigm Online",
    "toolType": "CLASS",
    "externalTools": [
      {
        "name": "draw.io (diagrams.net)",
        "url": "https://app.diagrams.net/",
        "purpose": "UML, ER, Flowchart, DFD, Decision Tree & WBS diagrams"
      },
      {
        "name": "Visual Paradigm Online",
        "url": "https://online.visual-paradigm.com/",
        "purpose": "UML & ER modeling studio"
      },
      {
        "name": "Microsoft Visio",
        "url": "https://www.microsoft.com/en-us/microsoft-365/visio/flowchart-software",
        "purpose": "Official syllabus UML & architecture tool"
      },
      {
        "name": "Software Engineering Virtual Lab (IIT KGP)",
        "url": "https://se-iitkgp.vlabs.ac.in/",
        "purpose": "Official Virtual Lab experiments across SDLC, UML & testing"
      }
    ],
    "observationTemplate": {
      "notes": [
        "Relationships",
        "Payment is generalised into CashPayment, OnlinePayment and ChequePayment.",
        "Student 1 --- 0..* Payment; Payment * --- 1 FeeStructure.",
        "MarkSheet 1 <#>--- 1..* Marks (composition: marks belong to the mark sheet).",
        "Exam 1 <>--- 0..* Marks (aggregation).",
        "Payment dependency (dashed) on Notification (<<uses>>)."
      ],
      "tables": [
        {
          "heading": "",
          "rows": [
            [
              "Class",
              "Attributes",
              "Methods"
            ],
            [
              "FeeStructure",
              "-structureId, -course, -amount, -dueDate",
              "+calculateLateFee(): double"
            ],
            [
              "Payment (abstract)",
              "-paymentId, -amount, -date, -receiptNo",
              "+process(), +generateReceipt()"
            ],
            [
              "CashPayment / OnlinePayment / ChequePayment",
              "OnlinePayment: -transactionId, -gateway; ChequePayment: -chequeNo, -bank",
              "+process() (overridden)"
            ],
            [
              "Exam",
              "-examId, -type, -date, -maxMarks",
              "+schedule()"
            ],
            [
              "Marks",
              "-internal, -external",
              "+total(): int"
            ],
            [
              "MarkSheet",
              "-semester, -totalMarks, -percentage, -grade",
              "+calculateResult(), +exportPDF()"
            ],
            [
              "Notification",
              "-message, -recipient",
              "+send()"
            ]
          ]
        }
      ]
    },
    "conclusion": "The class diagram models the fee and examination modules with inheritance, aggregation and composition and completes the structural model of the system."
  },
  {
    "number": 42,
    "unitNumber": 3,
    "hours": 2,
    "sessionNumber": 26,
    "sessionNumbers": "26",
    "title": "Activity Diagram - Fee Payment Process",
    "description": "Create an Activity Diagram for a Student Management System to illustrate the workflow and sequence of activities for a specific process.",
    "aim": "To create a UML activity diagram for the fee payment process of the Student Management System (SMS).",
    "theory": "1. The activity diagram of a process helps to find all paths, including error and exception paths.\n2. Guard conditions in square brackets on the flows decide the path at a decision node.\n3. Swim lanes show who performs each activity.",
    "instructions": "1. Write the steps and exceptions.\n2. Mark decisions with guard conditions.\n3. Draw with lanes: Student, System, Payment Gateway, Accountant.",
    "toolsUsed": "Draw.io / MS Visio / Visual Paradigm Online",
    "toolType": "ACTIVITY",
    "externalTools": [
      {
        "name": "draw.io (diagrams.net)",
        "url": "https://app.diagrams.net/",
        "purpose": "UML, ER, Flowchart, DFD, Decision Tree & WBS diagrams"
      },
      {
        "name": "Visual Paradigm Online",
        "url": "https://online.visual-paradigm.com/",
        "purpose": "UML & ER modeling studio"
      },
      {
        "name": "Microsoft Visio",
        "url": "https://www.microsoft.com/en-us/microsoft-365/visio/flowchart-software",
        "purpose": "Official syllabus UML & architecture tool"
      },
      {
        "name": "Software Engineering Virtual Lab (IIT KGP)",
        "url": "https://se-iitkgp.vlabs.ac.in/",
        "purpose": "Official Virtual Lab experiments across SDLC, UML & testing"
      }
    ],
    "observationTemplate": {
      "notes": [
        "Start",
        "-> [Student] Login",
        "-> [Student] Select \"Pay Fee\"",
        "-> [System] Display pending amount",
        "<decision> Pending amount > 0 ?",
        "[No]  -> Show \"No dues\" -> End",
        "[Yes] -> [Student] Choose payment mode",
        "<decision> Mode ?",
        "[Online] -> [Gateway] Process payment",
        "<decision> Payment successful ?",
        "[No]  -> [System] Show failure message -> back to Choose payment mode",
        "[Yes] -> continue",
        "[Cash/Cheque] -> [Accountant] Receive and enter payment",
        "-> [System] Update fee record",
        "-> [System] Generate receipt (PDF)",
        "-> [System] Send e-mail/SMS confirmation",
        "End"
      ],
      "tables": []
    },
    "conclusion": "The activity diagram covers the normal and failure paths of the fee payment process, which helps in coding the process and designing the test cases."
  },
  {
    "number": 43,
    "unitNumber": 3,
    "hours": 2,
    "sessionNumber": 27,
    "sessionNumbers": "27",
    "title": "Sequence Diagram - Student Views Result",
    "description": "Create a Sequence Diagram for a Student Management System to depict interactions between objects for a particular use case or scenario.",
    "aim": "To create a UML sequence diagram for the use case \"Student views result\" in the Student Management System (SMS).",
    "theory": "1. The sequence diagram of a scenario also shows authentication and authorisation checks as separate interactions.\n2. Use \"alt\" fragments for alternative conditions (e.g., result published or not published) and \"opt\" for optional steps.\n3. Messages should use the method names from the class diagram.",
    "instructions": "1. Select the scenario: login then view result.\n2. Draw the lifelines.\n3. Draw the messages in sequence with alt fragments.",
    "toolsUsed": "Draw.io / MS Visio / Visual Paradigm Online",
    "toolType": "SEQUENCE",
    "externalTools": [
      {
        "name": "draw.io (diagrams.net)",
        "url": "https://app.diagrams.net/",
        "purpose": "UML, ER, Flowchart, DFD, Decision Tree & WBS diagrams"
      },
      {
        "name": "Visual Paradigm Online",
        "url": "https://online.visual-paradigm.com/",
        "purpose": "UML & ER modeling studio"
      },
      {
        "name": "Microsoft Visio",
        "url": "https://www.microsoft.com/en-us/microsoft-365/visio/flowchart-software",
        "purpose": "Official syllabus UML & architecture tool"
      },
      {
        "name": "Software Engineering Virtual Lab (IIT KGP)",
        "url": "https://se-iitkgp.vlabs.ac.in/",
        "purpose": "Official Virtual Lab experiments across SDLC, UML & testing"
      }
    ],
    "observationTemplate": {
      "notes": [
        "Participants: Student, LoginPage, AuthController, ResultController, ResultService, Database."
      ],
      "tables": [
        {
          "heading": "",
          "rows": [
            [
              "Step",
              "From -> To",
              "Message"
            ],
            [
              "1",
              "Student -> LoginPage",
              "enterCredentials(id, password)"
            ],
            [
              "2",
              "LoginPage -> AuthController",
              "login(id, password)"
            ],
            [
              "3",
              "AuthController -> Database",
              "verifyUser(id, hash)"
            ],
            [
              "4 (alt)",
              "AuthController -> LoginPage",
              "[valid] session token / [invalid] error \"Invalid credentials\""
            ],
            [
              "5",
              "Student -> ResultController",
              "selectExam(semester)"
            ],
            [
              "6",
              "ResultController -> ResultService",
              "getResult(studentId, semester)"
            ],
            [
              "7",
              "ResultService -> Database",
              "SELECT marks WHERE student, semester"
            ],
            [
              "8",
              "Database -> ResultService",
              "marks (return)"
            ],
            [
              "9 (alt)",
              "ResultService -> ResultController",
              "[published] MarkSheet / [not published] message \"Result not declared\""
            ],
            [
              "10",
              "ResultController -> Student",
              "display result"
            ],
            [
              "11 (opt)",
              "Student -> ResultController",
              "downloadPDF()"
            ]
          ]
        }
      ]
    },
    "conclusion": "The sequence diagram describes the interaction between the student, interface, controllers and database for viewing the result including the alternative flows."
  },
  {
    "number": 44,
    "unitNumber": 4,
    "hours": 2,
    "sessionNumber": 29,
    "sessionNumbers": "29",
    "title": "Applying Coding Standards and Formatting Guidelines",
    "description": "Apply coding standards and formatting guidelines to write clean, readable, and well-structured code in a programming environment.",
    "aim": "To apply coding standards (naming, indentation, comments, constants) and convert a badly written Java program into a clean, readable program.",
    "theory": "1. A coding standard is a set of rules for naming, layout, commenting and structuring code so that all developers write code in the same style.\n2. Common Java conventions: classes in PascalCase, methods and variables in camelCase, constants in UPPER_SNAKE_CASE, 4-space indentation, one statement per line, meaningful names and Javadoc comments.\n3. Benefits: readability, easier maintenance and review, fewer defects.",
    "instructions": "1. Type the poorly written program in the IDE.\n2. Apply the rules: rename identifiers, remove magic numbers, add comments, format code (IDE: Ctrl+Alt+L).\n3. Run both versions and confirm the same output.",
    "toolsUsed": "JDK 17+, IntelliJ IDEA / VS Code / Eclipse",
    "toolType": "CODE",
    "externalTools": [
      {
        "name": "JDoodle Java Online IDE",
        "url": "https://www.jdoodle.com/online-java-compiler/",
        "purpose": "Compile & run Java lab programs online"
      },
      {
        "name": "Software Engineering Virtual Lab (IIT KGP)",
        "url": "https://se-iitkgp.vlabs.ac.in/",
        "purpose": "Official Virtual Lab experiments across SDLC, UML & testing"
      }
    ],
    "observationTemplate": {
      "notes": [
        "Before (violates standards)",
        "public class a{public static void main(String[] x){int a=80,b=70,c=90;int t=a+b+c;double p=t/3;System.out.println(p);}}",
        "Problems",
        "Class and variable names have no meaning (a, b, c, t, p).",
        "No indentation, several statements on one line, no comments.",
        "Magic number 3; integer division t/3 loses decimals.",
        "After (follows standards)",
        "/**",
        "* Calculates the average marks of a student.",
        "*/",
        "public class GradeCalculator {",
        "private static final int SUBJECT_COUNT = 3;",
        "/**",
        "* Returns the average of three subject marks.",
        "*/",
        "public static double calculateAverage(int mathMarks, int scienceMarks, int englishMarks) {",
        "int totalMarks = mathMarks + scienceMarks + englishMarks;",
        "return (double) totalMarks / SUBJECT_COUNT;",
        "}",
        "public static void main(String[] args) {",
        "double averageMarks = calculateAverage(80, 70, 90);",
        "System.out.println(\"Average marks = \" + averageMarks);",
        "}",
        "}",
        "Output",
        "Average marks = 80.0"
      ],
      "tables": []
    },
    "conclusion": "Applying coding standards produced code that is easy to read, understand and maintain without changing the behaviour of the program."
  },
  {
    "number": 45,
    "unitNumber": 4,
    "hours": 2,
    "sessionNumber": 29,
    "sessionNumbers": "29",
    "title": "Code Review of a Given Code Sample",
    "description": "Review a given code sample to identify issues and provide improvement comments, reinforcing best practices in readability and correctness.",
    "aim": "To review a code sample, identify defects and style issues, and write review comments with the corrected code.",
    "theory": "1. A code review is a systematic examination of source code by peers to find defects and improve quality before testing.\n2. Types: informal (over-the-shoulder), walkthrough, pair programming, tool-assisted and formal inspection. Reviews find 60-90% of defects in some studies.\n3. A review checks correctness, readability, standards, error handling, performance and security.",
    "instructions": "1. Read the code sample and the required behaviour (average of an array).\n2. Run it and note the behaviour.\n3. List each issue with line, severity and suggested fix.\n4. Rewrite the corrected code and test again.",
    "toolsUsed": "JDK, IDE",
    "toolType": "CODE",
    "externalTools": [
      {
        "name": "JDoodle Java Online IDE",
        "url": "https://www.jdoodle.com/online-java-compiler/",
        "purpose": "Compile & run Java lab programs online"
      },
      {
        "name": "Software Engineering Virtual Lab (IIT KGP)",
        "url": "https://se-iitkgp.vlabs.ac.in/",
        "purpose": "Official Virtual Lab experiments across SDLC, UML & testing"
      }
    ],
    "observationTemplate": {
      "notes": [
        "Code under review",
        "1  public class Avg {",
        "2      static double f(int[] a) {",
        "3          int s = 0;",
        "4          for (int i = 0; i <= a.length; i++) {",
        "5              s = s + a[i];",
        "6          }",
        "7          return s / a.length;",
        "8      }",
        "9      public static void main(String[] args) {",
        "10         int[] m = {70, 80, 90};",
        "11         System.out.println(f(m));",
        "12     }",
        "13 }",
        "Review Comments",
        "Corrected code",
        "/** Utility to calculate average. */",
        "public class Avg {",
        "/** Returns average of the given marks; 0 if the array is empty. */",
        "static double calculateAverage(int[] marks) {",
        "if (marks.length == 0) {",
        "return 0;",
        "}",
        "int sum = 0;",
        "for (int mark : marks) {",
        "sum += mark;",
        "}",
        "return (double) sum / marks.length;",
        "}",
        "public static void main(String[] args) {",
        "int[] marks = {70, 80, 90};",
        "System.out.println(calculateAverage(marks));",
        "}",
        "}",
        "Output after correction",
        "80.0"
      ],
      "tables": [
        {
          "heading": "Review Comments",
          "rows": [
            [
              "Line",
              "Issue",
              "Severity",
              "Suggested improvement"
            ],
            [
              "4",
              "Loop condition i <= a.length causes ArrayIndexOutOfBoundsException (off-by-one).",
              "Critical",
              "Use i < a.length (or enhanced for loop)."
            ],
            [
              "7",
              "Integer division loses decimal part; empty array gives divide-by-zero.",
              "High",
              "Cast to double and check for empty array."
            ],
            [
              "2-3",
              "Meaningless names f, a, s.",
              "Medium",
              "Rename to calculateAverage, marks, sum."
            ],
            [
              "2",
              "No comment/Javadoc describing purpose and parameters.",
              "Low",
              "Add Javadoc."
            ],
            [
              "10",
              "No test for empty input or negative numbers.",
              "Low",
              "Add test cases."
            ]
          ]
        }
      ]
    },
    "conclusion": "The review found a critical off-by-one error and an integer-division problem. After correcting them and applying naming and documentation standards the program works correctly."
  },
  {
    "number": 46,
    "unitNumber": 4,
    "hours": 2,
    "sessionNumber": 30,
    "sessionNumbers": "30",
    "title": "Preparing Software Documentation",
    "description": "Prepare clear software documentation that explains program purpose, inputs/outputs, logic flow, and execution results.",
    "aim": "To prepare documentation of a Java program (Prime Number Checker) covering purpose, inputs, outputs, logic and results.",
    "theory": "1. Software documentation is the written description of the software: requirements, design, code (internal), user manual and test documents.\n2. Internal documentation consists of comments and Javadoc; external documentation consists of separate manuals.\n3. Good documentation is accurate, up to date, concise and written for its audience.",
    "instructions": "1. Write and run the program.\n2. Prepare the document with the headings below.\n3. Attach the output.",
    "toolsUsed": "MS Word, JDK",
    "toolType": "CODE",
    "externalTools": [
      {
        "name": "Google Docs / MS Word",
        "url": "https://docs.google.com/",
        "purpose": "IEEE SRS, case studies, reports, RMMM & checklists"
      },
      {
        "name": "JDoodle Java Online IDE",
        "url": "https://www.jdoodle.com/online-java-compiler/",
        "purpose": "Compile & run Java lab programs online"
      },
      {
        "name": "Software Engineering Virtual Lab (IIT KGP)",
        "url": "https://se-iitkgp.vlabs.ac.in/",
        "purpose": "Official Virtual Lab experiments across SDLC, UML & testing"
      }
    ],
    "observationTemplate": {
      "notes": [
        "Flow of Logic",
        "START -> read n",
        "if n <= 1  -> print \"not prime\" -> STOP",
        "for i = 2; i*i <= n; i++",
        "if n % i == 0 -> print \"not prime\" -> STOP",
        "print \"prime\" -> STOP",
        "Source code",
        "public class PrimeChecker {",
        "/** Returns true if n is a prime number. */",
        "static boolean isPrime(int n) {",
        "if (n <= 1) return false;",
        "for (int i = 2; i * i <= n; i++) {",
        "if (n % i == 0) return false;",
        "}",
        "return true;",
        "}",
        "public static void main(String[] args) {",
        "int[] tests = {17, 20, 1};",
        "for (int n : tests) {",
        "System.out.println(n + (isPrime(n) ? \" is a prime number\" : \" is not a prime number\"));",
        "}",
        "}",
        "}",
        "Execution result",
        "17 is a prime number",
        "20 is not a prime number",
        "1 is not a prime number"
      ],
      "tables": [
        {
          "heading": "",
          "rows": [
            [
              "Heading",
              "Description"
            ],
            [
              "Program name",
              "PrimeChecker"
            ],
            [
              "Purpose",
              "To check whether a given integer is a prime number."
            ],
            [
              "Author / Date",
              "Student name / __-__-____"
            ],
            [
              "Input",
              "An integer n (the program tests values 17, 20 and 1)."
            ],
            [
              "Output",
              "A message stating whether n is prime or not prime."
            ],
            [
              "Logic",
              "Numbers <= 1 are not prime. For i from 2 while i*i <= n, if n % i == 0 then n is not prime. Otherwise n is prime. Checking only up to square root of n reduces the time to O(sqrt n)."
            ],
            [
              "Assumptions",
              "Input is a 32-bit integer."
            ],
            [
              "Limitations",
              "Does not read input from the keyboard; no big integer support."
            ]
          ]
        }
      ]
    },
    "conclusion": "The documentation explains the purpose, input, output, logic and results of the program so that another person can understand, use and maintain it."
  },
  {
    "number": 47,
    "unitNumber": 4,
    "hours": 2,
    "sessionNumber": 31,
    "sessionNumbers": "31",
    "title": "Designing Test Cases and Test Suite",
    "description": "Design structured test cases and organize them into a test suite to systematically validate program functionality and expected behavior.",
    "aim": "To design test cases for a Login function and organise them into a test suite.",
    "theory": "1. A test case is a set of inputs, preconditions, steps and expected results used to verify one feature. A test suite is a collection of test cases grouped for a purpose (e.g., smoke, regression).\n2. A good test case has an ID, description, input data, expected result, actual result and status.\n3. Test design techniques: equivalence partitioning, boundary value analysis, error guessing.",
    "instructions": "1. Specify the function: login(userId, password) - valid user \"admin\" / \"Admin@123\"; password length 8-16.\n2. Write test cases for valid, invalid and boundary inputs.\n3. Group them in suites (Functional, Security, Boundary).\n4. Execute and record the result.",
    "toolsUsed": "MS Excel / JUnit 5",
    "toolType": "TESTCASE",
    "externalTools": [
      {
        "name": "Google Sheets / MS Excel",
        "url": "https://sheets.google.com/",
        "purpose": "Classification tables, burndown, RTM, FP/LOC, Risk & Test matrices"
      },
      {
        "name": "JDoodle Java + JUnit Online",
        "url": "https://www.jdoodle.com/online-java-compiler/",
        "purpose": "Run Java programs & unit tests online"
      },
      {
        "name": "Software Engineering Virtual Lab (IIT KGP)",
        "url": "https://se-iitkgp.vlabs.ac.in/",
        "purpose": "Official Virtual Lab experiments across SDLC, UML & testing"
      }
    ],
    "observationTemplate": {
      "notes": [
        "Test Suite Organisation",
        "JUnit 5 skeleton",
        "import org.junit.jupiter.api.Test;",
        "import static org.junit.jupiter.api.Assertions.*;",
        "class LoginTest {",
        "@Test void validLogin()      { assertTrue(Auth.login(\"admin\", \"Admin@123\")); }",
        "@Test void wrongPassword()   { assertFalse(Auth.login(\"admin\", \"wrong123\")); }",
        "@Test void emptyUserId()     { assertFalse(Auth.login(\"\", \"Admin@123\")); }",
        "}"
      ],
      "tables": [
        {
          "heading": "",
          "rows": [
            [
              "TC ID",
              "Description",
              "Input",
              "Expected result",
              "Actual",
              "Status"
            ],
            [
              "TC-01",
              "Valid user id and password",
              "admin / Admin@123",
              "Login successful",
              "Login successful",
              "Pass"
            ],
            [
              "TC-02",
              "Valid id, wrong password",
              "admin / wrong123",
              "Error: invalid credentials",
              "Error shown",
              "Pass"
            ],
            [
              "TC-03",
              "Wrong id, valid password",
              "abc / Admin@123",
              "Error: invalid credentials",
              "Error shown",
              "Pass"
            ],
            [
              "TC-04",
              "Empty user id",
              "\"\" / Admin@123",
              "Error: user id required",
              "Error shown",
              "Pass"
            ],
            [
              "TC-05",
              "Empty password",
              "admin / \"\"",
              "Error: password required",
              "Error shown",
              "Pass"
            ],
            [
              "TC-06",
              "Password shorter than minimum (7 chars)",
              "admin / Adm@123",
              "Error: password length",
              "Error shown",
              "Pass"
            ],
            [
              "TC-07",
              "SQL injection attempt",
              "' OR '1'='1 / x",
              "Login rejected",
              "Rejected",
              "Pass"
            ],
            [
              "TC-08",
              "Account locked after 5 wrong attempts",
              "5 wrong attempts",
              "Account locked 15 min",
              "Not locked",
              "Fail"
            ]
          ]
        },
        {
          "heading": "Test Suite Organisation",
          "rows": [
            [
              "Suite",
              "Test cases",
              "Purpose"
            ],
            [
              "Smoke suite",
              "TC-01",
              "Quick check that login works"
            ],
            [
              "Functional suite",
              "TC-01 to TC-06",
              "Valid/invalid input"
            ],
            [
              "Security suite",
              "TC-07, TC-08",
              "Attack and lock-out handling"
            ],
            [
              "Regression suite",
              "TC-01 to TC-08",
              "Run after every change"
            ]
          ]
        }
      ]
    },
    "conclusion": "Test cases were designed and organised into suites. Executing them found one defect (TC-08 account lock), which shows the value of systematic test design."
  },
  {
    "number": 48,
    "unitNumber": 4,
    "hours": 2,
    "sessionNumber": 34,
    "sessionNumbers": "34",
    "title": "Automated Web Testing with Selenium IDE",
    "description": "Use Selenium IDE to record, replay, and validate automated user interactions on a live web application.",
    "aim": "To record, replay and validate a login test on a live web application using Selenium IDE.",
    "theory": "1. Selenium IDE is a record-and-playback tool (browser extension) for automating web application tests without programming.\n2. Each recorded step is a command with a target (locator: id, css, xpath) and a value. Assertions verify the expected result.\n3. Tests can be grouped into a test suite, replayed at different speeds and exported to code (Java, Python, etc.).",
    "instructions": "1. Install Selenium IDE from the Chrome Web Store / Firefox Add-ons.\n2. Open the IDE, choose \"Record a new test in a new project\", enter the base URL https://the-internet.herokuapp.com and name the test \"LoginTest\".\n3. In the opened window go to /login, type username and password, and click Login.\n4. Stop recording and add an assertion for the success message (right-click on message > Selenium IDE > Assert text).\n5. Replay the test and check the log. Record a second test with a wrong password.",
    "toolsUsed": "Selenium IDE (Chrome/Firefox extension); practice site https://the-internet.herokuapp.com/login",
    "toolType": "TESTCASE",
    "externalTools": [
      {
        "name": "Selenium IDE",
        "url": "https://www.selenium.dev/selenium-ide/",
        "purpose": "Record, replay & validate automated web UI tests"
      },
      {
        "name": "Software Engineering Virtual Lab (IIT KGP)",
        "url": "https://se-iitkgp.vlabs.ac.in/",
        "purpose": "Official Virtual Lab experiments across SDLC, UML & testing"
      }
    ],
    "observationTemplate": {
      "notes": [
        "Recorded commands (valid login)",
        "Test Result"
      ],
      "tables": [
        {
          "heading": "Recorded commands (valid login)",
          "rows": [
            [
              "Command",
              "Target",
              "Value"
            ],
            [
              "open",
              "/login",
              ""
            ],
            [
              "type",
              "id=username",
              "tomsmith"
            ],
            [
              "type",
              "id=password",
              "SuperSecretPassword!"
            ],
            [
              "click",
              "css=button[type=submit]",
              ""
            ],
            [
              "assert text",
              "id=flash",
              "*You logged into a secure area!*"
            ],
            [
              "click",
              "css=a.button",
              "(Logout)"
            ],
            [
              "close",
              "",
              ""
            ]
          ]
        },
        {
          "heading": "Test Result",
          "rows": [
            [
              "Test",
              "Input",
              "Expected result",
              "Actual result",
              "Status"
            ],
            [
              "LoginTest_Valid",
              "tomsmith / SuperSecretPassword!",
              "Message \"You logged into a secure area!\"",
              "As expected",
              "Pass"
            ],
            [
              "LoginTest_InvalidPassword",
              "tomsmith / wrong",
              "Message \"Your password is invalid!\"",
              "As expected",
              "Pass"
            ],
            [
              "LoginTest_InvalidUser",
              "abc / wrong",
              "Message \"Your username is invalid!\"",
              "As expected",
              "Pass"
            ]
          ]
        }
      ]
    },
    "conclusion": "A login test was recorded, replayed and validated using Selenium IDE. Record-and-playback reduces the effort of repeating regression tests on web applications."
  },
  {
    "number": 49,
    "unitNumber": 4,
    "hours": 2,
    "sessionNumber": 32,
    "sessionNumbers": "32",
    "title": "Unit Testing - Total Bill with Tax and Discount",
    "description": "Perform unit testing on a function that calculates the total bill amount including tax and discount.",
    "aim": "To perform unit testing (JUnit 5) on a function that calculates the total bill amount after applying discount and tax.",
    "theory": "1. Unit testing tests the smallest part of a program (a method/class) in isolation, usually by the developer using a framework such as JUnit.\n2. A unit test has arrange (set data), act (call method) and assert (compare expected and actual) parts.\n3. Rule used: discount is applied on the amount first, then tax is calculated on the discounted amount. Total = (amount - discount) x (1 + tax/100).",
    "instructions": "1. Create the class Bill with method calculateTotal.\n2. Create the JUnit test class with a test method for every case.\n3. Run the tests and note the result.",
    "toolsUsed": "JDK 17+, JUnit 5, IDE",
    "toolType": "TESTCASE",
    "externalTools": [
      {
        "name": "JDoodle Java + JUnit Online",
        "url": "https://www.jdoodle.com/online-java-compiler/",
        "purpose": "Run Java programs & unit tests online"
      },
      {
        "name": "JDoodle Java Online IDE",
        "url": "https://www.jdoodle.com/online-java-compiler/",
        "purpose": "Compile & run Java lab programs online"
      },
      {
        "name": "Software Engineering Virtual Lab (IIT KGP)",
        "url": "https://se-iitkgp.vlabs.ac.in/",
        "purpose": "Official Virtual Lab experiments across SDLC, UML & testing"
      }
    ],
    "observationTemplate": {
      "notes": [
        "Function under test",
        "public class Bill {",
        "public static double calculateTotal(double amount, double taxPercent, double discountPercent) {",
        "if (amount < 0 || taxPercent < 0 || discountPercent < 0 || discountPercent > 100) {",
        "throw new IllegalArgumentException(\"Invalid input\");",
        "}",
        "double discounted = amount - (amount * discountPercent / 100);",
        "return discounted + (discounted * taxPercent / 100);",
        "}",
        "}",
        "JUnit test class",
        "import org.junit.jupiter.api.Test;",
        "import static org.junit.jupiter.api.Assertions.*;",
        "class BillTest {",
        "@Test void taxAndDiscount() { assertEquals(1062.00, Bill.calculateTotal(1000, 18, 10), 0.001); }",
        "@Test void anotherValue()   { assertEquals(420.00, Bill.calculateTotal(500, 5, 20), 0.001); }",
        "@Test void noTaxNoDiscount(){ assertEquals(1000.00, Bill.calculateTotal(1000, 0, 0), 0.001); }",
        "@Test void fullDiscount()   { assertEquals(0.00, Bill.calculateTotal(1000, 18, 100), 0.001); }",
        "@Test void zeroAmount()     { assertEquals(0.00, Bill.calculateTotal(0, 18, 10), 0.001); }",
        "@Test void negativeAmount() { assertThrows(IllegalArgumentException.class, () -> Bill.calculateTotal(-100, 18, 10)); }",
        "@Test void discountOver100(){ assertThrows(IllegalArgumentException.class, () -> Bill.calculateTotal(1000, 18, 110)); }",
        "}",
        "Test cases and results",
        "Check of case 1: 1000 - 10% = 900; 900 + 18% of 900 = 900 + 162 = 1062."
      ],
      "tables": [
        {
          "heading": "Test cases and results",
          "rows": [
            [
              "TC",
              "Amount",
              "Tax %",
              "Discount %",
              "Expected",
              "Actual",
              "Status"
            ],
            [
              "1",
              "1000",
              "18",
              "10",
              "1062.00",
              "1062.00",
              "Pass"
            ],
            [
              "2",
              "500",
              "5",
              "20",
              "420.00",
              "420.00",
              "Pass"
            ],
            [
              "3",
              "1000",
              "0",
              "0",
              "1000.00",
              "1000.00",
              "Pass"
            ],
            [
              "4",
              "1000",
              "18",
              "100",
              "0.00",
              "0.00",
              "Pass"
            ],
            [
              "5",
              "0",
              "18",
              "10",
              "0.00",
              "0.00",
              "Pass"
            ],
            [
              "6",
              "-100",
              "18",
              "10",
              "IllegalArgumentException",
              "Exception",
              "Pass"
            ],
            [
              "7",
              "1000",
              "18",
              "110",
              "IllegalArgumentException",
              "Exception",
              "Pass"
            ]
          ]
        }
      ]
    },
    "conclusion": "The function was verified with normal, boundary and invalid inputs using JUnit. All 7 unit tests passed, giving confidence in the calculation logic."
  },
  {
    "number": 50,
    "unitNumber": 4,
    "hours": 2,
    "sessionNumber": 31,
    "sessionNumbers": "31",
    "title": "Black-Box Testing: Equivalence Partitioning for Age Validation",
    "description": "Design test cases for black-box testing using Equivalence Partitioning for a User Age Validation field.",
    "aim": "To design test cases using Equivalence Partitioning (EP) for an Age input field that accepts ages from 18 to 60.",
    "theory": "1. Black-box testing tests the functionality without knowing the internal code, using only the specification.\n2. Equivalence Partitioning divides the input domain into classes (partitions) in which all values are expected to behave the same; one value from each class is tested.\n3. Partitions are valid and invalid; Boundary Value Analysis then adds the edge values.",
    "instructions": "1. Specification: Age must be a whole number between 18 and 60 inclusive.\n2. Identify valid and invalid partitions.\n3. Select one representative value per partition.\n4. Execute and record the result.",
    "toolsUsed": "MS Word / MS Excel",
    "toolType": "TESTCASE",
    "externalTools": [
      {
        "name": "Google Sheets / MS Excel",
        "url": "https://sheets.google.com/",
        "purpose": "Classification tables, burndown, RTM, FP/LOC, Risk & Test matrices"
      },
      {
        "name": "Google Docs / MS Word",
        "url": "https://docs.google.com/",
        "purpose": "IEEE SRS, case studies, reports, RMMM & checklists"
      },
      {
        "name": "Software Engineering Virtual Lab (IIT KGP)",
        "url": "https://se-iitkgp.vlabs.ac.in/",
        "purpose": "Official Virtual Lab experiments across SDLC, UML & testing"
      }
    ],
    "observationTemplate": {
      "notes": [
        "Equivalence Classes",
        "Test Cases",
        "Boundary values (extra)",
        "17 (invalid), 18 (valid), 19 (valid), 59 (valid), 60 (valid), 61 (invalid)."
      ],
      "tables": [
        {
          "heading": "Equivalence Classes",
          "rows": [
            [
              "Class",
              "Type",
              "Range / Description"
            ],
            [
              "EC1",
              "Valid",
              "18 <= age <= 60"
            ],
            [
              "EC2",
              "Invalid",
              "age < 18"
            ],
            [
              "EC3",
              "Invalid",
              "age > 60"
            ],
            [
              "EC4",
              "Invalid",
              "Negative number"
            ],
            [
              "EC5",
              "Invalid",
              "Non-numeric (letters/special characters)"
            ],
            [
              "EC6",
              "Invalid",
              "Empty field"
            ],
            [
              "EC7",
              "Invalid",
              "Decimal number"
            ]
          ]
        },
        {
          "heading": "Test Cases",
          "rows": [
            [
              "TC",
              "Class",
              "Input",
              "Expected result"
            ],
            [
              "1",
              "EC1",
              "35",
              "Accepted"
            ],
            [
              "2",
              "EC2",
              "10",
              "Error: age must be at least 18"
            ],
            [
              "3",
              "EC3",
              "75",
              "Error: age must not exceed 60"
            ],
            [
              "4",
              "EC4",
              "-5",
              "Error: invalid age"
            ],
            [
              "5",
              "EC5",
              "abc",
              "Error: enter numbers only"
            ],
            [
              "6",
              "EC6",
              "(blank)",
              "Error: age is required"
            ],
            [
              "7",
              "EC7",
              "25.5",
              "Error: enter whole number"
            ]
          ]
        }
      ]
    },
    "conclusion": "Equivalence partitioning reduced the infinite set of possible ages to seven representative test cases that give good coverage with a small number of tests."
  },
  {
    "number": 51,
    "unitNumber": 4,
    "hours": 2,
    "sessionNumber": 34,
    "sessionNumbers": "34",
    "title": "Mobile Responsiveness Testing Using an Online Emulator",
    "description": "Simulate mobile testing using an online emulator to evaluate responsiveness, layout, and usability of a website on various mobile devices.",
    "aim": "To test the responsiveness, layout and usability of a website on different mobile devices using an emulator.",
    "theory": "1. Mobile testing checks that a web/mobile application works on different screen sizes, operating systems, browsers and network conditions.\n2. Emulators/simulators imitate devices in software; real devices give the most accurate results but cost more.\n3. Checks: layout, text readability, touch target size, orientation change, loading speed, navigation and form usability.",
    "instructions": "1. Open the website to be tested (your college site or mini-project).\n2. Press F12 then Ctrl+Shift+M to open the device toolbar.\n3. Select each device from the list; test portrait and landscape.\n4. Throttle the network to \"Fast 4G\"/\"Slow 4G\" to check load time.\n5. Record observations and take screenshots.",
    "toolsUsed": "Chrome DevTools Device Toolbar (Ctrl+Shift+M); optional BrowserStack / LambdaTest / Responsively App",
    "toolType": "TESTCASE",
    "externalTools": [
      {
        "name": "BrowserStack Responsive Checker",
        "url": "https://www.browserstack.com/responsive",
        "purpose": "Mobile viewport & responsive layout emulation"
      },
      {
        "name": "Software Engineering Virtual Lab (IIT KGP)",
        "url": "https://se-iitkgp.vlabs.ac.in/",
        "purpose": "Official Virtual Lab experiments across SDLC, UML & testing"
      }
    ],
    "observationTemplate": {
      "notes": [
        "Note: the observations above are sample entries - write your own after testing the actual website.",
        "Issues found",
        "Footer buttons smaller than recommended 44x44 px touch size.",
        "Table does not scroll horizontally on tablet landscape."
      ],
      "tables": [
        {
          "heading": "",
          "rows": [
            [
              "Device (emulated)",
              "Screen (px)",
              "Layout",
              "Text readable",
              "Touch targets",
              "Orientation",
              "Result"
            ],
            [
              "iPhone SE",
              "375 x 667",
              "Menu collapses to hamburger",
              "Yes",
              "OK",
              "OK",
              "Pass"
            ],
            [
              "Samsung Galaxy S8+",
              "360 x 740",
              "OK",
              "Yes",
              "OK",
              "OK",
              "Pass"
            ],
            [
              "Pixel 7",
              "412 x 915",
              "OK",
              "Yes",
              "Small buttons in footer",
              "OK",
              "Minor issue"
            ],
            [
              "iPad Mini",
              "768 x 1024",
              "Two-column layout",
              "Yes",
              "OK",
              "Table overflows in landscape",
              "Fail"
            ]
          ]
        }
      ]
    },
    "conclusion": "The website was tested on several emulated devices. Layout and usability problems were found and listed, showing that responsive testing is necessary before release."
  },
  {
    "number": 52,
    "unitNumber": 4,
    "hours": 2,
    "sessionNumber": 32,
    "sessionNumbers": "32",
    "title": "White-Box Testing: Statement Coverage (Even/Odd Program)",
    "description": "Perform statement coverage testing using white-box testing for a program that checks whether a number is even or odd.",
    "aim": "To perform statement coverage testing of a program that checks whether a number is even or odd.",
    "theory": "1. White-box (structural) testing uses the internal structure of the code to design tests.\n2. Statement coverage = (number of statements executed by the tests / total number of statements) x 100%. 100% means every statement is executed at least once.\n3. Other criteria are branch (decision) coverage, condition coverage and path coverage.",
    "instructions": "1. Number the statements of the program.\n2. Run test 1 and mark the executed statements.\n3. Add tests until all statements are executed.\n4. Compute the coverage.",
    "toolsUsed": "MS Word / MS Excel",
    "toolType": "TESTCASE",
    "externalTools": [
      {
        "name": "Google Sheets / MS Excel",
        "url": "https://sheets.google.com/",
        "purpose": "Classification tables, burndown, RTM, FP/LOC, Risk & Test matrices"
      },
      {
        "name": "Google Docs / MS Word",
        "url": "https://docs.google.com/",
        "purpose": "IEEE SRS, case studies, reports, RMMM & checklists"
      },
      {
        "name": "Software Engineering Virtual Lab (IIT KGP)",
        "url": "https://se-iitkgp.vlabs.ac.in/",
        "purpose": "Official Virtual Lab experiments across SDLC, UML & testing"
      }
    ],
    "observationTemplate": {
      "notes": [
        "Program with statement numbers",
        "S1  int n = readNumber();",
        "S2  if (n % 2 == 0)",
        "S3      print(n + \" is Even\");",
        "else",
        "S4      print(n + \" is Odd\");",
        "Java implementation",
        "public class EvenOdd {",
        "public static String check(int n) {",
        "if (n % 2 == 0) {",
        "return n + \" is Even\";",
        "} else {",
        "return n + \" is Odd\";",
        "}",
        "}",
        "public static void main(String[] args) {",
        "System.out.println(check(4));",
        "System.out.println(check(7));",
        "}",
        "}",
        "Coverage Analysis (4 executable statements S1-S4)",
        "Output",
        "4 is Even",
        "7 is Odd"
      ],
      "tables": [
        {
          "heading": "Coverage Analysis (4 executable statements S1-S4)",
          "rows": [
            [
              "Test",
              "Input n",
              "Statements executed",
              "Expected output",
              "Coverage"
            ],
            [
              "T1",
              "4",
              "S1, S2, S3",
              "4 is Even",
              "3/4 = 75%"
            ],
            [
              "T2",
              "7",
              "S1, S2, S4",
              "7 is Odd",
              "3/4 = 75%"
            ],
            [
              "T1 + T2",
              "4 and 7",
              "S1, S2, S3, S4",
              "Both messages",
              "4/4 = 100%"
            ]
          ]
        }
      ]
    },
    "conclusion": "Two test cases (one even and one odd number) are required and sufficient to achieve 100% statement coverage of the program."
  },
  {
    "number": 53,
    "unitNumber": 4,
    "hours": 2,
    "sessionNumber": 33,
    "sessionNumbers": "33",
    "title": "Integration Testing of Login and Dashboard Modules",
    "description": "Perform Integration Testing on Login and Dashboard modules.",
    "aim": "To perform integration testing of the Login and Dashboard modules of a web application.",
    "theory": "1. Integration testing checks the interfaces and the data flow between modules after unit testing.\n2. Approaches: Big-bang, top-down (uses stubs), bottom-up (uses drivers) and sandwich.\n3. Here the Login module passes the authenticated user and role to the Dashboard module.",
    "instructions": "1. Confirm that both modules have passed unit testing.\n2. Identify the interface: Login returns user id, name, role and session token to Dashboard.\n3. Design integration test cases.\n4. Execute and record results.",
    "toolsUsed": "MS Word / MS Excel",
    "toolType": "TESTCASE",
    "externalTools": [
      {
        "name": "Google Sheets / MS Excel",
        "url": "https://sheets.google.com/",
        "purpose": "Classification tables, burndown, RTM, FP/LOC, Risk & Test matrices"
      },
      {
        "name": "Google Docs / MS Word",
        "url": "https://docs.google.com/",
        "purpose": "IEEE SRS, case studies, reports, RMMM & checklists"
      },
      {
        "name": "Software Engineering Virtual Lab (IIT KGP)",
        "url": "https://se-iitkgp.vlabs.ac.in/",
        "purpose": "Official Virtual Lab experiments across SDLC, UML & testing"
      }
    ],
    "observationTemplate": {
      "notes": [
        "Defect found",
        "IT-04: The dashboard URL could be opened without authentication. Fix: add a session check filter before loading any dashboard page. Re-test passed."
      ],
      "tables": [
        {
          "heading": "",
          "rows": [
            [
              "TC",
              "Scenario",
              "Input / Steps",
              "Expected result",
              "Actual",
              "Status"
            ],
            [
              "IT-01",
              "Valid login opens dashboard",
              "Login as faculty with valid credentials",
              "Dashboard opens with \"Welcome <name>\"",
              "As expected",
              "Pass"
            ],
            [
              "IT-02",
              "Role-based menu",
              "Login as student",
              "Only student menu (Attendance, Result, Fees) shown",
              "As expected",
              "Pass"
            ],
            [
              "IT-03",
              "Invalid login",
              "Wrong password",
              "Stays on login page with error; dashboard not accessible",
              "As expected",
              "Pass"
            ],
            [
              "IT-04",
              "Direct URL access",
              "Open /dashboard without login",
              "Redirect to login page",
              "Dashboard shown",
              "Fail"
            ],
            [
              "IT-05",
              "Session data transfer",
              "Login and check user name and role on dashboard",
              "Same name and role as in login",
              "As expected",
              "Pass"
            ],
            [
              "IT-06",
              "Logout",
              "Click Logout from dashboard; press Back button",
              "Session ended; login page",
              "As expected",
              "Pass"
            ],
            [
              "IT-07",
              "Session timeout",
              "Stay idle 15 minutes then click a link",
              "Redirect to login",
              "As expected",
              "Pass"
            ]
          ]
        }
      ]
    },
    "conclusion": "Integration testing of Login and Dashboard found an authorisation defect that was not visible in unit testing. After the fix the modules work together correctly."
  },
  {
    "number": 54,
    "unitNumber": 4,
    "hours": 2,
    "sessionNumber": 33,
    "sessionNumbers": "33",
    "title": "System Testing of an Online Railway Reservation System",
    "description": "Perform System Testing for an Online Railway Reservation System.",
    "aim": "To perform system testing of an Online Railway Reservation System against its functional and non-functional requirements.",
    "theory": "1. System testing tests the complete integrated system as a whole against the specified requirements in an environment similar to production.\n2. It includes functional testing, performance, security, usability, compatibility and recovery testing.\n3. It is a black-box activity normally performed by an independent test team.",
    "instructions": "1. Study the requirements of the reservation system.\n2. Prepare end-to-end scenarios.\n3. Execute the scenarios and record actual results.\n4. Report defects.",
    "toolsUsed": "MS Word / MS Excel",
    "toolType": "TESTCASE",
    "externalTools": [
      {
        "name": "Google Sheets / MS Excel",
        "url": "https://sheets.google.com/",
        "purpose": "Classification tables, burndown, RTM, FP/LOC, Risk & Test matrices"
      },
      {
        "name": "Google Docs / MS Word",
        "url": "https://docs.google.com/",
        "purpose": "IEEE SRS, case studies, reports, RMMM & checklists"
      },
      {
        "name": "Software Engineering Virtual Lab (IIT KGP)",
        "url": "https://se-iitkgp.vlabs.ac.in/",
        "purpose": "Official Virtual Lab experiments across SDLC, UML & testing"
      }
    ],
    "observationTemplate": {
      "notes": [
        "Functional scenarios",
        "Non-functional scenarios"
      ],
      "tables": [
        {
          "heading": "Functional scenarios",
          "rows": [
            [
              "TC",
              "Scenario",
              "Test steps",
              "Expected result"
            ],
            [
              "ST-01",
              "Register and login",
              "Register new user, verify OTP, login",
              "Account created; login successful"
            ],
            [
              "ST-02",
              "Search trains",
              "From: Ahmedabad, To: Mumbai, date: valid future date",
              "List of trains with class and fare"
            ],
            [
              "ST-03",
              "Check seat availability",
              "Select train and class",
              "Seats / waiting list shown correctly"
            ],
            [
              "ST-04",
              "Book ticket",
              "Enter passenger details; select payment",
              "PNR generated; ticket e-mailed"
            ],
            [
              "ST-05",
              "Payment failure",
              "Cancel payment at gateway",
              "Booking not confirmed; seats released"
            ],
            [
              "ST-06",
              "Cancel ticket",
              "Open booking > Cancel",
              "Cancellation confirmed; refund as per rules"
            ],
            [
              "ST-07",
              "Invalid input",
              "Same From and To station",
              "Error message"
            ],
            [
              "ST-08",
              "Past date booking",
              "Select yesterday as date",
              "Not allowed"
            ],
            [
              "ST-09",
              "Booking limit",
              "Book more than 6 passengers",
              "Error: maximum 6 passengers"
            ]
          ]
        },
        {
          "heading": "Non-functional scenarios",
          "rows": [
            [
              "Type",
              "Scenario",
              "Expected result"
            ],
            [
              "Performance",
              "1000 users search at the same time",
              "Response time < 3 s"
            ],
            [
              "Security",
              "Access another user's ticket by changing the URL id",
              "Access denied"
            ],
            [
              "Compatibility",
              "Run on Chrome, Edge, Firefox, Android browser",
              "Works the same"
            ],
            [
              "Usability",
              "New user books a ticket without help",
              "Done within 5 minutes"
            ],
            [
              "Recovery",
              "Restart server during payment",
              "No duplicate booking; transaction state recovered"
            ]
          ]
        }
      ]
    },
    "conclusion": "System testing validated the end-to-end behaviour and the quality attributes of the reservation system and gave the test team a complete view of the system before acceptance testing."
  },
  {
    "number": 55,
    "unitNumber": 4,
    "hours": 2,
    "sessionNumber": 35,
    "sessionNumbers": "35",
    "title": "Record and Playback of a Login Script Using WinRunner",
    "description": "Record and playback a test script using WinRunner for a Login Page.",
    "aim": "To record and play back a test script for a Login window using WinRunner.",
    "theory": "1. WinRunner is a functional GUI test automation tool (Mercury Interactive, later HP) for Windows applications. It has been discontinued; its successor is HP UFT (QuickTest Professional).\n2. Recording modes: Context Sensitive (records GUI objects by name - robust) and Analog (records mouse/keyboard movements). Scripts are written in TSL (Test Script Language).\n3. Checkpoints (GUI, bitmap, text, database) verify the application behaviour during playback.",
    "instructions": "1. Start WinRunner, choose \"New test\" and select Record > Context Sensitive.\n2. Start the application and open the Login window.\n3. Enter user name and password and press OK; insert a GUI checkpoint on the next window title.\n4. Stop recording (Test > Stop Recording) and save the test.\n5. Run the test (Test > Run from Top) in Verify mode and view the Test Results window.",
    "toolsUsed": "Mercury/HP WinRunner (legacy tool; if not available use Selenium IDE or UFT for the same exercise)",
    "toolType": "TESTCASE",
    "externalTools": [
      {
        "name": "Selenium IDE",
        "url": "https://www.selenium.dev/selenium-ide/",
        "purpose": "Record, replay & validate automated web UI tests"
      },
      {
        "name": "Selenium IDE (Modern Replacement)",
        "url": "https://www.selenium.dev/selenium-ide/",
        "purpose": "Modern record-and-playback GUI test automation"
      },
      {
        "name": "Software Engineering Virtual Lab (IIT KGP)",
        "url": "https://se-iitkgp.vlabs.ac.in/",
        "purpose": "Official Virtual Lab experiments across SDLC, UML & testing"
      }
    ],
    "observationTemplate": {
      "notes": [
        "Recorded script (TSL)",
        "# Login test",
        "set_window (\"Login\", 10);",
        "edit_set (\"Username\", \"admin\");",
        "password_edit_set (\"Password\", \"encrypted_text\");",
        "button_press (\"OK\");",
        "# Checkpoint: main window should be displayed",
        "set_window (\"Main Menu\", 10);",
        "obj_check_gui (\"Welcome\", \"list1.ckl\", \"gui1\", 1);",
        "Note: the password is stored in encrypted form by WinRunner (the encrypted string is generated automatically during recording)."
      ],
      "tables": [
        {
          "heading": "obj_check_gui (\"Welcome\", \"list1.ckl\", \"gui1\", 1);",
          "rows": [
            [
              "Step",
              "Action",
              "Expected result",
              "Actual",
              "Status"
            ],
            [
              "1",
              "Play back the script with valid data",
              "Main Menu window opens",
              "Main Menu opened",
              "Pass"
            ],
            [
              "2",
              "Change the password in script to a wrong one and replay",
              "Error message \"Invalid password\"; GUI checkpoint fails",
              "Checkpoint failed",
              "Pass (defect detected)"
            ]
          ]
        }
      ]
    },
    "conclusion": "A login script was recorded and played back with a checkpoint. Record and playback tools make repetitive GUI tests quick, though maintenance is needed when the interface changes."
  },
  {
    "number": 56,
    "unitNumber": 4,
    "hours": 2,
    "sessionNumber": 35,
    "sessionNumbers": "35",
    "title": "Load Testing a Web Application Using LoadRunner",
    "description": "Perform load testing for a Web Application using LoadRunner.",
    "aim": "To perform load testing of a web application using LoadRunner and analyse the response time and throughput.",
    "theory": "1. Load testing checks how the system behaves under the expected number of concurrent users. Related tests: stress, spike, endurance and scalability testing.\n2. LoadRunner components: VuGen (Virtual User Generator - records the script), Controller (designs and runs scenarios) and Analysis (reports).\n3. Key metrics: response time, throughput, hits per second, error rate, CPU and memory of the server.",
    "instructions": "1. Open VuGen, create a new Web (HTTP/HTML) script, enter the URL of the application under test (use a test site you own/are permitted to test) and record the business flow: Home > Login > Search > Logout.\n2. Add transactions (start/end) and parameterise the login data; replay the script for one user.\n3. Open the Controller; create a scenario with 25 Vusers, ramp-up 5 users every 10 seconds and duration 5 minutes.\n4. Run the scenario and monitor the graphs.\n5. Open Analysis and prepare the summary report.",
    "toolsUsed": "OpenText (Micro Focus) LoadRunner Professional / Community Edition (limited virtual users); alternative: Apache JMeter",
    "toolType": "TESTCASE",
    "externalTools": [
      {
        "name": "Apache JMeter (Open-Source Alternative)",
        "url": "https://jmeter.apache.org/",
        "purpose": "Web load, stress & response-time testing"
      },
      {
        "name": "Apache JMeter",
        "url": "https://jmeter.apache.org/",
        "purpose": "Web load, stress & throughput testing"
      },
      {
        "name": "Software Engineering Virtual Lab (IIT KGP)",
        "url": "https://se-iitkgp.vlabs.ac.in/",
        "purpose": "Official Virtual Lab experiments across SDLC, UML & testing"
      }
    ],
    "observationTemplate": {
      "notes": [
        "Scenario",
        "Sample Result Summary (replace with your own results)",
        "Observation: response time increases as the number of Vusers increases; the 5 failed \"View result\" transactions occurred when more than 20 Vusers were active, indicating a database bottleneck. Recommendation: add an index on the marks table and enable caching."
      ],
      "tables": [
        {
          "heading": "Scenario",
          "rows": [
            [
              "Parameter",
              "Value"
            ],
            [
              "Application",
              "Student Management System (test server)"
            ],
            [
              "Business flow",
              "Login > View result > Logout"
            ],
            [
              "Virtual users",
              "25 (ramp-up 5 users / 10 s)"
            ],
            [
              "Duration",
              "5 minutes"
            ],
            [
              "Think time",
              "3 seconds"
            ]
          ]
        },
        {
          "heading": "Sample Result Summary (replace with your own results)",
          "rows": [
            [
              "Transaction",
              "Avg response (s)",
              "90th percentile (s)",
              "Passed",
              "Failed"
            ],
            [
              "Login",
              "0.8",
              "1.4",
              "745",
              "0"
            ],
            [
              "View result",
              "1.2",
              "2.1",
              "740",
              "5"
            ],
            [
              "Logout",
              "0.3",
              "0.5",
              "735",
              "0"
            ]
          ]
        }
      ]
    },
    "conclusion": "Load testing showed how response time and failures change with the number of concurrent users and helped to identify a performance bottleneck before release."
  },
  {
    "number": 57,
    "unitNumber": 4,
    "hours": 2,
    "sessionNumber": 36,
    "sessionNumbers": "36",
    "title": "Documenting Defects in a Structured Bug Report",
    "description": "Document identified defects in a structured bug report with details like steps, expected vs actual results, severity, and status for proper tracking and resolution.",
    "aim": "To prepare a structured bug report for defects found during testing.",
    "theory": "1. A bug (defect) report communicates a problem to the developer so that it can be reproduced and fixed.\n2. Defect life cycle: New -> Assigned -> Open -> Fixed -> Retest -> Verified -> Closed (or Reopened / Rejected / Deferred).\n3. Severity = impact on the system (Critical, Major, Minor, Trivial); Priority = urgency of fixing (High, Medium, Low).",
    "instructions": "1. Reproduce the defect and collect evidence.\n2. Fill every field of the template.\n3. Submit and track the status till closure.",
    "toolsUsed": "MS Word / Excel / Jira / Bugzilla",
    "toolType": "BUGREPORT",
    "externalTools": [
      {
        "name": "Jira Software",
        "url": "https://www.atlassian.com/software/jira",
        "purpose": "Scrum sprints, backlog, burndown & bug tracking"
      },
      {
        "name": "Bugzilla",
        "url": "https://www.bugzilla.org/",
        "purpose": "Structured defect & bug tracking system"
      },
      {
        "name": "Google Sheets / MS Excel",
        "url": "https://sheets.google.com/",
        "purpose": "Classification tables, burndown, RTM, FP/LOC, Risk & Test matrices"
      },
      {
        "name": "Google Docs / MS Word",
        "url": "https://docs.google.com/",
        "purpose": "IEEE SRS, case studies, reports, RMMM & checklists"
      },
      {
        "name": "Software Engineering Virtual Lab (IIT KGP)",
        "url": "https://se-iitkgp.vlabs.ac.in/",
        "purpose": "Official Virtual Lab experiments across SDLC, UML & testing"
      }
    ],
    "observationTemplate": {
      "notes": [
        "Bug Report Template"
      ],
      "tables": [
        {
          "heading": "Bug Report Template",
          "rows": [
            [
              "Field",
              "Description"
            ],
            [
              "Bug ID",
              "BUG-001"
            ],
            [
              "Title",
              "Dashboard can be opened without login"
            ],
            [
              "Project / Module",
              "Student Management System / Authentication"
            ],
            [
              "Reported by / Date",
              "Student name / __-__-____"
            ],
            [
              "Environment",
              "Windows 11, Chrome 126, Test server v1.0"
            ],
            [
              "Steps to reproduce",
              "1. Open browser and do not login. / 2. Type http://<server>/dashboard in the address bar. / 3. Press Enter."
            ],
            [
              "Expected result",
              "User is redirected to the login page."
            ],
            [
              "Actual result",
              "Dashboard page with student data is displayed."
            ],
            [
              "Severity / Priority",
              "Critical / High"
            ],
            [
              "Status",
              "New"
            ],
            [
              "Assigned to",
              "Developer name"
            ],
            [
              "Attachment",
              "Screenshot (Figure 57.1)"
            ]
          ]
        }
      ]
    },
    "conclusion": "A complete bug report with reproducible steps, expected and actual results, severity and status was prepared, which helps developers to fix the defect quickly."
  },
  {
    "number": 58,
    "unitNumber": 4,
    "hours": 2,
    "sessionNumber": 36,
    "sessionNumbers": "36",
    "title": "Bug Report for a Payment Failure Issue in an E-commerce Application",
    "description": "Prepare a bug report for a Payment Failure Issue in an E-commerce application.",
    "aim": "To prepare a bug report for a payment failure defect in an e-commerce application.",
    "theory": "1. Payment defects are of high severity because they cause revenue loss and customer distrust and may result in money being debited without an order.\n2. The report should include the transaction id, payment method, amount, time stamps and logs so that the payment team can trace the transaction.\n3. Reference data can be masked to protect card details.",
    "instructions": "1. Reproduce the issue in the test environment.\n2. Capture the screenshot and transaction details (mask card data).\n3. Fill the bug report and set severity/priority.",
    "toolsUsed": "MS Word / Excel / Jira",
    "toolType": "BUGREPORT",
    "externalTools": [
      {
        "name": "Jira Software",
        "url": "https://www.atlassian.com/software/jira",
        "purpose": "Scrum sprints, backlog, burndown & bug tracking"
      },
      {
        "name": "Google Sheets / MS Excel",
        "url": "https://sheets.google.com/",
        "purpose": "Classification tables, burndown, RTM, FP/LOC, Risk & Test matrices"
      },
      {
        "name": "Google Docs / MS Word",
        "url": "https://docs.google.com/",
        "purpose": "IEEE SRS, case studies, reports, RMMM & checklists"
      },
      {
        "name": "Software Engineering Virtual Lab (IIT KGP)",
        "url": "https://se-iitkgp.vlabs.ac.in/",
        "purpose": "Official Virtual Lab experiments across SDLC, UML & testing"
      }
    ],
    "observationTemplate": {
      "notes": [],
      "tables": [
        {
          "heading": "",
          "rows": [
            [
              "Field",
              "Description"
            ],
            [
              "Bug ID",
              "BUG-058"
            ],
            [
              "Title",
              "Order not created and amount debited when UPI payment is successful"
            ],
            [
              "Module",
              "Checkout / Payment"
            ],
            [
              "Reported by / Date",
              "Student name / __-__-____"
            ],
            [
              "Environment",
              "Android 13, Chrome 126, Test site v2.3, UPI sandbox gateway"
            ],
            [
              "Precondition",
              "User logged in; one item (Rs. 1,499) in cart"
            ],
            [
              "Steps to reproduce",
              "1. Add product to cart and click \"Checkout\". / 2. Select payment mode \"UPI\" and enter the test UPI id. / 3. Click \"Pay Now\" and approve the payment in the UPI app. / 4. Return to the website."
            ],
            [
              "Expected result",
              "Order confirmation page with order number is shown; order status \"Paid\"; amount debited once."
            ],
            [
              "Actual result",
              "Page shows \"Payment failed - try again\" and the order is not created, although the gateway shows the transaction as SUCCESS and the amount debited (Txn id TXN12345 - sample)."
            ],
            [
              "Frequency",
              "Reproducible 4 out of 5 times"
            ],
            [
              "Severity / Priority",
              "Critical / Urgent"
            ],
            [
              "Probable cause",
              "Timeout of the callback from the gateway to the order service; status not updated."
            ],
            [
              "Suggested fix",
              "Implement payment status verification (webhook plus status polling) and automatic refund/reconciliation job."
            ],
            [
              "Status",
              "New"
            ],
            [
              "Attachments",
              "Screenshot, console log, gateway transaction report"
            ]
          ]
        }
      ]
    },
    "conclusion": "The payment failure bug report gives complete information for reproduction and analysis and highlights the need for reconciliation of payment status in e-commerce systems."
  },
  {
    "number": 59,
    "unitNumber": 5,
    "hours": 2,
    "sessionNumber": 38,
    "sessionNumbers": "38",
    "title": "Work Breakdown Structure (WBS)",
    "description": "Create a hierarchical Work Breakdown Structure (WBS) to visually decompose a project into modules, submodules, and tasks for better planning and management.",
    "aim": "To create a hierarchical WBS of the Student Management System (SMS) project showing modules, sub-modules and tasks.",
    "theory": "1. A WBS is a hierarchical decomposition of the total work of a project into smaller deliverable-oriented components (level 1 = project, level 2 = modules, level 3 = tasks).\n2. The 100% rule: the WBS must include 100% of the work and nothing outside the scope. Lowest-level items are called work packages and are estimated and assigned.\n3. WBS is the basis for scheduling, cost estimation and responsibility assignment.",
    "instructions": "1. Write the project name at the top (Level 1).\n2. Identify the major modules/phases (Level 2).\n3. Divide every module into tasks: UI Design, Coding, Testing, Documentation (Level 3).\n4. Number the items (1.1, 1.1.1, ...) and assign an owner if required.\n5. Draw it in Draw.io as an org-chart style tree and save as PDF.",
    "toolsUsed": "Draw.io / PowerPoint / Google Slides",
    "toolType": "WBS",
    "externalTools": [
      {
        "name": "draw.io (diagrams.net)",
        "url": "https://app.diagrams.net/",
        "purpose": "UML, ER, Flowchart, DFD, Decision Tree & WBS diagrams"
      },
      {
        "name": "Google Slides / MS PowerPoint",
        "url": "https://slides.google.com/",
        "purpose": "Concept maps, WBS hierarchy & visual presentations"
      },
      {
        "name": "Google Slides",
        "url": "https://slides.google.com/",
        "purpose": "Visual WBS trees & presentations"
      },
      {
        "name": "Software Engineering Virtual Lab (IIT KGP)",
        "url": "https://se-iitkgp.vlabs.ac.in/",
        "purpose": "Official Virtual Lab experiments across SDLC, UML & testing"
      }
    ],
    "observationTemplate": {
      "notes": [
        "WBS (numbered outline)",
        "1 Student Management System",
        "1.1 Project Management",
        "1.1.1 Planning and estimation",
        "1.1.2 Risk management",
        "1.1.3 Monitoring and reporting",
        "1.2 Requirements and Design",
        "1.2.1 Requirement gathering",
        "1.2.2 SRS preparation and review",
        "1.2.3 Architecture and database design",
        "1.3 Authentication Module",
        "1.3.1 UI design   1.3.2 Coding   1.3.3 Testing   1.3.4 Documentation",
        "1.4 Student Management Module",
        "1.4.1 UI design   1.4.2 Coding   1.4.3 Testing   1.4.4 Documentation",
        "1.5 Attendance Module",
        "1.5.1 UI design   1.5.2 Coding   1.5.3 Testing   1.5.4 Documentation",
        "1.6 Marks and Result Module",
        "1.6.1 UI design   1.6.2 Coding   1.6.3 Testing   1.6.4 Documentation",
        "1.7 Fee Module",
        "1.7.1 UI design   1.7.2 Coding   1.7.3 Testing   1.7.4 Documentation",
        "1.8 Integration and System Testing",
        "1.9 Deployment and Training",
        "Work Package Assignment (sample)"
      ],
      "tables": [
        {
          "heading": "Work Package Assignment (sample)",
          "rows": [
            [
              "WBS ID",
              "Work package",
              "Owner",
              "Effort (person-days)"
            ],
            [
              "1.3.2",
              "Authentication - coding",
              "Developer 1",
              "6"
            ],
            [
              "1.4.2",
              "Student module - coding",
              "Developer 1",
              "10"
            ],
            [
              "1.5.2",
              "Attendance - coding",
              "Developer 2",
              "8"
            ],
            [
              "1.6.2",
              "Marks & Result - coding",
              "Developer 2",
              "12"
            ],
            [
              "1.7.2",
              "Fee - coding",
              "Developer 3",
              "9"
            ],
            [
              "1.8",
              "Integration and system testing",
              "Tester",
              "10"
            ]
          ]
        }
      ]
    },
    "conclusion": "The WBS decomposed the project into manageable work packages that can be estimated, scheduled and assigned, and ensures that the entire scope is covered."
  },
  {
    "number": 60,
    "unitNumber": 5,
    "hours": 2,
    "sessionNumber": 38,
    "sessionNumbers": "38",
    "title": "Project Timeline and Gantt Chart",
    "description": "Develop a project timeline by scheduling tasks and visually representing them using a Gantt chart to track progress and responsibilities.",
    "aim": "To schedule the tasks of the Student Management System (SMS) project and represent them on a Gantt chart with responsibilities.",
    "theory": "1. A Gantt chart is a horizontal bar chart in which each bar shows the start and duration of a task along a time axis. Dependencies and milestones can also be shown.\n2. It helps in scheduling, resource allocation and progress tracking but does not clearly show task dependencies like a PERT/CPM network.\n3. Inputs: list of tasks (from WBS), duration, predecessors and responsible person.",
    "instructions": "1. List the tasks from the WBS with duration in weeks.\n2. Decide the start week of each task considering the dependencies.\n3. In Excel create a stacked bar chart (start week as invisible series + duration) or use conditional formatting on a week grid.\n4. Add the responsible person column.",
    "toolsUsed": "MS Excel / MS Project / GanttProject / Google Sheets",
    "toolType": "GANTT",
    "externalTools": [
      {
        "name": "Google Sheets / MS Excel",
        "url": "https://sheets.google.com/",
        "purpose": "Classification tables, burndown, RTM, FP/LOC, Risk & Test matrices"
      },
      {
        "name": "Google Sheets",
        "url": "https://sheets.google.com/",
        "purpose": "Online spreadsheets for tables, RTM, estimation & risk tracking"
      },
      {
        "name": "GanttProject",
        "url": "https://www.ganttproject.biz/",
        "purpose": "Desktop Gantt scheduling, resources & dependencies"
      },
      {
        "name": "GanttProject (Free Alternative)",
        "url": "https://www.ganttproject.biz/",
        "purpose": "Project timeline & critical path scheduling"
      },
      {
        "name": "Software Engineering Virtual Lab (IIT KGP)",
        "url": "https://se-iitkgp.vlabs.ac.in/",
        "purpose": "Official Virtual Lab experiments across SDLC, UML & testing"
      }
    ],
    "observationTemplate": {
      "notes": [
        "(Columns 1-14 are the project weeks; a filled square means the task is active in that week.) Total project duration = 14 weeks. The bars of tasks 4, 5 and 6 run in parallel; Documentation runs in parallel with coding and testing."
      ],
      "tables": [
        {
          "heading": "",
          "rows": [
            [
              "#",
              "Task",
              "Owner",
              "Pred.",
              "1",
              "2",
              "3",
              "4",
              "5",
              "6",
              "7",
              "8",
              "9",
              "10",
              "11",
              "12",
              "13",
              "14"
            ],
            [
              "1",
              "Requirement gathering",
              "Analyst",
              "-",
              "■",
              "■",
              "",
              "",
              "",
              "",
              "",
              "",
              "",
              "",
              "",
              "",
              "",
              ""
            ],
            [
              "2",
              "SRS and approval",
              "Analyst",
              "1",
              "",
              "",
              "■",
              "",
              "",
              "",
              "",
              "",
              "",
              "",
              "",
              "",
              "",
              ""
            ],
            [
              "3",
              "System design",
              "Architect",
              "2",
              "",
              "",
              "",
              "■",
              "■",
              "",
              "",
              "",
              "",
              "",
              "",
              "",
              "",
              ""
            ],
            [
              "4",
              "Coding: Authentication + Student",
              "Dev 1",
              "3",
              "",
              "",
              "",
              "",
              "",
              "■",
              "■",
              "",
              "",
              "",
              "",
              "",
              "",
              ""
            ],
            [
              "5",
              "Coding: Attendance + Result",
              "Dev 2",
              "3",
              "",
              "",
              "",
              "",
              "",
              "",
              "■",
              "■",
              "■",
              "",
              "",
              "",
              "",
              ""
            ],
            [
              "6",
              "Coding: Fee + Reports",
              "Dev 3",
              "3",
              "",
              "",
              "",
              "",
              "",
              "",
              "",
              "■",
              "■",
              "■",
              "",
              "",
              "",
              ""
            ],
            [
              "7",
              "Integration",
              "Dev team",
              "4, 5, 6",
              "",
              "",
              "",
              "",
              "",
              "",
              "",
              "",
              "",
              "",
              "■",
              "",
              "",
              ""
            ],
            [
              "8",
              "Testing",
              "Tester",
              "7",
              "",
              "",
              "",
              "",
              "",
              "",
              "",
              "",
              "",
              "",
              "",
              "■",
              "■",
              ""
            ],
            [
              "9",
              "Documentation",
              "Analyst",
              "3",
              "",
              "",
              "",
              "",
              "",
              "",
              "",
              "",
              "",
              "■",
              "■",
              "■",
              "■",
              ""
            ],
            [
              "10",
              "Deployment and training",
              "Admin",
              "8, 9",
              "",
              "",
              "",
              "",
              "",
              "",
              "",
              "",
              "",
              "",
              "",
              "",
              "",
              "■"
            ]
          ]
        }
      ]
    },
    "conclusion": "The Gantt chart gives a visual timeline of the 14-week project, shows which tasks run in parallel and who is responsible for each task, which helps in tracking progress."
  },
  {
    "number": 61,
    "unitNumber": 5,
    "hours": 2,
    "sessionNumber": 39,
    "sessionNumbers": "39",
    "title": "Effort and Cost Estimation Using LOC and Function Point",
    "description": "Estimate software effort and cost by calculating development size using LOC and Function Point techniques in a structured spreadsheet format.",
    "aim": "To estimate the size, effort and cost of the Student Management System (SMS) using the Lines of Code (LOC) and Function Point (FP) techniques.",
    "theory": "1. LOC estimation: the size of each module is estimated in lines of code and summed. Effort = LOC / productivity (LOC per person-month).\n2. Function Point Analysis measures size from functionality: Unadjusted FP = sum of (count x weight) for External Inputs (EI), Outputs (EO), Inquiries (EQ), Internal Logical Files (ILF) and External Interface Files (EIF). FP = UFP x VAF where VAF = 0.65 + 0.01 x sum of 14 General System Characteristics (each rated 0-5).\n3. Basic COCOMO (organic mode): Effort E = 2.4 x (KLOC)^1.05 person-months; Development time D = 2.5 x E^0.38 months.",
    "instructions": "1. Enter the module-wise LOC and calculate the total.\n2. Count the five FP components and multiply by average weights.\n3. Rate the 14 GSCs and calculate VAF and FP.\n4. Convert FP to LOC (Java = 53 LOC/FP) and apply COCOMO.\n5. Calculate cost = effort x salary per person-month (Rs. 40,000).",
    "toolsUsed": "MS Excel",
    "toolType": "MATRIX",
    "externalTools": [
      {
        "name": "Google Sheets / MS Excel",
        "url": "https://sheets.google.com/",
        "purpose": "Classification tables, burndown, RTM, FP/LOC, Risk & Test matrices"
      },
      {
        "name": "Software Engineering Virtual Lab (IIT KGP)",
        "url": "https://se-iitkgp.vlabs.ac.in/",
        "purpose": "Official Virtual Lab experiments across SDLC, UML & testing"
      }
    ],
    "observationTemplate": {
      "notes": [
        "A. LOC Method",
        "Productivity assumed = 400 LOC per person-month. Effort = 9,500 / 400 = 23.75 person-months. Cost = 23.75 x Rs. 40,000 = Rs. 9,50,000.",
        "B. Function Point Method",
        "Sum of 14 GSC ratings (sample) = 42, so VAF = 0.65 + 0.01 x 42 = 1.07. FP = 168 x 1.07 = 179.76 = about 180 FP.",
        "LOC from FP (Java, 53 LOC/FP) = 180 x 53 = 9,540 LOC = 9.54 KLOC (this agrees closely with the LOC estimate of 9.5 KLOC).",
        "C. COCOMO (Basic, Organic)"
      ],
      "tables": [
        {
          "heading": "A. LOC Method",
          "rows": [
            [
              "Module",
              "Estimated LOC"
            ],
            [
              "Authentication",
              "600"
            ],
            [
              "Student management",
              "1,500"
            ],
            [
              "Attendance",
              "1,200"
            ],
            [
              "Marks and result",
              "1,800"
            ],
            [
              "Fee management",
              "1,400"
            ],
            [
              "Reports",
              "1,000"
            ],
            [
              "User interface",
              "2,000"
            ],
            [
              "Total",
              "9,500 LOC = 9.5 KLOC"
            ]
          ]
        },
        {
          "heading": "B. Function Point Method",
          "rows": [
            [
              "Component",
              "Count",
              "Weight (average)",
              "FP"
            ],
            [
              "External Inputs (EI)",
              "10",
              "4",
              "40"
            ],
            [
              "External Outputs (EO)",
              "8",
              "5",
              "40"
            ],
            [
              "External Inquiries (EQ)",
              "6",
              "4",
              "24"
            ],
            [
              "Internal Logical Files (ILF)",
              "5",
              "10",
              "50"
            ],
            [
              "External Interface Files (EIF)",
              "2",
              "7",
              "14"
            ],
            [
              "Unadjusted FP (UFP)",
              "",
              "",
              "168"
            ]
          ]
        },
        {
          "heading": "C. COCOMO (Basic, Organic)",
          "rows": [
            [
              "Quantity",
              "Formula",
              "Result"
            ],
            [
              "Effort (E)",
              "2.4 x (9.54)^1.05",
              "25.6 person-months"
            ],
            [
              "Development time (D)",
              "2.5 x (25.6)^0.38",
              "8.6 months"
            ],
            [
              "Average staff",
              "E / D",
              "3 persons"
            ],
            [
              "Cost",
              "25.6 x Rs. 40,000",
              "Rs. 10,24,000"
            ]
          ]
        }
      ]
    },
    "conclusion": "Size, effort and cost were estimated by both LOC and FP methods. The estimates (23.75-25.6 person-months, about Rs. 9.5-10.2 lakh) are close to each other, which increases confidence in the estimate."
  },
  {
    "number": 62,
    "unitNumber": 5,
    "hours": 2,
    "sessionNumber": 40,
    "sessionNumbers": "40",
    "title": "Gantt Chart for a Software Project (Sequential Activities)",
    "description": "Draw a Gantt chart for a software project with the following activities: Requirements Analysis (5 days), Design (7 days), Coding (10 days), Testing (6 days), Deployment (2 days).",
    "aim": "To draw a Gantt chart for a project with the activities Requirements Analysis (5), Design (7), Coding (10), Testing (6) and Deployment (2 days).",
    "theory": "1. In a sequential (waterfall-like) project each activity starts after the previous one finishes (finish-to-start dependency).\n2. Start day of an activity = finish day of its predecessor + 1; Finish day = Start + Duration - 1.\n3. Total project duration = sum of durations if all activities are sequential.",
    "instructions": "1. List the activities and durations.\n2. Calculate start and finish day.\n3. Draw the bars on the day axis (1-30).",
    "toolsUsed": "MS Excel / MS Project / Draw.io",
    "toolType": "GANTT",
    "externalTools": [
      {
        "name": "draw.io (diagrams.net)",
        "url": "https://app.diagrams.net/",
        "purpose": "UML, ER, Flowchart, DFD, Decision Tree & WBS diagrams"
      },
      {
        "name": "Google Sheets / MS Excel",
        "url": "https://sheets.google.com/",
        "purpose": "Classification tables, burndown, RTM, FP/LOC, Risk & Test matrices"
      },
      {
        "name": "GanttProject (Free Alternative)",
        "url": "https://www.ganttproject.biz/",
        "purpose": "Project timeline & critical path scheduling"
      },
      {
        "name": "Software Engineering Virtual Lab (IIT KGP)",
        "url": "https://se-iitkgp.vlabs.ac.in/",
        "purpose": "Official Virtual Lab experiments across SDLC, UML & testing"
      }
    ],
    "observationTemplate": {
      "notes": [
        "Project duration = 5 + 7 + 10 + 6 + 2 = 30 days.",
        "Gantt chart (text form: # = working day)",
        "Day                     |    5   10   15   20   25   30",
        "Requirements Analysis   |#####.........................",
        "Design                  |.....#######..................",
        "Coding                  |............##########........",
        "Testing                 |......................######..",
        "Deployment              |............................##"
      ],
      "tables": [
        {
          "heading": "",
          "rows": [
            [
              "#",
              "Activity",
              "Start day",
              "End day",
              "Duration (days)",
              "Predecessor"
            ],
            [
              "1",
              "Requirements Analysis",
              "1",
              "5",
              "5",
              "-"
            ],
            [
              "2",
              "Design",
              "6",
              "12",
              "7",
              "1"
            ],
            [
              "3",
              "Coding",
              "13",
              "22",
              "10",
              "2"
            ],
            [
              "4",
              "Testing",
              "23",
              "28",
              "6",
              "3"
            ],
            [
              "5",
              "Deployment",
              "29",
              "30",
              "2",
              "4"
            ]
          ]
        }
      ]
    },
    "conclusion": "The Gantt chart shows that the five activities are sequential and the project takes 30 days. Any delay in one activity delays the completion of the whole project."
  },
  {
    "number": 63,
    "unitNumber": 5,
    "hours": 2,
    "sessionNumber": 40,
    "sessionNumbers": "40",
    "title": "Gantt Chart for Developing a Mobile Application",
    "description": "Prepare a Gantt chart for developing a Mobile Application with at least 6 project activities and realistic durations.",
    "aim": "To prepare a Gantt chart with at least six activities for developing a mobile application.",
    "theory": "1. Mobile app development has activities such as requirement gathering, UI/UX design, front-end and back-end development, integration, testing on devices and store deployment.\n2. Front-end and back-end development can be done in parallel by different teams to reduce time.\n3. Durations should be realistic and based on estimation or past experience.",
    "instructions": "1. List 7 activities with durations.\n2. Decide dependencies and parallel activities.\n3. Prepare the chart.",
    "toolsUsed": "MS Excel / MS Project / GanttProject",
    "toolType": "GANTT",
    "externalTools": [
      {
        "name": "Google Sheets / MS Excel",
        "url": "https://sheets.google.com/",
        "purpose": "Classification tables, burndown, RTM, FP/LOC, Risk & Test matrices"
      },
      {
        "name": "GanttProject",
        "url": "https://www.ganttproject.biz/",
        "purpose": "Desktop Gantt scheduling, resources & dependencies"
      },
      {
        "name": "GanttProject (Free Alternative)",
        "url": "https://www.ganttproject.biz/",
        "purpose": "Project timeline & critical path scheduling"
      },
      {
        "name": "Software Engineering Virtual Lab (IIT KGP)",
        "url": "https://se-iitkgp.vlabs.ac.in/",
        "purpose": "Official Virtual Lab experiments across SDLC, UML & testing"
      }
    ],
    "observationTemplate": {
      "notes": [
        "Project duration = 34 days (Frontend and Backend development run in parallel for 12 days).",
        "Gantt chart (text form)",
        "Day                     |    5   10   15   20   25   30",
        "Requirement Gathering   |####..............................",
        "UI/UX Design            |....######........................",
        "Frontend Development    |..........############............",
        "Backend / API Development|..........############............",
        "Integration             |......................####........",
        "Testing                 |..........................######..",
        "Deployment              |................................##"
      ],
      "tables": [
        {
          "heading": "",
          "rows": [
            [
              "#",
              "Activity",
              "Start day",
              "End day",
              "Duration (days)",
              "Predecessor"
            ],
            [
              "1",
              "Requirement Gathering",
              "1",
              "4",
              "4",
              "-"
            ],
            [
              "2",
              "UI/UX Design",
              "5",
              "10",
              "6",
              "1"
            ],
            [
              "3",
              "Frontend Development",
              "11",
              "22",
              "12",
              "2"
            ],
            [
              "4",
              "Backend / API Development",
              "11",
              "22",
              "12",
              "2"
            ],
            [
              "5",
              "Integration",
              "23",
              "26",
              "4",
              "3, 4"
            ],
            [
              "6",
              "Testing",
              "27",
              "32",
              "6",
              "5"
            ],
            [
              "7",
              "Deployment",
              "33",
              "34",
              "2",
              "6"
            ]
          ]
        }
      ]
    },
    "conclusion": "The Gantt chart for the mobile application project has seven activities and a total of 34 days, and parallel development of front-end and back-end reduces the overall duration."
  },
  {
    "number": 64,
    "unitNumber": 5,
    "hours": 2,
    "sessionNumber": 40,
    "sessionNumbers": "40",
    "title": "Gantt Chart: Start and End Dates and Overlapping Activities",
    "description": "Given a software project schedule, construct a Gantt chart and identify: start and end dates and overlapping activities.",
    "aim": "To construct a Gantt chart from a given schedule and identify the project start and end dates and the overlapping activities.",
    "theory": "1. Calendar dates are obtained by adding the day number to the project start date.\n2. Two activities overlap when their time intervals share at least one day.\n3. Overlapping activities need different resources; otherwise the schedule is not feasible.",
    "instructions": "1. Take the schedule given below (project starts on 07-Dec-2026).\n2. Convert day numbers into calendar dates.\n3. Draw the Gantt chart and find the overlaps.",
    "toolsUsed": "MS Excel / MS Project",
    "toolType": "GANTT",
    "externalTools": [
      {
        "name": "Google Sheets / MS Excel",
        "url": "https://sheets.google.com/",
        "purpose": "Classification tables, burndown, RTM, FP/LOC, Risk & Test matrices"
      },
      {
        "name": "GanttProject (Free Alternative)",
        "url": "https://www.ganttproject.biz/",
        "purpose": "Project timeline & critical path scheduling"
      },
      {
        "name": "Software Engineering Virtual Lab (IIT KGP)",
        "url": "https://se-iitkgp.vlabs.ac.in/",
        "purpose": "Official Virtual Lab experiments across SDLC, UML & testing"
      }
    ],
    "observationTemplate": {
      "notes": [
        "Results",
        "Gantt chart (text form)",
        "Day                     |    5   10   15   20   25   30",
        "A Requirements Analysis |#####............................",
        "B System Design         |.....#######.....................",
        "C Database Design       |.......######....................",
        "D Coding                |.............############........",
        "E Documentation         |.............#########...........",
        "F Testing               |.........................######..",
        "G Deployment            |...............................##"
      ],
      "tables": [
        {
          "heading": "",
          "rows": [
            [
              "Activity",
              "Start day",
              "End day",
              "Start date",
              "End date",
              "Duration"
            ],
            [
              "A Requirements Analysis",
              "1",
              "5",
              "07-Dec-2026",
              "11-Dec-2026",
              "5 days"
            ],
            [
              "B System Design",
              "6",
              "12",
              "12-Dec-2026",
              "18-Dec-2026",
              "7 days"
            ],
            [
              "C Database Design",
              "8",
              "13",
              "14-Dec-2026",
              "19-Dec-2026",
              "6 days"
            ],
            [
              "D Coding",
              "14",
              "25",
              "20-Dec-2026",
              "31-Dec-2026",
              "12 days"
            ],
            [
              "E Documentation",
              "14",
              "22",
              "20-Dec-2026",
              "28-Dec-2026",
              "9 days"
            ],
            [
              "F Testing",
              "26",
              "31",
              "01-Jan-2027",
              "06-Jan-2027",
              "6 days"
            ],
            [
              "G Deployment",
              "32",
              "33",
              "07-Jan-2027",
              "08-Jan-2027",
              "2 days"
            ]
          ]
        },
        {
          "heading": "Results",
          "rows": [
            [
              "Question",
              "Answer"
            ],
            [
              "Project start date",
              "07-Dec-2026"
            ],
            [
              "Project end date",
              "08-Jan-2027 (total 33 days)"
            ],
            [
              "Overlapping activities",
              "B System Design and C Database Design overlap on days 8-12 (14-Dec to 18-Dec). / D Coding and E Documentation overlap on days 14-22 (20-Dec to 28-Dec)."
            ],
            [
              "Non-overlapping (sequential) activities",
              "A, F and G"
            ]
          ]
        }
      ]
    },
    "conclusion": "The project runs from 07-Dec-2026 to 08-Jan-2027 (33 days). Two sets of activities overlap, which shortens the schedule compared with a fully sequential plan of 47 days."
  },
  {
    "number": 65,
    "unitNumber": 5,
    "hours": 2,
    "sessionNumber": 40,
    "sessionNumbers": "40",
    "title": "Gantt Chart Showing Parallel Execution (Web Development Project)",
    "description": "Draw a Gantt chart showing parallel execution of activities in a Web Development Project.",
    "aim": "To draw a Gantt chart of a web development project showing parallel execution of activities.",
    "theory": "1. Parallel execution (concurrency) means that independent activities are carried out at the same time by different team members.\n2. It reduces the project duration; the duration of a group of parallel activities is equal to the longest activity in the group.\n3. Resources and integration effort must be planned carefully when working in parallel.",
    "instructions": "1. List the activities and find which can run in parallel (front-end, back-end, database).\n2. Assign the same start day to parallel activities.\n3. Draw the chart and calculate the duration.",
    "toolsUsed": "MS Excel / MS Project / GanttProject",
    "toolType": "GANTT",
    "externalTools": [
      {
        "name": "Google Sheets / MS Excel",
        "url": "https://sheets.google.com/",
        "purpose": "Classification tables, burndown, RTM, FP/LOC, Risk & Test matrices"
      },
      {
        "name": "GanttProject",
        "url": "https://www.ganttproject.biz/",
        "purpose": "Desktop Gantt scheduling, resources & dependencies"
      },
      {
        "name": "GanttProject (Free Alternative)",
        "url": "https://www.ganttproject.biz/",
        "purpose": "Project timeline & critical path scheduling"
      },
      {
        "name": "Software Engineering Virtual Lab (IIT KGP)",
        "url": "https://se-iitkgp.vlabs.ac.in/",
        "purpose": "Official Virtual Lab experiments across SDLC, UML & testing"
      }
    ],
    "observationTemplate": {
      "notes": [
        "Parallel group: Frontend (10 days), Backend (12 days) and Database (6 days) start together on day 11, so the group takes max(10, 12, 6) = 12 days instead of 10 + 12 + 6 = 28 days. Total duration = 34 days; the sequential plan would need 50 days.",
        "Gantt chart (text form)",
        "Day                     |    5   10   15   20   25   30",
        "Requirements            |####..............................",
        "UI/UX Design            |....######........................",
        "Frontend Coding         |..........##########..............",
        "Backend API Coding      |..........############............",
        "Database Setup          |..........######..................",
        "Integration             |......................####........",
        "Testing                 |..........................######..",
        "Deployment              |................................##"
      ],
      "tables": [
        {
          "heading": "",
          "rows": [
            [
              "#",
              "Activity",
              "Start day",
              "End day",
              "Duration (days)",
              "Predecessor"
            ],
            [
              "1",
              "Requirements",
              "1",
              "4",
              "4",
              "-"
            ],
            [
              "2",
              "UI/UX Design",
              "5",
              "10",
              "6",
              "1"
            ],
            [
              "3",
              "Frontend Coding",
              "11",
              "20",
              "10",
              "2"
            ],
            [
              "4",
              "Backend API Coding",
              "11",
              "22",
              "12",
              "2"
            ],
            [
              "5",
              "Database Setup",
              "11",
              "16",
              "6",
              "2"
            ],
            [
              "6",
              "Integration",
              "23",
              "26",
              "4",
              "3, 4, 5"
            ],
            [
              "7",
              "Testing",
              "27",
              "32",
              "6",
              "6"
            ],
            [
              "8",
              "Deployment",
              "33",
              "34",
              "2",
              "7"
            ]
          ]
        }
      ]
    },
    "conclusion": "Parallel execution of front-end, back-end and database work reduces the web project duration from 50 days to 34 days."
  },
  {
    "number": 66,
    "unitNumber": 5,
    "hours": 2,
    "sessionNumber": 40,
    "sessionNumbers": "40",
    "title": "Progress Tracking Using a Gantt Chart",
    "description": "Using a Gantt chart, explain how progress tracking is done for a software development project.",
    "aim": "To explain how progress of a software project is tracked using a Gantt chart with a worked example.",
    "theory": "1. Progress tracking compares the planned schedule (baseline) with the actual progress. In a Gantt chart a second bar or shading inside the bar shows the % complete of each task.\n2. A vertical \"status date\" line shows today; tasks to the left of the line that are not 100% complete are behind schedule.\n3. Schedule Performance Index SPI = Earned Value / Planned Value; SPI < 1 means behind schedule, SPI > 1 ahead of schedule.",
    "instructions": "1. Set the baseline plan (Practical 62).\n2. At the status date record the actual % complete of every task.\n3. Compare planned and actual and calculate the variance.\n4. Decide corrective action and update the chart.",
    "toolsUsed": "MS Word / MS Excel",
    "toolType": "GANTT",
    "externalTools": [
      {
        "name": "Google Sheets / MS Excel",
        "url": "https://sheets.google.com/",
        "purpose": "Classification tables, burndown, RTM, FP/LOC, Risk & Test matrices"
      },
      {
        "name": "Google Docs / MS Word",
        "url": "https://docs.google.com/",
        "purpose": "IEEE SRS, case studies, reports, RMMM & checklists"
      },
      {
        "name": "Software Engineering Virtual Lab (IIT KGP)",
        "url": "https://se-iitkgp.vlabs.ac.in/",
        "purpose": "Official Virtual Lab experiments across SDLC, UML & testing"
      }
    ],
    "observationTemplate": {
      "notes": [
        "Example: status on Day 16 of the 30-day plan of Practical 62",
        "Planned Value (PV) = 5 + 7 + 4 = 16 task-days; Earned Value (EV) = 5 + 7 + 3 = 15 task-days. SPI = 15 / 16 = 0.94 (about 6% behind). Because Coding is on the critical path, the completion date will move from day 30 to day 31 unless corrective action is taken (e.g., add one developer or work overtime).",
        "Tracking methods",
        "Percent complete bars inside each task bar.",
        "Status (today) line and milestone markers.",
        "Baseline vs actual bars (two bars per task).",
        "Weekly progress meeting and update of the chart; colour coding: green (on time), amber (at risk), red (late)."
      ],
      "tables": [
        {
          "heading": "Example: status on Day 16 of the 30-day plan of Practical 62",
          "rows": [
            [
              "Activity",
              "Planned duration",
              "Planned % on day 16",
              "Actual % on day 16",
              "Variance",
              "Status"
            ],
            [
              "Requirements Analysis",
              "5",
              "100%",
              "100%",
              "0",
              "Complete"
            ],
            [
              "Design",
              "7",
              "100%",
              "100%",
              "0",
              "Complete"
            ],
            [
              "Coding",
              "10",
              "40% (4 of 10 days)",
              "30%",
              "-10%  (about 1 day behind)",
              "Delayed"
            ],
            [
              "Testing",
              "6",
              "0%",
              "0%",
              "0",
              "Not started"
            ],
            [
              "Deployment",
              "2",
              "0%",
              "0%",
              "0",
              "Not started"
            ]
          ]
        }
      ]
    },
    "conclusion": "A Gantt chart with percent-complete shading and a status line makes delays visible early, so the project manager can take corrective action before the final deadline is affected."
  },
  {
    "number": 67,
    "unitNumber": 5,
    "hours": 2,
    "sessionNumber": 41,
    "sessionNumbers": "41",
    "title": "CPM Network and PERT Analysis",
    "description": "Construct a CPM network and find the critical path and project duration; calculate expected time and variance using PERT; draw the PERT network and find the expected completion time and the probability of meeting a deadline.",
    "aim": "To (a) construct a CPM network and find EST, EFT, LST, LFT, total float, critical path and duration, and (b) use PERT three-point estimates to find expected time, variance, critical path and the probability of completing the project within a deadline.",
    "theory": "1. CPM (Critical Path Method) uses a single deterministic duration per activity. Forward pass: EST = max(EFT of predecessors), EFT = EST + duration. Backward pass: LFT = min(LST of successors), LST = LFT - duration. Total float = LST - EST. Critical activities have zero float.\n2. PERT uses three estimates: Optimistic (O), Most likely (M), Pessimistic (P). Expected time te = (O + 4M + P) / 6; variance = ((P - O) / 6)^2.\n3. For the critical path: expected duration Te = sum of te; variance = sum of variances; standard deviation = sqrt(variance). Probability of finishing by deadline D: Z = (D - Te) / sigma and P = Phi(Z) from the normal table.",
    "instructions": "1. Draw the activity-on-node network from the predecessor table.\n2. Do the forward pass and backward pass and compute the float.\n3. For PERT compute te and variance of each activity.\n4. Find the longest path (critical path) and its variance.\n5. Calculate Z and the probability for the given deadline.",
    "toolsUsed": "Draw.io / Excel",
    "toolType": "CPM",
    "externalTools": [
      {
        "name": "draw.io (diagrams.net)",
        "url": "https://app.diagrams.net/",
        "purpose": "UML, ER, Flowchart, DFD, Decision Tree & WBS diagrams"
      },
      {
        "name": "Google Sheets / MS Excel",
        "url": "https://sheets.google.com/",
        "purpose": "Classification tables, burndown, RTM, FP/LOC, Risk & Test matrices"
      },
      {
        "name": "Software Engineering Virtual Lab (IIT KGP)",
        "url": "https://se-iitkgp.vlabs.ac.in/",
        "purpose": "Official Virtual Lab experiments across SDLC, UML & testing"
      }
    ],
    "observationTemplate": {
      "notes": [
        "Part A - CPM",
        "Paths: A-B-D-F = 3+5+6+4 = 18; A-C-E-F = 3+4+2+4 = 13. Critical path = A - B - D - F; project duration = 18 days. Activities C and E have a float of 5 days.",
        "Part B - PERT",
        "Note: the pessimistic value of activity B is missing in the syllabus printout; B = (2, 3, 4) is assumed here, and the predecessors assumed are A -> B, A -> C, (B, C) -> D. Change the values if your faculty gives different data.",
        "Paths: A-B-D = 13.67 days; A-C-D = 16.00 days. Critical path = A - C - D; expected project completion time Te = 16.00 days. Variance of critical path = 1.00 + 1.00 + 1.00 = 3.00; standard deviation = sqrt(3.00) = 1.73 days.",
        "Probability of completing within a deadline",
        "Example: the probability of completing the project within 18 days is about 87.6%."
      ],
      "tables": [
        {
          "heading": "Part A - CPM",
          "rows": [
            [
              "Activity",
              "Predecessor",
              "Duration (days)"
            ],
            [
              "A",
              "-",
              "3"
            ],
            [
              "B",
              "A",
              "5"
            ],
            [
              "C",
              "A",
              "4"
            ],
            [
              "D",
              "B",
              "6"
            ],
            [
              "E",
              "C",
              "2"
            ],
            [
              "F",
              "D, E",
              "4"
            ]
          ]
        },
        {
          "heading": "",
          "rows": [
            [
              "Act.",
              "Pred.",
              "Dur.",
              "EST",
              "EFT",
              "LST",
              "LFT",
              "Total float",
              "Critical?"
            ],
            [
              "A",
              "-",
              "3",
              "0",
              "3",
              "0",
              "3",
              "0",
              "Yes"
            ],
            [
              "B",
              "A",
              "5",
              "3",
              "8",
              "3",
              "8",
              "0",
              "Yes"
            ],
            [
              "C",
              "A",
              "4",
              "3",
              "7",
              "8",
              "12",
              "5",
              "No"
            ],
            [
              "D",
              "B",
              "6",
              "8",
              "14",
              "8",
              "14",
              "0",
              "Yes"
            ],
            [
              "E",
              "C",
              "2",
              "7",
              "9",
              "12",
              "14",
              "5",
              "No"
            ],
            [
              "F",
              "D, E",
              "4",
              "14",
              "18",
              "14",
              "18",
              "0",
              "Yes"
            ]
          ]
        },
        {
          "heading": "Part B - PERT",
          "rows": [
            [
              "Act.",
              "O",
              "M",
              "P",
              "Expected time te = (O+4M+P)/6",
              "Variance ((P-O)/6)^2",
              "Predecessor"
            ],
            [
              "A",
              "2",
              "4",
              "8",
              "4.33",
              "1.00",
              "-"
            ],
            [
              "B",
              "2",
              "3",
              "4",
              "3.00",
              "0.11",
              "A"
            ],
            [
              "C",
              "3",
              "5",
              "9",
              "5.33",
              "1.00",
              "A"
            ],
            [
              "D",
              "4",
              "6",
              "10",
              "6.33",
              "1.00",
              "B, C"
            ]
          ]
        },
        {
          "heading": "Probability of completing within a deadline",
          "rows": [
            [
              "Deadline D (days)",
              "Z = (D - Te) / sigma",
              "Probability P(T <= D)"
            ],
            [
              "14",
              "-1.15",
              "12.4%"
            ],
            [
              "16",
              "0.00",
              "50.0%"
            ],
            [
              "18",
              "1.15",
              "87.6%"
            ],
            [
              "20",
              "2.31",
              "99.0%"
            ]
          ]
        }
      ]
    },
    "conclusion": "CPM gave a critical path A-B-D-F with a duration of 18 days. PERT gave an expected completion time of 16.00 days with a standard deviation of 1.73 days and about 88% probability of completing within 18 days."
  },
  {
    "number": 68,
    "unitNumber": 5,
    "hours": 2,
    "sessionNumber": 41,
    "sessionNumbers": "41",
    "title": "Constructing a PERT/CPM Network",
    "description": "Construct a PERT/CPM network to estimate task durations, identify dependencies, and determine the critical path for accurate project scheduling.",
    "aim": "To construct a PERT/CPM network for a project, identify dependencies and determine the critical path.",
    "theory": "1. A network diagram shows the activities (nodes or arrows) and their dependencies. Two forms: Activity-on-Node (AON) and Activity-on-Arrow (AOA).\n2. Steps: list activities, define predecessors, estimate durations, draw the network, do forward and backward pass, find the float and critical path.\n3. Critical path = longest path from start to end; any delay in a critical activity delays the whole project. Non-critical activities have float.",
    "instructions": "1. Take the activities and predecessors from the table.\n2. Draw the AON network.\n3. Perform forward and backward pass.\n4. Mark the critical path.",
    "toolsUsed": "Draw.io / MS Excel",
    "toolType": "CPM",
    "externalTools": [
      {
        "name": "draw.io (diagrams.net)",
        "url": "https://app.diagrams.net/",
        "purpose": "UML, ER, Flowchart, DFD, Decision Tree & WBS diagrams"
      },
      {
        "name": "Google Sheets / MS Excel",
        "url": "https://sheets.google.com/",
        "purpose": "Classification tables, burndown, RTM, FP/LOC, Risk & Test matrices"
      },
      {
        "name": "Software Engineering Virtual Lab (IIT KGP)",
        "url": "https://se-iitkgp.vlabs.ac.in/",
        "purpose": "Official Virtual Lab experiments across SDLC, UML & testing"
      }
    ],
    "observationTemplate": {
      "notes": [
        "Critical path = P - Q - S - U = 4 + 3 + 5 + 3 = 15 days. Activities R and T have 1 day of float each, so they can be delayed by 1 day without affecting the project end date."
      ],
      "tables": [
        {
          "heading": "",
          "rows": [
            [
              "Activity",
              "Description",
              "Predecessor",
              "Duration (days)"
            ],
            [
              "P",
              "Requirement analysis",
              "-",
              "4"
            ],
            [
              "Q",
              "Database design",
              "P",
              "3"
            ],
            [
              "R",
              "UI design",
              "P",
              "6"
            ],
            [
              "S",
              "Backend coding",
              "Q",
              "5"
            ],
            [
              "T",
              "Frontend coding",
              "R",
              "1"
            ],
            [
              "U",
              "Integration and testing",
              "S, T",
              "3"
            ]
          ]
        },
        {
          "heading": "",
          "rows": [
            [
              "Act.",
              "Pred.",
              "Dur.",
              "EST",
              "EFT",
              "LST",
              "LFT",
              "Total float",
              "Critical?"
            ],
            [
              "P",
              "-",
              "4",
              "0",
              "4",
              "0",
              "4",
              "0",
              "Yes"
            ],
            [
              "Q",
              "P",
              "3",
              "4",
              "7",
              "4",
              "7",
              "0",
              "Yes"
            ],
            [
              "R",
              "P",
              "6",
              "4",
              "10",
              "5",
              "11",
              "1",
              "No"
            ],
            [
              "S",
              "Q",
              "5",
              "7",
              "12",
              "7",
              "12",
              "0",
              "Yes"
            ],
            [
              "T",
              "R",
              "1",
              "10",
              "11",
              "11",
              "12",
              "1",
              "No"
            ],
            [
              "U",
              "S, T",
              "3",
              "12",
              "15",
              "12",
              "15",
              "0",
              "Yes"
            ]
          ]
        }
      ]
    },
    "conclusion": "The network was constructed and the critical path P-Q-S-U (15 days) was identified. The manager should closely monitor the critical activities and can use the float of non-critical activities for resource levelling."
  },
  {
    "number": 69,
    "unitNumber": 5,
    "hours": 2,
    "sessionNumber": 43,
    "sessionNumbers": "43",
    "title": "Risk Identification and Probability-Impact Matrix",
    "description": "Identify project risks and use a probability-impact matrix to quantify and visually categorize them as high, medium, or low severity.",
    "aim": "To identify project risks of the Student Management System (SMS) project and classify them using a probability-impact matrix.",
    "theory": "1. Risk = an uncertain event that may harm the project. Risk categories (Pressman): project risks, technical risks and business risks.\n2. Risk exposure score = Probability (1-5) x Impact (1-5). Severity levels used here: High 15-25, Medium 6-12, Low 1-5.\n3. The probability-impact matrix shows each risk in a grid so that the team can focus on the high-severity risks first.",
    "instructions": "1. Identify the risks by brainstorming and checklists.\n2. Rate probability and impact on a 1-5 scale.\n3. Calculate the score and severity.\n4. Plot the risks on the matrix.",
    "toolsUsed": "MS Excel",
    "toolType": "MATRIX",
    "externalTools": [
      {
        "name": "Google Sheets / MS Excel",
        "url": "https://sheets.google.com/",
        "purpose": "Classification tables, burndown, RTM, FP/LOC, Risk & Test matrices"
      },
      {
        "name": "Software Engineering Virtual Lab (IIT KGP)",
        "url": "https://se-iitkgp.vlabs.ac.in/",
        "purpose": "Official Virtual Lab experiments across SDLC, UML & testing"
      }
    ],
    "observationTemplate": {
      "notes": [
        "Probability-Impact Matrix (score, level: H/M/L, risks plotted)",
        "Priority order: R1 (16, High), R4 (12), R2 (10), R3 (9), R5 (8), R6 (2). R2 has a low probability but a catastrophic impact (5), so it is monitored closely even though its severity is Medium."
      ],
      "tables": [
        {
          "heading": "",
          "rows": [
            [
              "ID",
              "Risk",
              "Category",
              "P",
              "I",
              "Score",
              "Severity"
            ],
            [
              "R1",
              "Requirements change frequently",
              "Project",
              "4",
              "4",
              "16",
              "High"
            ],
            [
              "R2",
              "Data security breach",
              "Technical",
              "2",
              "5",
              "10",
              "Medium"
            ],
            [
              "R3",
              "Key staff leave the team",
              "People",
              "3",
              "3",
              "9",
              "Medium"
            ],
            [
              "R4",
              "Schedule delay due to underestimation",
              "Project",
              "4",
              "3",
              "12",
              "Medium"
            ],
            [
              "R5",
              "Server / hardware failure",
              "Technical",
              "2",
              "4",
              "8",
              "Medium"
            ],
            [
              "R6",
              "Third-party tool licence problem",
              "Business",
              "1",
              "2",
              "2",
              "Low"
            ]
          ]
        },
        {
          "heading": "Probability-Impact Matrix (score, level: H/M/L, risks plotted)",
          "rows": [
            [
              "",
              "P = 1 Rare",
              "P = 2 Unlikely",
              "P = 3 Possible",
              "P = 4 Likely",
              "P = 5 Almost certain"
            ],
            [
              "Impact 5",
              "5 (L)",
              "10 (M) / R2",
              "15 (H)",
              "20 (H)",
              "25 (H)"
            ],
            [
              "Impact 4",
              "4 (L)",
              "8 (M) / R5",
              "12 (M)",
              "16 (H) / R1",
              "20 (H)"
            ],
            [
              "Impact 3",
              "3 (L)",
              "6 (M)",
              "9 (M) / R3",
              "12 (M) / R4",
              "15 (H)"
            ],
            [
              "Impact 2",
              "2 (L) / R6",
              "4 (L)",
              "6 (M)",
              "8 (M)",
              "10 (M)"
            ],
            [
              "Impact 1",
              "1 (L)",
              "2 (L)",
              "3 (L)",
              "4 (L)",
              "5 (L)"
            ]
          ]
        }
      ]
    },
    "conclusion": "The matrix shows that \"requirements change\" is the only high-severity risk. The team should prepare mitigation plans first for R1 and keep the other risks under monitoring."
  },
  {
    "number": 70,
    "unitNumber": 5,
    "hours": 2,
    "sessionNumber": 42,
    "sessionNumbers": "42",
    "title": "Project Risks of a Student Management System and Their Categories",
    "description": "A university is developing a Student Management System. Identify any five project risks involved in the development of this system and classify them into appropriate risk categories.",
    "aim": "To identify five risks involved in the development of a Student Management System for a university and classify them into risk categories.",
    "theory": "1. Pressman classifies risks as Project risks (budget, schedule, staff, requirements), Technical risks (design, implementation, interface, technology) and Business risks (market, strategy, management support, funding).\n2. Another view: known risks, predictable risks and unpredictable risks.\n3. Classification helps in assigning the right owner and mitigation strategy.",
    "instructions": "1. Brainstorm the risks with the project team.\n2. Write the cause and effect of each risk.\n3. Classify each risk and suggest a first response.",
    "toolsUsed": "MS Word / MS Excel",
    "toolType": "MATRIX",
    "externalTools": [
      {
        "name": "Google Sheets / MS Excel",
        "url": "https://sheets.google.com/",
        "purpose": "Classification tables, burndown, RTM, FP/LOC, Risk & Test matrices"
      },
      {
        "name": "Google Docs / MS Word",
        "url": "https://docs.google.com/",
        "purpose": "IEEE SRS, case studies, reports, RMMM & checklists"
      },
      {
        "name": "Software Engineering Virtual Lab (IIT KGP)",
        "url": "https://se-iitkgp.vlabs.ac.in/",
        "purpose": "Official Virtual Lab experiments across SDLC, UML & testing"
      }
    ],
    "observationTemplate": {
      "notes": [
        "(Any five of the risks above may be submitted; six are listed for choice.)"
      ],
      "tables": [
        {
          "heading": "",
          "rows": [
            [
              "No.",
              "Risk",
              "Category",
              "Reason for the category",
              "Possible consequence",
              "First response"
            ],
            [
              "1",
              "Requirements change frequently as faculty and administration add new rules",
              "Project risk (requirements)",
              "Affects scope and schedule of the project",
              "Rework, delay",
              "Change control, prototype"
            ],
            [
              "2",
              "Key developers leave the project",
              "Project risk (staffing)",
              "Affects resources",
              "Delay, knowledge loss",
              "Documentation, backup person"
            ],
            [
              "3",
              "Integration with the existing university database/legacy software is difficult",
              "Technical risk (interface)",
              "Concerns technology and interfaces",
              "Defects, delay",
              "Early integration prototype"
            ],
            [
              "4",
              "Data loss or security breach of student records",
              "Technical risk (security)",
              "Concerns the design and implementation of the system",
              "Legal and reputation damage",
              "Security design, backup"
            ],
            [
              "5",
              "University funding is reduced / management loses interest",
              "Business risk",
              "Concerns funding and sponsor support",
              "Project cancelled or reduced",
              "Phased delivery, stakeholder meetings"
            ],
            [
              "6",
              "Faculty and staff resist using the new system",
              "Business (organisational) risk",
              "Concerns user acceptance",
              "System not used",
              "Training, user involvement"
            ]
          ]
        }
      ]
    },
    "conclusion": "Risks of the SMS project were identified and classified into project, technical and business risks, which helps to select suitable owners and mitigation strategies."
  },
  {
    "number": 71,
    "unitNumber": 5,
    "hours": 2,
    "sessionNumber": 43,
    "sessionNumbers": "43",
    "title": "Risk Prioritization Using Probability-Impact Analysis",
    "description": "Given three risks in a Student Management System - Requirement changes, Data security breach, Staff turnover - explain how these risks can be prioritized using probability-impact analysis.",
    "aim": "To prioritise the risks \"Requirement changes\", \"Data security breach\" and \"Staff turnover\" using probability-impact analysis.",
    "theory": "1. Probability-impact analysis assigns each risk a probability (likelihood) and an impact (consequence) and multiplies them to get the risk exposure.\n2. Risks are ranked by exposure; ties are broken by the higher impact because high-impact events are harder to recover from.\n3. The result decides which risks need a detailed mitigation plan (RMMM) and which are only monitored.",
    "instructions": "1. Estimate probability and impact on a 1-5 scale with the team.\n2. Calculate exposure = P x I.\n3. Classify using the thresholds (High >= 15, Medium 6-12, Low <= 5).\n4. Rank and decide the response.",
    "toolsUsed": "MS Word / MS Excel",
    "toolType": "MATRIX",
    "externalTools": [
      {
        "name": "Google Sheets / MS Excel",
        "url": "https://sheets.google.com/",
        "purpose": "Classification tables, burndown, RTM, FP/LOC, Risk & Test matrices"
      },
      {
        "name": "Google Docs / MS Word",
        "url": "https://docs.google.com/",
        "purpose": "IEEE SRS, case studies, reports, RMMM & checklists"
      },
      {
        "name": "Software Engineering Virtual Lab (IIT KGP)",
        "url": "https://se-iitkgp.vlabs.ac.in/",
        "purpose": "Official Virtual Lab experiments across SDLC, UML & testing"
      }
    ],
    "observationTemplate": {
      "notes": [
        "Interpretation",
        "Requirement changes are the top priority: use change-control board, prototype and iterative delivery.",
        "Data security breach ranks second, but since its impact is catastrophic it must have strong preventive controls (encryption, access control, backups) and a response plan.",
        "Staff turnover ranks third: use documentation, pair programming and cross-training; monitor monthly."
      ],
      "tables": [
        {
          "heading": "",
          "rows": [
            [
              "Risk",
              "Probability (1-5)",
              "Reason",
              "Impact (1-5)",
              "Reason",
              "Exposure",
              "Level",
              "Rank"
            ],
            [
              "Requirement changes",
              "4 (Likely)",
              "Rules of the university change every session; users add requests",
              "4 (Major)",
              "Rework of design and code; delay of 3-4 weeks",
              "16",
              "High",
              "1"
            ],
            [
              "Data security breach",
              "2 (Unlikely)",
              "Security controls planned; internal system",
              "5 (Catastrophic)",
              "Leak of personal and marks data; legal and reputation loss",
              "10",
              "Medium",
              "2"
            ],
            [
              "Staff turnover",
              "3 (Possible)",
              "Students/trainees may leave after the term",
              "3 (Moderate)",
              "Loss of knowledge, some delay",
              "9",
              "Medium",
              "3"
            ]
          ]
        }
      ]
    },
    "conclusion": "Probability-impact analysis produced a ranked list - Requirement changes (16), Data security breach (10) and Staff turnover (9) - so that the limited management effort is first spent on the most serious risks."
  },
  {
    "number": 72,
    "unitNumber": 5,
    "hours": 2,
    "sessionNumber": 44,
    "sessionNumbers": "44",
    "title": "Structured QA Checklist for Project Development Steps",
    "description": "Design a structured QA checklist to systematically verify that each project development step meets quality standards and is properly documented.",
    "aim": "To design a phase-wise Quality Assurance (QA) checklist for a software project.",
    "theory": "1. Quality Assurance is the set of planned and systematic activities that give confidence that the process and product meet the quality requirements (ISO 9001, CMMI).\n2. A QA checklist lists the questions or criteria to be checked at the end of every phase together with the evidence/document.\n3. Reviews using checklists are cheap and effective in finding defects early.",
    "instructions": "1. List the phases.\n2. Write checkpoints with the expected evidence.\n3. Review and tick (Yes/No/NA) at the end of each phase.",
    "toolsUsed": "MS Word / MS Excel",
    "toolType": "MATRIX",
    "externalTools": [
      {
        "name": "Google Sheets / MS Excel",
        "url": "https://sheets.google.com/",
        "purpose": "Classification tables, burndown, RTM, FP/LOC, Risk & Test matrices"
      },
      {
        "name": "Google Docs / MS Word",
        "url": "https://docs.google.com/",
        "purpose": "IEEE SRS, case studies, reports, RMMM & checklists"
      },
      {
        "name": "Software Engineering Virtual Lab (IIT KGP)",
        "url": "https://se-iitkgp.vlabs.ac.in/",
        "purpose": "Official Virtual Lab experiments across SDLC, UML & testing"
      }
    ],
    "observationTemplate": {
      "notes": [],
      "tables": [
        {
          "heading": "",
          "rows": [
            [
              "Phase",
              "QA checkpoint",
              "Evidence / document",
              "Yes / No / NA"
            ],
            [
              "Planning",
              "Project plan, schedule and estimation approved",
              "Project plan",
              ""
            ],
            [
              "Planning",
              "Risk register created and reviewed",
              "Risk register",
              ""
            ],
            [
              "Requirements",
              "SRS is complete, consistent and signed by the customer",
              "SRS, review record",
              ""
            ],
            [
              "Requirements",
              "Requirements are traceable (RTM)",
              "RTM",
              ""
            ],
            [
              "Design",
              "Design covers all requirements; reviewed",
              "SDD, review record",
              ""
            ],
            [
              "Design",
              "Coding standard and naming rules defined",
              "Standards document",
              ""
            ],
            [
              "Coding",
              "Code follows standards; peer-reviewed",
              "Review checklist",
              ""
            ],
            [
              "Coding",
              "Unit tests written and passed",
              "Unit test report",
              ""
            ],
            [
              "Testing",
              "Test plan and test cases reviewed",
              "Test cases",
              ""
            ],
            [
              "Testing",
              "No open critical/major defects before release",
              "Defect report",
              ""
            ],
            [
              "Deployment",
              "Installation and user manual prepared; backup taken",
              "Manual, checklist",
              ""
            ],
            [
              "Maintenance",
              "Change requests recorded, approved and tested",
              "Change log",
              ""
            ],
            [
              "All phases",
              "All documents version-controlled and baselined",
              "Repository log",
              ""
            ],
            [
              "All phases",
              "Metrics collected (defects, effort, schedule variance)",
              "Metrics sheet",
              ""
            ]
          ]
        }
      ]
    },
    "conclusion": "The QA checklist helps the team to verify every phase systematically and keep proper documentation, which supports quality standards such as ISO 9001 and CMMI."
  },
  {
    "number": 73,
    "unitNumber": 5,
    "hours": 2,
    "sessionNumber": 43,
    "sessionNumbers": "43",
    "title": "RMMM Plan for \"Data Loss Due to System Failure\"",
    "description": "Prepare a brief RMMM (Risk Mitigation, Monitoring, and Management) Plan for the risk \"data loss due to system failure\" in a Student Management System.",
    "aim": "To prepare a Risk Mitigation, Monitoring and Management (RMMM) plan for the risk \"data loss due to system failure\" in the Student Management System (SMS).",
    "theory": "1. RMMM plan documents how a risk will be avoided (mitigation), tracked (monitoring) and handled if it occurs (management/contingency).\n2. Mitigation reduces the probability or impact; monitoring watches risk indicators; management is the contingency plan used after the risk occurs.\n3. It is often written as a Risk Information Sheet (RIS).",
    "instructions": "1. Describe the risk with probability, impact and exposure.\n2. Plan mitigation activities.\n3. Define the monitoring indicators and frequency.\n4. Define the contingency plan and the owner.",
    "toolsUsed": "MS Word / MS Excel",
    "toolType": "REPORT",
    "externalTools": [
      {
        "name": "Google Sheets / MS Excel",
        "url": "https://sheets.google.com/",
        "purpose": "Classification tables, burndown, RTM, FP/LOC, Risk & Test matrices"
      },
      {
        "name": "Google Docs / MS Word",
        "url": "https://docs.google.com/",
        "purpose": "IEEE SRS, case studies, reports, RMMM & checklists"
      },
      {
        "name": "Software Engineering Virtual Lab (IIT KGP)",
        "url": "https://se-iitkgp.vlabs.ac.in/",
        "purpose": "Official Virtual Lab experiments across SDLC, UML & testing"
      }
    ],
    "observationTemplate": {
      "notes": [],
      "tables": [
        {
          "heading": "",
          "rows": [
            [
              "Item",
              "Details"
            ],
            [
              "Risk ID / Name",
              "R-07: Data loss due to system failure (disk crash, power failure, server crash, corruption)"
            ],
            [
              "Category",
              "Technical risk"
            ],
            [
              "Probability / Impact",
              "2 (Unlikely) / 5 (Catastrophic) - exposure 10 (Medium; monitored closely)"
            ],
            [
              "Description",
              "Failure of the database server may destroy student records, marks and fee data that cannot be recreated easily."
            ],
            [
              "Mitigation (prevention)",
              "1. Daily full and hourly incremental backups to a separate server and off-site/cloud storage. / 2. RAID storage and database replication to a standby server. / 3. UPS and generator to avoid power failure. / 4. Use transactions (ACID) and database integrity checks. / 5. Restrict direct access to the production database."
            ],
            [
              "Monitoring",
              "1. Daily check of backup logs and success status. / 2. Monthly restore test of a backup. / 3. Monitor disk health (SMART), free space and replication lag with alerts. / 4. Review of incidents in the weekly project meeting. / Indicators: backup failed, disk errors, replication lag > 5 min."
            ],
            [
              "Management (contingency)",
              "1. Switch to the standby server and inform users. / 2. Restore the last backup and apply the incremental backups / transaction logs. / 3. Re-enter data that is missing from paper/e-mail records. / 4. Document the incident and update the plan. / Targets: RPO 1 hour; RTO 4 hours."
            ],
            [
              "Owner / Review",
              "Database administrator / reviewed every month"
            ]
          ]
        }
      ]
    },
    "conclusion": "The RMMM plan defines how the data loss risk will be reduced, tracked and handled so that student data can be recovered quickly if a system failure occurs."
  },
  {
    "number": 74,
    "unitNumber": 5,
    "hours": 2,
    "sessionNumber": 44,
    "sessionNumbers": "44",
    "title": "Role of Verification and Validation (V&V) in a Student Management System",
    "description": "Explain the role of Verification and Validation (V&V) in ensuring the quality of a Student Management System. Provide suitable examples.",
    "aim": "To explain the role of Verification and Validation in ensuring the quality of the Student Management System (SMS) with suitable examples.",
    "theory": "1. Verification asks \"Are we building the product right?\" - checks that each phase output conforms to its specification (reviews, inspections, walkthroughs, static analysis).\n2. Validation asks \"Are we building the right product?\" - checks that the final product meets the user needs (testing, prototype demonstration, user acceptance testing).\n3. V&V together detect defects early and reduce the cost of correction; they are shown in the V-model.",
    "instructions": "1. Prepare a comparison of Verification and Validation.\n2. Apply them to each phase of the SMS with examples.",
    "toolsUsed": "MS Word / MS Excel",
    "toolType": "MATRIX",
    "externalTools": [
      {
        "name": "Google Sheets / MS Excel",
        "url": "https://sheets.google.com/",
        "purpose": "Classification tables, burndown, RTM, FP/LOC, Risk & Test matrices"
      },
      {
        "name": "Google Docs / MS Word",
        "url": "https://docs.google.com/",
        "purpose": "IEEE SRS, case studies, reports, RMMM & checklists"
      },
      {
        "name": "Software Engineering Virtual Lab (IIT KGP)",
        "url": "https://se-iitkgp.vlabs.ac.in/",
        "purpose": "Official Virtual Lab experiments across SDLC, UML & testing"
      }
    ],
    "observationTemplate": {
      "notes": [
        "Examples in the Student Management System"
      ],
      "tables": [
        {
          "heading": "",
          "rows": [
            [
              "Point",
              "Verification",
              "Validation"
            ],
            [
              "Question",
              "Are we building the product right?",
              "Are we building the right product?"
            ],
            [
              "Based on",
              "Specification and standards",
              "User needs and expectations"
            ],
            [
              "Activities",
              "Reviews, walkthroughs, inspections, static analysis",
              "Testing, prototype demo, user acceptance test"
            ],
            [
              "Executes code?",
              "No (static)",
              "Yes (dynamic), mostly"
            ],
            [
              "Performed by",
              "Developers, QA team, peers",
              "Testers, customer/users"
            ],
            [
              "Time",
              "During every phase",
              "Mostly after the code/prototype is available"
            ]
          ]
        },
        {
          "heading": "Examples in the Student Management System",
          "rows": [
            [
              "Phase",
              "Verification example",
              "Validation example"
            ],
            [
              "Requirements",
              "Inspect the SRS for ambiguity and completeness (e.g., \"fast response\" changed to \"within 2 s\")",
              "Show the prototype of the attendance screen to faculty to confirm it matches their need"
            ],
            [
              "Design",
              "Walkthrough to check that the class diagram covers every functional requirement via the RTM",
              "Architecture review with the administrator to confirm the design supports 10,000 students"
            ],
            [
              "Coding",
              "Code review and static analysis for coding standard (e.g., SonarLint)",
              "Unit test execution of the attendance percentage function"
            ],
            [
              "Testing",
              "Review of test cases against requirements",
              "System test and user acceptance test: office staff generates the result of a class and compares it with the manual result"
            ],
            [
              "Deployment",
              "Check of the installation checklist",
              "Pilot run in one department with real users and feedback"
            ]
          ]
        }
      ]
    },
    "conclusion": "Verification ensures that the SMS is built correctly according to its specifications, while validation ensures that it satisfies the real needs of its users. Both are required for a quality product."
  },
  {
    "number": 75,
    "unitNumber": 5,
    "hours": 2,
    "sessionNumber": 44,
    "sessionNumbers": "44",
    "title": "Review-Based Verification & Validation of Software Documents",
    "description": "Conduct a review-based Verification & Validation process to ensure software documents are correct, complete, consistent, and aligned with user requirements.",
    "aim": "To conduct a formal review (inspection) of software documents (SRS and design) and record the findings to ensure they are correct, complete, consistent and aligned with user requirements.",
    "theory": "1. A review is a static technique in which people examine a document to find defects. Types: informal review, walkthrough, technical review and formal inspection (Fagan).\n2. Formal inspection steps: planning, overview, individual preparation, inspection meeting, rework, follow-up. Roles: author, moderator, reviewer(s), recorder.\n3. Document review criteria: correctness, completeness, consistency, clarity, traceability and testability.",
    "instructions": "1. Select the document (SRS of SMS) and assign roles to team members.\n2. Each reviewer reads the document individually using the checklist.\n3. Hold the review meeting and record the defects in the review log.\n4. The author corrects the defects and the moderator verifies the corrections.\n5. Approve the document and baseline it.",
    "toolsUsed": "MS Word / MS Excel",
    "toolType": "MATRIX",
    "externalTools": [
      {
        "name": "Google Sheets / MS Excel",
        "url": "https://sheets.google.com/",
        "purpose": "Classification tables, burndown, RTM, FP/LOC, Risk & Test matrices"
      },
      {
        "name": "Google Docs / MS Word",
        "url": "https://docs.google.com/",
        "purpose": "IEEE SRS, case studies, reports, RMMM & checklists"
      },
      {
        "name": "Software Engineering Virtual Lab (IIT KGP)",
        "url": "https://se-iitkgp.vlabs.ac.in/",
        "purpose": "Official Virtual Lab experiments across SDLC, UML & testing"
      }
    ],
    "observationTemplate": {
      "notes": [
        "Review Details",
        "Review Checklist",
        "Review Log",
        "Result: 4 defects found, 4 corrected and verified by the moderator; the document is approved and baselined as SRS v1.1. Validation: the user representative signed the SRS as meeting the requirements."
      ],
      "tables": [
        {
          "heading": "Review Details",
          "rows": [
            [
              "Item",
              "Details"
            ],
            [
              "Document",
              "SRS - Student Management System v1.0"
            ],
            [
              "Author / Moderator",
              "Student A / Student B"
            ],
            [
              "Reviewers / Recorder",
              "Student C, Student D / Student E"
            ],
            [
              "Date / Duration",
              "__-__-____ / 1 hour"
            ]
          ]
        },
        {
          "heading": "Review Checklist",
          "rows": [
            [
              "Criterion",
              "Question",
              "Result"
            ],
            [
              "Correctness",
              "Do the requirements match what the users stated in the interviews?",
              "Yes"
            ],
            [
              "Completeness",
              "Are all modules, user classes and interfaces covered; no TBD?",
              "No - report module missing details"
            ],
            [
              "Consistency",
              "Do requirements conflict with each other or with the design?",
              "No conflict"
            ],
            [
              "Clarity",
              "Is each requirement unambiguous?",
              "No - 2 vague statements"
            ],
            [
              "Traceability",
              "Is each requirement linked to a source and test case?",
              "Yes"
            ],
            [
              "Alignment with user need",
              "Does the user representative confirm the requirements?",
              "Yes, with comments"
            ]
          ]
        },
        {
          "heading": "Review Log",
          "rows": [
            [
              "Defect ID",
              "Location",
              "Defect description",
              "Type",
              "Severity",
              "Action / Status"
            ],
            [
              "D-01",
              "Sec 3.3",
              "NFR \"system should be fast\" is not measurable",
              "Ambiguity",
              "Major",
              "Changed to \"page load within 2 s\" - Closed"
            ],
            [
              "D-02",
              "FR-9",
              "Grade calculation rule not specified",
              "Incomplete",
              "Major",
              "Grade table added - Closed"
            ],
            [
              "D-03",
              "FR-7 / NFR-3",
              "Attendance shortage limit given as 75% in one place and 70% in another",
              "Inconsistency",
              "Major",
              "Corrected to 75% - Closed"
            ],
            [
              "D-04",
              "Sec 2.2",
              "Spelling errors in module names",
              "Minor",
              "Minor",
              "Corrected - Closed"
            ]
          ]
        }
      ]
    },
    "conclusion": "The review-based V&V found and corrected defects in the SRS before design and coding began, so that the document became correct, complete, consistent and aligned with the user requirements."
  }
];
