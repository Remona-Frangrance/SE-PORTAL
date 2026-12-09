"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  Camera,
  CheckCheck,
  CheckCircle2,
  ClipboardCheck,
  Download,
  FileText,
  Loader2,
  Save,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react";
import { buildSessionSopTemplate } from "@/lib/sop-templates";
import { saveSessionSopAction } from "@/actions/sop";

export interface FacultySopSessionItem {
  id: string;
  number: number;
  unitNumber: number;
  title: string;
  participatedCount: number;
  photoCount: number;
  record: {
    planDate: string | null;
    actualDate: string | null;
    preparedBy: string | null;
    reviewedBy: string | null;
    preChecks: Record<string, boolean>;
    procedureChecks: Record<string, boolean>;
    postChecks: Record<string, boolean>;
    missingNotes: string | null;
    observationScores: Record<string, number>;
    totalScore: number;
    facultyRemark: string | null;
    signedOffAt: string | null;
    updatedAt: string | null;
  } | null;
}

export function FacultySopStudio({
  sessions,
  totalStudents,
  facultyName,
  initialSessionNumber = 1,
}: {
  sessions: FacultySopSessionItem[];
  totalStudents: number;
  facultyName: string;
  initialSessionNumber?: number;
}) {
  const [unitFilter, setUnitFilter] = useState<number | "ALL" | "PENDING">("ALL");
  const [selectedNum, setSelectedNum] = useState<number>(
    sessions.find((s) => s.number === initialSessionNumber)?.number ?? sessions[0]?.number ?? 1,
  );
  const [recordsMap, setRecordsMap] = useState<Record<number, FacultySopSessionItem["record"]>>(() => {
    const map: Record<number, FacultySopSessionItem["record"]> = {};
    for (const s of sessions) map[s.number] = s.record;
    return map;
  });

  const activeSession = useMemo(
    () => sessions.find((s) => s.number === selectedNum) ?? sessions[0],
    [sessions, selectedNum],
  );
  const tpl = useMemo(() => buildSessionSopTemplate(activeSession.number), [activeSession.number]);
  const saved = recordsMap[activeSession.number];

  const [planDate, setPlanDate] = useState(saved?.planDate ?? "");
  const [actualDate, setActualDate] = useState(saved?.actualDate ?? "");
  const [preparedBy, setPreparedBy] = useState(saved?.preparedBy ?? facultyName);
  const [reviewedBy, setReviewedBy] = useState(saved?.reviewedBy ?? "");
  const [preChecks, setPreChecks] = useState<Record<string, boolean>>(saved?.preChecks ?? {});
  const [procedureChecks, setProcedureChecks] = useState<Record<string, boolean>>(
    saved?.procedureChecks ?? {},
  );
  const [postChecks, setPostChecks] = useState<Record<string, boolean>>(saved?.postChecks ?? {});
  const [missingNotes, setMissingNotes] = useState(saved?.missingNotes ?? "");
  const [observationScores, setObservationScores] = useState<Record<string, number>>(
    saved?.observationScores ?? {},
  );
  const [facultyRemark, setFacultyRemark] = useState(saved?.facultyRemark ?? "");
  const [saving, setSaving] = useState(false);
  const [bannerMsg, setBannerMsg] = useState("");

  function loadSessionIntoForm(sessionNum: number) {
    setSelectedNum(sessionNum);
    const rec = recordsMap[sessionNum];
    setPlanDate(rec?.planDate ?? "");
    setActualDate(rec?.actualDate ?? "");
    setPreparedBy(rec?.preparedBy ?? facultyName);
    setReviewedBy(rec?.reviewedBy ?? "");
    setPreChecks(rec?.preChecks ?? {});
    setProcedureChecks(rec?.procedureChecks ?? {});
    setPostChecks(rec?.postChecks ?? {});
    setMissingNotes(rec?.missingNotes ?? "");
    setObservationScores(rec?.observationScores ?? {});
    setFacultyRemark(rec?.facultyRemark ?? "");
    setBannerMsg("");
  }

  const totalChecklistCount = tpl.preItems.length + tpl.procedureItems.length + tpl.postItems.length;
  const doneCount =
    tpl.preItems.filter((i) => preChecks[i.id]).length +
    tpl.procedureItems.filter((i) => procedureChecks[i.id]).length +
    tpl.postItems.filter((i) => postChecks[i.id]).length;
  const missingCount = totalChecklistCount - doneCount;

  const obsTotal = tpl.observationCriteria.reduce(
    (sum, c) => sum + (typeof observationScores[c.id] === "number" ? observationScores[c.id] : 0),
    0,
  );

  const visibleSessions = sessions.filter((s) => {
    if (unitFilter === "ALL") return true;
    if (unitFilter === "PENDING") return !recordsMap[s.number]?.signedOffAt;
    return s.unitNumber === unitFilter;
  });

  const signedOffTotal = sessions.filter((s) => Boolean(recordsMap[s.number]?.signedOffAt)).length;
  const startedTotal = sessions.filter((s) => {
    const r = recordsMap[s.number];
    if (!r) return false;
    return (
      Object.values(r.preChecks).some(Boolean) ||
      Object.values(r.procedureChecks).some(Boolean) ||
      Object.values(r.postChecks).some(Boolean)
    );
  }).length;

  async function handleSave(signOff: boolean) {
    setSaving(true);
    setBannerMsg("");
    try {
      const res = await saveSessionSopAction({
        sessionId: activeSession.id,
        planDate,
        actualDate,
        preparedBy,
        reviewedBy,
        preChecks,
        procedureChecks,
        postChecks,
        missingNotes,
        observationScores,
        facultyRemark,
        signOff,
      });
      if (!res.ok) {
        setBannerMsg(res.error);
      } else {
        setRecordsMap((prev) => ({
          ...prev,
          [activeSession.number]: {
            planDate: planDate || null,
            actualDate: actualDate || null,
            preparedBy: preparedBy || facultyName,
            reviewedBy: reviewedBy || null,
            preChecks,
            procedureChecks,
            postChecks,
            missingNotes: missingNotes || null,
            observationScores,
            totalScore: res.totalScore,
            facultyRemark: facultyRemark || null,
            signedOffAt: res.signedOffAt,
            updatedAt: res.updatedAt,
          },
        }));
        setBannerMsg(
          signOff
            ? `${tpl.sopCode} saved & signed off ✓ Ready to download official PDF!`
            : `${tpl.sopCode} progress saved ✓`,
        );
      }
    } finally {
      setSaving(false);
    }
  }

  function markAllGroup(
    items: { id: string }[],
    setter: React.Dispatch<React.SetStateAction<Record<string, boolean>>>,
    value: boolean,
  ) {
    setter((prev) => {
      const next = { ...prev };
      for (const item of items) next[item.id] = value;
      return next;
    });
  }

  return (
    <div className="space-y-6">
      {/* Top KPI Summary */}
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-2xl border border-indigo-200 bg-indigo-50/70 p-4">
          <div className="text-xs font-bold uppercase tracking-wider text-indigo-700">SOPs Signed Off</div>
          <div className="mt-1 text-2xl font-extrabold text-indigo-950">
            {signedOffTotal} / {sessions.length}
          </div>
          <div className="text-xs text-indigo-700">{startedTotal} sessions have SOP checklists filled</div>
        </div>

        <div className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-4">
          <div className="text-xs font-bold uppercase tracking-wider text-emerald-700">Selected Session</div>
          <div className="mt-1 text-2xl font-extrabold text-emerald-950">{tpl.sopCode}</div>
          <div className="text-xs text-emerald-700">
            {doneCount} Done · {missingCount} Missing items
          </div>
        </div>

        <div className="rounded-2xl border border-amber-200 bg-amber-50/70 p-4">
          <div className="text-xs font-bold uppercase tracking-wider text-amber-700">Student Participation</div>
          <div className="mt-1 text-2xl font-extrabold text-amber-950">
            {activeSession.participatedCount} / {totalStudents}
          </div>
          <div className="text-xs text-amber-700">Live evidence logged for S{activeSession.number}</div>
        </div>

        <div className="rounded-2xl border border-sky-200 bg-sky-50/70 p-4">
          <div className="text-xs font-bold uppercase tracking-wider text-sky-700">Photo Proofs & Quality</div>
          <div className="mt-1 text-2xl font-extrabold text-sky-950">
            {activeSession.photoCount} Photos · {obsTotal}/20
          </div>
          <div className="text-xs text-sky-700">Uploaded classroom proof + self-check</div>
        </div>
      </div>

      {/* Session Selector Grid */}
      <div className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-base font-extrabold text-slate-900">Select Daily Session SOP (S1–S45)</h2>
            <p className="text-xs text-slate-500">
              Tick what you executed, note any missed items, and download the official hard-copy PDF.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-1.5">
            {(["ALL", 1, 2, 3, 4, 5, "PENDING"] as const).map((f) => (
              <button
                key={String(f)}
                type="button"
                onClick={() => setUnitFilter(f)}
                className={`rounded-xl px-3 py-1.5 text-xs font-bold transition ${
                  unitFilter === f
                    ? "bg-indigo-600 text-white"
                    : "border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100"
                }`}
              >
                {f === "ALL" ? "All 45" : f === "PENDING" ? "Pending Sign-off" : `Unit ${f}`}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-3 gap-2 sm:grid-cols-6 md:grid-cols-9 lg:grid-cols-15">
          {visibleSessions.map((s) => {
            const rec = recordsMap[s.number];
            const isSelected = s.number === activeSession.number;
            const isSigned = Boolean(rec?.signedOffAt);
            const checkedCnt = rec
              ? Object.values(rec.preChecks).filter(Boolean).length +
                Object.values(rec.procedureChecks).filter(Boolean).length +
                Object.values(rec.postChecks).filter(Boolean).length
              : 0;
            return (
              <button
                key={s.id}
                type="button"
                onClick={() => loadSessionIntoForm(s.number)}
                className={`flex flex-col items-center justify-center rounded-xl border px-2 py-2 text-center transition ${
                  isSelected
                    ? "border-indigo-600 bg-indigo-600 text-white shadow-sm"
                    : isSigned
                      ? "border-emerald-300 bg-emerald-50 text-emerald-900 hover:bg-emerald-100"
                      : checkedCnt > 0
                        ? "border-amber-300 bg-amber-50 text-amber-900 hover:bg-amber-100"
                        : "border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100"
                }`}
              >
                <span className="text-xs font-extrabold">S{s.number}</span>
                <span className={`text-[10px] font-semibold ${isSelected ? "text-indigo-100" : "text-slate-500"}`}>
                  {isSigned ? "Signed ✓" : checkedCnt > 0 ? `${checkedCnt}/31` : "Empty"}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main SOP Editor Card */}
      <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm space-y-6">
        <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-200 pb-5">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-indigo-600 px-3 py-1 text-xs font-bold text-white">
                {tpl.sopCode}
              </span>
              <span className="rounded-full border border-slate-200 bg-slate-100 px-3 py-1 text-xs font-bold text-slate-700">
                Unit {tpl.unitNumber} · {tpl.sessionType} · {tpl.coCode}
              </span>
              {saved?.signedOffAt && (
                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-3 py-1 text-xs font-bold text-emerald-800">
                  <ShieldCheck className="h-3.5 w-3.5" /> Signed Off
                </span>
              )}
            </div>
            <h3 className="text-xl font-extrabold text-slate-900">
              S{activeSession.number}: {tpl.topic}
            </h3>
            <p className="text-sm text-slate-600">
              <strong className="text-slate-800">Activity:</strong> {tpl.activityName} — {tpl.activityDescription}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <a
              href={`/api/faculty/sop-pdf?sessionId=${activeSession.id}&preview=1&v=${encodeURIComponent(saved?.updatedAt ?? "latest")}`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-bold text-slate-800 hover:bg-slate-50"
            >
              <FileText className="h-4 w-4" /> Preview SOP PDF
            </a>
            <a
              href={`/api/faculty/sop-pdf?sessionId=${activeSession.id}&v=${encodeURIComponent(saved?.updatedAt ?? "latest")}`}
              className="inline-flex items-center gap-2 rounded-xl bg-slate-900 px-4 py-2.5 text-sm font-bold text-white shadow-sm hover:bg-slate-800"
            >
              <Download className="h-4 w-4" /> Download SOP PDF
            </a>
          </div>
        </div>

        {/* Metadata & Live Proof Strip */}
        <div className="grid gap-4 md:grid-cols-4">
          <label className="space-y-1 text-xs font-bold text-slate-700">
            <span>Plan Date</span>
            <input
              type="date"
              value={planDate}
              onChange={(e) => setPlanDate(e.target.value)}
              className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm font-normal text-slate-900 outline-none focus:border-indigo-500"
            />
          </label>
          <label className="space-y-1 text-xs font-bold text-slate-700">
            <span>Actual Execution Date</span>
            <input
              type="date"
              value={actualDate}
              onChange={(e) => setActualDate(e.target.value)}
              className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm font-normal text-slate-900 outline-none focus:border-indigo-500"
            />
          </label>
          <label className="space-y-1 text-xs font-bold text-slate-700">
            <span>Prepared By (Faculty)</span>
            <input
              type="text"
              value={preparedBy}
              onChange={(e) => setPreparedBy(e.target.value)}
              placeholder="Faculty Name"
              className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm font-normal text-slate-900 outline-none focus:border-indigo-500"
            />
          </label>
          <label className="space-y-1 text-xs font-bold text-slate-700">
            <span>Reviewed By (HOD)</span>
            <input
              type="text"
              value={reviewedBy}
              onChange={(e) => setReviewedBy(e.target.value)}
              placeholder="HOD Name"
              className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm font-normal text-slate-900 outline-none focus:border-indigo-500"
            />
          </label>
        </div>

        {/* Done vs Missing Meter */}
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3">
          <div className="flex flex-wrap items-center gap-4 text-sm font-bold">
            <span className="inline-flex items-center gap-1.5 text-emerald-700">
              <CheckCircle2 className="h-4 w-4" /> Done: {doneCount} / {totalChecklistCount}
            </span>
            <span className="inline-flex items-center gap-1.5 text-rose-700">
              Missing / Pending: {missingCount}
            </span>
            <span className="inline-flex items-center gap-1.5 text-indigo-700">
              <Users className="h-4 w-4" /> Students Logged: {activeSession.participatedCount}/{totalStudents}
            </span>
            <span className="inline-flex items-center gap-1.5 text-sky-700">
              <Camera className="h-4 w-4" /> Photo Proofs: {activeSession.photoCount}
            </span>
          </div>
          <button
            type="button"
            onClick={() => {
              markAllGroup(tpl.preItems, setPreChecks, true);
              markAllGroup(tpl.procedureItems, setProcedureChecks, true);
              markAllGroup(tpl.postItems, setPostChecks, true);
            }}
            className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-3.5 py-2 text-xs font-bold text-white hover:bg-emerald-700"
          >
            <CheckCheck className="h-4 w-4" /> Tick All 31 Items Done
          </button>
        </div>

        {/* Section 5: Pre-Session Preparation */}
        <div className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h4 className="text-base font-extrabold text-slate-900">
              Section 5 · Pre-Session Preparation ({tpl.preItems.filter((i) => preChecks[i.id]).length}/{tpl.preItems.length})
            </h4>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => markAllGroup(tpl.preItems, setPreChecks, true)}
                className="rounded-lg border border-emerald-200 bg-emerald-50 px-2.5 py-1 text-xs font-bold text-emerald-800"
              >
                Check All
              </button>
              <button
                type="button"
                onClick={() => markAllGroup(tpl.preItems, setPreChecks, false)}
                className="rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-xs font-bold text-slate-600"
              >
                Clear
              </button>
            </div>
          </div>
          <div className="grid gap-2 md:grid-cols-2">
            {tpl.preItems.map((item) => {
              const checked = Boolean(preChecks[item.id]);
              return (
                <label
                  key={item.id}
                  className={`flex cursor-pointer items-start gap-3 rounded-xl border p-3 text-sm transition ${
                    checked
                      ? "border-emerald-300 bg-emerald-50/70 text-slate-900"
                      : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={(e) => setPreChecks((p) => ({ ...p, [item.id]: e.target.checked }))}
                    className="mt-1 h-4 w-4 accent-emerald-600"
                  />
                  <div>
                    <span className="mr-2 rounded bg-slate-100 px-1.5 py-0.5 text-[11px] font-extrabold text-slate-700">
                      {item.phase}
                    </span>
                    <span>{item.text}</span>
                  </div>
                </label>
              );
            })}
          </div>
        </div>

        {/* Section 6: 120-Min Procedure Steps */}
        <div className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h4 className="text-base font-extrabold text-slate-900">
              Section 6 · 120-Minute Execution Procedure ({tpl.procedureItems.filter((i) => procedureChecks[i.id]).length}/{tpl.procedureItems.length})
            </h4>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => markAllGroup(tpl.procedureItems, setProcedureChecks, true)}
                className="rounded-lg border border-emerald-200 bg-emerald-50 px-2.5 py-1 text-xs font-bold text-emerald-800"
              >
                Check All
              </button>
              <button
                type="button"
                onClick={() => markAllGroup(tpl.procedureItems, setProcedureChecks, false)}
                className="rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-xs font-bold text-slate-600"
              >
                Clear
              </button>
            </div>
          </div>
          <div className="space-y-2">
            {tpl.procedureItems.map((item) => {
              const checked = Boolean(procedureChecks[item.id]);
              return (
                <label
                  key={item.id}
                  className={`flex cursor-pointer items-start justify-between gap-3 rounded-xl border p-3.5 text-sm transition ${
                    checked
                      ? "border-emerald-300 bg-emerald-50/70 text-slate-900"
                      : "border-rose-200 bg-rose-50/40 text-slate-800"
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={(e) => setProcedureChecks((p) => ({ ...p, [item.id]: e.target.checked }))}
                      className="mt-1 h-4 w-4 accent-emerald-600"
                    />
                    <div>
                      <div className="font-extrabold text-indigo-900">{item.phase}</div>
                      <div className="mt-0.5 text-slate-700">{item.text}</div>
                    </div>
                  </div>
                  <span
                    className={`shrink-0 rounded-full px-2.5 py-0.5 text-xs font-bold ${
                      checked ? "bg-emerald-100 text-emerald-800" : "bg-rose-100 text-rose-800"
                    }`}
                  >
                    {checked ? "Done ✓" : "Missing"}
                  </span>
                </label>
              );
            })}
          </div>
          <label className="block space-y-1 text-xs font-bold text-slate-700">
            <span>Missing / Incomplete Activity Notes & Carry-Forward Plan</span>
            <textarea
              rows={2}
              value={missingNotes}
              onChange={(e) => setMissingNotes(e.target.value)}
              placeholder="Note any skipped steps, shortage of time, or carry-forward action for next session..."
              className="w-full rounded-xl border border-slate-300 px-3 py-2 text-sm font-normal text-slate-900 outline-none focus:border-indigo-500"
            />
          </label>
        </div>

        {/* Section 14: Post-Session Procedure */}
        <div className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h4 className="text-base font-extrabold text-slate-900">
              Section 14 · Post-Session Follow-Up ({tpl.postItems.filter((i) => postChecks[i.id]).length}/{tpl.postItems.length})
            </h4>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => markAllGroup(tpl.postItems, setPostChecks, true)}
                className="rounded-lg border border-emerald-200 bg-emerald-50 px-2.5 py-1 text-xs font-bold text-emerald-800"
              >
                Check All
              </button>
              <button
                type="button"
                onClick={() => markAllGroup(tpl.postItems, setPostChecks, false)}
                className="rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-xs font-bold text-slate-600"
              >
                Clear
              </button>
            </div>
          </div>
          <div className="grid gap-2 md:grid-cols-2">
            {tpl.postItems.map((item) => {
              const checked = Boolean(postChecks[item.id]);
              return (
                <label
                  key={item.id}
                  className={`flex cursor-pointer items-start gap-3 rounded-xl border p-3 text-sm transition ${
                    checked
                      ? "border-emerald-300 bg-emerald-50/70 text-slate-900"
                      : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={(e) => setPostChecks((p) => ({ ...p, [item.id]: e.target.checked }))}
                    className="mt-1 h-4 w-4 accent-emerald-600"
                  />
                  <div>
                    <span className="mr-2 rounded bg-indigo-50 px-1.5 py-0.5 text-[11px] font-extrabold text-indigo-800">
                      {item.phase}
                    </span>
                    <span>{item.text}</span>
                  </div>
                </label>
              );
            })}
          </div>
        </div>

        {/* Section 18: Quality Self-Check */}
        <div className="space-y-3 rounded-2xl border border-indigo-200 bg-indigo-50/40 p-4 sm:p-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <ClipboardCheck className="h-5 w-5 text-indigo-700" />
              <h4 className="text-base font-extrabold text-slate-900">
                Section 18 · Quality Self-Check (Class Observation Form)
              </h4>
            </div>
            <span className="rounded-full bg-indigo-600 px-3.5 py-1 text-sm font-extrabold text-white">
              Total: {obsTotal} / 20
            </span>
          </div>

          <div className="space-y-2">
            {tpl.observationCriteria.map((crit, idx) => {
              const val = typeof observationScores[crit.id] === "number" ? observationScores[crit.id] : 0;
              return (
                <div
                  key={crit.id}
                  className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm"
                >
                  <span className="font-medium text-slate-800">
                    {idx + 1}. {crit.label}
                  </span>
                  <div className="flex items-center gap-1.5">
                    {[0, 1, 2].map((score) => (
                      <button
                        key={score}
                        type="button"
                        onClick={() => setObservationScores((p) => ({ ...p, [crit.id]: score }))}
                        className={`h-8 w-10 rounded-lg border text-xs font-extrabold transition ${
                          val === score
                            ? score === 2
                              ? "border-emerald-600 bg-emerald-600 text-white"
                              : score === 1
                                ? "border-amber-500 bg-amber-500 text-white"
                                : "border-rose-600 bg-rose-600 text-white"
                            : "border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100"
                        }`}
                      >
                        {score}
                      </button>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Faculty Remark & Actions */}
        <label className="block space-y-1 text-xs font-bold text-slate-700">
          <span>Section 3 / 19 · Faculty End-of-Session Remark (Printed on Official SOP PDF)</span>
          <input
            type="text"
            value={facultyRemark}
            onChange={(e) => setFacultyRemark(e.target.value)}
            placeholder="Overall class response, highlights, or remarks for HOD review..."
            className="w-full rounded-xl border border-slate-300 px-4 py-2.5 text-sm font-normal text-slate-900 outline-none focus:border-indigo-500"
          />
        </label>

        {bannerMsg && (
          <div className="rounded-xl border border-emerald-300 bg-emerald-50 px-4 py-3 text-sm font-bold text-emerald-900">
            {bannerMsg}
          </div>
        )}

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-4">
          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              disabled={saving}
              onClick={() => void handleSave(false)}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-2.5 text-sm font-bold text-slate-800 hover:bg-slate-50 disabled:opacity-60"
            >
              {saving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
              Save Draft
            </button>
            <button
              type="button"
              disabled={saving}
              onClick={() => void handleSave(true)}
              className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-2.5 text-sm font-bold text-white shadow-sm hover:bg-emerald-700 disabled:opacity-60"
            >
              <Sparkles className="h-4 w-4" /> Save & Sign Off Daily SOP
            </button>
          </div>

          <a
            href={`/api/faculty/sop-pdf?sessionId=${activeSession.id}&v=${encodeURIComponent(saved?.updatedAt ?? "latest")}`}
            className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-bold text-white shadow-sm hover:bg-indigo-700"
          >
            <Download className="h-4 w-4" /> Download Official {tpl.sopCode} PDF
          </a>
        </div>
      </div>
    </div>
  );
}
