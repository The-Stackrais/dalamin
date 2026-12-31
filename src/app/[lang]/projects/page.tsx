import { Link } from '@/components/link';
import { CallBand } from '@/components/page/call-band';
import { PageHero } from '@/components/page/page-hero';
import { ProjectCard } from '@/components/page/project-card';
import { RiseArrow } from '@/components/rise-arrow';
import { site } from '@/content/site';
import { pageMetadata } from '@/lib/page-metadata';
import { getProjects } from '@/lib/projects';
import { getLanguage, getTexts } from '@/lib/texts';

export const generateMetadata = async () => pageMetadata('/projects', (await getTexts()).ui.projectsPage.meta);

export default async function ProjectsPage() {
  const { ui } = await getTexts();
  const t = ui.projectsPage;
  const projects = await getProjects(await getLanguage());
  const byPartner = projects.every(({ builtBy }) => builtBy === site.partner.name);
  return (
    <>
      <PageHero
        crumbs={[{ label: ui.common.projects, href: '/projects' }]}
        title={t.title}
        voice={t.voice}
        text={byPartner ? `${t.text} ${t.partnerText}` : t.text}
      />
      <section className="bg-paper pb-24 lg:pb-32">
        <h2 className="sr-only">{t.all}</h2>
        <div className="shell grid gap-x-8 gap-y-16 sm:grid-cols-2 lg:gap-x-12 lg:gap-y-20">
          {projects.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
          <Link href="/contact" className="group on-dark grid min-h-72 place-content-center gap-5 rounded-[1.75rem] bg-violet p-10 text-center text-white transition-colors hover:bg-violet-dark">
            <span className="font-display text-5xl leading-none font-bold tracking-tight">
              {t.yours} <span className="voice text-lilac">{t.yoursVoice}</span>
            </span>
            <RiseArrow className="mx-auto size-12 text-lilac transition-transform group-hover:translate-x-2 group-hover:-translate-y-2" />
          </Link>
        </div>
      </section>
      <CallBand />
    </>
  );
}
