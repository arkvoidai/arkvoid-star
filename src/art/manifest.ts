export type ArtSlotId =
  | 'hero-valley'
  | 'place-mist-valleys'
  | 'place-sect-courtyard'
  | 'place-hall-of-records'
  | 'place-sky-realms'
  | 'place-war-above-clouds'
  | 'place-spirit-beasts'
  | 'place-open-cosmos'
  | 'person-seren'
  | 'person-ione'
  | 'person-veyra'
  | 'person-mirel'
  | 'founder'
  | 'og-image';

export interface ArtSlotSpec {
  id: ArtSlotId;
  title: string;
  aspectRatio: string;
  recommendedPx: string;
  objectPosition: string;
  category: 'world' | 'place' | 'character' | 'founder' | 'meta';
  accent: 'ultramarine' | 'violet' | 'sky' | 'night';
}

export const ART_MANIFEST: Record<ArtSlotId, ArtSlotSpec> = {
  'hero-valley': {
    id: 'hero-valley',
    title: 'Hero Valley Panorama',
    aspectRatio: '16 / 9',
    recommendedPx: '2560 x 1440',
    objectPosition: '50% 45%',
    category: 'world',
    accent: 'ultramarine',
  },
  'place-mist-valleys': {
    id: 'place-mist-valleys',
    title: 'Mist Valleys',
    aspectRatio: '4 / 3',
    recommendedPx: '1600 x 1200',
    objectPosition: '50% 55%',
    category: 'place',
    accent: 'sky',
  },
  'place-sect-courtyard': {
    id: 'place-sect-courtyard',
    title: 'Sect Courtyard',
    aspectRatio: '4 / 3',
    recommendedPx: '1600 x 1200',
    objectPosition: '50% 50%',
    category: 'place',
    accent: 'ultramarine',
  },
  'place-hall-of-records': {
    id: 'place-hall-of-records',
    title: 'Hall of Records',
    aspectRatio: '16 / 10',
    recommendedPx: '1920 x 1200',
    objectPosition: '50% 40%',
    category: 'place',
    accent: 'night',
  },
  'place-sky-realms': {
    id: 'place-sky-realms',
    title: 'Sky Realms',
    aspectRatio: '16 / 9',
    recommendedPx: '1920 x 1080',
    objectPosition: '50% 35%',
    category: 'place',
    accent: 'sky',
  },
  'place-war-above-clouds': {
    id: 'place-war-above-clouds',
    title: 'War Above Clouds',
    aspectRatio: '16 / 10',
    recommendedPx: '1920 x 1200',
    objectPosition: '50% 45%',
    category: 'place',
    accent: 'violet',
  },
  'place-spirit-beasts': {
    id: 'place-spirit-beasts',
    title: 'Spirit Beasts',
    aspectRatio: '4 / 3',
    recommendedPx: '1600 x 1200',
    objectPosition: '50% 50%',
    category: 'place',
    accent: 'ultramarine',
  },
  'place-open-cosmos': {
    id: 'place-open-cosmos',
    title: 'Open Cosmos',
    aspectRatio: '16 / 9',
    recommendedPx: '2240 x 1260',
    objectPosition: '50% 50%',
    category: 'place',
    accent: 'night',
  },
  'person-seren': {
    id: 'person-seren',
    title: 'Seren',
    aspectRatio: '3 / 4',
    recommendedPx: '1200 x 1600',
    objectPosition: '50% 25%',
    category: 'character',
    accent: 'sky',
  },
  'person-ione': {
    id: 'person-ione',
    title: 'Ione',
    aspectRatio: '3 / 4',
    recommendedPx: '1200 x 1600',
    objectPosition: '50% 25%',
    category: 'character',
    accent: 'violet',
  },
  'person-veyra': {
    id: 'person-veyra',
    title: 'Veyra',
    aspectRatio: '3 / 4',
    recommendedPx: '1200 x 1600',
    objectPosition: '50% 25%',
    category: 'character',
    accent: 'ultramarine',
  },
  'person-mirel': {
    id: 'person-mirel',
    title: 'Mirel',
    aspectRatio: '3 / 4',
    recommendedPx: '1200 x 1600',
    objectPosition: '50% 25%',
    category: 'character',
    accent: 'night',
  },
  founder: {
    id: 'founder',
    title: 'Manish Talukdar',
    aspectRatio: '4 / 5',
    recommendedPx: '1200 x 1500',
    objectPosition: '50% 20%',
    category: 'founder',
    accent: 'ultramarine',
  },
  'og-image': {
    id: 'og-image',
    title: 'OpenGraph Share Card',
    aspectRatio: '1200 / 630',
    recommendedPx: '1200 x 630',
    objectPosition: '50% 50%',
    category: 'meta',
    accent: 'ultramarine',
  },
};

export const ART_SLOT_LIST = Object.values(ART_MANIFEST);
