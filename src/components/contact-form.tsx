'use client';

import { useActionState, useEffect, useRef } from 'react';
import { sendLead } from '@/app/actions';
import type { Texts } from '@/content';
import { trackLead } from '@/lib/analytics';
import { leadFields, type LeadField, type LeadFormState } from '@/lib/lead-form';

// What people type looks like their own handwriting on the note.
const blank =
  'inline-block h-12 max-w-full rounded-t-md border-b-2 border-dashed border-ink/45 bg-transparent px-2 align-baseline font-hand text-[1.75rem] leading-none font-bold text-coral-dark placeholder:font-medium placeholder:text-slate/80 hover:bg-ink/5 focus:border-solid focus:border-coral-dark aria-invalid:border-solid aria-invalid:border-coral-dark aria-invalid:bg-peach';

const paper = 'on-light relative rounded-lg bg-paper p-7 text-ink shadow-[0_2.5rem_5rem_-1.5rem_rgb(0_0_0/0.6)] sm:p-11 lg:rotate-[1.2deg]';

type Props = { fallbackEmail: string | null; words: Texts['ui']['form']; services: { slug: string; name: string }[] };

export function ContactForm({ fallbackEmail, words: t, services }: Props) {
  const [state, action, pending] = useActionState<LeadFormState, FormData>(sendLead, { status: 'idle' });
  const doneRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (state.status === 'sent') {
      trackLead();
      doneRef.current?.focus();
    }
    if (state.status === 'invalid') {
      formRef.current?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus();
    }
  }, [state]);

  if (state.status === 'sent') {
    return (
      <div ref={doneRef} tabIndex={-1} role="status" className={`${paper} outline-none`}>
        <p className="font-hand text-6xl leading-none font-bold text-coral-dark">{t.thanks}</p>
        <h3 className="mt-6 text-3xl">{t.got}</h3>
        <p className="mt-3 max-w-md text-xl leading-relaxed text-slate">
          {t.next}
        </p>
      </div>
    );
  }

  const field = (name: LeadField) => ({
    name,
    defaultValue: state.values?.[name],
    'aria-invalid': state.errors?.[name] ? true : undefined,
    'aria-describedby': state.errors?.[name] ? `lead-${name}-error` : undefined,
  });

  return (
    <form ref={formRef} action={action} className={paper}>
      <p className="font-display text-[1.45rem] leading-[2.35] font-semibold tracking-tight sm:text-[1.7rem]">
        {t.hello}{' '}
        <input {...field('name')} aria-label={t.name.label} placeholder={t.name.hint} required minLength={2} maxLength={100} autoComplete="name" className={`${blank} w-52 max-w-full`} />{' '}
        {t.needs}{' '}
        {/* The key makes React apply the saved choice again after a failed send. */}
        <select key={state.values?.service} {...field('service')} aria-label={t.service.label} className={`${blank} max-w-full cursor-pointer pe-3 [field-sizing:content]`}>
          <option value="">{t.service.hint}</option>
          {services.map((service) => (
            <option key={service.slug} value={service.slug} className="font-sans text-base font-normal text-ink">
              {service.name}
            </option>
          ))}
        </select>{t.write}{' '}
        <input {...field('email')} type="email" aria-label={t.email.label} placeholder={t.email.hint} required maxLength={254} autoComplete="email" className={`${blank} w-72 max-w-full`} />{' '}
        {t.call}{' '}
        <span className="whitespace-nowrap">
          <input {...field('phone')} type="tel" aria-label={t.phone.label} placeholder={t.phone.hint} maxLength={40} autoComplete="tel" className={`${blank} w-52 max-w-[calc(100%-1em)]`} />{t.end}
        </span>
      </p>

      <label className="mt-6 block font-display text-[1.45rem] font-semibold tracking-tight sm:text-[1.7rem]">
        {t.more}
        <textarea
          {...field('message')}
          rows={3}
          maxLength={3000}
          placeholder={t.moreHint}
          className="mt-3 block w-full resize-y rounded-md border-2 border-dashed border-ink/35 bg-transparent px-4 py-3 font-hand text-[1.75rem] leading-tight font-bold tracking-normal text-coral-dark placeholder:font-medium placeholder:text-slate/80 focus:border-solid focus:border-coral-dark"
        />
      </label>

      {/* Hidden from people. Bots tend to fill it in. */}
      <div className="hidden" aria-hidden="true">
        <label>
          {t.trap}
          <input name="hp_check" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <div aria-live="polite" className="font-semibold text-coral-dark">
        {leadFields.map((name) =>
          state.errors?.[name] ? (
            <p key={name} id={`lead-${name}-error`} className="mt-4">
              {t.errors[name]}
            </p>
          ) : null,
        )}
        {state.status === 'failed' && (
          <p className="mt-4">
            {t.failed} {fallbackEmail && `${t.failedMail} ${fallbackEmail}`}
          </p>
        )}
        {state.status === 'limited' && (
          <p className="mt-4">{t.limited}</p>
        )}
      </div>

      <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
        <button
          type="submit"
          disabled={pending}
          className="min-h-14 rounded-full bg-ink px-8 text-lg font-semibold text-white transition-colors hover:bg-violet-dark disabled:opacity-70"
        >
          {pending ? t.sending : t.send}
        </button>
        <p className="text-slate">{t.promise}</p>
      </div>
    </form>
  );
}
