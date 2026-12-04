"use client";

import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid, Legend } from "recharts";

export function ModuleProgressChart({
  data,
}: {
  data: { name: string; primary: number; secondary?: number; primaryLabel?: string; secondaryLabel?: string }[];
}) {
  const pLabel = data[0]?.primaryLabel || "Completed";
  const sLabel = data[0]?.secondaryLabel || "Total";
  return (
    <div className="h-64 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ top: 8, right: 12, left: -12, bottom: 4 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.2)" />
          <XAxis dataKey="name" tick={{ fontSize: 12 }} />
          <YAxis tick={{ fontSize: 12 }} />
          <Tooltip />
          <Legend />
          <Bar dataKey="primary" name={pLabel} fill="rgb(55 48 163)" radius={[4, 4, 0, 0]} />
          {data[0]?.secondary !== undefined && (
            <Bar dataKey="secondary" name={sLabel} fill="rgb(13 148 136)" radius={[4, 4, 0, 0]} />
          )}
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
