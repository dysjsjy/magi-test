import { useEffect, useMemo, useState } from 'react';

export type MagiApiConfig = {
  baseUrl: string;
  apiKey: string;
  model: string;
};

const STORAGE_KEY = 'magi.api-config.v1';

const defaultConfig: MagiApiConfig = {
  baseUrl: 'https://api.deepseek.com/v1',
  apiKey: '',
  model: 'deepseek-chat',
};

const safeParseConfig = (rawValue: string | null): MagiApiConfig => {
  if (!rawValue) return defaultConfig;

  try {
    const parsed = JSON.parse(rawValue) as Partial<MagiApiConfig>;

    return {
      baseUrl: typeof parsed.baseUrl === 'string' ? parsed.baseUrl : defaultConfig.baseUrl,
      apiKey: typeof parsed.apiKey === 'string' ? parsed.apiKey : defaultConfig.apiKey,
      model: typeof parsed.model === 'string' ? parsed.model : defaultConfig.model,
    };
  } catch {
    return defaultConfig;
  }
};

export const useMagiConfig = () => {
  const [config, setConfig] = useState<MagiApiConfig>(() => {
    if (typeof window === 'undefined') return defaultConfig;
    return safeParseConfig(window.localStorage.getItem(STORAGE_KEY));
  });

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(config));
  }, [config]);

  const isConfigured = useMemo(
    () => Boolean(config.baseUrl.trim() && config.apiKey.trim() && config.model.trim()),
    [config],
  );

  const updateField = <K extends keyof MagiApiConfig>(field: K, value: MagiApiConfig[K]) => {
    setConfig((current) => ({ ...current, [field]: value }));
  };

  const resetConfig = () => {
    setConfig(defaultConfig);
  };

  return {
    config,
    isConfigured,
    updateField,
    resetConfig,
  };
};
