export interface LeadInput {
  name: string;
  email: string;
}

export type LeadErrors = Partial<Record<keyof LeadInput, string>>;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@.]+(\.[^\s@.]+)*\.[A-Za-z]{2,}$/;

export const messages = {
  nameRequired: 'Please enter your name.',
  emailRequired: 'Please enter your email.',
  emailInvalid: 'Please enter a valid email, like you@store.com.',
} as const;

export function validateName(value: string): string | undefined {
  return value.trim() ? undefined : messages.nameRequired;
}

export function validateEmail(value: string): string | undefined {
  const email = value.trim();
  if (!email) return messages.emailRequired;
  return EMAIL_PATTERN.test(email) ? undefined : messages.emailInvalid;
}

export function validateLead(input: LeadInput): LeadErrors {
  const errors: LeadErrors = {};
  const name = validateName(input.name);
  const email = validateEmail(input.email);
  if (name) errors.name = name;
  if (email) errors.email = email;
  return errors;
}
