import { texts } from '@/content';
import { site } from '@/content/site';
import { languageInfo, languages, localPath, type Language } from '@/lib/language';
import { getProjects } from '@/lib/projects';

export const dynamic = 'force-static';

/** A plain-text summary of the site for AI tools, in both languages. See https://llmstxt.org */
export async function GET() {
  const parts = await Promise.all(languages.map(summary));
  const text = [`# ${site.fullName}`, `> ${texts.en.ui.meta.description}`, ...parts].join('\n\n');
  return new Response(`${text}\n`, { headers: { 'content-type': 'text/plain; charset=utf-8' } });
}

async function summary(language: Language) {
  const { ui, services, industries, websiteKinds, home } = texts[language];
  const { common } = ui;
  const link = (label: string, path: string) => `[${label}](${site.url}${localPath(language, path)})`;
  const list = (items: string[]) => items.map((item) => `- ${item}`).join('\n');
  const projects = await getProjects(language);

  return [
    `## ${languageInfo[language].name}`,
    ui.meta.description,
    `### ${common.services}`,
    list(services.map(({ name, slug, summary, includes }) => `${link(name, `/services/${slug}`)}: ${summary} (${includes.join(', ')})`)),
    `### ${common.whoWeHelp}`,
    list(industries.map(({ name, slug, summary }) => `${link(name, `/who-we-help/${slug}`)}: ${summary}`)),
    `### ${ui.home.websites.label}`,
    list(websiteKinds.map(({ name, best, text }) => `${name}: ${best} ${text}`)),
    `### ${common.projects}`,
    list(projects.map(({ name, slug, summary, builtBy }) => `${link(name, `/projects/${slug}`)}: ${summary}${builtBy ? ` ${ui.projectPage.builtBy}: ${builtBy}.` : ''}`)),
    `### ${common.questions}`,
    ...home.faqs.map(({ question, answer }) => `**${question}**\n\n${answer}`),
    `### ${ui.nav.menu}`,
    list([link(common.home, '/'), link(common.howWeWork, '/how-we-work'), link(common.about, '/about'), link(common.contactUs, '/contact')]),
  ].join('\n\n');
}
