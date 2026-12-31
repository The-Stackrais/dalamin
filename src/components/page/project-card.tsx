import type { Project } from '@/content/en/projects';
import { Link } from '../link';
import { ProjectFrame } from './project-frame';

export function ProjectCard({ project, sizes = '(min-width: 40rem) 50vw, 100vw' }: { project: Project; sizes?: string }) {
  return (
    <article>
      <Link href={`/projects/${project.slug}`} className="group block rounded-[1.75rem]">
        <div className="transition-transform duration-500 group-hover:-translate-y-2">
          <ProjectFrame project={project} sizes={sizes} />
        </div>
        <div className="mt-6 flex items-start justify-between gap-6">
          <h3 className="text-3xl underline decoration-transparent decoration-3 underline-offset-6 transition-colors group-hover:decoration-violet"><bdi lang="en">{project.name}</bdi></h3>
          <span className="mt-1.5 shrink-0 rounded-full border border-ink/25 px-3 py-0.5">{project.platform}</span>
        </div>
        <p className="mt-2 max-w-lg text-lg leading-snug text-pretty text-slate">{project.summary}</p>
      </Link>
    </article>
  );
}
