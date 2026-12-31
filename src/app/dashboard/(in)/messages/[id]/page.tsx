import Link from 'next/link';
import { MessageTools, ReplyForm } from '@/components/dashboard/message-tools';
import { Card, PageTitle } from '@/components/dashboard/ui';
import { When } from '@/components/dashboard/when';
import { adminPath } from '@/lib/dashboard/address';
import { getMe, load } from '@/lib/dashboard/api';
import { serviceName } from '@/lib/dashboard/labels';
import type { Message, Reply } from '@/lib/dashboard/types';

export const metadata = { title: 'Message' };

export default async function MessagePage({ params }: PageProps<'/dashboard/messages/[id]'>) {
  const { id } = await params;
  const [{ message }, me] = await Promise.all([load<{ message: Message & { thread: Reply[] } }>(`/messages/${encodeURIComponent(id)}`), getMe()]);
  const base = `/${adminPath}/messages`;
  // Only a number with a country code can be opened in WhatsApp.
  const digits = message.phone?.replace(/^00/, '+').replace(/[^\d+]/g, '') ?? '';
  const whatsapp = /^\+\d{8,15}$/.test(digits) ? `https://wa.me/${digits.slice(1)}` : null;
  const linkLook = 'font-semibold break-words text-violet-dark underline underline-offset-4';

  return (
    <div className="grid gap-7">
      <p>
        <Link href={base} className="font-semibold text-violet-dark underline-offset-4 hover:underline">
          ← All messages
        </Link>
      </p>
      <PageTitle title={message.name} text={<When at={message.createdAt} />}>
        <MessageTools id={message.id} status={message.status} list={base} />
      </PageTitle>

      <div className="grid items-start gap-5 xl:grid-cols-[1fr_20rem]">
        <div className="grid gap-5">
          <Card title="They wrote">
            <p className="text-lg leading-relaxed break-words whitespace-pre-line">{message.message ?? 'No message, only contact details.'}</p>
          </Card>
          {message.thread.map((reply) => (
            <section key={reply.id} className={`rounded-3xl p-5 sm:p-7 ${reply.kind === 'email' ? 'bg-lilac' : 'border-2 border-dashed border-ink/20 bg-white'}`}>
              <p className="flex flex-wrap gap-x-2 text-slate">
                <span className="font-semibold text-ink">{reply.kind === 'email' ? `${reply.who} answered by email` : `${reply.who} left a note`}</span>
                <When at={reply.createdAt} />
              </p>
              <p className="mt-2 text-lg leading-relaxed break-words whitespace-pre-line">{reply.text}</p>
            </section>
          ))}
          <ReplyForm id={message.id} name={message.name} email={message.email} canEmail={me.canEmail && message.email !== ''} />
        </div>

        <Card title="Contact" className="max-xl:-order-1">
          <dl className="grid gap-4 sm:grid-cols-3 xl:grid-cols-1">
            <div>
              <dt className="text-slate">Email</dt>
              <dd>
                <a href={`mailto:${message.email}`} className={linkLook}>
                  {message.email}
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-slate">Phone</dt>
              <dd>
                {message.phone ? (
                  <a href={`tel:${message.phone.replace(/[^\d+]/g, '')}`} className={linkLook}>
                    {message.phone}
                  </a>
                ) : (
                  'Not given'
                )}
                {whatsapp && (
                  <a href={whatsapp} target="_blank" rel="noopener noreferrer" className={`mt-1 block ${linkLook}`}>
                    Open in WhatsApp
                  </a>
                )}
              </dd>
            </div>
            <div>
              <dt className="text-slate">Needs help with</dt>
              <dd className="font-semibold">{serviceName(message.service)}</dd>
            </div>
          </dl>
        </Card>
      </div>
    </div>
  );
}
