import Image from 'next/image';
import type { Project } from '@/content/en/projects';
import { shortUrl } from '@/lib/short-url';
import { getTexts } from '@/lib/texts';

/** A project's website inside a small browser window. */
export async function ProjectFrame({ project, sizes, className = 'aspect-[4/3]', eager }: { project: Project; sizes: string; className?: string; eager?: boolean }) {
  const t = (await getTexts()).ui.projectPage;
  return (
    <div className="overflow-hidden rounded-[1.75rem] bg-ink shadow-[0_1.5rem_3.5rem_-1.5rem_rgb(23_13_56/0.5)] ring-1 ring-ink/10">
      <p dir="ltr" className="flex items-center gap-1.5 px-5 py-3 text-sm text-white">
        <span className="size-2.5 rounded-full bg-coral" />
        <span className="size-2.5 rounded-full bg-violet-light" />
        <span className="ms-2 rounded-full bg-white/14 px-3 py-0.5">{shortUrl(project.url)}</span>
      </p>
      <div className={`relative overflow-hidden ${className}`}>
        <Image
          data-page
          src={project.image}
          alt={`${t.screenshot} ${project.name}`}
          sizes={sizes}
          loading={eager ? 'eager' : 'lazy'}
          fetchPriority={eager ? 'high' : 'auto'}
          className="h-auto w-full"
        />
      </div>
    </div>
  );
}
