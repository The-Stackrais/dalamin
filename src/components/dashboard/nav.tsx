'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Icon, type IconName } from './icons';

type Item = { label: string; path: string; icon: IconName; owner?: boolean; wide?: boolean };

const items: Item[] = [
  { label: 'Home', path: '', icon: 'home' },
  { label: 'Messages', path: '/messages', icon: 'messages' },
  { label: 'Projects', path: '/projects', icon: 'projects' },
  { label: 'People', path: '/people', icon: 'people', owner: true },
  { label: 'Activity', path: '/activity', icon: 'activity', owner: true, wide: true },
  { label: 'Account', path: '/account', icon: 'account' },
];

/** A list on the side of wide screens, a bar at the bottom of phones and tablets. */
export function DashboardNav({ home, unread, owner }: { home: string; unread: number; owner: boolean }) {
  const page = usePathname();
  return (
    <nav aria-label="Dashboard" className="max-lg:fixed max-lg:inset-x-0 max-lg:bottom-0 max-lg:z-20 max-lg:border-t max-lg:border-white/15 max-lg:bg-ink max-lg:pb-[env(safe-area-inset-bottom)] lg:mt-10">
      <ul className="mx-auto flex max-w-xl justify-around gap-1 px-1 py-1.5 lg:flex-col lg:p-0">
        {items
          .filter((item) => owner || !item.owner)
          .map((item) => {
            const href = `${home}${item.path}`;
            const here = item.path === '' ? page === home : page === href || page.startsWith(`${href}/`);
            const badge = item.path === '/messages' && unread > 0;
            return (
              <li key={item.label} className={`flex-1 lg:flex-none ${item.wide ? 'max-lg:hidden' : ''}`}>
                <Link
                  href={href}
                  aria-current={here ? 'page' : undefined}
                  className={`relative flex flex-col items-center gap-0.5 rounded-2xl px-1 py-1.5 text-xs font-semibold transition-colors lg:flex-row lg:gap-3 lg:px-4 lg:py-3 lg:text-base ${here ? 'bg-violet text-white' : 'text-haze hover:bg-white/10 hover:text-white'}`}
                >
                  <Icon name={item.icon} className="size-6 shrink-0" />
                  {item.label}
                  {badge && (
                    <span className="rounded-full bg-coral px-1.5 text-xs leading-5 font-bold text-ink max-lg:absolute max-lg:start-[calc(50%+0.4rem)] max-lg:top-0.5 lg:ms-auto lg:px-2">
                      {unread > 99 ? '99+' : unread}
                      <span className="sr-only"> not read</span>
                    </span>
                  )}
                </Link>
              </li>
            );
          })}
      </ul>
    </nav>
  );
}
