import Image from 'next/image';
import Header from '@/components/Header';
import Portfolio from '@/components/Portfolio';
import GitHub from '@/components/GitHub';
import ReadingShelf from '@/components/ReadingShelf';

export default function Home() {
  return (
    <>
      <a className="skip" href="#work">
        跳至作品
      </a>
      <Header />
      <main id="top">
        <section className="hero" aria-labelledby="name">
          <Image className="sea" priority src="/tide.webp" alt="" width={1983} height={793} />
          <div className="wrap">
            <div className="identity">
              <p className="role">
                <i /> 软件工程师 <span lang="en">Software Engineer</span>
              </p>
              <h1 id="name">
                Liu Yang <span>刘洋</span>
              </h1>
              <p className="bio">
                我开发 iOS 应用和云端服务。为了和朋友一起看球，我做了一款按真实赛况计分的 NBA
                选人游戏。
              </p>
              <div className="actions">
                <a className="primary" href="#work">
                  查看作品 <span aria-hidden="true">↓</span>
                </a>
                <GitHub label="GitHub" />
              </div>
            </div>
          </div>
        </section>
        <div className="wrap">
          <Portfolio />
          <ReadingShelf />
        </div>
      </main>
      <section id="contact" aria-labelledby="contact-title">
        <div className="wrap">
          <h2 id="contact-title">
            联系我 <span lang="en">Contact</span>
          </h2>
          <div className="reach">
            <p>
              想聊聊某个项目？
              <br />
              欢迎来 GitHub 交流。
            </p>
            <GitHub label="访问 GitHub 主页" />
          </div>
          <footer>
            <span>© Liu Yang · Maxwell’s RobotLife</span>
            <a href="https://wallet.liuyang19900520.com/" target="_blank" rel="noopener noreferrer">
              工具箱 · Web3 Wallet ↗
            </a>
            <a href="#top">回到顶部 ↑</a>
          </footer>
        </div>
      </section>
    </>
  );
}
