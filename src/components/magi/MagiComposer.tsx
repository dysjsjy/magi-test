import type { MagiUiTextConfig } from './magiTextConfig';

type MagiComposerProps = {
  config: MagiUiTextConfig['rightPanel']['composer'];
  value: string;
  onChange: (value: string) => void;
  onSubmit: () => void;
  disabled: boolean;
  isConfigured: boolean;
};

export const MagiComposer = ({
  config,
  value,
  onChange,
  onSubmit,
  disabled,
  isConfigured,
}: MagiComposerProps) => {
  const placeholder = !isConfigured
    ? config.missingConfigPlaceholder
    : disabled
      ? config.lockedPlaceholder
      : config.readyPlaceholder;

  const statusText = !isConfigured
    ? config.missingConfigLabel
    : disabled
      ? config.lockedLabel
      : config.readyLabel;

  return (
    <div className="shrink-0 border-t border-[#A8F1D9]/16 bg-black/50 p-3 sm:p-5">
      <form
        onSubmit={(event) => {
          event.preventDefault();
          onSubmit();
        }}
        className="grid gap-3"
      >
        <div className="flex items-center justify-between gap-3">
          <p className="text-[10px] tracking-[0.24em] text-[#ED8E54]/52 sm:text-xs">
            {config.commandInputLabel}
          </p>
          <p className="text-[10px] tracking-[0.24em] text-[#A8F1D9]/48 sm:text-xs">
            {statusText}
          </p>
        </div>

        <div className="flex flex-col gap-3 rounded-sm border border-[#D44922]/24 bg-black/80 p-3 sm:flex-row sm:items-center">
          <div className="flex min-w-0 flex-1 items-center gap-3">
            <span className="magi-title-font text-lg tracking-[0.18em] text-[#ED8E54]">{config.promptSymbol}</span>
            <input
              type="text"
              value={value}
              onChange={(event) => onChange(event.target.value)}
              disabled={disabled || !isConfigured}
              placeholder={placeholder}
              className="min-w-0 flex-1 bg-transparent text-sm tracking-[0.08em] text-[#ffd9c3] outline-none placeholder:text-[#ED8E54]/28 disabled:cursor-not-allowed disabled:text-[#ffd9c3]/45 sm:text-base"
              autoFocus
            />
          </div>
          <button
            type="submit"
            disabled={disabled || !isConfigured || !value.trim()}
            className="magi-title-font w-full border border-[#ED8E54]/72 px-4 py-2 text-xs tracking-[0.18em] text-[#ED8E54] transition hover:bg-[#ED8E54] hover:text-black disabled:cursor-not-allowed disabled:border-[#ED8E54]/20 disabled:text-[#ED8E54]/34 disabled:hover:bg-transparent disabled:hover:text-[#ED8E54]/34 sm:w-auto"
          >
            {config.submitLabel}
          </button>
        </div>
      </form>
    </div>
  );
};
