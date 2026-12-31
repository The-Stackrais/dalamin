import { ProjectForm } from '@/components/dashboard/project-form';
import { industries } from '@/content/en/industries';
import { services } from '@/content/en/services';
import { adminPath } from '@/lib/dashboard/address';
import { load } from '@/lib/dashboard/api';
import type { StaffProject } from '@/lib/dashboard/types';

export const metadata = { title: 'Edit project' };

export default async function EditProjectPage({ params }: PageProps<'/dashboard/projects/[id]'>) {
  const { project } = await load<{ project: StaffProject }>(`/projects/${encodeURIComponent((await params).id)}`);
  return <ProjectForm key={project.id} project={project} base={`/${adminPath}/projects`} services={services.map(({ slug, name }) => ({ slug, name }))} industries={industries.map(({ slug, name }) => ({ slug, name }))} />;
}
