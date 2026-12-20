import Image from 'next/image';
import Portfolio from '@/components/Portfolio';
import ResumeMenu from '@/components/ResumeMenu';
import ToolkitMenu from '@/components/ToolkitMenu';
import ReadingShelf from '@/components/ReadingShelf';

export default function Home() {
  return (
    <div className="mx-auto max-w-[1040px] px-6 sm:px-10">
      <header className="flex flex-wrap items-center justify-between gap-4 border-b border-current/10 py-6">
        <a href="#" className="flex items-center gap-2 text-xl font-bold tracking-tight">
          <svg width="32" height="32" viewBox="0 0 32 32" aria-hidden="true">
            <rect width="32" height="32" rx="9" fill="var(--accent)" />
            <path
              fill="#05080e"
              d="M4 16 5 6Q5 4 7 5L12 9Q16 8 20 9L25 5Q27 4 27 6L28 16C30 30 2 30 4 16Z"
            />
            <circle cx="20.5" cy="17.5" r="4.5" fill="#10303b" stroke="#6fcac3" />
            <path d="M24 20.5 25 22v1.5" stroke="#6fcac3" fill="none" />
            <path fill="#81f1df" d="M10 15h3v5h-3zm9 0h3v5h-3z" />
            <path fill="#688897" d="M15 21h2l-1 1z" />
          </svg>
          Ashwell
        </a>
        <nav className="flex items-center gap-5 text-sm sm:gap-8">
          <a href="#projects">Projects</a>
          <a href="#reading">Reading</a>
          <a
            href={process.env.NEXT_PUBLIC_BLOG_URL || 'https://liuyang19900520.github.io/'}
            target="_blank"
            rel="noopener noreferrer"
          >
            Blog ↗
          </a>
          <ToolkitMenu />
        </nav>
      </header>
      <main>
        <section className="relative flex flex-col-reverse md:flex-row items-center justify-between gap-4 py-12 md:py-20">
          <div className="max-w-[565px]">
            <p className="accent font-mono text-xs font-semibold uppercase tracking-[.13em]">
              Software Engineer &amp; Technical Lead
            </p>
            <h1 className="my-5 text-[clamp(2.4rem,6vw,4.5rem)] font-bold leading-none tracking-[-.065em]">
              Hi, I’m Ashwell.
            </h1>
            <p className="text-base leading-relaxed text-stone-600 sm:text-lg dark:text-[#94a9bd]">
              I build enterprise systems for <strong className="text-foreground">Rakuten</strong> in
              Japan.
            </p>
            <p className="mt-3 text-base leading-relaxed text-stone-600 sm:text-lg dark:text-[#94a9bd]">
              After hours, I refine my own apps and experiment with AI.
            </p>
            <div className="mt-7 flex items-center gap-3">
              <ResumeMenu />
              <a
                className="flex items-center gap-2 rounded-full border border-current/20 px-5 py-3 text-sm font-semibold hover:border-current"
                href="https://github.com/liuyang19900520"
                target="_blank"
                rel="noopener noreferrer"
              >
                GitHub ↗
              </a>
            </div>
          </div>
          <Image
            src="/black-cat.svg"
            width={360}
            height={340}
            alt=""
            priority
            className="w-36 md:w-[36%]"
          />
        </section>
        <Portfolio />
        <div id="reading" className="pt-4 pb-16">
          <ReadingShelf />
        </div>
      </main>
    </div>
  );
}
