import { describe, expect, it } from 'vitest';
import { messages, validateEmail, validateLead, validateName } from '../../src/lib/validation';

describe('validateName', () => {
  it('rejects empty and whitespace-only names', () => {
    expect(validateName('')).toBe(messages.nameRequired);
    expect(validateName('   ')).toBe(messages.nameRequired);
  });

  it('accepts a real name', () => {
    expect(validateName('Ann')).toBeUndefined();
  });
});

describe('validateEmail', () => {
  it('requires a value', () => {
    expect(validateEmail('  ')).toBe(messages.emailRequired);
  });

  it.each(['abc', 'a@b', 'a@b.', 'a b@c.com', '@x.com', 'a@.com', 'a@@b.com', 'a@b.c'])('rejects %s', (email) => {
    expect(validateEmail(email)).toBe(messages.emailInvalid);
  });

  it.each(['ann@store.com', 'ann.lee+shop@my-store.co.uk', ' ann@store.com '])('accepts %s', (email) => {
    expect(validateEmail(email)).toBeUndefined();
  });
});

describe('validateLead', () => {
  it('returns an error per invalid field', () => {
    expect(validateLead({ name: '', email: 'x' })).toEqual({
      name: messages.nameRequired,
      email: messages.emailInvalid,
    });
  });

  it('returns no errors for a valid lead', () => {
    expect(validateLead({ name: 'Ann', email: 'ann@store.com' })).toEqual({});
  });
});
