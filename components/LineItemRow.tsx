'use client';

import { LineItem } from '@/lib/types';
import { useSettings } from '@/context/SettingsContext';

interface Props {
  item: LineItem;
  onChange: (updated: LineItem) => void;
  onDelete: () => void;
}

export default function LineItemRow({ item, onChange, onDelete }: Props) {
  const { t } = useSettings();

  function update(field: keyof LineItem, value: string | number) {
    onChange({ ...item, [field]: value });
  }

  return (
    <div className="bg-white rounded-xl p-4 space-y-3 shadow-sm">
      <div className="flex gap-2 items-start">
        <input
          className="flex-1 text-sm font-semibold border-0 border-b border-gray-200 pb-1 focus:outline-none focus:border-brand bg-transparent"
          placeholder={t('activityPlaceholder')}
          value={item.activity}
          onChange={(e) => update('activity', e.target.value)}
        />
        <button
          onClick={onDelete}
          className="text-red-400 hover:text-red-600 mt-0.5 shrink-0"
          aria-label={t('delete')}
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>

      <input
        className="w-full text-sm text-gray-500 border-0 border-b border-gray-100 pb-1 focus:outline-none focus:border-brand bg-transparent"
        placeholder={t('descPlaceholder')}
        value={item.description}
        onChange={(e) => update('description', e.target.value)}
      />

      <div className="flex gap-4 items-center">
        <div className="flex items-center gap-2">
          <span className="text-xs text-gray-400">{t('qtyCol')}</span>
          <div className="flex items-center gap-1">
            <button
              onClick={() => update('quantity', Math.max(1, item.quantity - 1))}
              className="w-7 h-7 rounded-full bg-gray-100 text-gray-600 flex items-center justify-center font-bold text-lg leading-none"
            >
              −
            </button>
            <span className="w-8 text-center text-sm font-medium">{item.quantity}</span>
            <button
              onClick={() => update('quantity', Math.min(99, item.quantity + 1))}
              className="w-7 h-7 rounded-full bg-gray-100 text-gray-600 flex items-center justify-center font-bold text-lg leading-none"
            >
              +
            </button>
          </div>
        </div>

        <div className="flex-1 flex items-center gap-1 justify-end">
          <span className="text-gray-400 text-sm">$</span>
          <input
            type="decimal"
            inputMode="decimal"
            className="w-28 text-sm text-right border-0 border-b border-gray-200 pb-1 focus:outline-none focus:border-brand bg-transparent"
            placeholder="0.00"
            value={item.amount}
            onChange={(e) => update('amount', e.target.value)}
          />
        </div>
      </div>
    </div>
  );
}
