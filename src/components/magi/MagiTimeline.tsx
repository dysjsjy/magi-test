import type { RefObject } from 'react';

import { magiTextConfig, type MagiUiTextConfig } from './magiTextConfig';
import { getVoteTone, type Round, type RoundPhase } from './types';

type MagiTimelineProps = {
  config: MagiUiTextConfig['rightPanel']['timeline'];
  rounds: Round[];
  currentPhase: RoundPhase;
  isMobileExpanded: boolean;
  onToggleMobileExpanded: () => void;
  timelineEndRef: RefObject<HTMLDivElement | null>;
};

export const MagiTimeline = ({
  config,
  rounds,
  currentPhase,
  isMobileExpanded,
  onToggleMobileExpanded,
  timelineEndRef,
}: MagiTimelineProps) => {
  const latestRound = rounds.at(-1);
  const latestMotion = latestRound?.command
    ? latestRound.command.length > 24
      ? `${latestRound.command.toUpperCase().slice(0, 24)}...`
      : latestRound.command.toUpperCase()
    : config.noActiveMotionLabel;
  const timelineSectionClass = isMobileExpanded
    ? 'flex min-h-0 flex-1 flex-col'
    : 'flex shrink-0 flex-col lg:min-h-0 lg:flex-1';

  return (
    <section className={timelineSectionClass}>
      <div className="shrink-0 border-b border-[#A8F1D9]/16 px-3 py-3 sm:px-5 sm:py-5">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-[10px] tracking-[0.24em] text-[#A8F1D9]/52 sm:text-xs">
              {config.headerLabel}
            </p>
            <p className="magi-title-font mt-1 text-lg tracking-[0.08em] text-[#dffff4] sm:text-xl">
              {config.roundLabel} {String(rounds.length || 0).padStart(2, '0')}
            </p>
          </div>
          <div className="rounded-full border border-[#A8F1D9]/28 px-3 py-1 text-[10px] tracking-[0.24em] text-[#A8F1D9]/72 sm:text-xs">
            {config.phaseLabels[currentPhase]}
          </div>
        </div>

        <div className="mt-3 grid gap-3 rounded-sm border border-[#D44922]/20 bg-[#D44922]/[0.05] p-3 sm:mt-4">
          <div className="flex items-center justify-between text-[10px] tracking-[0.22em] text-[#ED8E54]/62 sm:text-xs">
            <span>{config.latestMotionLabel}</span>
            <span>{latestRound?.createdAt ?? '--:--'}</span>
          </div>
          <p className="magi-title-font text-sm tracking-[0.08em] text-[#ffd9c3] sm:text-base lg:text-lg">
            {latestMotion}
          </p>
          <button
            type="button"
            onClick={onToggleMobileExpanded}
            className="magi-title-font self-start border border-[#A8F1D9]/28 px-3 py-1 text-[11px] tracking-[0.18em] text-[#A8F1D9] lg:hidden"
          >
            {isMobileExpanded ? config.collapseLabel : config.expandLabel}
          </button>
        </div>
      </div>

      <div className={`${isMobileExpanded ? 'block' : 'hidden'} magi-scrollbar min-h-0 flex-1 overflow-y-auto px-3 py-3 sm:px-5 sm:py-5 lg:block`}>
        <div className="grid gap-4">
          {rounds.length === 0 && (
            <div className="rounded-sm border border-[#A8F1D9]/18 bg-[#A8F1D9]/[0.04] p-4">
              <p className="magi-title-font text-base tracking-[0.08em] text-[#dffff4]">
                {config.emptyTitle}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-white/70">
                {config.emptyDescription}
              </p>
            </div>
          )}

          {rounds.map((round) => (
            <section key={round.id} className="rounded-sm border border-[#A8F1D9]/16 bg-black/42 p-3 sm:p-4">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="text-[10px] tracking-[0.24em] text-[#A8F1D9]/52 sm:text-xs">
                    {config.roundLabel} {String(round.index).padStart(2, '0')}
                  </p>
                  <p className="magi-title-font mt-1 text-base tracking-[0.08em] text-[#dffff4] sm:text-lg">
                    {round.command.toUpperCase()}
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-[10px] tracking-[0.22em] text-[#ED8E54]/52 sm:text-xs">
                    {round.createdAt}
                  </p>
                  <p className="text-[11px] tracking-[0.18em] text-[#ED8E54]/74 sm:text-xs">
                    {config.phaseLabels[round.phase]}
                  </p>
                </div>
              </div>

              <div className="mt-4 rounded-sm border border-[#D44922]/18 bg-[#D44922]/[0.05] p-3">
                <p className="text-[10px] tracking-[0.22em] text-[#ED8E54]/52 sm:text-xs">
                  {config.userCommandLabel}
                </p>
                <p className="mt-2 text-sm leading-relaxed text-[#ffd9c3]/86">{round.command}</p>
              </div>

              {round.phase === 'deliberating' && (
                <div className="mt-4 flex items-center gap-3 rounded-sm border border-[#ED8E54]/22 bg-[#D44922]/[0.06] p-3 text-[#f2c9ae]/78">
                  <span className="h-2 w-2 rounded-full bg-[#ED8E54] magi-pulse-amber" />
                  <span className="text-sm tracking-[0.12em]">{config.deliberatingLabel}</span>
                </div>
              )}

              {round.phase === 'error' && round.errorMessage && (
                <div className="mt-4 rounded-sm border border-[#E84C39]/30 bg-[#E84C39]/[0.08] p-3">
                  <p className="text-[10px] tracking-[0.22em] text-[#ffd0c8]/72 sm:text-xs">
                    {config.errorLabel}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-[#ffd0c8]">{round.errorMessage}</p>
                </div>
              )}

              {round.deliberation && (
                <div className="mt-4 grid gap-3">
                  {Object.entries(round.deliberation).map(([personaName, persona]) => {
                    const personaKey = personaName as keyof typeof magiTextConfig.personas;
                    const personaConfig = magiTextConfig.personas[personaKey];
                    const tone = getVoteTone(persona.vote);

                    return (
                      <article
                        key={personaName}
                        className={`rounded-sm border p-3 ${tone.border} ${tone.fill}`}
                      >
                        <div className="flex items-center justify-between gap-3">
                          <div>
                            <p className="magi-title-font text-base tracking-[0.08em] text-white">
                              {personaConfig.displayName}:{personaConfig.unit}
                            </p>
                            <p className="text-[10px] tracking-[0.24em] text-white/45 sm:text-xs">
                              {personaConfig.domain}
                            </p>
                          </div>
                          <span className={`magi-title-font text-xl tracking-[0.08em] ${tone.accentText}`}>
                            {persona.label}
                          </span>
                        </div>
                        <p className={`mt-3 text-sm leading-relaxed ${tone.text}`}>{persona.text}</p>
                      </article>
                    );
                  })}
                </div>
              )}

              {round.synthesis && (
                <div className="mt-4 rounded-sm border border-[#A8F1D9]/22 bg-[#A8F1D9]/[0.05] p-3">
                  <p className="text-[10px] tracking-[0.24em] text-[#A8F1D9]/54 sm:text-xs">
                    {config.synthesisLabel}
                  </p>
                  <p className="magi-title-font mt-2 whitespace-pre-line text-sm leading-relaxed tracking-[0.04em] text-[#dffff4] sm:text-base">
                    {round.synthesis}
                  </p>
                </div>
              )}
            </section>
          ))}

          <div ref={timelineEndRef} />
        </div>
      </div>
    </section>
  );
};
