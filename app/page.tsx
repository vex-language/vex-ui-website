import { Lockup } from '@/components/lockup';

export default function Home() {
  return (
    <div className="flex min-h-dvh flex-col items-center justify-between px-6 py-6 md:px-24 md:py-8">
      <div aria-hidden />
      <main className="flex flex-col items-center gap-8 text-center md:gap-10">
        <span className="rounded-full border border-ember/30 bg-ember/12 px-3 py-[5px] text-xs leading-[17px] font-semibold text-rust dark:text-apricot">
          Coming soon
        </span>
        <h1>
          <Lockup className="h-[88px] w-auto md:h-[136px]" />
        </h1>
        <div className="flex flex-col items-center gap-4">
          <p className="font-display text-[32px] leading-10 font-light text-balance md:text-5xl md:leading-[56px]">
            Native interfaces, written in Vex.
          </p>
          <p className="max-w-[560px] text-base leading-[26px] text-slate md:text-lg md:leading-7 dark:text-slate-400">
            Vex UI is the declarative UI framework for Vex. Describe your screen once and it draws
            real UIKit views on iOS and Android Views on Android.
          </p>
        </div>
        <a
          href="https://vexlang.web.app"
          className="rounded-xl bg-ember px-[22px] py-3.5 text-base leading-[19px] font-semibold text-white transition-colors hover:bg-ember/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-apricot active:bg-rust"
        >
          Explore the Vex language <span aria-hidden>→</span>
        </a>
      </main>
      <footer className="text-[13px] leading-[18px] text-slate">
        © 2026 The Vex authors ·{' '}
        <a href="https://vexlang.web.app" className="hover:underline">
          vexlang.web.app
        </a>
      </footer>
    </div>
  );
}
