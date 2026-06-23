'use client';

import { useEffect, useState } from 'react';
import { pdf } from '@react-pdf/renderer';
import { Invoice } from '@/lib/types';
import { getInvoice } from '@/lib/storage';
import { useSettings } from '@/context/SettingsContext';
import InvoicePDF from './InvoicePDF';
import Navbar from './Navbar';

interface Props {
  invoiceId: string;
}

export default function PDFPreview({ invoiceId }: Props) {
  const { settings, lang, t } = useSettings();
  const [invoice, setInvoice] = useState<Invoice | null>(null);
  const [blobUrl, setBlobUrl] = useState<string | null>(null);
  const [blob, setBlob] = useState<Blob | null>(null);
  const [generating, setGenerating] = useState(true);
  const [shareError, setShareError] = useState('');

  useEffect(() => {
    const inv = getInvoice(invoiceId);
    if (!inv) return;
    setInvoice(inv);

    let url: string | null = null;

    pdf(<InvoicePDF invoice={inv} settings={settings} lang={lang} />)
      .toBlob()
      .then((b) => {
        url = URL.createObjectURL(b);
        setBlob(b);
        setBlobUrl(url);
        setGenerating(false);
      });

    return () => {
      if (url) URL.revokeObjectURL(url);
    };
  }, [invoiceId]);

  async function handleShare() {
    if (!blob || !invoice) return;
    setShareError('');
    const filename = `Invoice-${String(invoice.invoiceNumber).padStart(4, '0')}.pdf`;
    const file = new File([blob], filename, { type: 'application/pdf' });
    try {
      if (navigator.canShare?.({ files: [file] })) {
        await navigator.share({
          files: [file],
          title: `Invoice #${String(invoice.invoiceNumber).padStart(4, '0')} – ${settings.companyName}`,
        });
      } else {
        const a = document.createElement('a');
        a.href = URL.createObjectURL(blob);
        a.download = filename;
        a.click();
      }
    } catch (e) {
      if ((e as Error).name !== 'AbortError') {
        setShareError((e as Error).message);
      }
    }
  }

  const invoiceLabel = invoice
    ? `Invoice #${String(invoice.invoiceNumber).padStart(4, '0')}`
    : t('previewPDF');

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar
        title={invoiceLabel}
        backHref={`/invoices/${invoiceId}`}
        right={
          !generating ? (
            <button
              onClick={handleShare}
              className="text-white/90 hover:text-white text-sm font-medium"
            >
              {t('shareDownload')}
            </button>
          ) : undefined
        }
      />

      {generating ? (
        <div className="flex-1 flex flex-col items-center justify-center gap-3">
          <div className="w-10 h-10 border-4 border-brand border-t-transparent rounded-full animate-spin" />
          <p className="text-sm text-gray-500">{t('generating')}</p>
        </div>
      ) : (
        <div className="flex-1 flex flex-col">
          {blobUrl && (
            <iframe
              src={blobUrl}
              className="flex-1 w-full border-0"
              title={invoiceLabel}
              style={{ minHeight: '60vh' }}
            />
          )}
          <div className="p-4 space-y-2">
            {shareError && (
              <p className="text-red-500 text-sm text-center">{shareError}</p>
            )}
            <button
              onClick={handleShare}
              className="w-full py-4 rounded-xl bg-brand text-white font-bold text-base shadow-md active:scale-[0.99] transition-transform"
            >
              {t('shareDownload')}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
