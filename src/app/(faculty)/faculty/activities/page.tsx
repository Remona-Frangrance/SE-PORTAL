import Link from "next/link";
import { Camera, CheckCircle2, ClipboardCheck, Download, FileSpreadsheet, FileText, Sparkles, Star } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { PageTitle, Stat } from "@/components/ui";
import { ActionForm } from "@/components/action-form";
import { CsvExportButton } from "@/components/csv-export-button";
import { PrintButton } from "@/components/print-button";
import { reviewActivityEvidence } from "@/actions/portal";
import type { ActivityPhotoProof } from "@/lib/engine-types";
import {
  CLASS_OBSERVATION_ITEMS,
  EHM_ACTIVITIES,
  PLM_SESSIONS,
  PLM_SPECIAL_PLANS,
  REGULAR_BOOSTERS,
  TEACHING_TECHNIQUES,
  getPlmSession,
} from "@/lib/plm-activities";

export const dynamic = "force-dynamic";

export default async function FacultyActivitiesHub({
  searchParams,
}: {
  searchParams: { tab?: string; unit?: string; session?: string };
}) {
  const tab = searchParams.tab ?? "evidence";
  const unitFilter = searchParams.unit ? Number(searchParams.unit) : null;
  const sessionFilter = searchParams.session ? Number(searchParams.session) : null;

  const [logs, sessionsList] = await Promise.all([
    prisma.sessionActivityLog.findMany({
      where: {
        ...(sessionFilter ? { session: { number: sessionFilter } } : {}),
        ...(unitFilter ? { session: { unit: { number: unitFilter } } } : {}),
      },
      orderBy: [{ updatedAt: "desc" }],
      take: 500,
      include: {
        student: { select: { name: true, rollNo: true, email: true } },
        session: { select: { number: true, title: true, unit: { select: { number: true } } } },
      },
    }),
    prisma.session.findMany({
      orderBy: { number: "asc" },
      select: { number: true, title: true },
    }),
  ]);

  const verifiedCount = logs.filter((l) => Boolean(l.submittedAt)).length;
  const allUploadedPhotos = logs.flatMap((l) =>
    Array.isArray(l.photoProofs)
      ? (l.photoProofs as unknown as ActivityPhotoProof[]).map((ph) => ({
          ...ph,
          studentName: l.student.name,
          rollNo: l.student.rollNo ?? l.student.email,
          sessionNumber: l.session.number,
          unitNumber: l.session.unit.number,
          activityTitle: getPlmSession(l.session.number)?.activityName ?? l.session.title,
        }))
      : [],
  );
  const rated = logs.filter((l) => l.feedbackRating !== null);
  const avgRating = rated.length
    ? (rated.reduce((sum, r) => sum + (r.feedbackRating ?? 0), 0) / rated.length).toFixed(1)
    : "—";

  const csvRows = logs.map((l) => [
    l.student.rollNo ?? "—",
    l.student.name,
    l.student.email,
    `S${l.session.number}`,
    getPlmSession(l.session.number)?.activityName ?? l.session.title,
    l.prediction ? "Yes" : "No",
    l.observation ? "Yes" : "No",
    l.explanation ? "Yes" : "No",
    l.activityDone ? "Completed" : "Pending",
    l.confidence ?? "—",
    l.feedbackRating ?? "—",
    l.muddiestPoint ?? "",
    l.feedbackText ?? "",
    l.evidenceUrl ?? "",
    l.facultyRemark ?? "",
    l.submittedAt ? l.submittedAt.toISOString() : "",
  ]);

  const filteredSessions = unitFilter
    ? PLM_SESSIONS.filter((s) => s.unitNumber === unitFilter)
    : PLM_SESSIONS;

  const dossierQuery = new URLSearchParams();
  if (unitFilter) dossierQuery.set("unit", String(unitFilter));
  if (sessionFilter) dossierQuery.set("session", String(sessionFilter));
  const dossierHref = dossierQuery.toString()
    ? `/api/faculty/plm-dossier-pdf?${dossierQuery.toString()}`
    : "/api/faculty/plm-dossier-pdf";

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <PageTitle
          title="PLM Session Activities, POE Studio & Student Evidence"
          sub="Interactive 2-hour session activities (Predict → Observe → Explain), 10 PLM Special run sheets, 16 teaching techniques, 18 EHM activities, and verified student participation logs."
        />
        <div className="flex flex-wrap gap-2">
          <a
            href={dossierHref}
            className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2 text-xs font-bold text-white shadow-sm hover:bg-indigo-700"
          >
            <Download className="h-3.5 w-3.5" /> Combined PLM Proof PDF
          </a>
          <a
            href="/api/faculty/plm-export"
            className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-4 py-2 text-xs font-bold text-white shadow-sm hover:bg-emerald-700"
          >
            <FileSpreadsheet className="h-3.5 w-3.5" /> Full Excel Proof Report
          </a>
          <Link
            href="/faculty/sop"
            className="inline-flex items-center gap-2 rounded-xl border border-indigo-200 bg-indigo-50 px-4 py-2 text-xs font-bold text-indigo-800 hover:bg-indigo-100"
          >
            <FileText className="h-3.5 w-3.5" /> Daily SOP Studio
          </Link>
          <CsvExportButton
            filename="BET1CE12303-activity-evidence.csv"
            headers={[
              "Roll No",
              "Student",
              "Email",
              "Session",
              "Activity",
              "Predicted",
              "Observed",
              "Explained",
              "Activity Done",
              "Confidence",
              "Rating",
              "Muddiest Point",
              "Takeaway / Feedback",
              "Evidence URL",
              "Faculty Remark",
              "Submitted At",
            ]}
            rows={csvRows}
          />
          <PrintButton label="Print / PDF" />
        </div>
      </div>

      {/* Top Stats */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Stat tone="indigo" label="Student Activity Logs" value={logs.length} />
        <Stat tone="emerald" label="Verified Submissions" value={verifiedCount} />
        <Stat tone="sky" label="Classroom Photo Proofs" value={allUploadedPhotos.length} />
        <Stat tone="amber" label="Avg Activity Rating" value={avgRating === "—" ? "—" : `${avgRating} / 5`} />
      </div>

      {/* Section Tabs */}
      <div className="flex flex-wrap gap-2 text-xs">
        {[
          { key: "evidence", label: `Student Evidence & Feedback (${logs.length})` },
          { key: "photos", label: `Activity Photo Proofs (${allUploadedPhotos.length})` },
          { key: "sessions", label: "45 Session Teaching Cards & POE" },
          { key: "special", label: "10 PLM Special Run Sheets" },
          { key: "playbook", label: "16 Techniques, 12 Boosters, 18 EHM & Rubric" },
        ].map((t) => (
          <Link
            key={t.key}
            href={`/faculty/activities?tab=${t.key}`}
            prefetch={false}
            className={`rounded-lg px-3 py-2 font-semibold transition ${
              tab === t.key
                ? "bg-gradient-to-r from-indigo-600 to-violet-600 text-white shadow-sm"
                : "border border-line bg-surface text-muted hover:text-ink"
            }`}
          >
            {t.label}
          </Link>
        ))}
      </div>

      {/* TAB 1: STUDENT EVIDENCE & FEEDBACK LOGS */}
      {tab === "evidence" && (
        <div className="space-y-4">
          <form className="flex flex-wrap items-center gap-2 rounded-xl border border-line bg-surface p-4 text-xs">
            <input type="hidden" name="tab" value="evidence" />
            <select name="unit" defaultValue={unitFilter ?? ""} className="input w-36 text-xs">
              <option value="">All Units</option>
              {[1, 2, 3, 4, 5].map((u) => (
                <option key={u} value={u}>Unit {u}</option>
              ))}
            </select>
            <select name="session" defaultValue={sessionFilter ?? ""} className="input max-w-xs text-xs">
              <option value="">All 45 Sessions</option>
              {sessionsList.map((s) => (
                <option key={s.number} value={s.number}>Session {s.number}: {s.title}</option>
              ))}
            </select>
            <button type="submit" className="btn-ghost text-xs">Filter Evidence</button>
            <Link href="/faculty/activities?tab=evidence" prefetch={false} className="btn-ghost text-xs">Reset</Link>
          </form>

          {logs.length === 0 ? (
            <div className="rounded-xl border border-line bg-surface p-8 text-center text-sm text-muted">
              No student Predict → Observe → Explain or Activity Feedback records in this filter yet.
            </div>
          ) : (
            <div className="space-y-4">
              {(() => {
                type LogRow = (typeof logs)[number];
                const byStudent = new Map<
                  string,
                  {
                    student: LogRow["student"];
                    logs: LogRow[];
                  }
                >();
                for (const l of logs) {
                  const g = byStudent.get(l.studentId);
                  if (g) g.logs.push(l);
                  else byStudent.set(l.studentId, { student: l.student, logs: [l] });
                }

                return Array.from(byStudent.entries()).map(([studentId, group]) => {
                  const sorted = [...group.logs].sort((a, b) => a.session.number - b.session.number);
                  const verifiedSessions = sorted.filter((x) => Boolean(x.submittedAt || x.activityDone)).length;
                  const totalMistakes = sorted.reduce(
                    (acc, x) => acc + (Array.isArray(x.mistakes) ? x.mistakes.length : 0),
                    0,
                  );
                  const ratedLogs = sorted.filter((x) => x.feedbackRating !== null);
                  const studentAvg = ratedLogs.length
                    ? (ratedLogs.reduce((s, r) => s + (r.feedbackRating ?? 0), 0) / ratedLogs.length).toFixed(1)
                    : null;
                  const latestMuddy = sorted.find((x) => Boolean(x.muddiestPoint))?.muddiestPoint;

                  return (
                    <div key={studentId} className="rounded-2xl border border-line bg-surface p-5 space-y-3 shadow-sm">
                      {/* Single Student Summary Header */}
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <div>
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="text-base font-bold text-ink">{group.student.name}</span>
                            <span className="rounded-lg bg-slate-100 px-2.5 py-0.5 text-xs font-semibold text-slate-700">
                              {group.student.rollNo ?? group.student.email}
                            </span>
                          </div>
                          <p className="mt-0.5 text-xs text-muted">
                            {sorted.length} session{sorted.length === 1 ? "" : "s"} recorded
                            {latestMuddy ? ` · Top Muddiest Point: "${latestMuddy}"` : ""}
                          </p>
                        </div>

                        <div className="flex flex-wrap items-center gap-2 text-xs font-bold">
                          <span className="rounded-full bg-emerald-500/15 px-3 py-1 text-emerald-700 dark:text-emerald-300">
                            {verifiedSessions} Verified ✓
                          </span>
                          {totalMistakes > 0 && (
                            <span className="rounded-full bg-rose-500/15 px-3 py-1 text-rose-700 dark:text-rose-300">
                              {totalMistakes} Mistakes Logged
                            </span>
                          )}
                          {studentAvg && (
                            <span className="inline-flex items-center gap-1 rounded-full bg-amber-500/15 px-3 py-1 text-amber-700 dark:text-amber-300">
                              <Star className="h-3.5 w-3.5 fill-amber-500 text-amber-500" /> {studentAvg}/5
                            </span>
                          )}
                        </div>
                      </div>

                      {/* All Sessions for This Student as Compact Badges */}
                      <div className="flex flex-wrap gap-2">
                        {sorted.map((sLog) => {
                          const mCount = Array.isArray(sLog.mistakes) ? sLog.mistakes.length : 0;
                          const done = Boolean(sLog.submittedAt || sLog.activityDone);
                          return (
                            <span
                              key={sLog.id}
                              className={`inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-semibold ${
                                done
                                  ? "border-emerald-300 bg-emerald-50 text-emerald-900"
                                  : "border-indigo-200 bg-indigo-50/70 text-indigo-900"
                              }`}
                            >
                              <strong>S{sLog.session.number}</strong>
                              <span>{done ? "✓" : "In Progress"}</span>
                              {sLog.feedbackRating ? <span>· {sLog.feedbackRating}★</span> : null}
                              {mCount > 0 ? (
                                <span className="rounded bg-rose-600 px-1.5 py-0.5 text-[10px] font-bold text-white">
                                  {mCount} err
                                </span>
                              ) : null}
                              {sLog.facultyRemark ? (
                                <span className="rounded bg-indigo-600 px-1.5 py-0.5 text-[10px] font-bold text-white">
                                  Reviewed
                                </span>
                              ) : null}
                            </span>
                          );
                        })}
                      </div>

                      {/* Collapsible Per-Session Trace & Faculty Remark Form */}
                      <details className="rounded-xl border border-line bg-bg/70 p-3 text-xs">
                        <summary className="cursor-pointer font-bold text-indigo-700 dark:text-indigo-300">
                          Inspect Session Details &amp; Verify / Send Remarks ({sorted.length})
                        </summary>
                        <div className="mt-3 space-y-4">
                          {sorted.map((l) => {
                            const plm = getPlmSession(l.session.number);
                            const mCount = Array.isArray(l.mistakes) ? l.mistakes.length : 0;
                            return (
                              <div key={l.id} className="rounded-xl border border-line bg-surface p-4 space-y-2.5">
                                <div className="flex flex-wrap items-center justify-between gap-2">
                                  <div className="font-bold text-ink">
                                    Unit {l.session.unit.number} · Session {l.session.number}: {plm?.activityName ?? l.session.title}
                                  </div>
                                  <div className="flex items-center gap-2">
                                    {l.confidence && (
                                      <span className="rounded bg-bg px-2 py-0.5 border border-line font-semibold">
                                        {l.confidence}
                                      </span>
                                    )}
                                    {mCount > 0 && (
                                      <span className="rounded bg-rose-100 px-2 py-0.5 font-bold text-rose-800">
                                        {mCount} Mistakes
                                      </span>
                                    )}
                                  </div>
                                </div>

                                {(l.prediction || l.observation || l.explanation) && (
                                  <div className="grid gap-2 md:grid-cols-3">
                                    <div className="rounded-lg border border-line bg-bg p-2.5">
                                      <p className="font-semibold text-indigo-600">Prediction</p>
                                      <p className="mt-0.5 text-ink">{l.prediction || "—"}</p>
                                    </div>
                                    <div className="rounded-lg border border-line bg-bg p-2.5">
                                      <p className="font-semibold text-emerald-600">Observation</p>
                                      <p className="mt-0.5 text-ink">{l.observation || "—"}</p>
                                    </div>
                                    <div className="rounded-lg border border-line bg-bg p-2.5">
                                      <p className="font-semibold text-violet-600">Explanation</p>
                                      <p className="mt-0.5 text-ink">{l.explanation || "—"}</p>
                                    </div>
                                  </div>
                                )}

                                {(l.feedbackText || l.muddiestPoint || l.evidenceUrl) && (
                                  <div className="grid gap-2 md:grid-cols-2 rounded-lg border border-line bg-bg p-2.5">
                                    <div>
                                      <strong className="text-ink">Feedback / Takeaway:</strong>{" "}
                                      <span className="text-muted">{l.feedbackText || "—"}</span>
                                      {l.evidenceUrl && (
                                        <a href={l.evidenceUrl} target="_blank" rel="noreferrer" className="ml-2 font-semibold text-brand underline">
                                          Artifact ↗
                                        </a>
                                      )}
                                    </div>
                                    <div>
                                      <strong className="text-rose-600">Muddiest Point:</strong>{" "}
                                      <span className="text-muted">{l.muddiestPoint || "—"}</span>
                                    </div>
                                  </div>
                                )}

                                <ActionForm
                                  action={reviewActivityEvidence}
                                  successMessage="Remark saved & student notified!"
                                  className="flex flex-wrap items-center gap-2 pt-2 border-t border-line"
                                >
                                  <input type="hidden" name="logId" value={l.id} />
                                  <input
                                    name="facultyRemark"
                                    required
                                    defaultValue={l.facultyRemark ?? ""}
                                    placeholder={`Remark for S${l.session.number} (notifies student)...`}
                                    className="input flex-1 text-xs"
                                  />
                                  <button type="submit" className="btn-ghost text-xs">
                                    {l.facultyRemark ? "Update Remark" : "Verify & Send Remark"}
                                  </button>
                                </ActionForm>
                                {Array.isArray(l.photoProofs) && l.photoProofs.length > 0 && (
                                  <div className="grid gap-2 pt-2 sm:grid-cols-3">
                                    {(l.photoProofs as unknown as ActivityPhotoProof[]).map((ph) => (
                                      <div key={ph.id} className="overflow-hidden rounded-lg border border-line bg-bg">
                                        {/* eslint-disable-next-line @next/next/no-img-element */}
                                        <img src={ph.dataUrl} alt={ph.caption} loading="lazy" className="h-28 w-full object-cover" />
                                        <div className="truncate px-2 py-1 text-[11px] font-semibold text-ink">
                                          {ph.caption}
                                        </div>
                                      </div>
                                    ))}
                                  </div>
                                )}
                              </div>
                            );
                          })}
                        </div>
                      </details>
                    </div>
                  );
                });
              })()}
            </div>
          )}
        </div>
      )}

      {/* TAB 2: ALL 45 SESSION CARDS */}
      {tab === "sessions" && (
        <div className="space-y-4">
          <div className="flex flex-wrap gap-2 text-xs">
            <Link
              href="/faculty/activities?tab=sessions"
              prefetch={false}
              className={`rounded-lg px-3 py-1.5 font-medium ${!unitFilter ? "bg-indigo-600 text-white" : "border border-line bg-surface"}`}
            >
              All 45 Sessions
            </Link>
            {[1, 2, 3, 4, 5].map((u) => (
              <Link
                key={u}
                href={`/faculty/activities?tab=sessions&unit=${u}`}
                prefetch={false}
                className={`rounded-lg px-3 py-1.5 font-medium ${unitFilter === u ? "bg-indigo-600 text-white" : "border border-line bg-surface"}`}
              >
                Unit {u} (9 Sessions)
              </Link>
            ))}
          </div>

          <div className="space-y-3">
            {filteredSessions.map((s) => (
              <details key={s.sessionNumber} className="rounded-xl border border-line bg-surface p-4 text-xs">
                <summary className="flex cursor-pointer flex-wrap items-center justify-between gap-2">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded bg-indigo-500/15 px-2 py-0.5 font-bold text-indigo-700 dark:text-indigo-300">
                        Unit {s.unitNumber} · Session {s.sessionNumber}
                      </span>
                      <span className="rounded bg-bg px-2 py-0.5 font-semibold text-muted">{s.sessionType}</span>
                      {s.ehmTag !== "-" && <span className="rounded bg-amber-500/15 px-2 py-0.5 font-semibold text-amber-700 dark:text-amber-300">{s.ehmTag}</span>}
                      {s.alaTag !== "-" && <span className="rounded bg-sky-500/15 px-2 py-0.5 font-semibold text-sky-700 dark:text-sky-300">{s.alaTag}</span>}
                    </div>
                    <p className="mt-1 text-sm font-bold text-ink">{s.activityName} — <span className="font-normal text-muted">{s.topic}</span></p>
                  </div>
                  <span className="text-muted font-medium">{s.booster}</span>
                </summary>

                <div className="mt-4 space-y-3 border-t border-line pt-4">
                  <p className="text-sm text-ink">{s.activityDescription}</p>
                  <div className="grid gap-3 md:grid-cols-2">
                    <div className="rounded-lg bg-bg p-3 space-y-1">
                      <p className="font-semibold text-indigo-600 dark:text-indigo-400">Hour 1 (0–60 min)</p>
                      <pre className="whitespace-pre-wrap font-sans text-muted">{s.hour1}</pre>
                    </div>
                    <div className="rounded-lg bg-bg p-3 space-y-1">
                      <p className="font-semibold text-emerald-600 dark:text-emerald-400">Hour 2 (60–120 min)</p>
                      <pre className="whitespace-pre-wrap font-sans text-muted">{s.hour2}</pre>
                    </div>
                  </div>
                  <div className="grid gap-3 md:grid-cols-2">
                    <div className="rounded-lg bg-bg p-3">
                      <p className="font-semibold">What Faculty Does:</p>
                      <p className="text-muted">{s.whatFacultyDoes}</p>
                      <p className="mt-1 font-semibold">If Time Short / If Students Struggle:</p>
                      <p className="text-muted">{s.ifTimeShort} | {s.ifStruggle}</p>
                    </div>
                    <div className="rounded-lg bg-bg p-3">
                      <p className="font-semibold">POE Predict Prompt:</p>
                      <p className="text-muted">{s.poe.predictQuestion}</p>
                      <p className="mt-1 font-semibold">Student Output &amp; Tags:</p>
                      <p className="text-muted">{s.studentOutput} · ATP: {s.atpTags}</p>
                    </div>
                  </div>
                </div>
              </details>
            ))}
          </div>
        </div>
      )}

      {/* TAB 3: 10 PLM SPECIAL RUN SHEETS */}
      {tab === "special" && (
        <div className="grid gap-4 lg:grid-cols-2 text-xs">
          {PLM_SPECIAL_PLANS.map((sp) => (
            <div key={sp.sessionNumber} className="rounded-xl border border-emerald-500/30 bg-surface p-5 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="rounded-full bg-emerald-600 px-2.5 py-0.5 font-semibold text-white">
                  {sp.unit} · Session {sp.sessionNumber}
                </span>
                <span className="rounded bg-bg px-2 py-0.5 font-medium text-muted">{sp.method}</span>
              </div>
              <h3 className="text-base font-bold text-ink">{sp.activityName}</h3>
              <p className="text-muted">{sp.learningObjective}</p>
              <div className="rounded-lg bg-bg p-3 space-y-1.5">
                <p><strong>Timing Run Sheet:</strong> {sp.stepByStepTiming}</p>
                <p><strong>Group Setup:</strong> {sp.groupSetup}</p>
                <p><strong>Faculty Prep:</strong> {sp.facultyPrep}</p>
                <p><strong>Student Prep:</strong> {sp.studentPrep}</p>
                <p><strong>Deliverable:</strong> {sp.deliverable}</p>
                <p className="text-emerald-700 dark:text-emerald-300 font-semibold">{sp.quickRubric}</p>
                <p className="text-amber-700 dark:text-amber-300"><strong>Backup Plan:</strong> {sp.backupPlan}</p>
              </div>
              <p className="text-[11px] text-muted">{sp.tags}</p>
            </div>
          ))}
        </div>
      )}

      {/* TAB 4: TEACHING PLAYBOOK, BOOSTERS, EHM & OBSERVATION CHECKLIST */}
      {tab === "playbook" && (
        <div className="space-y-8 text-xs">
          <section className="space-y-3">
            <h2 className="text-base font-bold flex items-center gap-2 text-ink">
              <Sparkles className="h-4 w-4 text-brand" /> 16 Interactive Teaching Techniques Playbook
            </h2>
            <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-4">
              {TEACHING_TECHNIQUES.map((t) => (
                <div key={t.name} className="rounded-xl border border-line bg-surface p-4 space-y-1.5">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-sm text-ink">{t.name}</span>
                    <span className="rounded bg-brand/10 px-2 py-0.5 font-semibold text-brand">{t.time}</span>
                  </div>
                  <p className="text-muted">{t.steps}</p>
                  <p className="text-indigo-600 dark:text-indigo-400"><strong>Example:</strong> {t.example}</p>
                  <p className="text-rose-600 dark:text-rose-400"><strong>Avoid:</strong> {t.mistake}</p>
                  <p className="text-muted"><strong>Tools:</strong> {t.tool}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="space-y-3">
            <h2 className="text-base font-bold text-ink">12 Regular Session Boosters (5–10 Min Add-Ons)</h2>
            <div className="grid gap-3 md:grid-cols-3 lg:grid-cols-4">
              {REGULAR_BOOSTERS.map((b) => (
                <div key={b.name} className="rounded-xl border border-line bg-surface p-3.5 space-y-1">
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-ink">{b.name}</span>
                    <span className="text-[11px] font-semibold text-emerald-600 dark:text-emerald-400">{b.time}</span>
                  </div>
                  <p className="text-muted">{b.how}</p>
                  <p className="text-[11px] text-brand">{b.why}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="space-y-3">
            <h2 className="text-base font-bold text-ink">18 EHM Extra-Knowledge Activities</h2>
            <div className="overflow-x-auto rounded-xl border border-line bg-surface">
              <table className="w-full">
                <thead className="border-b border-line bg-bg text-left text-muted">
                  <tr>
                    <th className="p-2.5">Tag</th>
                    <th className="p-2.5">Session</th>
                    <th className="p-2.5">Extra Knowledge Beyond Syllabus</th>
                    <th className="p-2.5">Class Activity</th>
                    <th className="p-2.5">Time</th>
                    <th className="p-2.5">Skill</th>
                  </tr>
                </thead>
                <tbody>
                  {EHM_ACTIVITIES.map((e) => (
                    <tr key={e.tag} className="border-b border-line last:border-0">
                      <td className="p-2.5 font-mono font-bold text-brand">{e.tag}</td>
                      <td className="p-2.5">S{e.session}</td>
                      <td className="p-2.5 font-medium text-ink">{e.title}</td>
                      <td className="p-2.5 text-muted">{e.activity}</td>
                      <td className="p-2.5">{e.time}</td>
                      <td className="p-2.5">{e.skill}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section className="rounded-xl border border-line bg-surface p-5 space-y-3">
            <h2 className="text-base font-bold flex items-center gap-2 text-ink">
              <ClipboardCheck className="h-4 w-4 text-emerald-600" /> HOD / Peer Class Observation 10-Point Rubric (2 Marks Each = 20)
            </h2>
            <ol className="grid gap-2 md:grid-cols-2">
              {CLASS_OBSERVATION_ITEMS.map((item, idx) => (
                <li key={idx} className="rounded-lg border border-line bg-bg px-3 py-2 text-ink">
                  <strong className="text-brand">{idx + 1}.</strong> {item}
                </li>
              ))}
            </ol>
          </section>
        </div>
      )}

      {/* TAB: UPLOADED CLASSROOM PHOTO PROOFS GALLERY */}
      {tab === "photos" && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-line bg-surface p-4 text-xs">
            <div className="flex items-center gap-2 font-bold text-ink">
              <Camera className="h-4 w-4 text-indigo-600" />
              Uploaded Student Classroom &amp; Hands-On Photo Proofs ({allUploadedPhotos.length})
            </div>
            <div className="flex flex-wrap gap-2">
              <a
                href={dossierHref}
                className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-600 px-3 py-1.5 font-bold text-white hover:bg-indigo-700"
              >
                <Download className="h-3.5 w-3.5" /> Export Filtered Photo Proof PDF
              </a>
              {[1, 2, 3, 4, 5].map((u) => (
                <a
                  key={u}
                  href={`/api/faculty/plm-dossier-pdf?unit=${u}`}
                  className="inline-flex items-center gap-1 rounded-lg border border-line bg-bg px-2.5 py-1.5 font-bold text-ink hover:bg-indigo-50"
                >
                  Unit {u} PDF
                </a>
              ))}
            </div>
          </div>

          {allUploadedPhotos.length === 0 ? (
            <div className="rounded-xl border border-line bg-surface p-10 text-center text-sm text-muted">
              No student activity photo proofs uploaded yet. Students can click <strong>Photo Proof</strong> inside any activity workspace (e.g., S2 Crisis Court, S3 Myth Busters, S6 Paper Bridge, S9 Paper Plane) to upload live classroom photos.
            </div>
          ) : (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {allUploadedPhotos.map((ph) => (
                <div key={ph.id} className="overflow-hidden rounded-2xl border border-line bg-surface shadow-sm">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={ph.dataUrl} alt={ph.caption} loading="lazy" className="h-52 w-full object-cover" />
                  <div className="space-y-1 p-4">
                    <div className="flex items-center justify-between gap-2">
                      <span className="rounded-full bg-indigo-100 px-2.5 py-0.5 text-[11px] font-extrabold text-indigo-800">
                        Unit {ph.unitNumber} · S{ph.sessionNumber}
                      </span>
                      <span className="text-[11px] text-muted">
                        {ph.uploadedAt ? new Date(ph.uploadedAt).toLocaleDateString() : ""}
                      </span>
                    </div>
                    <div className="text-sm font-bold text-ink">{ph.caption}</div>
                    <div className="text-xs font-medium text-muted">
                      {ph.studentName} ({ph.rollNo}) · {ph.activityTitle}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
