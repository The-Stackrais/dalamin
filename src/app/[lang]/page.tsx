import { AiDemo } from '@/components/home/ai-demo';
import { Contact } from '@/components/home/contact';
import { Faq } from '@/components/home/faq';
import { Hero } from '@/components/home/hero';
import { Platforms } from '@/components/home/platforms';
import { Process } from '@/components/home/process';
import { Services } from '@/components/home/services';
import { Websites } from '@/components/home/websites';
import { Work } from '@/components/home/work';
import { JsonLd } from '@/components/json-ld';
import { addresses } from '@/lib/page-metadata';
import { getProjects } from '@/lib/projects';
import { homeStructuredData } from '@/lib/structured-data';
import { getLanguage, getTexts } from '@/lib/texts';

export const generateMetadata = async () => ({ alternates: await addresses('/') });

export default async function HomePage() {
  const language = await getLanguage();
  const texts = await getTexts();
  const { ui, home, process } = texts;
  const projects = await getProjects(language);
  return (
    <>
      <JsonLd graph={homeStructuredData(language, texts)} />
      <Hero />
      <Platforms />
      <Services />
      <AiDemo words={ui.home.demo} chat={home.sampleChat} notes={home.sampleNotes} />
      <Websites />
      {projects.length > 0 && <Work projects={projects.slice(0, 6)} words={ui.home.work} screenshot={ui.projectPage.screenshot} />}
      <Process words={ui.home.process} steps={process.steps} />
      <Faq />
      <Contact />
    </>
  );
}
