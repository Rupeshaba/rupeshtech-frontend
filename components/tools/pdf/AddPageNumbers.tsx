'use client';

import { useState } from 'react';
import { StandardFonts, rgb } from 'pdf-lib';
import { Button } from '@/components/ui';
import { FileDrop, Alert, Field, Spinner, inputClass, selectClass } from '@/components/tools/shared';
import { bytesToBlob, friendlyError, loadPdf } from '@/lib/tool-helpers';
import { downloadBlob } from '@/lib/utils';

const positions = [
  { value: 'bottom-center', label: 'Bottom Center' },
  { value: 'bottom-left', label: 'Bottom Left' },
  { value: 'bottom-right', label: 'Bottom Right' },
  { value: 'top-center', label: 'Top Center' },
  { value: 'top-left', label: 'Top Left' },
  { value: 'top-right', label: 'Top Right' },
];

export function AddPageNumbers() {
  const [files, setFiles] = useState<File[]>([]);
  const [position, setPosition] = useState('bottom-center');
  const [start, setStart] = useState('1');
  const [fontSize, setFontSize] = useState('12');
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
      const font = await doc.embedFont(StandardFonts.Helvetica);
      const size = Math.min(48, Math.max(8, parseFloat(fontSize) || 12));
      const startNum = Math.max(0, parseInt(start, 10) || 1);
      const margin = 24;

      doc.getPages().forEach((page, i) => {
        const { width, height } = page.getSize();
        const text = String(startNum + i);
        const tw = font.widthOfTextAtSize(text, size);
        const th = font.heightAtSize(size);
        let x = (width - tw) / 2;
        let y = margin;

        if (position === 'bottom-left') x = margin;
        if (position === 'bottom-right') x = width - tw - margin;
        if (position === 'top-left') {
          x = margin;
          y = height - th - margin;
        }
        if (position === 'top-center') y = height - th - margin;
        if (position === 'top-right') {
          x = width - tw - margin;
          y = height - th - margin;
        }

        page.drawText(text, { x, y, size, font, color: rgb(0.25, 0.25, 0.25) });
      });

      const bytes = await doc.save();
      downloadBlob(bytesToBlob(bytes, 'application/pdf'), 'rupeshtech-numbered.pdf');
      setSuccess(`${doc.getPageCount()} pages par page numbers add ho gaye.`);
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
        hint="Har page par number add hoga"
      />

      <div className="grid gap-4 sm:grid-cols-3">
        <Field label="Position">
          <select className={selectClass} value={position} onChange={(e) => setPosition(e.target.value)}>
            {positions.map((p) => (
              <option key={p.value} value={p.value}>
                {p.label}
              </option>
            ))}
          </select>
        </Field>
        <Field label="Start number">
          <input
            type="number"
            min={0}
            className={inputClass}
            value={start}
            onChange={(e) => setStart(e.target.value)}
          />
        </Field>
        <Field label="Font size">
          <input
            type="number"
            min={8}
            max={48}
            className={inputClass}
            value={fontSize}
            onChange={(e) => setFontSize(e.target.value)}
          />
        </Field>
      </div>

      {error ? <Alert type="error">{error}</Alert> : null}
      {success ? <Alert type="success">{success}</Alert> : null}

      <Button onClick={run} disabled={busy || !files[0]} size="lg" className="w-full sm:w-auto">
        {busy ? <Spinner /> : null} {busy ? 'Adding numbers...' : 'Add Page Numbers & Download'}
      </Button>
    </div>
  );
}
