export function ToolList({ tools, className = '' }: { tools: string[]; className?: string }) {
  return (
    <ul className={`flex flex-wrap gap-2.5 ${className}`}>
      {tools.map((tool) => (
        <li key={tool} className="rounded-full bg-white px-5 py-2.5 text-lg font-semibold text-ink ring-1 ring-ink/12">
          {tool}
        </li>
      ))}
    </ul>
  );
}
