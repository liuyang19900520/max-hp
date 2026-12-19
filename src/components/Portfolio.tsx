'use client';

import Image from 'next/image';
import { useRef, useState } from 'react';
import { projects, type Project } from '@/data/projects';

const practice = [
  [
    'iOS 与图像处理',
    '在 iPhone 上用 Metal 实时处理画面，用 AVFoundation 拍摄和播放视频。',
    'arinoa',
  ],
  [
    '云端服务与自动化',
    '用 AWS Lambda 处理 PDF 和词频数据，用 Terraform 管理资源，用 GitHub Actions 部署。',
    'words-maker',
  ],
  [
    'AI 与数据分析',
    '用 LangChain 串联比赛分析工具，通过 FastAPI 提供异步推理服务，借助 LangSmith 调试。',
    'nba-ai-agent',
  ],
];

function ProjectDetails({ item }: { item: Project }) {
  const diagram = useRef<HTMLDialogElement>(null);
  return (
    <details>
      <summary>
        技术与功能 <span aria-hidden="true">+</span>
      </summary>
      <p className="stack">{item.techStack.join('  /  ')}</p>
      <ul>
        {item.features.map((line) => (
          <li key={line}>{line}</li>
        ))}
      </ul>
      {item.designDecisions && (
        <>
          <h4>实现方式</h4>
          <ul>
            {item.designDecisions.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
        </>
      )}
      {item.architectureImage && (
        <>
          <button className="diagram" onClick={() => diagram.current?.showModal()}>
            查看架构图 ↗
          </button>
          <dialog
            ref={diagram}
            aria-label={item.title + ' 架构图'}
            onClick={(event) => {
              if (event.target === event.currentTarget) diagram.current?.close();
            }}
          >
            <button
              aria-label="关闭架构图"
              className="close"
              onClick={() => diagram.current?.close()}
            >
              ×
            </button>
            <Image
              src={item.architectureImage}
              alt={item.title + ' 架构图'}
              width={1600}
              height={1000}
            />
          </dialog>
        </>
      )}
    </details>
  );
}

export default function Portfolio() {
  const [index, setIndex] = useState(0);
  const tabs = useRef<HTMLDivElement>(null);
  const item = projects[index];
  function choose(next: number, focus = false) {
    const id = (next + projects.length) % projects.length;
    setIndex(id);
    const list = tabs.current!;
    const tab = list.children[id] as HTMLButtonElement;
    if (focus) tab.focus({ preventScroll: true });
    list.scrollTo({ left: tab.offsetLeft - (list.clientWidth - tab.offsetWidth) / 2 });
  }
  return (
    <>
      <section className="chapter" id="work" aria-labelledby="work-title">
        <div className="heading">
          <h2 id="work-title">
            作品精选 <span lang="en">Selected work</span>
          </h2>
          <div className="pager">
            <span aria-hidden="true">
              {String(index + 1).padStart(2, '0')}{' '}
              <em>/ {String(projects.length).padStart(2, '0')}</em>
            </span>
            <button aria-label="上一个作品" onClick={() => choose(index - 1)}>
              ←
            </button>
            <button aria-label="下一个作品" onClick={() => choose(index + 1)}>
              →
            </button>
          </div>
        </div>
        <div
          className="tabs"
          ref={tabs}
          role="tablist"
          aria-label="选择作品"
          onKeyDown={(e) => {
            const actions: Record<string, number> = {
              ArrowRight: index + 1,
              ArrowLeft: index - 1,
              Home: 0,
              End: projects.length - 1,
            };
            if (Object.prototype.hasOwnProperty.call(actions, e.key)) {
              e.preventDefault();
              choose(actions[e.key], true);
            }
          }}
        >
          {projects.map((project, i) => (
            <button
              key={project.id}
              role="tab"
              id={project.id}
              tabIndex={index === i ? 0 : -1}
              aria-selected={index === i}
              aria-controls="showcase"
              onClick={() => choose(i)}
            >
              {project.title}
            </button>
          ))}
        </div>
        <div id="showcase" role="tabpanel" aria-labelledby={item.id} tabIndex={0}>
          <Image
            className="cover-art"
            key={item.id}
            src={'/work/' + item.id + '.webp'}
            alt=""
            width={1152}
            height={768}
          />
          <div className="story" key={'story-' + item.id}>
            <div aria-live="polite" aria-atomic="true">
              <p className="category">{item.subtitle}</p>
              <h3>
                {item.iconImage && <Image width={40} height={40} src={item.iconImage} alt="" />}
                {item.title}
              </h3>
              <p className="description">{item.description}</p>
            </div>
            {item.platforms && (
              <div className="platforms">
                {item.platforms.map((status) => (
                  <span key={status}>{status}</span>
                ))}
              </div>
            )}
            <div className="project-links">
              {item.externalUrl && (
                <a href={item.externalUrl} target="_blank" rel="noopener noreferrer">
                  {item.ctaLabel ?? '访问项目'} ↗
                </a>
              )}
              <ProjectDetails item={item} />
            </div>
          </div>
        </div>
      </section>
      <section className="chapter" id="practice" aria-labelledby="practice-title">
        <h2 id="practice-title">
          技术实践 <span lang="en">Expertise</span>
        </h2>
        <div className="examples">
          {practice.map(([title, description, id]) => {
            const i = projects.findIndex((p) => p.id === id);
            return (
              <a key={id} href="#work" onClick={() => choose(i)}>
                <strong>{title}</strong>
                <span>{description}</span>
                <span>
                  {projects[i].title} <span aria-hidden="true">↖</span>
                </span>
              </a>
            );
          })}
        </div>
      </section>
    </>
  );
}
