'use client';

import { useEffect, useState } from 'react';
import imageCompression from 'browser-image-compression';
import { Button } from '@/components/ui';
import { FileDrop, Alert, Field, Spinner, inputClass, useObjectUrl } from '@/components/tools/shared';
import { loadImage } from '@/lib/image-helpers';
import { friendlyError } from '@/lib/tool-helpers';
import { downloadBlob, formatBytes } from '@/lib/utils';

function extFor(file: File) {
  const t = file.type;
  if (t === 'image/png') return 'png';
  if (t === 'image/webp') return 'webp';
  return 'jpg';
}

export function CompressImage() {
  const [files, setFiles] = useState<File[]>([]);
  const file = files[0];
  const preview = useObjectUrl(file);

  const [targetKb, setTargetKb] = useState('100');
  const [maxDim, setMaxDim] = useState('');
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
      const kb = Math.max(10, parseInt(targetKb, 10) || 100);
      const options: {
        maxSizeMB: number;
        useWebWorker: boolean;
        initialQuality: number;
        maxWidthOrHeight?: number;
      } = {
        maxSizeMB: kb / 1024,
        useWebWorker: true,
        initialQuality: 0.9,
      };
      const dim = parseInt(maxDim, 10);
      if (dim > 0) options.maxWidthOrHeight = Math.min(10000, dim);

      const out = await imageCompression(file, options);
      const name = file.name.replace(/\.[^.]+$/, '') || 'image';
      downloadBlob(out, `${name}-compressed.${extFor(out)}`);
      setSuccess(
        `Original ${formatBytes(file.size)} → Compressed ${formatBytes(out.size)} (target ~${kb} KB). Download start ho gaya.`,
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
        accept="image/jpeg,image/png,image/webp,image/*"
        files={files}
        onChange={(f) => {
          setFiles(f);
          setError(null);
          setSuccess(null);
        }}
        label="Image select karein ya drag & drop karein"
        hint="JPG, PNG, WEBP — compression browser me hoti hai"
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
            <p className="font-bold">Original file</p>
            <p className="muted">
              {natural ? `${natural.w} × ${natural.h} px` : ''} · {formatBytes(file!.size)}
            </p>
          </div>
        </div>
      ) : null}

      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Target size (KB)" hint="Form ke liye common: 20, 50, 100, 200 KB">
          <input
            type="number"
            min={10}
            max={5000}
            className={inputClass}
            value={targetKb}
            onChange={(e) => setTargetKb(e.target.value)}
          />
        </Field>
        <Field label="Max width/height (px) — optional" hint="Khali chhod dein to dimensions same rahenge">
          <input
            type="number"
            min={100}
            max={10000}
            className={inputClass}
            value={maxDim}
            onChange={(e) => setMaxDim(e.target.value)}
            placeholder="e.g. 1600"
          />
        </Field>
      </div>

      {error ? <Alert type="error">{error}</Alert> : null}
      {success ? <Alert type="success">{success}</Alert> : null}

      <Button onClick={run} disabled={busy || !file} size="lg" className="w-full sm:w-auto">
        {busy ? <Spinner /> : null} {busy ? 'Compressing...' : 'Compress Image & Download'}
      </Button>
    </div>
  );
}
