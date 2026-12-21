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
  useObjectUrl,
  BlobImage,
} from '@/components/tools/shared';
import { canvasToBlob, loadImage, makeCanvas } from '@/lib/image-helpers';
import { friendlyError } from '@/lib/tool-helpers';
import { downloadBlob, formatBytes } from '@/lib/utils';

const positions: { value: string; label: string }[] = [
  { value: 'top-left', label: 'Top Left' },
  { value: 'top-center', label: 'Top Center' },
  { value: 'top-right', label: 'Top Right' },
  { value: 'middle-left', label: 'Middle Left' },
  { value: 'center', label: 'Center' },
  { value: 'middle-right', label: 'Middle Right' },
  { value: 'bottom-left', label: 'Bottom Left' },
  { value: 'bottom-center', label: 'Bottom Center' },
  { value: 'bottom-right', label: 'Bottom Right (Recommended)' },
];

export function WatermarkImage() {
  const [files, setFiles] = useState<File[]>([]);
  const file = files[0];
  const preview = useObjectUrl(file);

  const [text, setText] = useState('RupeshTech');
  const [position, setPosition] = useState('bottom-right');
  const [fontSize, setFontSize] = useState('36');
  const [opacity, setOpacity] = useState('0.8');
  const [color, setColor] = useState('#ffffff');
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
      if (!file) throw new Error('Pehle ek image select karein.');
      if (!text.trim()) throw new Error('Watermark text likhein.');

      const img = await loadImage(file);
      const W = img.naturalWidth;
      const H = img.naturalHeight;
      const canvas = makeCanvas(W, H);
      const ctx = canvas.getContext('2d');
      if (!ctx) throw new Error('Browser canvas support nahi karta.');
      ctx.drawImage(img, 0, 0);

      const size = Math.min(400, Math.max(8, parseFloat(fontSize) || 36));
      const margin = Math.round(Math.min(W, H) * 0.03);
      const [vertical, horizontal] = position.split('-');
      const align: CanvasTextAlign =
        horizontal === 'left' ? 'left' : horizontal === 'right' ? 'right' : 'center';
      const baseline: CanvasTextBaseline =
        vertical === 'top' ? 'top' : vertical === 'bottom' ? 'bottom' : 'middle';
      const x = align === 'left' ? margin : align === 'right' ? W - margin : W / 2;
      const y = baseline === 'top' ? margin : baseline === 'bottom' ? H - margin : H / 2;

      ctx.font = `bold ${size}px system-ui, -apple-system, 'Segoe UI', sans-serif`;
      ctx.textAlign = align;
      ctx.textBaseline = baseline;
      ctx.globalAlpha = Math.min(1, Math.max(0.05, parseFloat(opacity) || 0.8));
      ctx.fillStyle = color;
      ctx.shadowColor = 'rgba(0,0,0,0.45)';
      ctx.shadowBlur = Math.max(2, size * 0.12);
      ctx.shadowOffsetX = 0;
      ctx.shadowOffsetY = 1;
      ctx.fillText(text.trim(), x, y);

      const blob = await canvasToBlob(canvas, 'image/jpeg', 0.93);
      setResult(blob);
      downloadBlob(blob, 'rupeshtech-watermarked.jpg');
      setSuccess(`Watermark add ho gaya (${formatBytes(blob.size)}). Download start ho gaya.`);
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
          setResult(null);
          setError(null);
          setSuccess(null);
        }}
        label="Image select karein ya drag & drop karein"
        hint="Text watermark position, color aur opacity ke saath"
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
            <p className="font-bold">Original image</p>
            <p className="muted">{file ? formatBytes(file.size) : ''}</p>
          </div>
        </div>
      ) : null}

      <Field label="Watermark text">
        <input
          className={inputClass}
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Your name / brand"
        />
      </Field>

      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Position">
          <select className={selectClass} value={position} onChange={(e) => setPosition(e.target.value)}>
            {positions.map((p) => (
              <option key={p.value} value={p.value}>
                {p.label}
              </option>
            ))}
          </select>
        </Field>
        <Field label="Font size (px)">
          <input
            type="number"
            min={8}
            max={400}
            className={inputClass}
            value={fontSize}
            onChange={(e) => setFontSize(e.target.value)}
          />
        </Field>
        <Field label="Opacity">
          <select className={selectClass} value={opacity} onChange={(e) => setOpacity(e.target.value)}>
            <option value="0.4">40% (halka)</option>
            <option value="0.6">60%</option>
            <option value="0.8">80% (recommended)</option>
            <option value="1">100%</option>
          </select>
        </Field>
        <Field label="Text color">
          <input
            type="color"
            value={color}
            onChange={(e) => setColor(e.target.value)}
            className="h-11 w-full cursor-pointer rounded-[10px] border border-border bg-surface p-1 dark:border-border dark:bg-surface"
          />
        </Field>
      </div>

      {error ? <Alert type="error">{error}</Alert> : null}
      {success ? <Alert type="success">{success}</Alert> : null}

      <Button onClick={run} disabled={busy || !file} size="lg" className="w-full sm:w-auto">
        {busy ? <Spinner /> : null} {busy ? 'Adding watermark...' : 'Add Watermark & Download'}
      </Button>

      {result ? (
        <div className="rounded-card border border-border p-4 dark:border-border">
          <BlobImage
            blob={result}
            alt="Watermarked result"
            className="mx-auto max-h-80 w-auto rounded-[10px]"
          />
        </div>
      ) : null}
    </div>
  );
}
