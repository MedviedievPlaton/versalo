import type { Plan } from '../data/pricing';

declare global {
  interface Window {
    dataLayer: Record<string, unknown>[];
  }
}

export function getDataLayer(): Record<string, unknown>[] {
  window.dataLayer = window.dataLayer || [];
  return window.dataLayer;
}

export function trackLead(plan: Plan['id']): void {
  getDataLayer().push({ event: 'generate_lead', plan });
}
