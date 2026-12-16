import type { ArtSlotId } from '../../art/manifest';

export interface PlaceSpec {
  index: string;
  id: ArtSlotId;
  name: string;
  line: string;
}

export const PLACES_DATA: PlaceSpec[] = [
  {
    index: '01',
    id: 'place-mist-valleys',
    name: 'The Mist Valleys',
    line: 'Rivers of cloud between mountains no one has finished climbing.',
  },
  {
    index: '02',
    id: 'place-sect-courtyard',
    name: 'The Sect Courtyard',
    line: 'Where the first world begins, and where the first people live.',
  },
  {
    index: '03',
    id: 'place-hall-of-records',
    name: 'The Hall of Records',
    line: 'Quiet rooms where the world keeps what it has learned.',
  },
  {
    index: '04',
    id: 'place-sky-realms',
    name: 'The Sky Realms',
    line: 'Floating halls for those who have climbed high enough to leave the ground.',
  },
  {
    index: '05',
    id: 'place-war-above-clouds',
    name: 'The War Above the Clouds',
    line: 'When cultivators fight, the sky pays for it.',
  },
  {
    index: '06',
    id: 'place-spirit-beasts',
    name: 'The Spirit Beasts',
    line: 'Old creatures with their own memories, and their own terms.',
  },
  {
    index: '07',
    id: 'place-open-cosmos',
    name: 'The Open Cosmos',
    line: 'At the highest realms, the world is no longer the limit.',
  },
];

export interface RealmSpec {
  index: string;
  name: string;
  description: string;
  emblem: 'ring' | 'orbit' | 'crucible' | 'braid' | 'lattice' | 'aperture' | 'sealed';
  sealed?: boolean;
}

export const REALMS_DATA: RealmSpec[] = [
  {
    index: '01',
    name: 'Origin Veil',
    description:
      'Where every path begins. The first breath of spirit, felt but not yet controlled.',
    emblem: 'ring',
  },
  {
    index: '02',
    name: 'Spirit Abyss',
    description:
      'The first descent inward. Spirit deepens, and so does the risk.',
    emblem: 'orbit',
  },
  {
    index: '03',
    name: 'Astral Crucible',
    description:
      'The body is tested by starlight. Many climbers stop here.',
    emblem: 'crucible',
  },
  {
    index: '04',
    name: 'Eternal Soul',
    description:
      'Life stretches past a single lifetime. Memory becomes power.',
    emblem: 'braid',
  },
  {
    index: '05',
    name: 'Law Dominion',
    description:
      'The rules of the world stop being obstacles and start being tools.',
    emblem: 'lattice',
  },
  {
    index: '06',
    name: 'Void Sovereignty',
    description:
      'Mastery over emptiness itself. Few have returned to describe it.',
    emblem: 'aperture',
  },
  {
    index: '07',
    name: 'Sealed',
    description: 'Sealed. Not yet revealed.',
    emblem: 'sealed',
    sealed: true,
  },
  {
    index: '08',
    name: 'Sealed',
    description: 'Sealed. Not yet revealed.',
    emblem: 'sealed',
    sealed: true,
  },
  {
    index: '09',
    name: 'Sealed',
    description: 'Sealed. Not yet revealed.',
    emblem: 'sealed',
    sealed: true,
  },
];

export interface PersonSpec {
  id: 'person-seren' | 'person-ione' | 'person-veyra' | 'person-mirel';
  index: string;
  name: string;
  role: string;
  remembers: string;
  wants: string;
  accentLabel: string;
}

export const PEOPLE_DATA: PersonSpec[] = [
  {
    id: 'person-seren',
    index: '01',
    name: 'Seren Vael',
    role: 'Warden of the East Gate',
    remembers: 'You carried her wounded student down the mountain.',
    wants: "To earn back her master's trust.",
    accentLabel: 'EAST GATE · GUARD',
  },
  {
    id: 'person-ione',
    index: '02',
    name: 'Ione Marrow',
    role: 'Alchemist of the Lantern Terrace',
    remembers: 'The herb you promised to bring.',
    wants: 'To finish the elixir her teacher left unfinished.',
    accentLabel: 'LANTERN TERRACE · ALCHEMY',
  },
  {
    id: 'person-veyra',
    index: '03',
    name: 'Veyra Ashgrove',
    role: 'Keeper of the Spirit Beasts',
    remembers: 'Which beast let you come near.',
    wants: 'To find the nest that went missing.',
    accentLabel: 'BEAST GROUNDS · KEEPER',
  },
  {
    id: 'person-mirel',
    index: '04',
    name: 'Mirel Dawnquill',
    role: 'Archivist of the Hall of Records',
    remembers: 'Every question you have asked her.',
    wants: 'To protect a record someone wants erased.',
    accentLabel: 'HALL OF RECORDS · ARCHIVE',
  },
];
