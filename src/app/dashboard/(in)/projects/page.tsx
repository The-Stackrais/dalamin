import Link from 'next/link';
import { ProjectSorter } from '@/components/dashboard/project-sorter';
import { Empty, PageTitle, pill } from '@/components/dashboard/ui';
import { adminPath } from '@/lib/dashboard/address';
import { load } from '@/lib/dashboard/api';
import type { StaffProject } from '@/lib/dashboard/types';

export const metadata = { title: 'Projects' };

export default async function ProjectsPage() {
  const { projects } = await load<{ projects: StaffProject[] }>('/projects');
  const base = `/${adminPath}/projects`;
  return (
    <div className="grid gap-7">
      <PageTitle title="Projects" text="The order here is the order on the website. The first six are on the homepage.">
        <Link href={`${base}/new`} className={pill()}>
          Add a project
        </Link>
      </PageTitle>
      {projects.length > 0 ? <ProjectSorter projects={projects} base={base} /> : <Empty title="No projects yet">Add the first one. It stays a draft until you put it live.</Empty>}
    </div>
  );
}
