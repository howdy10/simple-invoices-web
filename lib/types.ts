export type Language = 'en' | 'es';

export interface LineItem {
  id: string;
  activity: string;
  description: string;
  quantity: number;
  amount: string; // string so user can type freely; parsed on save/display
}

export interface Invoice {
  id: string;
  invoiceNumber: number;
  date: string; // YYYY-MM-DD
  customerName: string;
  customerAddress: string;
  customerCity: string;
  customerState: string;
  customerZip: string;
  notes: string;
  lineItems: LineItem[];
  createdAt: string;
}

export interface CompanySettings {
  companyName: string;
  ownerName: string;
  phone: string;
  email: string;
  instagram: string;
  defaultNotes: string;
  language: Language;
}
