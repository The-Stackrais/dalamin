'use client';

import { useState, type FormEvent } from 'react';
import { changeUser, inviteUser, removeUser, resetUser } from '@/app/dashboard/actions';
import { explain } from '@/lib/dashboard/explain';
import type { Person, Role } from '@/lib/dashboard/types';
import { SureButton, useAct } from './act';
import { Btn, Field, Problem } from './ui';

/** The link is shown once. The database only keeps its hash. */
function InviteLink({ home, token, name }: { home: string; token: string; name: string }) {
  const [copied, setCopied] = useState(false);
  const link = `${window.location.origin}${home}/invite#${token}`;
  return (
    <div role="status" className="w-full rounded-2xl bg-leaf p-4">
      <p className="font-semibold">Send this link to {name}, only to them. You will not see it again.</p>
      <div className="mt-3 flex flex-wrap items-center gap-3">
        <input readOnly value={link} aria-label="Invite link" onFocus={(event) => event.currentTarget.select()} className="min-w-0 flex-1 basis-60 rounded-xl bg-white px-3 py-2 font-mono text-sm" />
        <Btn small onClick={() => navigator.clipboard.writeText(link).then(() => setCopied(true))}>
          {copied ? 'Copied' : 'Copy the link'}
        </Btn>
      </div>
    </div>
  );
}

export function InvitePerson({ home }: { home: string }) {
  const { run, busy, problem, fields } = useAct();
  const [made, setMade] = useState<{ token: string; name: string } | null>(null);

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const element = event.currentTarget;
    const form = new FormData(element);
    const name = String(form.get('name'));
    setMade(null);
    run(
      () => inviteUser({ name, email: String(form.get('email')), role: String(form.get('role')) as Role }),
      ({ invite }) => {
        setMade({ token: invite, name });
        element.reset();
      },
    );
  };

  return (
    <div className="grid gap-5">
      <form onSubmit={submit} className="grid items-start gap-5 md:grid-cols-[1fr_1fr_11rem]">
        <Field label="Name" name="name" error={fields.name}>
          {(field) => <input {...field} required maxLength={80} autoComplete="off" />}
        </Field>
        <Field label="Email" name="email" error={fields.email}>
          {(field) => <input {...field} type="email" required maxLength={254} autoComplete="off" />}
        </Field>
        <Field label="Role" name="role" error={fields.role}>
          {(field) => (
            <select {...field} defaultValue="editor">
              <option value="editor">Editor</option>
              <option value="owner">Owner</option>
            </select>
          )}
        </Field>
        <Btn type="submit" busy={busy} className="w-fit">
          Make an invite
        </Btn>
      </form>
      {problem && !problem.fields && <Problem>{explain(problem)}</Problem>}
      {made && <InviteLink home={home} token={made.token} name={made.name} />}
    </div>
  );
}

export function PersonTools({ person, home }: { person: Person; home: string }) {
  const { run, busy, problem } = useAct();
  const [token, setToken] = useState<string | null>(null);
  const other: Role = person.role === 'owner' ? 'editor' : 'owner';

  return (
    <>
      <div className="flex flex-wrap items-center gap-2">
        <Btn look="line" small busy={busy} onClick={() => run(() => changeUser(person.id, { role: other }))}>
          Make {other}
        </Btn>
        <Btn look="line" small busy={busy} onClick={() => run(() => changeUser(person.id, { blocked: !person.blocked }))}>
          {person.blocked ? 'Unblock' : 'Block'}
        </Btn>
        <SureButton sure="Yes, cut the old access" busy={busy} onSure={() => run(() => resetUser(person.id), ({ invite }) => setToken(invite))}>
          New access link
        </SureButton>
        <SureButton sure="Yes, remove" busy={busy} onSure={() => run(() => removeUser(person.id))}>
          Remove
        </SureButton>
      </div>
      {problem && <Problem>{explain(problem)}</Problem>}
      {token && <InviteLink home={home} token={token} name={person.name} />}
    </>
  );
}
