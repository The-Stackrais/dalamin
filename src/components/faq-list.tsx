type Props = { faqs: { question: string; answer: string }[]; className?: string };

/** Questions that open one at a time. */
export function FaqList({ faqs, className = '' }: Props) {
  return (
    <div className={`divide-y-2 divide-ink/10 border-y-2 border-ink/10 ${className}`}>
      {faqs.map((faq, index) => (
        <details key={faq.question} name="faq" open={index === 0} className="group">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 [&::-webkit-details-marker]:hidden">
            <h3 className="text-2xl leading-tight tracking-tight">{faq.question}</h3>
            <span className="grid size-11 shrink-0 place-items-center rounded-full bg-ink text-white transition group-open:rotate-45 group-open:bg-violet">
              <svg viewBox="0 0 24 24" aria-hidden="true" className="size-5" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                <path d="M12 5v14M5 12h14" />
              </svg>
            </span>
          </summary>
          <p className="max-w-2xl pb-8 text-lg leading-relaxed text-pretty text-slate">{faq.answer}</p>
        </details>
      ))}
    </div>
  );
}
