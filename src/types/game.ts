export type ProtagonistId = 'lyra' | 'aldric' | 'rory';

export interface ProtagonistProfile {
  id: ProtagonistId;
  name: string;
  pronounLabel: string;
  royalTitle: string;
  rulerNoun: string;
  peachRole: string;
  peachSubj: string;
  peachSubjCap: string;
  peachObj: string;
  peachPoss: string;
  peachRefl: string;
  portraitSrc: string;
  summary: string;
  subj: string;
  Subj: string;
  obj: string;
  poss: string;
  Poss: string;
  possPron: string;
  refl: string;
  isPluralVerb: boolean;
}

export type MbtiLetter = 'E' | 'I' | 'S' | 'N' | 'T' | 'F' | 'J' | 'P';
export type MbtiScores = Record<MbtiLetter, number>;

export type EndingId =
  | 'queen'
  | 'apothecary'
  | 'reformer'
  | 'wanderer'
  | 'vengeful'
  | 'dead';

export type SurvivingEndingId = Exclude<EndingId, 'dead'>;

export type TimedSequenceKey = 'ambush' | 'caves' | 'castle';

export interface TimedFailures {
  ambush: boolean;
  caves: boolean;
  castle: boolean;
}

export interface RunHistoryEntry {
  sceneId: string;
  sceneTitle: string;
  choiceLabel: string;
  timedOut: boolean;
}

export interface RunState {
  protagonistId: ProtagonistId;
  currentSceneId: string;
  peachAlive: boolean;
  timedFailures: TimedFailures;
  immersedInjuries: string[];
  kayeTrust: number;
  graigResentment: number;
  endingScores: Record<SurvivingEndingId, number>;
  mbti: MbtiScores;
  flags: Record<string, string>;
  history: RunHistoryEntry[];
  deathLocation?: string;
  deathSummary?: string;
}

export interface ChoiceOption {
  id: string;
  label: (p: ProtagonistProfile, state: RunState) => string;
  mbtiWeights: Partial<MbtiScores>;
  endingWeights: Partial<Record<SurvivingEndingId, number>>;
  kayeTrustDelta?: number;
  graigResentmentDelta?: number;
  flagUpdates?: Record<string, string>;
  reactionProse: (p: ProtagonistProfile, state: RunState) => string[];
  nextSceneId: string;
}

export type SceneIllustration =
  | {
      type: 'image';
      src: string;
      alt: string;
      caption: string;
    }
  | {
      type: 'svg';
      variant: 'rainforest' | 'apothecary' | 'moonlight' | 'waterfall' | 'duel';
      caption: string;
    };

export interface TimeoutOutcome {
  prose: string[];
  nextSceneId: string;
  isFatal: boolean;
  peachDies: boolean;
  injuryNote?: string;
  deathLocation?: string;
  deathSummary?: string;
}

export interface SceneDefinition {
  id: string;
  actLabel: string;
  title: string;
  illustration: SceneIllustration;
  isTimed: boolean;
  timedKey?: TimedSequenceKey;
  warningText?: 'Quick!' | 'Hurry!';
  timerSeconds?: number;
  renderProse: (p: ProtagonistProfile, state: RunState) => string[];
  choices: (p: ProtagonistProfile, state: RunState) => [ChoiceOption, ChoiceOption, ChoiceOption];
  onTimeout?: (p: ProtagonistProfile, state: RunState) => TimeoutOutcome;
}

export interface MbtiAxisResult {
  axisLabel: string;
  leftCode: MbtiLetter;
  leftName: string;
  rightCode: MbtiLetter;
  rightName: string;
  winner: MbtiLetter;
  leftPercent: number;
  rightPercent: number;
}

export interface MbtiReveal {
  code: string;
  archetype: string;
  description: string;
  axes: [MbtiAxisResult, MbtiAxisResult, MbtiAxisResult, MbtiAxisResult];
}

export interface EndingResult {
  id: EndingId;
  title: string;
  subtitle: string;
  paragraphs: string[];
  kayeLegacy: string;
  peachFuture: string;
  graigAftermath: string;
  mbtiReveal: MbtiReveal;
}
