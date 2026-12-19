'use client';

import { useRef, useEffect, useState } from 'react';

const resumes = [
  ['日本語', '職務経歴書', 'resume.html', 'HTML'],
  ['日本語', '履歴書', '履歴書_劉洋.pdf', 'PDF'],
  ['日本語', '職務経歴書', '職務経歴書_劉洋.pdf', 'PDF'],
  ['English', 'Résumé', 'resume-en.html', 'HTML'],
];

export default function ResumeMenu() {
  const [open, setOpen] = useState(false);
  const menu = useRef<HTMLDivElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    function dismiss(event: PointerEvent) {
      if (!menu.current?.contains(event.target as Node)) setOpen(false);
    }
    document.addEventListener('pointerdown', dismiss);
    return () => document.removeEventListener('pointerdown', dismiss);
  }, []);

  return (
    <div
      className="resume"
      ref={menu}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
      onKeyDown={(event) => {
        if (event.key === 'Escape') {
          setOpen(false);
          toggle.current?.focus();
        }
      }}
    >
      <button
        ref={toggle}
        className="solid"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        aria-controls="resumes"
      >
        个人简历
        <svg width="14" height="14" viewBox="0 0 16 16" aria-hidden="true">
          <path d="m2 5 6 6 6-6" stroke="currentColor" strokeWidth="1.6" fill="none" />
        </svg>
      </button>
      <div id="resumes" hidden={!open}>
        {resumes.map(([language, title, path, type]) => (
          <a
            key={path}
            href={'/resume/' + path}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setOpen(false)}
            lang={language === 'English' ? 'en' : 'ja'}
          >
            <small>{language}</small> {title} <small>{type} ↗</small>
          </a>
        ))}
      </div>
    </div>
  );
}
