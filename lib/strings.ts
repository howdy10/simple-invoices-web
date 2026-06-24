import { Language } from './types';

export type StringKey =
  | 'invoices'
  | 'newInvoice'
  | 'editInvoice'
  | 'settings'
  | 'back'
  | 'invoiceDetails'
  | 'invoiceNumber'
  | 'date'
  | 'billedTo'
  | 'customerName'
  | 'address'
  | 'city'
  | 'state'
  | 'zip'
  | 'lineItems'
  | 'specialNotes'
  | 'subtotal'
  | 'total'
  | 'previewPDF'
  | 'save'
  | 'done'
  | 'delete'
  | 'cancel'
  | 'addItem'
  | 'noInvoices'
  | 'noInvoicesSubtitle'
  | 'noCustomer'
  | 'company'
  | 'contact'
  | 'defaultNotes'
  | 'name'
  | 'ownerName'
  | 'phone'
  | 'email'
  | 'instagram'
  | 'language'
  | 'english'
  | 'spanish'
  | 'invoiceHeading'
  | 'invoiceNumberLabel'
  | 'dateLabel'
  | 'billedToLabel'
  | 'activityCol'
  | 'descriptionCol'
  | 'qtyCol'
  | 'amountCol'
  | 'specialNotesLabel'
  | 'subtotalLabel'
  | 'totalLabel'
  | 'chequesNote'
  | 'thankYou'
  | 'enquiries'
  | 'shareDownload'
  | 'generating'
  | 'activityPlaceholder'
  | 'descPlaceholder';

const en: Record<StringKey, string> = {
  invoices: 'Invoices',
  newInvoice: 'New Invoice',
  editInvoice: 'Edit Invoice',
  settings: 'Settings',
  back: 'Back',
  invoiceDetails: 'Invoice Details',
  invoiceNumber: 'Invoice #',
  date: 'Date',
  billedTo: 'Billed To',
  customerName: 'Customer Name',
  address: 'Address',
  city: 'City',
  state: 'State',
  zip: 'ZIP',
  lineItems: 'Line Items',
  specialNotes: 'Special Notes',
  subtotal: 'Subtotal',
  total: 'Total',
  previewPDF: 'Preview PDF',
  save: 'Save',
  done: 'Done',
  delete: 'Delete',
  cancel: 'Cancel',
  addItem: 'Add Item',
  noInvoices: 'No Invoices Yet',
  noInvoicesSubtitle: 'Tap + to create your first invoice',
  noCustomer: 'No customer',
  company: 'Company',
  contact: 'Contact',
  defaultNotes: 'Default Invoice Notes',
  name: 'Name',
  ownerName: 'Owner Name',
  phone: 'Phone',
  email: 'Email',
  instagram: 'Instagram',
  language: 'Language',
  english: 'English',
  spanish: 'Español',
  invoiceHeading: 'Invoice',
  invoiceNumberLabel: 'Invoice #:',
  dateLabel: 'Date:',
  billedToLabel: 'Billed to',
  activityCol: 'Activity',
  descriptionCol: 'Description',
  qtyCol: 'Qty',
  amountCol: 'Amount',
  specialNotesLabel: 'Special notes and instructions',
  subtotalLabel: 'SUBTOTAL',
  totalLabel: 'TOTAL',
  chequesNote: 'Make all cheques payable to',
  thankYou: 'Thank you for your business!',
  enquiries:
    'Should you have any enquiries concerning this invoice, please contact us.',
  shareDownload: 'Share / Download',
  generating: 'Generating PDF…',
  activityPlaceholder: 'e.g. Stamp Concrete',
  descPlaceholder: 'e.g. approx. 1,100 sq. ft',
};

const es: Record<StringKey, string> = {
  invoices: 'Invoice',
  newInvoice: 'Nueva Factura',
  editInvoice: 'Editar Factura',
  settings: 'Configuración',
  back: 'Regresar',
  invoiceDetails: 'Detalles de Factura',
  invoiceNumber: 'Factura #',
  date: 'Fecha',
  billedTo: 'Facturado A',
  customerName: 'Nombre del Cliente',
  address: 'Dirección',
  city: 'Ciudad',
  state: 'Estado',
  zip: 'C.P.',
  lineItems: 'Servicios',
  specialNotes: 'Notas Especiales',
  subtotal: 'Subtotal',
  total: 'Total',
  previewPDF: 'Vista Previa PDF',
  save: 'Guardar',
  done: 'Listo',
  delete: 'Eliminar',
  cancel: 'Cancelar',
  addItem: 'Agregar Servicio',
  noInvoices: 'Sin Invoices',
  noInvoicesSubtitle: 'Toca + para crear tu primera factura',
  noCustomer: 'Sin cliente',
  company: 'Empresa',
  contact: 'Contacto',
  defaultNotes: 'Notas Predeterminadas',
  name: 'Nombre',
  ownerName: 'Nombre del Dueño',
  phone: 'Teléfono',
  email: 'Correo',
  instagram: 'Instagram',
  language: 'Idioma',
  english: 'English',
  spanish: 'Español',
  invoiceHeading: 'Factura',
  invoiceNumberLabel: 'Factura #:',
  dateLabel: 'Fecha:',
  billedToLabel: 'Facturado a',
  activityCol: 'Actividad',
  descriptionCol: 'Descripción',
  qtyCol: 'Cant.',
  amountCol: 'Monto',
  specialNotesLabel: 'Notas e instrucciones especiales',
  subtotalLabel: 'SUBTOTAL',
  totalLabel: 'TOTAL',
  chequesNote: 'Emitir cheques a nombre de',
  thankYou: '¡Gracias por su preferencia!',
  enquiries: 'Si tiene alguna pregunta sobre esta factura, contáctenos.',
  shareDownload: 'Compartir / Descargar',
  generating: 'Generando PDF…',
  activityPlaceholder: 'p.ej. Concreto Estampado',
  descPlaceholder: 'p.ej. aprox. 100 m²',
};

const strings: Record<Language, Record<StringKey, string>> = { en, es };

export function t(key: StringKey, lang: Language): string {
  return strings[lang][key] ?? key;
}
