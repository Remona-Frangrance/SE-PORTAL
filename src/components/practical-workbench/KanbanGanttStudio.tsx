"use client";

import { Plus, Trash2, ArrowRight, ArrowLeft } from "lucide-react";

interface KanbanCard {
  id: string;
  code: string;
  story: string;
  owner: string;
  points: number;
  column: "TODO" | "DOING" | "DONE";
}

interface BurndownDay {
  day: number;
  ideal: number;
  actual: number;
  remark: string;
}

export interface KanbanWorkspaceState {
  cards: KanbanCard[];
  burndown: BurndownDay[];
}

export interface GanttTask {
  id: string;
  name: string;
  owner: string;
  pred: string;
  start: number;
  duration: number;
  plannedPct: number;
  actualPct: number;
}

export interface GanttWorkspaceState {
  unitLabel: "Days" | "Weeks";
  tasks: GanttTask[];
}

function defaultKanban(): KanbanWorkspaceState {
  // 1/4 Starter Scaffold: 2 worked sample cards + 6 student stories; days 0-2 charted
  return {
    cards: [
      { id: "c1", code: "US-1", story: "Sample: As a member I can register & log in", owner: "Starter", points: 5, column: "DONE" },
      { id: "c2", code: "US-2", story: "Sample: As a member I can search books", owner: "Starter", points: 8, column: "DOING" },
      { id: "c3", code: "US-3", story: "Write & assign Story US-3...", owner: "", points: 5, column: "TODO" },
      { id: "c4", code: "US-4", story: "Write & assign Story US-4...", owner: "", points: 5, column: "TODO" },
    ],
    burndown: [
      { day: 0, ideal: 50, actual: 50, remark: "Sprint start (sample)" },
      { day: 1, ideal: 45, actual: 50, remark: "Sample day 1" },
      { day: 2, ideal: 40, actual: 45, remark: "Track day 2..10 yourself" },
      { day: 3, ideal: 35, actual: 0, remark: "" },
      { day: 4, ideal: 30, actual: 0, remark: "" },
      { day: 5, ideal: 25, actual: 0, remark: "" },
      { day: 6, ideal: 20, actual: 0, remark: "" },
      { day: 7, ideal: 15, actual: 0, remark: "" },
      { day: 8, ideal: 10, actual: 0, remark: "" },
      { day: 9, ideal: 5, actual: 0, remark: "" },
      { day: 10, ideal: 0, actual: 0, remark: "" },
    ],
  };
}

export function KanbanStudio({
  pNum,
  value,
  onChange,
}: {
  pNum: number;
  value?: KanbanWorkspaceState;
  onChange: (v: KanbanWorkspaceState) => void;
}) {
  const state = value && Array.isArray(value.cards) ? value : defaultKanban();
  const cols: { key: KanbanCard["column"]; title: string; badge: string }[] = [
    { key: "TODO", title: "To Do", badge: "bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300" },
    { key: "DOING", title: "In Progress (Doing)", badge: "bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300" },
    { key: "DONE", title: "Done", badge: "bg-emerald-100 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300" },
  ];

  const move = (id: string, dir: -1 | 1) => {
    const order: KanbanCard["column"][] = ["TODO", "DOING", "DONE"];
    onChange({
      ...state,
      cards: state.cards.map((c) => {
        if (c.id !== id) return c;
        const idx = Math.max(0, Math.min(2, order.indexOf(c.column) + dir));
        return { ...c, column: order[idx] };
      }),
    });
  };

  const totalPts = state.cards.reduce((a, b) => a + (Number(b.points) || 0), 0);
  const donePts = state.cards.filter((c) => c.column === "DONE").reduce((a, b) => a + (Number(b.points) || 0), 0);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-line bg-bg p-3 text-xs">
        <div>
          Total Backlog: <strong>{totalPts} pts</strong> · Completed Velocity: <strong className="text-accent">{donePts} pts</strong> · Remaining: <strong>{totalPts - donePts} pts</strong>
        </div>
        <button
          type="button"
          onClick={() =>
            onChange({
              ...state,
              cards: [
                ...state.cards,
                { id: `c${Date.now()}`, code: `US-${state.cards.length + 1}`, story: "New user story", owner: "Student", points: 5, column: "TODO" },
              ],
            })
          }
          className="btn-ghost !py-1 text-xs"
        >
          <Plus className="mr-1 inline h-3.5 w-3.5" /> Add User Story
        </button>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {cols.map((col) => {
          const list = state.cards.filter((c) => c.column === col.key);
          return (
            <div key={col.key} className="rounded-lg border border-line bg-bg p-3 space-y-2.5">
              <div className="flex items-center justify-between">
                <h4 className="text-sm font-semibold">{col.title}</h4>
                <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${col.badge}`}>
                  {list.length} ({list.reduce((a, b) => a + b.points, 0)} pts)
                </span>
              </div>
              {list.map((card) => (
                <div key={card.id} className="rounded-md border border-line bg-surface p-3 text-xs space-y-2 shadow-sm">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-bold text-brand">{card.code}</span>
                    <button
                      type="button"
                      onClick={() => onChange({ ...state, cards: state.cards.filter((x) => x.id !== card.id) })}
                      className="text-muted hover:text-danger"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                  <input
                    value={card.story}
                    onChange={(e) =>
                      onChange({ ...state, cards: state.cards.map((x) => (x.id === card.id ? { ...x, story: e.target.value } : x)) })
                    }
                    className="input !py-1 text-xs"
                  />
                  <div className="flex items-center justify-between gap-2">
                    <input
                      value={card.owner}
                      onChange={(e) =>
                        onChange({ ...state, cards: state.cards.map((x) => (x.id === card.id ? { ...x, owner: e.target.value } : x)) })
                      }
                      className="input !py-0.5 w-24 text-xs"
                      aria-label="Owner"
                    />
                    <input
                      type="number"
                      min={1}
                      value={card.points}
                      onChange={(e) =>
                        onChange({ ...state, cards: state.cards.map((x) => (x.id === card.id ? { ...x, points: Number(e.target.value) || 1 } : x)) })
                      }
                      className="input !py-0.5 w-14 text-xs"
                      aria-label="Points"
                    />
                  </div>
                  <div className="flex justify-between pt-1">
                    <button type="button" disabled={col.key === "TODO"} onClick={() => move(card.id, -1)} className="text-muted hover:text-ink disabled:opacity-30">
                      <ArrowLeft className="inline h-3.5 w-3.5" /> Prev
                    </button>
                    <button type="button" disabled={col.key === "DONE"} onClick={() => move(card.id, 1)} className="text-brand hover:underline disabled:opacity-30">
                      Next <ArrowRight className="inline h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          );
        })}
      </div>

      {/* Live Burndown Chart (essential for P9, helpful on P8 too) */}
      <div className="rounded-lg border border-line bg-bg p-4 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h4 className="font-semibold text-sm">
            {pNum === 9 ? "Interactive Sprint Burndown Chart (Practical 9)" : "Sprint Burndown Tracker"}
          </h4>
          <span className="text-xs text-muted">Blue dashed = Ideal · Emerald solid = Actual remaining</span>
        </div>
        <div className="grid gap-4 lg:grid-cols-[1.2fr_1fr]">
          <svg viewBox="0 0 460 220" className="w-full rounded border border-line bg-white dark:bg-slate-950 p-2">
            {[0, 10, 20, 30, 40, 50].map((v) => {
              const y = 190 - (v / 55) * 160;
              return (
                <g key={v}>
                  <line x1="35" y1={y} x2="440" y2={y} stroke="rgba(148,163,184,0.2)" />
                  <text x="8" y={y + 4} className="fill-slate-400 text-[10px]">{v}</text>
                </g>
              );
            })}
            <polyline
              fill="none"
              stroke="#3b82f6"
              strokeWidth="2"
              strokeDasharray="5,4"
              points={state.burndown.map((d) => `${40 + d.day * 38},${190 - (d.ideal / 55) * 160}`).join(" ")}
            />
            <polyline
              fill="none"
              stroke="#10b981"
              strokeWidth="2.5"
              points={state.burndown.map((d) => `${40 + d.day * 38},${190 - (d.actual / 55) * 160}`).join(" ")}
            />
            {state.burndown.map((d) => (
              <g key={d.day}>
                <circle cx={40 + d.day * 38} cy={190 - (d.actual / 55) * 160} r="3.5" fill="#10b981" />
                <text x={40 + d.day * 38} y="208" textAnchor="middle" className="fill-slate-400 text-[10px]">D{d.day}</text>
              </g>
            ))}
          </svg>
          <div className="max-h-56 overflow-y-auto rounded border border-line bg-surface">
            <table className="w-full text-xs">
              <thead className="border-b border-line bg-bg text-muted">
                <tr>
                  <th className="p-2 text-left">Day</th>
                  <th className="p-2 text-left">Ideal</th>
                  <th className="p-2 text-left">Actual</th>
                  <th className="p-2 text-left">Remark</th>
                </tr>
              </thead>
              <tbody>
                {state.burndown.map((d, i) => (
                  <tr key={d.day} className="border-b border-line last:border-0">
                    <td className="p-1.5 font-medium">D{d.day}</td>
                    <td className="p-1.5">{d.ideal}</td>
                    <td className="p-1.5">
                      <input
                        type="number"
                        min={0}
                        max={100}
                        value={d.actual}
                        onChange={(e) => {
                          const next = [...state.burndown];
                          next[i] = { ...next[i], actual: Number(e.target.value) || 0 };
                          onChange({ ...state, burndown: next });
                        }}
                        className="input !py-0.5 w-14 text-xs"
                      />
                    </td>
                    <td className="p-1.5">
                      <input
                        value={d.remark}
                        onChange={(e) => {
                          const next = [...state.burndown];
                          next[i] = { ...next[i], remark: e.target.value };
                          onChange({ ...state, burndown: next });
                        }}
                        className="input !py-0.5 text-xs"
                      />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}

function defaultGantt(pNum: number): GanttWorkspaceState {
  // 1/4 Starter Scaffold: 2 sample starter rows; student adds remaining schedule tasks
  return {
    unitLabel: pNum === 60 ? "Weeks" : "Days",
    tasks: [
      { id: "g1", name: "Requirement Gathering (Sample)", owner: "Analyst", pred: "-", start: 1, duration: 2, plannedPct: 100, actualPct: 100 },
      { id: "g2", name: "SRS & Design (Sample)", owner: "Architect", pred: "1", start: 3, duration: 2, plannedPct: 50, actualPct: 50 },
      { id: "g3", name: "Add Task 3...", owner: "", pred: "2", start: 5, duration: 3, plannedPct: 0, actualPct: 0 },
      { id: "g4", name: "Add Task 4...", owner: "", pred: "3", start: 8, duration: 2, plannedPct: 0, actualPct: 0 },
    ],
  };
}

export function GanttStudio({
  pNum,
  value,
  onChange,
}: {
  pNum: number;
  value?: GanttWorkspaceState;
  onChange: (v: GanttWorkspaceState) => void;
}) {
  const state = value && Array.isArray(value.tasks) ? value : defaultGantt(pNum);
  const maxEnd = Math.max(10, ...state.tasks.map((t) => (Number(t.start) || 1) + (Number(t.duration) || 1) - 1));
  const pv = state.tasks.reduce((a, t) => a + (t.duration * (t.plannedPct || 0)) / 100, 0);
  const ev = state.tasks.reduce((a, t) => a + (t.duration * (t.actualPct || 0)) / 100, 0);
  const spi = pv > 0 ? ev / pv : 1;

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-line bg-bg p-3 text-xs">
        <div className="flex flex-wrap gap-4">
          <span>Total Duration: <strong>{maxEnd} {state.unitLabel}</strong></span>
          <span>Planned Value (PV): <strong>{pv.toFixed(1)}</strong></span>
          <span>Earned Value (EV): <strong>{ev.toFixed(1)}</strong></span>
          <span>SPI (EV/PV): <strong className={spi < 0.99 ? "text-danger" : "text-accent"}>{spi.toFixed(2)}</strong></span>
        </div>
        <button
          type="button"
          onClick={() =>
            onChange({
              ...state,
              tasks: [...state.tasks, { id: `g${Date.now()}`, name: "New Task", owner: "Member", pred: "-", start: maxEnd + 1, duration: 3, plannedPct: 0, actualPct: 0 }],
            })
          }
          className="btn-ghost !py-1 text-xs"
        >
          <Plus className="mr-1 inline h-3.5 w-3.5" /> Add Task
        </button>
      </div>

      {/* Visual Gantt Chart */}
      <div className="overflow-x-auto rounded-lg border border-line bg-white dark:bg-slate-950 p-4 space-y-2">
        {state.tasks.map((t) => {
          const leftPct = ((t.start - 1) / maxEnd) * 100;
          const widthPct = (t.duration / maxEnd) * 100;
          const behind = t.actualPct < t.plannedPct;
          return (
            <div key={t.id} className="grid grid-cols-[180px_1fr] items-center gap-3 text-xs">
              <div className="truncate font-medium" title={t.name}>{t.name}</div>
              <div className="relative h-7 rounded bg-slate-100 dark:bg-slate-900">
                <div
                  style={{ left: `${leftPct}%`, width: `${widthPct}%` }}
                  className={`absolute top-1 h-5 rounded px-1.5 flex items-center justify-between text-[10px] font-semibold text-white ${behind ? "bg-amber-500" : "bg-brand"}`}
                >
                  <span>{t.start}–{t.start + t.duration - 1}</span>
                  <span>{t.actualPct}%</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Editable Schedule Table */}
      <div className="overflow-x-auto rounded-lg border border-line">
        <table className="w-full text-xs">
          <thead className="border-b border-line bg-bg text-left text-muted">
            <tr>
              <th className="p-2">Task</th>
              <th className="p-2">Owner</th>
              <th className="p-2">Pred</th>
              <th className="p-2">Start</th>
              <th className="p-2">Dur</th>
              <th className="p-2">Planned %</th>
              <th className="p-2">Actual %</th>
              <th className="w-8 p-2" />
            </tr>
          </thead>
          <tbody>
            {state.tasks.map((t, i) => (
              <tr key={t.id} className="border-b border-line last:border-0">
                <td className="p-1.5">
                  <input value={t.name} onChange={(e) => { const next = [...state.tasks]; next[i] = { ...t, name: e.target.value }; onChange({ ...state, tasks: next }); }} className="input !py-1 text-xs" />
                </td>
                <td className="p-1.5">
                  <input value={t.owner} onChange={(e) => { const next = [...state.tasks]; next[i] = { ...t, owner: e.target.value }; onChange({ ...state, tasks: next }); }} className="input !py-1 w-24 text-xs" />
                </td>
                <td className="p-1.5">
                  <input value={t.pred} onChange={(e) => { const next = [...state.tasks]; next[i] = { ...t, pred: e.target.value }; onChange({ ...state, tasks: next }); }} className="input !py-1 w-16 text-xs" />
                </td>
                <td className="p-1.5">
                  <input type="number" min={1} value={t.start} onChange={(e) => { const next = [...state.tasks]; next[i] = { ...t, start: Number(e.target.value) || 1 }; onChange({ ...state, tasks: next }); }} className="input !py-1 w-16 text-xs" />
                </td>
                <td className="p-1.5">
                  <input type="number" min={1} value={t.duration} onChange={(e) => { const next = [...state.tasks]; next[i] = { ...t, duration: Number(e.target.value) || 1 }; onChange({ ...state, tasks: next }); }} className="input !py-1 w-16 text-xs" />
                </td>
                <td className="p-1.5">
                  <input type="number" min={0} max={100} value={t.plannedPct} onChange={(e) => { const next = [...state.tasks]; next[i] = { ...t, plannedPct: Number(e.target.value) || 0 }; onChange({ ...state, tasks: next }); }} className="input !py-1 w-16 text-xs" />
                </td>
                <td className="p-1.5">
                  <input type="number" min={0} max={100} value={t.actualPct} onChange={(e) => { const next = [...state.tasks]; next[i] = { ...t, actualPct: Number(e.target.value) || 0 }; onChange({ ...state, tasks: next }); }} className="input !py-1 w-16 text-xs" />
                </td>
                <td className="p-1.5 text-center">
                  <button type="button" onClick={() => onChange({ ...state, tasks: state.tasks.filter((x) => x.id !== t.id) })} className="text-muted hover:text-danger">
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
