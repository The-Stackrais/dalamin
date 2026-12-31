export const leadFields = ['name', 'email', 'phone', 'service', 'message'] as const;
export type LeadField = (typeof leadFields)[number];

export type LeadFormState = {
  status: 'idle' | 'sent' | 'invalid' | 'failed' | 'limited';
  errors?: Partial<Record<LeadField, string>>;
  values?: Partial<Record<LeadField, string>>;
};
