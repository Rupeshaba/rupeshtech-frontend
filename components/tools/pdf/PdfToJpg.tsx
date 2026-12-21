'use client';

import { useState } from 'react';
import { Button } from '@/components/ui';
import {
  FileDrop,
  Alert,
  Field,
  Spinner,
  selectClass,
  BlobImage,
} from '@/components/tools/shared';
import { friendlyError } from '@/lib/tool-helpers';
import { downloadBlob } from '@/lib/utils';

const PDFJS_URL: string = '/pdf.min.mjs';

interface PdfPage {
  getViewport: (params: { scale: number }) => { width: number; height: number };
  render: (params: {
    canvas: HTMLCanvasElement;
    canvasContext: CanvasRenderingContext2D;
    viewport: unknown;
  }) => { promise: Promise<void> };
}

interface PdfDoc {
  numPages: number;
  getPage: (n: number) => Promise<PdfPage>;
}

interface PdfjsModule {
  GlobalWorkerOptions: { workerSrc: string };
  getDocument: (src: { data: Uint8Array }) => { promise: Promise<PdfDoc> };
}

export function PdfToJpg() {
  const [files, setFiles] = useState<File[]>([]);
  const [scale, setScale] = useState('1.5');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [results, setResults] = useState<{ name: string; blob: Blob }[]>([]);

  async function run() {
    setError(null);
    setSuccess(null);
    setResults([]);
    setBusy(true);
    try {
      if (!files[0]) throw new Error('Pehle ek PDF file select karein.');
      const pdfjs = (await import(/* webpackIgnore: true */ PDFJS_URL)) as PdfjsModule;
      pdfjs.GlobalWorkerOptions.workerSrc = '/pdf.worker.min.mjs';

      const data = new Uint8Array(await files[0].arrayBuffer());
      const pdf = await pdfjs.getDocument({ data }).promise;
      const scaleVal = Math.min(3, Math.max(0.5, parseFloat(scale) || 1.5));

      const blobs: { name: string; blob: Blob }[] = [];
      for (let i = 1; i <= pdf.numPages; i++) {
        const page = await pdf.getPage(i);
        const viewport = page.getViewport({ scale: scaleVal });
        const canvas = document.createElement('canvas');
        canvas.width = Math.max(1, Math.floor(viewport.width));
        canvas.height = Math.max(1, Math.floor(viewport.height));
        const ctx = canvas.getContext('2d');
        if (!ctx) throw new Error('Browser canvas support nahi karta.');
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        await page.render({ canvas, canvasContext: ctx, viewport }).promise;
        const blob = await new Promise<Blob>((resolve, reject) => {
          canvas.toBlob(
            (b) => (b ? resolve(b) : reject(new Error('Page convert nahi hua.'))),
            'image/jpeg',
            0.92,
          );
        });
        blobs.push({ name: `page-${String(i).padStart(2, '0')}.jpg`, blob });
      }

      if (!blobs.length) throw new Error('PDF me koi page nahi mila.');
      setResults(blobs);

      if (blobs.length === 1) {
        downloadBlob(blobs[0].blob, blobs[0].name);
        setSuccess('1 page convert ho gaya. JPG download start ho gaya.');
      } else {
        const JSZip = (await import('jszip')).default;
        const zip = new JSZip();
        blobs.forEach((b) => zip.file(b.name, b.blob));
        const zipBlob = await zip.generateAsync({ type: 'blob' });
        downloadBlob(zipBlob, 'rupeshtech-pdf-images.zip');
        setSuccess(`${blobs.length} pages convert ho gaye. ZIP download start ho gaya.`);
      }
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
          setResults([]);
          setError(null);
          setSuccess(null);
        }}
        label="PDF file select karein"
        hint="Har page JPG image me convert hogi"
      />

      <Field label="Quality / Size">
        <select className={selectClass} value={scale} onChange={(e) => setScale(e.target.value)}>
          <option value="1">Normal (1x)</option>
          <option value="1.5">High (1.5x) — Recommended</option>
          <option value="2">Very High (2x)</option>
          <option value="3">Maximum (3x, bada file)</option>
        </select>
      </Field>

      {error ? <Alert type="error">{error}</Alert> : null}
      {success ? <Alert type="success">{success}</Alert> : null}

      <Button onClick={run} disabled={busy || !files[0]} size="lg" className="w-full sm:w-auto">
        {busy ? <Spinner /> : null} {busy ? 'Converting pages...' : 'Convert PDF to JPG & Download'}
      </Button>

      {results.length ? (
        <div>
          <p className="mb-2 text-xs font-bold uppercase tracking-wider text-muted">
            Preview ({results.length} page{results.length > 1 ? 's' : ''})
          </p>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
            {results.slice(0, 8).map((r) => (
              <div
                key={r.name}
                className="overflow-hidden rounded-[10px] border border-border bg-surface dark:border-border dark:bg-surface"
              >
                <BlobImage blob={r.blob} alt={r.name} className="h-40 w-full object-contain" />
                <div className="flex items-center justify-between gap-2 border-t border-border px-2.5 py-1.5 dark:border-border">
                  <span className="truncate text-[11px] font-semibold">{r.name}</span>
                  <button
                    type="button"
                    onClick={() => downloadBlob(r.blob, r.name)}
                    className="text-[11px] font-bold text-primary-600 hover:underline dark:text-primary-400"
                  >
                    Download
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : null}
    </div>
  );
}
