import type { IconName } from '../types/icon';

export interface Benefit {
  icon: IconName;
  title: string;
  text: string;
}

export const benefits: Benefit[] = [
  {
    icon: 'bolt',
    title: 'One click, whole store',
    text: 'Products, collections, pages, checkout and emails are translated together. New products are translated automatically as soon as you add them.',
  },
  {
    icon: 'search',
    title: 'Found on Google abroad',
    text: 'Every language gets its own indexable URL with hreflang tags, so shoppers in Germany or Japan find you when they search in their own language.',
  },
  {
    icon: 'pen',
    title: 'Your brand voice, kept',
    text: 'Lock brand names, add a glossary and edit any line in a visual editor. Machine speed, with the final word always yours.',
  },
];
