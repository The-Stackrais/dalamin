import type { Metadata } from 'next';
import { site } from '@/content/site';
import { guard } from '@/lib/dashboard/api';
import '../globals.css';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: 'Dashboard', template: '%s | Dashboard' },
  description: null,
  openGraph: null,
  twitter: null,
  robots: { index: false, follow: false, noarchive: true, nocache: true },
};

export default async function DashboardLayout({ children }: LayoutProps<'/dashboard'>) {
  await guard();
  return (
    <html lang="en" dir="ltr">
      {/* Browser extensions like to write their own attributes here, which React would report as an error. */}
      <body suppressHydrationWarning>
        <div className="min-h-svh bg-mist text-ink">{children}</div>
      </body>
    </html>
  );
}
