import type { ProtagonistId, ProtagonistProfile } from '../types/game';

export const PROTAGONISTS: Record<ProtagonistId, ProtagonistProfile> = {
  lyra: {
    id: 'lyra',
    name: 'Lyra',
    pronounLabel: 'she / her',
    royalTitle: 'Princess of Physionia',
    rulerNoun: 'Queen',
    peachRole: 'handmaid',
    peachSubj: 'she',
    peachSubjCap: 'She',
    peachObj: 'her',
    peachPoss: 'her',
    peachRefl: 'herself',
    portraitSrc: `${import.meta.env.BASE_URL}src/assets/images/protagonist_lyra_1796629638439.jpg`,
    summary:
      'Sheltered within the sunlit galleries of Physionia’s citadel, Lyra rides out believing the crown’s grace reaches every border—until the road tests what mercy and courage truly cost.',
    subj: 'she',
    Subj: 'She',
    obj: 'her',
    poss: 'her',
    Poss: 'Her',
    possPron: 'hers',
    refl: 'herself',
    isPluralVerb: false,
  },
  aldric: {
    id: 'aldric',
    name: 'Aldric',
    pronounLabel: 'he / him',
    royalTitle: 'Prince of Physionia',
    rulerNoun: 'King',
    peachRole: 'squire',
    peachSubj: 'he',
    peachSubjCap: 'He',
    peachObj: 'him',
    peachPoss: 'his',
    peachRefl: 'himself',
    portraitSrc: `${import.meta.env.BASE_URL}src/assets/images/protagonist_aldric_1796629639792.jpg`,
    summary:
      'Raised on court histories and the shadow of his elder brother Graig, Aldric knows the weight of steel and tradition—yet little of the quiet hunger beyond the capital gates.',
    subj: 'he',
    Subj: 'He',
    obj: 'him',
    poss: 'his',
    Poss: 'His',
    possPron: 'his',
    refl: 'himself',
    isPluralVerb: false,
  },
  rory: {
    id: 'rory',
    name: 'Rory',
    pronounLabel: 'they / them',
    royalTitle: 'Royal Heir of Physionia',
    rulerNoun: 'Sovereign',
    peachRole: 'squire',
    peachSubj: 'he',
    peachSubjCap: 'He',
    peachObj: 'him',
    peachPoss: 'his',
    peachRefl: 'himself',
    portraitSrc: `${import.meta.env.BASE_URL}src/assets/images/protagonist_rory_1796629640074.jpg`,
    summary:
      'Quick-eyed and restless inside marble corridors, Rory trusts observation over ceremony—but the wilderness beyond Physionia will force them to weigh every loyalty anew.',
    subj: 'they',
    Subj: 'They',
    obj: 'them',
    poss: 'their',
    Poss: 'Their',
    possPron: 'theirs',
    refl: 'themselves',
    isPluralVerb: true,
  },
};

export const PROTAGONIST_LIST: ProtagonistProfile[] = [
  PROTAGONISTS.lyra,
  PROTAGONISTS.aldric,
  PROTAGONISTS.rory,
];

/** Conjugate English verb cleanly for she/he vs. singular they. */
export function v(p: ProtagonistProfile, singular: string, plural: string): string {
  return p.isPluralVerb ? plural : singular;
}
