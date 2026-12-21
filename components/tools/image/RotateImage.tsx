'use client';

import { useState } from 'react';
import { Button } from '@/components/ui';
import {
  FileDrop,
  Alert,
  Field,
  Spinner,
  selectClass,
  useObjectUrl,
} from '@/components/tools/shared';
import { canvasToBlob, extForType, loadImage, makeCanvas } from '@/lib/image-helpers';
import { friendlyError } from '@/lib/tool-helpers';
import { downloadBlob, formatBytes } from '@/lib/utils';

export function RotateImage() {
  const [files, setFiles] = useState<File[]>([]);
  const file = files[0];
  const preview = useObjectUrl(file);

  const [angle, setAngle] = useState('90');
  const [flipH, setFlipH] = useState(false);
  const [flipV, setFlipV] = useState(false);
  const [format, setFormat] = useState('image/jpeg');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  async function run() {
    setError(null);
    setSuccess(null);
    setBusy(true);
    try {
      if (!file) throw new Error('Pehle ek image select karein.');
      const img = await loadImage(file);
      const deg = parseInt(angle, 10);
      const rad = (deg * Math.PI) / 180;
      const swap = deg === 90 || deg === 270;
      const cw = swap ? img.naturalHeight : img.naturalWidth;
      const ch = swap ? img.naturalWidth : img.naturalHeight;

      const canvas = makeCanvas(cw, ch);
      const ctx = canvas.getContext('2d');
      if (!ctx) throw new Error('Browser canvas support nahi karta.');
      if (format === 'image/jpeg') {
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, cw, ch);
      }
      ctx.save();
      ctx.translate(cw / 2, ch / 2);
      ctx.rotate(rad);
      if (flipH) ctx.scale(-1, 1);
      if (flipV) ctx.scale(1, -1);
      ctx.drawImage(img, -img.naturalWidth / 2, -img.naturalHeight / 2);
      ctx.restore();

      const blob = await canvasToBlob(canvas, format, 0.92);
      downloadBlob(blob, `rupeshtech-rotated.${extForType(format)}`);
      setSuccess(`Image rotate ho gayi (${cw}×${ch}px, ${formatBytes(blob.size)}).`);
    } catch (e) {
      setError(friendlyError(e));
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="space-y-4">
      <FileDrop
        accept="image/*"
        files={files}
        onChange={(f) => {
          setFiles(f);
          setError(null);
          setSuccess(null);
        }}
        label="Image select karein ya drag & drop karein"
        hint="Rotate aur flip — dono ek saath possible"
      />

      {preview ? (
        <div className="rounded-card border border-border p-4 text-center dark:border-border">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={preview}
            alt="Preview"
            className="mx-auto max-h-64 w-auto rounded-[10px]"
            style={{
              transform: `rotate(${angle}deg) scaleX(${flipH ? -1 : 1}) scaleY(${flipV ? -1 : 1})`,
            }}
          />
        </div>
      ) : null}

      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Rotation">
          <select className={selectClass} value={angle} onChange={(e) => setAngle(e.target.value)}>
            <option value="90">90° Clockwise</option>
            <option value="180">180°</option>
            <option value="270">270° Clockwise</option>
          </select>
        </Field>
        <Field label="Output format">
          <select className={selectClass} value={format} onChange={(e) => setFormat(e.target.value)}>
            <option value="image/jpeg">JPG</option>
            <option value="image/png">PNG</option>
          </select>
        </Field>
      </div>

      <div className="flex flex-wrap gap-5">
        <label className="inline-flex cursor-pointer items-center gap-2 text-sm font-semibold">
          <input
            type="checkbox"
            checked={flipH}
            onChange={(e) => setFlipH(e.target.checked)}
            className="h-4 w-4 rounded border-border-strong accent-primary-600"
          />
          Horizontal flip
        </label>
        <label className="inline-flex cursor-pointer items-center gap-2 text-sm font-semibold">
          <input
            type="checkbox"
            checked={flipV}
            onChange={(e) => setFlipV(e.target.checked)}
            className="h-4 w-4 rounded border-border-strong accent-primary-600"
          />
          Vertical flip
        </label>
      </div>

      {error ? <Alert type="error">{error}</Alert> : null}
      {success ? <Alert type="success">{success}</Alert> : null}

      <Button onClick={run} disabled={busy || !file} size="lg" className="w-full sm:w-auto">
        {busy ? <Spinner /> : null} {busy ? 'Rotating...' : 'Rotate Image & Download'}
      </Button>
    </div>
  );
}
