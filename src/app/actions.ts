'use server';

import { headers } from 'next/headers';
import { backend } from '@/lib/backend';
import { leadFields, type LeadFormState } from '@/lib/lead-form';

/** Passes the form to the backend, which does the checking and saving. */
export async function sendLead(_previous: LeadFormState, form: FormData): Promise<LeadFormState> {
  const text = (name: string) => {
    const value = form.get(name);
    return typeof value === 'string' ? value : '';
  };
  const values = Object.fromEntries(leadFields.map((name) => [name, text(name)]));

  try {
    const response = await backend('/api/leads', {
      method: 'POST',
      headers: {
        'content-type': 'application/json',
        // The backend limits requests per visitor, so it needs the visitor's address.
        'x-forwarded-for': (await headers()).get('x-forwarded-for') ?? '',
      },
      body: JSON.stringify({ ...values, hp_check: text('hp_check') }),
      signal: AbortSignal.timeout(8000),
    });

    if (response.ok) return { status: 'sent' };
    if (response.status === 429) return { status: 'limited', values };
    if (response.status === 422) {
      const { fields } = (await response.json()) as { fields: LeadFormState['errors'] };
      return { status: 'invalid', errors: fields, values };
    }
    throw new Error(`Backend answered ${response.status}`);
  } catch (error) {
    console.error('Lead form failed:', error);
    return { status: 'failed', values };
  }
}
