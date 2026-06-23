import { CompanySettings, Invoice } from './types';

const INVOICES_KEY = 'si_invoices';
const SETTINGS_KEY = 'si_settings';

export const DEFAULT_SETTINGS: CompanySettings = {
  companyName: 'Frankenstein Concrete',
  ownerName: 'Owner Name',
  phone: '(555) 555-5555',
  email: 'owneremail@yahoo.com',
  instagram: 'frankenstain concrete',
  defaultNotes:
    'INCLUDES:\n-Prices include cost of material, equipment, and labor.\n-All labor and cleanup to complete the above scope of work.\n-Job site to be left in a clean and orderly manner.',
  language: 'en',
};

export function getInvoices(): Invoice[] {
  if (typeof window === 'undefined') return [];
  try {
    return JSON.parse(localStorage.getItem(INVOICES_KEY) ?? '[]');
  } catch {
    return [];
  }
}

export function getInvoice(id: string): Invoice | undefined {
  return getInvoices().find((i) => i.id === id);
}

export function saveInvoice(invoice: Invoice): void {
  const all = getInvoices();
  const idx = all.findIndex((i) => i.id === invoice.id);
  if (idx >= 0) all[idx] = invoice;
  else all.push(invoice);
  localStorage.setItem(INVOICES_KEY, JSON.stringify(all));
}

export function deleteInvoice(id: string): void {
  localStorage.setItem(
    INVOICES_KEY,
    JSON.stringify(getInvoices().filter((i) => i.id !== id))
  );
}

export function nextInvoiceNumber(): number {
  const all = getInvoices();
  if (all.length === 0) return 1001;
  return Math.max(...all.map((i) => i.invoiceNumber)) + 1;
}

export function getSettings(): CompanySettings {
  if (typeof window === 'undefined') return DEFAULT_SETTINGS;
  try {
    const raw = localStorage.getItem(SETTINGS_KEY);
    return raw ? { ...DEFAULT_SETTINGS, ...JSON.parse(raw) } : DEFAULT_SETTINGS;
  } catch {
    return DEFAULT_SETTINGS;
  }
}

export function saveSettings(settings: CompanySettings): void {
  localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
}
