import { prisma } from "@/lib/prisma";
import { requirePageRole } from "@/lib/auth";
import { visibleWhere, publishedOnlyWhere } from "@/lib/queries";
import { PageTitle } from "@/components/ui";
import { StudentVideoActions } from "@/components/student-video-actions";

export const dynamic = "force-dynamic";

export default async function StudentVideos({ searchParams }: { searchParams: { filter?: string } }) {
  const user = await requirePageRole("STUDENT");
  const vis = visibleWhere();
  const pub = publishedOnlyWhere();

  const [videos, states, moocDoc] = await Promise.all([
    prisma.video.findMany({ where: pub, orderBy: { session: { number: "asc" } }, include: { session: true } }),
    prisma.videoState.findMany({ where: { studentId: user.id } }),
    prisma.courseDocument.findFirst({ where: { ...vis, sectionCode: "O" } }),
  ]);

  const stateMap = new Map(states.map((s) => [s.videoId, s]));
  const filtered = videos.filter((v) => {
    const st = stateMap.get(v.id);
    if (searchParams.filter === "favourites") return st?.favourite;
    if (searchParams.filter === "completed") return st?.completed;
    return true;
  });

  const moocItems: any[] = (moocDoc?.structuredData as any)?.items ?? [];

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <PageTitle title="Video Library & NPTEL / MOOC Lectures" sub="Watch embedded course lectures mapped by unit and session, track completed videos, and bookmark favourites." />
        <div className="flex gap-2 text-xs">
          <a href="/student/videos" className={`rounded border px-3 py-1.5 font-medium ${!searchParams.filter ? "border-brand bg-brand/10 text-brand" : "border-line bg-surface"}`}>All ({videos.length})</a>
          <a href="/student/videos?filter=completed" className={`rounded border px-3 py-1.5 font-medium ${searchParams.filter === "completed" ? "border-brand bg-brand/10 text-brand" : "border-line bg-surface"}`}>Watched</a>
          <a href="/student/videos?filter=favourites" className={`rounded border px-3 py-1.5 font-medium ${searchParams.filter === "favourites" ? "border-brand bg-brand/10 text-brand" : "border-line bg-surface"}`}>Favourites</a>
        </div>
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        {filtered.map((v) => {
          const st = stateMap.get(v.id);
          return (
            <article key={v.id} className="overflow-hidden rounded-xl border border-line bg-surface">
              <div className="aspect-video w-full bg-slate-900">
                <iframe src={`https://www.youtube.com/embed/${v.youtubeId}`} title={v.title} className="h-full w-full" allowFullScreen />
              </div>
              <div className="p-4 space-y-2">
                <span className="text-xs text-muted">{v.session ? `Session ${v.session.number}` : v.topic ?? "Course Video"}</span>
                <h3 className="font-semibold text-sm">{v.title}</h3>
                {v.description && <p className="text-xs text-muted">{v.description}</p>}
                <div className="pt-1">
                  <StudentVideoActions videoId={v.id} initialCompleted={Boolean(st?.completed)} initialFavourite={Boolean(st?.favourite)} />
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {moocItems.length > 0 && (
        <section className="rounded-xl border border-line bg-surface p-5 space-y-3">
          <h2 className="font-semibold">Additional Recommended NPTEL, SWAYAM, MIT OCW & Coursera Courses</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-xs">
              <thead className="border-b border-line bg-bg text-left text-muted">
                <tr><th className="p-2">Title</th><th className="p-2">Platform</th><th className="p-2">Duration</th><th className="p-2">Cost</th><th className="p-2">Link</th></tr>
              </thead>
              <tbody>
                {moocItems.map((m, i) => (
                  <tr key={i} className="border-b border-line last:border-0">
                    <td className="p-2 font-medium">{m.title}</td>
                    <td className="p-2 text-muted">{m.platform}</td>
                    <td className="p-2">{m.duration}</td>
                    <td className="p-2">{m.cost}</td>
                    <td className="p-2"><a href={m.url} target="_blank" rel="noreferrer" className="text-brand underline">Visit Course</a></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}
    </div>
  );
}
