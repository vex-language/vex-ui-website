import defaultMdxComponents from 'fumadocs-ui/mdx';
import { Accordion, Accordions } from 'fumadocs-ui/components/accordion';
import { File, Files, Folder } from 'fumadocs-ui/components/files';
import { Step, Steps } from 'fumadocs-ui/components/steps';
import { Tab, Tabs } from 'fumadocs-ui/components/tabs';
import { TypeTable } from 'fumadocs-ui/components/type-table';
import type { MDXComponents } from 'mdx/types';
import { BenchmarkResults } from './benchmarks';

/// The native widget each platform draws for an API.
function Platforms({ ios, android }: { ios: string; android: string }) {
  return (
    <div className="not-prose my-4 flex flex-wrap items-center gap-2 text-sm">
      <span className="text-fd-muted-foreground">Platforms</span>
      {[
        ['iOS', ios],
        ['Android', android],
      ].map(([platform, widget]) => (
        <span key={platform} className="inline-flex items-center gap-1.5 rounded-full border border-fd-border bg-fd-card px-3 py-1">
          <span className="font-medium">{platform}</span>
          <code className="font-mono text-[13px] text-fd-primary">{widget}</code>
        </span>
      ))}
    </div>
  );
}

export function getMDXComponents(components?: MDXComponents) {
  return {
    ...defaultMdxComponents,
    Accordion,
    Accordions,
    File,
    Files,
    Folder,
    Step,
    Steps,
    Tab,
    Tabs,
    TypeTable,
    Platforms,
    BenchmarkResults,
    ...components,
  } satisfies MDXComponents;
}

export const useMDXComponents = getMDXComponents;

declare global {
  type MDXProvidedComponents = ReturnType<typeof getMDXComponents>;
}
