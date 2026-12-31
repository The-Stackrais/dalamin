'use client';

import { useEffect, useRef, useState, type FormEvent } from 'react';
import { acceptInvite, openInvite } from '@/app/dashboard/actions';
import { explain } from '@/lib/dashboard/explain';
import { useAct } from './act';
import { RecoveryCodes } from './recovery-codes';
import { Btn, Field, pill, Problem } from './ui';

type Invite = { token: string; name: string; email: string; secret: string; qr: string };

/** The first visit: connect an authenticator app, pick a password, keep the recovery codes. */
export function InviteForm({ home }: { home: string }) {
  const [invite, setInvite] = useState<Invite | null>(null);
  const [codes, setCodes] = useState<string[] | null>(null);
  const { run, busy, problem, setProblem, fields } = useAct();
  const asked = useRef(false);

  // The token is behind the # in the address, so it never reaches a server log.
  useEffect(() => {
    if (asked.current) return;
    asked.current = true;
    const token = window.location.hash.slice(1);
    if (!token) return setProblem({ ok: false, error: 'invite_gone' });
    run(
      () => openInvite(token),
      (result) => setInvite({ ...result, token }),
    );
  }, [run, setProblem]);

  if (codes) {
    return (
      <div>
        <h1 className="text-4xl leading-none">
          Keep these <span className="voice text-violet">safe</span>
        </h1>
        <p className="mt-4 mb-5 leading-relaxed text-pretty text-slate">
          If you lose your phone, one of these codes gets you in. Each works once. You will not see them again, so save them in a password manager or print them.
        </p>
        <RecoveryCodes codes={codes} />
        <a href={home} className={`${pill()} mt-7 w-full`}>
          I saved them, open the dashboard
        </a>
      </div>
    );
  }

  if (!invite) {
    return problem ? (
      <div>
        <h1 className="mb-5 text-4xl leading-none">
          This link is <span className="voice text-violet">over</span>
        </h1>
        <Problem>{explain(problem)}</Problem>
      </div>
    ) : (
      <p role="status" className="py-10 text-center text-lg text-slate">
        Opening your invite…
      </p>
    );
  }

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const password = String(form.get('password'));
    if (password !== form.get('again')) return setProblem({ ok: false, error: 'invalid', fields: { again: 'The two passwords are different.' } });
    run(
      () => acceptInvite({ token: invite.token, password, code: String(form.get('code')) }),
      (result) => {
        window.history.replaceState(null, '', window.location.pathname);
        setCodes(result.codes);
      },
    );
  };

  return (
    <form onSubmit={submit} className="grid gap-6">
      <div>
        <h1 className="text-4xl leading-none">
          Hello, <span className="voice text-violet">{invite.name.split(' ')[0]}</span>
        </h1>
        <p className="mt-3 text-slate">You will sign in with {invite.email}.</p>
      </div>
      {problem && !problem.fields && <Problem>{explain(problem)}</Problem>}
      <input type="hidden" name="email" autoComplete="username" value={invite.email} readOnly />
      <Field label="1. Choose a password" name="password" hint="At least 12 characters. A short sentence is easy to remember and hard to guess." error={fields.password}>
        {(field) => <input {...field} type="password" required minLength={12} maxLength={128} autoComplete="new-password" />}
      </Field>
      <Field label="Type it again" name="again" error={fields.again}>
        {(field) => <input {...field} type="password" required maxLength={128} autoComplete="new-password" />}
      </Field>
      <div>
        <p className="font-semibold">2. Scan this with an authenticator app</p>
        <p className="mt-0.5 leading-snug text-pretty text-slate">Google Authenticator, Microsoft Authenticator, 1Password and others all work.</p>
        {/* eslint-disable-next-line @next/next/no-img-element -- made on the spot, nothing to optimize */}
        <img src={`data:image/svg+xml;utf8,${encodeURIComponent(invite.qr)}`} alt="QR code for your authenticator app" width={200} height={200} className="mx-auto mt-4 size-50" />
        <details className="mt-3">
          <summary className="cursor-pointer font-semibold text-violet-dark">On this phone, or no camera? Type the key</summary>
          <p className="mt-2 rounded-2xl bg-mist p-4 font-mono break-words select-all">{invite.secret}</p>
        </details>
      </div>
      <Field label="3. Type the code the app shows" name="code" error={fields.code}>
        {(field) => <input {...field} required inputMode="numeric" autoComplete="one-time-code" maxLength={7} className={`${field.className} text-2xl tracking-[0.2em]`} />}
      </Field>
      <Btn type="submit" busy={busy} className="w-full">
        {busy ? 'One moment…' : 'Finish'}
      </Btn>
    </form>
  );
}
