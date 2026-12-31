'use client';

import type { FormEvent } from 'react';
import { login } from '@/app/dashboard/actions';
import { explain } from '@/lib/dashboard/explain';
import { useAct } from './act';
import { Btn, Field, Problem } from './ui';

export function LoginForm() {
  const { run, busy, problem, fields } = useAct();

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const text = (name: string) => String(form.get(name) ?? '');
    run(() => login({ email: text('email'), password: text('password'), code: text('code') }));
  };

  return (
    <form onSubmit={submit} className="grid gap-5">
      <h1 className="text-4xl leading-none">
        Welcome <span className="voice text-violet">back</span>
      </h1>
      {problem && !problem.fields && <Problem>{explain(problem)}</Problem>}
      <Field label="Email" name="email" error={fields.email}>
        {(field) => <input {...field} type="email" required autoComplete="username" maxLength={254} autoFocus />}
      </Field>
      <Field label="Password" name="password" error={fields.password}>
        {(field) => <input {...field} type="password" required autoComplete="current-password" maxLength={200} />}
      </Field>
      <Field label="Code" name="code" hint="6 digits from your authenticator app, or a recovery code." error={fields.code}>
        {(field) => <input {...field} required autoComplete="one-time-code" maxLength={20} spellCheck={false} autoCapitalize="none" />}
      </Field>
      <Btn type="submit" busy={busy} className="mt-1 w-full">
        {busy ? 'Checking…' : 'Sign in'}
      </Btn>
    </form>
  );
}
