'use client';

import { useState } from 'react';
import { StandardFonts, degrees, rgb } from 'pdf-lib';
import { Button } from '@/components/ui';
import { FileDrop, Alert, Field, Spinner, inputClass, selectClass } from '@/components/tools/shared';
import { bytesToBlob, friendlyError, loadPdf } from '@/lib/tool-helpers';
import { downloadBlob } from '@/lib/utils';

export function WatermarkPdf() {
  const [files, setFiles] = useState<File[]>([]);
  const [text, setText] = useState('RupeshTech');
  const [opacity, setOpacity] = useState('0.3');
  const [angle, setAngle] = useState('45');
  const [fontSize, setFontSize] = useState('50');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  async function run() {
    setError(null);
    setSuccess(null);
    setBusy(true);
    try {
      if (!files[0]) throw new Error('Pehle ek PDF file select karein.');
      if (!text.trim()) throw new Error('Watermark text likhein.');

      const doc = await loadPdf(files[0]);
      const font = await doc.embedFont(StandardFonts.HelveticaBold);
      const size = Math.min(200, Math.max(12, parseFloat(fontSize) || 50));
      const op = Math.min(1, Math.max(0.05, parseFloat(opacity) || 0.3));
      const angleVal = parseInt(angle, 10);
      const rad = (angleVal * Math.PI) / 180;
      const label = text.trim();

      for (const page of doc.getPages()) {
        const { width, height } = page.getSize();
        const tw = font.widthOfTextAtSize(label, size);
        const x = width / 2 - (tw / 2) * Math.cos(rad) + (size / 2) * Math.sin(rad);
        const y = height / 2 - (tw / 2) * Math.sin(rad) - (size / 2) * Math.cos(rad);
        page.drawText(label, {
          x,
          y,
          size,
          font,
          color: rgb(0.45, 0.45, 0.45),
          opacity: op,
          rotate: degrees(angleVal),
        });
      }

      const bytes = await doc.save();
      downloadBlob(bytesToBlob(bytes, 'application/pdf'), 'rupeshtech-watermarked.pdf');
      setSuccess(`Watermark ${doc.getPageCount()} pages par lag gaya.`);
    } catch (e) {
      const msg = e instanceof Error ? e.message : '';
      if (/WinAnsi|cannot encode|encode/i.test(msg)) {
        setError('Watermark text English me likhein — standard PDF font Hindi characters support nahi karta.');
      } else {
        setError(friendlyError(e));
      }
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
        hint="Watermark text English me best kaam karta hai"
      />

      <Field label="Watermark text">
        <input
          className={inputClass}
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="RupeshTech"
        />
      </Field>

      <div className="grid gap-4 sm:grid-cols-3">
        <Field label="Opacity">
          <select className={selectClass} value={opacity} onChange={(e) => setOpacity(e.target.value)}>
            <option value="0.1">10% (Halka)</option>
            <option value="0.2">20%</option>
            <option value="0.3">30% (Recommended)</option>
            <option value="0.5">50%</option>
            <option value="0.7">70% (Gehra)</option>
          </select>
        </Field>
        <Field label="Angle">
          <select className={selectClass} value={angle} onChange={(e) => setAngle(e.target.value)}>
            <option value="0">0° (Horizontal)</option>
            <option value="30">30°</option>
            <option value="45">45° (Diagonal)</option>
            <option value="90">90° (Vertical)</option>
          </select>
        </Field>
        <Field label="Font size">
          <input
            type="number"
            min={12}
            max={200}
            className={inputClass}
            value={fontSize}
            onChange={(e) => setFontSize(e.target.value)}
          />
        </Field>
      </div>

      {error ? <Alert type="error">{error}</Alert> : null}
      {success ? <Alert type="success">{success}</Alert> : null}

      <Button onClick={run} disabled={busy || !files[0]} size="lg" className="w-full sm:w-auto">
        {busy ? <Spinner /> : null} {busy ? 'Adding watermark...' : 'Watermark PDF & Download'}
      </Button>
    </div>
  );
}
