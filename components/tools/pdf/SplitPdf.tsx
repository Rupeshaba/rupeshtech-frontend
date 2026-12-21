'use client';

import { useState } from 'react';
import { PDFDocument } from 'pdf-lib';
import { Button } from '@/components/ui';
import { FileDrop, Alert, Field, Spinner, inputClass } from '@/components/tools/shared';
import { bytesToBlob, friendlyError, loadPdf, parsePageSpec } from '@/lib/tool-helpers';
import { downloadBlob } from '@/lib/utils';

export function SplitPdf() {
  const [files, setFiles] = useState<File[]>([]);
  const [spec, setSpec] = useState('1-1');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  async function run() {
    setError(null);
    setSuccess(null);
    setBusy(true);
    try {
      if (!files[0]) throw new Error('Pehle ek PDF file select karein.');
      const src = await loadPdf(files[0]);
      const total = src.getPageCount();
      const indices = parsePageSpec(spec, total);
      const out = await PDFDocument.create();
      const copied = await out.copyPages(src, indices);
      copied.forEach((p) => out.addPage(p));
      const bytes = await out.save();
      downloadBlob(bytesToBlob(bytes, 'application/pdf'), 'rupeshtech-split.pdf');
      setSuccess(`${indices.length} page nikale gaye (total ${total} me se). Download start ho gaya.`);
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
        files={files}
        onChange={(f) => {
          setFiles(f);
          setError(null);
          setSuccess(null);
        }}
        label="PDF file select karein"
        hint="Ek PDF file upload karein"
      />

      <Field label="Pages to extract" hint="Example: 1-3,5 (page 1 se 3 tak aur page 5)">
        <input
          className={inputClass}
          value={spec}
          onChange={(e) => setSpec(e.target.value)}
          placeholder="1-3,5"
          inputMode="numeric"
        />
      </Field>

      {error ? <Alert type="error">{error}</Alert> : null}
      {success ? <Alert type="success">{success}</Alert> : null}

      <Button onClick={run} disabled={busy || !files[0]} size="lg" className="w-full sm:w-auto">
        {busy ? <Spinner /> : null} {busy ? 'Extracting...' : 'Extract Pages & Download'}
      </Button>
    </div>
  );
}
