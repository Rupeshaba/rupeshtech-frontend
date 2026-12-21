'use client';

import { useState } from 'react';
import { PDFDocument } from 'pdf-lib';
import { Button } from '@/components/ui';
import { FileDrop, Alert, Field, Spinner, selectClass } from '@/components/tools/shared';
import { bytesToBlob, friendlyError } from '@/lib/tool-helpers';
import { downloadBlob } from '@/lib/utils';

const A4 = { w: 595.28, h: 841.89 };
const MARGIN = 20;

function loadImage(file: File): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      URL.revokeObjectURL(url);
      resolve(img);
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error(`Image load nahi hui: ${file.name}`));
    };
    img.src = url;
  });
}

async function convertToJpeg(file: File): Promise<ArrayBuffer> {
  const img = await loadImage(file);
  const canvas = document.createElement('canvas');
  canvas.width = img.naturalWidth || img.width;
  canvas.height = img.naturalHeight || img.height;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Browser canvas support nahi karta.');
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.drawImage(img, 0, 0);
  const blob = await new Promise<Blob>((resolve, reject) => {
    canvas.toBlob(
      (b) => (b ? resolve(b) : reject(new Error('Image convert nahi hui.'))),
      'image/jpeg',
      0.92,
    );
  });
  return blob.arrayBuffer();
}

export function JpgToPdf() {
  const [files, setFiles] = useState<File[]>([]);
  const [pageMode, setPageMode] = useState('fit');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  async function run() {
    setError(null);
    setSuccess(null);
    setBusy(true);
    try {
      if (!files.length) throw new Error('Kam se kam 1 image select karein.');
      const doc = await PDFDocument.create();

      for (const file of files) {
        const lower = file.name.toLowerCase();
        let embedded;
        if (file.type === 'image/jpeg' || lower.endsWith('.jpg') || lower.endsWith('.jpeg')) {
          embedded = await doc.embedJpg(await file.arrayBuffer());
        } else if (file.type === 'image/png' || lower.endsWith('.png')) {
          embedded = await doc.embedPng(await file.arrayBuffer());
        } else {
          embedded = await doc.embedJpg(await convertToJpeg(file));
        }

        const iw = embedded.width;
        const ih = embedded.height;

        if (pageMode === 'a4') {
          const page = doc.addPage([A4.w, A4.h]);
          const scale = Math.min((A4.w - MARGIN * 2) / iw, (A4.h - MARGIN * 2) / ih);
          const w = iw * scale;
          const h = ih * scale;
          page.drawImage(embedded, {
            x: (A4.w - w) / 2,
            y: (A4.h - h) / 2,
            width: w,
            height: h,
          });
        } else {
          const page = doc.addPage([iw, ih]);
          page.drawImage(embedded, { x: 0, y: 0, width: iw, height: ih });
        }
      }

      const bytes = await doc.save();
      downloadBlob(bytesToBlob(bytes, 'application/pdf'), 'rupeshtech-images.pdf');
      setSuccess(`${files.length} images se PDF ban gaya (${doc.getPageCount()} pages).`);
    } catch (e) {
      const msg = e instanceof Error ? e.message : '';
      if (/jpg|png|image|parse/i.test(msg)) {
        setError(friendlyError(e));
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
        accept="image/jpeg,image/png,image/webp,image/*"
        multiple
        reorder
        files={files}
        onChange={setFiles}
        label="Images (JPG, PNG, WEBP) select karein"
        hint="Har image ek page banegi • Order badalne ke liye arrows use karein"
      />

      <Field label="Page size">
        <select className={selectClass} value={pageMode} onChange={(e) => setPageMode(e.target.value)}>
          <option value="fit">Fit to image (image jitna bada page)</option>
          <option value="a4">A4 page (center, margin ke saath)</option>
        </select>
      </Field>

      {error ? <Alert type="error">{error}</Alert> : null}
      {success ? <Alert type="success">{success}</Alert> : null}

      <Button onClick={run} disabled={busy || !files.length} size="lg" className="w-full sm:w-auto">
        {busy ? <Spinner /> : null} {busy ? 'Converting...' : 'Convert Images to PDF & Download'}
      </Button>
    </div>
  );
}
