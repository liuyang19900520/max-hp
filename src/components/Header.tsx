'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import ResumeMenu from './ResumeMenu';

const chapters = [
  ['work', '作品'],
  ['practice', '技术'],
  ['reading', '书架'],
  ['contact', '联系'],
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('');
  const toggle = useRef<HTMLButtonElement>(null);
  const header = useRef<HTMLElement>(null);
  useEffect(() => {
    const sections = chapters.map(([id]) => document.getElementById(id)!);
    function track() {
      const bottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
      const current = sections
        .filter((s) => s.getBoundingClientRect().top <= window.innerHeight * 0.3)
        .pop();
      setActive(bottom ? 'contact' : (current?.id ?? ''));
    }
    function outside(e: PointerEvent) {
      if (!header.current?.contains(e.target as Node)) setOpen(false);
    }
    track();
    window.addEventListener('scroll', track, { passive: true });
    document.addEventListener('pointerdown', outside);
    return () => {
      window.removeEventListener('scroll', track);
      document.removeEventListener('pointerdown', outside);
    };
  }, []);
  return (
    <header
      ref={header}
      onKeyDown={(e) => {
        if (open && e.key === 'Escape') {
          setOpen(false);
          toggle.current?.focus();
        }
      }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false);
      }}
    >
      <div className="wrap bar">
        <a href="#top" className="wordmark" onClick={() => setOpen(false)}>
          <Image alt="" src="/maxwell.svg" width={36} height={30} />
          Maxwell
        </a>
        <div
          className="document"
          onPointerDown={() => setOpen(false)}
          onFocus={() => setOpen(false)}
        >
          <ResumeMenu />
        </div>
        <button
          className="nav-button"
          ref={toggle}
          aria-controls="navigation"
          aria-expanded={open}
          aria-label={open ? '关闭导航' : '打开导航'}
          onClick={() => setOpen(!open)}
        >
          <svg aria-hidden="true" viewBox="0 0 24 24" width="24" height="24">
            <path
              stroke="currentColor"
              strokeWidth="1.6"
              d={open ? 'M5 5l14 14M19 5 5 19' : 'M2 8h20M2 16h20'}
            />
          </svg>
        </button>
        <nav
          aria-label="主页导航"
          id="navigation"
          className={open ? 'expanded' : ''}
          onClick={() => setOpen(false)}
        >
          {chapters.map(([id, label]) => (
            <a key={id} href={'#' + id} aria-current={active === id ? 'location' : undefined}>
              {label}
            </a>
          ))}
          <a
            href={process.env.NEXT_PUBLIC_BLOG_URL || 'https://liuyang19900520.github.io/'}
            target="_blank"
            rel="noopener noreferrer"
          >
            博客 ↗
          </a>
        </nav>
      </div>
    </header>
  );
}
