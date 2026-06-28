import type { MagiApiConfig } from '../hooks/useMagiConfig';
import { magiTextConfig } from '../components/magi/magiTextConfig';

export type ChatMessage = {
  role: 'system' | 'user' | 'assistant';
  content: string;
};

type ChatCompletionRequest = {
  config: MagiApiConfig;
  messages: ChatMessage[];
  temperature?: number;
};

type ChatCompletionResponse = {
  choices?: Array<{
    message?: {
      content?: string | Array<{ type?: string; text?: string }>;
      reasoning_content?: string;
    };
  }>;
  error?: {
    message?: string;
  };
};

const buildChatCompletionsUrl = (baseUrl: string) => {
  const normalized = baseUrl.trim().replace(/\/+$/, '');
  const lowerCase = normalized.toLowerCase();

  if (lowerCase.endsWith('/chat/completions')) {
    return normalized;
  }

  if (/\/v\d+$/.test(lowerCase)) {
    return `${normalized}/chat/completions`;
  }

  return `${normalized}/v1/chat/completions`;
};

const readMessageContent = (response: ChatCompletionResponse) => {
  const message = response.choices?.[0]?.message;
  const content = message?.content;

  if (typeof content === 'string') {
    return content.trim();
  }

  if (Array.isArray(content)) {
    return content
      .map((part) => (typeof part.text === 'string' ? part.text : ''))
      .join('')
      .trim();
  }

  if (typeof message?.reasoning_content === 'string') {
    return message.reasoning_content.trim();
  }

  return '';
};

const tryParseJson = (rawText: string) => {
  try {
    return JSON.parse(rawText) as ChatCompletionResponse;
  } catch {
    return null;
  }
};

const isHtmlResponse = (rawText: string, contentType: string | null) => {
  if (contentType?.toLowerCase().includes('text/html')) {
    return true;
  }

  return /^\s*<!doctype html>|^\s*<html[\s>]/i.test(rawText);
};

export const createChatCompletion = async ({
  config,
  messages,
  temperature = 0.7,
}: ChatCompletionRequest) => {
  const url = buildChatCompletionsUrl(config.baseUrl);

  const response = await fetch(url, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${config.apiKey}`,
    },
    body: JSON.stringify({
      model: config.model,
      messages,
      temperature,
    }),
  });

  const rawText = await response.text();
  const payload = rawText ? tryParseJson(rawText) : null;
  const contentType = response.headers.get('content-type');

  if (!response.ok) {
    const message =
      payload?.error?.message ||
      `${magiTextConfig.systemMessages.requestFailedStatusPrefix} ${response.status}.`;
    throw new Error(message);
  }

  if (isHtmlResponse(rawText, contentType)) {
    throw new Error(
      'The endpoint returned an HTML page instead of an API response. Use the provider root or /v1 base URL.',
    );
  }

  const text = payload
    ? readMessageContent(payload)
    : contentType?.toLowerCase().includes('text/plain')
      ? rawText.trim()
      : '';

  if (!text) {
    throw new Error(magiTextConfig.systemMessages.emptyResponseMessage);
  }

  return text;
};

export const testOpenAICompatibleConnection = async (config: MagiApiConfig) => {
  await createChatCompletion({
    config,
    temperature: 0,
    messages: [
      {
        role: 'system',
        content: 'Reply with OK only.',
      },
      {
        role: 'user',
        content: 'Connection test.',
      },
    ],
  });
};
