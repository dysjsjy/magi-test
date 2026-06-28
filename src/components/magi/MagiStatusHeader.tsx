import type { MagiUiTextConfig } from './magiTextConfig';
import type { RoundPhase } from './types';

type MagiStatusHeaderProps = {
  config: MagiUiTextConfig['leftPanel']['statusHeader'];
  motion: string;
  phase: RoundPhase;
  roundCount: number;
  approveCount: number;
  denyCount: number;
  neutralCount: number;
  hasResolvedRound: boolean;
};

const PHASE_TONE: Record<RoundPhase, { tone: string }> = {
  standby: { tone: 'text-[#ED8E54] border-[#D44922]/55' },
  deliberating: { tone: 'text-[#ED8E54] border-[#ED8E54]/60' },
  resolved: { tone: 'text-[#A8F1D9] border-[#A8F1D9]/55' },
  error: { tone: 'text-[#E84C39] border-[#E84C39]/55' },
};

export const MagiStatusHeader = ({
  config,
  motion,
  phase,
  roundCount,
  approveCount,
  denyCount,
  neutralCount,
  hasResolvedRound,
}: MagiStatusHeaderProps) => {
  const phaseCopy = PHASE_TONE[phase];
  const phaseLabel = config.phaseLabels[phase];
  const summaryText = phase === 'error'
    ? config.errorSummary
    : hasResolvedRound
      ? config.resolvedSummary
      : config.standbySummary;

  return (
    <header className="grid gap-3 lg:gap-4 xl:gap-5">
      <div className="flex flex-wrap items-center gap-2 sm:gap-3">
        <div className="hidden sm:block magi-title-font magi-glow-orange rounded-sm border border-[#ED8E54]/80 bg-[#D44922]/8 px-3 py-1.5 text-[11px] tracking-[0.14em] text-[#ED8E54] sm:px-4 sm:py-2 sm:text-base">
          {config.accessModeLabel}: {config.accessModeValue}
        </div>
        <div className={`rounded-full border px-3 py-1 text-[10px] tracking-[0.22em] sm:text-xs ${phaseCopy.tone}`}>
          {config.stateLabel}: {phaseLabel}
        </div>
      </div>

      <div className="grid gap-2 lg:gap-3">
        <p className="hidden sm:block magi-title-font text-[11px] tracking-[0.22em] text-[#ED8E54]/85 sm:text-sm lg:text-base">
          {config.resultLabel}
        </p>
        <div className="flex flex-col gap-2 lg:gap-3 xl:flex-row xl:items-end xl:justify-between">
          <div className="grid gap-1">
            <p className="magi-title-font magi-glow-orange text-[clamp(1.2rem,5vw,4.6rem)] leading-[0.92] tracking-[0.05em] text-[#ED8E54] sm:text-[clamp(1.8rem,8vw,4.6rem)]">
              {config.motionLabel}:
            </p>
            <p className="magi-title-font max-w-full break-words text-[clamp(0.9rem,4vw,2.2rem)] leading-[0.95] tracking-[0.04em] text-[#ffd9c3] lg:max-w-[28rem]">
              {motion}
            </p>
          </div>

          <div className="grid gap-2 rounded-sm border border-[#A8F1D9]/22 bg-[#A8F1D9]/[0.04] p-2.5 sm:p-3 xl:min-w-[220px]">
            <div className="flex items-center justify-between text-[10px] tracking-[0.2em] text-[#A8F1D9]/74 sm:text-xs">
              <span>{config.activeRoundLabel}</span>
              <span>{String(roundCount).padStart(2, '0')}</span>
            </div>
            <div className="grid grid-cols-3 gap-2 text-[10px] tracking-[0.12em] text-white/75 sm:text-xs">
              <span>{config.approveLabel} {approveCount}</span>
              <span>{config.denyLabel} {denyCount}</span>
              <span>{config.holdLabel} {neutralCount}</span>
            </div>
            <p className="hidden sm:block text-[11px] leading-relaxed text-[#dffcf4]/78 sm:text-xs">{summaryText}</p>
          </div>
        </div>
      </div>
    </header>
  );
};
