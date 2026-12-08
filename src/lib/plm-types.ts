export interface PoeStageData {
  predictQuestion: string;
  predictOptions: string[];
  pauseSeconds: number;
  observeTitle: string;
  observeExperiment: string;
  observePoints: string[];
  explainSummary: string;
  explainRule: string;
}

export interface PlmSessionPlan {
  sessionNumber: number;
  unitNumber: number;
  topic: string;
  sessionType: "Regular" | "PLM Special" | "Flipped" | "PLM Special - Flipped";
  coCode: string;
  poCodes: string;
  learningOutcome: string;
  hour1: string;
  hour2: string;
  activityName: string;
  activityDescription: string;
  whatFacultyDoes: string;
  whatStudentsDo: string;
  skills: string;
  booster: string;
  studentOutput: string;
  creativeHomework: string;
  ifTimeShort: string;
  ifStruggle: string;
  ehmTag: string;
  atpTags: string;
  tpaTags: string;
  sevenMTags: string;
  alaTag: string;
  spTags: string;
  expectedQuestion: string;
  openBookQuestion: string;
  exitTicketQuestion: string;
  freeLinks: { label: string; url: string }[];
  homePracticeTask: string;
  poe: PoeStageData;
}

export interface PlmSpecialRunSheet {
  sessionNumber: number;
  unit: string;
  activityName: string;
  method: string;
  learningObjective: string;
  facultyPrep: string;
  studentPrep: string;
  stepByStepTiming: string;
  roleOfFaculty: string;
  roleOfStudents: string;
  groupSetup: string;
  deliverable: string;
  quickRubric: string;
  skills: string;
  backupPlan: string;
  tags: string;
}
