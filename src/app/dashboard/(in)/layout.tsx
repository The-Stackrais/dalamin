import Image from 'next/image';
import Link from 'next/link';
import { logout } from '@/app/dashboard/actions';
import { ConfirmProvider } from '@/components/dashboard/act';
import { DashboardNav } from '@/components/dashboard/nav';
import { adminPath } from '@/lib/dashboard/address';
import { getMe } from '@/lib/dashboard/api';

export default async function SignedInLayout({ children }: LayoutProps<'/dashboard'>) {
  const me = await getMe();
  const home = `/${adminPath}`;

  return (
    <ConfirmProvider>
      <div className="lg:grid lg:min-h-svh lg:grid-cols-[17rem_1fr]">
        <aside className="on-dark flex items-center justify-between bg-ink px-4 py-3 text-white sm:px-6 lg:sticky lg:top-0 lg:h-svh lg:flex-col lg:items-stretch lg:p-6">
          <Link href={home} className="rounded-md">
            <Image src="/brand/logo-white.svg" alt="Dalamin dashboard" width={160} height={32} loading="eager" className="h-7 w-auto lg:h-8" />
          </Link>
          <DashboardNav home={home} unread={me.unread} owner={me.role === 'owner'} />
          <div className="flex items-center gap-3 lg:mt-auto lg:block lg:border-t lg:border-white/20 lg:pt-5">
            <p className="hidden leading-snug lg:block">
              <span className="block font-semibold">{me.name}</span>
              <span className="text-haze">{me.role === 'owner' ? 'Owner' : 'Editor'}</span>
            </p>
            <Link href="/" target="_blank" className="hidden rounded-full px-1 py-2 text-haze underline-offset-4 hover:text-white hover:underline sm:inline-block lg:mt-2">
              Open the website
            </Link>
            <form action={logout}>
              <button type="submit" className="min-h-10 rounded-full px-4 font-semibold ring-1 ring-white/30 ring-inset transition-colors hover:bg-white hover:text-ink lg:mt-3 lg:w-full">
                Sign out
              </button>
            </form>
          </div>
        </aside>
        <main id="main" className="mx-auto w-full max-w-6xl min-w-0 px-4 pt-8 pb-32 sm:px-8 lg:px-12 lg:py-12">
          {children}
        </main>
      </div>
    </ConfirmProvider>
  );
}
