import React, { useEffect, useRef, useState } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { Language } from '../data/portfolioData';

/** Live apps people can open from the header's hamburger menu. */
const APPS: { name: { en: string; th: string }; note: { en: string; th: string }; href: string }[] = [
  {
    name: { en: 'Anime Guess', th: 'ทายอนิเมะ' },
    note: { en: 'Thai anime quiz, solo or as a game show', th: 'เกมทายอนิเมะ เล่นคนเดียวหรือจัดเกมโชว์' },
    href: 'https://marknatdev.github.io/anime-guess/',
  },
  {
    name: { en: 'Music Queue', th: 'คิวเพลง' },
    note: { en: 'Guests scan a QR and queue YouTube songs', th: 'เพื่อนสแกน QR เลือกเพลงต่อคิว' },
    href: 'https://marknatdev.github.io/anime-guess/queue-host.html',
  },
  {
    name: { en: 'MindfulBook', th: 'MindfulBook' },
    note: { en: 'Anti-cyberbullying AI social testbed', th: 'ทดสอบ AI ป้องกันการกลั่นแกล้งออนไลน์' },
    href: 'https://marknatdev.github.io/mindfulbook',
  },
  {
    name: { en: 'StudyForge', th: 'StudyForge' },
    note: { en: 'AI exam study planner', th: 'จัดตารางเตรียมสอบด้วย AI' },
    href: 'https://study-plan-ebon.vercel.app',
  },
];

export const AppMenu: React.FC<{ lang: Language }> = ({ lang }) => {
  const [open, setOpen] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);

  // close on Escape and on a click outside
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
        button.current?.focus();
      }
    };
    const onClick = (e: MouseEvent) => {
      if (!box.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('keydown', onKey);
    document.addEventListener('mousedown', onClick);
    box.current?.querySelector('a')?.focus();
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('mousedown', onClick);
    };
  }, [open]);

  return (
    <div ref={box} className="relative">
      <button
        ref={button}
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        aria-controls="app-menu"
        aria-label={lang === 'en' ? 'Apps menu' : 'เมนูแอป'}
        className="grid h-9 w-9 place-items-center rounded-sm border border-border text-foreground transition-colors hover:border-foreground"
      >
        {open ? <X size={18} /> : <Menu size={18} />}
      </button>
      {open && (
        <nav
          id="app-menu"
          aria-label={lang === 'en' ? 'Apps' : 'แอป'}
          className="absolute right-0 top-[calc(100%+0.5rem)] z-50 w-[min(20rem,calc(100vw-2.5rem))] rounded-md border border-border bg-background p-2 font-sans text-sm shadow-xl"
        >
          <p className="px-3 pb-1 pt-2 font-mono text-xs text-muted-foreground">
            {lang === 'en' ? 'Apps' : 'แอปของผม'}
          </p>
          <ul>
            {APPS.map((a) => (
              <li key={a.href}>
                <a
                  href={a.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setOpen(false)}
                  className="group flex items-start justify-between gap-3 rounded-sm px-3 py-2.5 transition-colors hover:bg-secondary focus-visible:bg-secondary"
                >
                  <span className="flex flex-col">
                    <span className="font-medium text-foreground">{a.name[lang]}</span>
                    <span className="text-xs text-muted-foreground">{a.note[lang]}</span>
                  </span>
                  <ArrowUpRight size={16} className="mt-0.5 shrink-0 text-muted-foreground group-hover:text-accent" />
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </div>
  );
};
