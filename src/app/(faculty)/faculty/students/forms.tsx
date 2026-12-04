"use client";
import { useFormState, useFormStatus } from "react-dom";
import { addStudent, importStudentsCsv, type ImportResult } from "@/actions/students";

function Btn({ children }: { children: React.ReactNode }) {
  const { pending } = useFormStatus();
  return <button className="btn" disabled={pending}>{pending ? "Working…" : children}</button>;
}

function Result({ r }: { r: ImportResult | null }) {
  if (!r) return null;
  return (
    <div className="mt-3 space-y-2 text-sm" role="status">
      {r.created.length > 0 && (
        <p className="rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-3 py-2 text-xs font-medium text-emerald-700 dark:text-emerald-300">
          Pre-enrolled {r.created.length} student{r.created.length > 1 ? "s" : ""}. Ask them to register &amp; set their own password at <code>/register</code>.
        </p>
      )}
      {r.errors.map((e, i) => (
        <p key={i} className="text-danger text-xs">{e.line ? `Line ${e.line}: ` : ""}{e.message}</p>
      ))}
    </div>
  );
}

export function AddStudentForms() {
  const [one, oneAction] = useFormState(addStudent, null as ImportResult | null);
  const [many, manyAction] = useFormState(importStudentsCsv, null as ImportResult | null);
  return (
    <div className="grid gap-4 md:grid-cols-2">
      <form action={oneAction} className="rounded-xl border border-line bg-surface p-5 space-y-3 shadow-sm">
        <h2 className="font-semibold">Pre-enroll one student</h2>
        <p className="text-xs text-muted">Students are not given passwords — they register and set their own password at <code>/register</code>.</p>
        <input name="name" required placeholder="Full name" className="input" />
        <input name="email" type="email" required placeholder="Email" className="input" />
        <input name="rollNo" placeholder="Roll no (optional)" className="input" />
        <Btn>Add student</Btn>
        <Result r={one} />
      </form>
      <form action={manyAction} className="rounded-xl border border-line bg-surface p-5 space-y-3 shadow-sm">
        <h2 className="font-semibold">Import roster from CSV</h2>
        <p className="text-xs text-muted">CSV columns: <code>name, email, rollNo</code>. Students activate their own password at <code>/register</code>.</p>
        <input name="file" type="file" accept=".csv,text/csv" required className="input" />
        <Btn>Import students</Btn>
        <Result r={many} />
      </form>
    </div>
  );
}
