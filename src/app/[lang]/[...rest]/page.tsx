import { notFound } from 'next/navigation';

export const dynamic = 'force-dynamic';

/** Every address that no other page answers to. */
export default function NoSuchPage() {
  notFound();
}
