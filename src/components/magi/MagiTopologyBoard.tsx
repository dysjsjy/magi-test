import { magiTextConfig, type MagiUiTextConfig } from './magiTextConfig';
import {
  getVoteTone,
  type Deliberation,
  type PersonaName,
  type RoundPhase,
} from './types';

type MagiTopologyBoardProps = {
  config: MagiUiTextConfig['leftPanel']['topologyBoard'];
  phase: RoundPhase;
  deliberation?: Deliberation;
  voteCounts: {
    approve: number;
    deny: number;
    neutral: number;
  };
};

const pendingDeliberation: Deliberation = {
  balthasar: { vote: 'neutral', label: magiTextConfig.voteLabels.neutral, text: '' },
  casper: { vote: 'neutral', label: magiTextConfig.voteLabels.neutral, text: '' },
  melchior: { vote: 'neutral', label: magiTextConfig.voteLabels.neutral, text: '' },
};

const nodeGeometry: Record<
  PersonaName,
  {
    shape: string;
    titleX: number;
    titleY: number;
    titleSize: number;
    domainX: number;
    domainY: number;
    labelX: number;
    labelY: number;
    labelWidth: number;
    labelHeight: number;
    labelSize: number;
  }
> = {
  balthasar: {
    shape: 'M 285 190 L 715 190 L 715 500 L 610 610 L 390 610 L 285 500 Z',
    titleX: 500,
    titleY: 300,
    titleSize: 68,
    domainX: 500,
    domainY: 338,
    labelX: 500,
    labelY: 448,
    labelWidth: 228,
    labelHeight: 110,
    labelSize: 76,
  },
  casper: {
    shape: 'M 85 720 L 430 720 L 500 790 L 500 1088 L 85 1088 Z',
    titleX: 292,
    titleY: 1020,
    titleSize: 66,
    domainX: 292,
    domainY: 1056,
    labelX: 292,
    labelY: 832,
    labelWidth: 210,
    labelHeight: 100,
    labelSize: 74,
  },
  melchior: {
    shape: 'M 915 720 L 570 720 L 500 790 L 500 1088 L 915 1088 Z',
    titleX: 708,
    titleY: 1020,
    titleSize: 64,
    domainX: 708,
    domainY: 1056,
    labelX: 708,
    labelY: 832,
    labelWidth: 210,
    labelHeight: 100,
    labelSize: 74,
  },
};

const centerHubPath = 'M 398 614 L 602 614 L 676 720 L 500 878 L 324 720 Z';

const MobileNode = ({
  persona,
  vote,
  className,
}: {
  persona: PersonaName;
  vote: Deliberation[PersonaName];
  className: string;
}) => {
  const personaConfig = magiTextConfig.personas[persona];
  const tone = getVoteTone(vote.vote);

  return (
    <article
      className={`absolute rounded-sm border bg-black/88 px-2 py-2 ${tone.border} ${className}`}
    >
      <p className="magi-title-font text-[11px] leading-none tracking-[0.08em] text-white">
        {personaConfig.displayName}
      </p>
      <p className="mt-1 text-[9px] tracking-[0.18em] text-white/42">
        {personaConfig.domain}
      </p>
      <p className={`magi-title-font mt-2 text-sm tracking-[0.08em] ${tone.accentText}`}>
        {vote.label}
      </p>
    </article>
  );
};

const BoardNode = ({
  persona,
  vote,
  phase,
}: {
  persona: PersonaName;
  vote: Deliberation[PersonaName];
  phase: RoundPhase;
}) => {
  const personaConfig = magiTextConfig.personas[persona];
  const tone = getVoteTone(vote.vote);
  const geometry = nodeGeometry[persona];
  const glowId = `glow-${persona}`;
  const isPending = phase === 'deliberating';

  return (
    <g>
      <defs>
        <filter id={glowId} x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur stdDeviation="8" result="blur" />
          <feColorMatrix
            in="blur"
            type="matrix"
            values="1 0 0 0 0
                    0 1 0 0 0
                    0 0 1 0 0
                    0 0 0 18 -7"
            result="glow"
          />
          <feMerge>
            <feMergeNode in="glow" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      <path
        d={geometry.shape}
        fill={isPending ? 'rgba(212, 73, 34, 0.04)' : tone.panelFill}
        stroke={tone.stroke}
        strokeWidth="8"
        filter={`url(#${glowId})`}
        opacity={isPending ? 0.92 : 1}
      />

      <text
        x={geometry.titleX}
        y={geometry.titleY}
        textAnchor="middle"
        fontFamily="var(--magi-title-font)"
        fontWeight="700"
        fontSize={geometry.titleSize}
        fill="#dffcf4"
        letterSpacing="4"
      >
        {personaConfig.displayName}:{personaConfig.unit}
      </text>

      <text
        x={geometry.domainX}
        y={geometry.domainY}
        textAnchor="middle"
        fontFamily="var(--magi-mono-font)"
        fontSize="20"
        fill="rgba(168, 241, 217, 0.56)"
        letterSpacing="5"
      >
        {personaConfig.domain}
      </text>

      <rect
        x={geometry.labelX - geometry.labelWidth / 2}
        y={geometry.labelY - geometry.labelHeight / 2}
        width={geometry.labelWidth}
        height={geometry.labelHeight}
        rx="6"
        ry="6"
        fill="rgba(0, 0, 0, 0.88)"
        stroke={tone.stroke}
        strokeWidth="6"
        filter={`url(#${glowId})`}
      />

      <text
        x={geometry.labelX}
        y={geometry.labelY + geometry.labelSize * 0.32}
        textAnchor="middle"
        fontFamily="var(--magi-title-font)"
        fontWeight="700"
        fontSize={geometry.labelSize}
        fill={tone.stroke}
      >
        {vote.label}
      </text>
    </g>
  );
};

export const MagiTopologyBoard = ({
  config,
  phase,
  deliberation,
  voteCounts,
}: MagiTopologyBoardProps) => {
  const boardDeliberation =
    phase === 'deliberating' ? pendingDeliberation : deliberation ?? pendingDeliberation;

  return (
    <section className="relative flex h-full min-h-0 flex-col rounded-sm border border-[#A8F1D9]/18 bg-black/72 p-3 sm:p-4 xl:p-5">
      <div className="mb-3 hidden items-center justify-between gap-3 lg:flex">
        <div>
          <p className="text-[10px] tracking-[0.24em] text-[#A8F1D9]/56 sm:text-xs">
            {config.eyebrow}
          </p>
          <p className="magi-title-font text-base tracking-[0.08em] text-[#dffcf4] sm:text-xl lg:text-2xl">
            {config.title}
          </p>
        </div>
        <div className="rounded-sm border border-[#A8F1D9]/22 bg-[#A8F1D9]/[0.04] px-2.5 py-2 text-right sm:px-3">
          <p className="text-[10px] tracking-[0.22em] text-[#A8F1D9]/56 sm:text-xs">{config.resultStripLabel}</p>
          <p className="magi-title-font text-sm tracking-[0.08em] text-[#dffcf4] sm:text-base lg:text-lg">
            {voteCounts.approve} {config.approveTallyLabel} / {voteCounts.deny} {config.denyTallyLabel}
          </p>
        </div>
      </div>

      <div className="grid flex-1 min-h-0">
        <div className="grid h-full min-h-0 gap-2 lg:hidden">
          <div className="flex items-center justify-between gap-3 rounded-sm border border-[#A8F1D9]/16 bg-[#A8F1D9]/[0.04] px-3 py-2">
            <div>
              <p className="text-[10px] tracking-[0.24em] text-[#A8F1D9]/54">MAGI</p>
              <p className="magi-title-font text-sm tracking-[0.12em] text-[#dffcf4]">
                TRI-CORE STATUS
              </p>
            </div>
            <div className="text-right">
              <p className="text-[10px] tracking-[0.22em] text-[#ED8E54]/58">{phase.toUpperCase()}</p>
              <p className="magi-title-font text-sm tracking-[0.08em] text-[#dffcf4]">
                {voteCounts.approve}/{voteCounts.deny}/{voteCounts.neutral}
              </p>
            </div>
          </div>

          <div className="relative min-h-0 flex-1 overflow-hidden rounded-sm border border-[#A8F1D9]/16 bg-black/92">
            <div className="absolute left-1/2 top-[17%] h-px w-[34%] -translate-x-1/2 bg-[#A8F1D9]/40" />
            <div className="absolute left-[32%] top-[36%] h-px w-[28%] origin-left rotate-[34deg] bg-[#A8F1D9]/36" />
            <div className="absolute right-[32%] top-[36%] h-px w-[28%] origin-right -rotate-[34deg] bg-[#A8F1D9]/36" />

            <MobileNode
              persona="balthasar"
              vote={boardDeliberation.balthasar}
              className="left-1/2 top-[8%] w-[44%] -translate-x-1/2"
            />
            <MobileNode
              persona="casper"
              vote={boardDeliberation.casper}
              className="bottom-[8%] left-[6%] w-[38%]"
            />
            <MobileNode
              persona="melchior"
              vote={boardDeliberation.melchior}
              className="bottom-[8%] right-[6%] w-[38%]"
            />

            <div className="absolute left-1/2 top-[54%] flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-sm border border-[#A8F1D9]/40 bg-black/94">
              <span className="magi-title-font text-sm tracking-[0.18em] text-[#dffcf4]">
                MAGI
              </span>
            </div>
          </div>
        </div>

        <div className="relative mx-auto hidden min-h-0 flex-1 items-center justify-center lg:flex">
          <div className="relative h-full max-h-full w-full max-w-full overflow-hidden rounded-sm border border-[#A8F1D9]/12 bg-black lg:w-auto lg:aspect-[1000/1180]">
            <div className="absolute inset-0 opacity-20 bg-[linear-gradient(rgba(168,241,217,0.08)_1px,transparent_1px),linear-gradient(90deg,rgba(168,241,217,0.08)_1px,transparent_1px)] bg-[size:38px_38px]" />

            <svg
              className={`absolute inset-0 h-full w-full ${phase === 'deliberating' ? 'magi-pulse-cyan' : ''}`}
              viewBox="0 0 1000 1180"
              preserveAspectRatio="xMidYMid meet"
              aria-hidden="true"
            >
              <defs>
                <filter id="hubGlow" x="-40%" y="-40%" width="180%" height="180%">
                  <feGaussianBlur stdDeviation="7" result="blur" />
                  <feColorMatrix
                    in="blur"
                    type="matrix"
                    values="1 0 0 0 0
                          0 1 0 0 0
                          0 0 1 0 0
                          0 0 0 18 -7"
                    result="glow"
                  />
                  <feMerge>
                    <feMergeNode in="glow" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
                <filter id="lineGlow" x="-40%" y="-40%" width="180%" height="180%">
                  <feGaussianBlur stdDeviation="5" result="blur" />
                  <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>

              <g fill="none" stroke="#A8F1D9" strokeWidth="8" strokeLinecap="square" filter="url(#lineGlow)">
                <path d="M 500 610 L 500 614" />
                <path d="M 430 720 L 324 720" />
                <path d="M 570 720 L 676 720" />
                <path d="M 500 878 L 500 1036" />
              </g>

              <BoardNode persona="balthasar" vote={boardDeliberation.balthasar} phase={phase} />
              <BoardNode persona="casper" vote={boardDeliberation.casper} phase={phase} />
              <BoardNode persona="melchior" vote={boardDeliberation.melchior} phase={phase} />

              <path
                d={centerHubPath}
                fill="rgba(0, 0, 0, 0.88)"
                stroke="#A8F1D9"
                strokeWidth="8"
                filter="url(#hubGlow)"
              />
              <text
                x="500"
                y="744"
                textAnchor="middle"
                fontFamily="var(--magi-title-font)"
                fontWeight="700"
                fontSize="78"
                letterSpacing="8"
                fill="#dffcf4"
              >
                {config.centerLabel}
              </text>
            </svg>

            <div className="absolute left-[4.5%] top-[9.5%] hidden max-w-[14%] text-left lg:block">
              <p className="text-[11px] tracking-[0.22em] text-[#ED8E54]/72 xl:text-xs">{config.leftOverlayCode}</p>
              <p className="mt-3 text-[11px] leading-[1.45] tracking-[0.18em] text-[#ED8E54] xl:text-xs">
                {config.leftOverlayLines.map((line, index) => (
                  <span key={`${line}-${index}`}>
                    {line}
                    {index < config.leftOverlayLines.length - 1 && <br />}
                  </span>
                ))}
              </p>
            </div>

            <div className="absolute right-[4.5%] top-[28.5%] hidden max-w-[16%] text-left lg:block">
              <p className="text-[11px] leading-[1.4] tracking-[0.18em] text-[#ED8E54]/72 xl:text-xs">
                {config.rightOverlayLines.map((line, index) => (
                  <span key={`${line}-${index}`}>
                    {line}
                    {index < config.rightOverlayLines.length - 1 && <br />}
                  </span>
                ))}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
