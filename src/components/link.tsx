'use client';

import NextLink from 'next/link';
import { useParams } from 'next/navigation';
import type { ComponentProps } from 'react';
import { isLanguage, localPath, mainLanguage } from '@/lib/language';

export function useLanguage() {
  const { lang } = useParams();
  return isLanguage(lang) ? lang : mainLanguage;
}

type Props = Omit<ComponentProps<typeof NextLink>, 'href'> & { href: string };

/** A link that stays in the language of the page. */
export function Link({ href, ...props }: Props) {
  return <NextLink href={localPath(useLanguage(), href)} {...props} />;
}
