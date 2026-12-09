import Link from 'next/link';
import { ArrowRight, Check as CheckIcon, Copy } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { highlight } from '@/lib/highlight';

/// Returns `true` when [href] leaves the site.
const isExternal = (href: string) => href.startsWith('http');

/// A page section with the standard vertical rhythm and an optional tinted background.
export function Section({
  id,
  tint,
  className = '',
  children,
}: {
  id?: string;
  tint?: boolean;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className={`${tint ? 'bg-alt' : 'bg-bg'} scroll-mt-28`}>
      <div className={`mx-auto max-w-[1200px] px-4 py-20 md:px-0 md:py-28 ${className}`}>{children}</div>
    </section>
  );
}

/// The small uppercase label above a section title.
export function Eyebrow({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return <p className={`text-xs font-semibold tracking-[0.12em] text-ember-deep uppercase dark:text-apricot ${className}`}>{children}</p>;
}

/// A section heading: eyebrow, title and subtitle, centred unless [left].
export function Heading({ eyebrow, title, sub, left }: { eyebrow?: string; title: string; sub?: string; left?: boolean }) {
  return (
    <div className={`flex flex-col gap-4 ${left ? 'items-start' : 'mx-auto items-center text-center'}`}>
      {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
      <h2 className="font-display text-4xl leading-[1.15] font-light tracking-tight text-balance md:text-5xl">{title}</h2>
      {sub && <p className={`text-lg leading-[29px] text-muted ${left ? 'max-w-[520px]' : 'max-w-[720px]'}`}>{sub}</p>}
    </div>
  );
}

/// A primary or secondary button that links somewhere.
export function ButtonLink({ href, primary, children }: { href: string; primary?: boolean; children: React.ReactNode }) {
  const cls = primary
    ? 'bg-ember-deep text-white hover:bg-ember-deep/90 active:bg-rust'
    : 'border border-line bg-card text-text hover:bg-chip';
  return (
    <Link
      href={href}
      {...(isExternal(href) && { target: '_blank', rel: 'noreferrer' })}
      className={`inline-flex items-center gap-2 rounded-xl px-[22px] py-[13px] text-[15px] font-semibold transition-colors ${cls}`}
    >
      {children}
    </Link>
  );
}

/// An inline text link with an arrow.
export function ArrowLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link href={href} className="group inline-flex items-center gap-2 text-[15px] font-semibold text-ember-deep dark:text-apricot">
      {children}
      <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
    </Link>
  );
}

/// An icon on a soft Ember tile.
export function IconTile({ icon: Icon, size = 44 }: { icon: LucideIcon; size?: number }) {
  return (
    <span
      className="inline-flex shrink-0 items-center justify-center rounded-xl bg-ember/8 text-ember dark:bg-ember/14 dark:text-apricot"
      style={{ width: size, height: size }}
    >
      <Icon style={{ width: size / 2, height: size / 2 }} strokeWidth={1.8} />
    </span>
  );
}

/// How far a feature has got: seen working in a real app, built but unproven, or not built.
export type Status = 'Available on iOS' | 'Preview' | 'Planned';

const statusStyles: Record<Status, string> = {
  'Available on iOS': 'bg-emerald-50 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-200',
  Preview: 'bg-orange-50 text-ember-deep dark:bg-orange-950 dark:text-orange-200',
  Planned: 'bg-chip text-muted',
};

/// A small rounded label with a feature's [Status].
export function StatusPill({ status, className = '' }: { status: Status; className?: string }) {
  return <span className={`inline-flex shrink-0 rounded-full px-2.5 py-[3px] text-[11px] font-semibold whitespace-nowrap ${statusStyles[status]} ${className}`}>{status}</span>;
}

/// A row with a check mark, a bold title, an optional [status] and an optional description.
export function CheckItem({ title, status, children }: { title: string; status?: Status; children?: React.ReactNode }) {
  return (
    <li className="flex items-start gap-3.5">
      <span className="mt-0.5 inline-flex size-6 shrink-0 items-center justify-center rounded-full bg-ember/8 text-ember dark:bg-ember/14 dark:text-apricot">
        <CheckIcon className="size-3.5" strokeWidth={2.2} />
      </span>
      <div>
        <p className="flex flex-wrap items-center gap-x-2.5 gap-y-1 font-semibold">
          {title}
          {status && <StatusPill status={status} />}
        </p>
        {children && <p className="mt-1 text-[15px] leading-[23px] text-muted">{children}</p>}
      </div>
    </li>
  );
}

/// A bordered card.
export function Card({ className = '', children }: { className?: string; children: React.ReactNode }) {
  return <div className={`rounded-2xl border border-line bg-card ${className}`}>{children}</div>;
}

/// A dark editor window with a file tab and highlighted Vex code.
export async function CodeWindow({ file, code, className = '' }: { file: string; code: string; className?: string }) {
  const html = await highlight(code);
  return (
    <div className={`overflow-hidden rounded-2xl border border-[#1e293b] bg-code shadow-[0_24px_48px_-8px_rgba(0,0,0,0.35)] ${className}`}>
      <div className="flex items-center gap-2 border-b border-[#1e293b] px-[18px] py-3.5">
        <span className="size-2.5 rounded-full bg-[#f87171]/85" />
        <span className="size-2.5 rounded-full bg-[#fbbf24]/85" />
        <span className="size-2.5 rounded-full bg-[#4ade80]/85" />
        <span className="ml-2 rounded-md bg-[#1e293b] px-2.5 py-1 font-mono text-xs text-[#e2e8f0]">{file}</span>
        <Copy className="ml-auto size-3.5 text-[#64748b]" aria-hidden />
      </div>
      <div className="vx-code overflow-x-auto px-6 py-5 text-[13px] leading-[1.75]" dangerouslySetInnerHTML={{ __html: html }} />
    </div>
  );
}

/// An image with separate light and dark versions.
export function ThemedImage({ light, dark, alt, width, height, className = '' }: { light: string; dark: string; alt: string; width: number; height: number; className?: string }) {
  return (
    <>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={light} alt={alt} width={width} height={height} loading="lazy" className={`dark:hidden ${className}`} />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={dark} alt={alt} width={width} height={height} loading="lazy" className={`hidden dark:block ${className}`} />
    </>
  );
}
