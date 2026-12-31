'use client';

import { useSyncExternalStore } from 'react';

const never = () => () => {};
const formats: Record<string, Intl.DateTimeFormatOptions> = {
  day: { day: 'numeric', month: 'short', year: 'numeric' },
  time: { day: 'numeric', month: 'short', hour: 'numeric', minute: '2-digit' },
};

/** A date in the time zone of whoever is looking. The server does not know it, so it shows New York first. */
export function When({ at, format = 'time' }: { at: string; format?: 'day' | 'time' }) {
  const show = (timeZone?: string) => new Intl.DateTimeFormat('en-US', { ...formats[format], timeZone }).format(new Date(at));
  const text = useSyncExternalStore(never, () => show(), () => show('America/New_York'));
  return <time dateTime={at}>{text}</time>;
}
