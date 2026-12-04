import { prisma } from "@/lib/prisma";
import { PageTitle, Empty } from "@/components/ui";
import { ActionButton } from "@/components/action-form";
import { AddStudentForms } from "./forms";
import { setStudentActive } from "@/actions/students";
export const dynamic = "force-dynamic";
export default async function Students({ searchParams }: { searchParams: { q?: string } }) {
  const q = searchParams.q?.trim();
  const students = await prisma.user.findMany({
    where: { role: "STUDENT", ...(q ? { OR: [{ name: { contains: q, mode: "insensitive" } }, { email: { contains: q, mode: "insensitive" } }, { rollNo: { contains: q, mode: "insensitive" } }] } : {}) },
    orderBy: { name: "asc" }, take: 500,
  });
  return (
    <>
      <PageTitle title="Student Management" sub="Pre-enroll students individually or via CSV, or share /register so students create their own accounts and set their own passwords." />
      <AddStudentForms />
      <form className="my-6"><input name="q" defaultValue={q} placeholder="Search name, email or roll no" className="input max-w-sm" /></form>
      {students.length === 0 ? <Empty title="No students yet" body="Add a student above or import a CSV to get started." /> : (
        <div className="overflow-x-auto rounded-xl border border-line bg-surface shadow-sm">
          <table className="w-full text-sm">
            <thead className="border-b border-line bg-bg text-left text-muted"><tr><th className="p-3">Name</th><th className="p-3">Roll no</th><th className="p-3">Email</th><th className="p-3">Registration</th><th className="p-3">Status</th><th className="p-3" /></tr></thead>
            <tbody>{students.map((s) => (
              <tr key={s.id} className="border-b border-line last:border-0">
                <td className="p-3 font-medium">{s.name}</td><td className="p-3">{s.rollNo ?? "—"}</td><td className="p-3">{s.email}</td>
                <td className="p-3">
                  {s.passwordHash ? (
                    <span className="rounded bg-emerald-500/15 px-2 py-0.5 text-xs font-semibold text-emerald-700 dark:text-emerald-300">Registered</span>
                  ) : (
                    <span className="rounded bg-amber-500/15 px-2 py-0.5 text-xs font-semibold text-amber-700 dark:text-amber-300">Awaiting Registration</span>
                  )}
                </td>
                <td className="p-3">{s.isActive ? "Active" : "Deactivated"}</td>
                <td className="p-3 text-right"><ActionButton action={setStudentActive.bind(null, s.id, !s.isActive)} className="btn-ghost">{s.isActive ? "Deactivate" : "Reactivate"}</ActionButton></td>
              </tr>))}</tbody>
          </table>
        </div>
      )}
    </>
  );
}
