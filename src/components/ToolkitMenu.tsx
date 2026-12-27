'use client';

import { useState, useRef, useEffect } from 'react';

import Image from 'next/image';
import { projects } from '@/data/projects';

interface ToolkitOption {
  icon: string;
  label: string;
  url: string;
  description: string;
}

const toolkitOptions: ToolkitOption[] = [
  {
    label: 'Wallet',
    url: 'https://wallet.liuyang19900520.com/',
    description: 'Personal finance tracker',
    icon: '/wallet-icon.svg',
  },
  ...projects.flatMap(({ title, externalUrl, toolkitLabel, iconImage }) =>
    externalUrl && toolkitLabel && iconImage
      ? [{ label: title, url: externalUrl, description: toolkitLabel, icon: iconImage }]
      : []
  ),
];

export default function ToolkitMenu() {
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  // Close menu when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div className="relative" ref={menuRef}>
      <button
        onKeyDown={(event) => {
          if (event.key === 'Escape') setIsOpen(false);
        }}
        aria-expanded={isOpen}
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-1"
      >
        <span>Toolkit</span>
        <svg
          className={`w-4 h-4 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-2 w-64 max-w-[calc(100vw-3rem)] rounded-xl border border-black/[.08] dark:border-white/[.145] bg-white/80 dark:bg-[#0c182b] backdrop-blur-xl shadow-2xl z-50 overflow-hidden animate-in fade-in zoom-in duration-200 origin-top-left">
          <div className="py-2">
            {toolkitOptions.map((option) => (
              <a
                key={option.url}
                href={option.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 px-4 py-3 text-sm hover:bg-black/5 dark:hover:bg-white/5 transition-colors group"
                onClick={() => setIsOpen(false)}
              >
                <Image
                  src={option.icon}
                  alt=""
                  width={32}
                  height={32}
                  className="shrink-0 rounded-lg"
                />
                <div className="flex flex-col">
                  <span className="font-medium">{option.label}</span>
                  <span className="text-xs text-gray-500 dark:text-[#94a9bd]">
                    {option.description}
                  </span>
                </div>
              </a>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
