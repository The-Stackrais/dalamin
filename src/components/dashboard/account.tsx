'use client';

import { useState, type FormEvent } from 'react';
import { changePassword, endSession, newRecoveryCodes } from '@/app/dashboard/actions';
import { explain } from '@/lib/dashboard/explain';
import { useAct } from './act';
import { RecoveryCodes } from './recovery-codes';
import { Btn, Field, Problem } from './ui';

export function EndSession({ id }: { id: string }) {
  const { run, busy, problem } = useAct();
  return (
    <>
      <Btn look="line" small busy={busy} onClick={() => run(() => endSession(id))}>
        Sign out there
      </Btn>
      {problem && <Problem>{explain(problem)}</Problem>}
    </>
  );
}

export function PasswordForm() {
  const { run, busy, problem, setProblem, fields } = useAct();
  const [done, setDone] = useState(false);

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const element = event.currentTarget;
    const form = new FormData(element);
    const password = String(form.get('password'));
    setDone(false);
    if (password !== form.get('again')) return setProblem({ ok: false, error: 'invalid', fields: { again: 'The two passwords are different.' } });
    run(
      () => changePassword({ current: String(form.get('current')), password }),
      () => {
        element.reset();
        setDone(true);
      },
    );
  };

  return (
    <form onSubmit={submit} className="grid max-w-md gap-5">
      <Field label="Password now" name="current" error={fields.current}>
        {(field) => <input {...field} type="password" required maxLength={200} autoComplete="current-password" />}
      </Field>
      <Field label="New password" name="password" hint="At least 12 characters." error={fields.password}>
        {(field) => <input {...field} type="password" required minLength={12} maxLength={128} autoComplete="new-password" />}
      </Field>
      <Field label="Type it again" name="again" error={fields.again}>
        {(field) => <input {...field} type="password" required maxLength={128} autoComplete="new-password" />}
      </Field>
      {problem && !problem.fields && <Problem>{explain(problem)}</Problem>}
      <div className="flex items-center gap-4">
        <Btn type="submit" busy={busy}>
          Change it
        </Btn>
        <p role="status" className="font-semibold text-violet-dark">
          {done && 'Your password is new.'}
        </p>
      </div>
    </form>
  );
}

export function NewCodes() {
  const { run, busy, problem } = useAct();
  const [codes, setCodes] = useState<string[] | null>(null);
  return (
    <div className="grid max-w-lg gap-4">
      {codes && <RecoveryCodes codes={codes} />}
      {problem && <Problem>{explain(problem)}</Problem>}
      {!codes && (
        <Btn look="line" busy={busy} className="w-fit" onClick={() => run(newRecoveryCodes, (result) => setCodes(result.codes))}>
          Make new codes
        </Btn>
      )}
    </div>
  );
}
