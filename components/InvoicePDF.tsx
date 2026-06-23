'use client';

import { Document, Page, View, Text, StyleSheet } from '@react-pdf/renderer';
import { Invoice, CompanySettings, Language } from '@/lib/types';
import { t as tr } from '@/lib/strings';

interface Props {
  invoice: Invoice;
  settings: CompanySettings;
  lang: Language;
}

const BRAND = '#255e24';
const WHITE = '#ffffff';
const GRAY = '#555555';
const LIGHT = '#888888';

const currency = (n: number) =>
  '$' + n.toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, ',');

const fmtDate = (iso: string) => {
  const [y, m, d] = iso.split('-');
  const months = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
  return `${months[parseInt(m) - 1]} ${parseInt(d)}, ${y}`;
};

const s = StyleSheet.create({
  page: { fontFamily: 'Helvetica', fontSize: 9, color: '#333', backgroundColor: WHITE },
  header: {
    backgroundColor: BRAND,
    paddingHorizontal: 36,
    paddingTop: 28,
    paddingBottom: 22,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  companyName: { fontSize: 17, fontFamily: 'Helvetica-Bold', color: WHITE, marginBottom: 5 },
  contactLine: { fontSize: 8, color: 'rgba(255,255,255,0.8)', marginBottom: 2 },
  invoiceTitle: {
    fontSize: 26, fontFamily: 'Helvetica-Bold', color: WHITE,
    textAlign: 'right', marginBottom: 8,
  },
  metaLine: { fontSize: 8.5, color: 'rgba(255,255,255,0.85)', textAlign: 'right', marginBottom: 2 },
  sectionBar: { backgroundColor: BRAND, paddingHorizontal: 36, paddingVertical: 6 },
  sectionBarText: {
    fontSize: 9, fontFamily: 'Helvetica-Bold', color: WHITE,
    textTransform: 'uppercase',
  },
  content: { paddingHorizontal: 36, paddingVertical: 12 },
  billedName: { fontSize: 11, fontFamily: 'Helvetica-Bold', color: '#111', marginBottom: 4 },
  billedLine: { fontSize: 8.5, color: GRAY, marginBottom: 2 },
  tableArea: { paddingHorizontal: 36, marginTop: 20 },
  tableHeader: {
    backgroundColor: BRAND,
    flexDirection: 'row',
    paddingVertical: 6,
    paddingHorizontal: 8,
  },
  tableRow: {
    flexDirection: 'row',
    paddingVertical: 7,
    paddingHorizontal: 8,
    borderBottomColor: '#e5e7eb',
    borderBottomWidth: 0.5,
  },
  tableRowAlt: { backgroundColor: '#f9fafb' },
  thText: { fontSize: 8, fontFamily: 'Helvetica-Bold', color: WHITE, textTransform: 'uppercase' },
  tdText: { fontSize: 8.5, color: '#333' },
  colAct: { width: '22%' },
  colDesc: { flex: 1 },
  colQty: { width: '10%', textAlign: 'center' },
  colAmt: { width: '16%', textAlign: 'right' },
  totalsArea: { paddingHorizontal: 36, marginTop: 16, alignItems: 'flex-end' },
  totalRow: { flexDirection: 'row', marginBottom: 4 },
  totalLabel: { fontSize: 8.5, color: LIGHT, width: 72, textAlign: 'right', marginRight: 14 },
  totalVal: { fontSize: 8.5, color: '#333', width: 60, textAlign: 'right' },
  grandLabel: {
    fontSize: 10.5, fontFamily: 'Helvetica-Bold', color: BRAND,
    width: 72, textAlign: 'right', marginRight: 14,
  },
  grandVal: {
    fontSize: 10.5, fontFamily: 'Helvetica-Bold', color: BRAND,
    width: 60, textAlign: 'right',
  },
  divider: { height: 0.5, backgroundColor: '#e5e7eb', width: 146, marginBottom: 4 },
  footer: {
    position: 'absolute', bottom: 24, left: 36, right: 36,
    borderTopColor: '#e5e7eb', borderTopWidth: 0.5, paddingTop: 8,
  },
  footerText: { fontSize: 7.5, color: '#aaa', textAlign: 'center', marginBottom: 2 },
});

export default function InvoicePDF({ invoice, settings, lang }: Props) {
  const T = (key: Parameters<typeof tr>[0]) => tr(key, lang);

  const subtotal = invoice.lineItems.reduce(
    (sum, item) => sum + (parseFloat(item.amount) || 0),
    0,
  );

  const cityStateZip = [invoice.customerCity, invoice.customerState, invoice.customerZip]
    .filter(Boolean)
    .join(', ');

  return (
    <Document>
      <Page size="LETTER" style={s.page}>
        {/* Header */}
        <View style={s.header}>
          <View>
            <Text style={s.companyName}>{settings.companyName}</Text>
            {settings.ownerName ? <Text style={s.contactLine}>{settings.ownerName}</Text> : null}
            {settings.phone ? <Text style={s.contactLine}>{settings.phone}</Text> : null}
            {settings.email ? <Text style={s.contactLine}>{settings.email}</Text> : null}
            {settings.instagram ? (
              <Text style={s.contactLine}>@{settings.instagram}</Text>
            ) : null}
          </View>
          <View>
            <Text style={s.invoiceTitle}>{T('invoiceHeading')}</Text>
            <Text style={s.metaLine}>
              {T('invoiceNumberLabel')} {String(invoice.invoiceNumber).padStart(4, '0')}
            </Text>
            <Text style={s.metaLine}>
              {T('dateLabel')} {fmtDate(invoice.date)}
            </Text>
          </View>
        </View>

        {/* Billed To */}
        <View style={{ marginTop: 20 }}>
          <View style={s.sectionBar}>
            <Text style={s.sectionBarText}>{T('billedToLabel')}</Text>
          </View>
          <View style={s.content}>
            {invoice.customerName ? (
              <Text style={s.billedName}>{invoice.customerName}</Text>
            ) : null}
            {invoice.customerAddress ? (
              <Text style={s.billedLine}>{invoice.customerAddress}</Text>
            ) : null}
            {cityStateZip ? <Text style={s.billedLine}>{cityStateZip}</Text> : null}
          </View>
        </View>

        {/* Line Items */}
        <View style={s.tableArea}>
          <View style={s.tableHeader}>
            <Text style={[s.thText, s.colAct]}>{T('activityCol')}</Text>
            <Text style={[s.thText, s.colDesc]}>{T('descriptionCol')}</Text>
            <Text style={[s.thText, s.colQty]}>{T('qtyCol')}</Text>
            <Text style={[s.thText, s.colAmt]}>{T('amountCol')}</Text>
          </View>
          {invoice.lineItems.map((item, i) => (
            <View key={item.id} style={[s.tableRow, i % 2 === 1 ? s.tableRowAlt : {}]}>
              <Text style={[s.tdText, s.colAct]}>{item.activity}</Text>
              <Text style={[s.tdText, s.colDesc]}>{item.description}</Text>
              <Text style={[s.tdText, s.colQty]}>{item.quantity}</Text>
              <Text style={[s.tdText, s.colAmt]}>{currency(parseFloat(item.amount) || 0)}</Text>
            </View>
          ))}
        </View>

        {/* Special Notes */}
        {invoice.notes ? (
          <View style={{ marginTop: 20 }}>
            <View style={s.sectionBar}>
              <Text style={s.sectionBarText}>{T('specialNotesLabel')}</Text>
            </View>
            <View style={s.content}>
              <Text style={{ fontSize: 8.5, color: GRAY, lineHeight: 1.6 }}>
                {invoice.notes}
              </Text>
            </View>
          </View>
        ) : null}

        {/* Totals */}
        <View style={s.totalsArea}>
          <View style={s.totalRow}>
            <Text style={s.totalLabel}>{T('subtotalLabel')}</Text>
            <Text style={s.totalVal}>{currency(subtotal)}</Text>
          </View>
          <View style={s.divider} />
          <View style={s.totalRow}>
            <Text style={s.grandLabel}>{T('totalLabel')}</Text>
            <Text style={s.grandVal}>{currency(subtotal)}</Text>
          </View>
        </View>

        {/* Footer */}
        <View style={s.footer}>
          <Text style={s.footerText}>
            {T('chequesNote')} {settings.companyName}
          </Text>
          <Text style={s.footerText}>{T('thankYou')}</Text>
          <Text style={s.footerText}>{T('enquiries')}</Text>
        </View>
      </Page>
    </Document>
  );
}
