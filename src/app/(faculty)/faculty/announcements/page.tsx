import { prisma } from "@/lib/prisma";
import { getPrimaryCourseSummary } from "@/lib/queries";
import { PageTitle } from "@/components/ui";
import { ActionForm } from "@/components/action-form";
import { ConfirmButton } from "@/components/confirm-button";
import { createAnnouncement, deleteAnnouncement } from "@/actions/portal";

export const dynamic = "force-dynamic";

export default async function FacultyAnnouncements() {
  const [course, list] = await Promise.all([
    getPrimaryCourseSummary(),
    prisma.announcement.findMany({
      orderBy: { publishAt: "desc" },
      include: { author: { select: { name: true } } },
    }),
  ]);

  return (
    <div className="space-y-6">
      <PageTitle title="Announcements & Student Notifications" sub="Publishing an announcement automatically creates an unread in-app notification for every active student." />

      {course && (
        <ActionForm action={createAnnouncement} resetOnSuccess successMessage="Announcement published & students notified!" className="grid gap-3 rounded-xl border border-line bg-surface p-5 md:grid-cols-3 text-sm">
          <input type="hidden" name="courseId" value={course.id} />
          <input name="title" placeholder="Announcement title" required className="input md:col-span-2" />
          <select name="kind" defaultValue="GENERAL" className="input">
            <option value="GENERAL">General Notice</option>
            <option value="DEADLINE">Deadline Reminder</option>
            <option value="MATERIAL">New Learning Material</option>
            <option value="ACTIVITY">Session Activity</option>
            <option value="ASSESSMENT">Quiz / SEE Assessment</option>
            <option value="PROJECT">Personal Project Reminder</option>
          </select>
          <textarea name="body" rows={3} required placeholder="Full announcement details..." className="input md:col-span-3" />
          <div><button type="submit" className="btn text-xs">Publish & Notify All Students</button></div>
        </ActionForm>
      )}

      <div className="space-y-3">
        {list.map((a) => (
          <article key={a.id} className="rounded-xl border border-line bg-surface p-5 flex items-start justify-between gap-3">
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-xs">
                <span className="rounded bg-brand/10 px-2 py-0.5 font-semibold text-brand">{a.kind}</span>
                <span className="text-muted">{a.publishAt.toLocaleString()} · by {a.author.name}</span>
              </div>
              <h3 className="font-semibold">{a.title}</h3>
              <p className="text-sm text-muted whitespace-pre-line">{a.body}</p>
            </div>
            <ConfirmButton action={deleteAnnouncement.bind(null, a.id)} message={`Delete announcement "${a.title}"?`}>Remove</ConfirmButton>
          </article>
        ))}
      </div>
    </div>
  );
}
