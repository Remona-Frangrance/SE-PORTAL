import { prisma } from "@/lib/prisma";
import { getPrimaryCourse } from "@/lib/queries";
import { Empty } from "@/components/ui";
import { getCourseFilePreviewData } from "@/lib/course-file-context";
import { CourseFileShowcase } from "@/components/course-file-showcase";

export const dynamic = "force-dynamic";

export default async function FacultyCourseFileShowcase({ searchParams }: { searchParams: { section?: string } }) {
  const course = await getPrimaryCourse();
  if (!course) return <Empty title="No course found" body="Run npm run db:seed first." />;

  const selected = (searchParams.section ?? "HOME").toUpperCase();
  const [docs, previewData] = await Promise.all([
    prisma.courseDocument.findMany({
      where: { courseId: course.id },
      orderBy: [{ srNo: "asc" }, { createdAt: "asc" }],
      include: { versions: { orderBy: { version: "desc" } } },
    }),
    getCourseFilePreviewData(course.id, true, selected, course),
  ]);

  if (!previewData) return <Empty title="Course data unavailable" body="Run npm run db:seed first." />;

  return (
    <CourseFileShowcase
      baseHref="/faculty/course-file/showcase"
      manageHref="/faculty/course-file"
      selectedCode={searchParams.section ?? "HOME"}
      docs={docs}
      previewData={previewData}
      institutionalMaps={(course.courseFileMeta as any)?.institutionalMaps}
      isFaculty={true}
    />
  );
}
