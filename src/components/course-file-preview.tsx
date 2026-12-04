import Link from "next/link";

export interface CourseFilePreviewData {
  course: {
    id: string;
    code: string;
    title: string;
    facultyName: string | null;
    prerequisite: string | null;
    teachingScheme: any;
    coPoMatrix: any;
    referenceBooks: any;
  };
  outcomes: Array<{ id: string; code: string; description: string; bloomLevel: string | null; publishState: string }>;
  units: Array<{ id: string; number: number; title: string; hours: number | null; weightagePct: number | null; coCode: string | null; _count: { sessions: number } }>;
  practicals: Array<{ id: string; number: number; unitNumber: number | null; title: string; toolsUsed: string | null; publishState: string }>;
  alas: Array<{ id: string; number: number; title: string; type: string; maxMarks: number | null }>;
  seeTasks: Array<{ id: string; number: number; title: string; maxMarks: number; toolsOutput: string | null; prepSessions: string | null }>;
  materialsCountByType: Array<{ type: string; count: number }>;
  sampleMaterials: Array<{ id: string; type: string; title: string; sessionNumber: number }>;
  questionsCountByCategory: Array<{ category: string; count: number }>;
  assignmentQuestions: Array<{ id: string; code: string | null; category: string | null; prompt: string; marks: number | null }>;
  quizzes: Array<{ id: string; title: string; joinCode: string | null; isLive: boolean; publishState: string }>;
  microSummary: { total: number; planned: number; conducted: number; postponed: number };
  postponedSessions: Array<{ id: string; number: number; title: string; remarks: string | null }>;
  studentRoster?: Array<{ id: string; name: string; rollNo: string | null; email: string; sessionsDone: number; practicalsDone: number; alasDone: number }>;
}

export function CourseFilePreview({
  code,
  items,
  data,
  isFaculty,
}: {
  code: string | null;
  items: any[];
  data: CourseFilePreviewData;
  isFaculty: boolean;
}) {
  const c = (code ?? "").toUpperCase();

  // Structured catalog tables (M, N, O, P, Q, R, S, T, X, Y, Z or custom)
  if (items.length > 0) {
    return (
      <div className="overflow-x-auto rounded-lg border border-line">
        <table className="w-full text-xs">
          <thead className="border-b border-line bg-bg text-left text-muted">
            <tr>
              {Object.keys(items[0]).map((k) => (
                <th key={k} className="p-2 capitalize">{k}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {items.map((row, idx) => (
              <tr key={idx} className="border-b border-line last:border-0">
                {Object.entries(row).map(([k, v]) => (
                  <td key={k} className="p-2">
                    {k === "url" && typeof v === "string" ? (
                      <a href={v} target="_blank" rel="noreferrer" className="text-brand underline">
                        {v}
                      </a>
                    ) : (
                      String(v ?? "")
                    )}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  }

  const ts = (data.course.teachingScheme ?? {}) as any;
  const coPo = (data.course.coPoMatrix ?? {}) as { pos?: Array<{ code: string; title: string }>; matrix?: Array<Record<string, any>> };
  const books = (Array.isArray(data.course.referenceBooks) ? data.course.referenceBooks : []) as Array<{ sr: number; title: string; author: string; publisher: string }>;

  switch (c) {
    case "A":
      return (
        <div className="grid gap-3 rounded-lg border border-line bg-bg p-4 text-xs sm:grid-cols-3 lg:grid-cols-6">
          <div><span className="text-muted">Course Code</span><p className="font-semibold">{data.course.code}</p></div>
          <div><span className="text-muted">L / T / P / Credits</span><p className="font-semibold">{ts.ci ?? 4} / {ts.t ?? 0} / {ts.p ?? 2} / {ts.credits ?? 5}</p></div>
          <div><span className="text-muted">SEE Marks</span><p className="font-semibold">{ts.seeMarks ?? 100}</p></div>
          <div><span className="text-muted">CCE Marks</span><p className="font-semibold">{ts.cceMarks ?? 50}</p></div>
          <div><span className="text-muted">Total Marks</span><p className="font-semibold">{ts.totalMarks ?? 150}</p></div>
          <div><span className="text-muted">Faculty</span><p className="font-semibold">{data.course.facultyName ?? "—"}</p></div>
          <div className="sm:col-span-3 lg:col-span-6 border-t border-line pt-2 text-muted">
            <strong className="text-ink">Breakdown:</strong> {ts.theoryExamBreakdown ?? "SEE 100 + CCE 50"} · <strong className="text-ink">Prerequisite:</strong> {data.course.prerequisite ?? "—"}
          </div>
        </div>
      );

    case "B":
      return (
        <div className="space-y-2">
          <div className="overflow-x-auto rounded-lg border border-line">
            <table className="w-full text-xs">
              <thead className="border-b border-line bg-bg text-left text-muted">
                <tr><th className="p-2">Unit</th><th className="p-2">Module Title</th><th className="p-2">Hours</th><th className="p-2">Weightage</th><th className="p-2">CO</th><th className="p-2">Sessions</th></tr>
              </thead>
              <tbody>
                {data.units.map((u) => (
                  <tr key={u.id} className="border-b border-line last:border-0">
                    <td className="p-2 font-semibold">Unit {u.number}</td>
                    <td className="p-2">{u.title}</td>
                    <td className="p-2">{u.hours ?? 18} hrs</td>
                    <td className="p-2">{u.weightagePct ?? 20}%</td>
                    <td className="p-2">{u.coCode ?? "—"}</td>
                    <td className="p-2">{u._count.sessions}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <Link href={isFaculty ? "/faculty/syllabus" : "/student/sessions"} className="inline-block text-xs text-brand hover:underline">
            {isFaculty ? "Open Full Syllabus & Session Editor →" : "Open Sessions & Syllabus →"}
          </Link>
        </div>
      );

    case "C":
      return (
        <div className="overflow-x-auto rounded-lg border border-line">
          <table className="w-full text-xs">
            <thead className="border-b border-line bg-bg text-left text-muted">
              <tr><th className="p-2">Code</th><th className="p-2">Expected Course Outcome</th><th className="p-2">Bloom Level</th></tr>
            </thead>
            <tbody>
              {data.outcomes.map((o) => (
                <tr key={o.id} className="border-b border-line last:border-0">
                  <td className="p-2 font-semibold">{o.code}</td>
                  <td className="p-2">{o.description}</td>
                  <td className="p-2 text-muted">{o.bloomLevel ?? "—"}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );

    case "D":
      return coPo.pos && coPo.matrix ? (
        <div className="overflow-x-auto rounded-lg border border-line">
          <table className="w-full text-xs">
            <thead className="border-b border-line bg-bg text-left text-muted">
              <tr>
                <th className="p-2">CO</th>
                {coPo.pos.map((p) => (
                  <th key={p.code} className="p-2 text-center" title={p.title}>{p.code}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {coPo.matrix.map((row) => (
                <tr key={row.co} className="border-b border-line last:border-0">
                  <td className="p-2 font-semibold">{row.co}</td>
                  {coPo.pos!.map((p) => (
                    <td key={p.code} className="p-2 text-center">{row[p.code] ?? "—"}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : null;

    case "E":
      return (
        <div className="grid gap-3 md:grid-cols-2">
          <div className="overflow-x-auto rounded-lg border border-line">
            <table className="w-full text-xs">
              <thead className="border-b border-line bg-bg text-left text-muted">
                <tr><th className="p-2">Bloom Level</th><th className="p-2">Weight %</th><th className="p-2">Marks (100)</th></tr>
              </thead>
              <tbody>
                {(ts.bloomWeights ?? []).map((b: any, i: number) => (
                  <tr key={i} className="border-b border-line last:border-0">
                    <td className="p-2 font-medium">{b.level}</td>
                    <td className="p-2">{b.weightPct}%</td>
                    <td className="p-2">{b.marks}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="overflow-x-auto rounded-lg border border-line">
            <table className="w-full text-xs">
              <thead className="border-b border-line bg-bg text-left text-muted">
                <tr><th className="p-2">CCE Component</th><th className="p-2">Type</th><th className="p-2">Marks</th></tr>
              </thead>
              <tbody>
                {data.alas.map((a) => (
                  <tr key={a.id} className="border-b border-line last:border-0">
                    <td className="p-2 font-medium">ALA {a.number}: {a.title}</td>
                    <td className="p-2 text-muted">{a.type}</td>
                    <td className="p-2">{a.maxMarks ?? 10}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      );

    case "F":
      return isFaculty && data.studentRoster ? (
        <div className="space-y-2">
          <div className="overflow-x-auto rounded-lg border border-line">
            <table className="w-full text-xs">
              <thead className="border-b border-line bg-bg text-left text-muted">
                <tr><th className="p-2">Roll No</th><th className="p-2">Student Name</th><th className="p-2">Email</th><th className="p-2">Sessions Done</th><th className="p-2">Practicals</th><th className="p-2">ALAs</th></tr>
              </thead>
              <tbody>
                {data.studentRoster.map((s) => (
                  <tr key={s.id} className="border-b border-line last:border-0">
                    <td className="p-2 font-medium">{s.rollNo ?? "—"}</td>
                    <td className="p-2">{s.name}</td>
                    <td className="p-2 text-muted">{s.email}</td>
                    <td className="p-2">{s.sessionsDone}</td>
                    <td className="p-2">{s.practicalsDone} / {data.practicals.length}</td>
                    <td className="p-2">{s.alasDone} / {data.alas.length}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <Link href="/faculty/students" className="inline-block text-xs text-brand hover:underline">
            Manage Full Student Roster & CSV Import →
          </Link>
        </div>
      ) : (
        <p className="text-xs text-muted">Attendance & Student Performance Records are tracked per enrolled student in Faculty Student Management.</p>
      );

    case "G":
      return (
        <div className="space-y-2 rounded-lg border border-line bg-bg p-4 text-xs">
          <div className="grid gap-3 sm:grid-cols-4">
            <div><span className="text-muted">Total Micro Sessions</span><p className="font-semibold">{data.microSummary.total} × 120 min ({data.microSummary.total * 2} hrs)</p></div>
            <div><span className="text-muted">Planned</span><p className="font-semibold">{data.microSummary.planned}</p></div>
            <div><span className="text-muted">Conducted</span><p className="font-semibold text-accent">{data.microSummary.conducted}</p></div>
            <div><span className="text-muted">Postponed</span><p className="font-semibold text-danger">{data.microSummary.postponed}</p></div>
          </div>
          {isFaculty && (
            <Link href="/faculty/micro-session-plans" className="inline-block text-brand hover:underline">
              Open All 45 Micro Session Plans & Planned vs Conducted Tracker →
            </Link>
          )}
        </div>
      );

    case "H":
      return (
        <div className="space-y-2 rounded-lg border border-line bg-bg p-4 text-xs">
          {data.postponedSessions.length === 0 ? (
            <p className="text-muted">No postponed or extra compensatory sessions flagged yet. Use Session Tracker in Micro Session Plans or log notes above.</p>
          ) : (
            <ul className="space-y-1">
              {data.postponedSessions.map((p) => (
                <li key={p.id}>
                  <strong>S{p.number}: {p.title}</strong> {p.remarks ? `— ${p.remarks}` : ""}
                </li>
              ))}
            </ul>
          )}
        </div>
      );

    case "I":
      return (
        <div className="space-y-2">
          <div className="flex flex-wrap gap-2 text-xs">
            {data.materialsCountByType.map((m) => (
              <span key={m.type} className="rounded border border-line bg-bg px-2.5 py-1">
                <strong>{m.type}:</strong> {m.count} items
              </span>
            ))}
          </div>
          <div className="overflow-x-auto rounded-lg border border-line">
            <table className="w-full text-xs">
              <thead className="border-b border-line bg-bg text-left text-muted">
                <tr><th className="p-2">Session</th><th className="p-2">Type</th><th className="p-2">Material Title</th></tr>
              </thead>
              <tbody>
                {data.sampleMaterials.slice(0, 12).map((m) => (
                  <tr key={m.id} className="border-b border-line last:border-0">
                    <td className="p-2 font-medium">S{m.sessionNumber}</td>
                    <td className="p-2 text-muted">{m.type}</td>
                    <td className="p-2">{m.title}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {isFaculty && (
            <Link href="/faculty/materials" className="inline-block text-xs text-brand hover:underline">
              Open All Learning Materials & PPTs →
            </Link>
          )}
        </div>
      );

    case "J":
      return (
        <div className="space-y-2">
          <div className="flex flex-wrap gap-2 text-xs">
            {data.questionsCountByCategory.map((q) => (
              <span key={q.category} className="rounded border border-line bg-bg px-2.5 py-1">
                <strong>{q.category}:</strong> {q.count}
              </span>
            ))}
          </div>
          <Link href={isFaculty ? "/faculty/important-questions" : "/student/questions"} className="inline-block text-xs text-brand hover:underline">
            {isFaculty ? "Open Full Question Bank (300+ Questions) →" : "Practice Question Bank →"}
          </Link>
        </div>
      );

    case "K":
      return (
        <div className="space-y-2">
          <div className="max-h-72 overflow-y-auto rounded-lg border border-line">
            <table className="w-full text-xs">
              <thead className="sticky top-0 border-b border-line bg-bg text-left text-muted">
                <tr><th className="p-2">#</th><th className="p-2">Unit</th><th className="p-2">Practical Aim / Title</th><th className="p-2">Tools</th></tr>
              </thead>
              <tbody>
                {data.practicals.map((p) => (
                  <tr key={p.id} className="border-b border-line last:border-0">
                    <td className="p-2 font-semibold">P{p.number}</td>
                    <td className="p-2">U{p.unitNumber ?? "—"}</td>
                    <td className="p-2">{p.title}</td>
                    <td className="p-2 text-muted">{p.toolsUsed ?? "—"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <Link href={isFaculty ? "/faculty/practicals" : "/student/practicals"} className="inline-block text-xs text-brand hover:underline">
            {isFaculty ? "Open All 75 Lab Manuals & Student Submissions →" : "Open 75 Interactive Practicals →"}
          </Link>
        </div>
      );

    case "L":
      return (
        <div className="space-y-2">
          <div className="overflow-x-auto rounded-lg border border-line">
            <table className="w-full text-xs">
              <thead className="border-b border-line bg-bg text-left text-muted">
                <tr><th className="p-2">Task</th><th className="p-2">Title</th><th className="p-2">Prep Sessions</th><th className="p-2">Tools & Deliverable</th><th className="p-2">Marks</th></tr>
              </thead>
              <tbody>
                {data.seeTasks.map((st) => (
                  <tr key={st.id} className="border-b border-line last:border-0">
                    <td className="p-2 font-semibold">SEE {st.number}</td>
                    <td className="p-2">{st.title}</td>
                    <td className="p-2 text-muted">{st.prepSessions ?? "—"}</td>
                    <td className="p-2 text-muted">{st.toolsOutput ?? "—"}</td>
                    <td className="p-2">{st.maxMarks}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {isFaculty && (
            <Link href="/faculty/alas" className="inline-block text-xs text-brand hover:underline">
              Manage SEE Tasks & Exam Blueprints →
            </Link>
          )}
        </div>
      );

    case "U":
      return (
        <div className="overflow-x-auto rounded-lg border border-line">
          <table className="w-full text-xs">
            <thead className="border-b border-line bg-bg text-left text-muted">
              <tr><th className="p-2">Sr</th><th className="p-2">Reference Book / Self-Study Text</th><th className="p-2">Author</th><th className="p-2">Publisher</th></tr>
            </thead>
            <tbody>
              {books.map((b) => (
                <tr key={b.sr} className="border-b border-line last:border-0">
                  <td className="p-2">{b.sr}</td>
                  <td className="p-2 font-medium">{b.title}</td>
                  <td className="p-2">{b.author}</td>
                  <td className="p-2 text-muted">{b.publisher}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );

    case "V":
      return (
        <div className="space-y-3">
          <div className="overflow-x-auto rounded-lg border border-line">
            <table className="w-full text-xs">
              <thead className="border-b border-line bg-bg text-left text-muted">
                <tr><th className="p-2">Code</th><th className="p-2">Category</th><th className="p-2">Assignment / Tutorial Question</th><th className="p-2">Marks</th></tr>
              </thead>
              <tbody>
                {data.assignmentQuestions.slice(0, 12).map((q) => (
                  <tr key={q.id} className="border-b border-line last:border-0">
                    <td className="p-2 font-semibold">{q.code ?? "—"}</td>
                    <td className="p-2 text-muted">{q.category ?? "Assignment"}</td>
                    <td className="p-2">{q.prompt}</td>
                    <td className="p-2">{q.marks ?? 5}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <Link href={isFaculty ? "/faculty/alas" : "/student/alas"} className="inline-block text-xs text-brand hover:underline">
            {isFaculty ? "Open ALAs & Assignments →" : "Open My ALAs →"}
          </Link>
        </div>
      );

    case "W":
      return (
        <div className="space-y-2">
          <div className="overflow-x-auto rounded-lg border border-line">
            <table className="w-full text-xs">
              <thead className="border-b border-line bg-bg text-left text-muted">
                <tr><th className="p-2">Quiz / Exit Ticket</th><th className="p-2">Join Code</th><th className="p-2">Status</th></tr>
              </thead>
              <tbody>
                {data.quizzes.map((qz) => (
                  <tr key={qz.id} className="border-b border-line last:border-0">
                    <td className="p-2 font-medium">{qz.title}</td>
                    <td className="p-2 font-mono">{qz.joinCode ?? "—"}</td>
                    <td className="p-2">{qz.isLive ? "LIVE" : qz.publishState}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <Link href={isFaculty ? "/faculty/exit-tickets" : "/student/live"} className="inline-block text-xs text-brand hover:underline">
            {isFaculty ? "Open Exit Tickets, Quizzes & Live Classroom Mode →" : "Open Live Quiz →"}
          </Link>
        </div>
      );

    default:
      return null;
  }
}
