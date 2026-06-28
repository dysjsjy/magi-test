import { useEffect, useState, type RefObject } from 'react';

import type { MagiApiConfig } from '../../../hooks/useMagiConfig';
import { MagiAuthorNote } from '../MagiAuthorNote';
import { MagiSiteBadge } from '../MagiSiteBadge';
import { getVoteTone, type Deliberation, type PersonaName, type Round, type RoundPhase } from '../types';
import { magiTextConfig } from '../magiTextConfig';

type VoteCounts = {
  approve: number;
  deny: number;
  neutral: number;
};

type MobileView = 'home' | 'model-link' | 'history';
type MobileDetailTarget = PersonaName | 'magi';

type MagiMobileLayoutProps = {
  apiConfig: MagiApiConfig;
  isConfigured: boolean;
  onConfigChange: <K extends keyof MagiApiConfig>(field: K, value: MagiApiConfig[K]) => void;
  onConfigReset: () => void;
  onConfigTest: () => Promise<void>;
  rounds: Round[];
  currentPhase: RoundPhase;
  currentCounts: VoteCounts;
  currentDeliberation?: Deliberation;
  inputValue: string;
  onInputChange: (value: string) => void;
  onSubmit: () => void;
  isDeliberating: boolean;
  timelineEndRef: RefObject<HTMLDivElement | null>;
};

const MOBILE_VISITED_KEY = 'magi.mobile-visited.v1';

const emptyDeliberation: Deliberation = {
  balthasar: { vote: 'neutral', label: magiTextConfig.voteLabels.neutral, text: '' },
  casper: { vote: 'neutral', label: magiTextConfig.voteLabels.neutral, text: '' },
  melchior: { vote: 'neutral', label: magiTextConfig.voteLabels.neutral, text: '' },
};

const MobileTopNav = ({
  activeView,
  onNavigate,
  phase,
  roundCount,
}: {
  activeView: MobileView;
  onNavigate: (view: MobileView) => void;
  phase: RoundPhase;
  roundCount: number;
}) => (
  <header className="box-border h-[clamp(46px,7dvh,56px)] w-full min-w-0 shrink-0 border-b border-[#A8F1D9]/14 px-3 py-2">
    <nav className="grid h-full w-full min-w-0 grid-cols-3 rounded-sm border border-[#A8F1D9]/14 bg-black/62 p-0.5">
      {[
        { id: 'home' as const, label: 'MAGI MOBILE', value: 'HOME' },
        { id: 'model-link' as const, label: 'STATE', value: phase.toUpperCase() },
        { id: 'history' as const, label: 'ROUND', value: String(roundCount).padStart(2, '0') },
      ].map((item) => {
        const isActive = item.id === activeView;

        return (
          <button
            key={item.id}
            type="button"
            onClick={() => onNavigate(item.id)}
            className={`grid min-w-0 place-items-center rounded-[2px] border px-1 leading-none ${
              isActive
                ? 'border-[#A8F1D9]/42 bg-[#A8F1D9]/[0.08] text-[#dffff4]'
                : 'border-transparent text-[#ED8E54]/72'
            }`}
          >
            <span className="magi-title-font max-w-full truncate text-[9px]">
              {item.label}
            </span>
            <span className="mt-0.5 max-w-full truncate text-[8px] text-[#A8F1D9]/58">
              {item.value}
            </span>
          </button>
        );
      })}
    </nav>
  </header>
);

const MobileDetailModal = ({
  target,
  round,
  voteCounts,
  onClose,
}: {
  target: MobileDetailTarget | null;
  round?: Round;
  voteCounts: VoteCounts;
  onClose: () => void;
}) => {
  if (!target) return null;

  const roundLabel = round ? `ROUND ${String(round.index).padStart(2, '0')}` : 'NO ROUND';
  const question = round?.command ?? 'No completed reply is available yet.';
  const defaultBody = 'No reply has been produced for this item yet.';

  let title = 'MAGI';
  let subtitle = 'SYNTHESIS';
  let body = round?.synthesis ?? round?.errorMessage ?? defaultBody;
  let accentTone = 'text-[#A8F1D9]';

  if (target !== 'magi') {
    const persona = round?.deliberation?.[target];
    const personaMeta = magiTextConfig.personas[target];
    const tone = getVoteTone(persona?.vote ?? 'neutral');

    title = personaMeta.displayName;
    subtitle = persona?.label ?? magiTextConfig.voteLabels.neutral;
    body = persona?.text ?? defaultBody;
    accentTone = tone.accentText;
  }

  return (
    <div
      className="absolute inset-0 z-30 flex items-end bg-black/72 px-3 py-4"
      onClick={onClose}
    >
      <div
        className="w-full rounded-sm border border-[#A8F1D9]/20 bg-black/96 p-4 shadow-[0_0_32px_rgba(0,0,0,0.48)]"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-3">
          <div>
            <p className="text-[10px] tracking-[0.24em] text-[#A8F1D9]/52">{roundLabel}</p>
            <p className={`magi-title-font mt-1 text-lg tracking-[0.08em] ${accentTone}`}>
              {title}
            </p>
            <p className="mt-1 text-[10px] tracking-[0.22em] text-[#ED8E54]/62">{subtitle}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="magi-title-font border border-[#D44922]/24 px-3 py-1 text-[10px] tracking-[0.18em] text-[#ED8E54]"
          >
            CLOSE
          </button>
        </div>

        <div className="mt-4 rounded-sm border border-[#D44922]/18 bg-[#D44922]/[0.05] p-3">
          <p className="text-[10px] tracking-[0.22em] text-[#ED8E54]/56">QUESTION</p>
          <p className="mt-2 text-sm leading-relaxed text-[#ffd9c3]/84">{question}</p>
        </div>

        <div className="mt-3 rounded-sm border border-[#A8F1D9]/16 bg-[#A8F1D9]/[0.04] p-3">
          <p className="text-[10px] tracking-[0.22em] text-[#A8F1D9]/56">DETAIL</p>
          <p className="mt-2 text-sm leading-relaxed text-[#dffff4]/88">{body}</p>
        </div>

        {target === 'magi' && (
          <div className="mt-3 flex items-center justify-between rounded-sm border border-[#A8F1D9]/14 px-3 py-2 text-[10px] tracking-[0.18em] text-[#A8F1D9]/72">
            <span>APPROVE {voteCounts.approve}</span>
            <span>DENY {voteCounts.deny}</span>
            <span>HOLD {voteCounts.neutral}</span>
          </div>
        )}
      </div>
    </div>
  );
};

const MobileTrinityBoard = ({
  phase,
  voteCounts,
  deliberation,
  onSelectTarget,
}: {
  phase: RoundPhase;
  voteCounts: VoteCounts;
  deliberation?: Deliberation;
  onSelectTarget: (target: MobileDetailTarget) => void;
}) => {
  const boardDeliberation = deliberation ?? emptyDeliberation;

  const renderNode = (persona: PersonaName, className: string) => {
    const personaMeta = magiTextConfig.personas[persona];
    const personaState = boardDeliberation[persona];
    const tone = getVoteTone(personaState.vote);

    return (
      <button
        key={persona}
        type="button"
        onClick={() => onSelectTarget(persona)}
        className={`rounded-sm border bg-black/92 px-2 py-1.5 text-left ${tone.border} ${className}`}
      >
        <p className="magi-title-font truncate text-[10px] leading-none text-white">
          {personaMeta.displayName}
        </p>
        <p className="mt-1 truncate text-[8px] leading-none text-white/42">
          {personaMeta.domain}
        </p>
        <p className={`magi-title-font mt-1.5 truncate text-xs leading-none ${tone.accentText}`}>
          {personaState.label}
        </p>
      </button>
    );
  };

  return (
    <section className="box-border h-[clamp(154px,22dvh,190px)] w-full min-w-0 shrink-0 px-3 pt-2">
      <div className="relative h-full w-full min-w-0 overflow-hidden rounded-sm border border-[#A8F1D9]/16 bg-black/78 p-2">
        <div className="absolute inset-2 rounded-sm border border-[#A8F1D9]/10 bg-[linear-gradient(180deg,rgba(168,241,217,0.04),transparent_65%)]" />
        <svg
          className="pointer-events-none absolute inset-2 z-0 h-[calc(100%-1rem)] w-[calc(100%-1rem)]"
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <g stroke="#A8F1D9" strokeLinecap="square" strokeWidth="1.2" opacity="0.36">
            <path d="M 50 53 L 50 22" />
            <path d="M 50 53 L 25 78" />
            <path d="M 50 53 L 75 78" />
          </g>
        </svg>

        <div className="relative z-10 grid h-full grid-rows-[1fr_1fr]">
          <div className="flex items-start justify-center">
            {renderNode('balthasar', 'w-[46%] max-w-[180px]')}
          </div>
          <div className="grid grid-cols-2 items-end gap-3">
            {renderNode('casper', 'w-full')}
            {renderNode('melchior', 'w-full')}
          </div>
        </div>

        <button
          type="button"
          onClick={() => onSelectTarget('magi')}
          className="absolute left-1/2 top-[54%] z-20 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-sm border border-[#A8F1D9]/36 bg-black/96"
        >
          <span className="magi-title-font text-[9px] text-[#dffcf4]">MAGI</span>
        </button>

        <div className="absolute right-3 top-3 z-20 rounded-full border border-[#A8F1D9]/14 bg-black/80 px-2 py-1 text-[8px] leading-none text-[#A8F1D9]/62">
          {voteCounts.approve}/{voteCounts.deny}/{voteCounts.neutral}
        </div>
        <div className="absolute left-3 top-3 z-20 rounded-full border border-[#D44922]/18 bg-black/80 px-2 py-1 text-[8px] leading-none text-[#ED8E54]/62">
          {phase.toUpperCase()}
        </div>
      </div>
    </section>
  );
};

const MobilePersonaCard = ({
  personaName,
  vote,
  text,
}: {
  personaName: PersonaName;
  vote: Deliberation[PersonaName];
  text: string;
}) => {
  const personaMeta = magiTextConfig.personas[personaName];
  const tone = getVoteTone(vote.vote);

  return (
    <section className={`w-full min-w-0 rounded-sm border p-3 ${tone.border} ${tone.fill}`}>
      <div className="flex min-w-0 items-center justify-between gap-3">
        <div className="min-w-0">
          <p className="magi-title-font text-sm tracking-[0.08em] text-white">
            {personaMeta.displayName}
          </p>
          <p className="mt-1 text-[9px] tracking-[0.18em] text-white/42">
            {personaMeta.domain}
          </p>
        </div>
        <span className={`magi-title-font text-xs tracking-[0.08em] ${tone.accentText}`}>
          {vote.label}
        </span>
      </div>
      <p className={`mt-3 break-words text-sm leading-relaxed ${tone.text}`}>{text}</p>
    </section>
  );
};

const MobileRoundCard = ({ round }: { round: Round }) => (
  <article className="w-full min-w-0 overflow-hidden rounded-sm border border-[#A8F1D9]/14 bg-black/52 p-3">
    <div className="flex min-w-0 items-start justify-between gap-3">
      <div className="min-w-0">
        <p className="text-[10px] tracking-[0.24em] text-[#A8F1D9]/52">
          ROUND {String(round.index).padStart(2, '0')}
        </p>
        <p className="magi-title-font mt-1 text-sm tracking-[0.06em] text-[#dffff4]">
          USER COMMAND
        </p>
      </div>
      <span className="shrink-0 text-[10px] tracking-[0.22em] text-[#ED8E54]/56">{round.createdAt}</span>
    </div>

    <div className="mt-3 min-w-0 rounded-sm border border-[#D44922]/18 bg-[#D44922]/[0.05] p-3">
      <p className="break-words text-sm leading-relaxed text-[#ffd9c3]/84">{round.command}</p>
    </div>

    {round.phase === 'deliberating' && (
      <div className="mt-3 rounded-sm border border-[#ED8E54]/20 bg-[#D44922]/[0.06] p-3 text-sm text-[#f2c9ae]/82">
        MAGI is deliberating...
      </div>
    )}

    {round.deliberation && (
      <div className="mt-3 grid w-full min-w-0 gap-2">
        <MobilePersonaCard
          personaName="balthasar"
          vote={round.deliberation.balthasar}
          text={round.deliberation.balthasar.text}
        />
        <MobilePersonaCard
          personaName="casper"
          vote={round.deliberation.casper}
          text={round.deliberation.casper.text}
        />
        <MobilePersonaCard
          personaName="melchior"
          vote={round.deliberation.melchior}
          text={round.deliberation.melchior.text}
        />
      </div>
    )}

    {round.synthesis && (
      <div className="mt-3 min-w-0 rounded-sm border border-[#A8F1D9]/18 bg-[#A8F1D9]/[0.05] p-3">
        <p className="text-[10px] tracking-[0.22em] text-[#A8F1D9]/54">SYNTHESIS</p>
        <p className="magi-title-font mt-2 whitespace-pre-line break-words text-sm leading-relaxed tracking-[0.04em] text-[#dffff4]">
          {round.synthesis}
        </p>
      </div>
    )}

    {round.phase === 'error' && round.errorMessage && (
      <div className="mt-3 min-w-0 rounded-sm border border-[#E84C39]/24 bg-[#E84C39]/[0.08] p-3">
        <p className="text-[10px] tracking-[0.22em] text-[#ffd0c8]/72">REQUEST FAILURE</p>
        <p className="mt-2 break-words text-sm leading-relaxed text-[#ffd0c8]">{round.errorMessage}</p>
      </div>
    )}
  </article>
);

const MobileHomeView = ({
  rounds,
  timelineEndRef,
}: {
  rounds: Round[];
  timelineEndRef: RefObject<HTMLDivElement | null>;
}) => (
  <div className="magi-scrollbar box-border min-h-0 w-full min-w-0 flex-1 overflow-y-auto px-3 py-3">
    <div className="grid w-full min-w-0 gap-3">
      {rounds.length === 0 && (
        <section className="w-full min-w-0 rounded-sm border border-[#A8F1D9]/16 bg-[#A8F1D9]/[0.04] p-3">
          <p className="magi-title-font text-base tracking-[0.08em] text-[#dffff4]">
            SYSTEM READY
          </p>
          <p className="mt-2 text-sm leading-relaxed text-white/68">
            Open MODEL LINK if configuration is missing, then issue a command to trigger deliberation.
          </p>
        </section>
      )}

      {rounds.slice(-4).map((round) => (
        <MobileRoundCard key={round.id} round={round} />
      ))}

      <div ref={timelineEndRef} />
    </div>
  </div>
);

const MobileHistoryView = ({
  rounds,
  timelineEndRef,
}: {
  rounds: Round[];
  timelineEndRef: RefObject<HTMLDivElement | null>;
}) => (
  <div className="magi-scrollbar box-border min-h-0 w-full min-w-0 flex-1 overflow-y-auto px-3 py-3">
    <div className="mb-3 w-full min-w-0">
      <p className="text-[10px] tracking-[0.24em] text-[#A8F1D9]/54">HISTORY</p>
      <p className="magi-title-font text-base tracking-[0.08em] text-[#dffff4]">ROUND ARCHIVE</p>
    </div>
    <div className="grid w-full min-w-0 gap-3">
      {rounds.length === 0 && (
        <section className="w-full min-w-0 rounded-sm border border-[#A8F1D9]/16 bg-[#A8F1D9]/[0.04] p-3 text-sm text-white/68">
          No rounds recorded yet.
        </section>
      )}
      {rounds.map((round) => (
        <MobileRoundCard key={round.id} round={round} />
      ))}
      <div ref={timelineEndRef} />
    </div>
  </div>
);

const MobileModelLinkView = ({
  config,
  isConfigured,
  onChange,
  onReset,
  onTest,
  onContinue,
}: {
  config: MagiApiConfig;
  isConfigured: boolean;
  onChange: <K extends keyof MagiApiConfig>(field: K, value: MagiApiConfig[K]) => void;
  onReset: () => void;
  onTest: () => Promise<void>;
  onContinue: () => void;
}) => {
  const [testState, setTestState] = useState<'idle' | 'testing' | 'success' | 'error'>('idle');
  const [testMessage, setTestMessage] = useState('');

  const handleTest = async () => {
    setTestState('testing');
    setTestMessage('Testing API connection...');

    try {
      await onTest();
      setTestState('success');
      setTestMessage('Connection test passed.');
    } catch (error) {
      setTestState('error');
      setTestMessage(error instanceof Error ? error.message : 'Connection test failed.');
    }
  };

  return (
    <div className="magi-scrollbar box-border min-h-0 w-full min-w-0 flex-1 overflow-y-auto px-3 py-3">
      <div className="w-full min-w-0 rounded-sm border border-[#A8F1D9]/16 bg-black/52 p-4">
        <p className="text-[10px] tracking-[0.24em] text-[#A8F1D9]/54">MODEL LINK</p>
        <p className="magi-title-font mt-1 text-lg tracking-[0.08em] text-[#dffff4]">
          CONFIGURE AI PROVIDER
        </p>
        <p className="mt-2 text-sm leading-relaxed text-white/68">
          Configure API access here. Once valid, continue back to HOME.
        </p>

        <div className="mt-4 grid gap-3">
          <label className="grid min-w-0 gap-1">
            <span className="text-[10px] tracking-[0.22em] text-[#ED8E54]/58">API URL</span>
            <input
              type="text"
              value={config.baseUrl}
              onChange={(event) => onChange('baseUrl', event.target.value)}
              className="w-full min-w-0 border border-[#D44922]/24 bg-black/80 px-3 py-3 text-sm text-[#ffd9c3] outline-none"
            />
          </label>

          <label className="grid min-w-0 gap-1">
            <span className="text-[10px] tracking-[0.22em] text-[#ED8E54]/58">API KEY</span>
            <input
              type="password"
              value={config.apiKey}
              onChange={(event) => onChange('apiKey', event.target.value)}
              className="w-full min-w-0 border border-[#D44922]/24 bg-black/80 px-3 py-3 text-sm text-[#ffd9c3] outline-none"
            />
          </label>

          <label className="grid min-w-0 gap-1">
            <span className="text-[10px] tracking-[0.22em] text-[#ED8E54]/58">MODEL</span>
            <input
              type="text"
              value={config.model}
              onChange={(event) => onChange('model', event.target.value)}
              className="w-full min-w-0 border border-[#D44922]/24 bg-black/80 px-3 py-3 text-sm text-[#ffd9c3] outline-none"
            />
          </label>
        </div>

        <div className="mt-4 grid grid-cols-3 gap-2">
          <button
            type="button"
            onClick={handleTest}
            className="magi-title-font min-w-0 border border-[#A8F1D9]/42 px-2 py-2 text-[10px] text-[#A8F1D9]"
          >
            {testState === 'testing' ? 'TESTING' : 'TEST'}
          </button>
          <button
            type="button"
            onClick={onContinue}
            disabled={!isConfigured}
            className="magi-title-font min-w-0 border border-[#ED8E54]/72 px-2 py-2 text-[10px] text-[#ED8E54] disabled:border-[#ED8E54]/20 disabled:text-[#ED8E54]/34"
          >
            SAVE
          </button>
          <button
            type="button"
            onClick={onReset}
            className="magi-title-font min-w-0 border border-[#D44922]/34 px-2 py-2 text-[10px] text-[#ED8E54]"
          >
            RESET
          </button>
        </div>

        {testMessage && (
          <p className={`mt-3 text-xs leading-relaxed ${testState === 'error' ? 'text-[#ffd0c8]' : 'text-white/68'}`}>
            {testMessage}
          </p>
        )}

        <div className="mt-4">
          <MagiAuthorNote />
        </div>
      </div>
    </div>
  );
};

const MobileComposer = ({
  value,
  onChange,
  onSubmit,
  disabled,
  isConfigured,
}: {
  value: string;
  onChange: (value: string) => void;
  onSubmit: () => void;
  disabled: boolean;
  isConfigured: boolean;
}) => (
  <div className="box-border w-full min-w-0 shrink-0 border-t border-[#A8F1D9]/14 px-3 py-2">
    <form
      onSubmit={(event) => {
        event.preventDefault();
        onSubmit();
      }}
      className="grid w-full min-w-0 grid-cols-[minmax(0,1fr)_92px] gap-2"
    >
      <div className="min-w-0 rounded-sm border border-[#D44922]/24 bg-black/80 px-3 py-3">
        <input
          type="text"
          value={value}
          onChange={(event) => onChange(event.target.value)}
          disabled={disabled || !isConfigured}
          placeholder={!isConfigured ? 'OPEN MODEL LINK TO CONFIGURE API' : 'ENTER QUESTION OR COMMAND'}
          className="w-full bg-transparent text-sm tracking-[0.08em] text-[#ffd9c3] outline-none placeholder:text-[#ED8E54]/28 disabled:cursor-not-allowed disabled:text-[#ffd9c3]/45"
        />
      </div>
      <button
        type="submit"
        disabled={disabled || !isConfigured || !value.trim()}
        className="magi-title-font border border-[#ED8E54]/72 px-2 py-2 text-[10px] text-[#ED8E54] disabled:border-[#ED8E54]/20 disabled:text-[#ED8E54]/34"
      >
        {disabled ? 'DELIBERATING...' : 'EXECUTE'}
      </button>
    </form>
  </div>
);

export const MagiMobileLayout = ({
  apiConfig,
  isConfigured,
  onConfigChange,
  onConfigReset,
  onConfigTest,
  rounds,
  currentPhase,
  currentCounts,
  currentDeliberation,
  inputValue,
  onInputChange,
  onSubmit,
  isDeliberating,
  timelineEndRef,
}: MagiMobileLayoutProps) => {
  const [activeView, setActiveView] = useState<MobileView>('home');
  const [detailTarget, setDetailTarget] = useState<MobileDetailTarget | null>(null);

  const latestResolvedRound = [...rounds].reverse().find((round) => round.phase === 'resolved');
  const latestDetailRound = latestResolvedRound ?? rounds.at(-1);

  useEffect(() => {
    const rawVisited = window.localStorage.getItem(MOBILE_VISITED_KEY);

    if (!rawVisited) {
      window.localStorage.setItem(MOBILE_VISITED_KEY, '1');
      setActiveView('model-link');
      return;
    }

    if (!isConfigured) {
      setActiveView('model-link');
    }
  }, [isConfigured]);

  const handleNavigate = (view: MobileView) => {
    if (view === 'home' && !isConfigured) {
      setActiveView('model-link');
      return;
    }

    setActiveView(view);
  };

  return (
    <div className="magi-shell flex h-[100dvh] w-full min-w-0 flex-col overflow-hidden text-white">
      <MagiSiteBadge />
      <div className="relative mx-auto box-border flex min-h-0 w-full min-w-0 max-w-[640px] flex-1 flex-col border-x border-[#A8F1D9]/10 bg-black/88">
        <MobileTopNav
          activeView={activeView}
          onNavigate={handleNavigate}
          phase={currentPhase}
          roundCount={rounds.length}
        />
        {activeView === 'home' && (
          <>
            <MobileTrinityBoard
              phase={currentPhase}
              voteCounts={currentCounts}
              deliberation={currentDeliberation}
              onSelectTarget={setDetailTarget}
            />

            <div className="flex min-h-0 w-full min-w-0 flex-1 flex-col">
              <MobileHomeView rounds={rounds} timelineEndRef={timelineEndRef} />
              <MobileComposer
                value={inputValue}
                onChange={onInputChange}
                onSubmit={onSubmit}
                disabled={isDeliberating}
                isConfigured={isConfigured}
              />
            </div>
          </>
        )}

        {activeView === 'history' && (
          <MobileHistoryView rounds={rounds} timelineEndRef={timelineEndRef} />
        )}

        {activeView === 'model-link' && (
          <MobileModelLinkView
            config={apiConfig}
            isConfigured={isConfigured}
            onChange={onConfigChange}
            onReset={onConfigReset}
            onTest={onConfigTest}
            onContinue={() => setActiveView('home')}
          />
        )}

        <MobileDetailModal
          target={detailTarget}
          round={latestDetailRound}
          voteCounts={currentCounts}
          onClose={() => setDetailTarget(null)}
        />
      </div>
    </div>
  );
};
