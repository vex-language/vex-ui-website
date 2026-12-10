import Link from 'next/link';
import {
  Accessibility,
  Apple,
  ArrowRight,
  ArrowUpRight,
  Bell,
  Camera,
  ChartColumn,
  Code,
  CloudUpload,
  CreditCard,
  Fingerprint,
  Flame,
  Gauge,
  Globe,
  Layers,
  Map,
  Megaphone,
  Route,
  ShieldCheck,
  ShoppingBag,
} from 'lucide-react';
import { AndroidIcon, GitHubIcon, VexMark } from '@/components/icons';
import { highlight } from '@/lib/highlight';
import { githubOrg, vexSite } from '@/lib/links';
import { ArrowLink, ButtonLink, Card, CheckItem, CodeWindow, Eyebrow, Heading, IconTile, Section, type Status, StatusPill, ThemedImage } from './ui';

const todayScreen = `struct TodayScreen: View {
    tasks = State(sampleTasks)

    fn body() -> View => NavigationStack(title: "Today") {
        List(tasks.value, id: fn(t) => t.id) { task in
            TaskRow(task: task)
        }
        Button("New task") { addTask() }
    }
}`;

const homeScreen = `struct HomeScreen: View {
    cart = State(Cart())

    fn body() -> View => Column(spacing: 16) {
        Text("Discover").font(.title)
        ProductGrid(products: featured)
        Button("View cart") {
            navigate(to: CartScreen())
        }
    }
}`;

/// A device screenshot exported at twice its display size.
function Device({ src, alt, width, height, className = '' }: { src: string; alt: string; width: number; height: number; className?: string }) {
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={src} alt={alt} width={width} height={height} className={className} />;
}

/// The opening headline with the two phones and the code behind them.
export async function Hero() {
  return (
    <section className="bg-bg">
      <div className="mx-auto grid max-w-[1200px] items-center gap-16 px-4 pt-16 pb-20 md:px-0 md:pt-24 md:pb-28 lg:grid-cols-[600px_1fr] lg:gap-12">
        <div className="flex flex-col gap-7">
          <Link
            href="/docs#status"
            className="inline-flex w-fit items-center gap-2.5 rounded-full border border-line bg-card py-1 pr-3.5 pl-1 text-[13px] text-muted transition-colors hover:text-text"
          >
            <StatusPill status="Preview" />
            Not released yet. See what works today
            <ArrowRight className="size-3.5" />
          </Link>
          <h1 className="font-display text-[44px] leading-[1.1] font-light tracking-tight md:text-[72px] md:leading-20">
            Truly native apps.
            <br />
            <span className="text-ember">One codebase.</span>
          </h1>
          <p className="max-w-[560px] text-lg leading-[29px] text-muted md:text-[19px] md:leading-[31px]">
            Vex UI is an open-source framework for building iOS and Android apps from a single codebase. Every screen is drawn
            with the platform&apos;s own widgets and compiled to machine code, so your app looks, feels and performs like it was
            built for each phone.
          </p>
          <div className="flex flex-wrap gap-3">
            <ButtonLink href="/docs/get-started/install" primary>
              Get started <ArrowRight className="size-4" />
            </ButtonLink>
            <ButtonLink href="/docs">Read the docs</ButtonLink>
          </div>
          <dl className="grid grid-cols-3 border-t border-line pt-6">
            {[
              ['Native UI', "The platform's own widgets"],
              ['Compiled', 'Machine code, no bridge'],
              ['Open source', 'MIT or Apache 2.0'],
            ].map(([v, l], i) => (
              <div key={v} className={`flex flex-col gap-1 pr-4 ${i ? 'border-l border-line pl-4 md:pl-6' : ''}`}>
                <dt className="font-display text-lg md:text-xl">{v}</dt>
                <dd className="text-[13px] text-muted">{l}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="relative mx-auto h-[400px] w-full max-w-[600px] sm:h-[640px] md:h-[700px]">
          <figure className="absolute top-0 left-[20%] flex w-[42%] max-w-[248px] flex-col items-center gap-3 min-[1400px]:left-[150px]">
            <figcaption className="text-xs font-medium text-faint">iOS</figcaption>
            <Device src="/home/hero-ios.png" alt="Design mockup of a task list app on iPhone" width={248} height={505} className="h-auto w-full" />
          </figure>
          <figure className="absolute top-[50px] right-0 flex w-[40%] max-w-[242px] flex-col items-center gap-3 min-[1400px]:left-[404px]">
            <figcaption className="text-xs font-medium text-faint">Android</figcaption>
            <Device src="/home/hero-android.png" alt="Design mockup of the same task list app on Android" width={242} height={500} className="h-auto w-full" />
          </figure>
          <CodeWindow file="today_screen.vx" code={todayScreen} className="absolute bottom-0 left-0 hidden w-[470px] max-w-full sm:block" />
        </div>
      </div>
    </section>
  );
}

const pillars = [
  {
    key: 'native',
    title: 'Native',
    status: 'Available on iOS' as Status,
    href: '/docs/ui/views',
    body: "Every button, list and text field is the platform's own, so apps meet iOS and Android design, accessibility and performance expectations out of the box.",
  },
  {
    key: 'fast',
    title: 'Fast',
    status: 'Preview' as Status,
    href: '/docs/testing/performance',
    body: 'Compiled ahead of time to machine code, with no JavaScript bridge or virtual machine, so apps can start quickly, scroll smoothly and stay small. Measurements are planned.',
  },
  {
    key: 'productive',
    title: 'Productive',
    status: 'Preview' as Status,
    href: '/docs/get-started/hot-reload',
    body: 'Hot reload, a declarative API and one codebase for both platforms let a single team design, build and ship to iOS and Android together.',
  },
];

/// The one-line promise and the three pillars under it.
export function Pillars() {
  return (
    <Section tint className="flex flex-col gap-14">
      <h2 className="mx-auto max-w-[900px] text-center font-display text-[28px] leading-[38px] font-light text-balance md:text-4xl md:leading-12">
        Vex UI gives one team everything it needs to design, build, test and ship high-quality native apps for iOS and Android.
      </h2>
      <div className="grid gap-6 md:grid-cols-3">
        {pillars.map((p) => (
          <Card key={p.key} className="flex flex-col gap-5 p-4 pb-7">
            <ThemedImage
              light={`/home/pillar-${p.key}-light.png`}
              dark={`/home/pillar-${p.key}-dark.png`}
              alt=""
              width={350}
              height={200}
              className="h-auto w-full rounded-xl"
            />
            <div className="flex flex-col gap-2.5 px-3">
              <div className="flex flex-wrap items-center gap-3">
                <h3 className="font-display text-[26px]">{p.title}</h3>
                <StatusPill status={p.status} />
              </div>
              <p className="text-[15px] leading-6 text-muted">{p.body}</p>
              <div className="mt-1">
                <ArrowLink href={p.href}>
                  Learn more<span className="sr-only">: {p.title}</span>
                </ArrowLink>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </Section>
  );
}

const platforms = [
  {
    icon: Apple,
    title: 'iOS',
    sub: 'Built on UIKit',
    href: '/docs/get-started/run-on-ios',
    points: [
      ['Native UIKit views and navigation', 'Available on iOS'],
      ['VoiceOver labels and traits from native views', 'Planned'],
      ['Dynamic Type while the app runs', 'Preview'],
      ['Haptics', 'Planned'],
      ['Signed builds ready for the App Store', 'Planned'],
    ] as [string, Status][],
  },
  {
    icon: AndroidIcon,
    title: 'Android',
    sub: 'Built on Android Views',
    href: '/docs/get-started/run-on-android',
    points: [
      ['Native platform views, with no extra libraries', 'Preview'],
      ['TalkBack, font scaling and back gestures', 'Preview'],
      ['App bundles ready for Google Play', 'Planned'],
    ] as [string, Status][],
  },
];

/// The two target platforms side by side.
export function Platforms() {
  return (
    <Section className="flex flex-col items-center gap-14">
      <Heading
        eyebrow="Development"
        title="Reach every phone with one team."
        sub="Build for iOS and Android from the same code, while each app looks and behaves exactly the way its users expect. iOS comes first; Android hasn't been checked in a real app yet."
      />
      <div className="grid w-full gap-6 md:grid-cols-2">
        {platforms.map((p) => (
          <Card key={p.title} className="flex flex-col gap-7 p-8 md:p-9">
            <div className="flex items-center gap-4">
              <IconTile icon={p.icon} size={52} />
              <div>
                <Link href={p.href} className="font-display text-[28px] hover:text-accent">
                  {p.title}
                </Link>
                <p className="text-sm text-muted">{p.sub}</p>
              </div>
            </div>
            <ul className="grid gap-3.5">
              {p.points.map(([t, status]) => (
                <CheckItem key={t} title={t} status={status} />
              ))}
            </ul>
          </Card>
        ))}
      </div>
      <ArrowLink href="/docs/get-started/install">See platform requirements</ArrowLink>
    </Section>
  );
}

/// Hot reload, tooling and tests beside an editor with a live preview.
export async function Workflow() {
  return (
    <Section tint>
      <div className="grid grid-cols-[minmax(0,1fr)] items-center gap-16 xl:grid-cols-[520px_minmax(0,1fr)]">
        <div className="flex min-w-0 flex-col gap-8">
          <Heading
            left
            eyebrow="Developer experience"
            title="Move fast without breaking flow."
            sub="One codebase, instant feedback and tools built for both platforms, so your team spends its time on the product, not on keeping two apps in sync."
          />
          <ul className="grid gap-5">
            <CheckItem title="Hot reload" status="Preview">
              See changes in the running app on an iOS simulator without restarting it. The first reload takes 10 to 15 seconds; later small changes take 1 to 3.
            </CheckItem>
            <CheckItem title="DevTools" status="Planned">Inspect layouts, follow state changes and profile performance.</CheckItem>
            <CheckItem title="Editor support" status="Preview">
              The language server, formatting and debugging in VS Code, with a device picker and app commands from the Vex UI extension.
            </CheckItem>
            <CheckItem title="Testing" status="Preview">
              Unit and view tests run headless with one command; tests on devices are in preview, and integration tests are planned.
            </CheckItem>
          </ul>
          <ArrowLink href="/docs/get-started/hot-reload">Read about hot reload</ArrowLink>
        </div>
        <div className="relative min-w-0 pb-10 xl:h-[500px] xl:pb-0">
          <div className="overflow-hidden rounded-2xl border border-[#1e293b] bg-code xl:absolute xl:top-5 xl:w-[520px]">
            <div className="flex items-center gap-2 border-b border-[#1e293b] px-[18px] py-3.5">
              <span className="size-2.5 rounded-full bg-[#f87171]/85" />
              <span className="size-2.5 rounded-full bg-[#fbbf24]/85" />
              <span className="size-2.5 rounded-full bg-[#4ade80]/85" />
              <span className="ml-2 rounded-md bg-[#1e293b] px-2.5 py-1 font-mono text-xs text-[#e2e8f0]">home_screen.vx</span>
            </div>
            <div className="flex">
              <div className="hidden w-[150px] shrink-0 flex-col gap-2.5 bg-night p-4 font-mono text-xs text-[#94a3b8] sm:flex">
                <span className="font-sans text-[10px] font-semibold tracking-widest text-[#64748b]">SHOP</span>
                {['main.vx', 'home_screen.vx', 'product.vx', 'cart.vx', 'checkout.vx'].map((f) => (
                  <span key={f} className={f === 'home_screen.vx' ? 'text-apricot' : ''}>
                    {f}
                  </span>
                ))}
              </div>
              <CodeBody code={homeScreen} />
            </div>
            <div className="flex items-center gap-2 bg-[#111b2e] px-4 py-2 font-mono text-[11px] text-apricot">
              <span aria-hidden>⚡</span> Reloaded on the iPhone 17 simulator
            </div>
          </div>
          <Device
            src="/home/editor-preview.png"
            alt="The shop app preview updating after a hot reload"
            width={221}
            height={451}
            className="absolute right-0 -bottom-6 hidden h-auto w-[200px] drop-shadow-2xl sm:block xl:top-[60px] xl:right-auto xl:bottom-auto xl:left-[404px] xl:w-[221px]"
          />
        </div>
      </div>
    </Section>
  );
}

/// Highlighted code without a window frame.
async function CodeBody({ code }: { code: string }) {
  const html = await highlight(code);
  return <div className="vx-code min-w-0 flex-1 overflow-x-auto px-[18px] py-4 text-xs leading-[1.75]" dangerouslySetInnerHTML={{ __html: html }} />;
}

const foundations: { icon: typeof Accessibility; title: string; href: string; status: Status; body: string }[] = [
  {
    icon: Accessibility,
    title: 'Accessibility',
    href: '/docs/platform/accessibility',
    status: 'Preview',
    body: 'Every view is a native one, so VoiceOver and TalkBack read it. Text size changes apply after a restart today, and accessibility modifiers are planned.',
  },
  { icon: Globe, title: 'Internationalisation', href: '/docs/platform/internationalization', status: 'Planned', body: 'Localisation, plurals, date and number formats, and right-to-left layouts built in.' },
  { icon: Gauge, title: 'Performance', href: '/docs/testing/performance', status: 'Preview', body: 'Ahead-of-time compilation and minimal re-rendering. Measured numbers and a frame profiler are planned.' },
  { icon: ShieldCheck, title: 'Security', href: '/docs/deploy/signing', status: 'Planned', body: 'Signed builds, the platform keychain by default, and every update verified against your own key before it runs.' },
  { icon: CloudUpload, title: 'Code push', href: '/docs/deploy/code-push', status: 'Planned', body: 'Ship fixes to installed apps in minutes, with signed patches, staged rollouts and automatic rollback.' },
  { icon: Layers, title: 'Stability', href: '/docs/deploy/release-checklist', status: 'Planned', body: 'Semantic versioning, clear deprecation periods and automated migrations between releases, from the first release on.' },
];

/// The six foundations production teams look for.
export function ProductionReady() {
  return (
    <Section className="flex flex-col items-center gap-14">
      <Heading eyebrow="Built for production" title="Designed for apps that matter." sub="The foundations teams need to ship, scale and maintain apps for years, and where each one stands today." />
      <div className="grid w-full gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {foundations.map((f) => (
          <Link key={f.title} href={f.href} className="group">
            <Card className="flex h-full flex-col gap-4 p-7 transition-colors group-hover:border-accent/40">
              <div className="flex items-start justify-between gap-3">
                <IconTile icon={f.icon} />
                <StatusPill status={f.status} />
              </div>
              <div className="flex flex-col gap-2">
                <h3 className="text-lg font-semibold">{f.title}</h3>
                <p className="text-[15px] leading-6 text-muted">{f.body}</p>
              </div>
            </Card>
          </Link>
        ))}
      </div>
    </Section>
  );
}

const packages = [
  { icon: Flame, title: 'Firebase', href: '/docs/packages/firebase', body: 'Auth, Firestore, Messaging' },
  { icon: CreditCard, title: 'Payments', href: '/docs/packages/payments', body: 'Apple Pay and Google Pay' },
  { icon: ShoppingBag, title: 'In-app purchases', href: '/docs/packages/purchases', body: 'Subscriptions and one-off' },
  { icon: Map, title: 'Maps', href: '/docs/packages/maps', body: 'MapKit and Google Maps' },
  { icon: Bell, title: 'Notifications', href: '/docs/packages/notifications', body: 'Push and local' },
  { icon: Camera, title: 'Camera', href: '/docs/packages/camera', body: 'Photos, video, scanning' },
  { icon: Fingerprint, title: 'Biometrics', href: '/docs/packages/biometrics', body: 'Face ID and fingerprint' },
  { icon: ChartColumn, title: 'Analytics', href: '/docs/packages/analytics', body: 'Events and crash reports' },
];

/// First-party packages for the services apps depend on.
export function Ecosystem() {
  return (
    <Section tint>
      <div className="grid items-center gap-16 lg:grid-cols-[440px_1fr]">
        <div className="flex flex-col gap-8">
          <Heading
            left
            eyebrow="Ecosystem"
            title="Connect to the services your app runs on."
            sub="Planned first-party packages for Firebase, payments, maps and device features, to be maintained by the Vex UI team and tested on every release. None is built yet."
          />
          <ArrowLink href="/docs/packages/built-in">Explore packages</ArrowLink>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          {packages.map((p) => (
            <Link key={p.title} href={p.href} className="group">
              <Card className="flex h-full items-center gap-3.5 px-[18px] py-4 transition-colors group-hover:border-accent/40">
                <IconTile icon={p.icon} size={40} />
                <div className="min-w-0 flex-1">
                  <p className="text-[15px] font-semibold">{p.title}</p>
                  <p className="text-[13px] text-muted">{p.body}</p>
                </div>
                <StatusPill status="Planned" />
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </Section>
  );
}

const samples = [
  { key: 'commerce', title: 'Commerce', href: '/docs/ui/lists', body: 'Catalog, cart and checkout with Apple Pay and Google Pay.' },
  { key: 'banking', title: 'Banking', href: '/docs/state/networking-and-data', body: 'Accounts, transfers and biometric sign-in.' },
  { key: 'fitness', title: 'Fitness', href: '/docs/ui/animation', body: 'Activity rings, workouts and health data.' },
];

/// Sample apps that show what the framework can build.
export function Showcase() {
  return (
    <Section id="showcase" className="flex flex-col items-center gap-14">
      <Heading eyebrow="Showcase" title="See what you will be able to build." sub="Planned sample apps built with the patterns real products use on iOS and Android, each with a guide that walks through the code. The screens below are designs." />
      <div className="grid w-full gap-6 md:grid-cols-3">
        {samples.map((s) => (
          <Card key={s.key} className="flex flex-col gap-5 p-4 pb-7">
            <div className="flex h-[340px] items-start justify-center overflow-hidden rounded-xl bg-chip pt-9">
              <Device src={`/home/sample-${s.key}.png`} alt={`The ${s.title.toLowerCase()} sample app`} width={213} height={434} className="h-auto w-[170px] shrink-0" />
            </div>
            <div className="flex flex-col gap-2 px-3">
              <div className="flex items-center gap-2.5">
                <h3 className="font-display text-2xl">{s.title}</h3>
                <StatusPill status="Planned" />
              </div>
              <p className="text-[15px] leading-6 text-muted">{s.body}</p>
              <div className="mt-1">
                <ArrowLink href={s.href}>Read the guide</ArrowLink>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </Section>
  );
}

/// The open-source community and the language underneath.
export function Community() {
  return (
    <Section tint>
      <div className="grid gap-6 lg:grid-cols-2">
        <Card className="flex flex-col gap-5 rounded-3xl p-8 md:p-12">
          <div className="flex min-h-9 items-center">
            <Eyebrow>A global, open-source community</Eyebrow>
          </div>
          <h2 className="font-display text-[30px] leading-[40px] font-light md:text-[34px] md:leading-[44px]">Built in the open, shaped by its developers.</h2>
          <p className="leading-[26px] text-muted">
            Vex UI is developed in public. Follow the roadmap, take part in design discussions and publish packages for everyone to use.
          </p>
          <div className="mt-auto flex flex-wrap gap-3 pt-2">
            <ButtonLink href={githubOrg} primary>
              Join the community
            </ButtonLink>
            <ButtonLink href={`${githubOrg}/vex-ui`}>
              <GitHubIcon className="size-4" /> View on GitHub
            </ButtonLink>
          </div>
        </Card>
        <Card className="flex flex-col gap-5 rounded-3xl p-8 md:p-12">
          <div className="flex min-h-9 items-center justify-between">
            <p className="text-xs font-semibold tracking-[0.12em] text-[#2563eb] uppercase dark:text-[#60a5fa]">Powered by Vex</p>
            <VexMark className="h-9 w-auto" />
          </div>
          <h2 className="font-display text-[30px] leading-[40px] font-light md:text-[34px] md:leading-[44px]">Vex UI is written in Vex, a language made for fast apps.</h2>
          <p className="leading-[26px] text-muted">
            Vex compiles to native code and reads like the languages you already know. Developers coming from Swift, Kotlin or Go are
            productive on day one.
          </p>
          <div className="mt-auto flex flex-wrap gap-3 pt-2">
            <a
              href={vexSite}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-ink px-[22px] py-[13px] text-[15px] font-semibold text-white transition-opacity hover:opacity-90 dark:bg-[#f8fafc] dark:text-ink"
            >
              Visit vexlang.org <ArrowUpRight className="size-4" />
            </a>
            <ButtonLink href={`${vexSite}/docs/first-program`}>Take the language tour</ButtonLink>
          </div>
        </Card>
      </div>
    </Section>
  );
}

export const posts = [
  {
    slug: 'introducing-vex-ui',
    category: 'Announcement',
    date: '18 Nov 2026',
    title: 'Introducing Vex UI: native apps, one codebase',
    icon: Megaphone,
    cover: 'bg-ember/10 text-ember',
  },
  {
    slug: 'native-widgets',
    category: 'Engineering',
    date: '25 Nov 2026',
    title: "Why Vex UI draws with the platform's own widgets",
    icon: Code,
    cover: 'bg-apricot/15 text-rust dark:text-apricot',
  },
  {
    slug: 'road-to-1-0',
    category: 'Roadmap',
    date: '28 Nov 2026',
    title: 'The road to Vex UI 1.0',
    icon: Route,
    cover: 'bg-rust/10 text-rust dark:bg-rust/20 dark:text-apricot',
  },
];

/// The three most recent blog posts.
export function LatestNews() {
  return (
    <Section className="flex flex-col gap-10">
      <div className="flex items-end justify-between gap-6">
        <h2 className="font-display text-4xl font-light md:text-5xl">Latest news</h2>
        <ArrowLink href="/blog">All posts</ArrowLink>
      </div>
      <div className="grid gap-6 md:grid-cols-3">
        {posts.map((p) => (
          <Link key={p.slug} href={`/blog/${p.slug}`} className="group">
            <Card className="flex h-full flex-col overflow-hidden transition-colors group-hover:border-accent/40">
              <div className={`flex h-[180px] items-center justify-center border-b border-line ${p.cover}`}>
                <p.icon className="size-12" strokeWidth={1.5} />
              </div>
              <div className="flex flex-1 flex-col gap-2.5 px-6 pt-6 pb-7">
                <p className="text-[11px] font-semibold tracking-[0.08em] text-faint uppercase">
                  {p.category} · {p.date}
                </p>
                <h3 className="text-[19px] leading-[27px] font-semibold">{p.title}</h3>
                <span className="mt-auto inline-flex items-center gap-2 pt-2 text-sm font-semibold text-accent">
                  Read more <ArrowRight className="size-4" />
                </span>
              </div>
            </Card>
          </Link>
        ))}
      </div>
    </Section>
  );
}

/// The closing call to action.
export function GetStartedBand() {
  return (
    <section className="border-t border-line bg-night text-white">
      <div className="mx-auto flex max-w-[1200px] flex-wrap items-center justify-between gap-8 px-4 py-20 md:px-0">
        <div className="max-w-xl">
          <h2 className="font-display text-3xl font-light tracking-tight md:text-[42px] md:leading-[1.15]">Start building with Vex UI</h2>
          <p className="mt-3 text-[17px] text-[#94a3b8]">
            Vex UI is in preview, with no release yet. Build it from source and run your first native app on an iOS simulator, or read what works today.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link
            href="/docs/get-started/install"
            className="inline-flex h-12 items-center gap-2 rounded-[10px] bg-ember-deep px-6 text-[15px] font-semibold text-white transition-colors hover:bg-ember-deep/90"
          >
            How to install <ArrowRight className="size-4" />
          </Link>
          <Link
            href="/docs"
            className="inline-flex h-12 items-center rounded-[10px] border border-white/25 px-6 text-[15px] font-semibold text-white transition-colors hover:bg-white/10"
          >
            Read the docs
          </Link>
        </div>
      </div>
    </section>
  );
}
