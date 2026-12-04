import Link from "next/link";
import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { requirePageRole } from "@/lib/auth";
import { isVisibleToStudent, visibleWhere } from "@/lib/queries";
import { PracticalWorkbench } from "@/components/practical-workbench/PracticalWorkbench";

export const dynamic = "force-dynamic";

export default async function StudentPracticalDetail({ params }: { params: { id: string } }) {
  const user = await requirePageRole("STUDENT");
  const practical = await prisma.practical.findUnique({ where: { id: params.id } });
  if (!practical || !isVisibleToStudent(practical.publishState, practical.publishAt)) notFound();

  const [submission, allVisible] = await Promise.all([
    prisma.practicalSubmission.findUnique({
      where: { practicalId_studentId: { practicalId: practical.id, studentId: user.id } },
      include: { feedback: { include: { author: true }, orderBy: { createdAt: "desc" } } },
    }),
    prisma.practical.findMany({ where: visibleWhere(), orderBy: { number: "asc" }, select: { id: true, number: true } }),
  ]);

  const idx = allVisible.findIndex((p) => p.id === practical.id);
  const prev = idx > 0 ? allVisible[idx - 1] : null;
  const next = idx >= 0 && idx + 1 < allVisible.length ? allVisible[idx + 1] : null;

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <Link href="/student/practicals" className="text-xs font-medium text-brand hover:underline">← Back to Practicals</Link>
        <div className="flex gap-2">
          {prev && <Link href={`/student/practicals/${prev.id}`} className="btn-ghost text-xs">← P{prev.number}</Link>}
          {next && <Link href={`/student/practicals/${next.id}`} className="btn-ghost text-xs">P{next.number} →</Link>}
        </div>
      </div>

      <PracticalWorkbench
        practical={{
          id: practical.id,
          number: practical.number,
          unitNumber: practical.unitNumber,
          sessionNumbers: practical.sessionNumbers,
          hours: practical.hours,
          title: practical.title,
          description: practical.description,
          aim: practical.aim,
          theory: practical.theory,
          instructions: practical.instructions,
          toolsUsed: practical.toolsUsed,
          toolType: practical.toolType,
          externalTools: practical.externalTools as any,
          observationTemplate: practical.observationTemplate as any,
          conclusion: practical.conclusion,
        }}
        initialWorkspace={submission?.workspace}
        submissionStatus={submission?.status}
        feedbackList={(submission?.feedback ?? []).map((f) => ({
          id: f.id,
          body: f.body,
          marks: f.marks,
          createdAt: f.createdAt,
          authorName: f.author.name,
        }))}
      />
    </div>
  );
}
