import type { Metadata } from 'next';
import { Button } from '@/components/button';
import { getTexts } from '@/lib/texts';

export async function generateMetadata(): Promise<Metadata> {
  return { title: (await getTexts()).ui.notFound.meta };
}

export default async function NotFound() {
  const t = (await getTexts()).ui.notFound;
  return (
    <section className="page-top grid min-h-svh place-items-center">
      <div className="shell py-32 text-center">
        <h1 className="h-section">
          {t.title} <span className="voice text-violet">{t.voice}</span>
        </h1>
        <p className="mx-auto mt-6 max-w-md text-xl leading-relaxed text-slate">{t.text}</p>
        <Button href="/" className="mt-9">
          {t.button}
        </Button>
      </div>
    </section>
  );
}
