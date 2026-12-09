"use client";

import { Download, Plus, Trash2, Calculator } from "lucide-react";
import type { ObservationTable } from "./types";

export interface MatrixWorkspaceState {
  headers: string[];
  rows: string[][];
  summary?: string;
  // Estimation calculator state (P61)
  locModules?: { module: string; loc: number }[];
  productivity?: number;
  salaryPerPm?: number;
  fpCounts?: { label: string; count: number; weight: number }[];
  sumGsc?: number;
}

function defaultMatrixFromTemplate(pNum: number, tables?: ObservationTable[]): MatrixWorkspaceState {
  if (pNum === 61) {
    // Give 1/4 starter scaffold (first 2 modules/rows pre-filled; remaining 3/4 empty for student)
    return {
      headers: ["Component", "Count", "Weight", "FP"],
      rows: [
        ["External Inputs (EI)", "10", "4", "40"],
        ["External Outputs (EO)", "0", "5", "0"],
        ["External Inquiries (EQ)", "0", "4", "0"],
        ["Internal Logical Files (ILF)", "0", "10", "0"],
        ["External Interface Files (EIF)", "0", "7", "0"],
      ],
      locModules: [
        { module: "Authentication (Sample)", loc: 600 },
        { module: "Student Management (Sample)", loc: 1500 },
        { module: "Attendance (Fill LOC)", loc: 0 },
        { module: "Marks & Result (Fill LOC)", loc: 0 },
        { module: "Fee Management (Fill LOC)", loc: 0 },
        { module: "Reports (Fill LOC)", loc: 0 },
        { module: "User Interface (Fill LOC)", loc: 0 },
      ],
      productivity: 400,
      salaryPerPm: 40000,
      fpCounts: [
        { label: "External Inputs (EI) — Sample", count: 10, weight: 4 },
        { label: "External Outputs (EO) — Fill count", count: 0, weight: 5 },
        { label: "External Inquiries (EQ) — Fill count", count: 0, weight: 4 },
        { label: "Internal Logical Files (ILF) — Fill count", count: 0, weight: 10 },
        { label: "External Interface Files (EIF) — Fill count", count: 0, weight: 7 },
      ],
      sumGsc: 0,
    };
  }
  const first = tables?.[0];
  if (first && first.rows.length > 1) {
    const headers = first.rows[0];
    const allDataRows = first.rows.slice(1);
    const starterCount = Math.max(2, Math.min(4, Math.ceil(allDataRows.length * 0.25)));
    const targetTotal = Math.max(allDataRows.length, 8);
    const starterRows = allDataRows.slice(0, starterCount).map((r) => [...r]);
    const blankRows = Array.from({ length: Math.max(4, targetTotal - starterCount) }, (_, idx) =>
      headers.map((h, ci) =>
        ci === 0 && /^(sr|#|id|no)/i.test(h.trim()) ? String(starterCount + idx + 1) : "",
      ),
    );
    return {
      headers,
      rows: [...starterRows, ...blankRows],
    };
  }
  return {
    headers: ["ID", "Item / Software / Requirement", "Category / Priority", "Remarks / Status"],
    rows: [
      ["1", "Sample Starter Entry 1", "Sample Category", "Example"],
      ["2", "Sample Starter Entry 2", "Sample Category", "Example"],
      ...Array.from({ length: 6 }, (_, i) => [String(i + 3), "", "", ""]),
    ],
  };
}

export function MatrixStudio({
  pNum,
  tables,
  value,
  onChange,
}: {
  pNum: number;
  tables?: ObservationTable[];
  value?: MatrixWorkspaceState;
  onChange: (v: MatrixWorkspaceState) => void;
}) {
  const state = value && Array.isArray(value.headers) ? value : defaultMatrixFromTemplate(pNum, tables);

  function exportCsv() {
    const esc = (c: string) => `"${String(c ?? "").replace(/"/g, '""')}"`;
    const csv = [state.headers.map(esc).join(","), ...state.rows.map((r) => r.map(esc).join(","))].join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `practical-${pNum}-matrix.csv`;
    a.click();
    URL.revokeObjectURL(url);
  }

  // Risk Exposure detector if columns contain P and I
  const pIdx = state.headers.findIndex((h) => /^p(\s*\(|$|\s*prob)/i.test(h.trim()));
  const iIdx = state.headers.findIndex((h) => /^i(\s*\(|$|\s*imp)/i.test(h.trim()));

  // Summary grouping on col 2 (useful for P2 Category pivot & P27 MoSCoW)
  const pivotCounts: Record<string, number> = {};
  if (state.headers.length >= 3) {
    for (const r of state.rows) {
      const k = (r[2] || "Unspecified").trim();
      pivotCounts[k] = (pivotCounts[k] || 0) + 1;
    }
  }

  // Estimation calculations for P61
  const locTotal = (state.locModules ?? []).reduce((a, b) => a + (Number(b.loc) || 0), 0);
  const kloc = locTotal / 1000;
  const prod = Number(state.productivity) || 400;
  const sal = Number(state.salaryPerPm) || 40000;
  const locEffort = locTotal / prod;
  const locCost = locEffort * sal;
  const ufp = (state.fpCounts ?? []).reduce((a, b) => a + (Number(b.count) || 0) * (Number(b.weight) || 0), 0);
  const vaf = 0.65 + 0.01 * (Number(state.sumGsc) || 0);
  const fp = ufp * vaf;
  const klocFromFp = (fp * 53) / 1000;
  const cocomoEffort = klocFromFp > 0 ? 2.4 * Math.pow(klocFromFp, 1.05) : 0;
  const cocomoDevTime = cocomoEffort > 0 ? 2.5 * Math.pow(cocomoEffort, 0.38) : 0;

  return (
    <div className="space-y-5">
      {pNum === 61 && state.locModules && state.fpCounts && (
        <div className="grid gap-4 rounded-lg border border-line bg-bg p-4 lg:grid-cols-2">
          <div className="space-y-3">
            <h4 className="flex items-center gap-2 font-semibold">
              <Calculator className="h-4 w-4 text-brand" /> A. LOC & Productivity Estimator
            </h4>
            <div className="space-y-1.5">
              {state.locModules.map((m, idx) => (
                <div key={idx} className="flex items-center gap-2 text-xs">
                  <input
                    value={m.module}
                    onChange={(e) => {
                      const next = [...state.locModules!];
                      next[idx] = { ...next[idx], module: e.target.value };
                      onChange({ ...state, locModules: next });
                    }}
                    className="input !py-1 flex-1 text-xs"
                  />
                  <input
                    type="number"
                    value={m.loc}
                    onChange={(e) => {
                      const next = [...state.locModules!];
                      next[idx] = { ...next[idx], loc: Number(e.target.value) || 0 };
                      onChange({ ...state, locModules: next });
                    }}
                    className="input !py-1 w-24 text-xs"
                  />
                </div>
              ))}
            </div>
            <div className="grid grid-cols-2 gap-2 text-xs">
              <label>
                Productivity (LOC/PM)
                <input
                  type="number"
                  value={prod}
                  onChange={(e) => onChange({ ...state, productivity: Number(e.target.value) || 1 })}
                  className="input mt-1 !py-1 text-xs"
                />
              </label>
              <label>
                Cost / Person-Month (Rs.)
                <input
                  type="number"
                  value={sal}
                  onChange={(e) => onChange({ ...state, salaryPerPm: Number(e.target.value) || 0 })}
                  className="input mt-1 !py-1 text-xs"
                />
              </label>
            </div>
            <div className="rounded bg-surface p-3 text-xs">
              <p>Total Size: <strong>{locTotal.toLocaleString()} LOC</strong> ({kloc.toFixed(2)} KLOC)</p>
              <p>LOC Effort: <strong>{locEffort.toFixed(2)} person-months</strong> | Est. Cost: <strong>Rs. {Math.round(locCost).toLocaleString("en-IN")}</strong></p>
            </div>
          </div>

          <div className="space-y-3">
            <h4 className="flex items-center gap-2 font-semibold">
              <Calculator className="h-4 w-4 text-accent" /> B. Function Point & Basic COCOMO
            </h4>
            <div className="space-y-1.5">
              {state.fpCounts.map((f, idx) => (
                <div key={idx} className="grid grid-cols-[1fr_70px_70px_60px] items-center gap-2 text-xs">
                  <span className="truncate font-medium">{f.label}</span>
                  <input
                    type="number"
                    value={f.count}
                    onChange={(e) => {
                      const next = [...state.fpCounts!];
                      next[idx] = { ...next[idx], count: Number(e.target.value) || 0 };
                      onChange({ ...state, fpCounts: next });
                    }}
                    className="input !py-1 text-xs"
                  />
                  <input
                    type="number"
                    value={f.weight}
                    onChange={(e) => {
                      const next = [...state.fpCounts!];
                      next[idx] = { ...next[idx], weight: Number(e.target.value) || 0 };
                      onChange({ ...state, fpCounts: next });
                    }}
                    className="input !py-1 text-xs"
                  />
                  <span className="text-right font-semibold">{f.count * f.weight}</span>
                </div>
              ))}
            </div>
            <label className="block text-xs">
              Sum of 14 GSC Ratings (0–70):
              <input
                type="number"
                min={0}
                max={70}
                value={state.sumGsc ?? 42}
                onChange={(e) => onChange({ ...state, sumGsc: Number(e.target.value) || 0 })}
                className="input mt-1 !py-1 w-28 text-xs"
              />
            </label>
            <div className="rounded bg-surface p-3 text-xs space-y-0.5">
              <p>UFP = <strong>{ufp}</strong> | VAF = <strong>{vaf.toFixed(2)}</strong> | Adjusted FP = <strong>{fp.toFixed(2)}</strong></p>
              <p>Java LOC (53/FP) = <strong>{(klocFromFp * 1000).toFixed(0)} LOC</strong> ({klocFromFp.toFixed(2)} KLOC)</p>
              <p>COCOMO Effort E = <strong>{cocomoEffort.toFixed(2)} PM</strong> | Dev Time D = <strong>{cocomoDevTime.toFixed(1)} months</strong></p>
            </div>
          </div>
        </div>
      )}

      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => onChange({ ...state, rows: [...state.rows, state.headers.map((_, i) => (i === 0 ? String(state.rows.length + 1) : ""))] })}
            className="btn-ghost !py-1.5 text-xs"
          >
            <Plus className="mr-1 inline h-3.5 w-3.5" /> Add Row
          </button>
          {Object.keys(pivotCounts).length > 1 && Object.keys(pivotCounts).length <= 12 && (
            <div className="flex flex-wrap gap-1.5 text-xs">
              {Object.entries(pivotCounts).map(([k, count]) => (
                <span key={k} className="rounded-full border border-line bg-bg px-2.5 py-0.5">
                  {k}: <strong>{count}</strong>
                </span>
              ))}
            </div>
          )}
        </div>
        <button type="button" onClick={exportCsv} className="btn-ghost !py-1.5 text-xs">
          <Download className="mr-1 inline h-3.5 w-3.5" /> Export CSV
        </button>
      </div>

      <div className="overflow-x-auto rounded-lg border border-line">
        <table className="w-full text-xs">
          <thead className="border-b border-line bg-bg text-left text-muted">
            <tr>
              {state.headers.map((h, cIdx) => (
                <th key={cIdx} className="p-2.5 font-semibold">{h}</th>
              ))}
              {pIdx >= 0 && iIdx >= 0 && <th className="p-2.5 font-semibold">Live Risk Score</th>}
              <th className="w-10 p-2" />
            </tr>
          </thead>
          <tbody>
            {state.rows.map((row, rIdx) => {
              const pVal = pIdx >= 0 ? Number(row[pIdx]) : NaN;
              const iVal = iIdx >= 0 ? Number(row[iIdx]) : NaN;
              const score = !isNaN(pVal) && !isNaN(iVal) ? pVal * iVal : null;
              return (
                <tr key={rIdx} className="border-b border-line last:border-0">
                  {state.headers.map((_, cIdx) => (
                    <td key={cIdx} className="p-1.5">
                      <input
                        value={row[cIdx] ?? ""}
                        onChange={(e) => {
                          const next = state.rows.map((r, ri) => (ri === rIdx ? r.map((c, ci) => (ci === cIdx ? e.target.value : c)) : r));
                          onChange({ ...state, rows: next });
                        }}
                        className="input !py-1 text-xs"
                      />
                    </td>
                  ))}
                  {pIdx >= 0 && iIdx >= 0 && (
                    <td className="p-2">
                      {score !== null ? (
                        <span
                          className={`rounded px-2 py-0.5 font-semibold ${
                            score >= 15
                              ? "bg-rose-100 text-rose-700 dark:bg-rose-950 dark:text-rose-300"
                              : score >= 6
                              ? "bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300"
                              : "bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300"
                          }`}
                        >
                          {score} ({score >= 15 ? "High" : score >= 6 ? "Med" : "Low"})
                        </span>
                      ) : "—"}
                    </td>
                  )}
                  <td className="p-1.5 text-center">
                    <button
                      type="button"
                      onClick={() => onChange({ ...state, rows: state.rows.filter((_, i) => i !== rIdx) })}
                      className="text-muted hover:text-danger"
                      title="Delete row"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <label className="block text-xs font-medium text-muted">
        Student Analysis & Observations
        <textarea
          rows={3}
          placeholder="Summarize key findings, pivot analysis, or risk decisions from this matrix..."
          value={state.summary ?? ""}
          onChange={(e) => onChange({ ...state, summary: e.target.value })}
          className="input mt-1 text-sm"
        />
      </label>
    </div>
  );
}
