'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { featured, projects, type Project } from '@/data/projects';

const symbols: Record<string, React.ReactNode> = {
  arinoa: (
    <>
      <path d="m8 6 2-3h4l2 3h4a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2Z" />
      <circle cx="12" cy="13" r="4.5" />
    </>
  ),
  'anwu-face': (
    <path d="M3 8V5q0-2 2-2h3m8 0h3q2 0 2 2v3m0 8v3q0 2-2 2h-3m-8 0H5q-2 0-2-2v-3m5-7v2m8-2v2M9 15q3 3 6 0" />
  ),
  'nba-ai-agent': (
    <>
      <circle cx="12" cy="12" r="10" />
      <path d="M5 5l14 14M5 19 19 5M12 2q0 10 10 10M2 12q10 0 10 10" />
    </>
  ),
  'words-maker': <path d="M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14" />,
};

function ProjectIcon({ item }: { item: Project }) {
  return item.iconImage ? (
    <Image className="app-icon" src={item.iconImage} alt="" width={48} height={48} />
  ) : (
    <span className="app-icon" aria-hidden="true">
      <svg
        width="26"
        height="26"
        viewBox="0 0 24 24"
        stroke="currentColor"
        fill="none"
        strokeWidth="1.45"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {symbols[item.id] ?? <path d="m8 7-5 5 5 5m8-10 5 5-5 5" />}
      </svg>
    </span>
  );
}

function Feature() {
  return (
    <article className="feature">
      <div className="court" aria-hidden="true" />
      <div className="feature-copy">
        <p lang="en" className="kicker">
          {featured.subtitle}
        </p>
        <h3>{featured.title}</h3>
        <p className="summary">{featured.description}</p>
        <div className="platforms">
          <a className="solid" href={featured.url} target="_blank" rel="noopener noreferrer">
            打开网页版 <span aria-hidden="true">↗</span>
          </a>
          <span>微信小程序 · 开发版</span>
          <span>iOS · TestFlight 已上传</span>
        </div>
      </div>
    </article>
  );
}

export default function Portfolio() {
  const [selected, setSelected] = useState<Project | null>(null);
  const details = useRef<HTMLDialogElement>(null);
  const diagram = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    if (selected) details.current?.showModal();
  }, [selected]);

  return (
    <section id="work" aria-labelledby="work-title">
      <h2 className="section-title" id="work-title">
        个人作品 <span lang="en">Selected Work</span>
      </h2>
      <Feature />
      {projects.map((item) => (
        <button
          key={item.id}
          className="project"
          aria-haspopup="dialog"
          onClick={() => setSelected(item)}
        >
          <ProjectIcon item={item} />
          <span className="project-summary">
            <strong>{item.title}</strong>
            <span>{item.description}</span>
          </span>
          <span className="stack">{item.techStack.slice(0, 3).join('　/　')}</span>
          <span className="arrow" aria-hidden="true">
            ↗
          </span>
        </button>
      ))}
      <dialog
        ref={details}
        aria-labelledby="project-title"
        onClose={() => setSelected(null)}
        onClick={(event) => {
          if (event.target === event.currentTarget) details.current?.close();
        }}
      >
        <div className="detail">
          <button
            className="close"
            onClick={() => details.current?.close()}
            aria-label="关闭作品详情"
          >
            ×
          </button>
          {selected && (
            <>
              <ProjectIcon item={selected} />
              <h3 id="project-title">{selected.title}</h3>
              <p>{selected.description}</p>
              <p className="technologies">{selected.techStack.join(' · ')}</p>
              <h4>功能</h4>
              <ul>
                {selected.features.map((feature) => (
                  <li key={feature}>{feature}</li>
                ))}
              </ul>
              {selected.designDecisions && (
                <>
                  <h4>技术设计</h4>
                  <ul>
                    {selected.designDecisions.map((line) => (
                      <li key={line}>{line}</li>
                    ))}
                  </ul>
                </>
              )}
              {selected.architectureImage && (
                <button className="diagram" onClick={() => diagram.current?.showModal()}>
                  <Image src={selected.architectureImage} alt="" width={800} height={500} />
                  放大架构图 ↗
                </button>
              )}
              {selected.externalUrl && (
                <a
                  className="solid"
                  target="_blank"
                  rel="noopener noreferrer"
                  href={selected.externalUrl}
                >
                  {selected.ctaLabel ?? '访问项目'} ↗
                </a>
              )}
            </>
          )}
        </div>
      </dialog>
      <dialog
        className="zoom"
        ref={diagram}
        aria-label="项目架构图"
        onClick={() => diagram.current?.close()}
      >
        <button className="close" aria-label="关闭架构图">
          ×
        </button>
        {selected?.architectureImage && (
          <Image
            src={selected.architectureImage}
            alt={selected.title + ' 架构图'}
            width={1600}
            height={1000}
          />
        )}
      </dialog>
    </section>
  );
}
