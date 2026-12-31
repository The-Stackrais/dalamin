import { notFound } from 'next/navigation';
import { Link } from '@/components/link';
import { CallBand } from '@/components/page/call-band';
import { PageHero } from '@/components/page/page-hero';
import { PartsList } from '@/components/page/parts-list';
import { ProjectFrame } from '@/components/page/project-frame';
import { Section } from '@/components/page/section';
import { ToolList } from '@/components/page/tool-list';
import { RiseArrow } from '@/components/rise-arrow';
import { pageMetadata } from '@/lib/page-metadata';
import { getProjects } from '@/lib/projects';
import { shortUrl } from '@/lib/short-url';
import { getLanguage, getTexts } from '@/lib/texts';

export const generateStaticParams = async () => (await getProjects(await getLanguage())).map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: PageProps<'/[lang]/projects/[slug]'>) {
  const { slug } = await params;
  const t = (await getTexts()).ui.projectPage;
  const project = (await getProjects(await getLanguage())).find((one) => one.slug === slug);
  return project ? pageMetadata(`/projects/${slug}`, { title: `${project.name}: ${t.kind} ${project.platform}`, description: project.summary }) : {};
}

export default async function ProjectPage({ params }: PageProps<'/[lang]/projects/[slug]'>) {
  const { slug } = await params;
  const { ui, services } = await getTexts();
  const t = ui.projectPage;
  const projects = await getProjects(await getLanguage());
  const project = projects.find((one) => one.slug === slug);
  if (!project) notFound();

  const service = services.find((one) => one.slug === project.service)!;
  const next = projects[(projects.indexOf(project) + 1) % projects.length]!;
  const facts = [
    { term: t.industry, value: project.industry },
    { term: t.service, value: <Link href={`/services/${service.slug}`} className="underline decoration-violet decoration-2 underline-offset-4">{service.name}</Link> },
    { term: t.platform, value: project.platform },
    { term: t.builtBy, value: project.builtBy },
  ].filter(({ value }) => value);

  return (
    <>
      <PageHero
        crumbs={[
          { label: ui.common.projects, href: '/projects' },
          { label: project.name, href: `/projects/${project.slug}` },
        ]}
        title={project.title}
        text={project.summary}
        actions={
          <a href={project.url} target="_blank" rel="noopener" className="group inline-flex min-h-14 max-w-full items-center gap-3 rounded-full bg-violet ps-7 pe-6 text-lg max-sm:ps-5 max-sm:pe-4 max-sm:text-base font-semibold text-white transition-colors hover:bg-violet-dark">
            {t.visit} <bdi>{shortUrl(project.url)}</bdi>
            <RiseArrow className="size-5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            <span className="sr-only">{ui.common.newTab}</span>
          </a>
        }
      />

      <section className="bg-paper pb-20 lg:pb-28">
        <div className="shell">
          <ProjectFrame project={project} sizes="(min-width: 84rem) 80rem, 100vw" className="aspect-[4/3] lg:aspect-[16/9]" eager />
          <dl className="mt-10 grid grid-cols-2 gap-8 lg:grid-cols-4">
            {facts.map(({ term, value }) => (
              <div key={term} className="border-t-2 border-ink pt-4">
                <dt className="text-slate">{term}</dt>
                <dd className="mt-1 font-display text-xl leading-tight font-bold tracking-tight">{value}</dd>
              </div>
            ))}
          </dl>
          <TextPair items={[{ title: t.client, text: project.client }, { title: t.work, text: project.work }]} />
        </div>
      </section>

      {(project.problem || project.needs.length > 0) && (
        <Section title={t.problem.title} voice={t.problem.voice} text={project.problem} tone="mist">
          {project.needs.length > 0 && <h3 className="text-2xl">{t.problem.needs}</h3>}
          <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {project.needs.map((need) => (
              <li key={need} className="rounded-2xl bg-white p-6 text-lg leading-snug font-semibold ring-1 ring-ink/8">
                {need}
              </li>
            ))}
          </ul>
        </Section>
      )}

      {project.plan.length > 0 && (
        <Section {...t.plan}>
          <PartsList items={project.plan} />
        </Section>
      )}

      {project.features.length > 0 && (
        <Section {...t.built} tone="night">
          <PartsList items={project.features} dark columns="lg:grid-cols-4" />
        </Section>
      )}

      {(project.tools.length > 0 || project.result || project.next) && (
        <section className="bg-paper py-20 lg:py-28">
          <div className="shell">
            {project.tools.length > 0 && (
              <>
                <h2 className="text-4xl">{t.tools}</h2>
                <ToolList tools={project.tools} className="mt-7" />
              </>
            )}
            <TextPair items={[{ title: t.result, text: project.result }, { title: t.after, text: project.next }]} />
          </div>
        </section>
      )}

      {next !== project && (
        <Link href={`/projects/${next.slug}`} className="group block bg-lilac transition-colors hover:bg-pink">
          <span className="shell flex items-center justify-between gap-5 py-14 sm:gap-8 lg:py-20">
            <span className="min-w-0">
              <span className="block text-lg">{t.next}</span>
              <bdi lang="en" className="mt-2 block font-display text-4xl leading-none font-bold tracking-[-0.04em] sm:text-5xl lg:text-7xl">{next.name}</bdi>
            </span>
            <RiseArrow className="size-11 shrink-0 sm:size-14 text-violet-dark transition-transform group-hover:translate-x-2 group-hover:-translate-y-2 lg:size-20" />
          </span>
        </Link>
      )}
      <CallBand {...t.band} />
    </>
  );
}

/** Two short texts side by side. Leaves out what nobody wrote yet. */
function TextPair({ items }: { items: { title: string; text: string }[] }) {
  const filled = items.filter(({ text }) => text);
  if (filled.length === 0) return null;
  return (
    <div className="mt-20 grid gap-12 lg:grid-cols-2 lg:gap-24">
      {filled.map(({ title, text }) => (
        <div key={title}>
          <h2 className="text-4xl">{title}</h2>
          <p className="mt-5 text-xl leading-relaxed text-pretty whitespace-pre-line text-slate">{text}</p>
        </div>
      ))}
    </div>
  );
}
