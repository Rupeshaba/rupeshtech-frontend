'use client';

import { useEffect, useState } from 'react';
import { Button } from '@/components/ui';
import {
  FileDrop,
  Alert,
  Field,
  Spinner,
  inputClass,
  selectClass,
  useObjectUrl,
} from '@/components/tools/shared';
import { canvasToBlob, clampInt, extForType, loadImage, makeCanvas } from '@/lib/image-helpers';
import { friendlyError } from '@/lib/tool-helpers';
import { downloadBlob, formatBytes } from '@/lib/utils';

export function ResizeImage() {
  const [files, setFiles] = useState<File[]>([]);
  const file = files[0];
  const preview = useObjectUrl(file);

  const [natural, setNatural] = useState<{ w: number; h: number } | null>(null);
  const [width, setWidth] = useState('');
  const [height, setHeight] = useState('');
  const [lock, setLock] = useState(true);
  const [format, setFormat] = useState('image/jpeg');
  const [quality, setQuality] = useState('0.92');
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
        if (cancelled) return;
        setNatural({ w: img.naturalWidth, h: img.naturalHeight });
        setWidth(String(img.naturalWidth));
        setHeight(String(img.naturalHeight));
      })
      .catch((e) => setError(friendlyError(e)));
    return () => {
      cancelled = true;
    };
  }, [file]);

  function changeWidth(v: string) {
    setWidth(v);
    if (lock && natural) {
      const w = parseInt(v, 10);
      if (w > 0) setHeight(String(Math.max(1, Math.round(w / (natural.w / natural.h)))));
    }
  }

  function changeHeight(v: string) {
    setHeight(v);
    if (lock && natural) {
      const h = parseInt(v, 10);
      if (h > 0) setWidth(String(Math.max(1, Math.round(h * (natural.w / natural.h)))));
    }
  }

  async function run() {
    setError(null);
    setSuccess(null);
    setBusy(true);
    try {
      if (!file) throw new Error('Pehle ek image select karein.');
      const img = await loadImage(file);
      const tw = clampInt(parseInt(width, 10), 1, 12000);
      const th = clampInt(parseInt(height, 10), 1, 12000);
      const canvas = makeCanvas(tw, th);
      const ctx = canvas.getContext('2d');
      if (!ctx) throw new Error('Browser canvas support nahi karta.');
      if (format === 'image/jpeg') {
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, tw, th);
      }
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'high';
      ctx.drawImage(img, 0, 0, tw, th);
      const blob = await canvasToBlob(canvas, format, parseFloat(quality) || 0.92);
      downloadBlob(blob, `rupeshtech-resized.${extForType(format)}`);
      setSuccess(`Image ${tw}×${th}px me resize ho gayi (${formatBytes(blob.size)}).`);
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
        hint="JPG, PNG, WEBP — browser me hi process hoga"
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
            <p className="font-bold">Original size</p>
            <p className="muted">
              {natural ? `${natural.w} × ${natural.h} px` : 'Loading...'} ·{' '}
              {file ? formatBytes(file.size) : ''}
            </p>
          </div>
        </div>
      ) : null}

      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Width (pixels)">
          <input
            type="number"
            min={1}
            max={12000}
            className={inputClass}
            value={width}
            onChange={(e) => changeWidth(e.target.value)}
          />
        </Field>
        <Field label="Height (pixels)">
          <input
            type="number"
            min={1}
            max={12000}
            className={inputClass}
            value={height}
            onChange={(e) => changeHeight(e.target.value)}
          />
        </Field>
      </div>

      <label className="inline-flex cursor-pointer items-center gap-2 text-sm font-semibold">
        <input
          type="checkbox"
          checked={lock}
          onChange={(e) => setLock(e.target.checked)}
          className="h-4 w-4 rounded border-border-strong accent-primary-600"
        />
        Aspect ratio lock karein
      </label>

      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Output format">
          <select className={selectClass} value={format} onChange={(e) => setFormat(e.target.value)}>
            <option value="image/jpeg">JPG (chhoti file)</option>
            <option value="image/png">PNG (transparent support)</option>
            <option value="image/webp">WEBP (modern, chhoti)</option>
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
        {busy ? <Spinner /> : null} {busy ? 'Resizing...' : 'Resize Image & Download'}
      </Button>
    </div>
  );
}
