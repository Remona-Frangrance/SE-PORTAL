"use client";

import { useState } from "react";
import { Plus, Trash2, Play, Printer } from "lucide-react";
import type { ObservationTable } from "./types";

export interface DocumentWorkspaceState {
  systemName: string;
  sections: { heading: string; content: string }[];
  tableHeaders?: string[];
  tableRows?: string[][];
}

interface WireScreen {
  id: string;
  name: string;
  elements: string;
  nextScreen: string;
  principleNotes: string;
}

export interface WireframeWorkspaceState {
  appName: string;
  screens: WireScreen[];
  feedback: { user: string; task: string; issue: string; fix: string }[];
}

function defaultDocument(pNum: number, title: string, tables?: ObservationTable[]): DocumentWorkspaceState {
  // Give 1/4 starter scaffold + leave remaining 3/4 sections empty/prompted for student
  if (pNum === 22) {
    return {
      systemName: "Your Target Project SRS (e.g., Campus Portal)",
      sections: [
        { heading: "1. Introduction (Starter Sample)", content: "1.1 Purpose: Specifies requirements for ...\n1.2 Scope: Web application covering ..." },
        { heading: "2. Overall Description (Fill by Yourself)", content: "" },
        { heading: "3.1 External Interfaces (Fill by Yourself)", content: "" },
        { heading: "3.2 Functional Requirements — FR-1..FR-5 (Fill by Yourself)", content: "FR-1 (Sample): The system shall allow authorized users to log in.\nFR-2: " },
        { heading: "3.3 Measurable Non-Functional Requirements (Fill by Yourself)", content: "" },
      ],
    };
  }
  if (pNum === 73) {
    return {
      systemName: "Risk R-07 Mitigation Plan (1/4 Starter)",
      sections: [
        { heading: "1. Risk Exposure (Starter Sample)", content: "Probability: 2 × Impact: 5 = Exposure 10 (Medium)" },
        { heading: "2. Prevention / Mitigation Steps (Write 3 actions)", content: "" },
        { heading: "3. Monitoring Trigger & Contingency RPO/RTO (Write by yourself)", content: "" },
      ],
    };
  }
  const first = tables?.[0];
  const allRows = first?.rows.slice(1) ?? [];
  const starterCount = Math.max(1, Math.min(3, Math.ceil(allRows.length * 0.25)));
  const blankRows = allRows.length > starterCount
    ? Array.from({ length: Math.min(6, allRows.length - starterCount) }, () =>
        (first?.rows[0] ?? []).map(() => ""),
      )
    : [];
  return {
    systemName: title,
    sections: [
      { heading: "1. Context & Target System (Sample)", content: "State the system name & scope you selected." },
      { heading: "2. Your Findings & Analysis (Complete remaining 3/4)", content: "" },
      { heading: "3. Your Conclusion", content: "" },
    ],
    tableHeaders: first?.rows[0],
    tableRows: [...allRows.slice(0, starterCount).map((r) => [...r]), ...blankRows],
  };
}

export function DocumentStudio({
  pNum,
  title,
  tables,
  value,
  onChange,
}: {
  pNum: number;
  title: string;
  tables?: ObservationTable[];
  value?: DocumentWorkspaceState;
  onChange: (v: DocumentWorkspaceState) => void;
}) {
  const state = value && Array.isArray(value.sections) ? value : defaultDocument(pNum, title, tables);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-line bg-bg p-3">
        <input
          value={state.systemName}
          onChange={(e) => onChange({ ...state, systemName: e.target.value })}
          className="input max-w-md text-sm font-medium"
          placeholder="Document Title / Target System"
        />
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => onChange({ ...state, sections: [...state.sections, { heading: `${state.sections.length + 1}. New Section`, content: "" }] })}
            className="btn-ghost !py-1 text-xs"
          >
            <Plus className="mr-1 inline h-3.5 w-3.5" /> Add Section
          </button>
          <button type="button" onClick={() => window.print()} className="btn-ghost !py-1 text-xs">
            <Printer className="mr-1 inline h-3.5 w-3.5" /> Print / Save PDF
          </button>
        </div>
      </div>

      <div className="space-y-3">
        {state.sections.map((sec, idx) => (
          <div key={idx} className="rounded-lg border border-line bg-bg p-4 space-y-2">
            <div className="flex items-center justify-between gap-2">
              <input
                value={sec.heading}
                onChange={(e) => {
                  const next = [...state.sections];
                  next[idx] = { ...sec, heading: e.target.value };
                  onChange({ ...state, sections: next });
                }}
                className="input font-semibold text-sm"
              />
              {state.sections.length > 1 && (
                <button
                  type="button"
                  onClick={() => onChange({ ...state, sections: state.sections.filter((_, i) => i !== idx) })}
                  className="text-muted hover:text-danger"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              )}
            </div>
            <textarea
              rows={4}
              value={sec.content}
              onChange={(e) => {
                const next = [...state.sections];
                next[idx] = { ...sec, content: e.target.value };
                onChange({ ...state, sections: next });
              }}
              className="input text-sm"
            />
          </div>
        ))}
      </div>

      {state.tableHeaders && state.tableRows && (
        <div className="rounded-lg border border-line bg-bg p-4 space-y-2">
          <div className="flex items-center justify-between">
            <h4 className="text-xs font-semibold uppercase tracking-wide text-muted">Structured Evidence Table</h4>
            <button
              type="button"
              onClick={() =>
                onChange({
                  ...state,
                  tableRows: [...state.tableRows!, state.tableHeaders!.map(() => "")],
                })
              }
              className="btn-ghost !py-1 text-xs"
            >
              + Add Row
            </button>
          </div>
          <div className="overflow-x-auto rounded border border-line bg-surface">
            <table className="w-full text-xs">
              <thead className="border-b border-line bg-bg text-muted">
                <tr>{state.tableHeaders.map((h, i) => <th key={i} className="p-2 text-left">{h}</th>)}</tr>
              </thead>
              <tbody>
                {state.tableRows.map((r, rIdx) => (
                  <tr key={rIdx} className="border-b border-line last:border-0">
                    {state.tableHeaders!.map((_, cIdx) => (
                      <td key={cIdx} className="p-1">
                        <input
                          value={r[cIdx] ?? ""}
                          onChange={(e) => {
                            const next = state.tableRows!.map((row, ri) => (ri === rIdx ? row.map((c, ci) => (ci === cIdx ? e.target.value : c)) : row));
                            onChange({ ...state, tableRows: next });
                          }}
                          className="input !py-1 text-xs"
                        />
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}

function defaultWireframe(pNum: number): WireframeWorkspaceState {
  // 1/4 Starter Scaffold: 1 worked screen; student designs Screens 2-4
  return {
    appName: pNum === 6 ? "Student Attendance App (Paper Prototype)" : "Student Portal — UI Screens",
    screens: [
      { id: "s1", name: "S1. Login Screen (Starter Sample)", elements: "Logo, Enrollment ID, Masked Password, Primary Login CTA", nextScreen: "s2", principleNotes: "Simplicity + Error prevention" },
      { id: "s2", name: "S2. Dashboard (Design elements)", elements: "", nextScreen: "s3", principleNotes: "" },
      { id: "s3", name: "S3. Action Screen (Design elements)", elements: "", nextScreen: "s4", principleNotes: "" },
      { id: "s4", name: "S4. Confirmation / Report (Design elements)", elements: "", nextScreen: "s2", principleNotes: "" },
    ],
    feedback: [{ user: "Peer 1", task: "Complete core flow", issue: "", fix: "" }],
  };
}

export function WireframeStudio({
  pNum,
  value,
  onChange,
}: {
  pNum: number;
  value?: WireframeWorkspaceState;
  onChange: (v: WireframeWorkspaceState) => void;
}) {
  const state = value && Array.isArray(value.screens) ? value : defaultWireframe(pNum);
  const [previewIdx, setPreviewIdx] = useState(0);
  const [simulating, setSimulating] = useState(false);

  const curScreen = state.screens[previewIdx] ?? state.screens[0];

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-line bg-bg p-3">
        <input
          value={state.appName}
          onChange={(e) => onChange({ ...state, appName: e.target.value })}
          className="input max-w-sm text-sm font-medium"
        />
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => setSimulating(!simulating)}
            className={`btn-ghost !py-1 text-xs ${simulating ? "!border-accent !text-accent" : ""}`}
          >
            <Play className="mr-1 inline h-3.5 w-3.5" /> {simulating ? "Exit Walkthrough" : "Run Interactive Walkthrough"}
          </button>
          <button
            type="button"
            onClick={() =>
              onChange({
                ...state,
                screens: [...state.screens, { id: `s${Date.now()}`, name: `Screen ${state.screens.length + 1}`, elements: "Header, Content Card, Action Button", nextScreen: state.screens[0]?.id ?? "", principleNotes: "Consistency" }],
              })
            }
            className="btn-ghost !py-1 text-xs"
          >
            <Plus className="mr-1 inline h-3.5 w-3.5" /> Add Screen
          </button>
        </div>
      </div>

      {simulating && curScreen ? (
        <div className="mx-auto max-w-sm rounded-3xl border-4 border-slate-800 bg-surface p-5 shadow-xl space-y-4">
          <div className="flex items-center justify-between border-b border-line pb-2">
            <span className="text-xs font-bold uppercase tracking-wide text-brand">{curScreen.name}</span>
            <span className="text-[11px] text-muted">Prototype Mode</span>
          </div>
          <div className="space-y-2.5">
            {curScreen.elements.split(",").map((el, i) => {
              const label = el.trim();
              if (/button/i.test(label)) {
                return (
                  <button
                    key={i}
                    type="button"
                    onClick={() => {
                      const nextI = state.screens.findIndex((s) => s.id === curScreen.nextScreen);
                      setPreviewIdx(nextI >= 0 ? nextI : (previewIdx + 1) % state.screens.length);
                    }}
                    className="btn w-full text-xs"
                  >
                    {label} →
                  </button>
                );
              }
              if (/field|input|password|dropdown|picker/i.test(label)) {
                return <input key={i} readOnly placeholder={label} className="input text-xs" />;
              }
              return (
                <div key={i} className="rounded border border-dashed border-line bg-bg p-2.5 text-xs">
                  {label}
                </div>
              );
            })}
          </div>
          <p className="text-[11px] text-muted">UI Heuristic: {curScreen.principleNotes}</p>
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {state.screens.map((sc, idx) => (
            <div key={sc.id} className="rounded-xl border border-line bg-bg p-4 space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <input
                  value={sc.name}
                  onChange={(e) => {
                    const next = [...state.screens];
                    next[idx] = { ...sc, name: e.target.value };
                    onChange({ ...state, screens: next });
                  }}
                  className="input !py-1 text-xs font-bold"
                />
                {state.screens.length > 1 && (
                  <button
                    type="button"
                    onClick={() => onChange({ ...state, screens: state.screens.filter((x) => x.id !== sc.id) })}
                    className="text-muted hover:text-danger"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>
              <label className="block text-[11px] text-muted">
                UI Elements (comma-separated)
                <textarea
                  rows={3}
                  value={sc.elements}
                  onChange={(e) => {
                    const next = [...state.screens];
                    next[idx] = { ...sc, elements: e.target.value };
                    onChange({ ...state, screens: next });
                  }}
                  className="input mt-1 text-xs"
                />
              </label>
              <label className="block text-[11px] text-muted">
                Applied UI Principle / Notes
                <input
                  value={sc.principleNotes}
                  onChange={(e) => {
                    const next = [...state.screens];
                    next[idx] = { ...sc, principleNotes: e.target.value };
                    onChange({ ...state, screens: next });
                  }}
                  className="input mt-1 !py-1 text-xs"
                />
              </label>
            </div>
          ))}
        </div>
      )}

      <div className="rounded-lg border border-line bg-bg p-4 space-y-2">
        <div className="flex items-center justify-between">
          <h4 className="text-xs font-semibold uppercase tracking-wide text-muted">Peer Usability Feedback Log</h4>
          <button
            type="button"
            onClick={() => onChange({ ...state, feedback: [...state.feedback, { user: `User ${state.feedback.length + 1}`, task: "", issue: "", fix: "" }] })}
            className="btn-ghost !py-1 text-xs"
          >
            + Add Feedback
          </button>
        </div>
        <div className="grid gap-2">
          {state.feedback.map((f, i) => (
            <div key={i} className="grid gap-2 md:grid-cols-4">
              <input value={f.user} placeholder="User" onChange={(e) => { const next = [...state.feedback]; next[i] = { ...f, user: e.target.value }; onChange({ ...state, feedback: next }); }} className="input !py-1 text-xs" />
              <input value={f.task} placeholder="Task" onChange={(e) => { const next = [...state.feedback]; next[i] = { ...f, task: e.target.value }; onChange({ ...state, feedback: next }); }} className="input !py-1 text-xs" />
              <input value={f.issue} placeholder="Problem Faced" onChange={(e) => { const next = [...state.feedback]; next[i] = { ...f, issue: e.target.value }; onChange({ ...state, feedback: next }); }} className="input !py-1 text-xs" />
              <input value={f.fix} placeholder="UI Improvement" onChange={(e) => { const next = [...state.feedback]; next[i] = { ...f, fix: e.target.value }; onChange({ ...state, feedback: next }); }} className="input !py-1 text-xs" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
