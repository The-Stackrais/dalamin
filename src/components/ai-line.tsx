type Props = { label: string; text: string; dark?: boolean; className?: string };

/** What AI does in a service. Shown on every service card, because it is the main thing people should remember. */
export function AiLine({ label, text, dark, className = '' }: Props) {
  return (
    <div className={`flex gap-3.5 rounded-2xl p-4 leading-snug ${dark ? 'bg-white/14 text-white' : 'bg-white/60 text-ink'} ${className}`}>
      <span aria-hidden="true" dir="ltr" className={`grid size-10 shrink-0 place-items-center rounded-full font-sans text-base font-bold ${dark ? 'bg-white text-violet-dark' : 'bg-ink text-white'}`}>
        AI
      </span>
      <p>
        <b className="block font-semibold">{label}</b>
        {text}
      </p>
    </div>
  );
}
