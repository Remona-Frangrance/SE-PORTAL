export const UNITS_DATA = [
  {
    "number": 1,
    "title": "Introduction to Software Engineering",
    "hours": 18,
    "weightagePct": 20,
    "coCode": "CO1",
    "description": "Software concepts, characteristics, types, application domains, software engineering definition, process & crisis, software myths, quality attributes, SDLC overview, umbrella activities, Waterfall, Incremental, Spiral, Prototyping, Agility, ASD, DSDM, Scrum & Agile PM tools."
  },
  {
    "number": 2,
    "title": "Requirements Analysis and Software Requirements Specification",
    "hours": 18,
    "weightagePct": 20,
    "coCode": "CO2",
    "description": "Requirement Engineering process, elicitation techniques (document study, interview, questionnaire, observation, record review, task analysis), decision trees & tables, MoSCoW prioritization, functional/non-functional/constraints/interfaces, IEEE SRS format, validation/verification/RTM, Entity-Relationship diagram."
  },
  {
    "number": 3,
    "title": "Software Design and Object Modeling using UML",
    "hours": 18,
    "weightagePct": 25,
    "coCode": "CO3",
    "description": "Design concepts (abstraction, modularity, architecture, patterns, information hiding, refinement), coupling & cohesion, function-oriented vs OO design, architectural styles (Layered, MVC, Client-Server, Microservices), component & UI design, secure & scalable design, UML Use Case, Class, Activity, State Chart and Sequence diagrams."
  },
  {
    "number": 4,
    "title": "Software Development and Software Testing",
    "hours": 18,
    "weightagePct": 20,
    "coCode": "CO4",
    "description": "OOAD methodology & OOD goodness criteria, coding standards & code reviews, software documentation, testing fundamentals, Black-Box (EP, BVA), White-Box (statement/branch coverage, cyclomatic complexity), unit/integration/system/OO/web/mobile testing, Selenium IDE, WinRunner, LoadRunner/JMeter, structured bug reports."
  },
  {
    "number": 5,
    "title": "Project Management and Risk Analysis",
    "hours": 18,
    "weightagePct": 15,
    "coCode": "CO5",
    "description": "Project management basics, W5HH principle, Work Breakdown Structure (WBS), scheduling, LOC & Function Point cost estimation, COCOMO, Gantt charts & progress tracking, PERT/CPM critical path & probability, risk identification/projection/refinement/P-I matrix, RMMM plan, V&V, ISO 9001 & CMMI standards."
  }
] as const;

export const SESSIONS_DATA = [
  {
    "number": 1,
    "unitNumber": 1,
    "title": "Software Concepts, Characteristics, Types & Application Domains",
    "coCode": "CO1",
    "overview": "Methodology: Phone-first, concept-second: faculty starts from the apps already on students' screens, so definitions are discovered, not dictated. Sorting Hat game turns classification into a team contest; the pitch wall launches the semester-long personal mini-project.\n\nStudent participation: Students classify real software on the floor map, build concept map and Excel list, and pitch a unique project idea.",
    "objectives": "Master Software Concepts, Characteristics, Types & Application Domains (CO1). Deliverable: Concept map + Excel list of 15 software (P1, P2) and one approved unique mini-project idea.",
    "topics": [
      {
        "position": 1,
        "title": "Software Concepts, Characteristics, Types & Application Domains",
        "detail": "Software Concepts, Characteristics, Types & Application Domains"
      }
    ],
    "micro": {
      "methodology": "Methodology: Phone-first, concept-second: faculty starts from the apps already on students' screens, so definitions are discovered, not dictated. Sorting Hat game turns classification into a team contest; the pitch wall launches the semester-long personal mini-project.\n\nStudent participation: Students classify real software on the floor map, build concept map and Excel list, and pitch a unique project idea.",
      "durationMins": 120,
      "activities": "",
      "alaMapping": "ATP 3, ATP 1, ALA 1, ATP 2, SP - Quiz, ATP 6",
      "assessment": "",
      "outcomes": "Concept map + Excel list of 15 software (P1, P2) and one approved unique mini-project idea.",
      "homework": "",
      "resources": "Canva, PowerPoint, MS Excel, Wayground poll, sticky notes, printed picture cards.",
      "hookText": "Phone Detective - count and classify the apps on your own screen.",
      "gameDetails": "Team badges (Tech Lead / Debug Hero) and a live leaderboard kept for the whole semester.",
      "realLifeExamples": "UPI, CoWIN, DigiLocker, ISRO flight software, ABS firmware, Tally, ChatGPT.",
      "toolsProps": "Canva, PowerPoint, MS Excel, Wayground poll, sticky notes, printed picture cards.",
      "innovationTouch": "Personal mini-project wall: every student owns a unique idea from day one - ownership drives attendance and satisfaction.",
      "studentParticipation": "Software Sorting Hat: 20 picture cards, 5 teams, floor concept-map; challenge-and-defend round with faculty as referee.",
      "tpaAtp7mMap": "ATP 3, ATP 1, ALA 1, ATP 2, SP - Quiz, ATP 6",
      "planItems": []
    }
  },
  {
    "number": 2,
    "unitNumber": 1,
    "title": "Software Engineering: Definition, Software Process & Software Crisis",
    "coCode": "CO1",
    "overview": "Methodology: Failure-first: students learn why SE exists by walking through famous disasters before any definition. Gallery walk + courtroom role-play keeps the whole class moving and arguing with evidence.\n\nStudent participation: Students rotate through case posters, write root causes, debate in Crisis Court and document one case in Word.",
    "objectives": "Master Software Engineering: Definition, Software Process & Software Crisis (CO1). Deliverable: 1-page software-crisis case study (P3) + exit-ticket card.",
    "topics": [
      {
        "position": 1,
        "title": "Software Engineering: Definition, Software Process & Software Crisis",
        "detail": "Software Engineering: Definition, Software Process & Software Crisis"
      }
    ],
    "micro": {
      "methodology": "Methodology: Failure-first: students learn why SE exists by walking through famous disasters before any definition. Gallery walk + courtroom role-play keeps the whole class moving and arguing with evidence.\n\nStudent participation: Students rotate through case posters, write root causes, debate in Crisis Court and document one case in Word.",
      "durationMins": 120,
      "activities": "",
      "alaMapping": "ATP 6",
      "assessment": "",
      "outcomes": "1-page software-crisis case study (P3) + exit-ticket card.",
      "homework": "",
      "resources": "A3 posters, sticky notes, coloured vote cards, MS Word.",
      "hookText": "Bridge vs App Debate - why do apps fail more visibly than bridges?",
      "gameDetails": "Crisis Court role-play with coloured voting cards; best argument gets the 'Chief Justice' title.",
      "realLifeExamples": "Ariane-5, Y2K, Knight Capital, Therac-25, Boeing 737 MAX, CrowdStrike 2024 outage, IRCTC Tatkal crash.",
      "toolsProps": "A3 posters, sticky notes, coloured vote cards, MS Word.",
      "innovationTouch": "Students judge real failures like engineers - dramatic, memorable and linked directly to why the subject matters.",
      "studentParticipation": "Software Crisis Museum: 6 posters, 4-minute rotations, sticky-note root-cause mapping.",
      "tpaAtp7mMap": "ATP 6",
      "planItems": []
    }
  },
  {
    "number": 3,
    "unitNumber": 1,
    "title": "Software Myths & Software Quality Attributes",
    "coCode": "CO1",
    "overview": "Methodology: Challenge-and-reveal: buzzer round exposes students' own misconceptions, Myth Busters skit makes them teach each other, then attributes are linked to apps they know.\n\nStudent participation: Students vote, perform skits, draw quality radars and analyse a failure case in Word.",
    "objectives": "Master Software Myths & Software Quality Attributes (CO1). Deliverable: Failure-analysis document (P4) with myths tagged + radar chart of a favourite app.",
    "topics": [
      {
        "position": 1,
        "title": "Software Myths & Software Quality Attributes",
        "detail": "Software Myths & Software Quality Attributes"
      }
    ],
    "micro": {
      "methodology": "Methodology: Challenge-and-reveal: buzzer round exposes students' own misconceptions, Myth Busters skit makes them teach each other, then attributes are linked to apps they know.\n\nStudent participation: Students vote, perform skits, draw quality radars and analyse a failure case in Word.",
      "durationMins": 120,
      "activities": "",
      "alaMapping": "ATP 3, ATP 1, SP - Quiz, ATP 6, ALA 1",
      "assessment": "",
      "outcomes": "Failure-analysis document (P4) with myths tagged + radar chart of a favourite app.",
      "homework": "",
      "resources": "Green/red cards, Wayground quiz, A4 radar templates, MS Word.",
      "hookText": "Fact-or-Fiction buzzers with green/red cards.",
      "gameDetails": "Quality Radar duel: compare apps on 7 axes with a neighbour and defend scores.",
      "realLifeExamples": "Brooks' law (adding people to late project), Mythical man-month, UPI reliability, Instagram usability, WhatsApp security.",
      "toolsProps": "Green/red cards, Wayground quiz, A4 radar templates, MS Word.",
      "innovationTouch": "Students become news anchors and debunk myths - fun, performative, and the learning sticks.",
      "studentParticipation": "Myth Busters Show - a news-channel style skit round with audience scoring.",
      "tpaAtp7mMap": "ATP 3, ATP 1, SP - Quiz, ATP 6, ALA 1",
      "planItems": []
    }
  },
  {
    "number": 4,
    "unitNumber": 1,
    "title": "Software Development Life Cycle (SDLC) Overview",
    "coCode": "CO1",
    "overview": "Methodology: Analogy-to-engineering: a wedding plan makes the six phases instantly familiar, then the same phases are applied to the running 'Smart Campus' case.\n\nStudent participation: Students match artefacts to phases in a relay, draw the SDLC visual and apply it to their own idea.",
    "objectives": "Master Software Development Life Cycle (SDLC) Overview (CO1). Deliverable: SDLC visual diagram (P5) with input/output labels.",
    "topics": [
      {
        "position": 1,
        "title": "Software Development Life Cycle (SDLC) Overview",
        "detail": "Software Development Life Cycle (SDLC) Overview"
      }
    ],
    "micro": {
      "methodology": "Methodology: Analogy-to-engineering: a wedding plan makes the six phases instantly familiar, then the same phases are applied to the running 'Smart Campus' case.\n\nStudent participation: Students match artefacts to phases in a relay, draw the SDLC visual and apply it to their own idea.",
      "durationMins": 120,
      "activities": "",
      "alaMapping": "ALA 1, ATP 6",
      "assessment": "",
      "outcomes": "SDLC visual diagram (P5) with input/output labels.",
      "homework": "",
      "resources": "Draw.io, Lucidchart, Canva, Miro, printed phase/artefact cards.",
      "hookText": "Wedding Planning SDLC - map wedding stages to software phases.",
      "gameDetails": "Phase Pitch - one-line prediction for the mini-project, voted 'most realistic'.",
      "realLifeExamples": "Wedding planning, Smart Campus fee receipt, IRCTC e-ticket flow, Swiggy order lifecycle.",
      "toolsProps": "Draw.io, Lucidchart, Canva, Miro, printed phase/artefact cards.",
      "innovationTouch": "Every team owns one phase - active physical movement keeps energy high in a theory-heavy topic.",
      "studentParticipation": "SDLC Relay Race: artefact cards matched to phase cards under time pressure.",
      "tpaAtp7mMap": "ALA 1, ATP 6",
      "planItems": []
    }
  },
  {
    "number": 5,
    "unitNumber": 1,
    "title": "Umbrella Activities: SQA, Documentation, Project, Configuration & Risk Management",
    "coCode": "CO1",
    "overview": "Methodology: Prop-led demonstration: a physical umbrella + live Git demo give 'cross-cutting' a concrete meaning. Escape-room tasks force students to choose the right umbrella activity under time pressure.\n\nStudent participation: Students solve the escape-room envelopes, make SQA/risk tables and create their first GitHub repo.",
    "objectives": "Master Umbrella Activities: SQA, Documentation, Project, Configuration & Risk Management (CO1). Deliverable: SQA + risk tables (P10) and a GitHub repository link.",
    "topics": [
      {
        "position": 1,
        "title": "Umbrella Activities: SQA, Documentation, Project, Configuration & Risk Management",
        "detail": "Umbrella Activities: SQA, Documentation, Project, Configuration & Risk Management"
      }
    ],
    "micro": {
      "methodology": "Methodology: Prop-led demonstration: a physical umbrella + live Git demo give 'cross-cutting' a concrete meaning. Escape-room tasks force students to choose the right umbrella activity under time pressure.\n\nStudent participation: Students solve the escape-room envelopes, make SQA/risk tables and create their first GitHub repo.",
      "durationMins": 120,
      "activities": "",
      "alaMapping": "ATP 3, ATP 1, ATP 2, SP - Quiz, ALA 1",
      "assessment": "",
      "outcomes": "SQA + risk tables (P10) and a GitHub repository link.",
      "homework": "",
      "resources": "Git/GitHub, Excel, Jira, paper envelopes, countdown timer.",
      "hookText": "Umbrella Drill - guess what stays over every phase.",
      "gameDetails": "Umbrella Bingo to close the session.",
      "realLifeExamples": "Git rollback, broken build, requirement change, vendor delay, quality-gate failure.",
      "toolsProps": "Git/GitHub, Excel, Jira, paper envelopes, countdown timer.",
      "innovationTouch": "Students leave with their first GitHub repo - a visible, resume-worthy outcome.",
      "studentParticipation": "Project Rescue Escape Room with 5 envelopes and a 20-minute countdown.",
      "tpaAtp7mMap": "ATP 3, ATP 1, ATP 2, SP - Quiz, ALA 1",
      "planItems": []
    }
  },
  {
    "number": 6,
    "unitNumber": 1,
    "title": "Process Models I: Waterfall & Incremental Models",
    "coCode": "CO1",
    "overview": "Methodology: Experience-first: students feel the difference between waterfall and incremental by building a paper bridge both ways, then the textbook comparison explains what they just experienced.\n\nStudent participation: Students build in two styles, score customer satisfaction and begin the comparison table.",
    "objectives": "Master Process Models I: Waterfall & Incremental Models (CO1). Deliverable: Partial comparison table (P7) + satisfaction scores of the two builds.",
    "topics": [
      {
        "position": 1,
        "title": "Process Models I: Waterfall & Incremental Models",
        "detail": "Process Models I: Waterfall & Incremental Models"
      }
    ],
    "micro": {
      "methodology": "Methodology: Experience-first: students feel the difference between waterfall and incremental by building a paper bridge both ways, then the textbook comparison explains what they just experienced.\n\nStudent participation: Students build in two styles, score customer satisfaction and begin the comparison table.",
      "durationMins": 120,
      "activities": "",
      "alaMapping": "ALA 1, ATP 6",
      "assessment": "",
      "outcomes": "Partial comparison table (P7) + satisfaction scores of the two builds.",
      "homework": "",
      "resources": "Paper, clips, rulers, Excel/Word, timer.",
      "hookText": "Maggi vs Biryani - which delivery style suits a mobile app?",
      "gameDetails": "Thumbs-Meter situation round for quick model selection.",
      "realLifeExamples": "ISRO flight software, railway interlocking, Zomato incremental feature drops, Paytm MVP.",
      "toolsProps": "Paper, clips, rulers, Excel/Word, timer.",
      "innovationTouch": "Students 'feel' why feedback matters - hands-on build beats slides.",
      "studentParticipation": "Paper Bridge Challenge: one team Waterfall, other team Incremental; a 'client' scores each increment.",
      "tpaAtp7mMap": "ALA 1, ATP 6",
      "planItems": []
    }
  },
  {
    "number": 7,
    "unitNumber": 1,
    "title": "Process Models II: Spiral & Prototyping Models",
    "coCode": "CO1",
    "overview": "Methodology: Learn-by-making: students build a paper prototype and get user feedback before learning the formal model names. Speed-dating rounds make model selection fast and social.\n\nStudent participation: Students prototype on paper, test with a peer-user, finish comparison table and draft ALA 1.",
    "objectives": "Master Process Models II: Spiral & Prototyping Models (CO1). Deliverable: Paper prototype photos (P6), completed model comparison (P7) and ALA 1 draft.",
    "topics": [
      {
        "position": 1,
        "title": "Process Models II: Spiral & Prototyping Models",
        "detail": "Process Models II: Spiral & Prototyping Models"
      }
    ],
    "micro": {
      "methodology": "Methodology: Learn-by-making: students build a paper prototype and get user feedback before learning the formal model names. Speed-dating rounds make model selection fast and social.\n\nStudent participation: Students prototype on paper, test with a peer-user, finish comparison table and draft ALA 1.",
      "durationMins": 120,
      "activities": "",
      "alaMapping": "ALA 1, ATP 6",
      "assessment": "",
      "outcomes": "Paper prototype photos (P6), completed model comparison (P7) and ALA 1 draft.",
      "homework": "",
      "resources": "Index cards, Canva Whiteboard, Excel/Word.",
      "hookText": "Bike Test-Ride Story leading to prototyping and risk.",
      "gameDetails": "Model Match Speed-Dating - 2-minute rounds.",
      "realLifeExamples": "Self-driving software, payment gateway, Ola/Uber early prototype, food-app wireframes.",
      "toolsProps": "Index cards, Canva Whiteboard, Excel/Word.",
      "innovationTouch": "Students walk out with a tangible prototype and a user-feedback story to show at home.",
      "studentParticipation": "Paper Prototype Studio: index-card screens + peer user testing.",
      "tpaAtp7mMap": "ALA 1, ATP 6",
      "planItems": []
    }
  },
  {
    "number": 8,
    "unitNumber": 1,
    "title": "Agility, Cost of Change, ASD & DSDM",
    "coCode": "CO1",
    "overview": "Methodology: Experience the cost: a live change-request drama shows why agile exists. Students then rewrite the manifesto in their own context, which converts memorised values into personal understanding.\n\nStudent participation: Students observe, plot, debate, rewrite manifesto and plan a timebox.",
    "objectives": "Master Agility, Cost of Change, ASD & DSDM (CO1). Deliverable: Manifesto remix chart + 1-week timebox plan of their mini-project.",
    "topics": [
      {
        "position": 1,
        "title": "Agility, Cost of Change, ASD & DSDM",
        "detail": "Agility, Cost of Change, ASD & DSDM"
      }
    ],
    "micro": {
      "methodology": "Methodology: Experience the cost: a live change-request drama shows why agile exists. Students then rewrite the manifesto in their own context, which converts memorised values into personal understanding.\n\nStudent participation: Students observe, plot, debate, rewrite manifesto and plan a timebox.",
      "durationMins": 120,
      "activities": "",
      "alaMapping": "ALA 1, ATP 6",
      "assessment": "",
      "outcomes": "Manifesto remix chart + 1-week timebox plan of their mini-project.",
      "homework": "",
      "resources": "Chart paper, markers, sticky notes, timer.",
      "hookText": "Change Request Drama - client changes mind at three stages and cost curve is plotted live.",
      "gameDetails": "'Agile or Not?' wall game with defend-your-stand rounds.",
      "realLifeExamples": "Cost of change at design vs release, Zomato weekly releases, college event app timeboxes.",
      "toolsProps": "Chart paper, markers, sticky notes, timer.",
      "innovationTouch": "Student-life remix is creative and personal - everybody gets to voice an opinion.",
      "studentParticipation": "Manifesto Remix on chart paper for student life.",
      "tpaAtp7mMap": "ALA 1, ATP 6",
      "planItems": []
    }
  },
  {
    "number": 9,
    "unitNumber": 1,
    "title": "Scrum Framework & Agile Project Management Tools (JIRA, Trello)",
    "coCode": "CO1",
    "overview": "Methodology: Simulation-first: students run a real mini-Scrum (planning, stand-up, review, retrospective) with paper planes, then move the same ideas to Jira/Trello and Excel burndown. Module closes with SEE-1 clinic and ALA 1 gallery.\n\nStudent participation: Students play Scrum roles, build the board, plot burndown and submit ALA 1.",
    "objectives": "Master Scrum Framework & Agile Project Management Tools (JIRA, Trello) (CO1). Deliverable: Scrum board + burndown chart (P8, P9), ALA 1 PDF submitted and SEE-1 plan.",
    "topics": [
      {
        "position": 1,
        "title": "Scrum Framework & Agile Project Management Tools (JIRA, Trello)",
        "detail": "Scrum Framework & Agile Project Management Tools (JIRA, Trello)"
      }
    ],
    "micro": {
      "methodology": "Methodology: Simulation-first: students run a real mini-Scrum (planning, stand-up, review, retrospective) with paper planes, then move the same ideas to Jira/Trello and Excel burndown. Module closes with SEE-1 clinic and ALA 1 gallery.\n\nStudent participation: Students play Scrum roles, build the board, plot burndown and submit ALA 1.",
      "durationMins": 120,
      "activities": "",
      "alaMapping": "ATP 3, ATP 2, ATP 1, SEE 1, ALA 1, ATP 4, SP - Quiz, ATP 6",
      "assessment": "",
      "outcomes": "Scrum board + burndown chart (P8, P9), ALA 1 PDF submitted and SEE-1 plan.",
      "homework": "",
      "resources": "Jira (free), Trello, Excel, printed sprint cards, stopwatch.",
      "hookText": "Paper Aeroplane Factory - plan vs no plan.",
      "gameDetails": "Scrum Master certificates and 'best retrospective' trophy.",
      "realLifeExamples": "Paper-plane velocity, Jira/Trello boards, burndown for a 10-day sprint, Swiggy sprint teams.",
      "toolsProps": "Jira (free), Trello, Excel, printed sprint cards, stopwatch.",
      "innovationTouch": "Module-end gallery makes every student's work visible and celebrates ALA 1.",
      "studentParticipation": "Scrum Paper-Plane Sprint with product owner, scrum master and two measured sprints.",
      "tpaAtp7mMap": "ATP 3, ATP 2, ATP 1, SEE 1, ALA 1, ATP 4, SP - Quiz, ATP 6",
      "planItems": []
    }
  },
  {
    "number": 10,
    "unitNumber": 2,
    "title": "Requirement Engineering & the Requirements Engineering Process",
    "coCode": "CO2",
    "overview": "Methodology: Failure-by-ambiguity: the Draw What I Say and Telephone games let students experience misunderstanding before they study the RE process. Stakeholder Bingo broadens thinking to all affected users.\n\nStudent participation: Students draw, relay requirements, build the RE flow and identify stakeholders.",
    "objectives": "Master Requirement Engineering & the Requirements Engineering Process (CO2). Deliverable: RE process flow diagram (P11) and a stakeholder list for the mini-project.",
    "topics": [
      {
        "position": 1,
        "title": "Requirement Engineering & the Requirements Engineering Process",
        "detail": "Requirement Engineering & the Requirements Engineering Process"
      }
    ],
    "micro": {
      "methodology": "Methodology: Failure-by-ambiguity: the Draw What I Say and Telephone games let students experience misunderstanding before they study the RE process. Stakeholder Bingo broadens thinking to all affected users.\n\nStudent participation: Students draw, relay requirements, build the RE flow and identify stakeholders.",
      "durationMins": 120,
      "activities": "",
      "alaMapping": "SP - Quiz, ATP 6, ALA 2",
      "assessment": "",
      "outcomes": "RE process flow diagram (P11) and a stakeholder list for the mini-project.",
      "homework": "",
      "resources": "Draw.io, Lucidchart, Miro, whiteboard, bingo sheets.",
      "hookText": "Draw What I Say - same vague words, five different pictures.",
      "gameDetails": "Stakeholder Bingo - race to list all affected users.",
      "realLifeExamples": "Fee view in Smart Campus, e-commerce checkout, shopkeeper billing wishes, CoWIN slot booking.",
      "toolsProps": "Draw.io, Lucidchart, Miro, whiteboard, bingo sheets.",
      "innovationTouch": "Laughter-filled games make a dry topic memorable and personal.",
      "studentParticipation": "Requirement Telephone chain of 8 students; compare first vs last message.",
      "tpaAtp7mMap": "SP - Quiz, ATP 6, ALA 2",
      "planItems": []
    }
  },
  {
    "number": 11,
    "unitNumber": 2,
    "title": "Requirements Gathering I: Document Study, Interview & Questionnaire",
    "coCode": "CO2",
    "overview": "Methodology: Role-play based: students play analyst and stakeholder in real interviews and are scored by an observer, so skills are practised, not just explained.\n\nStudent participation: Students interview, observe, improve questions, build a questionnaire and prepare reports.",
    "objectives": "Master Requirements Gathering I: Document Study, Interview & Questionnaire (CO2). Deliverable: Interview report and questionnaire (P12, P13, P17, P18).",
    "topics": [
      {
        "position": 1,
        "title": "Requirements Gathering I: Document Study, Interview & Questionnaire",
        "detail": "Requirements Gathering I: Document Study, Interview & Questionnaire"
      }
    ],
    "micro": {
      "methodology": "Methodology: Role-play based: students play analyst and stakeholder in real interviews and are scored by an observer, so skills are practised, not just explained.\n\nStudent participation: Students interview, observe, improve questions, build a questionnaire and prepare reports.",
      "durationMins": 120,
      "activities": "",
      "alaMapping": "ATP 6",
      "assessment": "",
      "outcomes": "Interview report and questionnaire (P12, P13, P17, P18).",
      "homework": "",
      "resources": "Google Forms, printed rubrics, MS Word.",
      "hookText": "Chai-Tapri Interview demo by faculty and one volunteer.",
      "gameDetails": "Spot the Bad Question shout-out game.",
      "realLifeExamples": "Tea-stall billing, hostel mess, Smart Campus student records, library issue register.",
      "toolsProps": "Google Forms, printed rubrics, MS Word.",
      "innovationTouch": "Students experience stakeholder personalities (impatient, vague, chatty) - fun and realistic.",
      "studentParticipation": "Trio role-play: analyst - stakeholder - observer with a scored rubric.",
      "tpaAtp7mMap": "ATP 6",
      "planItems": []
    }
  },
  {
    "number": 12,
    "unitNumber": 2,
    "title": "Requirements Gathering II: Observation, Record Review, Task Analysis & Online Survey",
    "coCode": "CO2",
    "overview": "Methodology: Field-based learning: campus safari, video and real forms show students that requirements are found by watching and reading as well as by asking.\n\nStudent participation: Students observe on campus, analyse documents and run an online survey.",
    "objectives": "Master Requirements Gathering II: Observation, Record Review, Task Analysis & Online Survey (CO2). Deliverable: Observation, record-review and task-analysis reports (P14-P16) + survey link (P19).",
    "topics": [
      {
        "position": 1,
        "title": "Requirements Gathering II: Observation, Record Review, Task Analysis & Online Survey",
        "detail": "Requirements Gathering II: Observation, Record Review, Task Analysis & Online Survey"
      }
    ],
    "micro": {
      "methodology": "Methodology: Field-based learning: campus safari, video and real forms show students that requirements are found by watching and reading as well as by asking.\n\nStudent participation: Students observe on campus, analyse documents and run an online survey.",
      "durationMins": 120,
      "activities": "",
      "alaMapping": "ATP 3, ATP 2, TPA - Community Outreach, ATP 6, ALA 2",
      "assessment": "",
      "outcomes": "Observation, record-review and task-analysis reports (P14-P16) + survey link (P19).",
      "homework": "",
      "resources": "Observation sheets, phone camera (with consent), Google Forms, Draw.io.",
      "hookText": "Freeze-Frame video - observe silently, then compare notes.",
      "gameDetails": "Pain-Point Auction using paper coins.",
      "realLifeExamples": "Canteen payment flow, library issue register, bonafide request, fee receipt.",
      "toolsProps": "Observation sheets, phone camera (with consent), Google Forms, Draw.io.",
      "innovationTouch": "Leaving the classroom for a 10-minute safari lifts energy and makes learning real.",
      "studentParticipation": "Campus Safari to library, admin office and canteen with observation sheets.",
      "tpaAtp7mMap": "ATP 3, ATP 2, TPA - Community Outreach, ATP 6, ALA 2",
      "planItems": []
    }
  },
  {
    "number": 13,
    "unitNumber": 2,
    "title": "Documenting Decisions: Decision Concepts, Decision Trees & Decision Tables",
    "coCode": "CO2",
    "overview": "Methodology: Rule-detective approach: messy real policy text is converted to precise trees and tables, giving students a feel for how analysts remove ambiguity.\n\nStudent participation: Students vote, convert paragraphs to tables, swap and break each other's tables.",
    "objectives": "Master Documenting Decisions: Decision Concepts, Decision Trees & Decision Tables (CO2). Deliverable: Decision tree and decision table for the same scenario (P20, P21).",
    "topics": [
      {
        "position": 1,
        "title": "Documenting Decisions: Decision Concepts, Decision Trees & Decision Tables",
        "detail": "Documenting Decisions: Decision Concepts, Decision Trees & Decision Tables"
      }
    ],
    "micro": {
      "methodology": "Methodology: Rule-detective approach: messy real policy text is converted to precise trees and tables, giving students a feel for how analysts remove ambiguity.\n\nStudent participation: Students vote, convert paragraphs to tables, swap and break each other's tables.",
      "durationMins": 120,
      "activities": "",
      "alaMapping": "SP - Quiz, ATP 6",
      "assessment": "",
      "outcomes": "Decision tree and decision table for the same scenario (P20, P21).",
      "homework": "",
      "resources": "Whiteboard, A3 sheets, Excel for tables, Draw.io for trees.",
      "hookText": "Bollywood Dilemma decision vote converted into IF-THEN rules.",
      "gameDetails": "Swap and Break - find uncovered combinations in a neighbour's table.",
      "realLifeExamples": "Scholarship eligibility, hostel room allocation, airline baggage rules, library fine.",
      "toolsProps": "Whiteboard, A3 sheets, Excel for tables, Draw.io for trees.",
      "innovationTouch": "Competitive 'catch the missing rule' game keeps even logic-heavy content playful.",
      "studentParticipation": "Rule Detective: convert library-fine policy paragraph into a decision table and hunt for conflicts.",
      "tpaAtp7mMap": "SP - Quiz, ATP 6",
      "planItems": []
    }
  },
  {
    "number": 14,
    "unitNumber": 2,
    "title": "Requirements Analysis & Prioritisation using MoSCoW",
    "coCode": "CO2",
    "overview": "Methodology: Budget-constrained decision-making: auction and trek-packing games show that prioritisation is trade-off, not wish-listing.\n\nStudent participation: Students bid, negotiate conflicts and apply MoSCoW to their own mini-project.",
    "objectives": "Master Requirements Analysis & Prioritisation using MoSCoW (CO2). Deliverable: Prioritised requirement table (P27) + conflict-resolution note.",
    "topics": [
      {
        "position": 1,
        "title": "Requirements Analysis & Prioritisation using MoSCoW",
        "detail": "Requirements Analysis & Prioritisation using MoSCoW"
      }
    ],
    "micro": {
      "methodology": "Methodology: Budget-constrained decision-making: auction and trek-packing games show that prioritisation is trade-off, not wish-listing.\n\nStudent participation: Students bid, negotiate conflicts and apply MoSCoW to their own mini-project.",
      "durationMins": 120,
      "activities": "",
      "alaMapping": "ATP 2, ATP 6",
      "assessment": "",
      "outcomes": "Prioritised requirement table (P27) + conflict-resolution note.",
      "homework": "",
      "resources": "Excel, play money, stakeholder cards, dot stickers.",
      "hookText": "Trek Packing - must-have vs could-have items.",
      "gameDetails": "Conflict Court negotiation round.",
      "realLifeExamples": "UPI MVP vs future release, trek packing list, login speed vs security.",
      "toolsProps": "Excel, play money, stakeholder cards, dot stickers.",
      "innovationTouch": "Negotiation and auctions give every student a voice and sense of ownership.",
      "studentParticipation": "Requirement Auction with Rs. 100 team budget.",
      "tpaAtp7mMap": "ATP 2, ATP 6",
      "planItems": []
    }
  },
  {
    "number": 15,
    "unitNumber": 2,
    "title": "Types of Requirements: Functional, Non-Functional, Constraints & External Interfaces",
    "coCode": "CO2",
    "overview": "Methodology: Everyday-first: students list pizza-app needs, then brief faculty teaching, then jigsaw teach-back where every student teaches one topic; faculty corrects and consolidates\n\nStudent participation: Students sort, write, quantify and tabulate requirements for Student Management System.",
    "objectives": "Master Types of Requirements: Functional, Non-Functional, Constraints & External Interfaces (CO2). Deliverable: FR list, NFR list and constraints/interfaces table (P25, P26, P28).",
    "topics": [
      {
        "position": 1,
        "title": "Types of Requirements: Functional, Non-Functional, Constraints & External Interfaces",
        "detail": "Types of Requirements: Functional, Non-Functional, Constraints & External Interfaces"
      }
    ],
    "micro": {
      "methodology": "Methodology: Everyday-first: students list pizza-app needs, then brief faculty teaching, then jigsaw teach-back where every student teaches one topic; faculty corrects and consolidates\n\nStudent participation: Students sort, write, quantify and tabulate requirements for Student Management System.",
      "durationMins": 120,
      "activities": "",
      "alaMapping": "ALA 2, ATP 6",
      "assessment": "",
      "outcomes": "FR list, NFR list and constraints/interfaces table (P25, P26, P28).",
      "homework": "",
      "resources": "Cards, baskets, MS Word, Excel.",
      "hookText": "Order a Pizza - spontaneous FR and NFR shout-out.",
      "gameDetails": "Measurable Makeover for vague NFRs.",
      "realLifeExamples": "Pizza app, UPI payment, Smart Campus fee, Aadhaar login performance.",
      "toolsProps": "Cards, baskets, MS Word, Excel.",
      "innovationTouch": "Real-world apps students use daily become the examples - instant relevance.",
      "studentParticipation": "FR or NFR? Sorting Relay with baskets and speed scoring.",
      "tpaAtp7mMap": "ALA 2, ATP 6",
      "planItems": []
    }
  },
  {
    "number": 16,
    "unitNumber": 2,
    "title": "SRS Document: IEEE Format, Components & Characteristics",
    "coCode": "CO2",
    "overview": "Methodology: Document as contract: starting with a vague vs structured note shows why SRS matters; AI drafting + red-pen review trains the 'verify, don't trust' habit.\n\nStudent participation: Students draft SRS, map components, red-pen peers and receive the ALA 2 brief.",
    "objectives": "Master SRS Document: IEEE Format, Components & Characteristics (CO2). Deliverable: SRS draft (P22) + component mapping (P23) + ALA 2 feature idea.",
    "topics": [
      {
        "position": 1,
        "title": "SRS Document: IEEE Format, Components & Characteristics",
        "detail": "SRS Document: IEEE Format, Components & Characteristics"
      }
    ],
    "micro": {
      "methodology": "Methodology: Document as contract: starting with a vague vs structured note shows why SRS matters; AI drafting + red-pen review trains the 'verify, don't trust' habit.\n\nStudent participation: Students draft SRS, map components, red-pen peers and receive the ALA 2 brief.",
      "durationMins": 120,
      "activities": "",
      "alaMapping": "ATP 1, ALA 2, ATP 6",
      "assessment": "",
      "outcomes": "SRS draft (P22) + component mapping (P23) + ALA 2 feature idea.",
      "homework": "",
      "resources": "IEEE 830 template, Word/Google Docs, ChatGPT/Gemini (for critique only), red pens.",
      "hookText": "Contract or Chaos - vague vs structured note.",
      "gameDetails": "SRS Red-Pen Round with points for each ambiguity caught.",
      "realLifeExamples": "Library Management SRS, cake-order note, Smart Campus SRS, banking app SRS.",
      "toolsProps": "IEEE 830 template, Word/Google Docs, ChatGPT/Gemini (for critique only), red pens.",
      "innovationTouch": "AI used as a critique target builds judgement - students feel smarter than the tool.",
      "studentParticipation": "AI-generated SRS red-pen review - find errors, ambiguities and missing sections.",
      "tpaAtp7mMap": "ATP 1, ALA 2, ATP 6",
      "planItems": []
    }
  },
  {
    "number": 17,
    "unitNumber": 2,
    "title": "Requirements Validation, Verification & Traceability",
    "coCode": "CO2",
    "overview": "Methodology: Inspect-and-trace: students first hunt for planted defects, then formally inspect peers' work, and finally build a traceability matrix that links requirements to tests.\n\nStudent participation: Students inspect, defend and trace requirements.",
    "objectives": "Master Requirements Validation, Verification & Traceability (CO2). Deliverable: Verification checklist (P24) and RTM (P29) for the mini-project.",
    "topics": [
      {
        "position": 1,
        "title": "Requirements Validation, Verification & Traceability",
        "detail": "Requirements Validation, Verification & Traceability"
      }
    ],
    "micro": {
      "methodology": "Methodology: Inspect-and-trace: students first hunt for planted defects, then formally inspect peers' work, and finally build a traceability matrix that links requirements to tests.\n\nStudent participation: Students inspect, defend and trace requirements.",
      "durationMins": 120,
      "activities": "",
      "alaMapping": "ATP 6",
      "assessment": "",
      "outcomes": "Verification checklist (P24) and RTM (P29) for the mini-project.",
      "homework": "",
      "resources": "Excel for RTM, inspection log sheets, timer.",
      "hookText": "Spot the Defect - 5 planted defects in 3 minutes.",
      "gameDetails": "Client Sign-Off Mock between teams.",
      "realLifeExamples": "Smart Campus RTM, e-commerce return policy, hospital appointment SRS.",
      "toolsProps": "Excel for RTM, inspection log sheets, timer.",
      "innovationTouch": "Mock client sign-off adds a thrill of approval/rejection and builds communication.",
      "studentParticipation": "Formal Inspection Role-Play (Moderator, Author, Reader, Inspector).",
      "tpaAtp7mMap": "ATP 6",
      "planItems": []
    }
  },
  {
    "number": 18,
    "unitNumber": 2,
    "title": "Entity-Relationship Diagram & Module II Wrap-up (SRS Showcase)",
    "coCode": "CO2",
    "overview": "Methodology: Physical ER: students become entities and relationships before drawing them. Module closes with SEE-2 mock and ALA 2 submission café - showcasing written work in a friendly format.\n\nStudent participation: Students form human ER, draw diagrams, attempt mock SEE and present ALA 2 risks.",
    "objectives": "Master Entity-Relationship Diagram & Module II Wrap-up (SRS Showcase) (CO2). Deliverable: ER diagram (P30), SEE-2 mock sheet and ALA 2 PDF submitted.",
    "topics": [
      {
        "position": 1,
        "title": "Entity-Relationship Diagram & Module II Wrap-up (SRS Showcase)",
        "detail": "Entity-Relationship Diagram & Module II Wrap-up (SRS Showcase)"
      }
    ],
    "micro": {
      "methodology": "Methodology: Physical ER: students become entities and relationships before drawing them. Module closes with SEE-2 mock and ALA 2 submission café - showcasing written work in a friendly format.\n\nStudent participation: Students form human ER, draw diagrams, attempt mock SEE and present ALA 2 risks.",
      "durationMins": 120,
      "activities": "",
      "alaMapping": "ATP 3, SEE 2, ALA 2, ATP 4, SP - Quiz, ATP 6",
      "assessment": "",
      "outcomes": "ER diagram (P30), SEE-2 mock sheet and ALA 2 PDF submitted.",
      "homework": "",
      "resources": "Draw.io, Lucidchart, rubric sheets, Wayground.",
      "hookText": "Human ER - stand together to show 1:1, 1:N and M:N.",
      "gameDetails": "ALA 2 Submission Café with 30-second pitches and peer voting.",
      "realLifeExamples": "Student-Course M:N, Teacher-Student 1:N, Roll no - ID card 1:1, Food ordering ER.",
      "toolsProps": "Draw.io, Lucidchart, rubric sheets, Wayground.",
      "innovationTouch": "Peer voting and a certificate for top performers boost satisfaction at module end.",
      "studentParticipation": "SEE-2 25-minute mock under exam rules with peer scoring against the rubric.",
      "tpaAtp7mMap": "ATP 3, SEE 2, ALA 2, ATP 4, SP - Quiz, ATP 6",
      "planItems": []
    }
  },
  {
    "number": 19,
    "unitNumber": 3,
    "title": "Software Design Concepts: Abstraction, Modularity & Design Process",
    "coCode": "CO3",
    "overview": "Methodology: Build-the-blueprint: Lego race shows the value of design before construction; black-box challenge makes abstraction a game.\n\nStudent participation: Students build, draw, hide and guess, then create visuals of design concepts.",
    "objectives": "Master Software Design Concepts: Abstraction, Modularity & Design Process (CO3). Deliverable: Visual examples of abstraction and modularity (P31 part 1).",
    "topics": [
      {
        "position": 1,
        "title": "Software Design Concepts: Abstraction, Modularity & Design Process",
        "detail": "Software Design Concepts: Abstraction, Modularity & Design Process"
      }
    ],
    "micro": {
      "methodology": "Methodology: Build-the-blueprint: Lego race shows the value of design before construction; black-box challenge makes abstraction a game.\n\nStudent participation: Students build, draw, hide and guess, then create visuals of design concepts.",
      "durationMins": 120,
      "activities": "",
      "alaMapping": "ATP 6, ALA 3",
      "assessment": "",
      "outcomes": "Visual examples of abstraction and modularity (P31 part 1).",
      "homework": "",
      "resources": "Lego or paper blocks, Canva, PowerPoint, shoe boxes.",
      "hookText": "TV Remote Mystery - abstraction in daily life.",
      "gameDetails": "Black Box Challenge - guess hidden behaviour from interface.",
      "realLifeExamples": "ATM, washing machine, food delivery split into modules, Smart Campus fee modules.",
      "toolsProps": "Lego or paper blocks, Canva, PowerPoint, shoe boxes.",
      "innovationTouch": "Hands-on building makes the invisible concept of design feel concrete and fun.",
      "studentParticipation": "Lego Blueprint Race: direct build vs blueprint build.",
      "tpaAtp7mMap": "ATP 6, ALA 3",
      "planItems": []
    }
  },
  {
    "number": 20,
    "unitNumber": 3,
    "title": "Coupling, Cohesion & Function-Oriented vs Object-Oriented Design",
    "coCode": "CO3",
    "overview": "Methodology: Experience then taxonomy: group-project stories open the topic; the tug-of-war card game forces students to decide good vs bad design before they see the formal types.\n\nStudent participation: Students sort cards, redesign tangled diagrams and mark coupling/cohesion.",
    "objectives": "Master Coupling, Cohesion & Function-Oriented vs Object-Oriented Design (CO3). Deliverable: Redesigned modular diagram with labelled coupling/cohesion (P31 completed).",
    "topics": [
      {
        "position": 1,
        "title": "Coupling, Cohesion & Function-Oriented vs Object-Oriented Design",
        "detail": "Coupling, Cohesion & Function-Oriented vs Object-Oriented Design"
      }
    ],
    "micro": {
      "methodology": "Methodology: Experience then taxonomy: group-project stories open the topic; the tug-of-war card game forces students to decide good vs bad design before they see the formal types.\n\nStudent participation: Students sort cards, redesign tangled diagrams and mark coupling/cohesion.",
      "durationMins": 120,
      "activities": "",
      "alaMapping": "SP - Quiz, ALA 3, ATP 6",
      "assessment": "",
      "outcomes": "Redesigned modular diagram with labelled coupling/cohesion (P31 completed).",
      "homework": "",
      "resources": "Printed cards, scissors, tape, Draw.io.",
      "hookText": "Group-Project Syndrome - personal stories lead to coupling.",
      "gameDetails": "Spaghetti Code Rescue - untangle a printed design with scissors.",
      "realLifeExamples": "Fee+SMS+Print all in one module, Library FO vs OO design, kitchen roles.",
      "toolsProps": "Printed cards, scissors, tape, Draw.io.",
      "innovationTouch": "Craft-style 'untangling' appeals to visual learners and adds fun.",
      "studentParticipation": "Cohesion Tug-of-War card game with team defence.",
      "tpaAtp7mMap": "SP - Quiz, ALA 3, ATP 6",
      "planItems": []
    }
  },
  {
    "number": 21,
    "unitNumber": 3,
    "title": "Architectural Design: Layered, MVC, Client-Server & Microservices",
    "coCode": "CO3",
    "overview": "Methodology: Act-the-architecture: students become components and pass requests physically, so MVC and layers are understood as flows not definitions. Industry link: monolith to microservices journey of large Indian start-ups.\n\nStudent participation: Students act out MVC, draw four architectural styles and choose styles for scenarios.",
    "objectives": "Master Architectural Design: Layered, MVC, Client-Server & Microservices (CO3). Deliverable: Four architecture diagrams (P32) + style-choice justification.",
    "topics": [
      {
        "position": 1,
        "title": "Architectural Design: Layered, MVC, Client-Server & Microservices",
        "detail": "Architectural Design: Layered, MVC, Client-Server & Microservices"
      }
    ],
    "micro": {
      "methodology": "Methodology: Act-the-architecture: students become components and pass requests physically, so MVC and layers are understood as flows not definitions. Industry link: monolith to microservices journey of large Indian start-ups.\n\nStudent participation: Students act out MVC, draw four architectural styles and choose styles for scenarios.",
      "durationMins": 120,
      "activities": "",
      "alaMapping": "ATP 3, ATP 1, ATP 6, ALA 3",
      "assessment": "",
      "outcomes": "Four architecture diagrams (P32) + style-choice justification.",
      "homework": "",
      "resources": "Draw.io, printed slips, sticky notes.",
      "hookText": "Restaurant Architecture - layered thinking.",
      "gameDetails": "Architecture Pictionary for revision.",
      "realLifeExamples": "Swiggy/Amazon microservices, WhatsApp client-server, college ERP layered, MVC login.",
      "toolsProps": "Draw.io, printed slips, sticky notes.",
      "innovationTouch": "Acting as components makes abstract boxes and arrows physically memorable.",
      "studentParticipation": "Architecture Drama - students as MVC components with paper request slips.",
      "tpaAtp7mMap": "ATP 3, ATP 1, ATP 6, ALA 3",
      "planItems": []
    }
  },
  {
    "number": 22,
    "unitNumber": 3,
    "title": "Component-Level Design & Interface Design Principles",
    "coCode": "CO3",
    "overview": "Methodology: Learn from bad design: worst-UI contest makes students notice principles through pain, then they apply them on their own screens and test on peers.\n\nStudent participation: Students critique, design, test and annotate interfaces; launch ALA 3.",
    "objectives": "Master Component-Level Design & Interface Design Principles (CO3). Deliverable: Component diagram (P33), UI screens (P34), ALA 3 brief.",
    "topics": [
      {
        "position": 1,
        "title": "Component-Level Design & Interface Design Principles",
        "detail": "Component-Level Design & Interface Design Principles"
      }
    ],
    "micro": {
      "methodology": "Methodology: Learn from bad design: worst-UI contest makes students notice principles through pain, then they apply them on their own screens and test on peers.\n\nStudent participation: Students critique, design, test and annotate interfaces; launch ALA 3.",
      "durationMins": 120,
      "activities": "",
      "alaMapping": "ALA 3, ATP 6",
      "assessment": "",
      "outcomes": "Component diagram (P33), UI screens (P34), ALA 3 brief.",
      "homework": "",
      "resources": "Figma, Canva, Pencil, Draw.io.",
      "hookText": "Worst UI Contest - vote and diagnose.",
      "gameDetails": "ALA 3 Design Studio introduction.",
      "realLifeExamples": "Government portal confusing UI, UPI payment success/failure screen, Smart Campus pay-fee screen.",
      "toolsProps": "Figma, Canva, Pencil, Draw.io.",
      "innovationTouch": "Laughing at awful UIs and then fixing them gives creative satisfaction.",
      "studentParticipation": "Usability Speed Test - peers complete a task on your screen in 20 seconds.",
      "tpaAtp7mMap": "ALA 3, ATP 6",
      "planItems": []
    }
  },
  {
    "number": 23,
    "unitNumber": 3,
    "title": "Secure Design Principles, Scalability & Reliability",
    "coCode": "CO3",
    "overview": "Methodology: Show the attack, then teach the defence: a safe injection demo shows why principles exist. Hacker vs Defender game makes design reviews competitive.\n\nStudent participation: Students build checklists, plan scalability and debate attacks and defences.",
    "objectives": "Master Secure Design Principles, Scalability & Reliability (CO3). Deliverable: Secure-design checklist (P35) and scalability/reliability plan (P36).",
    "topics": [
      {
        "position": 1,
        "title": "Secure Design Principles, Scalability & Reliability",
        "detail": "Secure Design Principles, Scalability & Reliability"
      }
    ],
    "micro": {
      "methodology": "Methodology: Show the attack, then teach the defence: a safe injection demo shows why principles exist. Hacker vs Defender game makes design reviews competitive.\n\nStudent participation: Students build checklists, plan scalability and debate attacks and defences.",
      "durationMins": 120,
      "activities": "",
      "alaMapping": "ATP 3, ATP 1, TPA - Workshop, ATP 6, ALA 3",
      "assessment": "",
      "outcomes": "Secure-design checklist (P35) and scalability/reliability plan (P36).",
      "homework": "",
      "resources": "Browser demo app (offline), Draw.io, checklist template, OWASP cheat sheets.",
      "hookText": "Lock-or-Lose Demo - plaintext password page.",
      "gameDetails": "Hacker vs Defender strategy game.",
      "realLifeExamples": "IRCTC Tatkal rush, Hotstar IPL traffic, UPI downtime, OWASP Top 10.",
      "toolsProps": "Browser demo app (offline), Draw.io, checklist template, OWASP cheat sheets.",
      "innovationTouch": "Cyber-security theme feels like a real hacking game and keeps students curious.",
      "studentParticipation": "Safe SQL-injection sandbox demo followed by parameterised-query fix.",
      "tpaAtp7mMap": "ATP 3, ATP 1, TPA - Workshop, ATP 6, ALA 3",
      "planItems": []
    }
  },
  {
    "number": 24,
    "unitNumber": 3,
    "title": "UML Basics: Objects, Classes, Relationships & Use Case Diagrams",
    "coCode": "CO3",
    "overview": "Methodology: Story-to-diagram: students draw their own boxes and arrows first, then compare with UML notation. Tools (Draw.io/Visual Paradigm) are demonstrated live before they start.\n\nStudent participation: Students narrate, identify actors, draw use cases and play Taboo.",
    "objectives": "Master UML Basics: Objects, Classes, Relationships & Use Case Diagrams (CO3). Deliverable: Use case diagram for Student Management System (P40).",
    "topics": [
      {
        "position": 1,
        "title": "UML Basics: Objects, Classes, Relationships & Use Case Diagrams",
        "detail": "UML Basics: Objects, Classes, Relationships & Use Case Diagrams"
      }
    ],
    "micro": {
      "methodology": "Methodology: Story-to-diagram: students draw their own boxes and arrows first, then compare with UML notation. Tools (Draw.io/Visual Paradigm) are demonstrated live before they start.\n\nStudent participation: Students narrate, identify actors, draw use cases and play Taboo.",
      "durationMins": 120,
      "activities": "",
      "alaMapping": "ATP 1, ATP 2, ATP 6, ALA 3",
      "assessment": "",
      "outcomes": "Use case diagram for Student Management System (P40).",
      "homework": "",
      "resources": "Draw.io, Visual Paradigm Online, MS Visio, cards.",
      "hookText": "Draw the Story - unstructured diagrams compared with UML.",
      "gameDetails": "Use-Case Taboo as revision.",
      "realLifeExamples": "ATM system, library borrowing, Zomato actors, Student Management System.",
      "toolsProps": "Draw.io, Visual Paradigm Online, MS Visio, cards.",
      "innovationTouch": "Tools + games make UML feel like design thinking, not paperwork.",
      "studentParticipation": "Actor Hunt scenario game with actor cards.",
      "tpaAtp7mMap": "ATP 1, ATP 2, ATP 6, ALA 3",
      "planItems": []
    }
  },
  {
    "number": 25,
    "unitNumber": 3,
    "title": "Class Diagrams: Attributes, Methods & Relationships",
    "coCode": "CO3",
    "overview": "Methodology: Embodied classes: students act as classes and find relationships before drawing. Code-from-diagram bridges design and implementation.\n\nStudent participation: Students role-play classes, draw diagrams and convert them into code skeletons.",
    "objectives": "Master Class Diagrams: Attributes, Methods & Relationships (CO3). Deliverable: Class diagram (P37, P41) and Java skeleton from diagram.",
    "topics": [
      {
        "position": 1,
        "title": "Class Diagrams: Attributes, Methods & Relationships",
        "detail": "Class Diagrams: Attributes, Methods & Relationships"
      }
    ],
    "micro": {
      "methodology": "Methodology: Embodied classes: students act as classes and find relationships before drawing. Code-from-diagram bridges design and implementation.\n\nStudent participation: Students role-play classes, draw diagrams and convert them into code skeletons.",
      "durationMins": 120,
      "activities": "",
      "alaMapping": "ATP 1, ATP 6, ALA 3",
      "assessment": "",
      "outcomes": "Class diagram (P37, P41) and Java skeleton from diagram.",
      "homework": "",
      "resources": "Draw.io, Visual Paradigm, Java IDE, class cards.",
      "hookText": "Class Introduction Cards - students become classes and find partners.",
      "gameDetails": "Code-from-Diagram bridge to Java skeletons.",
      "realLifeExamples": "Library Management, Student Management, Food Ordering, Bank accounts.",
      "toolsProps": "Draw.io, Visual Paradigm, Java IDE, class cards.",
      "innovationTouch": "Students see their diagram turn into code - real feeling of engineering.",
      "studentParticipation": "Relationship Charades for aggregation vs composition.",
      "tpaAtp7mMap": "ATP 1, ATP 6, ALA 3",
      "planItems": []
    }
  },
  {
    "number": 26,
    "unitNumber": 3,
    "title": "Activity Diagrams & State Chart Diagrams",
    "coCode": "CO3",
    "overview": "Methodology: Workflow vs state: tea-making and vending machine give two different mental models of behaviour; students then diagram both and test them.\n\nStudent participation: Students write workflows, draw swimlanes, act as states and test transitions.",
    "objectives": "Master Activity Diagrams & State Chart Diagrams (CO3). Deliverable: Activity diagram and state chart diagram (P39, P42).",
    "topics": [
      {
        "position": 1,
        "title": "Activity Diagrams & State Chart Diagrams",
        "detail": "Activity Diagrams & State Chart Diagrams"
      }
    ],
    "micro": {
      "methodology": "Methodology: Workflow vs state: tea-making and vending machine give two different mental models of behaviour; students then diagram both and test them.\n\nStudent participation: Students write workflows, draw swimlanes, act as states and test transitions.",
      "durationMins": 120,
      "activities": "",
      "alaMapping": "ATP 3, ATP 6, ALA 3",
      "assessment": "",
      "outcomes": "Activity diagram and state chart diagram (P39, P42).",
      "homework": "",
      "resources": "Draw.io, MS Visio, event cards.",
      "hookText": "Make Tea Algorithm - decisions and parallelism in a chai flow.",
      "gameDetails": "State Chart Lab - test with event sequences.",
      "realLifeExamples": "Fee payment workflow, Order lifecycle, ATM card lifecycle, traffic signal.",
      "toolsProps": "Draw.io, MS Visio, event cards.",
      "innovationTouch": "Students become part of the system - fun and strong understanding of state.",
      "studentParticipation": "Human State Machine with vending machine states and coin events.",
      "tpaAtp7mMap": "ATP 3, ATP 6, ALA 3",
      "planItems": []
    }
  },
  {
    "number": 27,
    "unitNumber": 3,
    "title": "Sequence Diagrams & Module III Wrap-up (UML Studio)",
    "coCode": "CO3",
    "overview": "Methodology: Time-ordered thinking: WhatsApp message journey and human sequence game show interaction in time. Module ends with SEE-3 mock and ALA 3 showcase.\n\nStudent participation: Students act lifelines, draw sequences, attempt mock UML test and present modular design.",
    "objectives": "Master Sequence Diagrams & Module III Wrap-up (UML Studio) (CO3). Deliverable: Sequence diagrams (P38, P43), SEE-3 mock sheet, ALA 3 PDF.",
    "topics": [
      {
        "position": 1,
        "title": "Sequence Diagrams & Module III Wrap-up (UML Studio)",
        "detail": "Sequence Diagrams & Module III Wrap-up (UML Studio)"
      }
    ],
    "micro": {
      "methodology": "Methodology: Time-ordered thinking: WhatsApp message journey and human sequence game show interaction in time. Module ends with SEE-3 mock and ALA 3 showcase.\n\nStudent participation: Students act lifelines, draw sequences, attempt mock UML test and present modular design.",
      "durationMins": 120,
      "activities": "",
      "alaMapping": "ATP 2, SEE 3, ALA 3, ATP 4, SP - Quiz, ATP 6",
      "assessment": "",
      "outcomes": "Sequence diagrams (P38, P43), SEE-3 mock sheet, ALA 3 PDF.",
      "homework": "",
      "resources": "Draw.io, MS Visio, rubric sheets, stopwatch.",
      "hookText": "WhatsApp Message Journey - arrows and order.",
      "gameDetails": "SEE-3 UML mock with peer-scoring rubric.",
      "realLifeExamples": "WhatsApp message, student login, fee payment gateway, shopping cart.",
      "toolsProps": "Draw.io, MS Visio, rubric sheets, stopwatch.",
      "innovationTouch": "Mock exam + showcase builds confidence before the SEE.",
      "studentParticipation": "Human Sequence Diagram with message slips and stopwatch.",
      "tpaAtp7mMap": "ATP 2, SEE 3, ALA 3, ATP 4, SP - Quiz, ATP 6",
      "planItems": []
    }
  },
  {
    "number": 28,
    "unitNumber": 4,
    "title": "Object-Oriented Analysis & Design (OOAD) Methodology and OOD Goodness Criteria",
    "coCode": "CO4",
    "overview": "Methodology: Learn by role-play: CRC card scenarios let students 'run' the design before coding. Goodness Judge makes evaluation criteria an exciting contest.\n\nStudent participation: Students find classes from stories, role-play CRC cards and judge designs.",
    "objectives": "Master Object-Oriented Analysis & Design (OOAD) Methodology and OOD Goodness Criteria (CO4). Deliverable: CRC cards + refactored class list for the Smart Campus case.",
    "topics": [
      {
        "position": 1,
        "title": "Object-Oriented Analysis & Design (OOAD) Methodology and OOD Goodness Criteria",
        "detail": "Object-Oriented Analysis & Design (OOAD) Methodology and OOD Goodness Criteria"
      }
    ],
    "micro": {
      "methodology": "Methodology: Learn by role-play: CRC card scenarios let students 'run' the design before coding. Goodness Judge makes evaluation criteria an exciting contest.\n\nStudent participation: Students find classes from stories, role-play CRC cards and judge designs.",
      "durationMins": 120,
      "activities": "",
      "alaMapping": "ATP 1, ATP 6, ALA 4",
      "assessment": "",
      "outcomes": "CRC cards + refactored class list for the Smart Campus case.",
      "homework": "",
      "resources": "Index cards, Draw.io, projector.",
      "hookText": "Noun-Verb Treasure Hunt on a library story.",
      "gameDetails": "Goodness Judge scoring game.",
      "realLifeExamples": "Smart Campus attendance, UPI payment strategy, library, hostel mess.",
      "toolsProps": "Index cards, Draw.io, projector.",
      "innovationTouch": "Role-play tackling a real design problem makes OOAD feel like a team sport.",
      "studentParticipation": "CRC Card role-play with human objects passing messages.",
      "tpaAtp7mMap": "ATP 1, ATP 6, ALA 4",
      "planItems": []
    }
  },
  {
    "number": 29,
    "unitNumber": 4,
    "title": "Coding Standards, Guidelines & Code Review",
    "coCode": "CO4",
    "overview": "Methodology: Compare-and-clean: students first judge messy vs clean code, then fix real code with tool support and review each other's work using a checklist.\n\nStudent participation: Students refactor, run static analysis, review peers and give praise + improvement comments.",
    "objectives": "Master Coding Standards, Guidelines & Code Review (CO4). Deliverable: Cleaned-up program and review comments (P44, P45).",
    "topics": [
      {
        "position": 1,
        "title": "Coding Standards, Guidelines & Code Review",
        "detail": "Coding Standards, Guidelines & Code Review"
      }
    ],
    "micro": {
      "methodology": "Methodology: Compare-and-clean: students first judge messy vs clean code, then fix real code with tool support and review each other's work using a checklist.\n\nStudent participation: Students refactor, run static analysis, review peers and give praise + improvement comments.",
      "durationMins": 120,
      "activities": "",
      "alaMapping": "ATP 1, SP - Quiz, ATP 6",
      "assessment": "",
      "outcomes": "Cleaned-up program and review comments (P44, P45).",
      "homework": "",
      "resources": "Java/Python IDE, SonarLint, GitHub, review checklist.",
      "hookText": "Same Code, Two Styles - choose which developer to hire.",
      "gameDetails": "Code Review Roast (kind version) in pairs.",
      "realLifeExamples": "Google Java Style, PEP 8, GitHub pull requests, SonarLint.",
      "toolsProps": "Java/Python IDE, SonarLint, GitHub, review checklist.",
      "innovationTouch": "Kind 'praise + improvement' peer review builds confidence and teamwork.",
      "studentParticipation": "Checkstyle/SonarLint live clean-up.",
      "tpaAtp7mMap": "ATP 1, SP - Quiz, ATP 6",
      "planItems": []
    }
  },
  {
    "number": 30,
    "unitNumber": 4,
    "title": "Software Documentation & Testing Fundamentals",
    "coCode": "CO4",
    "overview": "Methodology: Test-the-documentation: a stranger tries to use your program from the doc alone. Bug-or-Feature debate shows that testing is as much about requirements as code.\n\nStudent participation: Students write documentation, swap with peers and classify behaviours.",
    "objectives": "Master Software Documentation & Testing Fundamentals (CO4). Deliverable: README + code documentation (P46); doc-swap feedback form.",
    "topics": [
      {
        "position": 1,
        "title": "Software Documentation & Testing Fundamentals",
        "detail": "Software Documentation & Testing Fundamentals"
      }
    ],
    "micro": {
      "methodology": "Methodology: Test-the-documentation: a stranger tries to use your program from the doc alone. Bug-or-Feature debate shows that testing is as much about requirements as code.\n\nStudent participation: Students write documentation, swap with peers and classify behaviours.",
      "durationMins": 120,
      "activities": "",
      "alaMapping": "SP - Quiz, ATP 1, ATP 6",
      "assessment": "",
      "outcomes": "README + code documentation (P46); doc-swap feedback form.",
      "homework": "",
      "resources": "Markdown, GitHub README, Javadoc, printed cards.",
      "hookText": "Instruction Manual Fail - clear vs unclear manuals.",
      "gameDetails": "Bug or Feature? debate card game.",
      "realLifeExamples": "IKEA manual, Swagger docs, Javadoc, README on GitHub, Paytm app behaviours.",
      "toolsProps": "Markdown, GitHub README, Javadoc, printed cards.",
      "innovationTouch": "Students feel their documentation's usefulness directly - motivating to write better.",
      "studentParticipation": "Doc Swap - another student must run your program from README alone.",
      "tpaAtp7mMap": "SP - Quiz, ATP 1, ATP 6",
      "planItems": []
    }
  },
  {
    "number": 31,
    "unitNumber": 4,
    "title": "Black-Box Testing: Equivalence Partitioning, Boundary Value Analysis, Test Cases & Suites",
    "coCode": "CO4",
    "overview": "Methodology: Break-it-yourself: students try random inputs first, then learn partitioning and boundaries, then hunt hidden bugs in a faulty form to see how techniques outperform guesses.\n\nStudent participation: Students design test cases, hunt bugs for bounty points and launch ALA 4.",
    "objectives": "Master Black-Box Testing: Equivalence Partitioning, Boundary Value Analysis, Test Cases & Suites (CO4). Deliverable: Test-case table and suite (P47, P50); ALA 4 module selected.",
    "topics": [
      {
        "position": 1,
        "title": "Black-Box Testing: Equivalence Partitioning, Boundary Value Analysis, Test Cases & Suites",
        "detail": "Black-Box Testing: Equivalence Partitioning, Boundary Value Analysis, Test Cases & Suites"
      }
    ],
    "micro": {
      "methodology": "Methodology: Break-it-yourself: students try random inputs first, then learn partitioning and boundaries, then hunt hidden bugs in a faulty form to see how techniques outperform guesses.\n\nStudent participation: Students design test cases, hunt bugs for bounty points and launch ALA 4.",
      "durationMins": 120,
      "activities": "",
      "alaMapping": "ATP 3, ATP 2, ALA 4, SP - Quiz, SEE 4, ATP 6",
      "assessment": "",
      "outcomes": "Test-case table and suite (P47, P50); ALA 4 module selected.",
      "homework": "",
      "resources": "Faulty demo form (HTML/Java), Excel test-case template, scoreboard.",
      "hookText": "Age-Field Challenge - call out inputs, then systemise.",
      "gameDetails": "Boundary Bingo for revision.",
      "realLifeExamples": "Age validation, phone-number field, IRCTC passenger age, login form.",
      "toolsProps": "Faulty demo form (HTML/Java), Excel test-case template, scoreboard.",
      "innovationTouch": "Bug-bounty points and a leaderboard turn testing into a game.",
      "studentParticipation": "Bug Bounty Hunt on a deliberately faulty form with scoreboards.",
      "tpaAtp7mMap": "ATP 3, ATP 2, ALA 4, SP - Quiz, SEE 4, ATP 6",
      "planItems": []
    }
  },
  {
    "number": 32,
    "unitNumber": 4,
    "title": "White-Box Testing, Unit Testing & Debugging",
    "coCode": "CO4",
    "overview": "Methodology: See-inside testing: students first guess paths, then measure coverage with a real tool; Debug Detective relay brings the problem-solving drama.\n\nStudent participation: Students write JUnit tests, measure coverage and relay-debug.",
    "objectives": "Master White-Box Testing, Unit Testing & Debugging (CO4). Deliverable: JUnit test class + coverage report (P49, P52).",
    "topics": [
      {
        "position": 1,
        "title": "White-Box Testing, Unit Testing & Debugging",
        "detail": "White-Box Testing, Unit Testing & Debugging"
      }
    ],
    "micro": {
      "methodology": "Methodology: See-inside testing: students first guess paths, then measure coverage with a real tool; Debug Detective relay brings the problem-solving drama.\n\nStudent participation: Students write JUnit tests, measure coverage and relay-debug.",
      "durationMins": 120,
      "activities": "",
      "alaMapping": "ATP 1, ATP 6",
      "assessment": "",
      "outcomes": "JUnit test class + coverage report (P49, P52).",
      "homework": "",
      "resources": "Java IDE + JUnit, JaCoCo, Python Tutor for tracing.",
      "hookText": "Inside the Engine - count paths before testing.",
      "gameDetails": "Debug Detective Relay - 60-second keyboard turns.",
      "realLifeExamples": "Bill calculator, even/odd check, grade calculator, GST discount.",
      "toolsProps": "Java IDE + JUnit, JaCoCo, Python Tutor for tracing.",
      "innovationTouch": "Relay with a ticking timer is a thrilling way to practise debugging.",
      "studentParticipation": "JUnit and coverage tool live demo.",
      "tpaAtp7mMap": "ATP 1, ATP 6",
      "planItems": []
    }
  },
  {
    "number": 33,
    "unitNumber": 4,
    "title": "Integration Testing & System Testing",
    "coCode": "CO4",
    "overview": "Methodology: Orchestra analogy and Stub Theatre make integration tangible; real API testing (Postman) links the concept to modern practice.\n\nStudent participation: Students call APIs, play stubs, prepare integration and system test plans.",
    "objectives": "Master Integration Testing & System Testing (CO4). Deliverable: Integration test cases (P53) and system test plan (P54).",
    "topics": [
      {
        "position": 1,
        "title": "Integration Testing & System Testing",
        "detail": "Integration Testing & System Testing"
      }
    ],
    "micro": {
      "methodology": "Methodology: Orchestra analogy and Stub Theatre make integration tangible; real API testing (Postman) links the concept to modern practice.\n\nStudent participation: Students call APIs, play stubs, prepare integration and system test plans.",
      "durationMins": 120,
      "activities": "",
      "alaMapping": "ATP 1, SP - Quiz, ALA 4, ATP 6",
      "assessment": "",
      "outcomes": "Integration test cases (P53) and system test plan (P54).",
      "homework": "",
      "resources": "Postman, Excel test log, Draw.io, role-play cards.",
      "hookText": "Orchestra Check - separate vs together performance.",
      "gameDetails": "Regression Rewind decision round.",
      "realLifeExamples": "Login-Dashboard flow, Railway Reservation, payment stub, Postman API calls.",
      "toolsProps": "Postman, Excel test log, Draw.io, role-play cards.",
      "innovationTouch": "Role-playing modules as actors creates instant understanding and fun.",
      "studentParticipation": "Stub Theatre - a student plays the missing module.",
      "tpaAtp7mMap": "ATP 1, SP - Quiz, ALA 4, ATP 6",
      "planItems": []
    }
  },
  {
    "number": 34,
    "unitNumber": 4,
    "title": "Testing OO, Web & Mobile Applications (Selenium IDE, Mobile Emulators)",
    "coCode": "CO4",
    "overview": "Methodology: Tool-based discovery: students record and replay tests, then use emulators to see device diversity. AI-assistance is used critically to expose its blind spots.\n\nStudent participation: Students automate a login test, emulate devices and audit AI-generated cases.",
    "objectives": "Master Testing OO, Web & Mobile Applications (Selenium IDE, Mobile Emulators) (CO4). Deliverable: Selenium IDE script (P48), emulator test report (P51), AI test-case audit.",
    "topics": [
      {
        "position": 1,
        "title": "Testing OO, Web & Mobile Applications (Selenium IDE, Mobile Emulators)",
        "detail": "Testing OO, Web & Mobile Applications (Selenium IDE, Mobile Emulators)"
      }
    ],
    "micro": {
      "methodology": "Methodology: Tool-based discovery: students record and replay tests, then use emulators to see device diversity. AI-assistance is used critically to expose its blind spots.\n\nStudent participation: Students automate a login test, emulate devices and audit AI-generated cases.",
      "durationMins": 120,
      "activities": "",
      "alaMapping": "ATP 1, TPA - Workshop, SP - Quiz, ATP 6",
      "assessment": "",
      "outcomes": "Selenium IDE script (P48), emulator test report (P51), AI test-case audit.",
      "homework": "",
      "resources": "Selenium IDE, Chrome DevTools, BrowserStack/Responsively, ChatGPT/Gemini for critique.",
      "hookText": "Same Site, Five Phones - spot layout differences.",
      "gameDetails": "Device Roulette spin-the-wheel testing game.",
      "realLifeExamples": "IRCTC mobile layout, college website, Swiggy on slow 3G, practice login site.",
      "toolsProps": "Selenium IDE, Chrome DevTools, BrowserStack/Responsively, ChatGPT/Gemini for critique.",
      "innovationTouch": "Automation magic (recording and replay) wows students and builds industry skills.",
      "studentParticipation": "Selenium IDE record-replay live automation.",
      "tpaAtp7mMap": "ATP 1, TPA - Workshop, SP - Quiz, ATP 6",
      "planItems": []
    }
  },
  {
    "number": 35,
    "unitNumber": 4,
    "title": "Testing Tools: WinRunner, LoadRunner & Performance Testing",
    "coCode": "CO4",
    "overview": "Methodology: Load-it-yourself: students first experience crowding physically, then generate real load on a sample site and read the graphs themselves.\n\nStudent participation: Students record scripts, run load tests and find bottleneck thresholds.",
    "objectives": "Master Testing Tools: WinRunner, LoadRunner & Performance Testing (CO4). Deliverable: Playback script (P55) and load-test report (P56).",
    "topics": [
      {
        "position": 1,
        "title": "Testing Tools: WinRunner, LoadRunner & Performance Testing",
        "detail": "Testing Tools: WinRunner, LoadRunner & Performance Testing"
      }
    ],
    "micro": {
      "methodology": "Methodology: Load-it-yourself: students first experience crowding physically, then generate real load on a sample site and read the graphs themselves.\n\nStudent participation: Students record scripts, run load tests and find bottleneck thresholds.",
      "durationMins": 120,
      "activities": "",
      "alaMapping": "ATP 3, ATP 1, TPA - Workshop, SP - Quiz, ATP 6",
      "assessment": "",
      "outcomes": "Playback script (P55) and load-test report (P56).",
      "homework": "",
      "resources": "JMeter, Selenium IDE, LoadRunner trial (if available), practice website.",
      "hookText": "Tatkal Time Traffic Jam - doorway analogy for load.",
      "gameDetails": "Crash the Server (safe) - find the 3-second threshold.",
      "realLifeExamples": "IRCTC Tatkal, IPL ticket sale, Big Billion Days, UPI festival traffic.",
      "toolsProps": "JMeter, Selenium IDE, LoadRunner trial (if available), practice website.",
      "innovationTouch": "Seeing graphs spike as users increase is exciting and memorable.",
      "studentParticipation": "JMeter live demo with 50 Vusers.",
      "tpaAtp7mMap": "ATP 3, ATP 1, TPA - Workshop, SP - Quiz, ATP 6",
      "planItems": []
    }
  },
  {
    "number": 36,
    "unitNumber": 4,
    "title": "Bug Reports & Module IV Wrap-up (Testing Showcase)",
    "coCode": "CO4",
    "overview": "Methodology: Learn from poor reports: a terrible bug report shows why structure matters; triage meeting role-play shows how severity and priority differ in practice. Module ends with SEE-4 mock and ALA 4 gallery.\n\nStudent participation: Students write bug reports, triage bugs, attempt SEE-4 mock and showcase test cases.",
    "objectives": "Master Bug Reports & Module IV Wrap-up (Testing Showcase) (CO4). Deliverable: Bug reports (P57, P58), SEE-4 mock sheet and ALA 4 PNG.",
    "topics": [
      {
        "position": 1,
        "title": "Bug Reports & Module IV Wrap-up (Testing Showcase)",
        "detail": "Bug Reports & Module IV Wrap-up (Testing Showcase)"
      }
    ],
    "micro": {
      "methodology": "Methodology: Learn from poor reports: a terrible bug report shows why structure matters; triage meeting role-play shows how severity and priority differ in practice. Module ends with SEE-4 mock and ALA 4 gallery.\n\nStudent participation: Students write bug reports, triage bugs, attempt SEE-4 mock and showcase test cases.",
      "durationMins": 120,
      "activities": "",
      "alaMapping": "ATP 2, SEE 4, ALA 4, ATP 4, SP - Quiz, ATP 6",
      "assessment": "",
      "outcomes": "Bug reports (P57, P58), SEE-4 mock sheet and ALA 4 PNG.",
      "homework": "",
      "resources": "Jira/Bugzilla/Excel, sticky notes, quiz platform.",
      "hookText": "The Worst Bug Report - how many questions must a developer ask?",
      "gameDetails": "ALA 4 gallery with bug-finding sticky notes.",
      "realLifeExamples": "Payment failure in e-commerce, Jira bug template, severity vs priority matrix.",
      "toolsProps": "Jira/Bugzilla/Excel, sticky notes, quiz platform.",
      "innovationTouch": "Sticky-note gallery is a friendly peer-review that boosts confidence.",
      "studentParticipation": "Bug Triage Meeting role-play (severity vs priority).",
      "tpaAtp7mMap": "ATP 2, SEE 4, ALA 4, ATP 4, SP - Quiz, ATP 6",
      "planItems": []
    }
  },
  {
    "number": 37,
    "unitNumber": 5,
    "title": "Project Management Basics: Characteristics, Life Cycle, W5HH Principle & Manager Roles",
    "coCode": "CO5",
    "overview": "Methodology: Try-before-theory: a chaotic party-planning exercise gives every student a felt need for planning, followed by structured concepts. Hot-Seat crisis cards give a realistic PM experience.\n\nStudent participation: Students plan, role-play PM decisions and fill their own W5HH canvas; ALA 5 launched.",
    "objectives": "Master Project Management Basics: Characteristics, Life Cycle, W5HH Principle & Manager Roles (CO5). Deliverable: W5HH canvas and ALA 5 technique selection.",
    "topics": [
      {
        "position": 1,
        "title": "Project Management Basics: Characteristics, Life Cycle, W5HH Principle & Manager Roles",
        "detail": "Project Management Basics: Characteristics, Life Cycle, W5HH Principle & Manager Roles"
      }
    ],
    "micro": {
      "methodology": "Methodology: Try-before-theory: a chaotic party-planning exercise gives every student a felt need for planning, followed by structured concepts. Hot-Seat crisis cards give a realistic PM experience.\n\nStudent participation: Students plan, role-play PM decisions and fill their own W5HH canvas; ALA 5 launched.",
      "durationMins": 120,
      "activities": "",
      "alaMapping": "ALA 5, ATP 6",
      "assessment": "",
      "outcomes": "W5HH canvas and ALA 5 technique selection.",
      "homework": "",
      "resources": "Canvas template, crisis cards, timer.",
      "hookText": "Freshers' Party Chaos - plan without structure.",
      "gameDetails": "W5HH Canvas pitch in 45 seconds.",
      "realLifeExamples": "Freshers' party, Smart Campus W5HH, Boehm's W5HH, Infosys/TCS PM roles.",
      "toolsProps": "Canvas template, crisis cards, timer.",
      "innovationTouch": "Students lead and decide as PMs - confidence and fun in equal measure.",
      "studentParticipation": "Project Manager Hot-Seat with surprise crisis cards.",
      "tpaAtp7mMap": "ALA 5, ATP 6",
      "planItems": []
    }
  },
  {
    "number": 38,
    "unitNumber": 5,
    "title": "Work Breakdown Structure (WBS) & Project Scheduling",
    "coCode": "CO5",
    "overview": "Methodology: Decompose-and-own: students break a familiar event first, then apply the same skill to software, with ownership of every work package.\n\nStudent participation: Students build WBS from sticky notes, draw hierarchical diagrams and schedule tasks.",
    "objectives": "Master Work Breakdown Structure (WBS) & Project Scheduling (CO5). Deliverable: WBS diagram (P59) and draft timeline (P60).",
    "topics": [
      {
        "position": 1,
        "title": "Work Breakdown Structure (WBS) & Project Scheduling",
        "detail": "Work Breakdown Structure (WBS) & Project Scheduling"
      }
    ],
    "micro": {
      "methodology": "Methodology: Decompose-and-own: students break a familiar event first, then apply the same skill to software, with ownership of every work package.\n\nStudent participation: Students build WBS from sticky notes, draw hierarchical diagrams and schedule tasks.",
      "durationMins": 120,
      "activities": "",
      "alaMapping": "SEE 5, ATP 6",
      "assessment": "",
      "outcomes": "WBS diagram (P59) and draft timeline (P60).",
      "homework": "",
      "resources": "Sticky notes, Draw.io, PowerPoint, Excel.",
      "hookText": "Eat the Elephant - break a wedding down into tasks.",
      "gameDetails": "SEE-5 exam format briefing with sample rubric.",
      "realLifeExamples": "Wedding WBS, sports-day WBS, Smart Campus modules.",
      "toolsProps": "Sticky notes, Draw.io, PowerPoint, Excel.",
      "innovationTouch": "Sticky-note walls and tower games bring energy to planning topics.",
      "studentParticipation": "WBS Jenga - balance coverage and overlap.",
      "tpaAtp7mMap": "SEE 5, ATP 6",
      "planItems": []
    }
  },
  {
    "number": 39,
    "unitNumber": 5,
    "title": "Software Cost & Effort Estimation: LOC and Function Point Techniques",
    "coCode": "CO5",
    "overview": "Methodology: Estimate-by-method: students experience the jar game before moving to formulas, then build their own Excel estimator whose formulas update when weights change.\n\nStudent participation: Students count FP, adjust factors and compare LOC vs FP estimates.",
    "objectives": "Master Software Cost & Effort Estimation: LOC and Function Point Techniques (CO5). Deliverable: Excel effort/cost estimator (P61).",
    "topics": [
      {
        "position": 1,
        "title": "Software Cost & Effort Estimation: LOC and Function Point Techniques",
        "detail": "Software Cost & Effort Estimation: LOC and Function Point Techniques"
      }
    ],
    "micro": {
      "methodology": "Methodology: Estimate-by-method: students experience the jar game before moving to formulas, then build their own Excel estimator whose formulas update when weights change.\n\nStudent participation: Students count FP, adjust factors and compare LOC vs FP estimates.",
      "durationMins": 120,
      "activities": "",
      "alaMapping": "ATP 3, ATP 6",
      "assessment": "",
      "outcomes": "Excel effort/cost estimator (P61).",
      "homework": "",
      "resources": "Excel, planning-poker cards, calculator.",
      "hookText": "Guess the Jar - guess vs method.",
      "gameDetails": "Excel FP estimator build.",
      "realLifeExamples": "Smart Campus FP count, KLOC-based effort, Fibonacci story points.",
      "toolsProps": "Excel, planning-poker cards, calculator.",
      "innovationTouch": "Poker-style estimation is social, fast and fun.",
      "studentParticipation": "Estimation Poker with Fibonacci cards.",
      "tpaAtp7mMap": "ATP 3, ATP 6",
      "planItems": []
    }
  },
  {
    "number": 40,
    "unitNumber": 5,
    "title": "Gantt Charts: Scheduling, Parallel Activities & Progress Tracking",
    "coCode": "CO5",
    "overview": "Methodology: Draw-then-track: students create Gantt charts for given and own projects, then inject a delay to see tracking in action.\n\nStudent participation: Students draw, overlap and track Gantt charts using Excel/online tools.",
    "objectives": "Master Gantt Charts: Scheduling, Parallel Activities & Progress Tracking (CO5). Deliverable: Gantt charts for 5 cases (P62-P66).",
    "topics": [
      {
        "position": 1,
        "title": "Gantt Charts: Scheduling, Parallel Activities & Progress Tracking",
        "detail": "Gantt Charts: Scheduling, Parallel Activities & Progress Tracking"
      }
    ],
    "micro": {
      "methodology": "Methodology: Draw-then-track: students create Gantt charts for given and own projects, then inject a delay to see tracking in action.\n\nStudent participation: Students draw, overlap and track Gantt charts using Excel/online tools.",
      "durationMins": 120,
      "activities": "",
      "alaMapping": "SEE 5, ATP 6",
      "assessment": "",
      "outcomes": "Gantt charts for 5 cases (P62-P66).",
      "homework": "",
      "resources": "Excel, GanttProject, Trello timeline, Draw.io.",
      "hookText": "Train Timetable Moment - read time on the x-axis.",
      "gameDetails": "Excel Gantt build with conditional formatting.",
      "realLifeExamples": "30-day sequential project, mobile-app Gantt, parallel web development, exam plan.",
      "toolsProps": "Excel, GanttProject, Trello timeline, Draw.io.",
      "innovationTouch": "Using Gantt for exam prep is relevant to everyone - instantly personal.",
      "studentParticipation": "Delay Detective - spot the hidden delay in a Gantt.",
      "tpaAtp7mMap": "SEE 5, ATP 6",
      "planItems": []
    }
  },
  {
    "number": 41,
    "unitNumber": 5,
    "title": "PERT & CPM: Critical Path, Float & Probability of Completion",
    "coCode": "CO5",
    "overview": "Methodology: Worked-numbers approach: students calculate by hand (forward/backward pass) and verify using an Excel template; the treasure-map race makes finding the critical path a competition.\n\nStudent participation: Students compute EST/EFT/LST/LFT, float and PERT probabilities.",
    "objectives": "Master PERT & CPM: Critical Path, Float & Probability of Completion (CO5). Deliverable: CPM table and PERT calculations (P67, P68) with Excel verification.",
    "topics": [
      {
        "position": 1,
        "title": "PERT & CPM: Critical Path, Float & Probability of Completion",
        "detail": "PERT & CPM: Critical Path, Float & Probability of Completion"
      }
    ],
    "micro": {
      "methodology": "Methodology: Worked-numbers approach: students calculate by hand (forward/backward pass) and verify using an Excel template; the treasure-map race makes finding the critical path a competition.\n\nStudent participation: Students compute EST/EFT/LST/LFT, float and PERT probabilities.",
      "durationMins": 120,
      "activities": "",
      "alaMapping": "ATP 2, ATP 6",
      "assessment": "",
      "outcomes": "CPM table and PERT calculations (P67, P68) with Excel verification.",
      "homework": "",
      "resources": "Printed networks, markers, Excel, scientific calculator.",
      "hookText": "Cooking Dinner Puzzle - parallel tasks and bottlenecks.",
      "gameDetails": "Excel CPM/PERT template.",
      "realLifeExamples": "Cooking, A-F network with 18-day critical path, PERT O/M/P estimates.",
      "toolsProps": "Printed networks, markers, Excel, scientific calculator.",
      "innovationTouch": "Competitive map race makes dry calculation exciting.",
      "studentParticipation": "Critical Path Treasure Map race with coloured markers.",
      "tpaAtp7mMap": "ATP 2, ATP 6",
      "planItems": []
    }
  },
  {
    "number": 42,
    "unitNumber": 5,
    "title": "Risk Management I: Risk Identification, Projection, Refinement & Categories",
    "coCode": "CO5",
    "overview": "Methodology: Predict-the-failure: the pre-mortem exercise and risk storm teach students to think proactively. Real project-failure stories link risk theory to practice.\n\nStudent participation: Students brainstorm, classify and refine risks.",
    "objectives": "Master Risk Management I: Risk Identification, Projection, Refinement & Categories (CO5). Deliverable: Classified risk list (P70) with CTC-formatted risks.",
    "topics": [
      {
        "position": 1,
        "title": "Risk Management I: Risk Identification, Projection, Refinement & Categories",
        "detail": "Risk Management I: Risk Identification, Projection, Refinement & Categories"
      }
    ],
    "micro": {
      "methodology": "Methodology: Predict-the-failure: the pre-mortem exercise and risk storm teach students to think proactively. Real project-failure stories link risk theory to practice.\n\nStudent participation: Students brainstorm, classify and refine risks.",
      "durationMins": 120,
      "activities": "",
      "alaMapping": "ATP 6",
      "assessment": "",
      "outcomes": "Classified risk list (P70) with CTC-formatted risks.",
      "homework": "",
      "resources": "Sticky notes, risk checklists, Excel.",
      "hookText": "Monsoon Wedding Plan - risks for a real event.",
      "gameDetails": "Risk Bingo with live failure stories.",
      "realLifeExamples": "Smart Campus data loss, staff turnover, requirement creep, vendor delay.",
      "toolsProps": "Sticky notes, risk checklists, Excel.",
      "innovationTouch": "Pre-mortem is a fun creative way to discuss failure without fear.",
      "studentParticipation": "Pre-Mortem - write failure headlines before the project starts.",
      "tpaAtp7mMap": "ATP 6",
      "planItems": []
    }
  },
  {
    "number": 43,
    "unitNumber": 5,
    "title": "Risk Management II: Analysis, Prioritisation, Mitigation & RMMM Plan",
    "coCode": "CO5",
    "overview": "Methodology: Quantify-the-fear: cricket analogy and risk poker turn uncertain ideas into numbers, then RMMM turns numbers into action.\n\nStudent participation: Students rate, plot, prioritise and plan responses.",
    "objectives": "Master Risk Management II: Analysis, Prioritisation, Mitigation & RMMM Plan (CO5). Deliverable: Probability-impact matrix, prioritised risks and RMMM plan (P69, P71, P73).",
    "topics": [
      {
        "position": 1,
        "title": "Risk Management II: Analysis, Prioritisation, Mitigation & RMMM Plan",
        "detail": "Risk Management II: Analysis, Prioritisation, Mitigation & RMMM Plan"
      }
    ],
    "micro": {
      "methodology": "Methodology: Quantify-the-fear: cricket analogy and risk poker turn uncertain ideas into numbers, then RMMM turns numbers into action.\n\nStudent participation: Students rate, plot, prioritise and plan responses.",
      "durationMins": 120,
      "activities": "",
      "alaMapping": "ATP 2, ALA 2, ALA 5, ATP 6",
      "assessment": "",
      "outcomes": "Probability-impact matrix, prioritised risks and RMMM plan (P69, P71, P73).",
      "homework": "",
      "resources": "Excel, voting cards, RMMM template.",
      "hookText": "Cricket Risk Meter - dropped catch vs run-out.",
      "gameDetails": "Excel colour-coded risk matrix.",
      "realLifeExamples": "Data loss in Student Management System, requirement changes, security breach, staff turnover.",
      "toolsProps": "Excel, voting cards, RMMM template.",
      "innovationTouch": "Cricket analogies connect everyone and keep lively energy.",
      "studentParticipation": "Risk Poker 1-5 voting round.",
      "tpaAtp7mMap": "ATP 2, ALA 2, ALA 5, ATP 6",
      "planItems": []
    }
  },
  {
    "number": 44,
    "unitNumber": 5,
    "title": "Verification & Validation, Quality Assurance, ISO & CMMI Standards",
    "coCode": "CO5",
    "overview": "Methodology: Audit-style learning: students experience an ISO-style audit in class, then build QA and review artefacts. CMMI ladder game makes maturity levels memorable. SEE-5 mock closes the module.\n\nStudent participation: Students audit, review peer work, climb the CMMI ladder and attempt mock WBS.",
    "objectives": "Master Verification & Validation, Quality Assurance, ISO & CMMI Standards (CO5). Deliverable: QA checklist, V&V note and review report (P72, P74, P75) + SEE-5 mock WBS.",
    "topics": [
      {
        "position": 1,
        "title": "Verification & Validation, Quality Assurance, ISO & CMMI Standards",
        "detail": "Verification & Validation, Quality Assurance, ISO & CMMI Standards"
      }
    ],
    "micro": {
      "methodology": "Methodology: Audit-style learning: students experience an ISO-style audit in class, then build QA and review artefacts. CMMI ladder game makes maturity levels memorable. SEE-5 mock closes the module.\n\nStudent participation: Students audit, review peer work, climb the CMMI ladder and attempt mock WBS.",
      "durationMins": 120,
      "activities": "",
      "alaMapping": "ATP 3, ATP 1, TPA - Expert Talks, SEE 5, SP - Quiz, ATP 6",
      "assessment": "",
      "outcomes": "QA checklist, V&V note and review report (P72, P74, P75) + SEE-5 mock WBS.",
      "homework": "",
      "resources": "QA checklist template, peer review forms, Draw.io, floor ladder tape.",
      "hookText": "Quality Audit Mock - ISO-style evidence checks.",
      "gameDetails": "Peer review of SRS/design using checklist.",
      "realLifeExamples": "TCS/Infosys CMMI Level 5, ISO 9001 documents, QA checklists, review logs.",
      "toolsProps": "QA checklist template, peer review forms, Draw.io, floor ladder tape.",
      "innovationTouch": "Audit role-play adds a professional flavour and prepares students for placements.",
      "studentParticipation": "CMMI Ladder physical game.",
      "tpaAtp7mMap": "ATP 3, ATP 1, TPA - Expert Talks, SEE 5, SP - Quiz, ATP 6",
      "planItems": []
    }
  },
  {
    "number": 45,
    "unitNumber": 5,
    "title": "Final Assessment, ALA 5 Showcase & Software Engineering Capstone Presentation",
    "coCode": "CO5",
    "overview": "Methodology: Celebration and consolidation: journey wall, capstone showcase, SEE practice and Jeopardy make closure both rigorous and joyful. Feedback gathers continuous improvement data.\n\nStudent participation: Students present, practise a full mock, play Jeopardy, reflect and submit ALA 5.",
    "objectives": "Master Final Assessment, ALA 5 Showcase & Software Engineering Capstone Presentation (CO5). Deliverable: ALA 5 PDF, capstone showcase, mock SEE sheets and course feedback.",
    "topics": [
      {
        "position": 1,
        "title": "Final Assessment, ALA 5 Showcase & Software Engineering Capstone Presentation",
        "detail": "Final Assessment, ALA 5 Showcase & Software Engineering Capstone Presentation"
      }
    ],
    "micro": {
      "methodology": "Methodology: Celebration and consolidation: journey wall, capstone showcase, SEE practice and Jeopardy make closure both rigorous and joyful. Feedback gathers continuous improvement data.\n\nStudent participation: Students present, practise a full mock, play Jeopardy, reflect and submit ALA 5.",
      "durationMins": 120,
      "activities": "",
      "alaMapping": "ATP 2, ALA 5, ATP 4, 7M - Projects, 7M - Communication Skill, TPA - Departmental Technical Events, SEE 1, SEE 2, SEE 3, SEE 4, SEE 5, TPA - Research Cell, SP - Quiz, ATP 5, ATP 1",
      "assessment": "",
      "outcomes": "ALA 5 PDF, capstone showcase, mock SEE sheets and course feedback.",
      "homework": "",
      "resources": "Slides, Padlet/Google Form, rubrics, Jeopardy template.",
      "hookText": "Journey Wall - favourite session stars and stories.",
      "gameDetails": "SE Jeopardy team game.",
      "realLifeExamples": "Mini-project case from each student, industrial problem ideas.",
      "toolsProps": "Slides, Padlet/Google Form, rubrics, Jeopardy template.",
      "innovationTouch": "Student feedback and badge ceremony make students feel heard and valued.",
      "studentParticipation": "Capstone Showcase with a Q&A panel.",
      "tpaAtp7mMap": "ATP 2, ALA 5, ATP 4, 7M - Projects, 7M - Communication Skill, TPA - Departmental Technical Events, SEE 1, SEE 2, SEE 3, SEE 4, SEE 5, TPA - Research Cell, SP - Quiz, ATP 5, ATP 1",
      "planItems": []
    }
  }
];
