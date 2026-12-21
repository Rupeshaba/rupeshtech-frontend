'use client';

import { useState } from 'react';
import { degrees } from 'pdf-lib';
import { Button } from '@/components/ui';
import { FileDrop, Alert, Field, Spinner, selectClass } from '@/components/tools/shared';
import { bytesToBlob, friendlyError, loadPdf } from '@/lib/tool-helpers';
import { downloadBlob } from '@/lib/utils';

export function RotatePdf() {
  const [files, setFiles] = useState<File[]>([]);
  const [angle, setAngle] = useState('90');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  async function run() {
    setError(null);
    setSuccess(null);
    setBusy(true);
    try {
      if (!files[0]) throw new Error('Pehle ek PDF file select karein.');
      const doc = await loadPdf(files[0]);
      const add = parseInt(angle, 10);
      for (const page of doc.getPages()) {
        const current = page.getRotation().angle;
        page.setRotation(degrees((current + add) % 360));
      }
      const bytes = await doc.save();
      downloadBlob(bytesToBlob(bytes, 'application/pdf'), 'rupeshtech-rotated.pdf');
      setSuccess(`Saare ${doc.getPageCount()} pages ${add}° rotate ho gaye.`);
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
        hint="Saare pages rotate honge"
      />

      <Field label="Rotation angle">
        <select className={selectClass} value={angle} onChange={(e) => setAngle(e.target.value)}>
          <option value="90">90° Clockwise</option>
          <option value="180">180°</option>
          <option value="270">270° Clockwise (90° Anti-clockwise)</option>
        </select>
      </Field>

      {error ? <Alert type="error">{error}</Alert> : null}
      {success ? <Alert type="success">{success}</Alert> : null}

      <Button onClick={run} disabled={busy || !files[0]} size="lg" className="w-full sm:w-auto">
        {busy ? <Spinner /> : null} {busy ? 'Rotating...' : 'Rotate PDF & Download'}
      </Button>
    </div>
  );
}
