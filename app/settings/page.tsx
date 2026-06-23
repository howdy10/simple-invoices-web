'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { CompanySettings, Language } from '@/lib/types';
import { useSettings } from '@/context/SettingsContext';
import Navbar from '@/components/Navbar';

export default function SettingsPage() {
  const { settings, updateSettings, t } = useSettings();
  const router = useRouter();
  const [form, setForm] = useState<CompanySettings>(settings);

  function set<K extends keyof CompanySettings>(field: K, value: CompanySettings[K]) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }

  function handleSave() {
    updateSettings(form);
    router.push('/');
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar
        title={t('settings')}
        backHref="/"
        right={
          <button
            onClick={handleSave}
            className="text-white/90 hover:text-white text-sm font-medium"
          >
            {t('save')}
          </button>
        }
      />

      <main className="flex-1 p-4 space-y-5 pb-8">
        {/* Company */}
        <div className="bg-white rounded-xl shadow-sm overflow-hidden">
          <div className="bg-brand px-4 py-2">
            <span className="text-xs font-bold text-white uppercase tracking-wider">
              {t('company')}
            </span>
          </div>
          <div className="divide-y divide-gray-50">
            <SettingsField
              label={t('name')}
              value={form.companyName}
              onChange={(v) => set('companyName', v)}
            />
            <SettingsField
              label={t('ownerName')}
              value={form.ownerName}
              onChange={(v) => set('ownerName', v)}
            />
          </div>
        </div>

        {/* Contact */}
        <div className="bg-white rounded-xl shadow-sm overflow-hidden">
          <div className="bg-brand px-4 py-2">
            <span className="text-xs font-bold text-white uppercase tracking-wider">
              {t('contact')}
            </span>
          </div>
          <div className="divide-y divide-gray-50">
            <SettingsField
              label={t('phone')}
              value={form.phone}
              onChange={(v) => set('phone', v)}
              type="tel"
            />
            <SettingsField
              label={t('email')}
              value={form.email}
              onChange={(v) => set('email', v)}
              type="email"
            />
            <SettingsField
              label={t('instagram')}
              value={form.instagram}
              onChange={(v) => set('instagram', v)}
            />
          </div>
        </div>

        {/* Default Notes */}
        <div className="bg-white rounded-xl shadow-sm overflow-hidden">
          <div className="bg-brand px-4 py-2">
            <span className="text-xs font-bold text-white uppercase tracking-wider">
              {t('defaultNotes')}
            </span>
          </div>
          <div className="p-4">
            <textarea
              className="w-full text-sm text-gray-700 border-0 focus:outline-none bg-transparent resize-none"
              rows={6}
              value={form.defaultNotes}
              onChange={(e) => set('defaultNotes', e.target.value)}
            />
          </div>
        </div>

        {/* Language */}
        <div className="bg-white rounded-xl p-4 shadow-sm">
          <p className="text-xs text-gray-400 uppercase tracking-wide font-medium mb-3">
            {t('language')}
          </p>
          <div className="flex gap-3">
            {(['en', 'es'] as Language[]).map((l) => (
              <button
                key={l}
                onClick={() => set('language', l)}
                className={`flex-1 py-2.5 rounded-xl text-sm font-medium border transition-colors ${
                  form.language === l
                    ? 'bg-brand text-white border-brand'
                    : 'border-gray-200 text-gray-600'
                }`}
              >
                {l === 'en' ? t('english') : t('spanish')}
              </button>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}

function SettingsField({
  label,
  value,
  onChange,
  type = 'text',
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  type?: string;
}) {
  return (
    <div className="flex items-center gap-3 px-4 py-3">
      <span className="text-sm text-gray-500 w-28 shrink-0">{label}</span>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="flex-1 text-sm text-gray-900 border-0 focus:outline-none bg-transparent text-right"
      />
    </div>
  );
}
