import { ProjectForm } from '@/components/dashboard/project-form';
import { industries } from '@/content/en/industries';
import { services } from '@/content/en/services';
import { adminPath } from '@/lib/dashboard/address';
import { getMe } from '@/lib/dashboard/api';

export const metadata = { title: 'New project' };

export default async function NewProjectPage() {
  await getMe();
  return <ProjectForm project={null} base={`/${adminPath}/projects`} services={services.map(({ slug, name }) => ({ slug, name }))} industries={industries.map(({ slug, name }) => ({ slug, name }))} />;
}
