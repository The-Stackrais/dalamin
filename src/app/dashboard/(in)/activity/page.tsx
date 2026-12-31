import { Pager } from '@/components/dashboard/pager';
import { Card, Empty, PageTitle, Tag } from '@/components/dashboard/ui';
import { When } from '@/components/dashboard/when';
import { adminPath } from '@/lib/dashboard/address';
import { load } from '@/lib/dashboard/api';
import type { ActivityRow } from '@/lib/dashboard/types';

export const metadata = { title: 'Activity' };

const words: Record<string, string> = {
  login: 'Signed in',
  'login.refused': 'Login refused',
  logout: 'Signed out',
  'invite.accepted': 'Set up the account',
  'session.stolen': 'Session stopped',
  'session.ended': 'Session stopped',
  'password.changed': 'Changed the password',
  'codes.renewed': 'Made new recovery codes',
  'message.answered': 'Answered a message',
  'message.note': 'Left a note',
  'message.deleted': 'Deleted a message',
  'project.added': 'Added a project',
  'project.saved': 'Saved a draft',
  'project.published': 'Saved a live project',
  'project.deleted': 'Removed a project',
  'user.invited': 'Invited someone',
  'user.changed': 'Changed a person',
  'user.reset': 'Made a new access link',
  'user.deleted': 'Removed a person',
  'owner.link': 'Made an owner link',
};
const warnings = new Set(['login.refused', 'session.stolen', 'session.ended']);

export default async function ActivityPage({ searchParams }: PageProps<'/dashboard/activity'>) {
  const page = Math.max(1, Math.trunc(Number((await searchParams).page)) || 1);
  const { rows, more } = await load<{ rows: ActivityRow[]; more: boolean }>(`/activity?page=${page}`);
  return (
    <div className="grid gap-7">
      <PageTitle title="Activity" text="Who did what, and from where. Kept for one year. If you see refused logins you do not know, change the dashboard address." />
      <Card>
        {rows.length > 0 ? (
          <ul className="-my-2 divide-y divide-ink/10">
            {rows.map((row) => (
              <li key={row.id} className="grid gap-x-6 gap-y-1 py-3.5 sm:grid-cols-[14rem_1fr_auto] sm:items-baseline">
                <span className="font-semibold">{row.who}</span>
                <span className="min-w-0 break-words">
                  {warnings.has(row.action) ? <Tag tone="peach">{words[row.action]}</Tag> : (words[row.action] ?? row.action)}
                  {row.about && <span className="text-slate"> {row.about}</span>}
                </span>
                <span className="text-sm text-slate sm:text-end">
                  <When at={row.at} />
                  {row.ip && `, ${row.ip}`}
                </span>
              </li>
            ))}
          </ul>
        ) : (
          <Empty title="Nothing yet" />
        )}
        <Pager page={page} more={more} href={(number) => `/${adminPath}/activity${number > 1 ? `?page=${number}` : ''}`} />
      </Card>
    </div>
  );
}
