import type { RefObject } from 'react';

import { MagiSiteBadge } from '../MagiSiteBadge';
import { MagiComposer } from '../MagiComposer';
import { MagiConnectionPanel } from '../MagiConnectionPanel';
import { type MagiUiTextConfig } from '../magiTextConfig';
import { MagiStatusHeader } from '../MagiStatusHeader';
import { MagiSystemMeta } from '../MagiSystemMeta';
import { MagiTimeline } from '../MagiTimeline';
import { MagiTopologyBoard } from '../MagiTopologyBoard';
import type { Deliberation, Round, RoundPhase } from '../types';
import type { MagiApiConfig } from '../../../hooks/useMagiConfig';

type VoteCounts = {
  approve: number;
  deny: number;
  neutral: number;
};

type MagiDesktopLayoutProps = {
  textConfig: MagiUiTextConfig;
  apiConfig: MagiApiConfig;
  isConfigured: boolean;
  onConfigChange: <K extends keyof MagiApiConfig>(field: K, value: MagiApiConfig[K]) => void;
  onConfigReset: () => void;
  onConfigTest: () => Promise<void>;
  rounds: Round[];
  currentMotion: string;
  currentPhase: RoundPhase;
  currentCounts: VoteCounts;
  currentDeliberation?: Deliberation;
  inputValue: string;
  onInputChange: (value: string) => void;
  onSubmit: () => void;
  isDeliberating: boolean;
  isMobileTimelineExpanded: boolean;
  onToggleMobileTimeline: () => void;
  timelineEndRef: RefObject<HTMLDivElement | null>;
};

export const MagiDesktopLayout = ({
  textConfig,
  apiConfig,
  isConfigured,
  onConfigChange,
  onConfigReset,
  onConfigTest,
  rounds,
  currentMotion,
  currentPhase,
  currentCounts,
  currentDeliberation,
  inputValue,
  onInputChange,
  onSubmit,
  isDeliberating,
  isMobileTimelineExpanded,
  onToggleMobileTimeline,
  timelineEndRef,
}: MagiDesktopLayoutProps) => (
  <div className="magi-shell flex h-screen flex-col overflow-hidden text-white">
    <MagiSiteBadge />
    <div className="mx-auto grid min-h-0 flex-1 max-w-[1680px] box-border grid-cols-2 gap-4 px-4 py-4 xl:px-6 xl:py-6">
      <section className="magi-panel relative min-h-0 min-w-0 overflow-hidden">
        <div className="relative flex h-full min-h-0 flex-col gap-5 p-6 xl:p-8">
          <MagiStatusHeader
            config={textConfig.leftPanel.statusHeader}
            motion={currentMotion}
            phase={currentPhase}
            roundCount={rounds.length}
            approveCount={currentCounts.approve}
            denyCount={currentCounts.deny}
            neutralCount={currentCounts.neutral}
            hasResolvedRound={Boolean(currentDeliberation)}
          />

          <div className="grid min-h-0 flex-1 grid-cols-[170px_minmax(0,1fr)_220px] gap-5 xl:grid-cols-[190px_minmax(0,1fr)_240px]">
            <MagiSystemMeta
              title={textConfig.leftPanel.metaPanels.leftTitle}
              items={textConfig.leftPanel.metaPanels.leftItems}
              className="flex"
            />

            <MagiTopologyBoard
              config={textConfig.leftPanel.topologyBoard}
              phase={currentPhase}
              deliberation={currentDeliberation}
              voteCounts={currentCounts}
            />

            <MagiSystemMeta
              title={textConfig.leftPanel.metaPanels.rightTitle}
              items={textConfig.leftPanel.metaPanels.rightItems}
              align="right"
              className="flex"
            />
          </div>
        </div>
      </section>

      <aside className="magi-panel flex min-h-0 min-w-0 flex-col overflow-hidden">
        <MagiConnectionPanel
          config={textConfig.rightPanel.connection}
          value={apiConfig}
          isConfigured={isConfigured}
          onChange={onConfigChange}
          onReset={onConfigReset}
          onTest={onConfigTest}
        />

        <MagiTimeline
          config={textConfig.rightPanel.timeline}
          rounds={rounds}
          currentPhase={currentPhase}
          isMobileExpanded={isMobileTimelineExpanded}
          onToggleMobileExpanded={onToggleMobileTimeline}
          timelineEndRef={timelineEndRef}
        />

        <MagiComposer
          config={textConfig.rightPanel.composer}
          value={inputValue}
          onChange={onInputChange}
          onSubmit={onSubmit}
          disabled={isDeliberating}
          isConfigured={isConfigured}
        />
      </aside>
    </div>
  </div>
);
