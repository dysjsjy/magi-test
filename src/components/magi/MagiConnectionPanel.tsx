import { useEffect, useState } from 'react';

import { MagiAuthorNote } from './MagiAuthorNote';
import type { MagiUiTextConfig } from './magiTextConfig';
import type { MagiApiConfig } from '../../hooks/useMagiConfig';

type MagiConnectionPanelProps = {
  config: MagiUiTextConfig['rightPanel']['connection'];
  value: MagiApiConfig;
  isConfigured: boolean;
  onChange: <K extends keyof MagiApiConfig>(field: K, value: MagiApiConfig[K]) => void;
  onReset: () => void;
  onTest: () => Promise<void>;
};

export const MagiConnectionPanel = ({
  config,
  value,
  isConfigured,
  onChange,
  onReset,
  onTest,
}: MagiConnectionPanelProps) => {
  const [isExpanded, setIsExpanded] = useState(!isConfigured);
  const [testState, setTestState] = useState<'idle' | 'testing' | 'success' | 'error'>('idle');
  const [testMessage, setTestMessage] = useState('');

  useEffect(() => {
    if (!isConfigured) {
      setIsExpanded(true);
    }
  }, [isConfigured]);

  const handleTest = async () => {
    setTestState('testing');
    setTestMessage(config.testingLabel);

    try {
      await onTest();
      setTestState('success');
      setTestMessage(config.testSuccessLabel);
    } catch (error) {
      setTestState('error');
      setTestMessage(error instanceof Error ? error.message : config.testFailureLabel);
    }
  };

  const statusTone =
    testState === 'success'
      ? 'text-[#A8F1D9] border-[#A8F1D9]/28'
      : testState === 'error'
        ? 'text-[#E84C39] border-[#E84C39]/26'
        : 'text-[#ED8E54] border-[#D44922]/22';

  return (
    <section className="shrink-0 border-b border-[#A8F1D9]/16 bg-black/52 px-3 py-3 sm:px-5 sm:py-5">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-[10px] tracking-[0.24em] text-[#A8F1D9]/52 sm:text-xs">
            {config.eyebrow}
          </p>
          <p className="magi-title-font mt-1 text-lg tracking-[0.08em] text-[#dffff4] sm:text-xl">
            {config.title}
          </p>
        </div>
        <button
          type="button"
          onClick={() => setIsExpanded((current) => !current)}
          className="magi-title-font border border-[#A8F1D9]/28 px-3 py-1 text-[11px] tracking-[0.18em] text-[#A8F1D9]"
        >
          {isExpanded ? config.collapseLabel : config.expandLabel}
        </button>
      </div>

      {isExpanded && (
        <div className="magi-scrollbar mt-3 grid max-h-[28dvh] gap-3 overflow-y-auto pr-1 sm:mt-4 lg:max-h-none lg:overflow-visible lg:pr-0">
          <p className="hidden text-xs leading-relaxed text-white/68 sm:block sm:text-sm">{config.description}</p>

          <label className="grid gap-1">
            <span className="text-[10px] tracking-[0.22em] text-[#ED8E54]/58 sm:text-xs">
              {config.baseUrlLabel}
            </span>
            <input
              type="text"
              value={value.baseUrl}
              onChange={(event) => onChange('baseUrl', event.target.value)}
              placeholder={config.baseUrlPlaceholder}
              className="border border-[#D44922]/24 bg-black/80 px-3 py-2 text-sm text-[#ffd9c3] outline-none"
            />
          </label>

          <label className="grid gap-1">
            <span className="text-[10px] tracking-[0.22em] text-[#ED8E54]/58 sm:text-xs">
              {config.apiKeyLabel}
            </span>
            <input
              type="password"
              value={value.apiKey}
              onChange={(event) => onChange('apiKey', event.target.value)}
              placeholder={config.apiKeyPlaceholder}
              className="border border-[#D44922]/24 bg-black/80 px-3 py-2 text-sm text-[#ffd9c3] outline-none"
            />
          </label>

          <label className="grid gap-1">
            <span className="text-[10px] tracking-[0.22em] text-[#ED8E54]/58 sm:text-xs">
              {config.modelLabel}
            </span>
            <input
              type="text"
              value={value.model}
              onChange={(event) => onChange('model', event.target.value)}
              placeholder={config.modelPlaceholder}
              className="border border-[#D44922]/24 bg-black/80 px-3 py-2 text-sm text-[#ffd9c3] outline-none"
            />
          </label>

          <div className="flex flex-wrap items-center gap-2 sm:gap-3">
            <button
              type="button"
              onClick={handleTest}
              className="magi-title-font border border-[#A8F1D9]/42 px-3 py-2 text-xs tracking-[0.18em] text-[#A8F1D9]"
            >
              {config.testButtonLabel}
            </button>
            <button
              type="button"
              onClick={onReset}
              className="magi-title-font border border-[#D44922]/34 px-3 py-2 text-xs tracking-[0.18em] text-[#ED8E54]"
            >
              {config.resetButtonLabel}
            </button>
            <div className={`rounded-full border px-3 py-1 text-[10px] tracking-[0.22em] ${statusTone}`}>
              {isConfigured ? config.savedLabel : config.missingConfigLabel}
            </div>
          </div>

          {testMessage && (
            <p className={`text-xs leading-relaxed ${testState === 'error' ? 'text-[#ffd0c8]' : 'text-white/68'}`}>
              {testMessage}
            </p>
          )}

          <MagiAuthorNote />
        </div>
      )}
    </section>
  );
};
