'use client';

import { useEffect, useState } from 'react';
import { Button } from '@/components/ui';
import { FileDrop, Alert, Field, Spinner, selectClass, useObjectUrl } from '@/components/tools/shared';
import { canvasToBlob, extForType, loadImage, makeCanvas } from '@/lib/image-helpers';
import { friendlyError } from '@/lib/tool-helpers';
import { downloadBlob, formatBytes } from '@/lib/utils';

export function ConvertImage() {
  const [files, setFiles] = useState<File[]>([]);
  const file = files[0];
  const preview = useObjectUrl(file);

  const [format, setFormat] = useState('image/png');
  const [quality, setQuality] = useState('0.92');
  const [natural, setNatural] = useState<{ w: number; h: number } | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  useEffect(() => {
    if (!file) {
      setNatural(null);
      return;
    }
    let cancelled = false;
    loadImage(file)
      .then((img) => {
        if (!cancelled) setNatural({ w: img.naturalWidth, h: img.naturalHeight });
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, [file]);

  async function run() {
    setError(null);
    setSuccess(null);
    setBusy(true);
    try {
      if (!file) throw new Error('Pehle ek image select karein.');
      const img = await loadImage(file);
      const canvas = makeCanvas(img.naturalWidth, img.naturalHeight);
      const ctx = canvas.getContext('2d');
      if (!ctx) throw new Error('Browser canvas support nahi karta.');
      if (format === 'image/jpeg') {
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
      }
      ctx.drawImage(img, 0, 0);
      const blob = await canvasToBlob(canvas, format, parseFloat(quality) || 0.92);
      const base = file.name.replace(/\.[^.]+$/, '') || 'image';
      downloadBlob(blob, `${base}.${extForType(format)}`);
      setSuccess(
        `${format.split('/')[1].toUpperCase()} me convert ho gayi (${formatBytes(blob.size)}).`,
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
        accept="image/*"
        files={files}
        onChange={(f) => {
          setFiles(f);
          setError(null);
          setSuccess(null);
        }}
        label="Image select karein ya drag & drop karein"
        hint="JPG, PNG, WEBP, GIF (first frame) — browser me convert hoga"
      />

      {preview ? (
        <div className="flex items-center gap-4 rounded-card border border-border p-3 dark:border-border">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={preview}
            alt="Preview"
            className="h-20 w-20 rounded-[10px] bg-surface-2 object-contain dark:bg-surface-2"
          />
          <div className="text-sm">
            <p className="font-bold">Current file</p>
            <p className="muted">
              {natural ? `${natural.w} × ${natural.h} px` : ''} · {file ? formatBytes(file.size) : ''} ·{' '}
              {file?.type || 'image'}
            </p>
          </div>
        </div>
      ) : null}

      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Convert to">
          <select className={selectClass} value={format} onChange={(e) => setFormat(e.target.value)}>
            <option value="image/png">PNG</option>
            <option value="image/jpeg">JPG</option>
            <option value="image/webp">WEBP</option>
          </select>
        </Field>
        <Field label="Quality">
          <select className={selectClass} value={quality} onChange={(e) => setQuality(e.target.value)}>
            <option value="0.92">Best (92%)</option>
            <option value="0.8">High (80%)</option>
            <option value="0.65">Medium (65%)</option>
          </select>
        </Field>
      </div>

      {error ? <Alert type="error">{error}</Alert> : null}
      {success ? <Alert type="success">{success}</Alert> : null}

      <Button onClick={run} disabled={busy || !file} size="lg" className="w-full sm:w-auto">
        {busy ? <Spinner /> : null} {busy ? 'Converting...' : 'Convert Image & Download'}
      </Button>
    </div>
  );
}
