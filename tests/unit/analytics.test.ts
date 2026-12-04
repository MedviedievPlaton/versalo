// @vitest-environment jsdom
import { beforeEach, describe, expect, it } from 'vitest';
import { trackLead } from '../../src/lib/analytics';

describe('trackLead', () => {
  beforeEach(() => {
    delete (window as Partial<Window>).dataLayer;
  });

  it('creates dataLayer and pushes exactly the generate_lead event', () => {
    trackLead('starter');
    expect(window.dataLayer).toEqual([{ event: 'generate_lead', plan: 'starter' }]);
  });

  it('keeps events pushed before it', () => {
    window.dataLayer = [{ event: 'gtm.js' }];
    trackLead('starter');
    expect(window.dataLayer).toHaveLength(2);
  });
});
