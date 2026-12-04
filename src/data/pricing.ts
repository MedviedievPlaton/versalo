export interface Plan {
  id: 'starter';
  name: string;
  price: number;
  currency: 'USD';
  period: 'month';
  summary: string;
  features: string[];
}

export const starterPlan: Plan = {
  id: 'starter',
  name: 'Starter',
  price: 19,
  currency: 'USD',
  period: 'month',
  summary: 'Everything a growing store needs to start selling abroad.',
  features: [
    '30 languages',
    'Up to 2,500 translated words per language',
    'Automatic translation of new products',
    'SEO-ready language URLs',
    'Email support',
  ],
};
