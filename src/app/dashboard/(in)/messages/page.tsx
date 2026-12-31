import Link from 'next/link';
import { MessageList } from '@/components/dashboard/message-list';
import { Pager } from '@/components/dashboard/pager';
import { Card, Empty, PageTitle } from '@/components/dashboard/ui';
import { adminPath } from '@/lib/dashboard/address';
import { load } from '@/lib/dashboard/api';
import { statusLabels } from '@/lib/dashboard/labels';
import type { Counts, Message, MessageStatus } from '@/lib/dashboard/types';

export const metadata = { title: 'Messages' };

const statuses = Object.keys(statusLabels) as MessageStatus[];

export default async function MessagesPage({ searchParams }: PageProps<'/dashboard/messages'>) {
  const search = await searchParams;
  const status = statuses.find((name) => name === search.status);
  const page = Math.max(1, Math.trunc(Number(search.page)) || 1);
  const { rows, more, counts } = await load<{ rows: Message[]; more: boolean; counts: Counts }>(`/messages?status=${status ?? ''}&page=${page}`);
  const base = `/${adminPath}/messages`;
  const link = (name?: string, number = 1) => `${base}?${new URLSearchParams({ ...(name && { status: name }), ...(number > 1 && { page: String(number) }) })}`.replace(/\?$/, '');
  const all = counts.new + counts.open + counts.won + counts.closed;

  return (
    <div className="grid gap-7">
      <PageTitle title="Messages" text="Everything people send with the contact form. It is encrypted in the database." />
      <Card>
        <ul className="-mt-1 mb-3 flex flex-wrap gap-2">
          {[undefined, ...statuses].map((name) => (
            <li key={name ?? 'all'}>
              <Link href={link(name)} aria-current={status === name ? 'page' : undefined} className={`inline-flex min-h-10 items-center gap-2 rounded-full px-4 font-semibold transition-colors ${status === name ? 'bg-ink text-white' : 'bg-mist hover:bg-lilac'}`}>
                {name ? statusLabels[name] : 'All'}
                <span className={status === name ? 'text-haze' : 'text-slate'}>{name ? counts[name] : all}</span>
              </Link>
            </li>
          ))}
        </ul>
        {rows.length > 0 ? <MessageList rows={rows} home={`/${adminPath}`} /> : <Empty title="Nothing here">{status ? 'No message has this status now.' : 'When someone fills in the contact form, it shows up here.'}</Empty>}
        <Pager page={page} more={more} href={(number) => link(status, number)} />
      </Card>
    </div>
  );
}
