import { EndSession, NewCodes, PasswordForm } from '@/components/dashboard/account';
import { Card, PageTitle, Tag } from '@/components/dashboard/ui';
import { When } from '@/components/dashboard/when';
import { getMe, load } from '@/lib/dashboard/api';
import type { Device } from '@/lib/dashboard/types';

export const metadata = { title: 'Account' };

/** "Chrome on Windows" out of the long text browsers send. */
function deviceName(text: string) {
  const browser = /Edg\//.test(text) ? 'Edge' : /OPR\//.test(text) ? 'Opera' : /Firefox\//.test(text) ? 'Firefox' : /Chrome\//.test(text) ? 'Chrome' : /Safari\//.test(text) ? 'Safari' : 'A browser';
  const system = /iPhone|iPad/.test(text) ? 'iPhone or iPad' : /Android/.test(text) ? 'Android' : /Windows/.test(text) ? 'Windows' : /Mac OS/.test(text) ? 'Mac' : /Linux/.test(text) ? 'Linux' : 'an unknown device';
  return `${browser} on ${system}`;
}

export default async function AccountPage() {
  const [me, { sessions, codesLeft }] = await Promise.all([getMe(), load<{ sessions: Device[]; codesLeft: number }>('/account')]);
  return (
    <div className="grid gap-5">
      <PageTitle title="Account" text={`${me.name}, ${me.email}`} />
      <Card title="Where you are signed in" text="You are signed out after 30 minutes without doing anything, and after 12 hours in any case.">
        <ul className="divide-y divide-ink/10">
          {sessions.map((session) => (
            <li key={session.id} className="flex flex-wrap items-center justify-between gap-3 py-3.5">
              <span>
                <span className="block font-semibold">
                  {deviceName(session.device)} {session.current && <Tag tone="leaf">This one</Tag>}
                </span>
                <span className="text-slate">
                  {session.ip}, since <When at={session.createdAt} />
                </span>
              </span>
              {!session.current && <EndSession id={session.id} />}
            </li>
          ))}
        </ul>
      </Card>
      <Card title="Change the password" text="This signs you out everywhere else.">
        <PasswordForm />
      </Card>
      <Card title="Recovery codes" text={`${codesLeft} of 10 are left. New ones replace the old ones.`}>
        <NewCodes />
      </Card>
    </div>
  );
}
