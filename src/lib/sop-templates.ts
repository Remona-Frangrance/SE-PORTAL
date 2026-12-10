import {
  CLASS_OBSERVATION_ITEMS,
  EHM_ACTIVITIES,
  getPlmSession,
  PLM_SESSIONS,
  PLM_SPECIAL_PLANS,
  TEACHING_TECHNIQUES,
} from "./plm-activities";

export interface SopChecklistItem {
  id: string;
  phase: string;
  text: string;
}

export interface SopObservationCriterion {
  id: string;
  label: string;
}

export const SOP_PRE_SESSION_ITEMS: SopChecklistItem[] = [
  { id: "pre_t3_1", phase: "T-3 days", text: "Read this SOP once completely; confirm physical room, projector, board and portal availability." },
  { id: "pre_t3_2", phase: "T-3 days", text: "Print or prepare team sheets, role cards, posters, markers, sticky notes and activity props." },
  { id: "pre_t2_1", phase: "T-2 days", text: "Open PPT/slides in classroom check; ensure portal unit notes & activity workspace match session number." },
  { id: "pre_t2_2", phase: "T-2 days", text: "Test every live demo, simulator, or code starter on classroom PC and student mobile view." },
  { id: "pre_t2_3", phase: "T-2 days", text: "Verify pre-work reading, practical link, or flipped-class pre-work announcement on SE Portal." },
  { id: "pre_t2_4", phase: "T-2 days", text: "Prepare quick exit-ticket prompt and QR / Activity link on screen for end-of-session evidence." },
  { id: "pre_t2_5", phase: "T-2 days", text: "Check student roster & last session Muddiest Point learning logs for misconceptions to revisit." },
  { id: "pre_t1_1", phase: "T-1 day", text: "Confirm classroom / lab bookings, whiteboard markers, duster, A4 blank sheets and backup prints." },
  { id: "pre_t1_2", phase: "T-1 day", text: "Prepare 1-page offline backup handover in case projector / internet slows down." },
  { id: "pre_t1_3", phase: "T-1 day", text: "Pin reminder announcement on SE Portal for any team props or practical prerequisites." },
  { id: "pre_t1_4", phase: "T-1 day", text: "Set phone silent and keep timer ready for timed rotations and POE pauses." },
  { id: "pre_t15_1", phase: "T-15 minutes (in the lab)", text: "Arrive early, connect laptop/HDMI, open SE Portal activity workspace & slideshow." },
  { id: "pre_t15_2", phase: "T-15 minutes (in the lab)", text: "Write Session Title, CO tag, and 3-column Board Plan on left/centre/right board panels." },
  { id: "pre_t15_3", phase: "T-15 minutes (in the lab)", text: "Test audio, projector focus, and seat/team arrangement before students enter." },
  { id: "pre_t15_4", phase: "T-15 minutes (in the lab)", text: "Arrange props/posters/kits on front desk ready for Hour 1 and Hour 2 transition." },
];

export const SOP_POST_SESSION_ITEMS: SopChecklistItem[] = [
  { id: "post_same_1", phase: "Same day", text: "Ensure students submitted their 1-line Exit Ticket, POE feedback, and activity photo proofs on SE Portal." },
  { id: "post_same_2", phase: "Same day", text: "Click whiteboard photo / preserve team poster artefacts as faculty proof if needed." },
  { id: "post_same_3", phase: "Same day", text: "Verify portal participation count and review any student mistakes logged during the activity." },
  { id: "post_same_4", phase: "Same day", text: "Mark attendance + record this Daily Session SOP Done/Missing status and quality self-check score." },
  { id: "post_24h_1", phase: "Within 24 hours", text: "Review student uploaded photos & practical starters; send short verification remarks where helpful." },
  { id: "post_24h_2", phase: "Within 24 hours", text: "Check Muddiest Point cluster from learning logs and list 1–2 clarification points for next opener." },
  { id: "post_24h_3", phase: "Within 24 hours", text: "Follow up on absent or non-participating students via portal announcement or lab slot." },
  { id: "post_24h_4", phase: "Within 24 hours", text: "Verify practical starter / home practice submissions aligned with today's session." },
  { id: "post_next_1", phase: "Before next session", text: "Prepare 5-minute recap hook answering today's top Muddiest Point and update next session's props." },
];

export const SOP_OBSERVATION_CRITERIA: SopObservationCriterion[] = CLASS_OBSERVATION_ITEMS.map(
  (label, idx) => ({ id: `obs_${idx + 1}`, label }),
);

export interface SessionSopTemplate {
  sessionNumber: number;
  sopCode: string;
  unitNumber: number;
  topic: string;
  sessionType: string;
  coCode: string;
  poCodes: string;
  learningOutcome: string;
  activityName: string;
  activityDescription: string;
  previousSessionTopic: string;
  nextSessionTopic: string;
  skills: string;
  booster: string;
  studentOutput: string;
  whatFacultyDoes: string;
  whatStudentsDo: string;
  ehmTag: string;
  atpTags: string;
  tpaTags: string;
  sevenMTags: string;
  alaTag: string;
  spTags: string;
  homePracticeTask: string;
  ifTimeShort: string;
  ifStruggle: string;
  expectedQuestion: string;
  exitTicketQuestion: string;
  preItems: SopChecklistItem[];
  procedureItems: SopChecklistItem[];
  postItems: SopChecklistItem[];
  observationCriteria: SopObservationCriterion[];
}

export function buildSessionSopTemplate(sessionNumber: number): SessionSopTemplate {
  const plan = getPlmSession(sessionNumber) ?? PLM_SESSIONS[0];
  const prev = getPlmSession(sessionNumber - 1);
  const next = getPlmSession(sessionNumber + 1);
  const sopCode = `SOP/SE/S${String(sessionNumber).padStart(2, "0")}`;

  const procedureItems: SopChecklistItem[] = [
    {
      id: "proc_hook",
      phase: "0–10 min · Hook & Predict",
      text: `Trigger Predict step: ${plan.poe.predictQuestion} | ${plan.hour1.split("|")[0]?.trim() || plan.topic}`,
    },
    {
      id: "proc_demo",
      phase: "10–35 min · Concept & Demo",
      text: `Live concept walk-through: ${plan.hour1} — Faculty: ${plan.whatFacultyDoes}`,
    },
    {
      id: "proc_practise",
      phase: "35–60 min · Guided Practice",
      text: `Run guided practice & Observe check (${plan.poe.observeTitle}) — surface early mistakes cleanly.`,
    },
    {
      id: "proc_brief",
      phase: "60–70 min · Task Brief & Teams",
      text: `Brief main activity "${plan.activityName}", team setup & scoring/proof rules (${plan.booster || "Peer Active Check"}).`,
    },
    {
      id: "proc_handson",
      phase: "70–105 min · Main Hands-On Activity",
      text: `${plan.activityDescription} (${plan.hour2}). Students: ${plan.whatStudentsDo}`,
    },
    {
      id: "proc_share",
      phase: "105–115 min · Show & Share + Proof",
      text: `Groups present deliverable (${plan.studentOutput}) and upload activity photo / interactive proof on SE Portal.`,
    },
    {
      id: "proc_exit",
      phase: "115–120 min · Exit Ticket & Close",
      text: `Collect Exit Ticket ("${plan.exitTicketQuestion}") + 4-option feedback & assign: ${plan.homePracticeTask}`,
    },
  ];

  return {
    sessionNumber,
    sopCode,
    unitNumber: plan.unitNumber,
    topic: plan.topic,
    sessionType: plan.sessionType,
    coCode: plan.coCode,
    poCodes: plan.poCodes,
    learningOutcome: plan.learningOutcome,
    activityName: plan.activityName,
    activityDescription: plan.activityDescription,
    previousSessionTopic: prev ? `S${prev.sessionNumber}: ${prev.topic}` : "Course Orientation / Baseline",
    nextSessionTopic: next ? `S${next.sessionNumber}: ${next.topic}` : "Course Revision & SEE Readiness",
    skills: plan.skills,
    booster: plan.booster,
    studentOutput: plan.studentOutput,
    whatFacultyDoes: plan.whatFacultyDoes,
    whatStudentsDo: plan.whatStudentsDo,
    ehmTag: plan.ehmTag,
    atpTags: plan.atpTags,
    tpaTags: plan.tpaTags,
    sevenMTags: plan.sevenMTags,
    alaTag: plan.alaTag,
    spTags: plan.spTags,
    homePracticeTask: plan.homePracticeTask,
    ifTimeShort: plan.ifTimeShort,
    ifStruggle: plan.ifStruggle,
    expectedQuestion: plan.expectedQuestion,
    exitTicketQuestion: plan.exitTicketQuestion,
    preItems: SOP_PRE_SESSION_ITEMS,
    procedureItems,
    postItems: SOP_POST_SESSION_ITEMS,
    observationCriteria: SOP_OBSERVATION_CRITERIA,
  };
}

const CO_DESCRIPTIONS: Record<string, string> = {
  CO1: "Understand software engineering fundamentals, software characteristics, process models and agile methodologies.",
  CO2: "Perform requirements engineering, elicitation, feasibility study and prepare IEEE-standard SRS documentation.",
  CO3: "Apply software design principles, architectural styles, user interface design and UML modelling diagrams.",
  CO4: "Execute software coding standards, unit/integration/system/acceptance testing techniques and debugging strategies.",
  CO5: "Estimate software projects, schedule WBS/CPM networks, manage risks, assure software quality (SQA/ISO/CMMI) and plan maintenance.",
};

const TAG_MEANINGS: Record<string, string> = {
  "ATP-1": "Industry-aligned technical skills & modern software engineering workflows",
  "ATP-2": "Outcome-driven learning & 100% conceptual clarity for university examinations",
  "ATP-3": "100% willingness to attend classes through engaging, skillful activities",
  "ATP-4": "Portfolio-ready mini-project & GitHub deliverables",
  "ATP-5A": "Peer-assisted support targeting 100% batch pass rate",
  "ATP-5B": "Communication, demo confidence and viva readiness",
  "ATP-5D": "Peer critique, rubric evaluation & constructive feedback",
  "ATP-5E": "Active digital portal tracking & leaderboard gamification",
  "ATP-6": "Real-world stakeholder & team communication discipline",
  "TPA-02": "Team-based collaborative engineering & design review",
  "TPA-03": "Oral pitch, presentation & defence skills",
  "TPA-04": "Structured questioning & client interviewing",
  "TPA-05": "Gallery showcase & structured rubric peer review",
  "TPA-06": "Agile sprint & Kanban task-board workflow simulation",
  "TPA-09": "Quantitative estimation, calculation Poker & matrix analysis",
  "TPA-16": "Visual classification & concept-mapping challenge",
  "TPA-19": "Real-world software failure & architectural case study analysis",
  "TPA-20": "Structured courtroom / role-play simulation",
  "7M-1": "Analytical & quantitative decision-making under constraints",
  "7M-2": "Design resilience, security & edge-case threat thinking",
  "7M-4": "Tool fluency (Draw.io, Jira/Trello, VS Code, Portal)",
  "7M-5": "System-level architectural & quality trade-off reasoning",
  "7M-7": "Team collaboration, empathy & leadership rotation",
};

export interface RichSopData {
  template: SessionSopTemplate;
  coDescription: string;
  creativeHomework: string;
  openBookQuestion: string;
  freeLinks: { label: string; url: string }[];
  poe: {
    predictQuestion: string;
    predictOptions: string[];
    observeTitle: string;
    observeExperiment: string;
    observePoints: string[];
    explainSummary: string;
    explainRule: string;
  };
  specialRunSheet: (typeof PLM_SPECIAL_PLANS)[number] | null;
  ehmDetail: (typeof EHM_ACTIVITIES)[number] | null;
  hour1Parts: string[];
  hour2Parts: string[];
  boardPoints: string[];
  liveReferenceCode: string;
  techniques: Array<{ name: string; time: string; steps: string; mistake: string }>;
  institutionalRows: Array<{ tag: string; meaning: string; delivery: string }>;
  vivaQuestions: Array<{ question: string; answer: string }>;
}

export function getRichSopDocumentData(sessionNumber: number): RichSopData {
  const plan = getPlmSession(sessionNumber) ?? PLM_SESSIONS[0];
  const template = buildSessionSopTemplate(sessionNumber);
  const specialRunSheet = PLM_SPECIAL_PLANS.find((s) => s.sessionNumber === sessionNumber) ?? null;
  const ehmDetail = EHM_ACTIVITIES.find((e) => e.tag === plan.ehmTag || e.session === sessionNumber) ?? null;

  const hour1Parts = plan.hour1.split("\n").map((s) => s.trim()).filter(Boolean);
  const hour2Parts = plan.hour2.split("\n").map((s) => s.trim()).filter(Boolean);

  const boardPoints = [
    `Topic Anchor (${plan.coCode}): ${plan.topic}`,
    `Learning Goal: ${plan.learningOutcome}`,
    `POE Predict Prompt: ${plan.poe.predictQuestion}`,
    ...(plan.poe.observePoints.slice(0, 2)),
    `Core Rule: ${plan.poe.explainRule}`,
  ].slice(0, 5);

  const liveReferenceCode = [
    `// Session ${sessionNumber}: ${plan.poe.observeTitle}`,
    `// Mode: ${plan.sessionType} | Activity: ${plan.activityName}`,
    ``,
    `1. PREDICT  -> ${plan.poe.predictQuestion}`,
    `2. OBSERVE  -> ${plan.poe.observeExperiment}`,
    ...plan.poe.observePoints.map((pt, i) => `   Step ${i + 1}: ${pt}`),
    `3. EXPLAIN  -> ${plan.poe.explainRule}`,
    `   Summary: ${plan.poe.explainSummary}`,
  ].join("\n");

  const matchedTechs = TEACHING_TECHNIQUES.filter((t) => {
    const desc = `${plan.activityName} ${plan.activityDescription} ${specialRunSheet?.method ?? ""}`.toLowerCase();
    if (desc.includes("sort") || desc.includes("hook")) return t.name.includes("Hook") || t.name.includes("Predict");
    if (desc.includes("court") || desc.includes("debate") || desc.includes("role")) return t.name.includes("Role") || t.name.includes("Debate");
    if (desc.includes("bug") || desc.includes("defect") || desc.includes("red pen")) return t.name.includes("Bug Hunt");
    if (desc.includes("sprint") || desc.includes("auction")) return t.name.includes("Sprint");
    return false;
  });

  const techniques = [
    ...(matchedTechs.length > 0 ? matchedTechs : [TEACHING_TECHNIQUES[1]]),
    TEACHING_TECHNIQUES[3],
    TEACHING_TECHNIQUES[14],
  ]
    .filter((t, idx, arr) => arr.findIndex((x) => x.name === t.name) === idx)
    .slice(0, 3);

  const rawTags = [
    ...plan.atpTags.split(","),
    ...plan.tpaTags.split(","),
    ...plan.sevenMTags.split(","),
    plan.alaTag !== "-" ? plan.alaTag : "",
    plan.spTags !== "-" ? plan.spTags : "",
    plan.ehmTag !== "-" ? plan.ehmTag : "",
  ]
    .map((s) => s.trim())
    .filter((s) => s && s !== "-");

  const institutionalRows = rawTags.slice(0, 6).map((tag) => ({
    tag,
    meaning:
      TAG_MEANINGS[tag] ??
      (tag.startsWith("EHM") && ehmDetail
        ? `${ehmDetail.title} (${ehmDetail.skill})`
        : tag.startsWith("ALA")
          ? "Active Learning Assignment milestone & deliverable showcase"
          : tag.startsWith("SP")
            ? "Student Portfolio / SE Portal verifiable skill artefact"
            : "Institutional Outcome-Based PLM Target"),
    delivery: `${plan.activityName} -> ${plan.studentOutput}`,
  }));

  const vivaQuestions = [
    {
      question: `What is the core engineering principle behind ${plan.activityName}?`,
      answer: plan.poe.explainRule,
    },
    {
      question: plan.expectedQuestion.split("?")[0] + "?",
      answer: plan.poe.explainSummary,
    },
    {
      question: `Why is "${plan.studentOutput}" important before moving to the next phase?`,
      answer: `It verifies ${plan.learningOutcome} and provides auditable engineering evidence (${plan.coCode}).`,
    },
  ];

  return {
    template,
    coDescription: CO_DESCRIPTIONS[plan.coCode] ?? CO_DESCRIPTIONS.CO1,
    creativeHomework: plan.creativeHomework,
    openBookQuestion: plan.openBookQuestion,
    freeLinks: plan.freeLinks,
    poe: plan.poe,
    specialRunSheet,
    ehmDetail,
    hour1Parts,
    hour2Parts,
    boardPoints,
    liveReferenceCode,
    techniques,
    institutionalRows,
    vivaQuestions,
  };
}
