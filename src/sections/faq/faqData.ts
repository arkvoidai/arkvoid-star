import type { AccordionItem } from '../../components/primitives';

export const ARKVOID_FAQ_ITEMS: AccordionItem[] = [
  {
    id: 'what-is-arkvoid',
    meta: '01 / OVERVIEW',
    question: 'What is Arkvoid?',
    answer:
      'A persistent fantasy world where AI characters remember you and keep living while you are away, plus the engine and platform behind it. Built by Arkvoid Inc.',
  },
  {
    id: 'is-it-a-game',
    meta: '02 / PRODUCT',
    question: 'Is it a game?',
    answer:
      'Yes, first a playable cultivation world. It is also the base of an engine and platform.',
  },
  {
    id: 'what-is-cultivation',
    meta: '03 / GENRE',
    question: 'What is cultivation?',
    answer:
      'A fantasy genre where people train body and spirit to climb through realms of power.',
  },
  {
    id: 'when-can-i-play',
    meta: '04 / ACCESS',
    question: 'When can I play?',
    answer:
      'There is no release date. The waitlist gets early access first and we publish progress as we build.',
  },
  {
    id: 'need-headset-or-glasses',
    meta: '05 / DEVICES',
    question: 'Do I need a headset or glasses?',
    answer: 'No. Browser and phone come first.',
  },
  {
    id: 'will-it-be-free',
    meta: '06 / PRICING',
    question: 'Will it be free?',
    answer: 'Pricing is not decided. We will say before launch.',
  },
  {
    id: 'real-money-items',
    meta: '07 / POLICY',
    question: 'Can I buy or sell things for real money?',
    answer:
      'No money-linked features are planned. We take legal advice before considering any.',
  },
  {
    id: 'how-ai-characters-work',
    meta: '08 / ENGINE',
    question: 'How do the AI characters work?',
    answer:
      'They speak from a permanent record of events, and the world checks their actions against rules.',
  },
  {
    id: 'raising-money',
    meta: '09 / INVEST',
    question: 'Are you raising money?',
    answer: 'Yes, a small first round. See the Invest section.',
  },
  {
    id: 'build-with-you',
    meta: '10 / TEAM',
    question: 'Can I build with you?',
    answer: 'Yes. We are looking for co-builders.',
  },
  {
    id: 'email-privacy',
    meta: '11 / PRIVACY',
    question: 'What do you do with my email?',
    answer:
      'We use it only for waitlist and progress updates, and you can unsubscribe at any time.',
  },
];

export const buildFaqJsonLd = () => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: ARKVOID_FAQ_ITEMS.map((item) => ({
    '@type': 'Question',
    name: item.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: item.answer,
    },
  })),
});
