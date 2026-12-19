'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import reading from '@/data/reading.json';

const updated = new Intl.DateTimeFormat('sv-SE', {
  timeZone: 'Asia/Tokyo',
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
  hour: '2-digit',
  minute: '2-digit',
}).format(new Date(reading.syncedAt));

function Snapshot() {
  const [stale, setStale] = useState(false);
  useEffect(() => {
    const check = () => setStale(Date.now() - Date.parse(reading.syncedAt) >= 48 * 3600_000);
    check();
    const timer = window.setInterval(check, 60_000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <div className="snapshot">
      <p>
        微信读书 · 公开且标记为读完 <strong>{reading.books.length}</strong> 本
      </p>
      <p>
        快照 <time dateTime={reading.syncedAt}>{updated} JST</time>
        {stale && <span>超过两天未更新</span>}
      </p>
    </div>
  );
}

function Book({ book }: { book: (typeof reading.books)[number] }) {
  const [failed, setFailed] = useState(false);
  const content = (
    <>
      <span className="cover">
        <span aria-hidden="true">{book.title}</span>
        {book.cover && !failed && (
          <Image
            src={book.cover}
            alt=""
            fill
            sizes="128px"
            onError={() => setFailed(true)}
            referrerPolicy="no-referrer"
          />
        )}
      </span>
      <strong title={book.title}>{book.title}</strong>
      <small title={book.author}>{book.author}</small>
    </>
  );
  return book.url ? (
    <a href={book.url} target="_blank" rel="noopener noreferrer">
      {content}
    </a>
  ) : (
    <div>{content}</div>
  );
}

export default function ReadingShelf() {
  const shelf = useRef<HTMLDivElement>(null);
  const [query, setQuery] = useState('');
  const term = query.trim().toLowerCase();
  const books = term
    ? reading.books.filter((book) =>
        [book.title, book.author].some((t) => t.toLowerCase().includes(term))
      )
    : reading.books;
  function move(direction: number) {
    const el = shelf.current;
    if (!el) return;
    const end = el.scrollWidth - el.clientWidth;
    let left = el.scrollLeft + direction * el.clientWidth;
    if (direction > 0 && el.scrollLeft >= end - 1) left = 0;
    if (direction < 0 && el.scrollLeft <= 1) left = end;
    el.scrollTo({ left });
  }

  return (
    <section className="chapter" id="reading" aria-labelledby="reading-title">
      <div className="heading">
        <h2 id="reading-title">
          书架 <span lang="en">Bookshelf</span>
        </h2>
        {books.length > 0 && (
          <div className="pager">
            <button aria-label="上一组书" onClick={() => move(-1)}>
              ←
            </button>
            <button aria-label="下一组书" onClick={() => move(1)}>
              →
            </button>
          </div>
        )}
      </div>
      <div className="shelf-tools">
        <Snapshot />
        <label className="search">
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            stroke="currentColor"
            fill="none"
            strokeWidth="1.8"
            aria-hidden="true"
          >
            <circle cx="10" cy="10" r="7" />
            <path d="m15 15 6 6" />
          </svg>
          <input
            type="search"
            aria-label="搜索书名或作者"
            placeholder="搜索书名或作者"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              shelf.current?.scrollTo({ left: 0, behavior: 'instant' });
            }}
          />
        </label>
      </div>
      <p role="status">
        {term &&
          (books.length ? '找到 ' + books.length + ' 本书' : '没有匹配的书，换个书名或作者试试。')}
      </p>
      <a className="skip" href="#contact">
        跳过书架
      </a>
      <div ref={shelf} className="shelf" tabIndex={0} role="region" aria-label="横向滚动浏览书架">
        {books.map((book) => (
          <Book key={book.id} book={book} />
        ))}
      </div>
    </section>
  );
}
