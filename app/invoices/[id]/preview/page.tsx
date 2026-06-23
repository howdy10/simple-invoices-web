import PDFPreview from '@/components/PDFPreview';

export default async function PreviewPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return <PDFPreview invoiceId={id} />;
}
