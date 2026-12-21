'use client';

import { useState } from 'react';
import { PDFDocument } from 'pdf-lib';
import { Button } from '@/components/ui';
import { FileDrop, Alert, Field, Spinner, inputClass } from '@/components/tools/shared';
import { bytesToBlob, friendlyError, loadPdf, parsePageSpec } from '@/lib/tool-helpers';
import { downloadBlob } from '@/lib/utils';

export function RemovePages() {
  const [files, setFiles] = useState<File[]>([]);
  const [spec, setSpec] = useState('');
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
      const toRemove = new Set(parsePageSpec(spec, total));
      const keep: number[] = [];
      for (let i = 0; i < total; i++) if (!toRemove.has(i)) keep.push(i);
      if (!keep.length) throw new Error('Saare pages remove nahi kar sakte. Kam se kam 1 page rehna chahiye.');

      const out = await PDFDocument.create();
      const copied = await out.copyPages(src, keep);
      copied.forEach((p) => out.addPage(p));
      const bytes = await out.save();
      downloadBlob(bytesToBlob(bytes, 'application/pdf'), 'rupeshtech-pages-removed.pdf');
      setSuccess(`${toRemove.size} page remove ho gaye. Ab ${keep.length} pages bache hain.`);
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
        hint="Jin pages ko hatana hai unke number likhein"
      />

      <Field label="Pages to remove" hint="Example: 2,5-7 (page 2 aur page 5 se 7 tak hatenge)">
        <input
          className={inputClass}
          value={spec}
          onChange={(e) => setSpec(e.target.value)}
          placeholder="2,5-7"
          inputMode="numeric"
        />
      </Field>

      {error ? <Alert type="error">{error}</Alert> : null}
      {success ? <Alert type="success">{success}</Alert> : null}

      <Button onClick={run} disabled={busy || !files[0] || !spec.trim()} size="lg" className="w-full sm:w-auto">
        {busy ? <Spinner /> : null} {busy ? 'Removing...' : 'Remove Pages & Download'}
      </Button>
    </div>
  );
}
