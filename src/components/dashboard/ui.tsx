import type { ComponentProps, ReactNode } from 'react';

const looks = {
  violet: 'bg-violet text-white hover:bg-violet-dark',
  line: 'bg-white text-ink ring-1 ring-ink/20 ring-inset hover:bg-ink hover:text-white',
  soft: 'bg-lilac text-ink hover:bg-violet hover:text-white',
  danger: 'bg-white text-coral-dark ring-1 ring-coral-dark/40 ring-inset hover:bg-coral-dark hover:text-white',
};

export const pill = (look: keyof typeof looks = 'violet', small = false) =>
  `inline-flex items-center justify-center gap-2 rounded-full font-semibold whitespace-nowrap transition-colors disabled:pointer-events-none disabled:opacity-55 ${small ? 'min-h-10 px-4' : 'min-h-12 px-6'} ${looks[look]}`;

type ButtonProps = ComponentProps<'button'> & { look?: keyof typeof looks; small?: boolean; busy?: boolean };

export function Btn({ look, small, busy, className = '', type = 'button', disabled, children, ...rest }: ButtonProps) {
  return (
    <button type={type} disabled={disabled || busy} aria-busy={busy || undefined} className={`${pill(look, small)} ${className}`} {...rest}>
      {children}
    </button>
  );
}

export function PageTitle({ title, text, children }: { title: ReactNode; text?: ReactNode; children?: ReactNode }) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-5">
      <div>
        <h1 className="text-4xl leading-none sm:text-5xl">{title}</h1>
        {text && <p className="mt-3 max-w-xl text-lg leading-snug text-pretty text-slate">{text}</p>}
      </div>
      {children && <div className="flex flex-wrap gap-3">{children}</div>}
    </div>
  );
}

export function Card({ title, text, className = '', children }: { title?: ReactNode; text?: ReactNode; className?: string; children?: ReactNode }) {
  return (
    <section className={`rounded-3xl bg-white p-5 ring-1 ring-ink/8 sm:p-7 ${className}`}>
      {title && <h2 className="text-2xl leading-tight">{title}</h2>}
      {text && <p className="mt-1.5 max-w-xl leading-relaxed text-pretty text-slate">{text}</p>}
      {(title || text) && children ? <div className="mt-5">{children}</div> : children}
    </section>
  );
}

export const inputLook =
  'block w-full rounded-2xl bg-white px-4 py-3 text-ink ring-1 ring-ink/25 ring-inset placeholder:text-slate/70 focus:ring-2 focus:ring-violet focus:outline-none aria-invalid:ring-2 aria-invalid:ring-coral-dark';

type FieldProps = { label: string; name: string; hint?: ReactNode; error?: string | undefined; className?: string; children: (props: { id: string; name: string; 'aria-invalid': true | undefined; 'aria-describedby': string | undefined; className: string }) => ReactNode };

/** A label, an input, a hint and a message when something is wrong with it. */
export function Field({ label, name, hint, error, className = '', children }: FieldProps) {
  const id = `field-${name}`;
  const described = [hint && `${id}-hint`, error && `${id}-error`].filter(Boolean).join(' ') || undefined;
  return (
    <div className={className}>
      <label htmlFor={id} className="font-semibold">
        {label}
      </label>
      {hint && (
        <p id={`${id}-hint`} className="mt-0.5 leading-snug text-pretty text-slate">
          {hint}
        </p>
      )}
      <div className="mt-2">{children({ id, name, 'aria-invalid': error ? true : undefined, 'aria-describedby': described, className: inputLook })}</div>
      {error && (
        <p id={`${id}-error`} className="mt-1.5 font-semibold text-coral-dark">
          {error}
        </p>
      )}
    </div>
  );
}

export function Problem({ children }: { children: ReactNode }) {
  return (
    <p role="alert" className="rounded-2xl bg-peach px-4 py-3 leading-snug font-semibold text-ink">
      {children}
    </p>
  );
}

export function Empty({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <div className="rounded-3xl border-2 border-dashed border-ink/15 px-6 py-14 text-center">
      <p className="font-display text-2xl font-bold tracking-tight">{title}</p>
      {children && <div className="mx-auto mt-2 max-w-md leading-relaxed text-pretty text-slate">{children}</div>}
    </div>
  );
}

const tones = { violet: 'bg-violet text-white', leaf: 'bg-leaf text-ink', lilac: 'bg-lilac text-ink', peach: 'bg-peach text-ink', plain: 'bg-ink/8 text-ink' };

export function Tag({ tone = 'plain', children }: { tone?: keyof typeof tones; children: ReactNode }) {
  return <span className={`inline-block rounded-full px-3 py-0.5 text-sm font-semibold whitespace-nowrap ${tones[tone]}`}>{children}</span>;
}
