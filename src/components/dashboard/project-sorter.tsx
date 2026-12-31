'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useOptimistic } from 'react';
import { sortProjects } from '@/app/dashboard/actions';
import { explain } from '@/lib/dashboard/explain';
import { shortUrl } from '@/lib/short-url';
import type { StaffProject } from '@/lib/dashboard/types';
import { useAct } from './act';
import { Icon } from './icons';
import { pill, Problem, Tag } from './ui';
import { When } from './when';

export function ProjectSorter({ projects, base }: { projects: StaffProject[]; base: string }) {
  const [list, setList] = useOptimistic(projects);
  const { run, busy, problem } = useAct();

  const move = (index: number, by: -1 | 1) => {
    const next = [...list];
    [next[index], next[index + by]] = [next[index + by]!, next[index]!];
    run(async () => {
      setList(next);
      return sortProjects(next.map((project) => project.id));
    });
  };

  return (
    <div className="grid gap-4">
      {problem && <Problem>{explain(problem)}</Problem>}
      <ul className="grid gap-3">
        {list.map((project, index) => (
          <li key={project.id} className="flex flex-wrap items-center gap-x-5 gap-y-4 rounded-3xl bg-white p-4 ring-1 ring-ink/8">
            <div className="relative h-20 w-28 shrink-0 overflow-hidden rounded-2xl bg-lilac sm:h-24 sm:w-36">
              {project.image && <Image src={`/media/${project.image.id}`} alt="" fill sizes="9rem" className="object-cover object-top" />}
            </div>
            <div className="min-w-0 flex-1 basis-40">
              <h2 className="truncate text-2xl leading-tight">
                <Link href={`${base}/${project.id}`} className="underline-offset-4 hover:underline">
                  {project.content.name}
                </Link>
              </h2>
              <p className="truncate text-slate">
                {project.content.platform}, {shortUrl(project.content.url)}
              </p>
              <p className="mt-1.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-slate">
                <Tag tone={project.published ? 'leaf' : 'peach'}>{project.published ? 'Live' : 'Draft'}</Tag>
                <span className="text-sm">
                  <When at={project.updatedAt} format="day" />
                  {project.updatedBy && ` by ${project.updatedBy}`}
                </span>
              </p>
            </div>
            <div className="flex items-center gap-2 max-sm:w-full">
              <button type="button" disabled={busy || index === 0} onClick={() => move(index, -1)} className={`${pill('line', true)} px-2.5!`}>
                <Icon name="up" className="size-5" />
                <span className="sr-only">Move {project.content.name} up</span>
              </button>
              <button type="button" disabled={busy || index === list.length - 1} onClick={() => move(index, 1)} className={`${pill('line', true)} px-2.5!`}>
                <Icon name="down" className="size-5" />
                <span className="sr-only">Move {project.content.name} down</span>
              </button>
              {project.published && (
                <Link href={`/projects/${project.slug}`} target="_blank" className={pill('line', true)}>
                  View
                </Link>
              )}
              <Link href={`${base}/${project.id}`} className={`${pill('soft', true)} max-sm:flex-1`}>
                Edit
              </Link>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
