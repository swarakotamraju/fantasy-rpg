import { useState } from 'react';
import { Lock, RotateCcw } from 'lucide-react';
import { ALL_ENDING_TEASERS } from '../data/endings';
import type { EndingId, EndingResult, ProtagonistProfile } from '../types/game';

interface EpilogueRevealProps {
  ending: EndingResult;
  protagonist: ProtagonistProfile;
  discoveredEndings: EndingId[];
  onRestart: () => void;
}

const TORN_CARD_VARIANTS = ['torn-slip-1', 'torn-slip-2', 'torn-slip-3'] as const;

export function EpilogueReveal({
  ending,
  protagonist,
  discoveredEndings,
  onRestart,
}: EpilogueRevealProps) {
  const [portraitFailed, setPortraitFailed] = useState(false);
  const isDead = ending.id === 'dead';

  return (
    <main className="mx-auto w-full max-w-[1220px] px-4 py-8 sm:px-8 sm:py-10 animate-folio-enter">
      {/* Dark Hearth Finale Page */}
      <div className="torn-page-shell">
        <section className="torn-page overflow-hidden !bg-[#171412] !bg-none text-[#F6F1E7]">
          <div className="grid grid-cols-1 items-stretch md:grid-cols-12">
            <div className="relative aspect-[3/4] max-h-[380px] w-full bg-[#241E1A] md:col-span-4 md:max-h-none">
              {!portraitFailed ? (
                <img
                  src={protagonist.portraitSrc}
                  alt={protagonist.name}
                  referrerPolicy="no-referrer"
                  onError={() => setPortraitFailed(true)}
                  className={`h-full w-full object-cover ${isDead ? 'grayscale opacity-75' : ''}`}
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center p-6 text-center font-display text-2xl">
                  {ending.title}
                </div>
              )}
              <div
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#171412] via-transparent to-transparent md:bg-gradient-to-r md:from-transparent md:to-[#171412]/70"
                aria-hidden="true"
              />
            </div>

            <div className="flex flex-col justify-center p-6 sm:p-10 md:col-span-8">
              <p className="text-xs font-medium tracking-wide text-[#D6CBB8]">
                {isDead ? 'Chronicle Ended' : 'Chronicle Complete'} · {protagonist.name} (
                {protagonist.pronounLabel})
              </p>
              <h1 className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#F6F1E7] sm:text-5xl">
                {ending.title}
              </h1>
              <p className="mt-2 font-display text-base text-[#D6A656] sm:text-lg">
                {ending.subtitle}
              </p>

              <div className="mt-6 space-y-4 text-sm leading-relaxed text-[#E6DDD0] sm:text-base sm:leading-[1.75]">
                {ending.paragraphs.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* Legacy & Emotional Aftermath Torn Parchment Notes */}
      <section className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
        <div className="torn-slip-shell flex">
          <div className="torn-slip-1 w-full bg-[#FAF4E6] p-6">
            <h2 className="font-display text-base font-semibold text-[#1F1A17]">
              Kaye’s Promise
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-[#3E362F]">
              {ending.kayeLegacy}
            </p>
          </div>
        </div>

        <div className="torn-slip-shell flex">
          <div className="torn-slip-2 w-full bg-[#FAF4E6] p-6">
            <h2 className="font-display text-base font-semibold text-[#1F1A17]">
              Peach’s Path
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-[#3E362F]">
              {ending.peachFuture}
            </p>
          </div>
        </div>

        <div className="torn-slip-shell flex">
          <div className="torn-slip-3 w-full bg-[#FAF4E6] p-6">
            <h2 className="font-display text-base font-semibold text-[#1F1A17]">
              Shadow of Graig
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-[#3E362F]">
              {ending.graigAftermath}
            </p>
          </div>
        </div>
      </section>

      {/* Hidden MBTI Reveal Torn Folio */}
      <div className="torn-page-shell mt-10">
        <section className="torn-page p-6 sm:p-9">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="text-xs font-medium tracking-wide text-[#6B5E52]">
                What Your Choices Revealed
              </p>
              <div className="mt-2 flex items-baseline gap-4">
                <span className="font-display text-4xl font-bold tracking-wider text-[#8F5C1E] sm:text-5xl">
                  {ending.mbtiReveal.code}
                </span>
                <span className="font-display text-lg font-semibold text-[#1F1A17]">
                  {ending.mbtiReveal.archetype}
                </span>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-[#3E362F] sm:text-base">
                {ending.mbtiReveal.description}
              </p>
            </div>

            <div className="space-y-5 lg:col-span-7">
              {ending.mbtiReveal.axes.map((axis) => {
                const leftWins = axis.winner === axis.leftCode;
                return (
                  <div key={axis.axisLabel}>
                    <div className="flex items-baseline justify-between gap-2 text-xs">
                      <span
                        className={
                          leftWins
                            ? 'font-semibold text-[#1F1A17]'
                            : 'font-medium text-[#6B5E52]'
                        }
                      >
                        {axis.leftName} ({axis.leftCode}) ·{' '}
                        <span className="font-tabular">{axis.leftPercent}%</span>
                      </span>
                      <span className="text-[11px] text-[#6B5E52]">{axis.axisLabel}</span>
                      <span
                        className={
                          !leftWins
                            ? 'font-semibold text-[#1F1A17]'
                            : 'font-medium text-[#6B5E52]'
                        }
                      >
                        <span className="font-tabular">{axis.rightPercent}%</span> ·{' '}
                        {axis.rightName} ({axis.rightCode})
                      </span>
                    </div>

                    <div className="mt-1.5 flex h-2.5 w-full overflow-hidden rounded-full bg-[#DFD2BA]">
                      <div
                        className={`h-full transition-all duration-300 ${
                          leftWins ? 'bg-[#B47B2B]' : 'bg-[#C4B49B]'
                        }`}
                        style={{ width: `${axis.leftPercent}%` }}
                      />
                      <div
                        className={`h-full transition-all duration-300 ${
                          !leftWins ? 'bg-[#2F4F3E]' : 'bg-[#D6CBB8]'
                        }`}
                        style={{ width: `${axis.rightPercent}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      </div>

      {/* Alternate Endings Teaser */}
      <section className="mt-10 border-t border-[#C9B99D] pt-8">
        <div>
          <h2 className="font-display text-xl font-semibold text-[#1F1A17]">
            Alternate Fates of Physionia
          </h2>
          <p className="mt-1 text-sm text-[#5C4F43]">
            Six outcomes await across different instincts, mercies, and hesitations ·{' '}
            <span className="font-tabular">{discoveredEndings.length} of 6</span> discovered
          </p>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {ALL_ENDING_TEASERS.map((item, idx) => {
            const isCurrent = item.id === ending.id;
            const isUnlocked = discoveredEndings.includes(item.id);
            const displayTitle =
              item.id === 'dead' && isCurrent ? ending.title : item.title;

            return (
              <div key={item.id} className="torn-slip-shell flex">
                <div
                  className={`${
                    TORN_CARD_VARIANTS[idx % TORN_CARD_VARIANTS.length]
                  } w-full p-5 transition-colors ${
                    isCurrent
                      ? 'bg-[#EAE0C8]'
                      : isUnlocked
                        ? 'bg-[#FAF4E6]'
                        : 'bg-[#EFE6D2]/85'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-display text-sm font-semibold text-[#1F1A17]">
                      {displayTitle}
                    </h3>
                    {!isUnlocked ? (
                      <Lock className="h-3.5 w-3.5 shrink-0 text-[#6B5E52]" aria-hidden="true" />
                    ) : (
                      <span className="text-[11px] font-semibold text-[#8F5C1E]">
                        {isCurrent ? 'Current Fate' : 'Unlocked'}
                      </span>
                    )}
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-[#574B41]">
                    {isUnlocked
                      ? item.hint
                      : 'Undiscovered path — alter your choices or nerve along the journey to unveil this fate.'}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <div className="mt-10 flex justify-center border-t border-[#C9B99D] pt-8">
        <div className="torn-slip-shell">
          <button
            type="button"
            onClick={onRestart}
            className="torn-slip-1 inline-flex min-h-[44px] items-center gap-2 bg-[#1F1A17] px-8 py-3 text-sm font-semibold text-[#FAF4E6] transition-colors duration-150 hover:bg-[#B47B2B] hover:text-[#171412] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B47B2B] whitespace-nowrap"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            <span>Play Again</span>
          </button>
        </div>
      </div>
    </main>
  );
}
