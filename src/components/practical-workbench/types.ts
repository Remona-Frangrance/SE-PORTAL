export interface ExternalToolInfo {
  name: string;
  url: string;
  purpose: string;
}

export interface ObservationTable {
  heading?: string;
  rows: string[][];
}

export interface PracticalData {
  id: string;
  number: number;
  unitNumber: number | null;
  sessionNumbers: string | null;
  hours: number;
  title: string;
  description: string | null;
  aim: string | null;
  theory: string | null;
  instructions: string | null;
  toolsUsed: string | null;
  toolType: string | null;
  externalTools: ExternalToolInfo[] | null;
  observationTemplate: {
    notes?: string[];
    tables?: ObservationTable[];
  } | null;
  conclusion: string | null;
}

export interface DiagramNode {
  id: string;
  x: number;
  y: number;
  label: string;
  kind: "box" | "actor" | "oval" | "diamond" | "class" | "entity" | "note";
  details?: string;
  color?: string;
}

export interface DiagramEdge {
  id: string;
  from: string;
  to: string;
  label: string;
  style?: "solid" | "dashed";
}
