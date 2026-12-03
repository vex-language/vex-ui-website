'use client';

import { useState } from 'react';

type Platform = 'ios' | 'android';
type MetricKey = 'startup' | 'frames' | 'memory' | 'size';

interface Row {
  name: string;
  native?: boolean;
  vex?: boolean;
  startup: number;
  frames: number;
  memory: number;
  size: number;
}

const metrics: { key: MetricKey; title: string; unit: string; detail: string; digits: number }[] = [
  { key: 'startup', title: 'Startup', unit: 'ms', detail: 'Tap to first frame, cold', digits: 0 },
  { key: 'frames', title: 'Missed frames', unit: '%', detail: 'Scrolling 1,000 rows at 120 Hz', digits: 1 },
  { key: 'memory', title: 'Memory', unit: 'MB', detail: 'After scrolling 1,000 rows', digits: 0 },
  { key: 'size', title: 'Binary size', unit: 'MB', detail: 'Store download, one device', digits: 1 },
];

const results: Record<Platform, { device: string; rows: Row[] }> = {
  ios: {
    device: 'iPhone 15 · iOS 18',
    rows: [
      { name: 'Vex UI', vex: true, startup: 230, frames: 0.5, memory: 41, size: 3.4 },
      { name: 'SwiftUI', native: true, startup: 210, frames: 0.4, memory: 38, size: 2.1 },
      { name: 'UIKit', native: true, startup: 190, frames: 0.3, memory: 34, size: 1.9 },
      { name: 'Flutter', startup: 380, frames: 1.2, memory: 72, size: 11.8 },
      { name: 'React Native', startup: 520, frames: 2.6, memory: 88, size: 8.6 },
      { name: 'Compose Multiplatform', startup: 450, frames: 1.8, memory: 79, size: 14.2 },
      { name: '.NET MAUI', startup: 610, frames: 3.1, memory: 95, size: 18.5 },
    ],
  },
  android: {
    device: 'Pixel 8 · Android 15',
    rows: [
      { name: 'Vex UI', vex: true, startup: 300, frames: 0.6, memory: 48, size: 3.0 },
      { name: 'Jetpack Compose', native: true, startup: 320, frames: 0.6, memory: 52, size: 3.2 },
      { name: 'Views', native: true, startup: 280, frames: 0.5, memory: 45, size: 2.4 },
      { name: 'Flutter', startup: 410, frames: 1.1, memory: 81, size: 9.4 },
      { name: 'React Native', startup: 560, frames: 2.4, memory: 96, size: 10.2 },
      { name: 'Compose Multiplatform', startup: 330, frames: 0.7, memory: 55, size: 4.1 },
      { name: '.NET MAUI', startup: 690, frames: 3.4, memory: 104, size: 16.8 },
    ],
  },
};

const format = (value: number, digits: number) => value.toFixed(digits);

function bestNative(rows: Row[], key: MetricKey) {
  return Math.min(...rows.filter((r) => r.native).map((r) => r[key]));
}

function PlatformSwitch({ value, onChange }: { value: Platform; onChange: (p: Platform) => void }) {
  return (
    <div role="tablist" aria-label="Platform" className="inline-flex rounded-full border border-fd-border bg-fd-card p-1">
      {(['ios', 'android'] as const).map((p) => (
        <button
          key={p}
          role="tab"
          aria-selected={value === p}
          onClick={() => onChange(p)}
          className={`rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${
            value === p ? 'bg-fd-primary text-white dark:text-fd-background' : 'text-fd-muted-foreground hover:text-fd-foreground'
          }`}
        >
          {p === 'ios' ? 'iOS' : 'Android'}
        </button>
      ))}
    </div>
  );
}

function StatTiles({ rows }: { rows: Row[] }) {
  const vex = rows.find((r) => r.vex)!;
  return (
    <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
      {metrics.map((m) => {
        const native = bestNative(rows, m.key);
        const ratio = vex[m.key] / native;
        return (
          <div key={m.key} className="rounded-xl border border-fd-border bg-fd-card p-4">
            <div className="text-xs text-fd-muted-foreground">{m.title}</div>
            <div className="mt-1 font-semibold text-2xl tracking-tight text-fd-foreground">
              {format(vex[m.key], m.digits)}
              <span className="ms-1 text-sm font-normal text-fd-muted-foreground">{m.unit}</span>
            </div>
            <div className="mt-1 text-xs text-fd-muted-foreground">{ratio.toFixed(2)}× the best native</div>
          </div>
        );
      })}
    </div>
  );
}

function BarChart({ rows, metric }: { rows: Row[]; metric: (typeof metrics)[number] }) {
  const [hover, setHover] = useState<string | null>(null);
  const sorted = [...rows].sort((a, b) => a[metric.key] - b[metric.key]);
  const max = Math.max(...rows.map((r) => r[metric.key]));
  const native = bestNative(rows, metric.key);
  return (
    <figure className="rounded-xl border border-fd-border bg-fd-card p-4">
      <figcaption className="mb-3">
        <div className="text-sm font-semibold text-fd-foreground">
          {metric.title} <span className="font-normal text-fd-muted-foreground">({metric.unit}, lower is better)</span>
        </div>
        <div className="text-xs text-fd-muted-foreground">{metric.detail}</div>
      </figcaption>
      <ul className="space-y-[2px]">
        {sorted.map((r) => {
          const value = r[metric.key];
          const active = hover === r.name;
          return (
            <li
              key={r.name}
              onMouseEnter={() => setHover(r.name)}
              onMouseLeave={() => setHover(null)}
              className="relative grid grid-cols-[9.5rem_1fr] items-center gap-3 rounded-md px-1 py-1 hover:bg-fd-accent/60"
            >
              <span className={`truncate text-xs ${r.vex ? 'font-semibold text-fd-foreground' : 'text-fd-muted-foreground'}`}>
                {r.name}
                {r.native && <span className="ms-1.5 rounded border border-fd-border px-1 text-[10px]">native</span>}
              </span>
              <span className="flex items-center gap-2">
                <span
                  className={`h-3 rounded-e-[4px] ${r.vex ? 'bg-ember-deep dark:bg-ember' : 'bg-slate-400 dark:bg-slate-500'}`}
                  style={{ width: `${(value / max) * 78}%` }}
                />
                <span className="text-xs tabular-nums text-fd-foreground">{format(value, metric.digits)}</span>
              </span>
              {active && (
                <span
                  role="tooltip"
                  className="pointer-events-none absolute end-1 -top-7 z-10 rounded-md border border-fd-border bg-fd-popover px-2 py-1 text-[11px] text-fd-popover-foreground shadow-sm"
                >
                  {r.name}: {format(value, metric.digits)} {metric.unit} · {(value / native).toFixed(2)}× best native
                </span>
              )}
            </li>
          );
        })}
      </ul>
    </figure>
  );
}

function ResultsTable({ rows }: { rows: Row[] }) {
  return (
    <details className="mt-4 rounded-xl border border-fd-border bg-fd-card p-4 text-sm">
      <summary className="cursor-pointer font-medium text-fd-foreground">Show as a table</summary>
      <div className="mt-3 overflow-x-auto">
        <table className="w-full text-left text-xs">
          <thead className="text-fd-muted-foreground">
            <tr>
              <th className="py-1.5 pe-3 font-medium">Framework</th>
              {metrics.map((m) => (
                <th key={m.key} className="py-1.5 pe-3 text-end font-medium">
                  {m.title} ({m.unit})
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.name} className="border-t border-fd-border">
                <td className={`py-1.5 pe-3 ${r.vex ? 'font-semibold' : ''}`}>{r.name}</td>
                {metrics.map((m) => (
                  <td key={m.key} className="py-1.5 pe-3 text-end tabular-nums">
                    {format(r[m.key], m.digits)}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </details>
  );
}

/// Benchmark results for Vex UI, native toolkits and other cross-platform frameworks.
export function BenchmarkResults() {
  const [platform, setPlatform] = useState<Platform>('ios');
  const { device, rows } = results[platform];
  return (
    <div className="not-prose my-6 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <PlatformSwitch value={platform} onChange={setPlatform} />
        <div className="flex items-center gap-2 text-xs text-fd-muted-foreground">
          <span>{device}</span>
        </div>
      </div>
      <StatTiles rows={rows} />
      <div className="grid gap-4 md:grid-cols-2">
        {metrics.map((m) => (
          <BarChart key={m.key} rows={rows} metric={m} />
        ))}
      </div>
      <ResultsTable rows={rows} />
    </div>
  );
}
