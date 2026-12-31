'use client';

import { usePathname } from 'next/navigation';
import { useId, useState, type FocusEvent, type KeyboardEvent } from 'react';
import { plainPath } from '@/lib/language';
import type { NavItem } from '@/lib/navigation';
import { Link } from './link';

/** The menu on wide screens. An item with children opens a small panel on hover or with its arrow button. */
export function MainNav({ items, label, openPart }: { items: NavItem[]; label: string; openPart: string }) {
  const page = plainPath(usePathname());
  return (
    <nav aria-label={label} className="hidden lg:block">
      <ul className="flex items-center xl:gap-1">
        {items.map((item) => (
          <MenuItem key={item.href} item={item} page={page} openPart={openPart} />
        ))}
      </ul>
    </nav>
  );
}

function MenuItem({ item, page, openPart }: { item: NavItem; page: string; openPart: string }) {
  const [open, setOpen] = useState(false);
  const panel = useId();
  const here = page === item.href || page.startsWith(`${item.href}/`);
  const link = `block rounded-full py-2 whitespace-nowrap transition-colors hover:bg-violet/10 hover:text-violet-dark ${here ? 'font-semibold text-violet-dark' : ''}`;

  if (!item.children) {
    return (
      <li>
        <Link href={item.href} aria-current={page === item.href ? 'page' : undefined} className={`px-3 xl:px-4 ${link}`}>
          {item.label}
        </Link>
      </li>
    );
  }

  const leave = (event: FocusEvent<HTMLLIElement>) => {
    if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
  };
  const escape = (event: KeyboardEvent<HTMLLIElement>) => {
    if (event.key !== 'Escape' || !open) return;
    setOpen(false);
    event.currentTarget.querySelector('button')?.focus();
  };

  return (
    <li
      className="relative flex items-center"
      onPointerEnter={(event) => event.pointerType === 'mouse' && setOpen(true)}
      onPointerLeave={(event) => event.pointerType === 'mouse' && setOpen(false)}
      onBlur={leave}
      onKeyDown={escape}
    >
      <Link href={item.href} aria-current={page === item.href ? 'page' : undefined} onClick={() => setOpen(false)} className={`ps-3 pe-8 xl:ps-4 xl:pe-9 ${link}`}>
        {item.label}
      </Link>
      <button
        type="button"
        aria-expanded={open}
        aria-controls={panel}
        onClick={(event) => setOpen(event.detail === 0 ? !open : true)}
        className="absolute end-1 grid size-8 place-items-center rounded-full"
      >
        <span className="sr-only">{openPart} {item.label}</span>
        <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className={`size-4 transition-transform ${open ? 'rotate-180' : ''}`}>
          <path d="M6 9l6 6 6-6" />
        </svg>
      </button>
      {/* The padding keeps the panel open while the mouse crosses the gap. */}
      <div id={panel} hidden={!open} className="absolute start-[-8rem] top-full w-[40rem] pt-5">
        <ul className="grid grid-cols-2 gap-1 rounded-3xl bg-white p-3 shadow-[0_2rem_4rem_-1.5rem_rgb(23_13_56/0.45)] ring-1 ring-ink/8">
          {item.children.map((child) => (
            <li key={child.href}>
              <Link href={child.href} aria-current={page === child.href ? 'page' : undefined} onClick={() => setOpen(false)} className="block rounded-2xl px-5 py-4 transition-colors hover:bg-mist aria-[current=page]:bg-mist">
                <span className="block font-display text-xl leading-tight font-bold tracking-tight">{child.label}</span>
                <span className="mt-1 block text-slate">{child.note}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </li>
  );
}
