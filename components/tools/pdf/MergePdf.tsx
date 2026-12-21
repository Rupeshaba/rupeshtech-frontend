'use client';

import { useState } from 'react';
import { PDFDocument } from 'pdf-lib';
import { Button } from '@/components/ui';
import { FileDrop, Alert, Spinner } from '@/components/tools/shared';
import { bytesToBlob, friendlyError } from '@/lib/tool-helpers';
import { downloadBlob } from '@/lib/utils';

export function MergePdf() {
  const [files, setFiles] = useState<File[]>([]);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  async function run() {
    setError(null);
    setSuccess(null);
    setBusy(true);
    try {
      if (files.length < 2) throw new Error('Kam se kam 2 PDF files select karein.');
      const out = await PDFDocument.create();
      for (const file of files) {
        const src = await PDFDocument.load(await file.arrayBuffer(), { ignoreEncryption: true });
        const copied = await out.copyPages(src, src.getPageIndices());
        copied.forEach((p) => out.addPage(p));
      }
      const bytes = await out.save();
      downloadBlob(bytesToBlob(bytes, 'application/pdf'), 'rupeshtech-merged.pdf');
      setSuccess(
        `${files.length} PDFs merge ho gaye (total ${out.getPageCount()} pages). Download start ho gaya.`,
      );
    } catch (e) {
      setError(friendlyError(e));
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="space-y-4">
      <FileDrop
        accept="application/pdf,.pdf"
        multiple
        reorder
        files={files}
        onChange={setFiles}
        label="PDF files yahan drop karein ya select karein"
        hint="2 ya usse zyada PDF • Merge order badalne ke liye up/down arrows use karein"
      />

      {error ? <Alert type="error">{error}</Alert> : null}
      {success ? <Alert type="success">{success}</Alert> : null}

      <Button onClick={run} disabled={busy || files.length < 2} size="lg" className="w-full sm:w-auto">
        {busy ? <Spinner /> : null} {busy ? 'Merging...' : 'Merge PDF & Download'}
      </Button>
    </div>
  );
}
