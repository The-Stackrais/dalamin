'use client';

import Image from 'next/image';
import { useEffect, useRef } from 'react';
import type { ContactLink } from '@/lib/contact-links';
import type { NavItem } from '@/lib/navigation';
import { OtherLanguage } from './language-switch';
import { Link } from './link';

const row = 'flex min-h-15 items-center justify-between gap-4 rounded-2xl px-4 font-display text-2xl leading-tight font-bold tracking-tight hover:bg-mist';

type Props = { items: NavItem[]; words: { mobile: string; menu: string; open: string; close: string; logo: string }; /** The words on the button. */ contact: string; ways: ContactLink[] };

/** The menu on phones and tablets. It slides in from the side, over the page. */
export function MobileMenu({ items, words, contact, ways }: Props) {
  const ref = useRef<HTMLDialogElement>(null);
  const close = () => ref.current?.close();

  // Wide screens have their own menu, so this one must not stay open after turning a tablet.
  useEffect(() => {
    const wide = window.matchMedia('(min-width: 64rem)');
    const leave = () => wide.matches && ref.current?.close();
    wide.addEventListener('change', leave);
    return () => wide.removeEventListener('change', leave);
  }, []);

  return (
    <div className="lg:hidden">
      <button type="button" aria-haspopup="dialog" onClick={() => ref.current?.showModal()} className="grid size-12 place-items-center rounded-full hover:bg-violet/10">
        <span className="sr-only">{words.open}</span>
        <svg viewBox="0 0 24 24" aria-hidden="true" className="size-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
          <path d="M4 8h16M4 16h16" />
        </svg>
      </button>

      <dialog ref={ref} aria-label={words.menu} data-lenis-prevent onClick={(event) => event.target === event.currentTarget && close()} className="drawer">
        <div className="flex min-h-full flex-col p-4 sm:p-6">
          <div className="flex items-center justify-between ps-4">
            <Link href="/" onClick={close} className="rounded-md">
              <Image src="/brand/logo.svg" alt={words.logo} width={160} height={32} className="h-8 w-auto" />
            </Link>
            <button type="button" onClick={close} className="grid size-12 place-items-center rounded-full bg-mist hover:bg-lilac">
              <span className="sr-only">{words.close}</span>
              <svg viewBox="0 0 24 24" aria-hidden="true" className="size-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <path d="M6 6l12 12M18 6L6 18" />
              </svg>
            </button>
          </div>

          <nav aria-label={words.mobile} className="mt-6">
            <ul className="space-y-1">
              {items.map((item) => (
                <li key={item.href}>
                  {item.children ? (
                    <details name="mobile-menu" className="group">
                      <summary className={`${row} cursor-pointer list-none [&::-webkit-details-marker]:hidden`}>
                        {item.label}
                        <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="size-6 text-violet transition-transform group-open:rotate-180">
                          <path d="M6 9l6 6 6-6" />
                        </svg>
                      </summary>
                      <ul className="ms-4 mb-3 border-s-2 border-line ps-2">
                        {[{ label: item.all ?? item.label, href: item.href }, ...item.children].map((child, index) => (
                          <li key={child.href}>
                            <Link href={child.href} onClick={close} className={`flex min-h-12 items-center rounded-xl px-3 py-2 text-lg leading-tight hover:bg-mist ${index === 0 ? 'font-semibold text-violet-dark' : 'text-slate'}`}>
                              {child.label}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </details>
                  ) : (
                    <Link href={item.href} onClick={close} className={row}>
                      {item.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </nav>

          <div className="mt-auto space-y-4 pt-8">
            {ways.length > 0 && (
              <ul className="px-4 text-lg">
                {ways.map((link) => (
                  <li key={link.label}>
                    <a href={link.href} className="flex min-h-11 items-center font-semibold text-violet-dark">
                      {link.text}
                    </a>
                  </li>
                ))}
              </ul>
            )}
            <Link href="/contact" onClick={close} className="flex min-h-15 items-center justify-center rounded-full bg-violet text-lg font-semibold text-white hover:bg-violet-dark">
              {contact}
            </Link>
            <OtherLanguage className="mx-auto" />
          </div>
        </div>
      </dialog>
    </div>
  );
}
