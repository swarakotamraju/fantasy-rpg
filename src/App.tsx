import { useCallback, useEffect, useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { EpilogueReveal } from './components/EpilogueReveal';
import { ProtagonistSelect } from './components/ProtagonistSelect';
import { StorySpread } from './components/StorySpread';
import { resolveEnding } from './data/endings';
import { PROTAGONISTS } from './data/protagonists';
import { STORY_SCENES } from './data/storyGraph';
import type {
  ChoiceOption,
  EndingId,
  EndingResult,
  ProtagonistId,
  RunState,
} from './types/game';
import { storybookAudio } from './utils/audio';

type ScreenPhase = 'PROTAGONIST_SELECT' | 'PLAYING' | 'REVEAL';

const DISCOVERED_STORAGE_KEY = 'physionia_discovered_endings_v1';

function loadDiscoveredEndings(): EndingId[] {
  try {
    const raw = window.localStorage.getItem(DISCOVERED_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as EndingId[]) : [];
  } catch {
    return [];
  }
}

function saveDiscoveredEnding(id: EndingId, existing: EndingId[]): EndingId[] {
  if (existing.includes(id)) return existing;
  const next = [...existing, id];
  try {
    window.localStorage.setItem(DISCOVERED_STORAGE_KEY, JSON.stringify(next));
  } catch {
    // Ignore storage quota or privacy-mode errors gracefully
  }
  return next;
}

function createInitialRunState(protagonistId: ProtagonistId): RunState {
  return {
    protagonistId,
    currentSceneId: 'hunting_trip',
    peachAlive: true,
    timedFailures: {
      ambush: false,
      caves: false,
      castle: false,
    },
    immersedInjuries: [],
    kayeTrust: 0,
    graigResentment: 0,
    endingScores: {
      queen: 0,
      apothecary: 0,
      reformer: 0,
      wanderer: 0,
      vengeful: 0,
    },
    mbti: { E: 0, I: 0, S: 0, N: 0, T: 0, F: 0, J: 0, P: 0 },
    flags: {},
    history: [],
  };
}

export default function App() {
  const [phase, setPhase] = useState<ScreenPhase>('PROTAGONIST_SELECT');
  const [runState, setRunState] = useState<RunState>(() =>
    createInitialRunState('lyra')
  );
  const [reactionParagraphs, setReactionParagraphs] = useState<string[] | null>(
    null
  );
  const [pendingNextSceneId, setPendingNextSceneId] = useState<string | null>(
    null
  );
  const [endingResult, setEndingResult] = useState<EndingResult | null>(null);
  const [discoveredEndings, setDiscoveredEndings] = useState<EndingId[]>(() =>
    loadDiscoveredEndings()
  );
  const [isMuted, setIsMuted] = useState(false);

  const protagonist = PROTAGONISTS[runState.protagonistId];
  const currentScene = STORY_SCENES[runState.currentSceneId];

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [phase, runState.currentSceneId, reactionParagraphs]);

  const toggleMute = () => {
    const next = !isMuted;
    setIsMuted(next);
    storybookAudio.setMuted(next);
  };

  const handleStart = (protagonistId: ProtagonistId) => {
    storybookAudio.playPageTurn();
    setRunState(createInitialRunState(protagonistId));
    setReactionParagraphs(null);
    setPendingNextSceneId(null);
    setEndingResult(null);
    setPhase('PLAYING');
  };

  const finalizeEnding = useCallback(
    (finalState: RunState, isTragic: boolean) => {
      const hero = PROTAGONISTS[finalState.protagonistId];
      const computed = resolveEnding(hero, finalState);
      setRunState(finalState);
      setEndingResult(computed);
      setReactionParagraphs(null);
      setPendingNextSceneId(null);
      setDiscoveredEndings((prev) => saveDiscoveredEnding(computed.id, prev));
      setPhase('REVEAL');
      if (isTragic) {
        storybookAudio.playTragicChord();
      } else {
        storybookAudio.playFinaleChord();
      }
    },
    []
  );

  const handleSelectChoice = useCallback(
    (choice: ChoiceOption) => {
      if (!currentScene || reactionParagraphs !== null) return;
      storybookAudio.playPageTurn();

      const hero = PROTAGONISTS[runState.protagonistId];
      const nextMbti = { ...runState.mbti };
      (Object.keys(choice.mbtiWeights) as Array<keyof typeof nextMbti>).forEach(
        (k) => {
          nextMbti[k] += choice.mbtiWeights[k] ?? 0;
        }
      );

      const nextEndingScores = { ...runState.endingScores };
      (
        Object.keys(choice.endingWeights) as Array<
          keyof typeof nextEndingScores
        >
      ).forEach((k) => {
        nextEndingScores[k] += choice.endingWeights[k] ?? 0;
      });

      const updatedState: RunState = {
        ...runState,
        kayeTrust: runState.kayeTrust + (choice.kayeTrustDelta ?? 0),
        graigResentment:
          runState.graigResentment + (choice.graigResentmentDelta ?? 0),
        mbti: nextMbti,
        endingScores: nextEndingScores,
        flags: {
          ...runState.flags,
          ...(choice.flagUpdates ?? {}),
        },
        history: [
          ...runState.history,
          {
            sceneId: currentScene.id,
            sceneTitle: currentScene.title,
            choiceLabel: choice.label(hero, runState),
            timedOut: false,
          },
        ],
      };

      const reaction = choice.reactionProse(hero, updatedState);
      setRunState(updatedState);
      setReactionParagraphs(reaction);
      setPendingNextSceneId(choice.nextSceneId);
    },
    [currentScene, reactionParagraphs, runState]
  );

  const handleTimeout = useCallback(() => {
    if (!currentScene || !currentScene.onTimeout || !currentScene.timedKey) {
      return;
    }

    const hero = PROTAGONISTS[runState.protagonistId];
    const outcome = currentScene.onTimeout(hero, runState);

    const nextTimedFailures = {
      ...runState.timedFailures,
      [currentScene.timedKey]: true,
    };

    const nextMbti = {
      ...runState.mbti,
      I: runState.mbti.I + 2,
      P: runState.mbti.P + 1,
      F: runState.mbti.F + 1,
    };

    const nextInjuries = outcome.injuryNote
      ? [...runState.immersedInjuries, outcome.injuryNote]
      : runState.immersedInjuries;

    const updatedState: RunState = {
      ...runState,
      peachAlive: outcome.peachDies ? false : runState.peachAlive,
      timedFailures: nextTimedFailures,
      immersedInjuries: nextInjuries,
      mbti: nextMbti,
      deathLocation: outcome.deathLocation,
      deathSummary: outcome.deathSummary,
      history: [
        ...runState.history,
        {
          sceneId: currentScene.id,
          sceneTitle: currentScene.title,
          choiceLabel: 'Hesitated as the moment passed',
          timedOut: true,
        },
      ],
    };

    if (outcome.isFatal) {
      finalizeEnding(updatedState, true);
      return;
    }

    storybookAudio.playTragicChord();
    setRunState(updatedState);
    setReactionParagraphs(outcome.prose);
    setPendingNextSceneId(outcome.nextSceneId);
  }, [currentScene, finalizeEnding, runState]);

  const handleContinueAfterReaction = useCallback(() => {
    if (!pendingNextSceneId) return;

    if (pendingNextSceneId === 'END_SURVIVED') {
      finalizeEnding(runState, false);
      return;
    }

    if (pendingNextSceneId === 'END_DEAD') {
      finalizeEnding(runState, true);
      return;
    }

    storybookAudio.playPageTurn();
    setRunState((prev) => ({
      ...prev,
      currentSceneId: pendingNextSceneId,
    }));
    setReactionParagraphs(null);
    setPendingNextSceneId(null);
  }, [finalizeEnding, pendingNextSceneId, runState]);

  const handleRestart = () => {
    storybookAudio.playPageTurn();
    setPhase('PROTAGONIST_SELECT');
    setRunState(createInitialRunState('lyra'));
    setReactionParagraphs(null);
    setPendingNextSceneId(null);
    setEndingResult(null);
  };

  return (
    <div className="storybook-table min-h-screen text-[#1F1A17]">
      <header className="border-b border-[#C9B99D] bg-[#EFE6D4]/90 backdrop-blur-xs">
        <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-8 px-4 py-4 sm:px-8">
          <span className="font-display text-lg font-semibold tracking-tight text-[#1F1A17] whitespace-nowrap shrink-0">
            Chronicles of Physionia
          </span>

          <div className="flex items-center gap-4 shrink-0">
            <button
              type="button"
              onClick={toggleMute}
              aria-label={isMuted ? 'Enable audio' : 'Mute audio'}
              className="inline-flex min-h-[40px] items-center gap-1.5 px-2 py-1 text-xs font-medium text-[#5C4F43] transition-colors hover:text-[#1F1A17] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B47B2B] whitespace-nowrap shrink-0"
            >
              {isMuted ? (
                <VolumeX className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Volume2 className="h-4 w-4" aria-hidden="true" />
              )}
              <span className="hidden sm:inline">
                {isMuted ? 'Audio Off' : 'Audio On'}
              </span>
            </button>

            {phase !== 'PROTAGONIST_SELECT' && (
              <button
                type="button"
                onClick={handleRestart}
                className="min-h-[40px] rounded-md border border-[#C9B99D] bg-[#FAF4E6] px-4 py-1.5 text-xs font-semibold text-[#1F1A17] transition-colors hover:border-[#B47B2B] hover:bg-[#F1E6CE] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B47B2B] whitespace-nowrap shrink-0"
              >
                Restart
              </button>
            )}
          </div>
        </div>
      </header>

      {phase === 'PROTAGONIST_SELECT' && (
        <ProtagonistSelect onStart={handleStart} />
      )}

      {phase === 'PLAYING' && currentScene && (
        <StorySpread
          scene={currentScene}
          protagonist={protagonist}
          runState={runState}
          onSelectChoice={handleSelectChoice}
          onTimeout={handleTimeout}
          reactionParagraphs={reactionParagraphs}
          onContinueAfterReaction={handleContinueAfterReaction}
        />
      )}

      {phase === 'REVEAL' && endingResult && (
        <EpilogueReveal
          ending={endingResult}
          protagonist={protagonist}
          discoveredEndings={discoveredEndings}
          onRestart={handleRestart}
        />
      )}
    </div>
  );
}
