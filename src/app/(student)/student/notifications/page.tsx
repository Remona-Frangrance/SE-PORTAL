import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { requirePageRole } from "@/lib/auth";
import { PageTitle } from "@/components/ui";
import { markNotificationRead, markAllNotificationsRead } from "@/actions/student";

export const dynamic = "force-dynamic";

export default async function StudentNotifications() {
  const user = await requirePageRole("STUDENT");
  const [notifs, announcements] = await Promise.all([
    prisma.notification.findMany({ where: { userId: user.id }, orderBy: { createdAt: "desc" } }),
    prisma.announcement.findMany({ orderBy: { publishAt: "desc" }, take: 20, include: { author: true } }),
  ]);

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <PageTitle title="Notifications & Announcements" sub="Stay updated on faculty doubt replies, graded assignments, deadlines, and new resources." />
        <form action={markAllNotificationsRead}>
          <button className="btn-ghost text-xs">Mark all as read</button>
        </form>
      </div>

      <section className="space-y-3">
        <h2 className="font-semibold">My Notifications ({notifs.filter((n) => !n.readAt).length} unread)</h2>
        {notifs.length === 0 ? (
          <p className="rounded-xl border border-line bg-surface p-6 text-sm text-muted">No notifications yet.</p>
        ) : (
          <div className="divide-y divide-line rounded-xl border border-line bg-surface">
            {notifs.map((n) => (
              <div key={n.id} className={`p-4 flex flex-wrap items-center justify-between gap-3 ${!n.readAt ? "bg-brand/5" : ""}`}>
                <div>
                  <p className="font-medium text-sm">{n.title}</p>
                  {n.body && <p className="text-xs text-muted mt-0.5">{n.body}</p>}
                  <p className="text-[11px] text-muted mt-1">{n.createdAt.toLocaleString()}</p>
                </div>
                <div className="flex items-center gap-2">
                  {n.link && <Link href={n.link} className="btn-ghost !py-1 text-xs">Open</Link>}
                  {!n.readAt && (
                    <form action={markNotificationRead.bind(null, n.id)}>
                      <button className="btn !py-1 text-xs">Mark Read</button>
                    </form>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      <section className="space-y-3">
        <h2 className="font-semibold">Course Announcements</h2>
        <div className="space-y-3">
          {announcements.map((a) => (
            <article key={a.id} className="rounded-xl border border-line bg-surface p-4 space-y-1">
              <div className="flex items-center gap-2 text-xs text-muted">
                <span className="rounded bg-brand/10 px-2 py-0.5 font-semibold text-brand">{a.kind}</span>
                <span>{a.publishAt.toLocaleString()} · {a.author.name}</span>
              </div>
              <h3 className="font-semibold text-sm">{a.title}</h3>
              <p className="text-xs text-muted whitespace-pre-line">{a.body}</p>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
