/** Short named points in two or three columns, each under its own line. */
export function PartsList({ items, dark, columns = 'lg:grid-cols-3' }: { items: { name: string; text: string }[]; dark?: boolean; columns?: string }) {
  return (
    <ul className={`grid gap-x-10 gap-y-10 sm:grid-cols-2 ${columns}`}>
      {items.map((item) => (
        <li key={item.name} className={`border-t-2 pt-5 ${dark ? 'border-white/25' : 'border-ink'}`}>
          <h3 className="text-2xl leading-tight">{item.name}</h3>
          <p className={`mt-2.5 text-lg leading-relaxed text-pretty ${dark ? 'text-haze' : 'text-slate'}`}>{item.text}</p>
        </li>
      ))}
    </ul>
  );
}
