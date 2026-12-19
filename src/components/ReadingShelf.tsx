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
        微信读书 · 书架中公开且标记为读完的书 <strong>{reading.books.length}</strong> 本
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
        {book.cover && !failed ? (
          <Image
            src={book.cover}
            alt=""
            fill
            sizes="128px"
            onError={() => setFailed(true)}
            referrerPolicy="no-referrer"
          />
        ) : (
          <span aria-hidden="true">{book.title}</span>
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
    <section id="reading" aria-labelledby="reading-title">
      <div className="shelf-top">
        <h2 className="section-title" id="reading-title">
          书架 <span lang="en">Bookshelf</span>
        </h2>
        {reading.books.length > 0 && (
          <div>
            <button aria-label="上一组书" onClick={() => move(-1)}>
              ←
            </button>
            <button aria-label="下一组书" onClick={() => move(1)}>
              →
            </button>
          </div>
        )}
      </div>
      <Snapshot />
      <a className="skip" href="#bottom">
        跳过书架
      </a>
      <div ref={shelf} className="shelf" tabIndex={0} role="region" aria-label="横向滚动浏览书架">
        {reading.books.map((book) => (
          <Book key={book.id} book={book} />
        ))}
      </div>
    </section>
  );
}
