import { InvitePerson, PersonTools } from '@/components/dashboard/people';
import { Card, PageTitle, Tag } from '@/components/dashboard/ui';
import { When } from '@/components/dashboard/when';
import { adminPath } from '@/lib/dashboard/address';
import { getMe, load } from '@/lib/dashboard/api';
import type { Person } from '@/lib/dashboard/types';

export const metadata = { title: 'People' };

export default async function PeoplePage() {
  const [me, { users }] = await Promise.all([getMe(), load<{ users: Person[] }>('/users')]);
  return (
    <div className="grid gap-7">
      <PageTitle title="People" text="Owners can do everything. Editors work with messages and projects, and never see this page." />
      <Card title="Invite someone" text="You get a link for them. It works once, for 48 hours. They choose their own password and connect their own phone.">
        <InvitePerson home={`/${adminPath}`} />
      </Card>
      <ul className="grid gap-3">
        {users.map((person) => (
          <li key={person.id} className="flex flex-wrap items-center justify-between gap-x-6 gap-y-4 rounded-3xl bg-white p-5 ring-1 ring-ink/8 sm:p-6">
            <div className="min-w-0">
              <h2 className="text-2xl leading-tight">
                {person.name} {person.id === me.id && <span className="text-slate">(you)</span>}
              </h2>
              <p className="break-words text-slate">{person.email}</p>
              <p className="mt-2 flex flex-wrap items-center gap-2 text-slate">
                <Tag tone={person.role === 'owner' ? 'violet' : 'lilac'}>{person.role === 'owner' ? 'Owner' : 'Editor'}</Tag>
                {person.blocked && <Tag tone="peach">Blocked</Tag>}
                <span className="text-sm">
                  {person.ready ? (
                    person.lastLoginAt && (
                      <>
                        Last here <When at={person.lastLoginAt} />
                      </>
                    )
                  ) : person.inviteUntil && new Date(person.inviteUntil) > new Date() ? (
                    <>
                      Invited, link works until <When at={person.inviteUntil} />
                    </>
                  ) : (
                    'The invite is over. Make a new link.'
                  )}
                </span>
              </p>
            </div>
            {person.id !== me.id && <PersonTools person={person} home={`/${adminPath}`} />}
          </li>
        ))}
      </ul>
    </div>
  );
}
