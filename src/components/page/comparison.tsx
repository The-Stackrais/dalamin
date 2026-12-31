import { getTexts } from '@/lib/texts';

type Props = { caption: string; columns: string[]; rows: { label: string; cells: string[] }[] };

/** A table on wide screens. On phones every row becomes a small card, so nothing has to scroll sideways. */
export async function Comparison({ caption, columns, rows }: Props) {
  const t = (await getTexts()).ui.comparison;
  return (
    <table className="block w-full text-lg leading-snug md:table md:table-fixed md:border-separate md:border-spacing-0">
      <caption className="sr-only">{caption}</caption>
      <thead className="sr-only md:not-sr-only md:table-header-group">
        <tr>
          <th scope="col" className="w-[24%]">
            <span className="sr-only">{t.corner}</span>
          </th>
          {columns.map((column, index) => (
            <th key={column} scope="col" className={`rounded-t-3xl px-6 py-6 text-start font-display text-2xl leading-tight font-bold tracking-tight lg:px-8 lg:text-3xl ${index === 0 ? 'bg-violet text-white' : ''}`}>
              {column}
            </th>
          ))}
        </tr>
      </thead>
      <tbody className="grid gap-4 md:table-row-group">
        {rows.map(({ label, cells }) => (
          <tr key={label} className="group block rounded-3xl bg-white p-6 md:table-row md:bg-transparent md:p-0">
            <th scope="row" className="block pb-4 text-start font-display text-2xl leading-tight font-bold tracking-tight md:table-cell md:border-t-2 md:border-ink/10 md:py-6 md:pe-6 md:align-top md:text-xl">
              {label}
            </th>
            {cells.map((cell, index) => (
              <td
                key={columns[index]}
                className={`block border-t-2 border-ink/10 py-3.5 last:pb-0 md:table-cell md:px-6 md:py-6 md:align-top md:last:pb-6 lg:px-8 ${index === 0 ? 'md:border-lilac md:bg-white md:group-last:rounded-b-3xl' : 'md:text-slate'}`}
              >
                <span aria-hidden="true" className="block text-base font-semibold text-violet-dark md:hidden">
                  {columns[index]}
                </span>
                {cell}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}
