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
  BlobImage,
} from '@/components/tools/shared';
import { canvasToBlob, extForType, loadImage, makeCanvas } from '@/lib/image-helpers';
import { friendlyError } from '@/lib/tool-helpers';
import { downloadBlob, formatBytes } from '@/lib/utils';

const defaults = {
  brightness: 100,
  contrast: 100,
  saturation: 100,
  grayscale: 0,
  sepia: 0,
  blur: 0,
};

export function PhotoEditor() {
  const [files, setFiles] = useState<File[]>([]);
  const file = files[0];
  const preview = useObjectUrl(file);

  const [brightness, setBrightness] = useState(defaults.brightness);
  const [contrast, setContrast] = useState(defaults.contrast);
  const [saturation, setSaturation] = useState(defaults.saturation);
  const [grayscale, setGrayscale] = useState(defaults.grayscale);
  const [sepia, setSepia] = useState(defaults.sepia);
  const [blur, setBlur] = useState(defaults.blur);
  const [format, setFormat] = useState('image/jpeg');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [result, setResult] = useState<Blob | null>(null);

  const filter = `brightness(${brightness}%) contrast(${contrast}%) saturate(${saturation}%) grayscale(${grayscale}%) sepia(${sepia}%) blur(${blur}px)`;

  function resetFilters() {
    setBrightness(defaults.brightness);
    setContrast(defaults.contrast);
    setSaturation(defaults.saturation);
    setGrayscale(defaults.grayscale);
    setSepia(defaults.sepia);
    setBlur(defaults.blur);
  }

  async function run() {
    setError(null);
    setSuccess(null);
    setResult(null);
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
      ctx.filter = filter;
      ctx.drawImage(img, 0, 0);
      ctx.filter = 'none';

      const blob = await canvasToBlob(canvas, format, 0.93);
      setResult(blob);
      downloadBlob(blob, `rupeshtech-edited.${extForType(format)}`);
      setSuccess(`Photo edit ho gayi (${formatBytes(blob.size)}). Download start ho gaya.`);
    } catch (e) {
      setError(friendlyError(e));
    } finally {
      setBusy(false);
    }
  }

  const sliders = [
    { label: 'Brightness', value: brightness, set: setBrightness, min: 0, max: 200, unit: '%' },
    { label: 'Contrast', value: contrast, set: setContrast, min: 0, max: 200, unit: '%' },
    { label: 'Saturation', value: saturation, set: setSaturation, min: 0, max: 200, unit: '%' },
    { label: 'Grayscale', value: grayscale, set: setGrayscale, min: 0, max: 100, unit: '%' },
    { label: 'Sepia', value: sepia, set: setSepia, min: 0, max: 100, unit: '%' },
    { label: 'Blur', value: blur, set: setBlur, min: 0, max: 10, unit: 'px' },
  ];

  return (
    <div className="space-y-4">
      <FileDrop
        accept="image/*"
        files={files}
        onChange={(f) => {
          setFiles(f);
          setResult(null);
          setError(null);
          setSuccess(null);
        }}
        label="Photo select karein ya drag & drop karein"
        hint="Brightness, contrast, saturation, grayscale, sepia aur blur"
      />

      {preview ? (
        <div className="rounded-card border border-border p-3 text-center dark:border-border">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={preview}
            alt="Preview"
            className="mx-auto max-h-72 w-auto rounded-[10px]"
            style={{ filter }}
          />
          <p className="mt-2 text-xs muted">Live preview</p>
        </div>
      ) : null}

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {sliders.map((s) => (
          <label key={s.label} className="block">
            <span className="mb-1.5 flex items-center justify-between text-xs font-bold uppercase tracking-wider text-muted dark:text-muted">
              {s.label}
              <span className="rounded-md bg-surface-2 px-1.5 py-0.5 text-[11px] font-bold text-text-soft dark:bg-surface-2 dark:text-text-soft">
                {s.value}
                {s.unit}
              </span>
            </span>
            <input
              type="range"
              min={s.min}
              max={s.max}
              value={s.value}
              onChange={(e) => s.set(parseInt(e.target.value, 10))}
              className="h-2 w-full cursor-pointer appearance-none rounded-full bg-border accent-primary-600 dark:bg-border-strong"
            />
          </label>
        ))}
      </div>

      <div className="flex flex-wrap items-end gap-4">
        <Field label="Output format">
          <select className={selectClass} value={format} onChange={(e) => setFormat(e.target.value)}>
            <option value="image/jpeg">JPG</option>
            <option value="image/png">PNG</option>
          </select>
        </Field>
        <Button type="button" variant="outline" size="md" onClick={resetFilters}>
          Reset Filters
        </Button>
      </div>

      {error ? <Alert type="error">{error}</Alert> : null}
      {success ? <Alert type="success">{success}</Alert> : null}

      <Button onClick={run} disabled={busy || !file} size="lg" className="w-full sm:w-auto">
        {busy ? <Spinner /> : null} {busy ? 'Applying filters...' : 'Apply Filters & Download'}
      </Button>

      {result ? (
        <div className="rounded-card border border-border p-4 text-center dark:border-border">
          <BlobImage
            blob={result}
            alt="Edited photo result"
            className="mx-auto max-h-80 w-auto rounded-[10px]"
          />
        </div>
      ) : null}
    </div>
  );
}
