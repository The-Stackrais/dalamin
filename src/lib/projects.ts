import 'server-only';
import { cache } from 'react';
import { projectWords } from '@/content/ar/projects';
import { starterProjects, type Project } from '@/content/en/projects';
import { backend, hasBackend } from './backend';
import type { Language } from './language';

type Answer = { projects: (Omit<Project, 'image'> & { image: { id: string; width: number; height: number } | null })[] };

/** The published projects, in the order set in the dashboard. Kept until somebody saves a change there. */
const loadProjects = cache(async (): Promise<Project[]> => {
  if (!hasBackend) return starterProjects;
  try {
    const response = await backend('/api/projects', { next: { tags: ['projects'], revalidate: 86400 } });
    if (!response.ok) throw new Error(`The backend answered ${response.status}`);
    const { projects } = (await response.json()) as Answer;
    return projects.flatMap(({ image, ...project }) => (image ? [{ ...project, image: { src: `/media/${image.id}`, width: image.width, height: image.height } }] : []));
  } catch (error) {
    // On the live site an error keeps the last good page, which is better than showing old projects.
    if (process.env.NODE_ENV === 'production' && process.env.NEXT_PHASE !== 'phase-production-build') throw error;
    console.warn('The projects could not be loaded from the backend, so the starter list is used:', (error as Error).message);
    return starterProjects;
  }
});

/** The projects in one language. One without Arabic words shows its English text. */
export async function getProjects(language: Language): Promise<Project[]> {
  const projects = await loadProjects();
  return language === 'ar' ? projects.map((project) => ({ ...project, ...projectWords[project.slug] })) : projects;
}
