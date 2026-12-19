import Image from 'next/image';
import Portfolio from '@/components/Portfolio';
import ResumeMenu from '@/components/ResumeMenu';
import ReadingShelf from '@/components/ReadingShelf';

export default function Home() {
  return (
    <>
      <a className="skip" href="#work">
        跳至作品
      </a>
      <header className="wrap mast" id="top">
        <a className="brand" href="#top">
          <Image src="/sprig.svg" alt="" width={40} height={40} />
          Maxwell
        </a>
        <nav aria-label="主页导航">
          <a href="#work">作品</a>
          <a href="#reading">书架</a>
          <a
            href={process.env.NEXT_PUBLIC_BLOG_URL || 'https://liuyang19900520.github.io/'}
            target="_blank"
            rel="noopener noreferrer"
          >
            博客 <span aria-hidden="true">↗</span>
          </a>
          <a
            className="github"
            href="https://github.com/liuyang19900520"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
          >
            <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden="true">
              <path d="M12 .7a11.6 11.6 0 0 0-3.66 22.6c.58.1.79-.25.79-.56v-2.16c-3.24.7-3.92-1.37-3.92-1.37-.53-1.34-1.3-1.7-1.3-1.7-1.05-.73.08-.71.08-.71 1.17.08 1.8 1.2 1.8 1.2 1.03 1.79 2.72 1.27 3.38.97.1-.75.4-1.26.74-1.55-2.58-.29-5.29-1.29-5.29-5.74 0-1.27.46-2.31 1.2-3.13-.12-.29-.52-1.47.12-3.07 0 0 .98-.32 3.2 1.19a11.2 11.2 0 0 1 5.83 0c2.22-1.51 3.19-1.19 3.19-1.19.64 1.6.24 2.78.12 3.07.75.82 1.2 1.86 1.2 3.13 0 4.46-2.72 5.44-5.31 5.73.42.36.79 1.07.79 2.16v3.17c0 .31.2.67.8.56A11.6 11.6 0 0 0 12 .7Z" />
            </svg>
          </a>
        </nav>
      </header>
      <main>
        <section className="hero" aria-labelledby="name">
          <Image
            className="landscape"
            priority
            src="/after-rain.webp"
            alt=""
            width={1536}
            height={1024}
          />
          <div className="wrap intro">
            <p className="eyebrow" lang="en">
              Software Engineer
            </p>
            <h1 id="name">
              刘洋 <span lang="en">Liu Yang</span>
            </h1>
            <p className="motto">写代码，读书，和朋友一起看球。</p>
            <div className="actions">
              <ResumeMenu />
              <a href="#work">
                浏览作品 <span aria-hidden="true">↓</span>
              </a>
            </div>
          </div>
        </section>
        <div className="wrap">
          <Portfolio />
          <ReadingShelf />
        </div>
      </main>
      <footer className="wrap" id="bottom" tabIndex={-1}>
        <span>© Liu Yang · Maxwell’s RobotLife</span>
        <a href="https://wallet.liuyang19900520.com/" target="_blank" rel="noopener noreferrer">
          工具箱 · Web3 Wallet ↗
        </a>
        <a href="#top">回到顶部 ↑</a>
      </footer>
    </>
  );
}
