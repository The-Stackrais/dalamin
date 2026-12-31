'use client';

import { useRouter } from 'next/navigation';
import { useState, type FormEvent } from 'react';
import { deleteMessage, sendReply, setStatus } from '@/app/dashboard/actions';
import { explain } from '@/lib/dashboard/explain';
import type { MessageStatus } from '@/lib/dashboard/types';
import { SureButton, useAct } from './act';
import { Btn, Field, Problem } from './ui';

const statuses: [MessageStatus, string][] = [
  ['new', 'New'],
  ['open', 'In talks'],
  ['won', 'Won'],
  ['closed', 'Closed'],
];

export function MessageTools({ id, status, list }: { id: string; status: MessageStatus; list: string }) {
  const { run, busy, problem } = useAct();
  const router = useRouter();
  return (
    <div className="flex flex-wrap items-center gap-3">
      <label className="flex items-center gap-2 font-semibold">
        Status
        <select value={status} disabled={busy} onChange={(event) => run(() => setStatus(id, event.target.value as MessageStatus))} className="min-h-10 rounded-full bg-white px-4 ring-1 ring-ink/25 ring-inset">
          {statuses.map(([value, label]) => (
            <option key={value} value={value}>
              {label}
            </option>
          ))}
        </select>
      </label>
      <SureButton sure="Yes, delete it" busy={busy} onSure={() => run(() => deleteMessage(id), () => router.replace(list))}>
        Delete
      </SureButton>
      {problem && <Problem>{explain(problem)}</Problem>}
    </div>
  );
}

/** Answers by email, or keeps a note that only the team can see. */
export function ReplyForm({ id, name, email, canEmail }: { id: string; name: string; email: string; canEmail: boolean }) {
  const [kind, setKind] = useState<'email' | 'note'>(canEmail ? 'email' : 'note');
  const [text, setText] = useState('');
  const { run, busy, problem, fields } = useAct();

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    run(
      () => sendReply(id, { kind, text }),
      () => setText(''),
    );
  };

  return (
    <form onSubmit={submit} className="rounded-3xl bg-white p-5 ring-1 ring-ink/8 sm:p-7">
      <fieldset className="flex w-fit gap-1 rounded-full bg-mist p-1">
        <legend className="sr-only">What do you want to write?</legend>
        {(
          [
            ['email', 'Answer by email'],
            ['note', 'Note for the team'],
          ] as const
        ).map(([value, label]) => (
          <label key={value} className="flex min-h-10 cursor-pointer items-center rounded-full px-4 font-semibold transition-colors has-checked:bg-ink has-checked:text-white has-focus-visible:outline-3 has-focus-visible:outline-violet">
            <input type="radio" name="kind" value={value} checked={kind === value} onChange={() => setKind(value)} className="sr-only" />
            {label}
          </label>
        ))}
      </fieldset>

      {kind === 'email' && !canEmail ? (
        <div className="mt-5 rounded-2xl bg-peach p-4 leading-relaxed">
          <p className="font-semibold">Email is not set up yet.</p>
          <p>Add the SMTP lines in backend/.env to answer from here. Until then you can answer from your own mailbox.</p>
          <a href={`mailto:${email}?subject=${encodeURIComponent('Your note to Dalamin')}&body=${encodeURIComponent(`Hi ${name.split(' ')[0]},\n\n`)}`} className="mt-2 inline-block font-semibold underline underline-offset-4">
            Write to {email}
          </a>
        </div>
      ) : (
        <>
          <Field label={kind === 'email' ? `To ${email}` : 'Your note'} name="text" hint={kind === 'note' ? `${name} never sees this.` : 'Their message is added below yours. When they answer, it arrives in your mailbox.'} error={fields.text} className="mt-5">
            {(field) => <textarea {...field} required rows={7} maxLength={10_000} value={text} onChange={(event) => setText(event.target.value)} placeholder={kind === 'email' ? `Hi ${name.split(' ')[0]},` : ''} />}
          </Field>
          {problem && !problem.fields && (
            <div className="mt-4">
              <Problem>{explain(problem)}</Problem>
            </div>
          )}
          <Btn type="submit" busy={busy} className="mt-4">
            {busy ? 'One moment…' : kind === 'email' ? 'Send the email' : 'Save the note'}
          </Btn>
        </>
      )}
    </form>
  );
}
