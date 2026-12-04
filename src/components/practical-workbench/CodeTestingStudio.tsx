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
  if (pNum === 44) {
    return {
      originalCode: `public class a{public static void main(String[] x){int a=80,b=70,c=90;int t=a+b+c;double p=t/3;System.out.println(p);}}`,
      refactoredCode: `/**\n * Calculates the average marks of a student.\n */\npublic class GradeCalculator {\n    private static final int SUBJECT_COUNT = 3;\n\n    public static double calculateAverage(int math, int science, int english) {\n        int total = math + science + english;\n        return (double) total / SUBJECT_COUNT;\n    }\n\n    public static void main(String[] args) {\n        System.out.println("Average marks = " + calculateAverage(80, 70, 90));\n    }\n}`,
      documentation: "Refactored single-line class 'a' into GradeCalculator with PascalCase/camelCase identifiers, named constant SUBJECT_COUNT, Javadoc comments, and double division fix.",
      reviewComments: [
        { line: "1", issue: "Meaningless identifiers a, b, c, t, p", severity: "Medium", fix: "Rename to GradeCalculator, math, science, english, total" },
        { line: "1", issue: "Integer division t/3 truncates decimal", severity: "High", fix: "Cast total to (double) before dividing" },
      ],
    };
  }
  if (pNum === 45) {
    return {
      originalCode: `public class Avg {\n  static double f(int[] a) {\n    int s = 0;\n    for (int i = 0; i <= a.length; i++) {\n      s = s + a[i];\n    }\n    return s / a.length;\n  }\n}`,
      refactoredCode: `/** Utility to calculate average safely. */\npublic class Avg {\n    static double calculateAverage(int[] marks) {\n        if (marks.length == 0) return 0;\n        int sum = 0;\n        for (int m : marks) sum += m;\n        return (double) sum / marks.length;\n    }\n}`,
      documentation: "Fixed off-by-one ArrayIndexOutOfBoundsException at i <= a.length, added empty array guard, and prevented integer truncation.",
      reviewComments: [
        { line: "4", issue: "Loop condition i <= a.length causes ArrayIndexOutOfBoundsException", severity: "Critical", fix: "Use i < a.length or enhanced for-loop" },
        { line: "7", issue: "Integer division & zero-length crash", severity: "High", fix: "Cast to double and guard marks.length == 0" },
      ],
    };
  }
  return {
    originalCode: `public class PrimeChecker {\n    static boolean isPrime(int n) {\n        if (n <= 1) return false;\n        for (int i = 2; i * i <= n; i++) {\n            if (n % i == 0) return false;\n        }\n        return true;\n    }\n}`,
    refactoredCode: `/** Checks whether a 32-bit integer is prime in O(sqrt(n)) time. */\npublic class PrimeChecker {\n    static boolean isPrime(int n) {\n        if (n <= 1) return false;\n        for (int i = 2; i * i <= n; i++) {\n            if (n % i == 0) return false;\n        }\n        return true;\n    }\n}`,
    documentation: "Program: PrimeChecker\nInput: 32-bit integer n\nLogic: Check divisibility from 2 to sqrt(n).\nOutput: Prime / Not Prime\nLimitations: No BigInteger CLI support.",
    reviewComments: [{ line: "1", issue: "Add Javadoc for parameters and complexity", severity: "Low", fix: "Document @param n and O(sqrt(n))" }],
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
  const baseCases =
    pNum === 50
      ? [
          { id: "TC-01", technique: "Valid EP (18..60)", description: "Valid middle age", input: "35", expected: "Accepted", actual: "Accepted", status: "Pass" as const },
          { id: "TC-02", technique: "BVA (min-1)", description: "Below min 18", input: "17", expected: "Error: age >= 18", actual: "Error shown", status: "Pass" as const },
          { id: "TC-03", technique: "BVA (min)", description: "Exact min 18", input: "18", expected: "Accepted", actual: "Accepted", status: "Pass" as const },
          { id: "TC-04", technique: "BVA (max)", description: "Exact max 60", input: "60", expected: "Accepted", actual: "Accepted", status: "Pass" as const },
          { id: "TC-05", technique: "BVA (max+1)", description: "Above max 60", input: "61", expected: "Error: age <= 60", actual: "Error shown", status: "Pass" as const },
          { id: "TC-06", technique: "Invalid EP", description: "Non-numeric", input: "abc", expected: "Error: numbers only", actual: "Error shown", status: "Pass" as const },
        ]
      : [
          { id: "TC-01", technique: "Positive", description: "Valid credentials / input", input: "admin / Admin@123", expected: "Login successful", actual: "Login successful", status: "Pass" as const },
          { id: "TC-02", technique: "Negative", description: "Wrong password", input: "admin / wrong123", expected: "Invalid credentials", actual: "Error shown", status: "Pass" as const },
          { id: "TC-03", technique: "Boundary", description: "Password 7 chars (<8)", input: "admin / Adm@123", expected: "Min 8 chars required", actual: "Error shown", status: "Pass" as const },
          { id: "TC-04", technique: "Security", description: "SQL injection payload", input: "' OR '1'='1", expected: "Rejected safely", actual: "Rejected", status: "Pass" as const },
          { id: "TC-05", technique: "Security", description: "5 failed attempts lock", input: "5 bad attempts", expected: "Account locked 15m", actual: "Not locked", status: "Fail" as const },
        ];

  return {
    testCases: baseCases,
    bugReport: {
      bugId: pNum === 58 ? "BUG-058" : "BUG-001",
      title: pNum === 58 ? "Order not created and amount debited when UPI payment succeeds" : "Protected dashboard accessible without login",
      module: pNum === 58 ? "Checkout / Payment" : "Authentication",
      environment: "Windows 11, Chrome 126, Test Server",
      steps: "1. Navigate to target flow\n2. Perform trigger action\n3. Observe unexpected system state",
      expected: pNum === 58 ? "Order confirmed & Paid once" : "Redirected to /login",
      actual: pNum === 58 ? "Payment failed shown despite UPI SUCCESS (Txn TXN12345)" : "Dashboard data rendered unauthenticated",
      severity: "Critical",
      priority: pNum === 58 ? "Urgent" : "High",
      status: "New",
      suggestedFix: pNum === 58 ? "Implement gateway webhook + idempotent reconciliation job." : "Enforce session middleware check before dashboard route.",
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
