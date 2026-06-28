import balthasarPrompt from '../personas/balthasar.md?raw';
import casperPrompt from '../personas/casper.md?raw';
import melchiorPrompt from '../personas/melchior.md?raw';
import synthesisPrompt from '../personas/synthesis.md?raw';
import type { MagiApiConfig } from '../hooks/useMagiConfig';
import { magiTextConfig } from '../components/magi/magiTextConfig';
import type { Round } from '../components/magi/types';
import { createChatCompletion } from './openaiCompatibleClient';
import type { Deliberation, PersonaName, VoteStatus } from '../components/magi/types';

type PersonaResolution = {
  vote: VoteStatus;
  text: string;
};

const personaPrompts: Record<PersonaName, string> = {
  balthasar: balthasarPrompt,
  casper: casperPrompt,
  melchior: melchiorPrompt,
};

const normalizeVote = (value: string): VoteStatus => {
  const normalized = value.trim().toLowerCase();

  if (normalized === 'approve') return 'approve';
  if (normalized === 'deny') return 'deny';
  return 'neutral';
};

const extractJsonCandidate = (rawText: string) => {
  const fencedMatch = rawText.match(/```(?:json)?\s*([\s\S]*?)```/i);
  if (fencedMatch?.[1]) return fencedMatch[1].trim();

  const objectMatch = rawText.match(/\{[\s\S]*\}/);
  if (objectMatch?.[0]) return objectMatch[0].trim();

  return rawText.trim();
};

const parsePersonaResponse = (rawText: string): PersonaResolution => {
  const candidate = extractJsonCandidate(rawText);

  try {
    const parsed = JSON.parse(candidate) as { vote?: string; text?: string };
    const vote = normalizeVote(parsed.vote ?? 'neutral');
    const text = typeof parsed.text === 'string' && parsed.text.trim()
      ? parsed.text.trim()
      : rawText.trim();

    return { vote, text };
  } catch {
    const lowerText = rawText.toLowerCase();
    const vote = lowerText.includes('deny')
      ? 'deny'
      : lowerText.includes('approve')
        ? 'approve'
        : 'neutral';

    return {
      vote,
      text: rawText.trim(),
    };
  }
};

const formatConversationHistory = (history: Round[]) => {
  const recentRounds = history.slice(-10);

  if (recentRounds.length === 0) {
    return 'No prior conversation history.';
  }

  return recentRounds
    .map((round) => {
      const assistantReply = round.synthesis ?? round.errorMessage ?? 'No assistant response recorded.';

      return [
        `Round ${round.index}`,
        `User: ${round.command}`,
        `Assistant: ${assistantReply}`,
      ].join('\n');
    })
    .join('\n\n');
};

const buildPersonaMessages = (persona: PersonaName, question: string, history: Round[]) => [
  {
    role: 'system' as const,
    content: `${personaPrompts[persona]}

Return strict JSON only with this shape:
{"vote":"approve|deny|neutral","text":"your concise answer"}

Do not include markdown fences or extra commentary outside the JSON object.`,
  },
  {
    role: 'user' as const,
    content: `Conversation history:
${formatConversationHistory(history)}

Current user question:
${question}`,
  },
];

const buildSynthesisMessages = (question: string, deliberation: Deliberation, history: Round[]) => {
  const personaSummary = (Object.entries(deliberation) as Array<[PersonaName, Deliberation[PersonaName]]>)
    .map(([personaName, result]) => {
      const persona = magiTextConfig.personas[personaName];
      return [
        `${persona.displayName}:${persona.unit}`,
        `vote: ${result.vote}`,
        `text: ${result.text}`,
      ].join('\n');
    })
    .join('\n\n');

  return [
    {
      role: 'system' as const,
      content: synthesisPrompt,
    },
    {
      role: 'user' as const,
      content: `Conversation history:
${formatConversationHistory(history)}

User question:
${question}

Persona outputs:
${personaSummary}`,
    },
  ];
};

export const resolveMagiDeliberation = async (
  question: string,
  config: MagiApiConfig,
  history: Round[],
) => {
  const personaEntries = await Promise.all(
    (Object.keys(personaPrompts) as PersonaName[]).map(async (personaName) => {
      const rawText = await createChatCompletion({
        config,
        messages: buildPersonaMessages(personaName, question, history),
        temperature: 0.9,
      });

      const parsed = parsePersonaResponse(rawText);

      return [
        personaName,
        {
          vote: parsed.vote,
          label: magiTextConfig.voteLabels[parsed.vote],
          text: parsed.text,
        },
      ] as const;
    }),
  );

  const deliberation = Object.fromEntries(personaEntries) as Deliberation;

  const synthesis = await createChatCompletion({
    config,
    messages: buildSynthesisMessages(question, deliberation, history),
    temperature: 0.7,
  });

  return {
    deliberation,
    synthesis,
  };
};
