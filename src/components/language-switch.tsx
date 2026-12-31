'use client';

import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { useId, useRef, useState } from 'react';
import { languageInfo, localPath, plainPath, type Language } from '@/lib/language';
import { useLanguage } from './link';

/** The flag of the other language. It opens this same page in it: a normal link, because the whole page turns around. */
export function OtherLanguage({ className = '' }: { className?: string }) {
  const other: Language = useLanguage() === 'ar' ? 'en' : 'ar';
  const { tag, name } = languageInfo[other];
  return (
    <a href={localPath(other, plainPath(usePathname()))} hrefLang={tag} lang={tag} title={name} className={`group/flag grid h-11 w-11 place-items-center rounded-lg ${className}`}>
      <Flag language={other} className="transition-transform duration-200 group-hover/flag:scale-115" />
      <span className="sr-only">{name}</span>
    </a>
  );
}

/** The flag of this page's language. The other one drops down below it. */
export function LanguageMenu({ label, className = '' }: { label: string; className?: string }) {
  const [open, setOpen] = useState(false);
  const button = useRef<HTMLButtonElement>(null);
  const panel = useId();
  const current = useLanguage();
  return (
    <div
      className={`relative ${className}`}
      onPointerEnter={(event) => event.pointerType === 'mouse' && setOpen(true)}
      onPointerLeave={(event) => event.pointerType === 'mouse' && setOpen(false)}
      onBlur={(event) => !event.currentTarget.contains(event.relatedTarget) && setOpen(false)}
      onKeyDown={(event) => {
        if (event.key !== 'Escape' || !open) return;
        setOpen(false);
        button.current?.focus();
      }}
    >
      <button
        ref={button}
        type="button"
        aria-expanded={open}
        aria-controls={panel}
        // A mouse has opened it already by pointing at it, so its click does not close it again.
        onClick={(event) => setOpen((event.nativeEvent as PointerEvent).pointerType === 'mouse' ? true : !open)}
        className="flex min-h-11 items-center gap-1 rounded-lg px-2"
      >
        <Flag language={current} />
        <span className="sr-only">
          {label}: {languageInfo[current].name}
        </span>
        <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className={`size-3.5 text-slate transition-transform ${open ? 'rotate-180' : ''}`}>
          <path d="M6 9l6 6 6-6" />
        </svg>
      </button>
      {/* The padding keeps the panel open while the mouse crosses the gap. */}
      <div id={panel} hidden={!open} className="absolute start-1/2 top-full -translate-x-1/2 pt-3 rtl:translate-x-1/2">
        <OtherLanguage className="rounded-xl bg-white shadow-[0_1rem_2rem_-0.75rem_rgb(23_13_56/0.4)] ring-1 ring-ink/8" />
      </div>
    </div>
  );
}

/** Always the whole flag, never cropped or mirrored: the Saudi one carries sacred words. */
function Flag({ language, className = '' }: { language: Language; className?: string }) {
  return <Image src={`/brand/flags/${language}.svg`} alt="" loading="eager" width={24} height={18} className={`h-4.5 w-6 shrink-0 rounded-[0.2rem] shadow-[0_0_0_1px_rgb(23_13_56/0.12)] ${className}`} />;
}
