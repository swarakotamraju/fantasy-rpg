import type { MbtiAxisResult, MbtiLetter, MbtiReveal, MbtiScores, RunState } from '../types/game';

interface MbtiMeta {
  archetype: string;
  description: string;
}

const MBTI_CATALOG: Record<string, MbtiMeta> = {
  INTJ: {
    archetype: 'The Silent Strategist',
    description:
      'You look past surface appearances toward long-term truth, weighing every alliance, motive, and system with quiet, unshakeable clarity.',
  },
  INTP: {
    archetype: 'The Keen Questioner',
    description:
      'You dismantle assumptions before acting, seeking the hidden mechanics behind power, betrayal, and survival even in the middle of crisis.',
  },
  ENTJ: {
    archetype: 'The Iron Commander',
    description:
      'When order fractures, you step forward to impose direction, rallying allies and confronting threats head-on with decisive resolve.',
  },
  ENTP: {
    archetype: 'The Quick-Witted Challenger',
    description:
      'You improvise under pressure and test every sacred rule, turning unexpected openings and sharp debate into momentum.',
  },
  INFJ: {
    archetype: 'The Moonlit Confidant',
    description:
      'Guided by quiet conviction and deep empathy, you carry grief inwardly while holding fast to what people could still become.',
  },
  INFP: {
    archetype: 'The Conscience-Bound Pilgrim',
    description:
      'Your choices flow from personal integrity and fierce tenderness—even bitter enemies sense the sincerity behind your sorrow and mercy.',
  },
  ENFJ: {
    archetype: 'The Torchbearer',
    description:
      'You read the unspoken pulse of those around you, uniting wounded companions and transforming shared trial into purpose.',
  },
  ENFP: {
    archetype: 'The Unbound Spark',
    description:
      'Hope and curiosity keep you moving forward; you refuse to let rank, fear, or old walls dictate how you meet another soul.',
  },
  ISTJ: {
    archetype: 'The Oathkeeper',
    description:
      'Grounded in tangible reality and steady endurance, you honor promises through action long after easier paths have collapsed.',
  },
  ISFJ: {
    archetype: 'The Steadfast Shield',
    description:
      'Attentive to the vulnerable and fiercely protective of those in your care, you remember every debt of loyalty and kindness.',
  },
  ESTJ: {
    archetype: 'The Warden of Order',
    description:
      'In chaos you look to concrete facts, clear duty, and immediate protection—holding the line when others hesitate.',
  },
  ESFJ: {
    archetype: 'The Hearthkeeper',
    description:
      'Warm, observant, and deeply invested in the people beside you, you mend fractured trust through presence and shared care.',
  },
  ISTP: {
    archetype: 'The Blade in the Mist',
    description:
      'Calm, practical, and observant in motion, you trust your hands and immediate instincts more than grand speeches.',
  },
  ISFP: {
    archetype: 'The Gentle Wayfarer',
    description:
      'Sensitive to the living world and quiet truth, you act from lived compassion rather than abstract decree.',
  },
  ESTP: {
    archetype: 'The Stormrider',
    description:
      'You meet sudden danger at full stride, seizing the split-second opening before fear or hesitation can take root.',
  },
  ESFP: {
    archetype: 'The Living Heart',
    description:
      'Vivid, courageous, and deeply present with the people around you, you face peril with instinct and open humanity.',
  },
};

function resolveAxis(
  scores: MbtiScores,
  leftCode: MbtiLetter,
  leftName: string,
  rightCode: MbtiLetter,
  rightName: string,
  axisLabel: string,
  tieWinner: MbtiLetter
): MbtiAxisResult {
  const leftVal = Math.max(0, scores[leftCode]);
  const rightVal = Math.max(0, scores[rightCode]);
  const total = leftVal + rightVal;

  if (total === 0) {
    const isLeft = tieWinner === leftCode;
    return {
      axisLabel,
      leftCode,
      leftName,
      rightCode,
      rightName,
      winner: tieWinner,
      leftPercent: isLeft ? 54 : 46,
      rightPercent: isLeft ? 46 : 54,
    };
  }

  let leftPercent = Math.round((leftVal / total) * 100);
  let rightPercent = 100 - leftPercent;

  if (leftPercent === rightPercent) {
    if (tieWinner === leftCode) {
      leftPercent = 52;
      rightPercent = 48;
    } else {
      leftPercent = 48;
      rightPercent = 52;
    }
  }

  const winner = leftPercent > rightPercent ? leftCode : rightCode;

  return {
    axisLabel,
    leftCode,
    leftName,
    rightCode,
    rightName,
    winner,
    leftPercent,
    rightPercent,
  };
}

export function computeMbtiReveal(state: RunState): MbtiReveal {
  const s = state.mbti;

  const ei = resolveAxis(
    s,
    'E',
    'Extraversion',
    'I',
    'Introversion',
    'Energy & Expression',
    state.kayeTrust >= 2 ? 'E' : 'I'
  );
  const sn = resolveAxis(
    s,
    'S',
    'Sensing',
    'N',
    'Intuition',
    'Perception & Focus',
    state.immersedInjuries.length > 0 ? 'S' : 'N'
  );
  const tf = resolveAxis(
    s,
    'T',
    'Thinking',
    'F',
    'Feeling',
    'Judgment & Values',
    state.endingScores.apothecary + state.endingScores.wanderer >
      state.endingScores.reformer + state.endingScores.vengeful
      ? 'F'
      : 'T'
  );
  const jp = resolveAxis(
    s,
    'J',
    'Judging',
    'P',
    'Perceiving',
    'Structure & Instinct',
    state.endingScores.queen + state.endingScores.reformer >=
      state.endingScores.wanderer + state.endingScores.apothecary
      ? 'J'
      : 'P'
  );

  const code = `${ei.winner}${sn.winner}${tf.winner}${jp.winner}`;
  const meta = MBTI_CATALOG[code] ?? MBTI_CATALOG.INFJ;

  return {
    code,
    archetype: meta.archetype,
    description: meta.description,
    axes: [ei, sn, tf, jp],
  };
}
