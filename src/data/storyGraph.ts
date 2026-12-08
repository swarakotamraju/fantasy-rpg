import type { ProtagonistProfile, RunState, SceneDefinition } from '../types/game';

export const SCENE_ORDER = [
  'hunting_trip',
  'hunting_ambush',
  'rainforest_beast',
  'kaye_threshold',
  'moonlight_promise',
  'mountain_trail',
  'mountain_caves_peril',
  'waterfall_conduit',
  'castle_betrayal',
  'castle_battle_timed',
  'final_duel',
] as const;

function countPriorFailures(state: RunState): number {
  let count = 0;
  if (state.timedFailures.ambush) count += 1;
  if (state.timedFailures.caves) count += 1;
  if (state.timedFailures.castle) count += 1;
  return count;
}

export const STORY_SCENES: Record<string, SceneDefinition> = {
  hunting_trip: {
    id: 'hunting_trip',
    actLabel: 'Act I · The Wilderness of Physionia',
    title: 'The Royal Hunting Party',
    illustration: {
      type: 'image',
      src: `${import.meta.env.BASE_URL}src/assets/images/scene_hunting_ambush_1796629640749.jpg`,
      alt: 'Royal riders moving along a sunlit pine forest trail in Physionia',
      caption: 'The border pines of Physionia beneath early morning mist.',
    },
    isTimed: false,
    renderProse: (p: ProtagonistProfile) => [
      `Dawn bled gold across the tall pines of Physionia as ${p.name} rode beside ${p.poss} older brother Graig along the moss-soft ridge. Behind them clattered a disciplined company of huntsmen and huntswomen draped in the emerald and gilt wool of the royal house, while Peach kept pace near ${p.name}’s stirrup—always attentive as ${p.poss} trusted ${p.peachRole}.`,
      `Graig had insisted on this expedition away from the capital’s marble halls, promising clear air and uncomplicated days before winter settled over the crown. Even now, ${p.poss} elder brother rode tall in the saddle, scanning the treeline with a practiced, unreadable calm.`,
      `Yet the forest felt strangely hushed. Fewer woodcutters’ cottages showed smoke in the valley below than ${p.name} remembered from childhood summers, and the guards at the rear spoke in clipped, uneasy murmurs.`,
    ],
    choices: (p: ProtagonistProfile) => [
      {
        id: 'hunt_scout',
        label: () => 'Spur ahead toward Graig and ask why the valleys below look so empty.',
        mbtiWeights: { E: 2, N: 1, T: 1 },
        endingWeights: { reformer: 2, queen: 1 },
        flagUpdates: { huntFocus: 'asked_villages' },
        reactionProse: () => [
          `${p.name} urged ${p.poss} mare up beside Graig’s dark destrier and gestured toward the cold chimneys in the valley. Graig’s jaw tightened only for an instant before he smoothed it into a reassuring half-smile.`,
          `“Lean harvests make quiet hearths,” Graig replied evenly. “Keep your eyes on the stag trail, little sibling. Today is for riding, not council ledgers.” Before ${p.name} could press further, a sharp whistle split the pines.`,
        ],
        nextSceneId: 'hunting_ambush',
      },
      {
        id: 'hunt_observe',
        label: () => 'Hang back slightly, watching the escort’s formation and the shadowed brush.',
        mbtiWeights: { I: 2, S: 2, J: 1 },
        endingWeights: { queen: 1, vengeful: 1 },
        flagUpdates: { huntFocus: 'watched_troops' },
        reactionProse: () => [
          `Saying nothing, ${p.name} slowed ${p.poss} mount a half-length behind Graig. ${p.Subj} noticed how the outriders’ bows were already strung—and how none of them were looking toward the deer tracks in the mud.`,
          `A cold knot tightened under ${p.name}’s ribs just as Peach caught ${p.poss} eye with a silent, troubled nod. Then steel hissed through the air.`,
        ],
        nextSceneId: 'hunting_ambush',
      },
      {
        id: 'hunt_peach',
        label: () => 'Ride close to Peach and trade quiet stories to lift the company’s mood.',
        mbtiWeights: { E: 1, F: 2, P: 1 },
        endingWeights: { apothecary: 1, wanderer: 2 },
        flagUpdates: { huntFocus: 'comforted_peach' },
        reactionProse: () => [
          `${p.name} leaned over to share a low, dry remark about the chilly mist, coaxing a grateful smile from Peach—though Peach’s fingers still lingered near the hilt of ${p.name}’s spare hunting knife.`,
          `“I only hope the road home feels warmer than this trail,” Peach murmured. The words had barely left Peach’s lips when the forest erupted.`,
        ],
        nextSceneId: 'hunting_ambush',
      },
    ],
  },

  hunting_ambush: {
    id: 'hunting_ambush',
    actLabel: 'Act I · Betrayal in the Pines',
    title: 'Ambush on the Trail',
    illustration: {
      type: 'image',
      src: `${import.meta.env.BASE_URL}src/assets/images/scene_hunting_ambush_1796629640749.jpg`,
      alt: 'Riders caught in an ambush along a misty forest road',
      caption: 'Arrows fly from their own royal escort.',
    },
    isTimed: true,
    timedKey: 'ambush',
    warningText: 'Quick!',
    timerSeconds: 5,
    renderProse: (p: ProtagonistProfile) => [
      `A bowstring snapped from the rear rank. An arrow slammed into the shoulder of ${p.name}’s mare, sending the horse rearing in terror!`,
      `Before ${p.name} could steady the reins, another volley hissed past—fired by their own Physionia huntsmen. Graig wheeled his warhorse between the archers and ${p.name}, drawing steel with a fierce roar: “Ride! Get out of the trees—save yourself!”`,
    ],
    choices: (p: ProtagonistProfile) => [
      {
        id: 'ambush_aid_graig',
        label: () => 'Pull Graig’s bridle toward the cover beside you before breaking away.',
        mbtiWeights: { F: 2, E: 1, J: 1 },
        endingWeights: { queen: 2, vengeful: 1 },
        flagUpdates: { ambushChoice: 'tried_save_graig' },
        reactionProse: () => [
          `${p.name} kicked free of the dying mare and lunged back to drag Graig’s horse toward the pines, shouting his name over the whinnying panic. Graig shoved ${p.obj} hard toward Peach’s mount instead. “Go! Do not throw your life away here!”`,
          `Peach hauled ${p.name} onto the crupper and spurred hard down the ravine. Looking back through the birch trunks, ${p.name} saw a dark fletched shaft strike Graig square in the chest. He slumped sideways into the ferns. Heart torn open with grief, ${p.name} and Peach rode until the trees thickened—then realized their horses’ royal banners and gilded saddles would betray them anywhere in Physionia. They stripped their packs and vanished into the deep woods on foot.`,
        ],
        nextSceneId: 'rainforest_beast',
      },
      {
        id: 'ambush_tactical_cover',
        label: () => 'Vault clear of the falling horse, seize Peach’s hand, and roll into the fern gully.',
        mbtiWeights: { S: 2, T: 2, P: 1 },
        endingWeights: { wanderer: 2, reformer: 1 },
        flagUpdates: { ambushChoice: 'swift_escape' },
        reactionProse: () => [
          `${p.name} vaulted off the collapsing mare mid-fall, caught Peach by the wrist, and dove down the moss-slick embankment while arrows splintered the bark overhead.`,
          `From a ridge above, ${p.name} caught one terrible glimpse: Graig holding the narrow trail alone as a bolt struck him from the saddle and dropped him into the bracken. Swallowing a ragged sob, ${p.name} forced ${p.refl} to keep moving. Knowing every gilded bridle and Physionia crest on their stray mounts marked them for hunters, ${p.name} and Peach abandoned the horses altogether and fled deep into the rainforest on foot.`,
        ],
        nextSceneId: 'rainforest_beast',
      },
      {
        id: 'ambush_confront',
        label: () => 'Call out to the turncoat riders, demanding who bought their treason, while backing clear.',
        mbtiWeights: { E: 2, N: 1, J: 1 },
        endingWeights: { reformer: 2, vengeful: 1 },
        flagUpdates: { ambushChoice: 'challenged_traitors' },
        reactionProse: () => [
          `“Whose silver pays you to shoot the royal line?” ${p.name} shouted as ${p.subj} snatched a fallen cloak and backed beside Peach toward the drop-off. No soldier answered—only raised crossbows and dead, disciplined eyes.`,
          `At the crest of the ridge, Graig cried out one last warning before an arrow caught him beneath the collarbone and felled him from view. Sick with shock, ${p.name} let Peach pull ${p.obj} into the thicket. The horses’ royal tack and emerald-gold livery were beacons to any pursuer; leaving them behind, the two of them plunged on foot into the shadowed rainforest.`,
        ],
        nextSceneId: 'rainforest_beast',
      },
    ],
    onTimeout: (p: ProtagonistProfile) => ({
      prose: [
        `${p.name} froze for two fatal heartbeats, staring at the familiar emerald coats turned lethal. The wounded mare collapsed sideways, pinning ${p.poss} boot for a breathless second as an arrow sliced a hot crimson line across ${p.poss} left shoulder.`,
        `Peach lunged back through the ferns and wrenched ${p.name} free by the collar just before the second volley fell. Through tearing eyes, ${p.name} saw Graig take an arrow to the chest and fall behind the ridge. Nursing the stinging cut on ${p.poss} shoulder, ${p.name} fled with Peach—abandoning their royal-bannered horses in the brush to disappear into the rainforest on foot.`,
      ],
      nextSceneId: 'rainforest_beast',
      isFatal: false,
      peachDies: false,
      injuryNote: 'arrow-grazed left shoulder',
    }),
  },

  rainforest_beast: {
    id: 'rainforest_beast',
    actLabel: 'Act II · The Emerald Rainforest',
    title: 'Teeth in the Undergrowth',
    illustration: {
      type: 'svg',
      variant: 'rainforest',
      caption: 'Dense canopy and moss-choked ravines far from royal roads.',
    },
    isTimed: false,
    renderProse: (p: ProtagonistProfile, state: RunState) => {
      const injuryLine = state.immersedInjuries.length
        ? ` Every damp mile made the arrow-gash on ${p.poss} left shoulder throb beneath ${p.poss} torn tunic.`
        : '';
      return [
        `For two breathless days, ${p.name} and Peach pushed deeper under the dripping rainforest canopy. Everything they had trusted—their escort, the capital road, even Graig’s warmth—felt torn away in a single morning.${injuryLine}`,
        `Graig’s death sat like cold iron in ${p.name}’s chest, leaving no time to mourn while unseen pursuers might still beat the trails. Peach walked ahead with stubborn grit, checking water skins and tearing strips of royal gold braid off their sleeves so nothing would glint in the gloom.`,
        `Then the fern wall exploded. A gaunt, razor-clawed stalker-cat burst from an overhanging limb and knocked Peach sprawling across the wet roots!`,
      ];
    },
    choices: (p: ProtagonistProfile) => [
      {
        id: 'beast_blade',
        label: () => 'Charge straight into the beast’s path with your hunting knife drawn.',
        mbtiWeights: { S: 2, E: 1, T: 1 },
        endingWeights: { queen: 1, vengeful: 1 },
        flagUpdates: { beastDefense: 'steel' },
        reactionProse: () => [
          `${p.name} threw ${p.refl} forward without hesitation, slashing across the predator’s muzzle before it could lock its jaws. Snarling, the beast whipped back into the mist—but not before its claws raked deep across Peach’s forearm and ribs.`,
          `${p.name} dropped to Peach’s side, tearing linen to bind the bleeding. Peach’s breath came shallow and hot. Without real medicine soon, infection would claim ${p.poss} loyal ${p.peachRole}.`,
        ],
        nextSceneId: 'kaye_threshold',
      },
      {
        id: 'beast_branch',
        label: () => 'Hurl a heavy fallen bough and roar to draw its eyes while dragging Peach clear.',
        mbtiWeights: { E: 1, F: 2, P: 1 },
        endingWeights: { apothecary: 1, wanderer: 2 },
        flagUpdates: { beastDefense: 'distraction' },
        reactionProse: () => [
          `Catching up a mossy cedar limb, ${p.name} cracked it against the trunk beside the beast and hauled Peach backward behind a buttress root. The cat snapped wildly once—raking Peach’s side—before bolting from the sudden clamor.`,
          `Peach tried to force a weak joke, though blood soaked swiftly through the torn cloak. ${p.name} hoisted Peach’s arm across ${p.poss} shoulders and went searching urgently for smoke, shelter, or a healer.`,
        ],
        nextSceneId: 'kaye_threshold',
      },
      {
        id: 'beast_fire',
        label: () => 'Strike flint against sap-soaked bark to flare blinding fire between them.',
        mbtiWeights: { N: 2, T: 1, J: 1 },
        endingWeights: { reformer: 1, apothecary: 2 },
        flagUpdates: { beastDefense: 'fire' },
        reactionProse: () => [
          `${p.name} snapped resinous kindling against steel, sending bright sparks roaring up a pitch-coated vine right in the predator’s face. The stalker-cat hissed and recoiled into the ferns, though its first strike had already torn deep gashes into Peach’s shoulder.`,
          `With Peach trembling from shock and blood loss, ${p.name} swore under ${p.poss} breath not to lose anyone else to the wilderness, pressing onward until a thin ribbon of woodsmoke curled above the canopy.`,
        ],
        nextSceneId: 'kaye_threshold',
      },
    ],
  },

  kaye_threshold: {
    id: 'kaye_threshold',
    actLabel: 'Act II · The Forest Apothecary',
    title: 'Bitter Roots & Old Debts',
    illustration: {
      type: 'svg',
      variant: 'apothecary',
      caption: 'A moss-shingled apothecary cottage hidden beneath the canopy.',
    },
    isTimed: false,
    renderProse: (p: ProtagonistProfile) => [
      `At dusk, ${p.name} pounded on the timber door of a crooked, herb-scented cabin. A lean young man with soot on his knuckles and dark, watchful eyes cracked the latch—then froze the moment he saw the deep emerald weave and silver-stitched collar of Physionia beneath the mud.`,
      `“Take your royal colors back to the road,” Kaye said coldly, his hand tightening to shut the door. “I have nothing for the palace.” Only when Peach swayed against the doorframe, pale and drenched in blood, did Kaye’s expression crack. Swearing softly under his breath, he pulled the door wide and barked at ${p.name} to lay Peach onto the hearth bench.`,
      `Hours later, with Peach’s wounds stitched and fever damped by crushed willow-bark, ${p.name} sat across from Kaye over two tin mugs of bitter tea and asked plainly why he hated the royal family so fiercely. Kaye stared into the coals. “My parents kept an apothecary shop in the lower city,” he said evenly. “When your crown’s taxes choked the weavers and dockhands dry, folks stopped being able to buy salves. My parents lowered prices. Then they gave remedies away for free. They died in an unheated room with empty shelves while the citadel lit torches for winter banquets.”`,
    ],
    choices: (p: ProtagonistProfile) => [
      {
        id: 'kaye_defend',
        label: () => 'Defend the royal family—insist the crown keeps the borders safe and cannot see every hidden hardship.',
        mbtiWeights: { J: 2, T: 1, S: 1 },
        endingWeights: { queen: 2, vengeful: 1 },
        kayeTrustDelta: -1,
        flagUpdates: { kayeDebate: 'defended' },
        reactionProse: () => [
          `Kaye let out a sharp, humorless laugh. “Cannot see? The tax collectors had very sharp eyes when they counted every copper jar on our counter.” He turned away to pack dried roots into oilskin, his jaw set like flint.`,
          `Still, when ${p.name} asked him—for Peach’s survival and the long road back—to travel with them, Kaye didn’t even look round. “I would never walk beside a royal to save your house’s throne. Go to sleep. You leave at dawn.”`,
        ],
        nextSceneId: 'moonlight_promise',
      },
      {
        id: 'kaye_uncertain',
        label: () => 'Admit uncertainty—confess you never knew how steeply those taxes crushed families like his.',
        mbtiWeights: { F: 2, N: 1, I: 1 },
        endingWeights: { reformer: 2, apothecary: 2 },
        kayeTrustDelta: 2,
        flagUpdates: { kayeDebate: 'admitted' },
        reactionProse: () => [
          `Kaye looked up sharply, studying ${p.name}’s face for courtly pretense—and finding none, only quiet dismay. His shoulders eased a fraction, though the bitterness stayed in his voice. “Ignorance inside velvet walls still starves people outside them.”`,
          `When ${p.name} quietly asked if he would join their journey because Peach might not survive the mountain crossings without his skill, Kaye shook his head once. “I heal who crosses my threshold. I will not serve Physionia’s crown.”`,
        ],
        nextSceneId: 'moonlight_promise',
      },
      {
        id: 'kaye_challenge',
        label: () => 'Challenge Kaye’s accusation—ask why he blames you personally for laws written before you held power.',
        mbtiWeights: { T: 2, E: 1, P: 1 },
        endingWeights: { wanderer: 1, vengeful: 1, reformer: 1 },
        kayeTrustDelta: 1,
        flagUpdates: { kayeDebate: 'challenged' },
        reactionProse: () => [
          `Kaye’s eyes flashed, meeting ${p.name}’s stare without blinking. “Because you wear their colors, eat their grain, and never once asked who paid for it until your own blood ran in the mud.” Yet there was a flicker of grudging respect that ${p.name} hadn’t cowered or lied.`,
          `Even so, when ${p.name} asked him to accompany them toward the capital with his medicines, Kaye snapped his satchel shut. “Do not ask me to lift a finger for your family. Rest until morning—then leave.”`,
        ],
        nextSceneId: 'moonlight_promise',
      },
    ],
  },

  moonlight_promise: {
    id: 'moonlight_promise',
    actLabel: 'Act II · Beneath the Silver Canopy',
    title: 'The Debt Under Moonlight',
    illustration: {
      type: 'svg',
      variant: 'moonlight',
      caption: 'Silver moonlight falling across the apothecary’s quiet clearing.',
    },
    isTimed: false,
    renderProse: (p: ProtagonistProfile, state: RunState) => {
      const shoulderText = state.immersedInjuries.length
        ? ` ${p.Poss} bruised shoulder ached quietly in the damp night air.`
        : '';
      return [
        `Long after Peach’s breathing evened out beside the hearth, ${p.name} slipped outside onto the damp moss steps. Alone under the pale silver moonlight, the composure ${p.subj} had held together since the ambush finally gave way. ${p.Subj} bowed ${p.poss} forehead to ${p.poss} knees and wept silently for Graig—remembering the brother who had ridden at ${p.poss} side and stood between ${p.obj} and a hail of royal arrows.${shoulderText}`,
        `Inside the shadowed doorway, unseen by ${p.name}, Kaye stood motionless with a kettle in his hand, listening to the quiet, unguarded grief before stepping noiselessly back into the dark.`,
        `At sunrise, Kaye appeared on the porch with a canvas herb-pack strapped across his shoulders and a walking staff in hand. “Peach’s stitches will tear in the mountain wet without someone who knows how to dress them,” he said stiffly, avoiding ${p.name}’s eyes. “I’m coming until your ${p.peachRole} is out of danger—not a league farther. And you owe me a promise, royal. When I name it, you keep it.”`,
      ];
    },
    choices: (p: ProtagonistProfile) => [
      {
        id: 'promise_grateful',
        label: () => 'Give your word openly and thank him—even if he insists it is only for Peach.',
        mbtiWeights: { F: 2, E: 1, J: 1 },
        endingWeights: { apothecary: 2, queen: 1 },
        kayeTrustDelta: 2,
        flagUpdates: { promiseTone: 'grateful' },
        reactionProse: () => [
          `${p.name} inclined ${p.poss} head without royal pride. “You have my word, Kaye. And thank you—for Peach, and for coming.” Kaye muttered something irritable under his breath and shouldered past onto the trail, though his step wasn’t quite as cold as the night before.`,
        ],
        nextSceneId: 'mountain_trail',
      },
      {
        id: 'promise_cautious',
        label: () => 'Accept his terms calmly—swear the promise, while making clear you watch your own back too.',
        mbtiWeights: { T: 2, I: 1, J: 1 },
        endingWeights: { reformer: 2, vengeful: 1 },
        kayeTrustDelta: 1,
        flagUpdates: { promiseTone: 'measured' },
        reactionProse: () => [
          `“A blank promise is a steep price,” ${p.name} said evenly, “yet Peach’s life is worth more than caution. You have it.” Kaye gave one brisk nod. “Good. Try not to slow us down with your boots.”`,
        ],
        nextSceneId: 'mountain_trail',
      },
      {
        id: 'promise_playful',
        label: () => 'Smile faintly despite the weariness and agree—asking only that he stop calling you “royal.”',
        mbtiWeights: { P: 2, E: 1, N: 1 },
        endingWeights: { wanderer: 2, apothecary: 1 },
        kayeTrustDelta: 2,
        flagUpdates: { promiseTone: 'candid' },
        reactionProse: () => [
          `“Agreed,” ${p.name} replied dryly. “Though if we’re sharing rain and stale bread for days, my name is ${p.name}.” Peach let out a soft laugh from behind them, and even Kaye’s mouth twitched toward something almost like amusement before he turned up the ridge.`,
        ],
        nextSceneId: 'mountain_trail',
      },
    ],
  },

  mountain_trail: {
    id: 'mountain_trail',
    actLabel: 'Act III · The High Crags',
    title: 'Three Voices in the Mist',
    illustration: {
      type: 'image',
      src: `${import.meta.env.BASE_URL}src/assets/images/scene_mountain_caves_1796629640716.jpg`,
      alt: 'Lantern-lit stone ledges descending into misty mountain caverns',
      caption: 'The cold stone thresholds beneath Physionia’s eastern peaks.',
    },
    isTimed: false,
    renderProse: (p: ProtagonistProfile) => [
      `Higher in the slate peaks, rain turned to drifting mist as the three of them crept into a vast network of limestone caverns to evade patrols along the highway. Kaye remained prickly and guarded—snapping whenever ${p.name} stumbled on wet stone, mocking palace manners—yet he silently shared dried pear slices and checked Peach’s bandages at every halt.`,
      `Peach walked lightly despite the ache in ${p.peachPoss} side, smoothly stepping between their barbs with quiet questions or dry wit whenever silence turned sharp. Around a smoking tallow lantern, Kaye finally muttered: “Once we clear these caverns, what makes you think your mother’s throne room isn’t already hollowed out by the same traitors who shot your brother?”`,
    ],
    choices: (p: ProtagonistProfile) => [
      {
        id: 'trail_hope',
        label: () => 'Tell Kaye honestly you don’t know—only that Graig died so the Queen wouldn’t stand alone.',
        mbtiWeights: { F: 2, I: 1, N: 1 },
        endingWeights: { queen: 2, apothecary: 1 },
        kayeTrustDelta: 2,
        flagUpdates: { caveMood: 'honest' },
        reactionProse: () => [
          `Kaye studied the flame of the lantern for a long, quiet beat. Beside them, Peach placed a steady hand on ${p.name}’s sleeve. “Then we make sure your brother didn’t buy us time for nothing,” Peach said softly. Kaye only grunted—and led them deeper into the echoing dark.`,
        ],
        nextSceneId: 'mountain_caves_peril',
      },
      {
        id: 'trail_strategy',
        label: () => 'Remind him that traitors expect silence and fear—returning alive is how we shatter their lie.',
        mbtiWeights: { T: 2, J: 2, E: 1 },
        endingWeights: { reformer: 2, vengeful: 1 },
        kayeTrustDelta: 1,
        flagUpdates: { caveMood: 'tactical' },
        reactionProse: () => [
          `“Practical, at least,” Kaye muttered, shifting his satchel. “If you speak to the Queen half as clearly as that, maybe she’ll listen before the ceiling falls in.” Peach smiled faintly—before dust began trickling from the cavern arch ahead.`,
        ],
        nextSceneId: 'mountain_caves_peril',
      },
      {
        id: 'trail_truth',
        label: () => 'Promise Kaye that whatever waits in the castle, you will remember what the lower city endured.',
        mbtiWeights: { N: 2, F: 1, P: 1 },
        endingWeights: { reformer: 2, wanderer: 1, apothecary: 1 },
        kayeTrustDelta: 2,
        flagUpdates: { caveMood: 'reflective' },
        reactionProse: () => [
          `Kaye paused mid-step, glancing back over his shoulder. “Words are cheap in the dark,” he said—yet his voice lacked its earlier venom. “Keep walking, ${p.name}. And keep your eyes on the ledge.”`,
        ],
        nextSceneId: 'mountain_caves_peril',
      },
    ],
  },

  mountain_caves_peril: {
    id: 'mountain_caves_peril',
    actLabel: 'Act III · The Abyssal Ledge',
    title: 'Fracture in the Dark',
    illustration: {
      type: 'image',
      src: `${import.meta.env.BASE_URL}src/assets/images/scene_mountain_caves_1796629640716.jpg`,
      alt: 'Collapsing cavern ledge above a misty abyss',
      caption: 'Stone shears beneath their boots over the chasm.',
    },
    isTimed: true,
    timedKey: 'caves',
    warningText: 'Hurry!',
    timerSeconds: 5,
    renderProse: () => [
      `A deep subterranean groan shuddered through the cavern floor! Overhead, fissures tore wide—and the narrow stone shelf beneath Peach’s boots cracked clean away toward the fog-filled drop!`,
      `Loose boulders plummeted around them as Peach slid toward the jagged lip of the abyss!`,
    ],
    choices: (p: ProtagonistProfile) => [
      {
        id: 'cave_grab_wrist',
        label: () => 'Throw yourself flat onto the cracking stone and lock both hands around Peach’s wrist.',
        mbtiWeights: { F: 2, S: 1, E: 1 },
        endingWeights: { apothecary: 1, queen: 1 },
        kayeTrustDelta: 1,
        flagUpdates: { caveSave: 'direct_grab' },
        reactionProse: () => [
          `${p.name} slammed down onto the limestone, scraping ${p.poss} palms raw as ${p.subj} caught Peach’s wrist inches above the drop. Kaye dropped his staff and threw his weight behind ${p.name}’s boots, and together they hauled ${p.peachObj} breathless back onto solid rock as the shelf thundered into the dark.`,
        ],
        nextSceneId: 'waterfall_conduit',
      },
      {
        id: 'cave_coordinate',
        label: () => 'Brace against the stone pillar and shout for Kaye to seize Peach’s pack from the rear.',
        mbtiWeights: { T: 2, J: 1, E: 1 },
        endingWeights: { reformer: 2, queen: 1 },
        kayeTrustDelta: 1,
        flagUpdates: { caveSave: 'coordinated' },
        reactionProse: () => [
          `At ${p.name}’s sharp bark, Kaye lunged left while ${p.name} anchored Peach’s shoulder harness—splitting the weight cleanly. With a unified heave, they dragged ${p.peachObj} back inside the arch just as half the path vanished into mist.`,
        ],
        nextSceneId: 'waterfall_conduit',
      },
      {
        id: 'cave_wedge',
        label: () => 'Drive the iron lantern pole beneath the tilting slab to buy Peach one leap to safety.',
        mbtiWeights: { P: 2, N: 1, S: 1 },
        endingWeights: { wanderer: 2, apothecary: 1 },
        kayeTrustDelta: 1,
        flagUpdates: { caveSave: 'improvised' },
        reactionProse: () => [
          `Sparks screamed off iron as ${p.name} jammed the lantern pole into the crack, holding the tilting stone steady for one vital second. Peach kicked upward and tumbled safe into Kaye’s waiting arms just as the iron bar bent and fell into the dark beneath ${p.peachPoss} boots.`,
        ],
        nextSceneId: 'waterfall_conduit',
      },
    ],
    onTimeout: (p: ProtagonistProfile, state: RunState) => {
      const priorFailures = countPriorFailures(state);
      if (priorFailures >= 1) {
        return {
          prose: [
            `Paralyzed by the roaring dark, ${p.name} hesitated one heartbeat too long. The limestone shelf tore loose beneath Peach and ${p.name} together—sweeping both ${p.royalTitle} and loyal ${p.peachRole} into the roaring blackness of the chasm while Kaye shouted helplessly from the upper arch.`,
          ],
          nextSceneId: 'END_DEAD',
          isFatal: true,
          peachDies: true,
          deathLocation: 'The Abyssal Ledge of the Mountain Caves',
          deathSummary: `${p.name} hesitated during both the forest ambush and the collapsing mountain cavern, perishing alongside Peach beneath the shattered stone shelf before ever reaching Physionia’s gates.`,
        };
      }
      return {
        prose: [
          `For one paralyzing second, ${p.name}’s boots seemed nailed to the rock. Before ${p.subj} could lunge, the shelf broke cleanly away. Peach’s fingers grazed the air, ${p.peachPoss} eyes wide with shock—and then the chasm swallowed ${p.name}’s loyal ${p.peachRole} into silent mist.`,
          `Kaye tackled ${p.name} backward away from the crumbling edge as ${p.name} screamed Peach’s name into the hollow dark. Only Kaye’s iron grip kept ${p.name} from throwing ${p.refl} after ${p.peachObj}. Hours later, two shattered figures climbed outward toward daylight—bound together now by a silence neither could bear to break.`,
        ],
        nextSceneId: 'waterfall_conduit',
        isFatal: false,
        peachDies: true,
      };
    },
  },

  waterfall_conduit: {
    id: 'waterfall_conduit',
    actLabel: 'Act IV · The Veilfall Conduit',
    title: 'Behind the Falling Water',
    illustration: {
      type: 'svg',
      variant: 'waterfall',
      caption: 'The ancient Veilfall Conduit carved behind Physionia’s eastern cataract.',
    },
    isTimed: false,
    renderProse: (p: ProtagonistProfile, state: RunState) => {
      if (state.peachAlive) {
        return [
          `Three days of bruised, wind-lashed travel beyond the caves brought them to a roaring mountain cataract that spilled down into Physionia’s western gorge. Behind the curtain of white water lay **the Veilfall Conduit**—an old royal escape gallery hewn by Physionia’s founders to slip messengers beneath the citadel vaults in times of siege.`,
          `Peach wrung icy spray from ${p.peachPoss} damp cloak and glanced at Kaye, who was quietly binding dry cloth around ${p.name}’s scrapes without a single sharp remark. For the first time since the cabin, there was unspoken trust between the three of them.`,
        ];
      }
      return [
        `Three hollow days beyond the caves brought ${p.name} and Kaye to a roaring cataract above Physionia’s western gorge. Behind the white roar waited **the Veilfall Conduit**—a forgotten royal passage carved by Physionia’s founders directly into the castle’s underground foundations.`,
        `Neither spoke Peach’s name aloud, yet Peach’s absence hung heavy beside every step. Kaye walked closer than before, offering ${p.name} dry kindling and silent steadiness in the damp chill as they prepared to slip beneath the capital walls.`,
      ];
    },
    choices: (p: ProtagonistProfile, state: RunState) => [
      {
        id: 'waterfall_silent',
        label: () => 'Move slowly through the damp vaults, mapping every grate and guard rotation before ascending.',
        mbtiWeights: { I: 2, S: 2, J: 1 },
        endingWeights: { queen: 2, reformer: 1 },
        flagUpdates: { infiltrationStyle: 'methodical' },
        reactionProse: () => [
          `${p.name} led with practiced stealth through the slick flagstones, pausing beneath every iron grate to listen for boots above. Soon, faint torchlight and muffled shouting echoed down the service stair.`,
        ],
        nextSceneId: 'castle_betrayal',
      },
      {
        id: 'waterfall_haste',
        label: () => 'Press straight up the flooded stairway—every minute lost here puts the Queen closer to the blade.',
        mbtiWeights: { E: 2, N: 1, P: 1 },
        endingWeights: { vengeful: 1, wanderer: 1, queen: 1 },
        flagUpdates: { infiltrationStyle: 'urgent' },
        reactionProse: () => [
          `Refusing to linger in the dark, ${p.name} splashed straight up the worn steps toward the lower cellar doors, Kaye ${state.peachAlive ? 'and Peach ' : ''}hurrying hard at ${p.poss} heels as distant steel rang overhead.`,
        ],
        nextSceneId: 'castle_betrayal',
      },
      {
        id: 'waterfall_pause',
        label: () =>
          state.peachAlive
            ? 'Pause briefly by the dry archway to steady Peach and Kaye before stepping back into the court’s fire.'
            : 'Pause briefly beside Kaye at the archway, acknowledging neither of you walks back into that hall unchanged.',
        mbtiWeights: { F: 2, N: 1, I: 1 },
        endingWeights: { apothecary: 2, reformer: 1 },
        kayeTrustDelta: 1,
        flagUpdates: { infiltrationStyle: 'grounded' },
        reactionProse: () => [
          state.peachAlive
            ? `Peach clasped ${p.name}’s arm warmly, and Kaye nodded once—no longer looking at a pampered royal, but an ally. Together, the three of them slipped upward into the castle’s lower corridors.`
            : `Kaye met ${p.name}’s gaze without bitterness, placing a brief, steady hand against ${p.poss} shoulder. “For Peach,” he murmured. Together they climbed into the castle vaults.`,
        ],
        nextSceneId: 'castle_betrayal',
      },
    ],
  },

  castle_betrayal: {
    id: 'castle_betrayal',
    actLabel: 'Act V · The Throne Hall',
    title: 'The Ghost at the Dais',
    illustration: {
      type: 'image',
      src: `${import.meta.env.BASE_URL}src/assets/images/scene_throne_sanctum_1796629641150.jpg`,
      alt: 'Battle inside the stained-glass stone throne hall of Physionia',
      caption: 'Beneath shattered banners, the truth of the ambush stands revealed.',
    },
    isTimed: false,
    renderProse: (p: ProtagonistProfile, state: RunState) => {
      const companionNote = state.peachAlive
        ? `Peach and Kaye fanned out silently at ${p.name}’s back as`
        : `Kaye stayed tight at ${p.name}’s shoulder—both of them carrying Peach’s memory—as`;
      return [
        `Rising through the castle’s damp wine cellars, ${companionNote} ${p.name} heard a furious voice ringing beyond the tall oak doors of the throne room. Throwing the doors wide, ${p.name} stopped cold.`,
        `At the high dais stood the Queen, bruised and unarmed—and towering over her with a raised broadsword was **Graig**. Alive. Unbroken. Draped in gilded steel.`,
        `“Stop!” ${p.name} cried, surging into the hall. Graig spun around, every trace of brotherly warmth stripped from his face—replaced by cold fury that ${p.name} had crawled out of the wilderness alive. “You were supposed to stay buried in the pines!” Graig roared, gesturing to his turncoat guards. “Cut them down!” Loyal household knights rallied around the dais as Kaye${state.peachAlive ? ' and Peach' : ''} sprang beside ${p.name} into the clash.`,
      ];
    },
    choices: (p: ProtagonistProfile) => [
      {
        id: 'betrayal_shield_queen',
        label: () => 'Call to the loyalists to form a shield wall around the Queen while you push forward.',
        mbtiWeights: { J: 2, F: 1, E: 1 },
        endingWeights: { queen: 2, reformer: 1 },
        flagUpdates: { throneOpening: 'protect_queen' },
        reactionProse: () => [
          `Loyal guards locked shields around the Queen’s steps at ${p.name}’s command, turning the sunlit hall into a churning vortex of steel and shattered banners.`,
        ],
        nextSceneId: 'castle_battle_timed',
      },
      {
        id: 'betrayal_call_out',
        label: () => 'Shout the truth of the ambush to the wavering troops so every guard hears Graig’s treachery.',
        mbtiWeights: { E: 2, N: 1, T: 1 },
        endingWeights: { reformer: 2, queen: 1 },
        flagUpdates: { throneOpening: 'exposed_truth' },
        reactionProse: () => [
          `Several younger spearmen hesitated at ${p.name}’s ringing accusation, breaking Graig’s tight formation long enough for Kaye’s allies to drive a wedge toward the dais.`,
        ],
        nextSceneId: 'castle_battle_timed',
      },
      {
        id: 'betrayal_fury',
        label: () => 'Snatch a fallen saber from the flagstones and charge directly through Graig’s vanguard.',
        mbtiWeights: { S: 2, T: 1, P: 1 },
        endingWeights: { vengeful: 2, wanderer: 1 },
        graigResentmentDelta: 2,
        flagUpdates: { throneOpening: 'charged' },
        reactionProse: () => [
          `Grief turned sharp as whetted steel. ${p.name} drove forward through the outer skirmish, scattering turncoat shields—until a fresh knot of armored pikemen surged across the flank!`,
        ],
        nextSceneId: 'castle_battle_timed',
      },
    ],
  },

  castle_battle_timed: {
    id: 'castle_battle_timed',
    actLabel: 'Act VI · Steel Beneath Stained Glass',
    title: 'Breach in the Line',
    illustration: {
      type: 'image',
      src: `${import.meta.env.BASE_URL}src/assets/images/scene_throne_sanctum_1796629641150.jpg`,
      alt: 'Turncoat guards surging through the throne room skirmish',
      caption: 'A sudden breach threatens to overwhelm the loyalists.',
    },
    isTimed: true,
    timedKey: 'castle',
    warningText: 'Quick!',
    timerSeconds: 5,
    renderProse: (p: ProtagonistProfile, state: RunState) => [
      `Two turncoat halberdiers smashed aside an overturned oak table and charged straight across the broken line toward ${p.name}, Kaye, ${state.peachAlive ? 'Peach, ' : ''}and the Queen’s steps!`,
    ],
    choices: (p: ProtagonistProfile, state: RunState) => [
      {
        id: 'battle_intercept',
        label: () => 'Vault the fallen council bench to parry the lead halberd before it reaches the dais.',
        mbtiWeights: { S: 2, E: 1, J: 1 },
        endingWeights: { queen: 2, reformer: 1 },
        flagUpdates: { battleMove: 'vaulted' },
        reactionProse: () => [
          `${p.name} cleared the splintered oak in one stride, locking ${p.poss} blade under the halberd’s crescent and kicking the spearman back into his partner. The loyalist line held—leaving the path open straight up the steps to Graig.`,
        ],
        nextSceneId: 'final_duel',
      },
      {
        id: 'battle_flank',
        label: () =>
          state.peachAlive
            ? 'Drive a shield-bash into their flank to clear space for Peach and Kaye to strike.'
            : 'Drive a shield-bash into their flank so Kaye and the household knights can close the gap.',
        mbtiWeights: { F: 2, E: 1, T: 1 },
        endingWeights: { apothecary: 1, queen: 1, reformer: 1 },
        kayeTrustDelta: 1,
        flagUpdates: { battleMove: 'teamwork' },
        reactionProse: () => [
          `${p.name} crashed shoulder-first into the outer pikeman, breaking their stance wide open. Kaye struck cleanly with his iron-shod staff${state.peachAlive ? ' while Peach tripped the second guard off the steps' : ''}, clearing the central flagstones straight to Graig.`,
        ],
        nextSceneId: 'final_duel',
      },
      {
        id: 'battle_sweep',
        label: () => 'Sweep a fallen banner pole across their boots and cut straight toward Graig alone.',
        mbtiWeights: { P: 2, T: 1, N: 1 },
        endingWeights: { wanderer: 1, vengeful: 2 },
        flagUpdates: { battleMove: 'direct_surge' },
        reactionProse: () => [
          `Both halberdiers crashed onto the marble as ${p.name} spun the gilded banner staff beneath their heels and vaulted upward toward the throne.`,
        ],
        nextSceneId: 'final_duel',
      },
    ],
    onTimeout: (p: ProtagonistProfile, state: RunState) => {
      const priorFailures = countPriorFailures(state);
      if (priorFailures >= 1) {
        const causeNote = state.timedFailures.caves
          ? 'Already hollowed out by the cavern collapse that claimed Peach, '
          : 'Weakened by the lingering wound from the hunting ambush, ';
        return {
          prose: [
            `${p.name} froze amidst the blinding clash of iron and stained-glass glare. A turncoat halberdier slipped past ${p.poss} dropped guard and drove steel deep beneath ${p.poss} ribs.`,
            `As Kaye shouted in horror across the marble hall, ${p.name} sank to the steps of the throne ${p.subj} had fought so far to save—never living to see Graig answer for his treason.`,
          ],
          nextSceneId: 'END_DEAD',
          isFatal: true,
          peachDies: false,
          deathLocation: 'The Throne Hall of Physionia',
          deathSummary: `${causeNote}${p.name} hesitated amidst the castle battle and fell to a turncoat blade before reaching the final duel with Graig.`,
        };
      }
      return {
        prose: [
          `Startled by the sudden crush of shields, ${p.name} hesitated for one costly instant—and a halberd edge tore a stinging gash along ${p.poss} sword-arm before a loyalist knight knocked the attacker back.`,
          `Teeth clenched against the hot sting along ${p.poss} forearm, ${p.name} refused to yield the floor and climbed the marble steps to face Graig.`,
        ],
        nextSceneId: 'final_duel',
        isFatal: false,
        peachDies: false,
        injuryNote: 'halberd slash along the sword-arm',
      };
    },
  },

  final_duel: {
    id: 'final_duel',
    actLabel: 'Act VII · The Final Duel',
    title: 'Blood, Crown, and Promise',
    illustration: {
      type: 'svg',
      variant: 'duel',
      caption: 'Brother and sibling meet blade-to-blade beneath the shattered banners.',
    },
    isTimed: false,
    renderProse: (p: ProtagonistProfile, state: RunState) => {
      const hurtLine = state.immersedInjuries.length
        ? ` Every parry jarred the wound ${p.subj} already carried, forcing ${p.name} to fight on sheer breath and grit.`
        : '';
      const peachLine = state.peachAlive
        ? ` Across the floor, Peach fought fiercely beside the loyalists to hold the turncoats back from the steps.`
        : ` The hollow ache of Peach’s empty place on the floor burned behind ${p.name}’s eyes.`;
      return [
        `The outer skirmish thinned as ${p.name} and Graig locked blades alone before the high throne.${hurtLine}${peachLine} Between clashing parries, Graig’s bitter truth poured out: he had arranged the entire hunting trip with turncoat captains specifically to eliminate ${p.name}; he had engineered the crushing taxes, bled the lower towns dry to fill his war chests, and bought the garrison to overthrow a Queen he despised as weak and naive.`,
        `“You think kindness feeds a kingdom?” Graig snarled, battering ${p.name} down to one knee on the marble steps. “I built strength while you played in velvet—and you will not stop me now!” He raised his sword with both hands and drove the killing blow straight down at ${p.name}’s chest.`,
        `A dark green coat flashed between them. **Kaye threw himself into the steel.**`,
        `The broadsword tore through Kaye’s chest before Graig even realized who had stepped in. As loyalist knights surged to drive Graig back a pace, ${p.name} caught Kaye against ${p.poss} knees, pressing trembling hands desperately over the spreading crimson. Kaye’s crooked, stubborn smile flickered through pale lips. “Stopped worrying about your boots,” he whispered hoarsely. “Listen to me… I didn’t come just for Peach. That night in the rain… I heard you crying under the moon for your brother. I realized you had a heart worth saving inside that crown after all.” His fingers closed weakly around ${p.name}’s wrist. “Remember that promise you owe me?”`,
        `“Anything,” ${p.name} choked out, tears spilling over Kaye’s coat. “Name it—just hold on!”`,
        `“Live for me,” Kaye breathed. His eyes softened toward the stained glass, and then the apothecary of the woods lay still in ${p.name}’s arms.`,
      ];
    },
    choices: (p: ProtagonistProfile) => [
      {
        id: 'duel_justice',
        label: () => 'Rise with tears turned to steady iron—disarm Graig alive so Physionia sees true justice done.',
        mbtiWeights: { J: 2, F: 1, T: 1 },
        endingWeights: { queen: 3, reformer: 2 },
        flagUpdates: { duelOutcome: 'measured_justice' },
        reactionProse: () => [
          `Gently laying Kaye’s head upon the stone, ${p.name} rose without a word. Every strike ${p.subj} loosed now carried unbearable clarity—deflecting Graig’s wild rage until ${p.name} locked his wrist, wrenched the sword from his hand, and drove him bound to the flagstones as the remaining turncoats dropped their spears.`,
        ],
        nextSceneId: 'END_SURVIVED',
      },
      {
        id: 'duel_healing',
        label: () => 'Meet Graig with sorrowful clarity—shatter his guard without hatred and vow never to let the crown grow blind again.',
        mbtiWeights: { F: 2, N: 2, P: 1 },
        endingWeights: { apothecary: 3, wanderer: 2, reformer: 1 },
        flagUpdates: { duelOutcome: 'compassionate_resolve' },
        reactionProse: () => [
          `With Kaye’s final words burning gently in ${p.poss} chest, ${p.name} refused to become what Graig feared. ${p.Subj} slipped cleanly past his brother’s desperate swings, struck the flat of his blade clean in half, and held him down while the Queen’s guard sealed the coup’s defeat.`,
        ],
        nextSceneId: 'END_SURVIVED',
      },
      {
        id: 'duel_vengeance',
        label: () => 'Let grief ignite into merciless storm—break Graig’s defense brutally and force him to his knees before the fallen.',
        mbtiWeights: { T: 2, S: 1, J: 1 },
        endingWeights: { vengeful: 4 },
        graigResentmentDelta: 3,
        flagUpdates: { duelOutcome: 'fierce_retribution' },
        reactionProse: () => [
          `Something cold and unforgiving snapped behind ${p.name}’s eyes. Driving Graig backward down the marble steps under a relentless storm of iron, ${p.name} battered his shield apart and slammed him hard to the floor—ending his coup in ruthless, trembling silence.`,
        ],
        nextSceneId: 'END_SURVIVED',
      },
    ],
  },
};
