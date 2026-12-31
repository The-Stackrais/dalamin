'use client';

import { createContext, useContext, useRef, useState, useTransition, type FormEvent, type ReactNode } from 'react';
import { confirmCode } from '@/app/dashboard/actions';
import { explain } from '@/lib/dashboard/explain';
import type { Answer, Failure } from '@/lib/dashboard/types';
import { Btn, Field, Problem } from './ui';

const ConfirmContext = createContext<() => Promise<boolean>>(async () => false);

/** Asks for a fresh code from the authenticator app before sensitive things. */
export function ConfirmProvider({ children }: { children: ReactNode }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const answer = useRef<(done: boolean) => void>(() => {});
  const [busy, start] = useTransition();
  const [problem, setProblem] = useState<Failure | null>(null);

  const ask = () =>
    new Promise<boolean>((resolve) => {
      answer.current = resolve;
      setProblem(null);
      dialog.current?.querySelector('form')?.reset();
      dialog.current?.showModal();
    });

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const code = String(new FormData(event.currentTarget).get('confirm'));
    start(async () => {
      const result = await confirmCode(code);
      if (!result.ok) return setProblem(result);
      answer.current(true);
      dialog.current?.close();
    });
  };

  return (
    <ConfirmContext value={ask}>
      {children}
      <dialog
        ref={dialog}
        aria-labelledby="confirm-title"
        onClose={() => answer.current(false)}
        className="m-auto w-[min(27rem,calc(100vw-2rem))] rounded-3xl bg-white p-7 text-ink shadow-2xl backdrop:bg-ink/60"
      >
        <form onSubmit={submit}>
          <h2 id="confirm-title" className="text-3xl leading-none">
            Is it still you?
          </h2>
          <p className="mt-3 leading-relaxed text-pretty text-slate">This is a sensitive change, so please type the newest code from your authenticator app.</p>
          <Field label="6-digit code" name="confirm" error={problem?.fields?.code} className="mt-5">
            {(field) => <input {...field} required autoComplete="one-time-code" inputMode="numeric" maxLength={20} className={`${field.className} text-2xl tracking-[0.2em]`} />}
          </Field>
          {problem && !problem.fields && <Problem>{explain(problem)}</Problem>}
          <div className="mt-6 flex gap-3">
            <Btn type="submit" busy={busy}>
              Confirm
            </Btn>
            <Btn look="line" onClick={() => dialog.current?.close()}>
              Cancel
            </Btn>
          </div>
        </form>
      </dialog>
    </ConfirmContext>
  );
}

/** Runs a server action, asks for a code when the backend wants one, and keeps the problem to show. */
export function useAct() {
  const askForCode = useContext(ConfirmContext);
  const [busy, start] = useTransition();
  const [problem, setProblem] = useState<Failure | null>(null);

  const run = <T,>(work: () => Promise<Answer<T>>, done?: (result: { ok: true } & T) => void) =>
    start(async () => {
      setProblem(null);
      let result = await work();
      if (!result.ok && result.error === 'confirm_first') {
        if (!(await askForCode())) return;
        result = await work();
      }
      if (result.ok) done?.(result);
      else setProblem(result);
    });

  return { run, busy, problem, setProblem, fields: problem?.fields ?? {} };
}

/** Two clicks, so nothing is removed by accident. */
export function SureButton({ children, sure, busy, onSure }: { children: ReactNode; sure: string; busy?: boolean; onSure: () => void }) {
  const [asked, setAsked] = useState(false);
  return asked ? (
    <span className="inline-flex flex-wrap items-center gap-2">
      <Btn look="danger" small busy={busy} autoFocus onClick={onSure}>
        {sure}
      </Btn>
      <Btn look="line" small onClick={() => setAsked(false)}>
        Keep
      </Btn>
    </span>
  ) : (
    <Btn look="danger" small onClick={() => setAsked(true)}>
      {children}
    </Btn>
  );
}
