export type VoteStatus = 'approve' | 'deny' | 'neutral';
export type PersonaName = 'balthasar' | 'casper' | 'melchior';
export type RoundPhase = 'standby' | 'deliberating' | 'resolved' | 'error';

export type PersonaDeliberation = {
  vote: VoteStatus;
  label: string;
  text: string;
};

export type Deliberation = Record<PersonaName, PersonaDeliberation>;

export type Round = {
  id: string;
  index: number;
  command: string;
  createdAt: string;
  phase: Exclude<RoundPhase, 'standby'>;
  deliberation?: Deliberation;
  synthesis?: string;
  errorMessage?: string;
};

export type SystemMetaItem = {
  label: string;
  value: string;
};

export const getVoteTone = (vote: VoteStatus) => {
  switch (vote) {
    case 'approve':
      return {
        text: 'text-[#d8fff2]',
        accentText: 'text-[#A8F1D9]',
        border: 'border-[#A8F1D9]/90',
        glow: 'shadow-[0_0_22px_rgba(168,241,217,0.32)]',
        fill: 'bg-[#A8F1D9]/[0.06]',
        stroke: '#A8F1D9',
        panelFill: 'rgba(168, 241, 217, 0.05)',
      };
    case 'deny':
      return {
        text: 'text-[#ffd0c8]',
        accentText: 'text-[#E84C39]',
        border: 'border-[#E84C39]/85',
        glow: 'shadow-[0_0_22px_rgba(232,76,57,0.28)]',
        fill: 'bg-[#E84C39]/[0.06]',
        stroke: '#E84C39',
        panelFill: 'rgba(232, 76, 57, 0.05)',
      };
    case 'neutral':
    default:
      return {
        text: 'text-[#f2c9ae]',
        accentText: 'text-[#ED8E54]',
        border: 'border-[#D44922]/72',
        glow: 'shadow-[0_0_18px_rgba(212,73,34,0.2)]',
        fill: 'bg-[#D44922]/[0.05]',
        stroke: '#D44922',
        panelFill: 'rgba(212, 73, 34, 0.04)',
      };
  }
};
