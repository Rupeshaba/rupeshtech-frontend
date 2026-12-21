'use client';

import { useState } from 'react';
import { Button } from '@/components/ui';
import {
  FileDrop,
  Alert,
  Field,
  Spinner,
  inputClass,
  selectClass,
  BlobImage,
} from '@/components/tools/shared';
import { canvasToBlob, clampInt, loadImage, makeCanvas } from '@/lib/image-helpers';
import { friendlyError } from '@/lib/tool-helpers';
import { downloadBlob, formatBytes } from '@/lib/utils';

export function PhotoSignatureJoiner() {
  const [photoFiles, setPhotoFiles] = useState<File[]>([]);
  const [signFiles, setSignFiles] = useState<File[]>([]);
  const [layout, setLayout] = useState('vertical');
  const [target, setTarget] = useState('300');
  const [gap, setGap] = useState('12');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [result, setResult] = useState<Blob | null>(null);

  async function run() {
    setError(null);
    setSuccess(null);
    setResult(null);
    setBusy(true);
    try {
      if (!photoFiles[0]) throw new Error('Pehle photo select karein.');
      if (!signFiles[0]) throw new Error('Signature image select karein.');
      const photo = await loadImage(photoFiles[0]);
      const sign = await loadImage(signFiles[0]);
      const t = clampInt(parseInt(target, 10), 40, 2000);
      const g = clampInt(parseInt(gap, 10), 0, 200);

      let canvas: HTMLCanvasElement;
      let drawPhoto: [number, number, number, number];
      let drawSign: [number, number, number, number];

      if (layout === 'vertical') {
        const pw = t;
        const ph = Math.max(1, Math.round(photo.naturalHeight * (pw / photo.naturalWidth)));
        const sw = t;
        const sh = Math.max(1, Math.round(sign.naturalHeight * (sw / sign.naturalWidth)));
        canvas = makeCanvas(t, ph + g + sh);
        drawPhoto = [0, 0, pw, ph];
        drawSign = [0, ph + g, sw, sh];
      } else {
        const ph = t;
        const pw = Math.max(1, Math.round(photo.naturalWidth * (ph / photo.naturalHeight)));
        const sh = t;
        const sw = Math.max(1, Math.round(sign.naturalWidth * (sh / sign.naturalHeight)));
        canvas = makeCanvas(pw + g + sw, t);
        drawPhoto = [0, 0, pw, ph];
        drawSign = [pw + g, 0, sw, sh];
      }

      const ctx = canvas.getContext('2d');
      if (!ctx) throw new Error('Browser canvas support nahi karta.');
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.imageSmoothingQuality = 'high';
      ctx.drawImage(photo, ...drawPhoto);
      ctx.drawImage(sign, ...drawSign);

      const blob = await canvasToBlob(canvas, 'image/jpeg', 0.93);
      setResult(blob);
      downloadBlob(blob, 'rupeshtech-photo-signature.jpg');
      setSuccess(
        `Photo + Signature join ho gaye (${canvas.width}×${canvas.height}px, ${formatBytes(blob.size)}).`,
      );
    } catch (e) {
      setError(friendlyError(e));
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <p className="mb-2 text-xs font-bold uppercase tracking-wider text-muted">1. Photo</p>
          <FileDrop
            accept="image/*"
            files={photoFiles}
            onChange={(f) => {
              setPhotoFiles(f);
              setResult(null);
              setError(null);
              setSuccess(null);
            }}
            label="Photo select karein"
            hint="Passport size photo"
          />
        </div>
        <div>
          <p className="mb-2 text-xs font-bold uppercase tracking-wider text-muted">2. Signature</p>
          <FileDrop
            accept="image/*"
            files={signFiles}
            onChange={(f) => {
              setSignFiles(f);
              setResult(null);
              setError(null);
              setSuccess(null);
            }}
            label="Signature select karein"
            hint="Signature image (JPG/PNG)"
          />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <Field label="Layout">
          <select className={selectClass} value={layout} onChange={(e) => setLayout(e.target.value)}>
            <option value="vertical">Photo upar, Signature neeche</option>
            <option value="horizontal">Photo left, Signature right</option>
          </select>
        </Field>
        <Field label={layout === 'vertical' ? 'Output width (px)' : 'Output height (px)'}>
          <input
            type="number"
            min={40}
            max={2000}
            className={inputClass}
            value={target}
            onChange={(e) => setTarget(e.target.value)}
          />
        </Field>
        <Field label="Gap between (px)">
          <input
            type="number"
            min={0}
            max={200}
            className={inputClass}
            value={gap}
            onChange={(e) => setGap(e.target.value)}
          />
        </Field>
      </div>

      {error ? <Alert type="error">{error}</Alert> : null}
      {success ? <Alert type="success">{success}</Alert> : null}

      <Button
        onClick={run}
        disabled={busy || !photoFiles[0] || !signFiles[0]}
        size="lg"
        className="w-full sm:w-auto"
      >
        {busy ? <Spinner /> : null} {busy ? 'Joining...' : 'Join Photo & Signature'}
      </Button>

      {result ? (
        <div className="rounded-card border border-border p-4 text-center dark:border-border">
          <BlobImage
            blob={result}
            alt="Joined photo and signature"
            className="mx-auto max-h-80 w-auto rounded-[10px]"
          />
        </div>
      ) : null}
    </div>
  );
}
