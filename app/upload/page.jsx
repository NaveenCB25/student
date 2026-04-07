import { AppShell } from '@/components/ui/AppShell';
import { PDFUploader } from '@/components/PDFUploader';

export default function UploadPage() {
  return (
    <AppShell
      title="Upload Material"
      subtitle="Drop in your study PDFs and let the backend extract text, store the file, and prepare it for every AI tool in the hub."
      badge="Ingestion"
    >
      <PDFUploader />
    </AppShell>
  );
}
