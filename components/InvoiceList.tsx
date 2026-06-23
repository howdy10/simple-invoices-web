'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Invoice } from '@/lib/types';
import { deleteInvoice, getInvoices } from '@/lib/storage';
import { useSettings } from '@/context/SettingsContext';
import Navbar from './Navbar';

const currency = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' });
const dateFmt = new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' });

function formatDate(iso: string) {
  return dateFmt.format(new Date(iso + 'T00:00:00Z'));
}

function subtotal(inv: Invoice) {
  return inv.lineItems.reduce((sum, item) => sum + (parseFloat(item.amount) || 0), 0);
}

export default function InvoiceList() {
  const { t, lang } = useSettings();
  const router = useRouter();
  const [invoices, setInvoices] = useState<Invoice[]>([]);
  const [deleteId, setDeleteId] = useState<string | null>(null);

  useEffect(() => {
    setInvoices(getInvoices().sort((a, b) => b.createdAt.localeCompare(a.createdAt)));
  }, []);

  function confirmDelete(id: string) {
    deleteInvoice(id);
    setInvoices((prev) => prev.filter((i) => i.id !== id));
    setDeleteId(null);
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar
        title={t('invoices')}
        right={
          <div className="flex gap-3 items-center">
            <Link href="/settings" className="text-white/90 hover:text-white">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor">
                <path fillRule="evenodd" d="M11.078 2.25c-.917 0-1.699.663-1.85 1.567L9.05 4.889c-.02.12-.115.26-.297.348a7.493 7.493 0 0 0-.986.57c-.166.115-.334.126-.45.083L6.3 5.508a1.875 1.875 0 0 0-2.282.819l-.922 1.597a1.875 1.875 0 0 0 .432 2.385l.84.692c.095.078.17.229.154.43a7.598 7.598 0 0 0 0 1.139c.015.2-.059.352-.153.43l-.841.692a1.875 1.875 0 0 0-.432 2.385l.922 1.597a1.875 1.875 0 0 0 2.282.818l1.019-.382c.115-.043.283-.031.45.082.312.214.641.405.985.57.182.088.277.228.297.35l.178 1.071c.151.904.933 1.567 1.85 1.567h1.844c.916 0 1.699-.663 1.85-1.567l.178-1.072c.02-.12.114-.26.297-.349.344-.165.673-.356.985-.57.167-.114.335-.125.45-.082l1.02.382a1.875 1.875 0 0 0 2.28-.819l.923-1.597a1.875 1.875 0 0 0-.432-2.385l-.84-.692c-.095-.078-.17-.229-.154-.43a7.614 7.614 0 0 0 0-1.139c-.016-.2.059-.352.153-.43l.84-.692c.708-.582.891-1.59.433-2.385l-.922-1.597a1.875 1.875 0 0 0-2.282-.818l-1.02.382c-.114.043-.282.031-.449-.083a7.49 7.49 0 0 0-.985-.57c-.183-.087-.277-.227-.297-.348l-.179-1.072a1.875 1.875 0 0 0-1.85-1.567h-1.843ZM12 15.75a3.75 3.75 0 1 0 0-7.5 3.75 3.75 0 0 0 0 7.5Z" clipRule="evenodd" />
              </svg>
            </Link>
            <Link
              href="/invoices/new"
              className="bg-white text-brand font-bold rounded-full w-7 h-7 flex items-center justify-center text-lg leading-none"
            >
              +
            </Link>
          </div>
        }
      />

      <main className="flex-1 p-4">
        {invoices.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-64 text-gray-400">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 mb-4 opacity-30" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h3.75M9 15h3.75M9 18h3.75m3 .75H18a2.25 2.25 0 0 0 2.25-2.25V6.108c0-1.135-.845-2.098-1.976-2.192a48.424 48.424 0 0 0-1.123-.08m-5.801 0c-.065.21-.1.433-.1.664 0 .414.336.75.75.75h4.5a.75.75 0 0 0 .75-.75 2.25 2.25 0 0 0-.1-.664m-5.8 0A2.251 2.251 0 0 1 13.5 2.25H15c1.012 0 1.867.668 2.15 1.586m-5.8 0c-.376.023-.75.05-1.124.08C9.095 4.01 8.25 4.973 8.25 6.108V8.25m0 0H4.875c-.621 0-1.125.504-1.125 1.125v11.25c0 .621.504 1.125 1.125 1.125h9.75c.621 0 1.125-.504 1.125-1.125V9.375c0-.621-.504-1.125-1.125-1.125H8.25Z" />
            </svg>
            <p className="font-semibold text-lg">{t('noInvoices')}</p>
            <p className="text-sm mt-1">{t('noInvoicesSubtitle')}</p>
          </div>
        ) : (
          <ul className="space-y-3">
            {invoices.map((inv) => (
              <li key={inv.id} className="bg-white rounded-xl shadow-sm overflow-hidden">
                <div className="flex items-center">
                  <button
                    className="flex-1 p-4 text-left"
                    onClick={() => router.push(`/invoices/${inv.id}`)}
                  >
                    <div className="flex justify-between items-start">
                      <div>
                        <p className="font-semibold text-gray-900">
                          {lang === 'es' ? 'Factura' : 'Invoice'} #{String(inv.invoiceNumber).padStart(4, '0')}
                        </p>
                        <p className="text-sm text-gray-500 mt-0.5">
                          {inv.customerName || t('noCustomer')}
                        </p>
                      </div>
                      <div className="text-right ml-4">
                        <p className="font-semibold text-gray-900">{currency.format(subtotal(inv))}</p>
                        <p className="text-xs text-gray-400 mt-0.5">{formatDate(inv.date)}</p>
                      </div>
                    </div>
                  </button>
                  <button
                    onClick={() => setDeleteId(inv.id)}
                    className="px-4 py-4 text-red-400 hover:text-red-600"
                    aria-label={t('delete')}
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                  </button>
                </div>
              </li>
            ))}
          </ul>
        )}
      </main>

      {deleteId && (
        <div className="fixed inset-0 bg-black/50 flex items-end justify-center z-50 p-4">
          <div className="bg-white rounded-2xl w-full max-w-sm p-6 space-y-4">
            <p className="font-semibold text-center text-gray-900">
              {lang === 'es' ? '¿Eliminar esta factura?' : 'Delete this invoice?'}
            </p>
            <div className="flex gap-3">
              <button
                onClick={() => setDeleteId(null)}
                className="flex-1 py-3 rounded-xl border border-gray-200 text-gray-600 font-medium"
              >
                {t('cancel')}
              </button>
              <button
                onClick={() => confirmDelete(deleteId)}
                className="flex-1 py-3 rounded-xl bg-red-500 text-white font-medium"
              >
                {t('delete')}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
