'use client';
import { ArrowRight, Check, Copy } from 'lucide-react';
import Link from 'next/link';
import { type ReactNode, useState, useSyncExternalStore } from 'react';
import { track } from '@/lib/analytics';

type System = 'macos' | 'linux' | 'windows';

const labels: Record<System, string> = { macos: 'macOS', linux: 'Linux', windows: 'Windows' };

const join = (...names: (string | false)[]) => names.filter(Boolean).join(' ');

const subscribe = () => () => {};

function detectSystem(): System | null {
  if (typeof navigator === 'undefined') return null;
  const ua = navigator.userAgent;
  if (/Mac/i.test(ua) && !/iPhone|iPad/i.test(ua)) return 'macos';
  if (/Windows/i.test(ua)) return 'windows';
  if (/Linux/i.test(ua) && !/Android/i.test(ua)) return 'linux';
  return null;
}

/// A shell command on one line with a copy button.
export function CopyCommand({ command, os }: { command: string; os?: System }) {
  const [copied, setCopied] = useState(false);
  return (
    <div className="flex min-w-0 items-center gap-2 rounded-xl border border-slate-800 bg-code py-3 pr-3 pl-4">
      <code className="min-w-0 flex-1 overflow-x-auto font-mono text-sm whitespace-nowrap text-slate-200">
        <span className="text-slate-500 select-none">$ </span>
        {command}
      </code>
      <button
        type="button"
        aria-label={`Copy ${command}`}
        onClick={() => {
          navigator.clipboard?.writeText(command).then(() => {
            if (os) track('install_command_copied', { os, page: location.pathname });
            setCopied(true);
            setTimeout(() => setCopied(false), 1500);
          });
        }}
        className="grid size-7 shrink-0 place-items-center rounded-md text-slate-400 transition-colors hover:bg-slate-800 hover:text-slate-100"
      >
        {copied ? <Check className="size-3.5" /> : <Copy className="size-3.5" />}
      </button>
    </div>
  );
}

export type InstallSystem = { command: string; notes?: ReactNode[] };

/// The install command for each system, opened on the visitor's own.
export function InstallCommand({ macos, linux, windows }: Record<System, InstallSystem>) {
  const systems = { macos, linux, windows };
  const mine = useSyncExternalStore(subscribe, detectSystem, () => null);
  const [picked, setPicked] = useState<System | null>(null);
  const system = picked ?? mine ?? 'macos';
  const current = systems[system];

  return (
    <div className="not-prose my-4">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
        <div role="tablist" aria-label="Operating system" className="inline-flex rounded-xl border border-fd-border bg-fd-muted p-1">
          {(Object.keys(labels) as System[]).map((id) => (
            <button
              key={id}
              role="tab"
              type="button"
              aria-selected={system === id}
              onClick={() => {
                setPicked(id);
                track('install_os_selected', { os: id });
              }}
              className={join(
                'rounded-lg px-4 py-1.5 text-sm transition-colors',
                system === id ? 'bg-fd-background font-semibold text-fd-foreground shadow-sm' : 'font-medium text-fd-muted-foreground hover:text-fd-foreground',
              )}
            >
              {labels[id]}
            </button>
          ))}
        </div>
        {picked === null && mine !== null && <p className="text-[13px] text-fd-muted-foreground">Chosen for your system</p>}
      </div>
      <CopyCommand command={current.command} os={system} />
      {current.notes && (
        <div className="mt-3 grid gap-2 text-sm leading-relaxed text-fd-muted-foreground">
          {current.notes.map((note, i) => (
            <p key={i}>{note}</p>
          ))}
        </div>
      )}
    </div>
  );
}

/// The release state and a plain word about how young Vex UI is.
export function ReleaseNote({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="not-prose my-6 flex flex-wrap items-center gap-x-3 gap-y-2">
      <span className="rounded-full bg-orange-50 px-2.5 py-1 text-xs font-semibold text-ember-deep dark:bg-orange-950 dark:text-orange-200">{label}</span>
      <div className="text-sm text-fd-muted-foreground [&_p]:m-0">{children}</div>
    </div>
  );
}

/// A link to the page to read after this one.
export function NextPage({ href, title, description }: { href: string; title: string; description: string }) {
  return (
    <Link
      href={href}
      className="not-prose group mt-10 flex items-center gap-5 rounded-2xl bg-fd-accent px-6 py-5 transition-colors hover:bg-orange-100 dark:hover:bg-orange-900/40"
    >
      <div className="min-w-0 flex-1">
        <p className="text-xs font-semibold tracking-[0.08em] text-fd-primary">NEXT</p>
        <p className="mt-1 font-display text-2xl text-fd-foreground">{title}</p>
        <p className="mt-1 text-[15px] text-fd-muted-foreground">{description}</p>
      </div>
      <span className="grid size-11 shrink-0 place-items-center rounded-full bg-fd-primary text-fd-primary-foreground transition-transform group-hover:translate-x-0.5">
        <ArrowRight className="size-5" />
      </span>
    </Link>
  );
}
