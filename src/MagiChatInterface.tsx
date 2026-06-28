import { useEffect, useRef, useState } from 'react';

import { useMagiConfig } from './hooks/useMagiConfig';
import { resolveMagiDeliberation } from './services/magiResolver';
import { testOpenAICompatibleConnection } from './services/openaiCompatibleClient';
import { MagiDesktopLayout } from './components/magi/desktop/MagiDesktopLayout';
import { magiTextConfig } from './components/magi/magiTextConfig';
import { MagiMobileLayout } from './components/magi/mobile/MagiMobileLayout';
import { type Deliberation, type Round } from './components/magi/types';

const ROUND_STORAGE_KEY = 'magi.rounds.v1';

const isStoredRound = (value: unknown): value is Round => {
  if (!value || typeof value !== 'object') return false;

  const candidate = value as Partial<Round>;
  const isKnownPhase = candidate.phase === 'resolved' || candidate.phase === 'error';

  return Boolean(
    typeof candidate.id === 'string' &&
    typeof candidate.index === 'number' &&
    typeof candidate.command === 'string' &&
    typeof candidate.createdAt === 'string' &&
    isKnownPhase,
  );
};

const readStoredRounds = () => {
  if (typeof window === 'undefined') return [];

  try {
    const parsed = JSON.parse(window.localStorage.getItem(ROUND_STORAGE_KEY) ?? '[]') as unknown;
    return Array.isArray(parsed) ? parsed.filter(isStoredRound) : [];
  } catch {
    return [];
  }
};

const getVoteCounts = (deliberation?: Deliberation) => {
  if (!deliberation) {
    return { approve: 0, deny: 0, neutral: 3 };
  }

  return Object.values(deliberation).reduce(
    (counts, persona) => {
      counts[persona.vote] += 1;
      return counts;
    },
    { approve: 0, deny: 0, neutral: 0 },
  );
};

const MagiChatInterface = () => {
  const [rounds, setRounds] = useState<Round[]>(readStoredRounds);
  const [inputValue, setInputValue] = useState('');
  const [isDeliberating, setIsDeliberating] = useState(false);
  const [isMobileTimelineExpanded, setIsMobileTimelineExpanded] = useState(true);
  const [isDesktopViewport, setIsDesktopViewport] = useState(() =>
    typeof window !== 'undefined' ? window.matchMedia('(min-width: 1024px)').matches : true,
  );

  const { config: apiConfig, isConfigured, updateField, resetConfig } = useMagiConfig();

  const timelineEndRef = useRef<HTMLDivElement | null>(null);

  const latestRound = rounds.at(-1);
  const latestResolvedRound = [...rounds]
    .reverse()
    .find((round) => round.phase === 'resolved' && round.deliberation);

  const currentDeliberation = latestRound?.phase === 'resolved' && latestRound.deliberation
    ? latestRound.deliberation
    : latestResolvedRound?.deliberation;

  const currentMotion = latestRound?.command.toUpperCase() ?? magiTextConfig.systemMessages.standbyMotion;
  const currentPhase = isDeliberating ? 'deliberating' : latestRound?.phase ?? 'standby';
  const currentCounts = getVoteCounts(currentDeliberation);

  useEffect(() => {
    document.title = magiTextConfig.pageTitle;
  }, []);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(min-width: 1024px)');
    const handleViewportChange = (event: MediaQueryListEvent) => {
      setIsDesktopViewport(event.matches);
    };

    setIsDesktopViewport(mediaQuery.matches);
    mediaQuery.addEventListener('change', handleViewportChange);

    return () => {
      mediaQuery.removeEventListener('change', handleViewportChange);
    };
  }, []);

  useEffect(() => {
    timelineEndRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
  }, [rounds, isDeliberating]);

  useEffect(() => {
    const settledRounds = rounds.filter((round) => round.phase !== 'deliberating');
    window.localStorage.setItem(ROUND_STORAGE_KEY, JSON.stringify(settledRounds));
  }, [rounds]);

  const handleSend = async () => {
    const trimmed = inputValue.trim();
    if (!trimmed || isDeliberating) return;

    const normalizedCommand = trimmed.toLowerCase();

    if (normalizedCommand === magiTextConfig.commandMenu.newCommand) {
      setRounds([]);
      setInputValue('');
      window.localStorage.removeItem(ROUND_STORAGE_KEY);
      return;
    }

    if (normalizedCommand === magiTextConfig.commandMenu.helpCommand) {
      const helpRound: Round = {
        id: Date.now().toString(),
        index: rounds.length + 1,
        command: trimmed,
        createdAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        phase: 'resolved',
        synthesis: magiTextConfig.commandMenu.helpResponse,
      };

      setRounds((prev) => [...prev, helpRound]);
      setInputValue('');
      return;
    }

    if (!isConfigured) return;

    const roundId = Date.now().toString();
    const nextRoundIndex = rounds.length;

    const pendingRound: Round = {
      id: roundId,
      index: nextRoundIndex + 1,
      command: trimmed,
      createdAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      phase: 'deliberating',
    };

    setRounds((prev) => [...prev, pendingRound]);
    setInputValue('');
    setIsDeliberating(true);

    try {
      const resolution = await resolveMagiDeliberation(trimmed, apiConfig, rounds);
      const synthesisWithFooter = `${resolution.synthesis.trim()}\n\n${magiTextConfig.responseFooter}`;

      setRounds((prev) =>
        prev.map((round) =>
          round.id === roundId
            ? {
                ...round,
                phase: 'resolved',
                deliberation: resolution.deliberation,
                synthesis: synthesisWithFooter,
                errorMessage: undefined,
              }
            : round,
        ),
      );
    } catch (error) {
      const errorMessage =
        error instanceof Error ? error.message : magiTextConfig.systemMessages.unexpectedErrorMessage;

      setRounds((prev) =>
        prev.map((round) =>
          round.id === roundId
            ? {
                ...round,
                phase: 'error',
                errorMessage,
              }
            : round,
        ),
      );
    } finally {
      setIsDeliberating(false);
    }
  };

  if (isDesktopViewport) {
    return (
      <MagiDesktopLayout
        textConfig={magiTextConfig}
        apiConfig={apiConfig}
        isConfigured={isConfigured}
        onConfigChange={updateField}
        onConfigReset={resetConfig}
        onConfigTest={() => testOpenAICompatibleConnection(apiConfig)}
        rounds={rounds}
        currentMotion={currentMotion}
        currentPhase={currentPhase}
        currentCounts={currentCounts}
        currentDeliberation={currentDeliberation}
        inputValue={inputValue}
        onInputChange={setInputValue}
        onSubmit={() => void handleSend()}
        isDeliberating={isDeliberating}
        isMobileTimelineExpanded={isMobileTimelineExpanded}
        onToggleMobileTimeline={() => setIsMobileTimelineExpanded((current) => !current)}
        timelineEndRef={timelineEndRef}
      />
    );
  }

  return (
    <MagiMobileLayout
      apiConfig={apiConfig}
      isConfigured={isConfigured}
      onConfigChange={updateField}
      onConfigReset={resetConfig}
      onConfigTest={() => testOpenAICompatibleConnection(apiConfig)}
      rounds={rounds}
      currentPhase={currentPhase}
      currentCounts={currentCounts}
      currentDeliberation={currentDeliberation}
      inputValue={inputValue}
      onInputChange={setInputValue}
      onSubmit={() => void handleSend()}
      isDeliberating={isDeliberating}
      timelineEndRef={timelineEndRef}
    />
  );
};

export default MagiChatInterface;
