import type {
  EndingId,
  EndingResult,
  ProtagonistProfile,
  RunState,
  SurvivingEndingId,
} from '../types/game';
import { computeMbtiReveal } from './mbtiProfiles';

export interface EndingTeaserMeta {
  id: EndingId;
  title: string;
  hint: string;
}

export const ALL_ENDING_TEASERS: EndingTeaserMeta[] = [
  {
    id: 'queen',
    title: 'Queen Ending',
    hint: 'Step into the citadel crown and mend Physionia through steady, principled rule.',
  },
  {
    id: 'apothecary',
    title: 'Apothecary Ending',
    hint: 'Leave palace luxury behind to carry Kaye’s remedies directly to forgotten doors.',
  },
  {
    id: 'reformer',
    title: 'Reformer Ending',
    hint: 'Stay tied to the throne and overhaul the taxes, clinics, and laws that broke families.',
  },
  {
    id: 'wanderer',
    title: 'Wanderer Ending',
    hint: 'Walk the open roads of Physionia serving towns face to face, unbound by marble walls.',
  },
  {
    id: 'vengeful',
    title: 'Vengeful Sovereign Ending',
    hint: 'Let betrayal harden your grip upon the throne—where justice and vengeance blur.',
  },
  {
    id: 'dead',
    title: 'Dead Lyra / Aldric / Rory',
    hint: 'Hesitate twice when steel or falling stone demands immediate action.',
  },
];

function buildSurvivingEnding(
  id: SurvivingEndingId,
  p: ProtagonistProfile,
  state: RunState
): Omit<EndingResult, 'mbtiReveal'> {
  const peachAlive = state.peachAlive;

  switch (id) {
    case 'queen':
      return {
        id: 'queen',
        title: 'Queen Ending',
        subtitle: `${p.name}, ${p.rulerNoun} of the Sunlit Citadel`,
        paragraphs: [
          `When the Queen stepped back in grief and exhaustion after the coup’s collapse, the court turned to ${p.name}. Choosing duty over retreat, ${p.name} took the crown of Physionia—vowing to become the watchful, just ${p.rulerNoun.toLowerCase()} that Graig refused to be.`,
          `Within ${p.poss} first season on the dais, ${p.name} froze the punishing war-levies Graig had hidden behind, opened the royal granaries, and endowed apothecary houses in the lower wards so no family would ever again beg behind shuttered doors.`,
        ],
        kayeLegacy: `${p.name} honors Kaye’s dying plea—“Live for me”—by refusing the gilded blindness of the old court. Every winter ledger that crosses the royal desk carries an unspoken measure: whether the poorest hearth in the lower city can breathe easier under the crown.`,
        peachFuture: peachAlive
          ? `Peach remains ever at ${p.name}’s side—promoted from loyal ${p.peachRole} to Chief Keeper of the Royal Household and trusted counselor, the one voice in the citadel unafraid to remind the throne of mud, rain, and the people who walked beside them.`
          : `An empty chair stands beside the Queen’s council chamber in quiet remembrance of Peach, lost beneath the mountain crags—reminding ${p.name} of every fragile life trusted to the crown.`,
        graigAftermath: `Graig’s betrayal carved an enduring scar into the royal family, yet ${p.name} refused to rule through his cruelty. Visiting his stone cell only once, ${p.name} left the past behind to protect the living.`,
      };

    case 'apothecary':
      return {
        id: 'apothecary',
        title: 'Apothecary Ending',
        subtitle: `${p.name}, Keeper of the Forest Remedies`,
        paragraphs: [
          `Once the Queen’s throne stood secure and the turncoat captains were stripped of arms, ${p.name} laid ${p.poss} gilded circlet gently on the velvet cushion and walked back down the stone steps of the citadel. Palace luxury felt hollow beside what ${p.subj} had witnessed in the rain.`,
          `Returning to the moss-roofed cottage in the canopy—and opening sister dispensaries along Physionia’s poorer roads—${p.name} apprenticed ${p.refl} to Kaye’s ledgers, mortar, and dried roots. Though still linked to the Queen by quiet letters that shaped fairer medicine charters, ${p.name}’s hands belonged to salves, splints, and doors that never turned away an empty purse.`,
        ],
        kayeLegacy: `${p.name} keeps Kaye’s promise alive in the most literal, tender way—preserving his parents’ formulas, healing strangers regardless of coin or rank, and proving that royal blood need not stand above ordinary pain.`,
        peachFuture: peachAlive
          ? `Peach chose the forest road beside ${p.name} without hesitation, trading royal livery for wool sleeves—organizing herb stores, welcoming nervous villagers at the porch, and steadying ${p.name}’s hand on the hardest nights.`
          : `Whenever ${p.name} mixes willow-bark beside the hearth bench where Peach once lay feverish, Peach’s quiet courage lingers in the room—a sorrow softened by every life saved there since.`,
        graigAftermath: `The memory of Graig’s ambition and Kaye’s sacrifice taught ${p.name} where true worth lives: not in towering stone, but in mending what power breaks.`,
      };

    case 'reformer':
      return {
        id: 'reformer',
        title: 'Reformer Ending',
        subtitle: `${p.name}, Architect of the New Charter`,
        paragraphs: [
          `Rather than ruling by ancient custom or fleeing the court altogether, ${p.name} remained tethered to the throne with a single unshakeable aim: dismantling the machinery that had bled Kaye’s parents dry while the citadel feast halls burned bright.`,
          `Working alongside the recovered Queen and city guildmasters, ${p.name} dismantled Graig’s shadow tax offices, established independent magistrate audits against corruption, funded public apothecary clinics, and seated elected commoners beside noble ministers for the first time in Physionia’s history.`,
        ],
        kayeLegacy: `${p.name} refused to treat Kaye’s death as merely a private grief. By rebuilding the laws and tax charters of the realm, ${p.name} answered Kaye’s plea to live by making sure his parents’ tragedy could never repeat beneath Physionia’s banners.`,
        peachFuture: peachAlive
          ? `Peach became ${p.name}’s sharpest envoy between the palace and the lower city—listening to weavers, dockhands, and healers directly so no new decree was written blind to the streets below.`
          : `Every clinic charter signed in the lower ward bears a quiet dedication to Peach, whose loyalty carried ${p.name} through the dark until the truth could reach the capital.`,
        graigAftermath: `Graig had claimed only iron could hold Physionia together; by proving honest reform could unite crown and commoner, ${p.name} refuted his brother’s bitterness in deed as well as steel.`,
      };

    case 'wanderer':
      return {
        id: 'wanderer',
        title: 'Wanderer Ending',
        subtitle: `${p.name}, Wayfarer of the Open Roads`,
        paragraphs: [
          `When the banners of Physionia were raised once more over a quieted capital, ${p.name} knew marble corridors could no longer contain who ${p.subj} had become. With the Queen’s blessing and a plain weatherproof cloak, ${p.name} stepped beyond the gates with no escort of spears.`,
          `Over the years that followed, ${p.name} became a familiar silhouette from coastal salt-villages to mountain timber camps—helping village healers, settling local disputes, clearing overgrown trade paths, and carrying honest news back to the capital without letting rank seal ${p.obj} away from living souls.`,
        ],
        kayeLegacy: `${p.name} honored Kaye’s “Live for me” by refusing to let grief or royal birth freeze ${p.obj} behind palace glass—choosing instead to stay curious, present, and useful wherever ordinary roads led.`,
        peachFuture: peachAlive
          ? `Peach walked every mile beside ${p.name}, no longer ${p.peachRole} to a sheltered royal, but an equal partner in travel, campfires, and quiet aid across the borderlands.`
          : `On cold mountain passes, ${p.name} still sets an extra cup by the fire for Peach—carrying the memory of their flight forward into every strange town.`,
        graigAftermath: `Graig’s betrayal broke the illusion of sheltered royalty forever, yet instead of turning ${p.name} bitter, the road gave ${p.obj} a wider family across every valley of Physionia.`,
      };

    case 'vengeful':
      return {
        id: 'vengeful',
        title: 'Vengeful Sovereign Ending',
        subtitle: `${p.name}, The Iron-Crowned`,
        paragraphs: [
          `Victory over Graig left the throne intact, yet something heavy and unforgiving settled over ${p.name}’s shoulders. Having felt a brother’s blade and watched Kaye bleed out upon the flagstones, ${p.name} swore no conspirator would ever catch Physionia unguarded again.`,
          `Ascending to power, ${p.name} purged every officer who had wavered, imposed relentless curfews and loyalty oaths upon noble houses, and punished corruption with harshness that frightened even loyal ministers. ${p.Subj} genuinely sought to shield ordinary towns from another coup—lowering food levies while tightening iron vigilance—yet grief blurred the line between firm justice and lingering vengeance.`,
        ],
        kayeLegacy: `Kaye’s dying whisper—“Live for me”—remains ${p.name}’s sharpest, unresolved trial. In quiet midnight hours, ${p.name} wonders whether ruling by fear honors the man who saw humanity beneath the crown, or slowly buries it—leaving open the fragile hope that ${p.name} may yet choose mercy over retribution.`,
        peachFuture: peachAlive
          ? `Peach stays faithfully at ${p.name}’s side—the sole person in the citadel brave enough to challenge ${p.name}’s harshest verdicts, reminding ${p.obj} gently of the compassion that first carried them through the rainforest when ${p.peachSubj} bled upon the forest floor.`
          : `Without Peach’s gentle steadying voice in the throne hall, ${p.name}’s solitude grew sharper—though every harsh decree still pauses whenever ${p.name} recalls the warmth ${p.peachSubj} carried before the caves.`,
        graigAftermath: `Graig sits defeated, yet his shadow lingers whenever ${p.name} mistakes control for safety—a battle inside the new ${p.rulerNoun.toLowerCase()}’s own heart that is not yet finished.`,
      };
  }
}

export function resolveEnding(p: ProtagonistProfile, state: RunState): EndingResult {
  const mbtiReveal = computeMbtiReveal(state);
  const failCount =
    Number(state.timedFailures.ambush) +
    Number(state.timedFailures.caves) +
    Number(state.timedFailures.castle);

  if (failCount >= 2) {
    const deadTitle = `Dead ${p.name}`;
    const peachNote = !state.peachAlive
      ? state.timedFailures.caves && state.timedFailures.ambush
        ? `Peach perished beside ${p.name} in the shattered cavern shelf above the abyss.`
        : `Peach had already been lost in the mountain caves, leaving Kaye alone to mourn them both.`
      : `Peach survived to weep beside Kaye over the fallen ${p.royalTitle.toLowerCase()}.`;

    return {
      id: 'dead',
      title: deadTitle,
      subtitle: state.deathLocation ?? 'Fallen Along the Road of Physionia',
      paragraphs: [
        state.deathSummary ??
          `${p.name} froze when crisis demanded swift resolve, falling before the journey could reach its end.`,
        `Even in tragedy, the choices ${p.name} made along the hunting road, beside the apothecary hearth, and beneath the mountain mist reveal the heart ${p.subj} carried into the dark.`,
      ],
      kayeLegacy: state.timedFailures.caves && state.timedFailures.ambush
        ? `Kaye was left standing alone on the broken cavern arch, carrying the silent grief of those he could not reach in time.`
        : `Kaye knelt beside ${p.name}’s motionless form in the throne hall—his bitter armor shattered too late by the sight of the royal he had begun to trust.`,
      peachFuture: peachNote,
      graigAftermath: `With ${p.name} fallen before the duel could be won, Physionia’s fate hung by a thread against Graig’s ambition.`,
      mbtiReveal,
    };
  }

  // Combine narrative choice affinities with subtle complementary MBTI fit
  // (never portraying any MBTI type as inherently evil or cruel).
  const code = mbtiReveal.code;
  const scores: Record<SurvivingEndingId, number> = {
    queen: state.endingScores.queen,
    apothecary: state.endingScores.apothecary,
    reformer: state.endingScores.reformer,
    wanderer: state.endingScores.wanderer,
    vengeful: state.endingScores.vengeful,
  };

  if (code.includes('J')) scores.queen += 1.5;
  if (code.includes('E') && code.includes('J')) scores.reformer += 1;
  if (code.includes('N') && code.includes('F')) {
    scores.apothecary += 1;
    scores.reformer += 1;
  }
  if (code.includes('I') && code.includes('F')) scores.apothecary += 1.5;
  if (code.includes('P')) scores.wanderer += 2;
  if (code.includes('T') && code.includes('N')) scores.reformer += 1;

  // Vengeful Sovereign only unlocks meaningfully if the player actually made vengeful choices
  if (state.flags.duelOutcome !== 'fierce_retribution' && state.endingScores.vengeful < 4) {
    scores.vengeful = Math.min(scores.vengeful, 1);
  }

  const ordered: SurvivingEndingId[] = ['queen', 'reformer', 'apothecary', 'wanderer', 'vengeful'];
  let bestId: SurvivingEndingId = 'queen';
  let bestVal = -Infinity;
  for (const key of ordered) {
    if (scores[key] > bestVal) {
      bestVal = scores[key];
      bestId = key;
    }
  }

  const built = buildSurvivingEnding(bestId, p, state);
  return {
    ...built,
    mbtiReveal,
  };
}
