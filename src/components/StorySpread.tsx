import { useEffect, useRef, useState } from 'react';
import { AlertTriangle, ArrowRight } from 'lucide-react';
import type { ChoiceOption, ProtagonistProfile, RunState, SceneDefinition } from '../types/game';
import { storybookAudio } from '../utils/audio';
import { SceneArtwork } from './SceneArtwork';

interface StorySpreadProps {
  scene: SceneDefinition;
  protagonist: ProtagonistProfile;
  runState: RunState;
  onSelectChoice: (choice: ChoiceOption) => void;
  onTimeout: () => void;
  reactionParagraphs: string[] | null;
  onContinueAfterReaction: () => void;
}

function FormattedParagraph({
  text,
  dropCap = false,
}: {
  text: string;
  dropCap?: boolean;
}) {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return (
    <p
      className={`text-base leading-[1.78] text-[#2B241E] sm:text-[17px] ${
        dropCap ? 'storybook-dropcap' : ''
      }`}
    >
      {parts.map((part, idx) => {
        if (part.startsWith('**') && part.endsWith('**')) {
          return (
            <strong key={idx} className="font-semibold text-[#1F1A17]">
              {part.slice(2, -2)}
            </strong>
          );
        }
        return <span key={idx}>{part}</span>;
      })}
    </p>
  );
}

function StorybookFlourish() {
  return (
    <div className="my-6 flex items-center justify-center gap-3 text-[#9D7946]" aria-hidden="true">
      <span className="h-px flex-1 bg-[#D6C6AA]" />
      <svg viewBox="0 0 48 16" className="h-4 w-12" fill="none">
        <path
          d="M2 8 C10 2, 16 14, 24 8 C32 2, 38 14, 46 8"
          stroke="currentColor"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
        <circle cx="24" cy="8" r="2" fill="currentColor" />
      </svg>
      <span className="h-px flex-1 bg-[#D6C6AA]" />
    </div>
  );
}

const SLIP_CLASSES = ['torn-slip-1', 'torn-slip-2', 'torn-slip-3'] as const;

export function StorySpread({
  scene,
  protagonist,
  runState,
  onSelectChoice,
  onTimeout,
  reactionParagraphs,
  onContinueAfterReaction,
}: StorySpreadProps) {
  const isShowingReaction = reactionParagraphs !== null;
  const totalSeconds = scene.timerSeconds ?? 5;
  const [remainingMs, setRemainingMs] = useState(totalSeconds * 1000);
  const timedOutRef = useRef(false);
  const lastBeepSecondRef = useRef<number>(totalSeconds + 1);
  const onTimeoutRef = useRef(onTimeout);
  onTimeoutRef.current = onTimeout;

  const choices = scene.choices(protagonist, runState);
  const proseParagraphs = scene.renderProse(protagonist, runState);

  useEffect(() => {
    setRemainingMs(totalSeconds * 1000);
    timedOutRef.current = false;
    lastBeepSecondRef.current = totalSeconds + 1;
  }, [scene.id, totalSeconds]);

  useEffect(() => {
    if (!scene.isTimed || isShowingReaction) return;

    const totalMs = totalSeconds * 1000;
    const startTime = performance.now();

    const interval = window.setInterval(() => {
      const elapsed = performance.now() - startTime;
      const left = Math.max(0, totalMs - elapsed);
      setRemainingMs(left);

      const wholeSec = Math.ceil(left / 1000);
      if (wholeSec > 0 && wholeSec < lastBeepSecondRef.current) {
        lastBeepSecondRef.current = wholeSec;
        storybookAudio.playUrgentTick(wholeSec);
      }

      if (left <= 0 && !timedOutRef.current) {
        timedOutRef.current = true;
        window.clearInterval(interval);
        onTimeoutRef.current();
      }
    }, 40);

    return () => window.clearInterval(interval);
  }, [scene.id, scene.isTimed, isShowingReaction, totalSeconds]);

  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) {
        return;
      }

      if (isShowingReaction) {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onContinueAfterReaction();
        }
        return;
      }

      if (e.key === '1') {
        e.preventDefault();
        onSelectChoice(choices[0]);
      } else if (e.key === '2') {
        e.preventDefault();
        onSelectChoice(choices[1]);
      } else if (e.key === '3') {
        e.preventDefault();
        onSelectChoice(choices[2]);
      }
    }

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [choices, isShowingReaction, onContinueAfterReaction, onSelectChoice]);

  const progressRatio = Math.max(0, Math.min(1, remainingMs / (totalSeconds * 1000)));
  const displaySeconds = (remainingMs / 1000).toFixed(1);
  const isUrgent = scene.isTimed && !isShowingReaction;

  return (
    <main
      key={`${scene.id}-${isShowingReaction ? 'reaction' : 'choice'}`}
      className="mx-auto w-full max-w-[1220px] px-4 py-6 sm:px-8 sm:py-10 animate-folio-enter"
    >
      <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10">
        {/* Left Bookplate Mounted on Torn Parchment */}
        <div className="lg:col-span-5 lg:sticky lg:top-8">
          <div className="torn-page-shell">
            <div className="torn-page p-4 sm:p-5">
              <SceneArtwork illustration={scene.illustration} isUrgent={isUrgent} />
            </div>
          </div>
        </div>

        {/* Right Torn Parchment Storybook Page */}
        <div className="lg:col-span-7">
          <div className="torn-page-shell">
            <article className="torn-page px-6 py-7 sm:px-10 sm:py-9">
              <header className="border-b border-[#D6C6AA] pb-4">
                <p className="text-xs font-medium tracking-wide text-[#6B5E52]">
                  {scene.actLabel}
                </p>
                <h1 className="mt-1.5 font-display text-2xl font-semibold tracking-tight text-[#1F1A17] sm:text-3xl">
                  {scene.title}
                </h1>
              </header>

              {isUrgent && (
                <div
                  role="timer"
                  aria-live="polite"
                  className="mt-5 rounded-md border border-[#B91C1C]/40 bg-[#B91C1C]/8 p-4"
                >
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex items-center gap-2 text-[#991B1B]">
                      <AlertTriangle className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span className="font-display text-base font-bold tracking-wide">
                        {scene.warningText ?? 'Quick!'}
                      </span>
                      <span className="text-xs font-medium text-[#7F1D1D]">
                        Choose an action immediately
                      </span>
                    </div>
                    <span className="font-tabular text-sm font-semibold text-[#991B1B]">
                      {displaySeconds}s
                    </span>
                  </div>

                  <div className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-[#D6C6AA]">
                    <div
                      className="h-full w-full origin-left bg-[#B91C1C] transition-none"
                      style={{ transform: `scaleX(${progressRatio})` }}
                    />
                  </div>
                </div>
              )}

              <div className="mt-6 space-y-4">
                {proseParagraphs.map((paragraph, index) => (
                  <FormattedParagraph
                    key={index}
                    text={paragraph}
                    dropCap={index === 0}
                  />
                ))}
              </div>

              <StorybookFlourish />

              {isShowingReaction ? (
                <div className="animate-folio-enter">
                  <div className="space-y-4">
                    {reactionParagraphs.map((paragraph, index) => (
                      <FormattedParagraph key={index} text={paragraph} />
                    ))}
                  </div>

                  <div className="mt-7 flex justify-end">
                    <div className="torn-slip-shell">
                      <button
                        type="button"
                        onClick={onContinueAfterReaction}
                        className="torn-slip-1 inline-flex min-h-[44px] items-center gap-2 bg-[#1F1A17] px-7 py-2.5 text-sm font-semibold text-[#FAF4E6] transition-colors duration-150 hover:bg-[#B47B2B] hover:text-[#171412] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B47B2B] whitespace-nowrap"
                      >
                        <span>Turn the Page</span>
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </div>
              ) : (
                <section aria-label="Choices">
                  <p className="mb-3.5 text-xs italic text-[#6B5E52]">
                    Select one of three parchment slips (or press 1, 2, 3)
                  </p>

                  <div className="space-y-3.5">
                    {choices.map((choice, idx) => (
                      <div key={choice.id} className="torn-slip-shell">
                        <button
                          type="button"
                          onClick={() => onSelectChoice(choice)}
                          className={`${
                            SLIP_CLASSES[idx % SLIP_CLASSES.length]
                          } group flex min-h-[52px] w-full items-start gap-3.5 px-5 py-4 text-left transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B47B2B] ${
                            isUrgent
                              ? 'bg-[#F9EAE3] hover:bg-[#F3D9CE]'
                              : 'bg-[#EFE3CA] hover:bg-[#E7D6B2]'
                          }`}
                        >
                          <span className="font-tabular mt-0.5 shrink-0 text-sm font-semibold text-[#8F5C1E]">
                            {idx + 1}.
                          </span>
                          <span className="flex-1 text-sm font-medium leading-relaxed text-[#1F1A17] sm:text-[15px]">
                            {choice.label(protagonist, runState)}
                          </span>
                        </button>
                      </div>
                    ))}
                  </div>
                </section>
              )}
            </article>
          </div>
        </div>
      </div>
    </main>
  );
}
