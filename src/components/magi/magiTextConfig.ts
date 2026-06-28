import type { PersonaName, RoundPhase, SystemMetaItem, VoteStatus } from './types';

type PersonaTextConfig = Record<
  PersonaName,
  {
    displayName: string;
    unit: string;
    domain: string;
  }
>;

export type MagiUiTextConfig = {
  pageTitle: string;
  siteBadge: {
    fallbackUrl: string;
    label: string;
  };
  authorNote: {
    eyebrow: string;
    body: string;
    repositoryLabel: string;
    repositoryValue: string;
  };
  commandMenu: {
    helpCommand: string;
    newCommand: string;
    helpResponse: string;
  };
  responseFooter: string;
  systemMessages: {
    standbyMotion: string;
    unexpectedErrorMessage: string;
    requestFailedStatusPrefix: string;
    emptyResponseMessage: string;
  };
  personas: PersonaTextConfig;
  voteLabels: Record<VoteStatus, string>;
  leftPanel: {
    statusHeader: {
      accessModeLabel: string;
      accessModeValue: string;
      stateLabel: string;
      resultLabel: string;
      motionLabel: string;
      activeRoundLabel: string;
      approveLabel: string;
      denyLabel: string;
      holdLabel: string;
      phaseLabels: Record<RoundPhase, string>;
      resolvedSummary: string;
      standbySummary: string;
      errorSummary: string;
    };
    metaPanels: {
      leftTitle: string;
      rightTitle: string;
      leftItems: SystemMetaItem[];
      rightItems: SystemMetaItem[];
    };
    topologyBoard: {
      eyebrow: string;
      title: string;
      resultStripLabel: string;
      approveTallyLabel: string;
      denyTallyLabel: string;
      centerLabel: string;
      leftOverlayCode: string;
      leftOverlayLines: string[];
      rightOverlayLines: string[];
    };
  };
  rightPanel: {
    connection: {
      eyebrow: string;
      title: string;
      description: string;
      expandLabel: string;
      collapseLabel: string;
      baseUrlLabel: string;
      apiKeyLabel: string;
      modelLabel: string;
      baseUrlPlaceholder: string;
      apiKeyPlaceholder: string;
      modelPlaceholder: string;
      testButtonLabel: string;
      resetButtonLabel: string;
      savedLabel: string;
      missingConfigLabel: string;
      testingLabel: string;
      testSuccessLabel: string;
      testFailureLabel: string;
    };
    timeline: {
      headerLabel: string;
      roundLabel: string;
      latestMotionLabel: string;
      noActiveMotionLabel: string;
      expandLabel: string;
      collapseLabel: string;
      emptyTitle: string;
      emptyDescription: string;
      userCommandLabel: string;
      deliberatingLabel: string;
      synthesisLabel: string;
      errorLabel: string;
      phaseLabels: Record<RoundPhase, string>;
    };
    composer: {
      commandInputLabel: string;
      readyLabel: string;
      lockedLabel: string;
      missingConfigLabel: string;
      promptSymbol: string;
      readyPlaceholder: string;
      lockedPlaceholder: string;
      missingConfigPlaceholder: string;
      submitLabel: string;
    };
  };
};

export const magiTextConfig: MagiUiTextConfig = {
  pageTitle: 'MAGI Decision Terminal',
  siteBadge: {
    fallbackUrl: 'MAGI DECISION TERMINAL',
    label: 'SITE LINK',
  },
  authorNote: {
    eyebrow: 'AUTHOR NOTE',
    body:
      'This project is a personal MAGI terminal experiment: a small attempt to turn three different thinking modes into a visible deliberation interface.',
    repositoryLabel: 'Repository',
    repositoryValue: 'local workspace / magi-test',
  },
  commandMenu: {
    helpCommand: '/help',
    newCommand: '/new',
    helpResponse: 'COMMAND MENU\n/new - Clear the current conversation and start a new one.',
  },
  responseFooter: 'AI generated content has no real-world significance.',
  systemMessages: {
    standbyMotion: 'SYSTEM STANDBY',
    unexpectedErrorMessage: 'The request failed unexpectedly.',
    requestFailedStatusPrefix: 'Request failed with status',
    emptyResponseMessage: 'The model returned an empty response.',
  },
  personas: {
    balthasar: {
      displayName: 'BALTHASAR',
      unit: '02',
      domain: 'ETHICS',
    },
    casper: {
      displayName: 'CASPER',
      unit: '03',
      domain: 'INSTINCT',
    },
    melchior: {
      displayName: 'MELCHIOR',
      unit: '01',
      domain: 'LOGIC',
    },
  },
  voteLabels: {
    approve: 'APPROVE',
    deny: 'DENY',
    neutral: 'HOLD',
  },
  leftPanel: {
    statusHeader: {
      accessModeLabel: 'ACCESS MODE',
      accessModeValue: 'SUPERUSER',
      stateLabel: 'STATE',
      resultLabel: 'RESULT OF THE DELIBERATION',
      motionLabel: 'MOTION',
      activeRoundLabel: 'ACTIVE ROUND',
      approveLabel: 'APPROVE',
      denyLabel: 'DENY',
      holdLabel: 'HOLD',
      phaseLabels: {
        standby: 'STANDBY',
        deliberating: 'DELIBERATING',
        resolved: 'RESOLVED',
        error: 'ERROR',
      },
      resolvedSummary: 'Current board reflects the latest resolved MAGI decision.',
      standbySummary: 'System is idle. Awaiting the next command sequence.',
      errorSummary: 'The latest request failed. Check the connection panel and request settings.',
    },
    metaPanels: {
      leftTitle: 'SYSTEM PARAMETERS',
      rightTitle: 'LAYER NOTES',
      leftItems: [
        { label: 'CODE', value: '258' },
        { label: 'FILE', value: 'MAGI.SYS' },
        { label: 'EXTENSION', value: '4096' },
        { label: 'EX_MODE', value: 'OFF' },
        { label: 'PRIORITY', value: 'AAA' },
      ],
      rightItems: [
        { label: 'LAYER 3', value: 'ConnectionControl / Q:331' },
        { label: 'LAYER 2', value: 'DebtLink / Q:321-LAPD' },
        { label: 'LAYER 1', value: 'Physical Connection / L431-Basic Interface' },
      ],
    },
    topologyBoard: {
      eyebrow: 'MAGI DECISION BOARD',
      title: 'SYNTHESIS TOPOLOGY',
      resultStripLabel: 'RESULT STRIP',
      approveTallyLabel: 'APPROVE',
      denyTallyLabel: 'DENY',
      centerLabel: 'MAGI',
      leftOverlayCode: 'CODE : 258',
      leftOverlayLines: [
        'FILE:',
        'MAGI.SYS',
        'EXTENTION:',
        '4096',
        'EX_MODE:',
        'OFF',
        'PRIORITY:',
        'AAA',
      ],
      rightOverlayLines: [
        'Layer 3:',
        'ConnectionControl',
        'Q:331',
        'Layer 2:',
        'DebtLink:',
        'Q:321-LAPD',
        'Layer 1:',
        'Physical Connection',
        'L431-Basic Interface',
      ],
    },
  },
  rightPanel: {
    connection: {
      eyebrow: 'OPENAI-COMPATIBLE CONNECTION',
      title: 'MODEL LINK',
      description:
        'Enter an OpenAI-compatible API URL, API key, and model. DeepSeek-compatible endpoints can be used directly in this mode.',
      expandLabel: 'EXPAND',
      collapseLabel: 'COLLAPSE',
      baseUrlLabel: 'API URL',
      apiKeyLabel: 'API KEY',
      modelLabel: 'MODEL',
      baseUrlPlaceholder: 'https://api.deepseek.com',
      apiKeyPlaceholder: 'sk-...',
      modelPlaceholder: 'deepseek-chat',
      testButtonLabel: 'TEST LINK',
      resetButtonLabel: 'RESET',
      savedLabel: 'LOCAL CONFIG READY',
      missingConfigLabel: 'CONFIG REQUIRED',
      testingLabel: 'Testing API connection...',
      testSuccessLabel: 'Connection test passed.',
      testFailureLabel: 'Connection test failed.',
    },
    timeline: {
      headerLabel: 'SYSTEM LOG / DELIBERATION TRACE',
      roundLabel: 'ROUND',
      latestMotionLabel: 'LATEST MOTION',
      noActiveMotionLabel: 'NO ACTIVE MOTION',
      expandLabel: 'EXPAND TRACE',
      collapseLabel: 'COLLAPSE TRACE',
      emptyTitle: 'MAGI SYSTEM READY',
      emptyDescription:
        'Configure the model link, then issue a question to trigger the three-persona deliberation flow.',
      userCommandLabel: 'USER COMMAND',
      deliberatingLabel: 'MAGI DELIBERATING...',
      synthesisLabel: 'SYNTHESIS RESULT',
      errorLabel: 'REQUEST FAILURE',
      phaseLabels: {
        standby: 'STANDBY',
        deliberating: 'DELIBERATING',
        resolved: 'RESOLVED',
        error: 'ERROR',
      },
    },
    composer: {
      commandInputLabel: 'COMMAND INPUT',
      readyLabel: 'READY',
      lockedLabel: 'SYSTEM LOCKED',
      missingConfigLabel: 'CONFIG REQUIRED',
      promptSymbol: '>',
      readyPlaceholder: 'ENTER QUESTION OR COMMAND',
      lockedPlaceholder: 'MAGI DELIBERATING...',
      missingConfigPlaceholder: 'CONFIGURE API URL / KEY / MODEL FIRST',
      submitLabel: 'EXECUTE',
    },
  },
};
