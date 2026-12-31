import Link from 'next/link';
import { serviceName, statusLabels, statusTones } from '@/lib/dashboard/labels';
import type { Message } from '@/lib/dashboard/types';
import { Tag } from './ui';
import { When } from './when';

export function MessageList({ rows, home }: { rows: Message[]; home: string }) {
  return (
    <ul className="-mx-2 divide-y divide-ink/10">
      {rows.map((row) => (
        <li key={row.id}>
          <Link href={`${home}/messages/${row.id}`} className="grid gap-x-5 gap-y-1 rounded-2xl px-2 py-4 transition-colors hover:bg-mist sm:grid-cols-[13rem_1fr_auto] sm:items-center sm:px-3">
            <span className="min-w-0">
              <span className={`flex items-center gap-2 text-lg leading-tight ${row.read ? '' : 'font-bold'}`}>
                {!row.read && (
                  <span className="size-2.5 shrink-0 rounded-full bg-coral">
                    <span className="sr-only">Not read</span>
                  </span>
                )}
                <span className="truncate">{row.name}</span>
              </span>
              <span className="text-slate">
                <When at={row.createdAt} />
              </span>
            </span>
            <span className="min-w-0 leading-snug text-slate">
              <span className="block font-semibold text-ink">{serviceName(row.service)}</span>
              <span className="line-clamp-1">{row.message ?? 'No message, only contact details.'}</span>
            </span>
            <span className="max-sm:mt-1">
              <Tag tone={statusTones[row.status]}>{statusLabels[row.status]}</Tag>
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
