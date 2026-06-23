'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Invoice, LineItem } from '@/lib/types';
import { getInvoice, nextInvoiceNumber, saveInvoice } from '@/lib/storage';
import { useSettings } from '@/context/SettingsContext';
import Navbar from './Navbar';
import LineItemRow from './LineItemRow';

interface Props {
  invoiceId?: string;
}

function today() {
  return new Date().toISOString().slice(0, 10);
}

function newItem(): LineItem {
  return { id: crypto.randomUUID(), activity: '', description: '', quantity: 1, amount: '' };
}

const fmt = (n: number) =>
  '$' + n.toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, ',');

export default function InvoiceForm({ invoiceId }: Props) {
  const { settings, t } = useSettings();
  const router = useRouter();

  const [id, setId] = useState('');
  const [invoiceNumber, setInvoiceNumber] = useState(0);
  const [date, setDate] = useState(today());
  const [customerName, setCustomerName] = useState('');
  const [customerAddress, setCustomerAddress] = useState('');
  const [customerCity, setCustomerCity] = useState('');
  const [customerState, setCustomerState] = useState('');
  const [customerZip, setCustomerZip] = useState('');
  const [notes, setNotes] = useState('');
  const [lineItems, setLineItems] = useState<LineItem[]>([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (invoiceId) {
      const inv = getInvoice(invoiceId);
      if (inv) {
        setId(inv.id);
        setInvoiceNumber(inv.invoiceNumber);
        setDate(inv.date);
        setCustomerName(inv.customerName);
        setCustomerAddress(inv.customerAddress);
        setCustomerCity(inv.customerCity);
        setCustomerState(inv.customerState);
        setCustomerZip(inv.customerZip);
        setNotes(inv.notes);
        setLineItems(inv.lineItems.length > 0 ? inv.lineItems : [newItem()]);
        setReady(true);
        return;
      }
    }
    setId(crypto.randomUUID());
    setInvoiceNumber(nextInvoiceNumber());
    setNotes(settings.defaultNotes);
    setLineItems([newItem()]);
    setReady(true);
  }, []);

  const subtotal = lineItems.reduce((sum, item) => sum + (parseFloat(item.amount) || 0), 0);

  function buildInvoice(): Invoice {
    return {
      id,
      invoiceNumber,
      date,
      customerName,
      customerAddress,
      customerCity,
      customerState,
      customerZip,
      notes,
      lineItems,
      createdAt: invoiceId
        ? (getInvoice(invoiceId)?.createdAt ?? new Date().toISOString())
        : new Date().toISOString(),
    };
  }

  function handleSave() {
    saveInvoice(buildInvoice());
    router.push('/');
  }

  function handlePreview() {
    const inv = buildInvoice();
    saveInvoice(inv);
    router.push(`/invoices/${inv.id}/preview`);
  }

  function addItem() {
    setLineItems((prev) => [...prev, newItem()]);
  }

  function updateItem(updated: LineItem) {
    setLineItems((prev) => prev.map((item) => (item.id === updated.id ? updated : item)));
  }

  function deleteItem(itemId: string) {
    setLineItems((prev) => {
      const next = prev.filter((item) => item.id !== itemId);
      return next.length > 0 ? next : [newItem()];
    });
  }

  if (!ready) return null;

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar
        title={invoiceId ? t('editInvoice') : t('newInvoice')}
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
        {/* Invoice # + Date */}
        <div className="bg-white rounded-xl p-4 shadow-sm space-y-3">
          <div className="flex justify-between items-center">
            <span className="text-xs text-gray-400 uppercase tracking-wide">{t('invoiceNumber')}</span>
            <span className="font-semibold text-gray-900">
              #{String(invoiceNumber).padStart(4, '0')}
            </span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-xs text-gray-400 uppercase tracking-wide">{t('date')}</span>
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="text-sm text-gray-900 border-0 border-b border-gray-200 pb-0.5 focus:outline-none focus:border-brand bg-transparent text-right"
            />
          </div>
        </div>

        {/* Billed To */}
        <div className="bg-white rounded-xl shadow-sm overflow-hidden">
          <div className="bg-brand px-4 py-2">
            <span className="text-xs font-bold text-white uppercase tracking-wider">
              {t('billedTo')}
            </span>
          </div>
          <div className="p-4 space-y-2">
            <input
              className="w-full text-sm font-semibold border-0 border-b border-gray-200 pb-1 focus:outline-none focus:border-brand bg-transparent"
              placeholder={t('customerName')}
              value={customerName}
              onChange={(e) => setCustomerName(e.target.value)}
            />
            <input
              className="w-full text-sm text-gray-600 border-0 border-b border-gray-100 pb-1 focus:outline-none focus:border-brand bg-transparent"
              placeholder={t('address')}
              value={customerAddress}
              onChange={(e) => setCustomerAddress(e.target.value)}
            />
            <div className="flex gap-2">
              <input
                className="flex-1 text-sm text-gray-600 border-0 border-b border-gray-100 pb-1 focus:outline-none focus:border-brand bg-transparent min-w-0"
                placeholder={t('city')}
                value={customerCity}
                onChange={(e) => setCustomerCity(e.target.value)}
              />
              <input
                className="w-14 text-sm text-gray-600 border-0 border-b border-gray-100 pb-1 focus:outline-none focus:border-brand bg-transparent"
                placeholder={t('state')}
                value={customerState}
                onChange={(e) => setCustomerState(e.target.value)}
              />
              <input
                className="w-20 text-sm text-gray-600 border-0 border-b border-gray-100 pb-1 focus:outline-none focus:border-brand bg-transparent"
                placeholder={t('zip')}
                value={customerZip}
                onChange={(e) => setCustomerZip(e.target.value)}
              />
            </div>
          </div>
        </div>

        {/* Line Items */}
        <div className="space-y-3">
          <span className="text-xs text-gray-400 uppercase tracking-wide font-medium">
            {t('lineItems')}
          </span>
          {lineItems.map((item) => (
            <LineItemRow
              key={item.id}
              item={item}
              onChange={updateItem}
              onDelete={() => deleteItem(item.id)}
            />
          ))}
          <button
            onClick={addItem}
            className="w-full py-3 rounded-xl border-2 border-dashed border-gray-200 text-gray-400 text-sm font-medium hover:border-brand hover:text-brand transition-colors"
          >
            + {t('addItem')}
          </button>
        </div>

        {/* Special Notes */}
        <div className="bg-white rounded-xl shadow-sm overflow-hidden">
          <div className="bg-brand px-4 py-2">
            <span className="text-xs font-bold text-white uppercase tracking-wider">
              {t('specialNotes')}
            </span>
          </div>
          <div className="p-4">
            <textarea
              className="w-full text-sm text-gray-600 border-0 focus:outline-none bg-transparent resize-none"
              rows={5}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
            />
          </div>
        </div>

        {/* Totals */}
        <div className="bg-white rounded-xl p-4 shadow-sm">
          <div className="flex justify-between items-center text-sm">
            <span className="text-gray-500">{t('subtotal')}</span>
            <span className="font-medium text-gray-900">{fmt(subtotal)}</span>
          </div>
          <div className="flex justify-between items-center mt-2 pt-2 border-t border-gray-100">
            <span className="font-bold text-brand">{t('total')}</span>
            <span className="font-bold text-brand text-lg">{fmt(subtotal)}</span>
          </div>
        </div>

        {/* Preview PDF */}
        <button
          onClick={handlePreview}
          className="w-full py-4 rounded-xl bg-brand text-white font-bold text-base shadow-md active:scale-[0.99] transition-transform"
        >
          {t('previewPDF')}
        </button>
      </main>
    </div>
  );
}
