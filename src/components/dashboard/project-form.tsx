'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useRef, useState, type FormEvent } from 'react';
import { deleteProject, saveProject } from '@/app/dashboard/actions';
import { explain } from '@/lib/dashboard/explain';
import type { Answer, Picture, ProjectContent, StaffProject } from '@/lib/dashboard/types';
import { SureButton, useAct } from './act';
import { Btn, Card, Field, PageTitle, pill, Problem, Tag } from './ui';

type Choice = { slug: string; name: string };
type Part = { key: number; name: string; text: string };

let lastKey = 0;
const toParts = (list: { name: string; text: string }[] = []): Part[] => list.map((part) => ({ ...part, key: ++lastKey }));
const toLines = (text: string) => text.split('\n').map((line) => line.trim()).filter(Boolean);

export function ProjectForm({ project, base, services, industries }: { project: StaffProject | null; base: string; services: Choice[]; industries: Choice[] }) {
  const router = useRouter();
  const { run, busy, problem, setProblem, fields } = useAct();
  const [picture, setPicture] = useState<Picture | null>(project?.image ?? null);
  const [plan, setPlan] = useState(() => toParts(project?.content.plan));
  const [features, setFeatures] = useState(() => toParts(project?.content.features));
  const [changed, setChanged] = useState(false);
  const [saved, setSaved] = useState(false);
  const was = project?.content;

  // Ask before closing the tab with unsaved work.
  useEffect(() => {
    if (!changed) return;
    const ask = (event: BeforeUnloadEvent) => event.preventDefault();
    window.addEventListener('beforeunload', ask);
    return () => window.removeEventListener('beforeunload', ask);
  }, [changed]);

  // Bring the first marked field into view.
  useEffect(() => {
    if (problem?.fields) document.querySelector<HTMLElement>('[aria-invalid="true"], [data-invalid="true"]')?.scrollIntoView({ block: 'center' });
  }, [problem]);

  const touch = () => {
    setChanged(true);
    setSaved(false);
  };

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const text = (name: string) => String(form.get(name) ?? '');
    const button = (event.nativeEvent as SubmitEvent).submitter as HTMLButtonElement | null;
    const published = button?.value === 'live';
    const content: ProjectContent = {
      name: text('name'),
      url: text('url'),
      service: text('service'),
      audience: text('audience'),
      platform: text('platform'),
      industry: text('industry'),
      builtBy: text('builtBy'),
      title: text('title'),
      summary: text('summary'),
      client: text('client'),
      work: text('work'),
      tools: toLines(text('tools')),
      problem: text('problem'),
      needs: toLines(text('needs')),
      plan: plan.map(({ name, text }) => ({ name, text })),
      features: features.map(({ name, text }) => ({ name, text })),
      result: text('result'),
      next: text('next'),
    };
    run(
      () => saveProject(project?.id ?? null, { content, published, mediaId: picture?.id ?? null }),
      ({ id }) => {
        setChanged(false);
        setSaved(true);
        if (!project) router.replace(`${base}/${id}`);
      },
    );
  };

  const line = (name: keyof ProjectContent, label: string, more: { hint?: string; max?: number; placeholder?: string; type?: string; className?: string } = {}) => (
    <Field label={label} name={name} hint={more.hint} error={fields[name]} className={more.className ?? ''}>
      {(field) => <input {...field} type={more.type ?? 'text'} defaultValue={was?.[name] as string | undefined} maxLength={more.max ?? 120} placeholder={more.placeholder} />}
    </Field>
  );
  const area = (name: keyof ProjectContent, label: string, more: { hint?: string; rows?: number; max?: number } = {}) => (
    <Field label={label} name={name} hint={more.hint} error={fields[name]}>
      {(field) => {
        const value = was?.[name];
        return <textarea {...field} rows={more.rows ?? 4} maxLength={more.max ?? 2000} defaultValue={Array.isArray(value) ? value.join('\n') : value} />;
      }}
    </Field>
  );

  return (
    <form onSubmit={submit} onInput={touch} noValidate className="grid gap-5">
      <p>
        <Link href={base} className="font-semibold text-violet-dark underline-offset-4 hover:underline">
          ← All projects
        </Link>
      </p>
      <PageTitle
        title={was?.name ?? 'New project'}
        text={project ? undefined : 'Only the basics, a headline and a picture are needed. The rest makes the page longer, and whatever you leave empty stays off the website.'}
      >
        {project && <Tag tone={project.published ? 'leaf' : 'peach'}>{project.published ? 'Live' : 'Draft'}</Tag>}
        {project?.published && (
          <Link href={`/projects/${project.slug}`} target="_blank" className={pill('line', true)}>
            View on the website
          </Link>
        )}
      </PageTitle>

      <Card title="The basics">
        <div className="grid gap-5 sm:grid-cols-2">
          {line('name', 'Project name', { max: 80 })}
          {line('url', 'Website address', { type: 'url', max: 300, placeholder: 'https://example.com' })}
          <Field label="Service" name="service" hint="It also shows on this service page." error={fields.service}>
            {(field) => (
              <select {...field} defaultValue={was?.service ?? services[0]!.slug}>
                {services.map(({ slug, name }) => (
                  <option key={slug} value={slug}>
                    {name}
                  </option>
                ))}
              </select>
            )}
          </Field>
          <Field label="Who we help" name="audience" hint="It also shows on this page." error={fields.audience}>
            {(field) => (
              <select {...field} defaultValue={was?.audience ?? ''}>
                <option value="">None of them</option>
                {industries.map(({ slug, name }) => (
                  <option key={slug} value={slug}>
                    {name}
                  </option>
                ))}
              </select>
            )}
          </Field>
          {line('platform', 'Platform', { max: 60, placeholder: 'WordPress' })}
          {line('industry', 'Type of business', { max: 60, placeholder: 'Travel' })}
          {line('builtBy', 'Built by', { max: 80, placeholder: 'Dalamin', hint: 'Say honestly who did the work.', className: 'sm:col-span-2' })}
        </div>
      </Card>

      <Card title="Headline and picture">
        <div className="grid gap-6 lg:grid-cols-2">
          <div className="grid content-start gap-5">
            {line('title', 'Headline', { max: 140, placeholder: 'Pick a date, pick a cabin' })}
            {area('summary', 'Short summary', { hint: 'One or two sentences. Shown on the cards and in Google.', rows: 3, max: 300 })}
          </div>
          <PictureField
            picture={picture}
            error={fields.image}
            onPicture={(next) => {
              setPicture(next);
              touch();
            }}
          />
        </div>
      </Card>

      <Card title="The story" text="All of this is optional.">
        <div className="grid gap-5">
          {area('client', 'The client', { hint: 'Who are they, and what do they do?' })}
          {area('problem', 'The problem', { hint: 'What did not work before?' })}
          {area('needs', 'What the site had to do', { hint: 'One per line.' })}
          <PartsField label="The plan" name="plan" parts={plan} error={fields.plan} onParts={(next) => (setPlan(next), touch())} />
          {area('work', 'The work', { hint: 'What was built, and with what?' })}
          <PartsField label="What was built" name="features" parts={features} error={fields.features} onParts={(next) => (setFeatures(next), touch())} />
          {area('tools', 'Tools', { hint: 'One per line.' })}
          {area('result', 'Where it is now', { hint: 'Only what you can prove. No made-up numbers.' })}
          {area('next', 'What could come next')}
        </div>
      </Card>

      {project && (
        <Card title="Remove" text="The project and its picture are gone for good.">
          <SureButton
            sure="Yes, remove it"
            busy={busy}
            onSure={() =>
              run(
                () => deleteProject(project.id),
                () => {
                  setChanged(false);
                  router.replace(base);
                },
              )
            }
          >
            Remove this project
          </SureButton>
        </Card>
      )}

      <div className="sticky bottom-24 z-10 grid gap-3 rounded-3xl bg-ink p-3 text-white shadow-2xl on-dark lg:bottom-6">
        {problem && (
          <div className="flex items-center gap-3">
            <div className="flex-1">
              <Problem>{explain(problem)}</Problem>
            </div>
            <button type="button" onClick={() => setProblem(null)} className="min-h-10 rounded-full px-3 font-semibold hover:bg-white/15">
              Close
            </button>
          </div>
        )}
        <div className="flex flex-wrap items-center gap-3">
          <p role="status" className="flex-1 ps-3 text-haze max-sm:basis-full max-sm:pt-1">
            {busy ? 'Saving…' : saved ? 'Saved. The website is up to date.' : changed ? 'Not saved yet' : 'No changes'}
          </p>
          <Btn type="submit" value="draft" look="line" busy={busy} className="max-sm:flex-1">
            {project?.published ? 'Take offline' : 'Save as draft'}
          </Btn>
          <Btn type="submit" value="live" busy={busy} className="max-sm:flex-1">
            {project?.published ? 'Save' : 'Put it live'}
          </Btn>
        </div>
      </div>
    </form>
  );
}

function PictureField({ picture, error, onPicture }: { picture: Picture | null; error?: string | undefined; onPicture: (picture: Picture) => void }) {
  const input = useRef<HTMLInputElement>(null);
  const [state, setState] = useState<'idle' | 'busy' | string>('idle');

  const upload = async (file: File | undefined) => {
    if (!file) return;
    if (file.size > 8 * 1024 * 1024) return setState('That is too big. Pictures can be up to 8 MB.');
    setState('busy');
    try {
      // The address of the dashboard is the first part of this page's address.
      const response = await fetch(`/${window.location.pathname.split('/')[1]}/upload`, { method: 'POST', body: file });
      const answer = (await response.json()) as Answer<Picture>;
      if (!answer.ok) return setState(answer.error === 'signed_out' ? 'You were signed out. Open the login in a new tab, sign in, then try again.' : (answer.fields?.image ?? explain(answer)));
      onPicture({ id: answer.id, width: answer.width, height: answer.height });
      setState('idle');
    } catch {
      setState('The upload did not work. Please try again.');
    }
  };

  const problem = state !== 'idle' && state !== 'busy' ? state : error;
  return (
    <div data-invalid={problem ? 'true' : undefined}>
      <p className="font-semibold" id="picture-label">
        Picture
      </p>
      <p className="mt-0.5 leading-snug text-pretty text-slate">A tall screenshot of the whole homepage works best. JPG, PNG, WebP or AVIF, up to 8 MB.</p>
      <div
        onDragOver={(event) => event.preventDefault()}
        onDrop={(event) => {
          event.preventDefault();
          void upload(event.dataTransfer.files[0]);
        }}
        className={`relative mt-2 grid h-64 place-items-center overflow-hidden rounded-2xl border-2 border-dashed bg-mist ${problem ? 'border-coral-dark' : 'border-ink/20'}`}
      >
        {/* eslint-disable-next-line @next/next/no-img-element -- a preview for one person */}
        {picture && <img src={`/media/${picture.id}`} alt="The picture of this project" className="absolute inset-0 size-full object-cover object-top" />}
        <Btn look={picture ? 'line' : 'soft'} busy={state === 'busy'} onClick={() => input.current?.click()} aria-describedby="picture-label" className="relative shadow-lg">
          {state === 'busy' ? 'Uploading…' : picture ? 'Change the picture' : 'Choose a picture'}
        </Btn>
        <input
          ref={input}
          type="file"
          accept="image/jpeg,image/png,image/webp,image/avif"
          hidden
          onChange={(event) => {
            void upload(event.target.files?.[0]);
            event.target.value = '';
          }}
        />
      </div>
      {problem && (
        <p role="alert" className="mt-1.5 font-semibold text-coral-dark">
          {problem}
        </p>
      )}
    </div>
  );
}

function PartsField({ label, name, parts, error, onParts }: { label: string; name: string; parts: Part[]; error?: string | undefined; onParts: (parts: Part[]) => void }) {
  const change = (key: number, part: Partial<Part>) => onParts(parts.map((item) => (item.key === key ? { ...item, ...part } : item)));
  const box = 'block w-full rounded-xl bg-white px-3.5 py-2.5 ring-1 ring-ink/25 ring-inset focus:ring-2 focus:ring-violet focus:outline-none';
  return (
    <fieldset data-invalid={error ? 'true' : undefined}>
      <legend className="font-semibold">{label}</legend>
      <p className="mt-0.5 text-slate">Short points, each with a name and a sentence.</p>
      <ul className="mt-2 grid gap-3">
        {parts.map((part, index) => (
          <li key={part.key} className="grid gap-2 rounded-2xl bg-mist p-3 sm:grid-cols-[14rem_1fr_auto] sm:items-start">
            <input aria-label={`${label}, name ${index + 1}`} name={`${name}-name-${index}`} value={part.name} maxLength={120} placeholder="Name" onChange={(event) => change(part.key, { name: event.target.value })} className={box} />
            <textarea aria-label={`${label}, text ${index + 1}`} name={`${name}-text-${index}`} value={part.text} maxLength={600} rows={2} placeholder="One sentence" onChange={(event) => change(part.key, { text: event.target.value })} className={box} />
            <Btn look="line" small onClick={() => onParts(parts.filter((item) => item.key !== part.key))}>
              Remove
            </Btn>
          </li>
        ))}
      </ul>
      {parts.length < 12 && (
        <Btn look="soft" small className="mt-3" onClick={() => onParts([...parts, { key: ++lastKey, name: '', text: '' }])}>
          Add a point
        </Btn>
      )}
      {error && <p className="mt-1.5 font-semibold text-coral-dark">{error}</p>}
    </fieldset>
  );
}
