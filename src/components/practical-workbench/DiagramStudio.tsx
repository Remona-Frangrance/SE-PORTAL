"use client";

import { useState, useRef } from "react";
import { Plus, Trash2, Link2, Download, Calculator } from "lucide-react";
import type { DiagramNode, DiagramEdge } from "./types";

interface CpmRow {
  act: string;
  pred: string;
  dur: number;
  o?: number;
  m?: number;
  p?: number;
}

export interface DiagramWorkspaceState {
  nodes: DiagramNode[];
  edges: DiagramEdge[];
  cpmRows?: CpmRow[];
  pertDeadline?: number;
  notes?: string;
}

function defaultDiagramFor(pNum: number, toolType: string): DiagramWorkspaceState {
  // Give 1/4 starter scaffold (first 2 nodes + 1 edge); student builds the remaining 3/4 diagram
  if (pNum === 1) {
    return {
      nodes: [
        { id: "n1", x: 300, y: 120, label: "Software (Starter Center)", kind: "box", color: "#4f46e5" },
        { id: "n2", x: 100, y: 270, label: "System Software (Example)", kind: "box", details: "Windows, Linux — Add Apps & Dev Tools!", color: "#059669" },
      ],
      edges: [
        { id: "e1", from: "n1", to: "n2", label: "is classified into" },
      ],
    };
  }
  if (pNum === 5) {
    return {
      nodes: [
        { id: "p1", x: 60, y: 90, label: "1. Planning (Starter)", kind: "box", color: "#2563eb" },
        { id: "p2", x: 260, y: 90, label: "2. Requirements (Starter)", kind: "box", color: "#4f46e5" },
      ],
      edges: [{ id: "pe0", from: "p1", to: "p2", label: "next" }],
    };
  }
  if (pNum === 30 || toolType === "ER") {
    return {
      nodes: [
        { id: "e1", x: 70, y: 90, label: "Student (Starter)", kind: "entity", details: "*student_id, name", color: "#0284c7" },
        { id: "e2", x: 330, y: 90, label: "Enrolled In (Sample)", kind: "diamond", color: "#059669" },
      ],
      edges: [
        { id: "er1", from: "e1", to: "e2", label: "N" },
      ],
    };
  }
  if (toolType === "CLASS") {
    return {
      nodes: [
        { id: "c1", x: 270, y: 50, label: "<<abstract>> Person (Starter)", kind: "class", details: "-id: int\n-name: String", color: "#4f46e5" },
        { id: "c2", x: 90, y: 220, label: "Student (Add Faculty & Course)", kind: "class", details: "-rollNo: String", color: "#0284c7" },
      ],
      edges: [
        { id: "ce1", from: "c2", to: "c1", label: "extends" },
      ],
    };
  }
  if (toolType === "UML") {
    return {
      nodes: [
        { id: "a1", x: 50, y: 120, label: "Student (Starter Actor)", kind: "actor", color: "#d97706" },
        { id: "u1", x: 290, y: 120, label: "UC-01 Login (Add remaining UCs)", kind: "oval", color: "#2563eb" },
      ],
      edges: [
        { id: "ue1", from: "a1", to: "u1", label: "uses" },
      ],
    };
  }
  if (toolType === "CPM") {
    return {
      nodes: [
        { id: "A", x: 60, y: 140, label: "A (3d) Starter", kind: "oval", color: "#4f46e5" },
        { id: "B", x: 240, y: 70, label: "B (5d) Starter", kind: "oval", color: "#dc2626" },
      ],
      edges: [
        { id: "ab", from: "A", to: "B", label: "depends" },
      ],
      cpmRows: [
        { act: "A", pred: "-", dur: 3, o: 2, m: 4, p: 8 },
        { act: "B", pred: "A", dur: 5, o: 2, m: 3, p: 4 },
        { act: "C", pred: "A", dur: 0 },
        { act: "D", pred: "B", dur: 0 },
        { act: "E", pred: "C", dur: 0 },
        { act: "F", pred: "D, E", dur: 0 },
      ],
      pertDeadline: 18,
    };
  }
  if (toolType === "WBS") {
    return {
      nodes: [
        { id: "w1", x: 270, y: 40, label: "1. Student Mgmt System (Root)", kind: "box", color: "#4f46e5" },
        { id: "w2", x: 90, y: 170, label: "1.1 Requirements (Add 1.2 & 1.3)", kind: "box", color: "#059669" },
      ],
      edges: [
        { id: "we1", from: "w1", to: "w2", label: "" },
      ],
    };
  }
  return {
    nodes: [
      { id: "n1", x: 100, y: 110, label: "Start / Input (Starter)", kind: "oval", color: "#059669" },
      { id: "n2", x: 310, y: 110, label: "Step 1 (Add remaining flow)", kind: "box", color: "#4f46e5" },
    ],
    edges: [
      { id: "e1", from: "n1", to: "n2", label: "next" },
    ],
  };
}

function solveCpm(rows: CpmRow[]) {
  const map = new Map(rows.map((r) => [r.act.trim(), r]));
  const est: Record<string, number> = {};
  const eft: Record<string, number> = {};
  const lst: Record<string, number> = {};
  const lft: Record<string, number> = {};
  const preds = (r: CpmRow) => r.pred.split(",").map((x) => x.trim()).filter((x) => x && x !== "-" && map.has(x));

  for (let pass = 0; pass < rows.length; pass++) {
    for (const r of rows) {
      const p = preds(r);
      est[r.act] = p.length ? Math.max(...p.map((pid) => eft[pid] ?? 0)) : 0;
      eft[r.act] = est[r.act] + Number(r.dur || 0);
    }
  }
  const maxDur = Math.max(0, ...Object.values(eft));
  for (const r of rows) {
    lft[r.act] = maxDur;
    lst[r.act] = maxDur - Number(r.dur || 0);
  }
  for (let pass = 0; pass < rows.length; pass++) {
    for (let i = rows.length - 1; i >= 0; i--) {
      const r = rows[i];
      const succs = rows.filter((x) => preds(x).includes(r.act));
      lft[r.act] = succs.length ? Math.min(...succs.map((s) => lst[s.act] ?? maxDur)) : maxDur;
      lst[r.act] = lft[r.act] - Number(r.dur || 0);
    }
  }
  return {
    maxDur,
    computed: rows.map((r) => {
      const float = (lst[r.act] ?? 0) - (est[r.act] ?? 0);
      return { ...r, est: est[r.act] ?? 0, eft: eft[r.act] ?? 0, lst: lst[r.act] ?? 0, lft: lft[r.act] ?? 0, float, critical: float === 0 };
    }),
  };
}

export function DiagramStudio({
  pNum,
  toolType,
  value,
  onChange,
}: {
  pNum: number;
  toolType: string;
  value?: DiagramWorkspaceState;
  onChange: (v: DiagramWorkspaceState) => void;
}) {
  const state = value && Array.isArray(value.nodes) ? value : defaultDiagramFor(pNum, toolType);
  const [selectedId, setSelectedId] = useState<string | null>(state.nodes[0]?.id ?? null);
  const [connectFrom, setConnectFrom] = useState<string | null>(null);
  const [dragId, setDragId] = useState<string | null>(null);
  const svgRef = useRef<SVGSVGElement>(null);

  const selected = state.nodes.find((n) => n.id === selectedId) ?? null;

  function update(patch: Partial<DiagramWorkspaceState>) {
    onChange({ ...state, ...patch });
  }

  function addNode(kind: DiagramNode["kind"]) {
    const id = `n${Date.now().toString(36)}`;
    const node: DiagramNode = {
      id,
      x: 120 + (state.nodes.length % 4) * 140,
      y: 80 + Math.floor(state.nodes.length / 4) * 110,
      label: kind === "actor" ? "User Actor" : kind === "diamond" ? "Condition?" : `Node ${state.nodes.length + 1}`,
      kind,
      color: "#4f46e5",
    };
    update({ nodes: [...state.nodes, node] });
    setSelectedId(id);
  }

  function exportSvg() {
    if (!svgRef.current) return;
    const blob = new Blob([svgRef.current.outerHTML], { type: "image/svg+xml" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `practical-${pNum}-diagram.svg`;
    a.click();
    URL.revokeObjectURL(url);
  }

  function onSvgMove(e: React.MouseEvent<SVGSVGElement>) {
    if (!dragId || !svgRef.current) return;
    const rect = svgRef.current.getBoundingClientRect();
    const x = Math.max(10, Math.min(620, Math.round(e.clientX - rect.left - 65)));
    const y = Math.max(10, Math.min(410, Math.round(e.clientY - rect.top - 24)));
    update({
      nodes: state.nodes.map((n) => (n.id === dragId ? { ...n, x, y } : n)),
    });
  }

  const cpmSolved = toolType === "CPM" && state.cpmRows ? solveCpm(state.cpmRows) : null;

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-line bg-bg p-3">
        <div className="flex flex-wrap gap-1.5">
          {(["box", "oval", "diamond", "actor", "class", "entity", "note"] as const).map((k) => (
            <button key={k} type="button" onClick={() => addNode(k)} className="btn-ghost !px-2.5 !py-1 text-xs capitalize">
              <Plus className="mr-1 inline h-3 w-3" /> {k}
            </button>
          ))}
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => setConnectFrom(connectFrom ? null : selectedId)}
            disabled={!selectedId && !connectFrom}
            className={`btn-ghost !px-2.5 !py-1 text-xs ${connectFrom ? "!border-brand !text-brand" : ""}`}
          >
            <Link2 className="mr-1 inline h-3.5 w-3.5" />
            {connectFrom ? "Click target node..." : "Connect from selected"}
          </button>
          <button type="button" onClick={exportSvg} className="btn-ghost !px-2.5 !py-1 text-xs">
            <Download className="mr-1 inline h-3.5 w-3.5" /> Export SVG
          </button>
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-[1fr_280px]">
        <div className="overflow-x-auto rounded-lg border border-line bg-white dark:bg-slate-950">
          <svg
            ref={svgRef}
            width="760"
            height="470"
            viewBox="0 0 760 470"
            className="cursor-crosshair select-none"
            onMouseMove={onSvgMove}
            onMouseUp={() => setDragId(null)}
            onMouseLeave={() => setDragId(null)}
          >
            <defs>
              <marker id="arrow" markerWidth="10" markerHeight="10" refX="8" refY="3" orient="auto">
                <path d="M0,0 L0,6 L9,3 z" fill="#475569" />
              </marker>
            </defs>
            <pattern id="grid" width="24" height="24" patternUnits="userSpaceOnUse">
              <path d="M 24 0 L 0 0 0 24" fill="none" stroke="rgba(148,163,184,0.16)" strokeWidth="1" />
            </pattern>
            <rect width="760" height="470" fill="url(#grid)" />

            {state.edges.map((ed) => {
              const a = state.nodes.find((n) => n.id === ed.from);
              const b = state.nodes.find((n) => n.id === ed.to);
              if (!a || !b) return null;
              const x1 = a.x + 65;
              const y1 = a.y + 26;
              const x2 = b.x + 65;
              const y2 = b.y + 26;
              const mx = (x1 + x2) / 2;
              const my = (y1 + y2) / 2 - 6;
              return (
                <g key={ed.id}>
                  <line
                    x1={x1}
                    y1={y1}
                    x2={x2}
                    y2={y2}
                    stroke="#64748b"
                    strokeWidth="1.8"
                    strokeDasharray={ed.style === "dashed" ? "5,4" : undefined}
                    markerEnd="url(#arrow)"
                  />
                  {ed.label && (
                    <text x={mx} y={my} textAnchor="middle" className="fill-slate-600 text-[11px] font-medium">
                      {ed.label}
                    </text>
                  )}
                </g>
              );
            })}

            {state.nodes.map((n) => {
              const isSel = n.id === selectedId;
              const c = n.color || "#4f46e5";
              const w = 136;
              const h = n.details ? 66 : 50;
              return (
                <g
                  key={n.id}
                  transform={`translate(${n.x}, ${n.y})`}
                  className="cursor-move"
                  onMouseDown={(e) => {
                    e.stopPropagation();
                    if (connectFrom && connectFrom !== n.id) {
                      const label = window.prompt("Edge label (optional):", "") ?? "";
                      update({
                        edges: [...state.edges, { id: `e${Date.now().toString(36)}`, from: connectFrom, to: n.id, label }],
                      });
                      setConnectFrom(null);
                      return;
                    }
                    setSelectedId(n.id);
                    setDragId(n.id);
                  }}
                >
                  {n.kind === "oval" ? (
                    <ellipse cx={w / 2} cy={h / 2} rx={w / 2} ry={h / 2} fill="#f8fafc" stroke={c} strokeWidth={isSel ? 3 : 1.8} />
                  ) : n.kind === "diamond" ? (
                    <polygon points={`${w / 2},0 ${w},${h / 2} ${w / 2},${h} 0,${h / 2}`} fill="#fffbeb" stroke={c} strokeWidth={isSel ? 3 : 1.8} />
                  ) : (
                    <rect width={w} height={h} rx={n.kind === "note" ? 2 : 8} fill="#ffffff" stroke={c} strokeWidth={isSel ? 3 : 1.8} />
                  )}
                  <text x={w / 2} y={n.details ? 20 : h / 2 + 4} textAnchor="middle" className="fill-slate-900 text-xs font-semibold">
                    {n.label.slice(0, 22)}
                  </text>
                  {n.details && (
                    <text x={w / 2} y={38} textAnchor="middle" className="fill-slate-500 text-[10px]">
                      {n.details.split("\n")[0].slice(0, 24)}
                    </text>
                  )}
                </g>
              );
            })}
          </svg>
        </div>

        <div className="space-y-3 rounded-lg border border-line bg-bg p-4 text-sm">
          <h4 className="font-semibold">Inspector</h4>
          {selected ? (
            <div className="space-y-2.5">
              <label className="block text-xs text-muted">
                Label
                <input
                  value={selected.label}
                  onChange={(e) => update({ nodes: state.nodes.map((n) => (n.id === selected.id ? { ...n, label: e.target.value } : n)) })}
                  className="input mt-1 text-xs"
                />
              </label>
              <label className="block text-xs text-muted">
                Attributes / Methods / Notes
                <textarea
                  rows={3}
                  value={selected.details ?? ""}
                  onChange={(e) => update({ nodes: state.nodes.map((n) => (n.id === selected.id ? { ...n, details: e.target.value } : n)) })}
                  className="input mt-1 text-xs"
                />
              </label>
              <label className="block text-xs text-muted">
                Accent Color
                <input
                  type="color"
                  value={selected.color ?? "#4f46e5"}
                  onChange={(e) => update({ nodes: state.nodes.map((n) => (n.id === selected.id ? { ...n, color: e.target.value } : n)) })}
                  className="mt-1 h-8 w-full cursor-pointer rounded border border-line"
                />
              </label>
              <button
                type="button"
                onClick={() => {
                  update({
                    nodes: state.nodes.filter((n) => n.id !== selected.id),
                    edges: state.edges.filter((ed) => ed.from !== selected.id && ed.to !== selected.id),
                  });
                  setSelectedId(null);
                }}
                className="btn-ghost w-full text-xs text-danger"
              >
                <Trash2 className="mr-1 inline h-3.5 w-3.5" /> Remove Node
              </button>
            </div>
          ) : (
            <p className="text-xs text-muted">Click any node on the canvas to drag, edit, or connect.</p>
          )}
          <div className="border-t border-line pt-3">
            <p className="mb-1 text-xs font-medium text-muted">Connections ({state.edges.length})</p>
            <div className="max-h-36 space-y-1 overflow-y-auto text-xs">
              {state.edges.map((ed) => (
                <div key={ed.id} className="flex items-center justify-between gap-1 rounded bg-surface px-2 py-1">
                  <span className="truncate">
                    {ed.from} → {ed.to} {ed.label ? `(${ed.label})` : ""}
                  </span>
                  <button
                    type="button"
                    onClick={() => update({ edges: state.edges.filter((x) => x.id !== ed.id) })}
                    className="text-danger hover:underline"
                  >
                    ×
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {cpmSolved && state.cpmRows && (
        <div className="rounded-lg border border-line bg-bg p-4">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <h4 className="flex items-center gap-2 font-semibold">
              <Calculator className="h-4 w-4 text-brand" /> Interactive CPM & PERT Solver
            </h4>
            <div className="text-xs font-medium">
              Critical Path:{" "}
              <span className="rounded bg-brand/10 px-2 py-0.5 text-brand">
                {cpmSolved.computed.filter((x) => x.critical).map((x) => x.act).join(" → ")} ({cpmSolved.maxDur} days)
              </span>
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-xs">
              <thead className="border-b border-line text-left text-muted">
                <tr>
                  <th className="p-2">Activity</th>
                  <th className="p-2">Predecessors</th>
                  <th className="p-2">Duration</th>
                  <th className="p-2">EST</th>
                  <th className="p-2">EFT</th>
                  <th className="p-2">LST</th>
                  <th className="p-2">LFT</th>
                  <th className="p-2">Float</th>
                  <th className="p-2">Critical?</th>
                </tr>
              </thead>
              <tbody>
                {cpmSolved.computed.map((row, idx) => (
                  <tr key={row.act + idx} className="border-b border-line last:border-0">
                    <td className="p-1.5">
                      <input
                        value={row.act}
                        onChange={(e) => {
                          const next = [...state.cpmRows!];
                          next[idx] = { ...next[idx], act: e.target.value };
                          update({ cpmRows: next });
                        }}
                        className="input !py-1 w-14 text-xs"
                      />
                    </td>
                    <td className="p-1.5">
                      <input
                        value={row.pred}
                        onChange={(e) => {
                          const next = [...state.cpmRows!];
                          next[idx] = { ...next[idx], pred: e.target.value };
                          update({ cpmRows: next });
                        }}
                        className="input !py-1 w-24 text-xs"
                      />
                    </td>
                    <td className="p-1.5">
                      <input
                        type="number"
                        min={1}
                        value={row.dur}
                        onChange={(e) => {
                          const next = [...state.cpmRows!];
                          next[idx] = { ...next[idx], dur: Number(e.target.value) || 1 };
                          update({ cpmRows: next });
                        }}
                        className="input !py-1 w-16 text-xs"
                      />
                    </td>
                    <td className="p-2">{row.est}</td>
                    <td className="p-2">{row.eft}</td>
                    <td className="p-2">{row.lst}</td>
                    <td className="p-2">{row.lft}</td>
                    <td className="p-2 font-medium">{row.float}</td>
                    <td className="p-2">
                      <span className={`rounded px-1.5 py-0.5 font-medium ${row.critical ? "bg-rose-100 text-rose-700 dark:bg-rose-950 dark:text-rose-300" : "bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300"}`}>
                        {row.critical ? "YES" : "No"}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <button
            type="button"
            onClick={() => update({ cpmRows: [...state.cpmRows!, { act: `T${state.cpmRows!.length + 1}`, pred: state.cpmRows!.at(-1)?.act ?? "-", dur: 3 }] })}
            className="btn-ghost mt-2 !py-1 text-xs"
          >
            + Add Activity
          </button>
        </div>
      )}
    </div>
  );
}
