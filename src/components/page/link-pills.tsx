import { Link } from '../link';

type Props = { title: string; links: { label: string; href: string }[] };

/** Where to go from here. */
export function LinkPills({ title, links }: Props) {
  return (
    <div>
      <h2 className="text-3xl">{title}</h2>
      <ul className="mt-6 flex flex-wrap gap-3">
        {links.map(({ label, href }) => (
          <li key={href}>
            <Link href={href} className="block rounded-full bg-white px-6 py-3 text-lg font-semibold ring-1 ring-ink/15 transition-colors hover:bg-violet hover:text-white">
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
