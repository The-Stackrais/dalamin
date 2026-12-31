import type { Project } from '@/content/en/projects';
import { getTexts } from '@/lib/texts';
import { Link } from '../link';
import { RiseArrow } from '../rise-arrow';
import { ProjectCard } from './project-card';

/** Projects side by side. A single one gets an invitation next to it, so the row is never half empty. */
export async function ProjectGrid({ projects }: { projects: Project[] }) {
  const t = (await getTexts()).ui.projectsPage;
  return (
    <div className="grid gap-x-8 gap-y-14 sm:grid-cols-2">
      {projects.map((project) => (
        <ProjectCard key={project.slug} project={project} />
      ))}
      {projects.length === 1 && (
        <Link href="/contact" className="group flex min-h-72 flex-col justify-between rounded-[2rem] bg-lilac p-8 transition-colors hover:bg-violet hover:text-white lg:p-12">
          <RiseArrow className="size-12 self-end transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
          <span className="font-display text-4xl leading-none font-bold tracking-[-0.04em] text-balance lg:text-6xl">
            {t.could} <span className="voice">{t.couldVoice}</span>
          </span>
        </Link>
      )}
    </div>
  );
}
