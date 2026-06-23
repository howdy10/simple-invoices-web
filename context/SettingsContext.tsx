'use client';

import { createContext, useContext, useEffect, useState } from 'react';
import { CompanySettings, Language } from '@/lib/types';
import { DEFAULT_SETTINGS, getSettings, saveSettings } from '@/lib/storage';
import { StringKey, t as translate } from '@/lib/strings';

interface SettingsContextValue {
  settings: CompanySettings;
  updateSettings: (s: CompanySettings) => void;
  lang: Language;
  t: (key: StringKey) => string;
}

const SettingsContext = createContext<SettingsContextValue | null>(null);

export function SettingsProvider({ children }: { children: React.ReactNode }) {
  const [settings, setSettings] = useState<CompanySettings>(DEFAULT_SETTINGS);

  useEffect(() => {
    setSettings(getSettings());
  }, []);

  function updateSettings(s: CompanySettings) {
    setSettings(s);
    saveSettings(s);
  }

  const lang = settings.language;

  return (
    <SettingsContext.Provider
      value={{ settings, updateSettings, lang, t: (key) => translate(key, lang) }}
    >
      {children}
    </SettingsContext.Provider>
  );
}

export function useSettings() {
  const ctx = useContext(SettingsContext);
  if (!ctx) throw new Error('useSettings must be inside SettingsProvider');
  return ctx;
}
