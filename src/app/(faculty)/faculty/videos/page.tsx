import { prisma } from "@/lib/prisma";
import { getPrimaryCourseSummary, getCachedSessionsSummary } from "@/lib/queries";
import { PageTitle } from "@/components/ui";
import { UniversalPublishControl } from "@/components/universal-publish-control";
import { ActionForm } from "@/components/action-form";
import { ConfirmButton } from "@/components/confirm-button";
import { addVideo, deleteVideo } from "@/actions/portal";

export const dynamic = "force-dynamic";

export default async function FacultyVideos() {
  const [course, sessions, videos] = await Promise.all([
    getPrimaryCourseSummary(),
    getCachedSessionsSummary(),
    prisma.video.findMany({
      orderBy: { session: { number: "asc" } },
      include: { session: { select: { number: true } }, _count: { select: { states: true } } },
    }),
  ]);

  return (
    <div className="space-y-6">
      <PageTitle title="Video Library & MOOC Lectures" sub="Embed NPTEL / YouTube lectures mapped to sessions and units with student watch/favourite tracking." />

      {course && (
        <ActionForm action={addVideo} resetOnSuccess successMessage="Video lecture added!" className="grid gap-3 rounded-xl border border-line bg-surface p-5 md:grid-cols-3 text-sm">
          <input type="hidden" name="courseId" value={course.id} />
          <input name="title" placeholder="Video title" required className="input" />
          <input name="youtubeUrl" placeholder="YouTube URL or Video ID" required className="input" />
          <select name="sessionId" className="input">
            <option value="">General / All Sessions</option>
            {sessions.map((s) => <option key={s.id} value={s.id}>Session {s.number}: {s.title}</option>)}
          </select>
          <input name="topic" placeholder="Topic tag (e.g. Unit 3 — UML)" className="input" />
          <input name="description" placeholder="Short description" className="input md:col-span-2" />
          <div><button type="submit" className="btn text-xs">+ Add Video Lecture</button></div>
        </ActionForm>
      )}

      <div className="grid gap-5 md:grid-cols-2">
        {videos.map((v) => (
          <article key={v.id} className="overflow-hidden rounded-xl border border-line bg-surface">
            <div className="aspect-video w-full bg-slate-900">
              <iframe
                src={`https://www.youtube.com/embed/${v.youtubeId}`}
                title={v.title}
                className="h-full w-full"
                allowFullScreen
              />
            </div>
            <div className="p-4 space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-muted">
                <span>{v.session ? `Session ${v.session.number}` : v.topic ?? "Course Video"}</span>
                <span>{v._count.states} interactions</span>
              </div>
              <h3 className="font-semibold text-sm">{v.title}</h3>
              {v.description && <p className="text-xs text-muted">{v.description}</p>}
              <div className="flex items-center justify-between pt-2">
                <UniversalPublishControl model="video" id={v.id} state={v.publishState} compact />
                <ConfirmButton action={deleteVideo.bind(null, v.id)} message={`Delete video "${v.title}"?`}>Remove</ConfirmButton>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
