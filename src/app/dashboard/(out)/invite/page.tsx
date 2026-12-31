import { InviteForm } from '@/components/dashboard/invite-form';
import { adminPath } from '@/lib/dashboard/address';

export const metadata = { title: 'Welcome' };

export default function InvitePage() {
  return <InviteForm home={`/${adminPath}`} />;
}
