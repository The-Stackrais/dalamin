import Link from 'next/link';
import { MessageList } from '@/components/dashboard/message-list';
import { Card, Empty, PageTitle, pill } from '@/components/dashboard/ui';
import { adminPath } from '@/lib/dashboard/address';
import { getMe, load } from '@/lib/dashboard/api';
import type { Counts, Message } from '@/lib/dashboard/types';

type Overview = { counts: Counts; latest: Message[]; projects: { live: number; drafts: number } };

export default async function OverviewPage() {
  const [me, { counts, latest, projects }] = await Promise.all([getMe(), load<Overview>('/overview')]);
  const home = `/${adminPath}`;
  const facts = [
    { label: 'Not read', value: counts.unread, href: `${home}/messages?status=new` },
    { label: 'In talks', value: counts.open, href: `${home}/messages?status=open` },
    { label: 'Won', value: counts.won, href: `${home}/messages?status=won` },
    { label: 'Projects live', value: projects.live, href: `${home}/projects` },
  ];

  return (
    <div className="grid gap-8">
      <PageTitle
        title={
          <>
            Hi, <span className="voice text-violet">{me.name.split(' ')[0]}</span>
          </>
        }
        text={counts.unread === 0 ? 'Every message has been read.' : `${counts.unread} ${counts.unread === 1 ? 'message is' : 'messages are'} waiting for you.`}
      >
        <Link href={`${home}/projects/new`} className={pill()}>
          Add a project
        </Link>
      </PageTitle>

      <ul className="grid grid-cols-2 gap-3 sm:gap-4 xl:grid-cols-4">
        {facts.map((fact) => (
          <li key={fact.label}>
            <Link href={fact.href} className="block rounded-3xl bg-white p-5 ring-1 ring-ink/8 transition-shadow hover:ring-2 hover:ring-violet sm:p-6">
              <span className="block font-display text-5xl leading-none font-bold tracking-tight">{fact.value}</span>
              <span className="mt-2 block text-slate">{fact.label}</span>
            </Link>
          </li>
        ))}
      </ul>

      <Card title="Latest messages">
        {latest.length > 0 ? <MessageList rows={latest} home={home} /> : <Empty title="No messages yet">When someone fills in the contact form, it shows up here.</Empty>}
      </Card>
      {me.role === 'owner' && (
        <p className="text-slate lg:hidden">
          <Link href={`${home}/activity`} className="font-semibold text-violet-dark underline underline-offset-4">
            See who did what
          </Link>
        </p>
      )}
    </div>
  );
}
