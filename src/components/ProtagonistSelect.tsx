import { useState } from 'react';
import { PROTAGONIST_LIST } from '../data/protagonists';
import type { ProtagonistId } from '../types/game';

interface ProtagonistSelectProps {
  onStart: (protagonistId: ProtagonistId) => void;
}

const CARD_SLIP_CLASSES = ['torn-slip-1', 'torn-slip-2', 'torn-slip-3'] as const;

export function ProtagonistSelect({ onStart }: ProtagonistSelectProps) {
  const [selectedId, setSelectedId] = useState<ProtagonistId>('lyra');
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const activeProfile =
    PROTAGONIST_LIST.find((p) => p.id === selectedId) ?? PROTAGONIST_LIST[0];

  return (
    <main className="mx-auto w-full max-w-[1220px] px-4 py-8 sm:px-8 sm:py-10 animate-folio-enter">
      <div className="torn-page-shell">
        <div className="torn-page px-6 py-8 sm:px-10 sm:py-10">
          <section className="mb-8 max-w-2xl border-b border-[#D6C6AA] pb-6">
            <p className="text-xs font-medium tracking-wide text-[#6B5E52]">
              Physionia · Illustrated Fantasy Chronicle
            </p>
            <h1 className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#1F1A17] sm:text-5xl">
              Choose Whose Footsteps You Follow
            </h1>
            <p className="storybook-dropcap mt-4 text-base leading-relaxed text-[#3E362F] sm:text-lg">
              Today you ride beside your elder brother Graig and your trusted attendant Peach
              through the mist-hung pines of Physionia. Choose your protagonist below before the
              hunting horn sounds.
            </p>
          </section>

          <section
            aria-label="Protagonist Selection"
            className="grid grid-cols-1 gap-6 md:grid-cols-3"
          >
            {PROTAGONIST_LIST.map((profile, idx) => {
              const isSelected = profile.id === selectedId;
              const imgBroken = failedImages[profile.id];

              return (
                <div key={profile.id} className="torn-slip-shell flex">
                  <button
                    type="button"
                    onClick={() => setSelectedId(profile.id)}
                    aria-pressed={isSelected}
                    className={`${
                      CARD_SLIP_CLASSES[idx % CARD_SLIP_CLASSES.length]
                    } group flex w-full flex-col overflow-hidden text-left transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B47B2B] ${
                      isSelected
                        ? 'bg-[#E8D8B8]'
                        : 'bg-[#F3E9D4] hover:bg-[#EDE0C4]'
                    }`}
                  >
                    <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#1F1A17]">
                      {!imgBroken ? (
                        <img
                          src={profile.portraitSrc}
                          alt={`${profile.name}, ${profile.royalTitle}`}
                          referrerPolicy="no-referrer"
                          onError={() =>
                            setFailedImages((prev) => ({ ...prev, [profile.id]: true }))
                          }
                          className="h-full w-full object-cover transition-transform duration-200 group-hover:scale-[1.02]"
                        />
                      ) : (
                        <div className="flex h-full w-full items-center justify-center bg-[#2B241E] p-6 text-center text-[#F6F1E7]">
                          <span className="font-display text-2xl">{profile.name}</span>
                        </div>
                      )}
                    </div>

                    <div className="flex flex-1 flex-col p-5 sm:p-6">
                      <div className="flex items-baseline justify-between gap-2">
                        <h2 className="font-display text-2xl font-semibold text-[#1F1A17]">
                          {profile.name}
                        </h2>
                        <span className="text-xs font-medium text-[#6B5E52]">
                          {profile.pronounLabel}
                        </span>
                      </div>

                      <p className="mt-1 text-xs font-medium text-[#6B5E52]">
                        {profile.royalTitle} · Peach ({profile.peachSubj}/{profile.peachObj},{' '}
                        {profile.peachRole})
                      </p>

                      <p className="mt-3 text-sm leading-relaxed text-[#3E362F]">
                        {profile.summary}
                      </p>

                      <div className="mt-auto pt-4 text-xs font-semibold text-[#8F5C1E]">
                        {isSelected ? 'Selected Protagonist' : 'Choose'}
                      </div>
                    </div>
                  </button>
                </div>
              );
            })}
          </section>

          <div className="mt-8 flex flex-col items-start justify-between gap-4 border-t border-[#D6C6AA] pt-6 sm:flex-row sm:items-center">
            <p className="text-sm text-[#463D36]">
              Playing as{' '}
              <strong className="font-semibold text-[#1F1A17]">{activeProfile.name}</strong> (
              {activeProfile.pronounLabel}) · Every page offers three ragged parchment choices.
            </p>

            <div className="torn-slip-shell shrink-0">
              <button
                type="button"
                onClick={() => onStart(selectedId)}
                className="torn-slip-1 inline-flex min-h-[44px] items-center justify-center bg-[#1F1A17] px-7 py-3 text-sm font-semibold text-[#FAF4E6] transition-colors duration-150 hover:bg-[#B47B2B] hover:text-[#171412] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B47B2B] whitespace-nowrap"
              >
                Begin the Hunting Trip
              </button>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
