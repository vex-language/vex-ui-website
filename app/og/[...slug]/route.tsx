import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { notFound } from 'next/navigation';
import { ImageResponse } from 'next/og';
import { blog, source } from '@/lib/source';
import { docsSection } from '@/lib/seo';
import { siteUrl } from '@/lib/site';

export const dynamic = 'force-static';
export const dynamicParams = false;

type Card = { url: string; label: string; title: string; description?: string };

function cards(): Card[] {
  return [
    { url: '/blog', label: 'Blog', title: 'Vex UI blog', description: 'Release announcements, engineering deep dives and roadmap updates.' },
    ...source.getPages().map((p) => ({
      url: p.url,
      label: p.url === '/docs' ? 'Documentation' : (docsSection(p) ?? 'Documentation'),
      title: p.data.title,
      description: p.data.description,
    })),
    ...blog.getPages().map((p) => ({ url: p.url, label: 'Blog', title: p.data.title, description: p.data.description })),
  ];
}

/// `/docs/a/b` gets its image at `/og/docs/a/b/image.png`.
const slugOf = (url: string) => [...url.slice(1).split('/'), 'image.png'];

export function generateStaticParams() {
  return cards().map((card) => ({ slug: slugOf(card.url) }));
}

const lockup = `data:image/svg+xml;base64,${Buffer.from(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 218 112"><path d="M0 32H27.7778L56.6667 112H36.6667L0 32Z" fill="#EA580C"/><path d="M93.3334 32H65.5556L36.6667 112H56.6667L93.3334 32Z" fill="#FDBA74"/><path d="M46.6667 84.3333L56.6667 112H36.6667L46.6667 84.3333Z" fill="#9A3412"/><path fill="#FFFFFF" d="M150.839 112C144.551 112 138.937 110.54 133.996 107.621C129.056 104.702 125.182 100.66 122.375 95.4947C119.681 90.3298 118.333 84.3789 118.333 77.6421V32H126.923V77.3053C126.923 82.5825 127.877 87.2421 129.786 91.2842C131.807 95.214 134.614 98.3018 138.207 100.547C141.8 102.793 146.01 103.916 150.839 103.916C158.024 103.916 163.751 101.502 168.017 96.6737C172.396 91.7333 174.586 85.2772 174.586 77.3053V32H183.175V77.6421C183.175 84.3789 181.772 90.3298 178.965 95.4947C176.27 100.66 172.453 104.702 167.512 107.621C162.684 110.54 157.126 112 150.839 112Z"/><path fill="#FFFFFF" d="M206.703 110.316V32H215.124V110.316H206.703ZM210.914 13.8105C209.005 13.8105 207.377 13.1368 206.029 11.7895C204.794 10.3298 204.177 8.64561 204.177 6.73685C204.177 4.82807 204.794 3.25614 206.029 2.02106C207.377 0.673685 209.005 0 210.914 0C212.822 0 214.45 0.673685 215.798 2.02106C217.145 3.25614 217.819 4.82807 217.819 6.73685C217.819 8.64561 217.145 10.3298 215.798 11.7895C214.45 13.1368 212.822 13.8105 210.914 13.8105Z"/></svg>',
).toString('base64')}`;

const font = (pkg: string, file: string) => readFile(join(process.cwd(), 'node_modules/@fontsource', pkg, 'files', file));

const clip = (text: string, max: number) => (text.length > max ? `${text.slice(0, max - 1).replace(/\s+\S*$/, '')}…` : text);

export async function GET(_req: Request, { params }: RouteContext<'/og/[...slug]'>) {
  const { slug } = await params;
  const card = cards().find((c) => slugOf(c.url).join('/') === slug.join('/'));
  if (!card) notFound();

  const [outfit, inter, interMedium] = await Promise.all([
    font('outfit', 'outfit-latin-300-normal.woff'),
    font('inter', 'inter-latin-400-normal.woff'),
    font('inter', 'inter-latin-500-normal.woff'),
  ]);
  const titleSize = card.title.length > 40 ? 60 : card.title.length > 24 ? 72 : 88;

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '72px 80px',
          backgroundColor: '#0B1220',
          fontFamily: 'Inter',
        }}
      >
        <img src={lockup} width={109} height={56} alt="" />
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ fontSize: 24, fontWeight: 500, letterSpacing: 2.4, textTransform: 'uppercase', color: '#FDBA74' }}>
            {card.label}
          </div>
          <div
            style={{
              marginTop: 20,
              fontFamily: 'Outfit',
              fontWeight: 300,
              fontSize: titleSize,
              lineHeight: 1.1,
              letterSpacing: -1,
              color: '#FFFFFF',
            }}
          >
            {clip(card.title, 90)}
          </div>
          {card.description && (
            <div style={{ marginTop: 28, fontSize: 30, lineHeight: 1.45, color: '#94A3B8', maxWidth: 980 }}>
              {clip(card.description, 110)}
            </div>
          )}
        </div>
        <div style={{ display: 'flex', fontSize: 22, color: '#64748B' }}>{new URL(siteUrl).host}</div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
      fonts: [
        { name: 'Outfit', data: outfit, weight: 300, style: 'normal' },
        { name: 'Inter', data: inter, weight: 400, style: 'normal' },
        { name: 'Inter', data: interMedium, weight: 500, style: 'normal' },
      ],
    },
  );
}
