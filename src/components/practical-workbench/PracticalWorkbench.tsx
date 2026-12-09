"use client";

import { useState, useTransition } from "react";
import { BookOpen, Wrench, ExternalLink, Save, Send, Download, Printer, CheckCircle2, MessageSquare } from "lucide-react";
import { savePracticalWorkspace } from "@/actions/student";
import type { PracticalData } from "./types";
import { DiagramStudio } from "./DiagramStudio";
import { MatrixStudio } from "./MatrixStudio";
import { KanbanStudio, GanttStudio } from "./KanbanGanttStudio";
import { DocumentStudio, WireframeStudio } from "./DocumentWireframeStudio";
import { CodeStudio, TestingStudio } from "./CodeTestingStudio";

export function PracticalWorkbench({
  practical,
  initialWorkspace,
  submissionStatus,
  feedbackList = [],
  readOnly = false,
}: {
  practical: PracticalData;
  initialWorkspace?: any;
  submissionStatus?: string;
  feedbackList?: { id: string; body: string; marks: number | null; createdAt: string | Date; authorName: string }[];
  readOnly?: boolean;
}) {
  const [tab, setTab] = useState<"studio" | "manual">("studio");
  const [workspace, setWorkspace] = useState<any>(() => initialWorkspace ?? { studio: undefined, prediction: "", externalUrl: "", studentNotes: "" });
  const [status, setStatus] = useState(submissionStatus || "NOT_STARTED");
  const [msg, setMsg] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();

  const tType = (practical.toolType || "REPORT").toUpperCase();
  const studioVal = workspace?.studio;
  const setStudioVal = (next: any) => setWorkspace((prev: any) => ({ ...(prev || {}), studio: next }));

  function handleSave(submit: boolean) {
    if (readOnly) return;
    setMsg(null);
    startTransition(async () => {
      try {
        await savePracticalWorkspace({ practicalId: practical.id, workspace, submit });
        setStatus(submit ? "SUBMITTED" : "IN_PROGRESS");
        setMsg(submit ? "Submitted to faculty for review." : "Draft saved to your account.");
      } catch (e: any) {
        setMsg(e?.message || "Failed to save work.");
      }
    });
  }

  function exportJson() {
    const blob = new Blob([JSON.stringify({ practical: `P${practical.number}`, title: practical.title, workspace }, null, 2)], {
      type: "application/json",
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `practical-${practical.number}-workspace.json`;
    a.click();
    URL.revokeObjectURL(url);
  }

  const studioLabel =
    ["FLOWCHART", "UML", "ER", "CLASS", "SEQUENCE", "ACTIVITY", "WBS", "CPM"].includes(tType)
      ? `${tType} Diagram & Modeling Studio`
      : tType === "MATRIX"
      ? "Interactive Table, Matrix & Estimator Studio"
      : tType === "KANBAN"
      ? "Agile Scrum Board & Burndown Studio"
      : tType === "GANTT"
      ? "Gantt Timeline & SPI Progress Studio"
      : tType === "WIREFRAME"
      ? "Multi-Screen UI Wireframe & Prototype Studio"
      : tType === "CODE"
      ? "Code Standards, Review & Docs Studio"
      : ["TESTCASE", "BUGREPORT"].includes(tType)
      ? "Test Suite, EP/BVA & Bug Report Studio"
      : "IEEE SRS & Engineering Report Studio";

  return (
    <div className="space-y-5">
      {/* Header & Tools Launcher */}
      <div className="rounded-xl border border-line bg-surface p-5 space-y-4">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-1 max-w-3xl">
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="rounded bg-brand/10 px-2 py-0.5 font-semibold text-brand">Practical {practical.number}</span>
              {practical.unitNumber && <span className="rounded bg-bg px-2 py-0.5 text-muted">Unit {practical.unitNumber}</span>}
              {practical.sessionNumbers && <span className="rounded bg-bg px-2 py-0.5 text-muted">Session(s) {practical.sessionNumbers}</span>}
              <span className="rounded bg-bg px-2 py-0.5 text-muted">{practical.hours} Hrs</span>
              <span className="rounded bg-emerald-500/10 px-2 py-0.5 font-medium text-emerald-700 dark:text-emerald-300">{status}</span>
            </div>
            <h2 className="text-xl font-bold">{practical.title}</h2>
            {practical.aim && <p className="text-sm text-muted"><strong>Aim:</strong> {practical.aim}</p>}
          </div>

          {!readOnly && (
            <div className="flex flex-wrap gap-2">
              <button type="button" disabled={pending} onClick={() => handleSave(false)} className="btn-ghost text-xs">
                <Save className="mr-1.5 inline h-3.5 w-3.5" /> Save Draft
              </button>
              <button type="button" disabled={pending} onClick={() => handleSave(true)} className="btn text-xs">
                <Send className="mr-1.5 inline h-3.5 w-3.5" /> {status === "SUBMITTED" ? "Resubmit" : "Submit Practical"}
              </button>
              <button type="button" onClick={exportJson} className="btn-ghost text-xs">
                <Download className="mr-1 inline h-3.5 w-3.5" /> JSON
              </button>
              <button type="button" onClick={() => window.print()} className="btn-ghost text-xs">
                <Printer className="mr-1 inline h-3.5 w-3.5" /> Print
              </button>
            </div>
          )}
        </div>

        {msg && (
          <div className="flex items-center gap-2 rounded-lg border border-accent/40 bg-accent/10 px-3 py-2 text-xs text-accent">
            <CheckCircle2 className="h-4 w-4 shrink-0" /> {msg}
          </div>
        )}

        {/* Software Tools Mentioned & Launchers */}
        <div className="rounded-lg border border-line bg-bg p-3 space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
            <span className="font-semibold">
              Recommended Software & Virtual Labs ({practical.toolsUsed || "Built-in Portal Workbench"}):
            </span>
          </div>
          <div className="flex flex-wrap gap-2">
            {(practical.externalTools ?? []).map((tool) => (
              <a
                key={tool.name}
                href={tool.url}
                target="_blank"
                rel="noreferrer"
                title={tool.purpose}
                className="inline-flex items-center gap-1.5 rounded-md border border-line bg-surface px-2.5 py-1 text-xs font-medium hover:border-brand hover:text-brand"
              >
                {tool.name} <ExternalLink className="h-3 w-3" />
              </a>
            ))}
          </div>
        </div>

        {/* Tab Switcher */}
        <div className="flex gap-2 border-b border-line pt-1">
          <button
            type="button"
            onClick={() => setTab("studio")}
            className={`flex items-center gap-1.5 border-b-2 px-3 py-2 text-sm font-medium ${tab === "studio" ? "border-brand text-brand" : "border-transparent text-muted hover:text-ink"}`}
          >
            <Wrench className="h-4 w-4" /> Interactive Studio ({studioLabel})
          </button>
          <button
            type="button"
            onClick={() => setTab("manual")}
            className={`flex items-center gap-1.5 border-b-2 px-3 py-2 text-sm font-medium ${tab === "manual" ? "border-brand text-brand" : "border-transparent text-muted hover:text-ink"}`}
          >
            <BookOpen className="h-4 w-4" /> {readOnly ? "Full Lab Manual & Key" : "Lab Manual & 1/4 Starter Sample"}
          </button>
        </div>
      </div>

      {/* Feedback History */}
      {feedbackList.length > 0 && (
        <div className="rounded-xl border border-brand/30 bg-brand/5 p-4 space-y-2">
          <h3 className="flex items-center gap-1.5 text-sm font-semibold text-brand">
            <MessageSquare className="h-4 w-4" /> Faculty Review & Marks
          </h3>
          {feedbackList.map((f) => (
            <div key={f.id} className="rounded-lg bg-surface p-3 text-sm border border-line">
              <div className="flex justify-between text-xs text-muted mb-1">
                <span>Reviewed by {f.authorName}</span>
                {f.marks !== null && <span className="font-bold text-ink">Score: {f.marks}</span>}
              </div>
              <p>{f.body}</p>
            </div>
          ))}
        </div>
      )}

      {tab === "studio" ? (
        <div className="rounded-xl border border-line bg-surface p-5 space-y-5">
          {/* 1/4 Scaffold Notice + Student Prediction Step */}
          {!readOnly && (
            <div className="rounded-xl border border-indigo-200 bg-indigo-50/70 p-4 space-y-2.5">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                <span className="font-bold text-indigo-900">
                  1/4 Starter Guide · Predict &amp; Complete Remaining 3/4 Yourself
                </span>
                <span className="rounded-full bg-indigo-600 px-2.5 py-0.5 font-semibold text-white">
                  25% Sample Given · 75% Student Work
                </span>
              </div>
              <input
                value={workspace.prediction ?? ""}
                onChange={(e) => setWorkspace((prev: any) => ({ ...(prev || {}), prediction: e.target.value }))}
                placeholder="Predict First: Before completing the rest of the table/diagram, what pattern or result do you expect?"
                className="w-full rounded-lg border border-indigo-200 bg-white px-3.5 py-2 text-sm outline-none focus:border-indigo-500"
              />
            </div>
          )}

          {["FLOWCHART", "UML", "ER", "CLASS", "SEQUENCE", "ACTIVITY", "WBS", "CPM"].includes(tType) ? (
            <DiagramStudio pNum={practical.number} toolType={tType} value={studioVal} onChange={setStudioVal} />
          ) : tType === "MATRIX" ? (
            <MatrixStudio pNum={practical.number} tables={practical.observationTemplate?.tables} value={studioVal} onChange={setStudioVal} />
          ) : tType === "KANBAN" ? (
            <KanbanStudio pNum={practical.number} value={studioVal} onChange={setStudioVal} />
          ) : tType === "GANTT" ? (
            <GanttStudio pNum={practical.number} value={studioVal} onChange={setStudioVal} />
          ) : tType === "WIREFRAME" ? (
            <WireframeStudio pNum={practical.number} value={studioVal} onChange={setStudioVal} />
          ) : tType === "CODE" ? (
            <CodeStudio pNum={practical.number} value={studioVal} onChange={setStudioVal} />
          ) : ["TESTCASE", "BUGREPORT"].includes(tType) ? (
            <TestingStudio pNum={practical.number} toolType={tType} value={studioVal} onChange={setStudioVal} />
          ) : (
            <DocumentStudio
              pNum={practical.number}
              title={practical.title}
              tables={practical.observationTemplate?.tables}
              value={studioVal}
              onChange={setStudioVal}
            />
          )}

          {/* External Tool Link / Personal Submission Notes */}
          <div className="grid gap-4 border-t border-line pt-4 md:grid-cols-2">
            <label className="text-xs font-medium text-muted">
              External Tool Link (Draw.io / Figma / Trello / GitHub / Google Sheet URL)
              <input
                type="url"
                disabled={readOnly}
                value={workspace.externalUrl ?? ""}
                onChange={(e) => setWorkspace((prev: any) => ({ ...(prev || {}), externalUrl: e.target.value }))}
                placeholder="https://..."
                className="input mt-1 text-xs"
              />
            </label>
            <label className="text-xs font-medium text-muted">
              Student Practical Reflection / Conclusion
              <input
                disabled={readOnly}
                value={workspace.studentNotes ?? ""}
                onChange={(e) => setWorkspace((prev: any) => ({ ...(prev || {}), studentNotes: e.target.value }))}
                placeholder="What did you verify or learn from this practical?"
                className="input mt-1 text-xs"
              />
            </label>
          </div>
        </div>
      ) : (
        <div className="rounded-xl border border-line bg-surface p-6 space-y-5 text-sm">
          {practical.description && (
            <div>
              <h3 className="font-semibold text-base mb-1">Description</h3>
              <p className="text-muted whitespace-pre-line">{practical.description}</p>
            </div>
          )}
          {practical.theory && (
            <div>
              <h3 className="font-semibold text-base mb-1">Theory</h3>
              <p className="text-muted whitespace-pre-line leading-relaxed">{practical.theory}</p>
            </div>
          )}
          {practical.instructions && (
            <div>
              <h3 className="font-semibold text-base mb-1">Procedure</h3>
              <p className="text-muted whitespace-pre-line leading-relaxed">{practical.instructions}</p>
            </div>
          )}
          {practical.observationTemplate?.notes && practical.observationTemplate.notes.length > 0 && (
            <div>
              <h3 className="font-semibold text-base mb-1">Implementation / Observation Notes</h3>
              <div className="rounded-lg border border-line bg-bg p-4 font-mono text-xs whitespace-pre-wrap">
                {practical.observationTemplate.notes.join("\n")}
              </div>
            </div>
          )}
          {(practical.observationTemplate?.tables ?? []).map((tbl, idx) => {
            const allRows = tbl.rows.slice(1);
            const shownRows = readOnly
              ? allRows
              : allRows.slice(0, Math.max(2, Math.min(4, Math.ceil(allRows.length * 0.25))));
            const remainingCount = Math.max(0, allRows.length - shownRows.length);
            return (
              <div key={idx} className="space-y-1.5">
                {tbl.heading && (
                  <h4 className="font-semibold text-xs uppercase tracking-wide text-muted">
                    {tbl.heading} {!readOnly && remainingCount > 0 ? `(Showing 1/4 Starter Sample · Complete remaining ${remainingCount}+ rows in Studio)` : ""}
                  </h4>
                )}
                <div className="overflow-x-auto rounded-lg border border-line">
                  <table className="w-full text-xs">
                    <thead className="border-b border-line bg-bg text-left">
                      <tr>{(tbl.rows[0] ?? []).map((h, i) => <th key={i} className="p-2.5 font-semibold">{h}</th>)}</tr>
                    </thead>
                    <tbody>
                      {shownRows.map((r, ri) => (
                        <tr key={ri} className="border-b border-line last:border-0">
                          {r.map((cell, ci) => <td key={ci} className="p-2.5">{cell}</td>)}
                        </tr>
                      ))}
                      {!readOnly && remainingCount > 0 && (
                        <tr className="bg-indigo-50/60 text-indigo-800 font-semibold">
                          <td colSpan={tbl.rows[0]?.length ?? 1} className="p-2.5 text-center">
                            … Remaining {remainingCount} entries intentionally left for YOU to predict &amp; complete in the Interactive Studio tab!
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            );
          })}
          {practical.conclusion && readOnly && (
            <div>
              <h3 className="font-semibold text-base mb-1">Conclusion (Faculty Key)</h3>
              <p className="text-muted leading-relaxed">{practical.conclusion}</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
