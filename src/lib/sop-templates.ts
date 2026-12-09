import { getPlmSession, PLM_SESSIONS } from "./plm-activities";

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
  { id: "pre_t15_1", phase: "T-15 min", text: "Arrive early, connect laptop/HDMI, open SE Portal activity workspace & slideshow." },
  { id: "pre_t15_2", phase: "T-15 min", text: "Write Session Title, CO tag, and 3-column Board Plan on left/centre/right board panels." },
  { id: "pre_t15_3", phase: "T-15 min", text: "Test audio, projector focus, and seat/team arrangement before students enter." },
  { id: "pre_t15_4", phase: "T-15 min", text: "Arrange props/posters/kits on front desk ready for Hour 1 and Hour 2 transition." },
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

export const SOP_OBSERVATION_CRITERIA: SopObservationCriterion[] = [
  { id: "obs_1", label: "Hook grabbed attention in first 5 min (Predict step started cleanly)" },
  { id: "obs_2", label: "Previous session linked in 3 min (bridged Muddiest Point / recap)" },
  { id: "obs_3", label: "Concept demo worked live without avoidable delay" },
  { id: "obs_4", label: "Guided practice held students' attention & surfaced misconceptions" },
  { id: "obs_5", label: "Hands-on classroom / portal activity ran smoothly on schedule" },
  { id: "obs_6", label: "Every team produced the visible output & captured photo / portal proof" },
  { id: "obs_7", label: "Questioning reached silent & back-row students (Cold-Call / Think-Pair)" },
  { id: "obs_8", label: "Board plan & visual models remained clear, structured and readable" },
  { id: "obs_9", label: "Timing stayed on plan (hour break, show & share, exit ticket completed)" },
  { id: "obs_10", label: "Exit tickets & student feedback collected and checked before dismissal" },
];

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
