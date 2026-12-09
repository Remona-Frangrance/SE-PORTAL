"use client";

import { Plus, Trash2, CheckCircle2, AlertTriangle } from "lucide-react";

export interface CodeWorkspaceState {
  originalCode: string;
  refactoredCode: string;
  documentation: string;
  reviewComments: { line: string; issue: string; severity: string; fix: string }[];
}

export interface TestWorkspaceState {
  testCases: { id: string; technique: string; description: string; input: string; expected: string; actual: string; status: "Pass" | "Fail" | "Pending" }[];
  bugReport?: {
    bugId: string;
    title: string;
    module: string;
    environment: string;
    steps: string;
    expected: string;
    actual: string;
    severity: "Critical" | "Major" | "Minor" | "Trivial";
    priority: "Urgent" | "High" | "Medium" | "Low";
    status: string;
    suggestedFix: string;
  };
}

function defaultCode(pNum: number): CodeWorkspaceState {
  // 1/4 Starter Scaffold: give original messy code + 1 example review item; student refactors & documents!
  if (pNum === 44) {
    return {
      originalCode: `public class a{public static void main(String[] x){int a=80,b=70,c=90;int t=a+b+c;double p=t/3;System.out.println(p);}}`,
      refactoredCode: `/**\n * TODO: Refactor class 'a' with meaningful names, constants & double division.\n */\npublic class GradeCalculator {\n    // Write clean methods here...\n}`,
      documentation: "",
      reviewComments: [
        { line: "1", issue: "Sample: Single-letter identifier 'a', 'b', 'c'", severity: "Medium", fix: "Rename meaningfully (add remaining issues below!)" },
      ],
    };
  }
  if (pNum === 45) {
    return {
      originalCode: `public class Avg {\n  static double f(int[] a) {\n    int s = 0;\n    for (int i = 0; i <= a.length; i++) {\n      s = s + a[i];\n    }\n    return s / a.length;\n  }\n}`,
      refactoredCode: `public class Avg {\n    // TODO: Fix bounds bug, integer division & empty array guard\n}`,
      documentation: "",
      reviewComments: [
        { line: "4", issue: "Sample: Loop i <= a.length overflows bounds", severity: "Critical", fix: "Use i < a.length (find more issues!)" },
      ],
    };
  }
  return {
    originalCode: `public class PrimeChecker {\n    static boolean isPrime(int n) {\n        if (n <= 1) return false;\n        for (int i = 2; i * i <= n; i++) {\n            if (n % i == 0) return false;\n        }\n        return true;\n    }\n}`,
    refactoredCode: `/** Add full Javadoc, edge-case guards & tests here */\npublic class PrimeChecker {\n}`,
    documentation: "",
    reviewComments: [{ line: "1", issue: "Sample: Missing Javadoc comments", severity: "Low", fix: "Document inputs, outputs & limits" }],
  };
}

export function CodeStudio({
  pNum,
  value,
  onChange,
}: {
  pNum: number;
  value?: CodeWorkspaceState;
  onChange: (v: CodeWorkspaceState) => void;
}) {
  const state = value && typeof value.refactoredCode === "string" ? value : defaultCode(pNum);

  // Live lightweight style lint feedback
  const lintWarnings: string[] = [];
  if (!state.refactoredCode.includes("/**")) lintWarnings.push("Missing Javadoc / block doc comment (/** ... */).");
  if (/System\.out/.test(state.refactoredCode) && state.refactoredCode.split("\n").length < 5) lintWarnings.push("Format code across readable indented lines.");
  if (/\b[a-z]\b\s*=/.test(state.refactoredCode) && !/for\s*\(/.test(state.refactoredCode)) lintWarnings.push("Possible single-letter variable outside loop.");

  return (
    <div className="space-y-5">
      <div className="grid gap-4 lg:grid-cols-2">
        <label className="block text-xs font-semibold text-muted">
          Original / Under-Review Code
          <textarea
            rows={11}
            value={state.originalCode}
            onChange={(e) => onChange({ ...state, originalCode: e.target.value })}
            className="input mt-1 font-mono text-xs"
          />
        </label>
        <label className="block text-xs font-semibold text-muted">
          Clean Refactored Code (Following Standards)
          <textarea
            rows={11}
            value={state.refactoredCode}
            onChange={(e) => onChange({ ...state, refactoredCode: e.target.value })}
            className="input mt-1 font-mono text-xs"
          />
        </label>
      </div>

      <div className="rounded-lg border border-line bg-bg p-3 text-xs">
        {lintWarnings.length === 0 ? (
          <span className="flex items-center gap-1.5 text-accent font-medium">
            <CheckCircle2 className="h-4 w-4" /> Style check passed: documentation comment and multi-line formatting detected.
          </span>
        ) : (
          <div className="space-y-1 text-amber-600 dark:text-amber-400">
            {lintWarnings.map((w, i) => (
              <p key={i} className="flex items-center gap-1.5"><AlertTriangle className="h-3.5 w-3.5" /> {w}</p>
            ))}
          </div>
        )}
      </div>

      <div className="rounded-lg border border-line bg-bg p-4 space-y-2">
        <div className="flex items-center justify-between">
          <h4 className="text-xs font-semibold uppercase tracking-wide text-muted">Code Review Comments</h4>
          <button
            type="button"
            onClick={() => onChange({ ...state, reviewComments: [...state.reviewComments, { line: "", issue: "", severity: "Medium", fix: "" }] })}
            className="btn-ghost !py-1 text-xs"
          >
            + Add Review Item
          </button>
        </div>
        {state.reviewComments.map((rc, i) => (
          <div key={i} className="grid gap-2 md:grid-cols-[70px_1fr_110px_1fr_32px]">
            <input value={rc.line} placeholder="Line" onChange={(e) => { const next = [...state.reviewComments]; next[i] = { ...rc, line: e.target.value }; onChange({ ...state, reviewComments: next }); }} className="input !py-1 text-xs" />
            <input value={rc.issue} placeholder="Issue" onChange={(e) => { const next = [...state.reviewComments]; next[i] = { ...rc, issue: e.target.value }; onChange({ ...state, reviewComments: next }); }} className="input !py-1 text-xs" />
            <select value={rc.severity} onChange={(e) => { const next = [...state.reviewComments]; next[i] = { ...rc, severity: e.target.value }; onChange({ ...state, reviewComments: next }); }} className="input !py-1 text-xs">
              <option>Critical</option><option>High</option><option>Medium</option><option>Low</option>
            </select>
            <input value={rc.fix} placeholder="Suggested improvement" onChange={(e) => { const next = [...state.reviewComments]; next[i] = { ...rc, fix: e.target.value }; onChange({ ...state, reviewComments: next }); }} className="input !py-1 text-xs" />
            <button type="button" onClick={() => onChange({ ...state, reviewComments: state.reviewComments.filter((_, idx) => idx !== i) })} className="text-muted hover:text-danger"><Trash2 className="h-3.5 w-3.5" /></button>
          </div>
        ))}
      </div>

      <label className="block text-xs font-semibold text-muted">
        Software Documentation / Execution Result
        <textarea
          rows={4}
          value={state.documentation}
          onChange={(e) => onChange({ ...state, documentation: e.target.value })}
          className="input mt-1 text-sm"
        />
      </label>
    </div>
  );
}

function defaultTesting(pNum: number): TestWorkspaceState {
  // 1/4 Starter Scaffold: 2 sample rows; student completes TC-03..TC-06 & bug report fields!
  const baseCases = [
    { id: "TC-01", technique: pNum === 50 ? "Valid EP (Sample)" : "Positive (Sample)", description: "Valid baseline case", input: pNum === 50 ? "35" : "admin / Admin@123", expected: "Accepted", actual: "Accepted", status: "Pass" as const },
    { id: "TC-02", technique: pNum === 50 ? "BVA min (Sample)" : "Negative (Sample)", description: pNum === 50 ? "Lower boundary 18" : "Wrong password", input: pNum === 50 ? "18" : "admin / wrong", expected: pNum === 50 ? "Accepted" : "Invalid login error", actual: "", status: "Pending" as const },
    { id: "TC-03", technique: "", description: "Write BVA / Edge test #3...", input: "", expected: "", actual: "", status: "Pending" as const },
    { id: "TC-04", technique: "", description: "Write BVA / Negative test #4...", input: "", expected: "", actual: "", status: "Pending" as const },
    { id: "TC-05", technique: "", description: "Write Security / Invalid test #5...", input: "", expected: "", actual: "", status: "Pending" as const },
  ];

  return {
    testCases: baseCases,
    bugReport: {
      bugId: pNum === 58 ? "BUG-058" : "BUG-001",
      title: "",
      module: "",
      environment: "Windows / Browser",
      steps: "",
      expected: "",
      actual: "",
      severity: "Major",
      priority: "High",
      status: "New",
      suggestedFix: "",
    },
  };
}

export function TestingStudio({
  pNum,
  toolType,
  value,
  onChange,
}: {
  pNum: number;
  toolType: string;
  value?: TestWorkspaceState;
  onChange: (v: TestWorkspaceState) => void;
}) {
  const state = value && Array.isArray(value.testCases) ? value : defaultTesting(pNum);
  const passed = state.testCases.filter((t) => t.status === "Pass").length;
  const failed = state.testCases.filter((t) => t.status === "Fail").length;

  return (
    <div className="space-y-6">
      {toolType !== "BUGREPORT" && (
        <div className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-line bg-bg p-3 text-xs">
            <div className="flex gap-4">
              <span>Total Test Cases: <strong>{state.testCases.length}</strong></span>
              <span className="text-accent">Passed: <strong>{passed}</strong></span>
              <span className="text-danger">Failed: <strong>{failed}</strong></span>
            </div>
            <button
              type="button"
              onClick={() =>
                onChange({
                  ...state,
                  testCases: [
                    ...state.testCases,
                    { id: `TC-${String(state.testCases.length + 1).padStart(2, "0")}`, technique: "BVA", description: "", input: "", expected: "", actual: "", status: "Pending" },
                  ],
                })
              }
              className="btn-ghost !py-1 text-xs"
            >
              <Plus className="mr-1 inline h-3.5 w-3.5" /> Add Test Case
            </button>
          </div>

          <div className="overflow-x-auto rounded-lg border border-line">
            <table className="w-full text-xs">
              <thead className="border-b border-line bg-bg text-left text-muted">
                <tr>
                  <th className="p-2">TC ID</th>
                  <th className="p-2">Technique</th>
                  <th className="p-2">Description</th>
                  <th className="p-2">Input</th>
                  <th className="p-2">Expected Result</th>
                  <th className="p-2">Actual Result</th>
                  <th className="p-2">Status</th>
                  <th className="w-8 p-2" />
                </tr>
              </thead>
              <tbody>
                {state.testCases.map((tc, i) => (
                  <tr key={tc.id + i} className="border-b border-line last:border-0">
                    <td className="p-1.5"><input value={tc.id} onChange={(e) => { const next = [...state.testCases]; next[i] = { ...tc, id: e.target.value }; onChange({ ...state, testCases: next }); }} className="input !py-1 w-16 text-xs" /></td>
                    <td className="p-1.5"><input value={tc.technique} onChange={(e) => { const next = [...state.testCases]; next[i] = { ...tc, technique: e.target.value }; onChange({ ...state, testCases: next }); }} className="input !py-1 w-24 text-xs" /></td>
                    <td className="p-1.5"><input value={tc.description} onChange={(e) => { const next = [...state.testCases]; next[i] = { ...tc, description: e.target.value }; onChange({ ...state, testCases: next }); }} className="input !py-1 text-xs" /></td>
                    <td className="p-1.5"><input value={tc.input} onChange={(e) => { const next = [...state.testCases]; next[i] = { ...tc, input: e.target.value }; onChange({ ...state, testCases: next }); }} className="input !py-1 text-xs" /></td>
                    <td className="p-1.5"><input value={tc.expected} onChange={(e) => { const next = [...state.testCases]; next[i] = { ...tc, expected: e.target.value }; onChange({ ...state, testCases: next }); }} className="input !py-1 text-xs" /></td>
                    <td className="p-1.5"><input value={tc.actual} onChange={(e) => { const next = [...state.testCases]; next[i] = { ...tc, actual: e.target.value }; onChange({ ...state, testCases: next }); }} className="input !py-1 text-xs" /></td>
                    <td className="p-1.5">
                      <select
                        value={tc.status}
                        onChange={(e) => { const next = [...state.testCases]; next[i] = { ...tc, status: e.target.value as any }; onChange({ ...state, testCases: next }); }}
                        className="input !py-1 w-22 text-xs font-medium"
                      >
                        <option value="Pass">Pass</option>
                        <option value="Fail">Fail</option>
                        <option value="Pending">Pending</option>
                      </select>
                    </td>
                    <td className="p-1.5 text-center">
                      <button type="button" onClick={() => onChange({ ...state, testCases: state.testCases.filter((_, idx) => idx !== i) })} className="text-muted hover:text-danger"><Trash2 className="h-3.5 w-3.5" /></button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {state.bugReport && (
        <div className="rounded-lg border border-line bg-bg p-4 space-y-3">
          <h4 className="font-semibold text-sm">
            {toolType === "BUGREPORT" ? "Structured Bug Report Builder" : "Defect Log / Bug Report"}
          </h4>
          <div className="grid gap-3 md:grid-cols-3 text-xs">
            <label>Bug ID<input value={state.bugReport.bugId} onChange={(e) => onChange({ ...state, bugReport: { ...state.bugReport!, bugId: e.target.value } })} className="input mt-1 text-xs" /></label>
            <label>Title<input value={state.bugReport.title} onChange={(e) => onChange({ ...state, bugReport: { ...state.bugReport!, title: e.target.value } })} className="input mt-1 text-xs" /></label>
            <label>Module<input value={state.bugReport.module} onChange={(e) => onChange({ ...state, bugReport: { ...state.bugReport!, module: e.target.value } })} className="input mt-1 text-xs" /></label>
            <label>Severity
              <select value={state.bugReport.severity} onChange={(e) => onChange({ ...state, bugReport: { ...state.bugReport!, severity: e.target.value as any } })} className="input mt-1 text-xs">
                <option>Critical</option><option>Major</option><option>Minor</option><option>Trivial</option>
              </select>
            </label>
            <label>Priority
              <select value={state.bugReport.priority} onChange={(e) => onChange({ ...state, bugReport: { ...state.bugReport!, priority: e.target.value as any } })} className="input mt-1 text-xs">
                <option>Urgent</option><option>High</option><option>Medium</option><option>Low</option>
              </select>
            </label>
            <label>Environment<input value={state.bugReport.environment} onChange={(e) => onChange({ ...state, bugReport: { ...state.bugReport!, environment: e.target.value } })} className="input mt-1 text-xs" /></label>
          </div>
          <div className="grid gap-3 md:grid-cols-2 text-xs">
            <label>Steps to Reproduce<textarea rows={3} value={state.bugReport.steps} onChange={(e) => onChange({ ...state, bugReport: { ...state.bugReport!, steps: e.target.value } })} className="input mt-1 text-xs" /></label>
            <label>Suggested Fix<textarea rows={3} value={state.bugReport.suggestedFix} onChange={(e) => onChange({ ...state, bugReport: { ...state.bugReport!, suggestedFix: e.target.value } })} className="input mt-1 text-xs" /></label>
          </div>
        </div>
      )}
    </div>
  );
}
