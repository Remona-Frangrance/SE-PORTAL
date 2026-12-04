import { prisma } from "@/lib/prisma";
import { getPrimaryCourseSummary } from "@/lib/queries";
import { PageTitle } from "@/components/ui";
import { ActionForm } from "@/components/action-form";
import { addFacultyMember, resetUserPassword } from "@/actions/portal";

export const dynamic = "force-dynamic";

export default async function FacultySettings() {
  const [facultyList, students, course] = await Promise.all([
    prisma.user.findMany({ where: { role: "FACULTY" }, orderBy: { name: "asc" }, select: { id: true, name: true, email: true, role: true } }),
    prisma.user.findMany({ where: { role: "STUDENT" }, orderBy: { name: "asc" }, take: 50, select: { id: true, name: true, email: true, role: true } }),
    getPrimaryCourseSummary(),
  ]);

  return (
    <div className="space-y-8">
      <PageTitle title="Portal Settings & Access Control" sub="Manage faculty accounts, reset student/faculty passwords, and verify portal security settings." />

      <section className="rounded-xl border border-line bg-surface p-5 space-y-4">
        <h2 className="font-semibold">Add / Update Faculty Account</h2>
        <ActionForm action={addFacultyMember} resetOnSuccess successMessage="Faculty account saved!" className="grid gap-3 md:grid-cols-4 text-sm">
          <input name="name" placeholder="Full Name" required className="input" />
          <input name="email" type="email" placeholder="faculty2@college.edu" required className="input" />
          <input name="password" type="password" placeholder="Password (min 8 chars)" minLength={8} required className="input" />
          <button type="submit" className="btn text-xs">Add / Save Faculty</button>
        </ActionForm>
        <div className="divide-y divide-line rounded-lg border border-line">
          {facultyList.map((f) => (
            <div key={f.id} className="flex flex-wrap items-center justify-between gap-2 p-3 text-sm">
              <div>
                <p className="font-medium">{f.name}</p>
                <p className="text-xs text-muted">{f.email}</p>
              </div>
              <span className="rounded bg-brand/10 px-2 py-0.5 text-xs font-medium text-brand">FACULTY</span>
            </div>
          ))}
        </div>
      </section>

      <section className="rounded-xl border border-line bg-surface p-5 space-y-3">
        <h2 className="font-semibold">Reset Account Password</h2>
        <ActionForm action={resetUserPassword} resetOnSuccess successMessage="Password updated!" className="grid gap-3 md:grid-cols-3 text-sm">
          <select name="userId" className="input" required>
            {[...facultyList, ...students].map((u) => (
              <option key={u.id} value={u.id}>
                [{u.role}] {u.name} ({u.email})
              </option>
            ))}
          </select>
          <input name="newPassword" type="password" minLength={8} required placeholder="New password (min 8 chars)" className="input" />
          <button type="submit" className="btn-ghost text-xs">Update Password</button>
        </ActionForm>
      </section>

      {course && (
        <section className="rounded-xl border border-line bg-surface p-5 text-sm space-y-1">
          <h2 className="font-semibold">Active Course Configuration</h2>
          <p className="text-muted">Code: <strong>{course.code}</strong> · {course.title}</p>
          <p className="text-muted">Academic Year: {course.academicYear ?? "—"} · Department: {course.department ?? "Computer Engineering"}</p>
        </section>
      )}
    </div>
  );
}
