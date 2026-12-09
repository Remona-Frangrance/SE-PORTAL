import type { EngineSessionMeta } from "@/lib/engine-types";

export const SESSION_ENGINE_REGISTRY: Record<number, EngineSessionMeta> = {
  1: { sessionNumber: 1, title: "Software Sorting Hat + Pitch Wall", engines: ["A", "K"], engineSummary: "20 Software Cards (Predict → Reveal) + Live Pitch Wall with Upvotes" },
  2: { sessionNumber: 2, title: "Crisis Museum + Crisis Court", engines: ["A", "G", "K"], engineSummary: "6 Failure Cards, Root-Cause Tagging & Live Court Jury Vote" },
  3: { sessionNumber: 3, title: "SE Myth Busters + Quality Radar", engines: ["A", "E"], engineSummary: "Swipe Myth Cards + Interactive 7-Slider ISO Quality Radar Chart" },
  4: { sessionNumber: 4, title: "SDLC Relay + Fee Receipt Journey", engines: ["B", "E"], engineSummary: "Drag Artefacts to SDLC Phases + Live Online Fee Receipt Animation" },
  5: { sessionNumber: 5, title: "Umbrella Escape Room + Mini Git", engines: ["I", "E"], engineSummary: "5 Locked Project Scenarios + Live Browser Git Commit/Rollback Lab" },
  6: { sessionNumber: 6, title: "Paper Bridge Race (Physical Companion)", physicalCompanion: true, engines: ["E"], engineSummary: "Waterfall vs Incremental Two-Lane Simulation & Client Satisfaction Meter" },
  7: { sessionNumber: 7, title: "Paper Prototype + Spiral Loop", engines: ["D", "E"], engineSummary: "Clickable 3-Screen Wireframe Builder + 4-Quadrant Spiral Animator" },
  8: { sessionNumber: 8, title: "Manifesto Remix & Cost Curve", engines: ["E", "K"], engineSummary: "Draw Your Cost-of-Change Curve vs Reality + 'Agile or Not?' Live Wall" },
  9: { sessionNumber: 9, title: "Scrum Paper-Plane Sprint (Physical Companion)", physicalCompanion: true, engines: ["E"], engineSummary: "Sprint Backlog, Live Timer, Daily Standup & Auto Burndown Chart" },
  10: { sessionNumber: 10, title: "Req. Telephone Chain + Stakeholder Bingo", engines: ["F"], engineSummary: "Live Diff Telephone Chain Across Classmates + Stakeholder Bingo Grid" },
  11: { sessionNumber: 11, title: "Client Interview + Bad Question Detector", engines: ["F", "A"], engineSummary: "Interactive Stakeholder Interview with Hidden Needs + Bad Question Cards" },
  12: { sessionNumber: 12, title: "Campus Safari Observation Companion", physicalCompanion: true, engines: ["H"], engineSummary: "Field Observation Log + Photo/Proof Upload Filling Task-Analysis Template" },
  13: { sessionNumber: 13, title: "Rule Detective · 2^n Decision Table", engines: ["H", "G"], engineSummary: "Policy-to-Decision Table Builder + Auto-Detector for Uncovered Rules" },
  14: { sessionNumber: 14, title: "100-Coin Requirement Auction", engines: ["K"], engineSummary: "Live 100-Coin Bidding Compared Side-by-Side Against MoSCoW Priority" },
  15: { sessionNumber: 15, title: "Requirement Types Jigsaw + Rewriter", engines: ["B", "H"], engineSummary: "Timed Drag-Drop Sort (FR/NFR/Constraint/Interface) + Measurable Number Check" },
  16: { sessionNumber: 16, title: "AI Draft vs. Red Pen SRS Audit", engines: ["G"], engineSummary: "Tap Ambiguous Weasel Words in AI SRS & Score Against Hidden Answer Key" },
  17: { sessionNumber: 17, title: "SRS Formal Inspection + RTM Builder", engines: ["G", "H"], engineSummary: "Spot 8 Planted SRS Defects on Timer + Build Traceability Matrix (RTM)" },
  18: { sessionNumber: 18, title: "SRS Café + ER Diagram Builder (Physical Companion)", physicalCompanion: true, engines: ["D", "J"], engineSummary: "Cardinality-Validating ER Builder + Peer-Review Rubric Gallery" },
  19: { sessionNumber: 19, title: "Lego Blueprint + Black-Box Machine (Physical Companion)", physicalCompanion: true, engines: ["B", "E"], engineSummary: "Timed Build With vs Without Blueprint + Guess-the-Rule Black Box" },
  20: { sessionNumber: 20, title: "Coupling & Cohesion Tug-of-War", engines: ["A"], engineSummary: "Predict Good vs Spaghetti Snippet, Commit & Name Exact Coupling/Cohesion" },
  21: { sessionNumber: 21, title: "Act-the-Architecture Live Hop Trace", engines: ["E"], engineSummary: "Toggle MVC / Layered / Microservices & Step Request Packet Hop-by-Hop" },
  22: { sessionNumber: 22, title: "Worst-UI Heuristic Makeover", engines: ["G"], engineSummary: "Click Broken UI Elements, Tag Nielsen Heuristic + Before/After Slider" },
  23: { sessionNumber: 23, title: "Hacker vs. Defender + STRIDE Locks", engines: ["F", "I"], engineSummary: "Safe SQLi Login Sandbox (Red Attack vs Blue Patch) + STRIDE Card Sort" },
  24: { sessionNumber: 24, title: "Story-to-Use-Case Diagram Studio", engines: ["D"], engineSummary: "Build Use-Case Actors & «include»/«extend» Links with Live Notation Checker" },
  25: { sessionNumber: 25, title: "Human Class Diagram → Code Generator", engines: ["D"], engineSummary: "Assemble Class Boxes & Relationships -> Auto-Generate Java / Python Code" },
  26: { sessionNumber: 26, title: "Animated Vending-Machine State Chart", engines: ["E"], engineSummary: "Fire Real Events (Coin, Select, Cancel, Restock) & Watch State Transitions" },
  27: { sessionNumber: 27, title: "Sequence Diagram Studio + Rubric Gallery", engines: ["D", "J"], engineSummary: "Build Lifeline Message Sequences + Peer-Review Rubric Gallery" },
  28: { sessionNumber: 28, title: "CRC Card Builder + Token-Passing Sim", engines: ["D", "F"], engineSummary: "Create CRC Cards & Run Scenario to Watch Token Pass Between Classes" },
  29: { sessionNumber: 29, title: "Clean Code Clinic + Inline Lint Review", engines: ["G"], engineSummary: "Inspect Messy Code with Live Lint Rules & Post Inline Review Comments" },
  30: { sessionNumber: 30, title: "README Stranger Test + Bug-or-Feature Poll", engines: ["J", "C"], engineSummary: "Log Stranger Stuck-Points in Peer README + Live Poll & Leaderboard" },
  31: { sessionNumber: 31, title: "Test-First Bug Bounty Sandbox", engines: ["G", "H"], engineSummary: "Write BVA/ECP Test Case First to Unlock Points While Catching Live Form Bugs" },
  32: { sessionNumber: 32, title: "Debug Detective + Cyclomatic Complexity", engines: ["E"], engineSummary: "Step Through Code Branches & Count Basis Paths V(G) from Control-Flow Graph" },
  33: { sessionNumber: 33, title: "Stub & Driver Integration Theatre", engines: ["E"], engineSummary: "Plug Stubs/Drivers into Missing Modules & Animate Integration Order" },
  34: { sessionNumber: 34, title: "AI Test Audit + Multi-Device Preview", engines: ["G"], engineSummary: "Spot Gaps in AI-Generated Test Cases + Live Mobile/Tablet/Desktop Switcher" },
  35: { sessionNumber: 35, title: "Load-It-Yourself Server Queue Lab", engines: ["E"], engineSummary: "1–1000 Concurrent Users Slider + Live Response-Time Knee Curve" },
  36: { sessionNumber: 36, title: "Bug Triage Meeting + Report Validator", engines: ["F", "K"], engineSummary: "Place Bugs on Severity × Priority Grid + Validate Complete Bug Report" },
  37: { sessionNumber: 37, title: "PM Hot-Seat W5HH Canvas", engines: ["H"], engineSummary: "Interactive 7-Field W5HH Project Charter with Random Stakeholder Question Draw" },
  38: { sessionNumber: 38, title: "Sticky-Note WBS + 100%-Rule Checker", engines: ["D"], engineSummary: "Build Work Breakdown Tree & Validate Every Level Sums to 100%" },
  39: { sessionNumber: 39, title: "Estimation Planning Poker + FP Calculator", engines: ["K", "H"], engineSummary: "Live Planning Poker Votes + Auto-Checked Function Point Calculator" },
  40: { sessionNumber: 40, title: "Gantt Bar Builder + Delay Cascade", engines: ["E"], engineSummary: "Adjust Task Timeline & Inject Delay to Watch Downstream Slippage Cascade" },
  41: { sessionNumber: 41, title: "Critical Path Escape Race + Pass Animator", engines: ["I", "H"], engineSummary: "Unlock Each CPM Node Formula Clue -> Animate Forward & Backward Pass" },
  42: { sessionNumber: 42, title: "3-Min Pre-Mortem Storm + Risk Statement Builder", engines: ["B"], engineSummary: "Timed Drag-Drop Risk Classifier + 'If / Then / Consequence' Risk Builder" },
  43: { sessionNumber: 43, title: "Risk Poker 5×5 Live Heatmap", engines: ["K", "H"], engineSummary: "Vote Probability & Impact -> Watch Live 5×5 Heatmap & Exposure Score" },
  44: { sessionNumber: 44, title: "CMMI 5-Level Ladder + ISO Audit", engines: ["B", "J"], engineSummary: "Drag Process Scenarios onto CMMI Levels 1–5 + ISO Compliance Scorer" },
  45: { sessionNumber: 45, title: "Capstone Demo Day + SE Jeopardy (Physical Companion)", physicalCompanion: true, engines: ["J", "C"], engineSummary: "Judge Panel Rubric Scorer + Multi-Team SE Jeopardy Quiz Board & Leaderboard" },
};

/* ---------- S1: 20 Sorting Hat Cards ---------- */
export interface SortingPredictCard {
  id: string;
  name: string;
  clue: string;
  type: "System Software" | "Application / Web" | "Embedded Firmware" | "AI / Engineering" | "Hardware (Not Software!)";
  domain: string;
  explanation: string;
  emoji: string;
}

export const S1_SORTING_CARDS: SortingPredictCard[] = [
  { id: "c1", name: "PhonePe / UPI App", clue: "Mobile wallet for instant QR payments", type: "Application / Web", domain: "FinTech Mobile", explanation: "End-user consumer app running over OS APIs and banking gateways.", emoji: "📱" },
  { id: "c2", name: "Linux Kernel", clue: "Schedules CPU threads & allocates RAM", type: "System Software", domain: "Operating System", explanation: "Core system software managing hardware resources for all user apps.", emoji: "🐧" },
  { id: "c3", name: "Car ABS Brake Controller", clue: "Fires brake valves in 2 milliseconds", type: "Embedded Firmware", domain: "Automotive Real-Time", explanation: "Hard real-time embedded firmware running inside microcontroller ROM.", emoji: "🚗" },
  { id: "c4", name: "Phone Li-Ion Battery", clue: "Stores 5000 mAh chemical energy", type: "Hardware (Not Software!)", domain: "Physical Hardware", explanation: "Hardware wears out physically along the Bathtub curve; software does not.", emoji: "🔋" },
  { id: "c5", name: "ChatGPT / Gemini LLM", clue: "Predicts tokens using transformer weights", type: "AI / Engineering", domain: "Generative AI", explanation: "Non-deterministic statistical ML software trained over GPU clusters.", emoji: "✨" },
  { id: "c6", name: "CoWIN / DigiLocker", clue: "National citizen certificate portal", type: "Application / Web", domain: "GovTech Web", explanation: "Browser/cloud web application backed by national identity APIs.", emoji: "🌐" },
  { id: "c7", name: "ISRO Aditya-L1 Flight Code", clue: "Keeps spacecraft oriented in orbit", type: "Embedded Firmware", domain: "Aerospace Real-Time", explanation: "Safety-critical onboard embedded flight software.", emoji: "🛰️" },
  { id: "c8", name: "GCC / LLVM Compiler", clue: "Turns C++ source into machine code", type: "System Software", domain: "Developer Toolchain", explanation: "System utility translating high-level code into executable binaries.", emoji: "⚙️" },
  { id: "c9", name: "AutoCAD 3D Modeler", clue: "Calculates bridge stress finite elements", type: "AI / Engineering", domain: "CAD Simulation", explanation: "Number-crunching scientific & engineering software.", emoji: "📐" },
  { id: "c10", name: "SanDisk USB Pendrive", clue: "Plastic casing + NAND flash chips", type: "Hardware (Not Software!)", domain: "Storage Hardware", explanation: "Tangible storage hardware — manufactured, not engineered in code.", emoji: "💾" },
  { id: "c11", name: "Microwave Magnetron Timer", clue: "Runs keypad & defrost heat cycles", type: "Embedded Firmware", domain: "Home Appliance", explanation: "Dedicated embedded firmware locked inside appliance silicon.", emoji: "⏲️" },
  { id: "c12", name: "Spotify Music Streamer", clue: "Adaptive bitrate playlists over CDN", type: "Application / Web", domain: "Consumer Media", explanation: "Client/cloud consumer entertainment application.", emoji: "🎧" },
  { id: "c13", name: "NVIDIA CUDA Driver", clue: "Bridges PyTorch calls to GPU cores", type: "System Software", domain: "Device Driver", explanation: "Low-level system driver interfacing hardware directly with software.", emoji: "🖥️" },
  { id: "c14", name: "IRCTC Train Booking", clue: "Handles 25,000 Tatkal bookings/sec", type: "Application / Web", domain: "High-Scale E-Commerce", explanation: "Transaction-heavy distributed web application.", emoji: "🚆" },
  { id: "c15", name: "Pacemaker Heart Pulse Code", clue: "Triggers electrical beat when pulse drops", type: "Embedded Firmware", domain: "Medical Safety-Critical", explanation: "Zero-tolerance embedded medical firmware.", emoji: "❤️" },
  { id: "c16", name: "Fiber Optic Router Cable", clue: "Transmits pulses of glass light", type: "Hardware (Not Software!)", domain: "Network Physical Layer", explanation: "Physical network cable, not a software artifact.", emoji: "🔌" },
  { id: "c17", name: "TensorFlow Neural Trainer", clue: "Backpropagates gradients on datasets", type: "AI / Engineering", domain: "ML Infrastructure", explanation: "Engineering/AI numerical computation library.", emoji: "🧠" },
  { id: "c18", name: "PostgreSQL Query Engine", clue: "Maintains ACID transactions & B-trees", type: "System Software", domain: "Database Engine", explanation: "System infrastructure software powering data storage cleanly.", emoji: "🗄️" },
  { id: "c19", name: "Flipkart Delivery Tracker", clue: "Live courier GPS map for buyers", type: "Application / Web", domain: "Logistics Web/App", explanation: "Full-stack business & consumer application.", emoji: "📦" },
  { id: "c20", name: "ATM Cash Dispenser PLC", clue: "Counts bills & locks vault sensors", type: "Embedded Firmware", domain: "Banking Embedded", explanation: "Hardware-bound embedded controller communicating with ATM network.", emoji: "🏧" },
];

export const S2_FAILURE_CARDS = [
  { id: "f1", title: "Ariane-5 Explosion (1996)", metric: "$370M Lost in 37s", clue: "Reused Ariane-4 rocket trajectory code without checking horizontal velocity range.", options: ["Reused unchecked 64-bit → 16-bit cast", "Power battery died", "SQL injection attack"], expected: "Reused unchecked 64-bit → 16-bit cast", reason: "Reusing old software outside its tested operational limits caused integer overflow." },
  { id: "f2", title: "Therac-25 Radiation Overdose", metric: "Severe Fatalities", clue: "Fast typist edited prescription mode faster than screen updated hardware beam magnets.", options: ["Race condition & zero hardware interlock", "Monitor cable unplugged", "Firewall blocked clinic"], expected: "Race condition & zero hardware interlock", reason: "Software race condition + removing physical safety interlocks was fatal." },
  { id: "f3", title: "Knight Capital Trading Crash", metric: "$440M Lost in 45 min", clue: "Deployed new code to 7 servers, missed the 8th server which triggered dead flag 'Power Peg'.", options: ["Manual deployment & dead legacy flag", "DDOS attack", "Hard drive full"], expected: "Manual deployment & dead legacy flag", reason: "Inconsistent deployment + unremoved dead flags caused catastrophic trades." },
  { id: "f4", title: "Y2K Date Rollover Bug", metric: "$300B Global Fix", clue: "Stored year 1999 as '99' to save memory, making 2000 look like 1900.", options: ["Shortsighted 2-digit year data assumption", "RAM speed slow", "Wrong CSS theme"], expected: "Shortsighted 2-digit year data assumption", reason: "Fixed schema assumptions break when software outlives initial decades." },
  { id: "f5", title: "CrowdStrike BSOD Outage (2024)", metric: "8.5 Million Windows Crashes", clue: "Bad kernel-level channel configuration file pushed globally at once.", options: ["Zero staged canary rollout on kernel update", "Keyboard firmware bug", "HTML typo"], expected: "Zero staged canary rollout on kernel update", reason: "Kernel-level files without canary rollouts and bounds validation brick entire fleets." },
  { id: "f6", title: "IRCTC 10:00 AM Tatkal Freeze", metric: "Millions of Timeouts", clue: "Huge synchronized concurrency spike hit unindexed session locks.", options: ["Capacity/concurrency design bottleneck", "Monitor resolution", "Clock skew"], expected: "Capacity/concurrency design bottleneck", reason: "Load & bottleneck modeling prevents sudden 100× peak collapse." },
];

export const S3_MYTH_CARDS = [
  { id: "m1", myth: "\"If we are behind schedule, just add 5 more programmers to finish faster!\"", expected: "FALSE (Myth)", reason: "Brooks' Law: Adding people late makes a project EVEN LATER due to onboarding & N(N-1)/2 communication channels." },
  { id: "m2", myth: "\"Once code compiles and runs cleanly, our software engineering job is basically done!\"", expected: "FALSE (Myth)", reason: "60–70% of total lifecycle cost happens AFTER first delivery during Maintenance & Evolution." },
  { id: "m3", myth: "\"Writing clear SRS & design models upfront slows down coding.\"", expected: "FALSE (Myth)", reason: "Catching a bug in SRS costs 1× vs 100× in Production — clean upfront engineering accelerates delivery." },
  { id: "m4", myth: "\"Quality means fast speed only — usability and maintainability don't affect budget.\"", expected: "FALSE (Myth)", reason: "ISO 25010 defines 8 balanced quality pillars; poor maintainability multiplies every future feature's cost." },
];

export const S11_QUESTION_CARDS = [
  { id: "q1", question: "\"So you definitely want an AI chatbot on the homepage, right?\"", expected: "BAD (Leading Question)", reason: "Forces your own idea onto the client instead of uncovering their real bottleneck." },
  { id: "q2", question: "\"Walk me through the hardest 15 minutes of your morning counter rush.\"", expected: "GOOD (Open Probing)", reason: "Invites concrete workflow stories that reveal hidden pain points." },
  { id: "q3", question: "\"What happens today when two students claim the exact same library book?\"", expected: "GOOD (Exception Probe)", reason: "Uncovers critical edge cases & business rules early." },
  { id: "q4", question: "\"Should the button be blue or green?\"", expected: "BAD (Premature UI Bike-Shedding)", reason: "Wastes scarce stakeholder discovery time on minor cosmetics before core scope is settled." },
];

export const S20_TUG_CARDS = [
  { id: "k1", snippet: "function calcTax(subtotal: number) { return subtotal * 0.18; }", expected: "GOOD · Data Coupling + Functional Cohesion", reason: "Single clear responsibility taking only the exact primitive data needed." },
  { id: "k2", snippet: "function processOrder() { /* mutates global.userSession & prints PDF & sends email */ }", expected: "BAD · Common Coupling + Coincidental Cohesion", reason: "Mutates shared global state and mixes unrelated responsibilities in one blob." },
  { id: "k3", snippet: "authModule.internalFlag = true; // bypasses AuthService API directly", expected: "BAD · Content Coupling (Worst!)", reason: "Reaches directly inside another module's private internals." },
  { id: "k4", snippet: "pipe(parseCsv, validateRows, computeTotals) // each returns clean object", expected: "GOOD · Sequential Cohesion", reason: "Output of each clean step flows directly as input to the next." },
];

export const S4_DRAG_DATA = {
  timerSeconds: 150,
  buckets: [
    { id: "comm", label: "1. Communication", tone: "border-indigo-400 bg-indigo-50 text-indigo-900" },
    { id: "plan", label: "2. Planning", tone: "border-sky-400 bg-sky-50 text-sky-900" },
    { id: "mod", label: "3. Modeling", tone: "border-emerald-400 bg-emerald-50 text-emerald-900" },
    { id: "con", label: "4. Construction", tone: "border-amber-400 bg-amber-50 text-amber-900" },
    { id: "dep", label: "5. Deployment", tone: "border-purple-400 bg-purple-50 text-purple-900" },
    { id: "mnt", label: "6. Maintenance", tone: "border-rose-400 bg-rose-50 text-rose-900" },
  ],
  items: [
    { id: "a1", label: "Client Kickoff Notes & Scope Brief", bucket: "comm", wrongHint: "Scope alignment happens first in Communication!" },
    { id: "a2", label: "PERT Cost Estimate & Risk Matrix", bucket: "plan", wrongHint: "Estimating schedule & risk belongs in Planning." },
    { id: "a3", label: "ER Diagram + Use-Case Wireframes", bucket: "mod", wrongHint: "Blueprints & architecture diagrams belong in Modeling." },
    { id: "a4", label: "TypeScript API + JUnit / Vitest Suite", bucket: "con", wrongHint: "Coding & unit testing happen in Construction." },
    { id: "a5", label: "Docker Release + User Feedback Poll", bucket: "dep", wrongHint: "Shipping software to users is Deployment." },
    { id: "a6", label: "Year-3 OS Upgrade & Hotfix Patch", bucket: "mnt", wrongHint: "Post-delivery evolution is Maintenance." },
  ],
};

export const S15_DRAG_DATA = {
  timerSeconds: 180,
  buckets: [
    { id: "fr", label: "Functional (FR)", tone: "border-indigo-400 bg-indigo-50 text-indigo-900" },
    { id: "nfr", label: "Non-Functional (NFR)", tone: "border-emerald-400 bg-emerald-50 text-emerald-900" },
    { id: "con", label: "Constraint", tone: "border-amber-400 bg-amber-50 text-amber-900" },
    { id: "int", label: "External Interface", tone: "border-violet-400 bg-violet-50 text-violet-900" },
  ],
  items: [
    { id: "r1", label: "Student can download fee receipt PDF", bucket: "fr", wrongHint: "That describes a user-facing system action (FR)." },
    { id: "r2", label: "Page loads under 800ms for 1,000 concurrent users", bucket: "nfr", wrongHint: "Speed & scalability targets are Non-Functional (NFR)." },
    { id: "r3", label: "Must comply with AICTE & GDPR data retention law", bucket: "con", wrongHint: "Legal/tech rules restricting design freedom are Constraints." },
    { id: "r4", label: "Connect via REST Webhook to Razorpay UPI Gateway", bucket: "int", wrongHint: "APIs talking to outside software/hardware are External Interfaces." },
    { id: "r5", label: "99.95% uptime during exam week", bucket: "nfr", wrongHint: "Availability SLA is a measurable quality (NFR)." },
    { id: "r6", label: "Faculty can reply to student doubt threads", bucket: "fr", wrongHint: "System capability for faculty users is Functional (FR)." },
  ],
};

export const S19_DRAG_DATA = {
  timerSeconds: 120,
  buckets: [
    { id: "auth", label: "1. Auth Interface", tone: "border-indigo-400 bg-indigo-50 text-indigo-900" },
    { id: "biz", label: "2. Core Logic Module", tone: "border-emerald-400 bg-emerald-50 text-emerald-900" },
    { id: "data", label: "3. Data Repository", tone: "border-amber-400 bg-amber-50 text-amber-900" },
  ],
  items: [
    { id: "l1", label: "JWT Cookie Verifier Brick", bucket: "auth", wrongHint: "Security verification belongs on the Auth entry layer." },
    { id: "l2", label: "Role Guard Middleware", bucket: "auth", wrongHint: "Role checks guard entry right inside Auth Interface." },
    { id: "l3", label: "Calculate Fee & Penalty Brick", bucket: "biz", wrongHint: "Pure business rules stay isolated in Core Logic Module." },
    { id: "l4", label: "Validate Order Stock Brick", bucket: "biz", wrongHint: "Domain checks live inside Core Logic." },
    { id: "l5", label: "Prisma / SQL Connection Pool", bucket: "data", wrongHint: "Raw storage details stay hidden in Data Repository." },
    { id: "l6", label: "Cached Query Index Brick", bucket: "data", wrongHint: "Storage indexing is hidden inside Data Repository." },
  ],
};

export const S42_DRAG_DATA = {
  timerSeconds: 180,
  buckets: [
    { id: "proj", label: "Project Risk (People/Schedule)", tone: "border-indigo-400 bg-indigo-50 text-indigo-900" },
    { id: "tech", label: "Technical Risk (Design/Infra)", tone: "border-amber-400 bg-amber-50 text-amber-900" },
    { id: "biz", label: "Business Risk (Market/Sponsor)", tone: "border-rose-400 bg-rose-50 text-rose-900" },
  ],
  items: [
    { id: "rk1", label: "Lead API engineer falls sick before demo", bucket: "proj", wrongHint: "Staffing & timeline hits are Project Risks." },
    { id: "rk2", label: "Third-party OCR SDK breaks on iOS 19", bucket: "tech", wrongHint: "SDK incompatibility is a Technical Risk." },
    { id: "rk3", label: "University shifts budget to different tool", bucket: "biz", wrongHint: "Funding & adoption shifts are Business Risks." },
    { id: "rk4", label: "Postgres deadlocks at 2,000 writes/sec", bucket: "tech", wrongHint: "Architecture scaling failure is Technical." },
    { id: "rk5", label: "Scope creep doubles features without extra weeks", bucket: "proj", wrongHint: "Schedule/resource crunch is a Project Risk." },
    { id: "rk6", label: "Rival free portal launches one week earlier", bucket: "biz", wrongHint: "Market competition is a Business Risk." },
  ],
};

export const S44_DRAG_DATA = {
  timerSeconds: 180,
  buckets: [
    { id: "l1", label: "L1 · Initial (Ad-hoc Heroics)", tone: "border-rose-400 bg-rose-50 text-rose-900" },
    { id: "l2", label: "L2 · Managed (Project Tracking)", tone: "border-amber-400 bg-amber-50 text-amber-900" },
    { id: "l3", label: "L3 · Defined (Org Standard Process)", tone: "border-indigo-400 bg-indigo-50 text-indigo-900" },
    { id: "l4", label: "L4 · Quantitatively Managed (Metrics)", tone: "border-sky-400 bg-sky-50 text-sky-900" },
    { id: "l5", label: "L5 · Optimizing (Continuous Kaizen)", tone: "border-emerald-400 bg-emerald-50 text-emerald-900" },
  ],
  items: [
    { id: "cm1", label: "Success relies on 1 late-night star coder saving chaos", bucket: "l1", wrongHint: "Chaotic hero-dependent teams sit at Level 1 Initial." },
    { id: "cm2", label: "Each project has its own Git, budget & sprint schedule", bucket: "l2", wrongHint: "Basic project-by-project discipline is Level 2 Managed." },
    { id: "cm3", label: "Entire company follows shared SRS, review & CI checklists", bucket: "l3", wrongHint: "Org-wide tailored standards define Level 3 Defined." },
    { id: "cm4", label: "Defects/KLOC & velocity are tracked statistically via control charts", bucket: "l4", wrongHint: "Statistical quantitative quality control is Level 4." },
    { id: "cm5", label: "Retrospectives root-cause eliminate bug classes automatically", bucket: "l5", wrongHint: "Self-improving innovation is Level 5 Optimizing." },
  ],
};
