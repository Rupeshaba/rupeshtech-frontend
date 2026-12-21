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
} from '@/components/tools/shared';
import { canvasToBlob, clampInt, loadImage, makeCanvas } from '@/lib/image-helpers';
import { friendlyError } from '@/lib/tool-helpers';
import { downloadBlob, formatBytes } from '@/lib/utils';

const presets = [
  { id: 'ssc-photo', label: 'SSC Photo — 100×120 px, ≤50 KB', w: 100, h: 120, kb: 50 },
  { id: 'ssc-sign', label: 'SSC Signature — 40×60 px, ≤20 KB', w: 40, h: 60, kb: 20 },
  { id: 'upsc-photo', label: 'UPSC Photo — 350×450 px, ≤300 KB', w: 350, h: 450, kb: 300 },
  { id: 'upsc-sign', label: 'UPSC Signature — 350×150 px, ≤300 KB', w: 350, h: 150, kb: 300 },
  { id: 'railway-photo', label: 'Railway Photo — 150×200 px, ≤50 KB', w: 150, h: 200, kb: 50 },
  { id: 'railway-sign', label: 'Railway Signature — 100×150 px, ≤20 KB', w: 100, h: 150, kb: 20 },
  { id: 'police-photo', label: 'Police Photo — 150×200 px, ≤50 KB', w: 150, h: 200, kb: 50 },
  { id: 'ibps-photo', label: 'IBPS Photo — 200×230 px, ≤50 KB', w: 200, h: 230, kb: 50 },
  { id: 'ibps-sign', label: 'IBPS Signature — 140×60 px, ≤20 KB', w: 140, h: 60, kb: 20 },
  { id: 'pan-photo', label: 'PAN Photo — 213×213 px, ≤50 KB', w: 213, h: 213, kb: 50 },
];

export function SarkariImageResizer() {
  const [files, setFiles] = useState<File[]>([]);
  const file = files[0];
  const preview = useObjectUrl(file);

  const [preset, setPreset] = useState('ssc-photo');
  const [width, setWidth] = useState('100');
  const [height, setHeight] = useState('120');
  const [targetKb, setTargetKb] = useState('50');
  const [fit, setFit] = useState('cover');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  function onPresetChange(id: string) {
    setPreset(id);
    const p = presets.find((x) => x.id === id);
    if (p) {
      setWidth(String(p.w));
      setHeight(String(p.h));
      setTargetKb(String(p.kb));
    }
  }

  async function run() {
    setError(null);
    setSuccess(null);
    setBusy(true);
    try {
      if (!file) throw new Error('Pehle ek photo ya signature select karein.');
      const img = await loadImage(file);
      const tw = clampInt(parseInt(width, 10), 1, 4000);
      const th = clampInt(parseInt(height, 10), 1, 4000);
      const kb = clampInt(parseInt(targetKb, 10), 1, 5000);
      const targetBytes = kb * 1024;

      const canvas = makeCanvas(tw, th);
      const ctx = canvas.getContext('2d');
      if (!ctx) throw new Error('Browser canvas support nahi karta.');
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, tw, th);
      ctx.imageSmoothingQuality = 'high';

      const iw = img.naturalWidth;
      const ih = img.naturalHeight;
      const scale =
        fit === 'cover'
          ? Math.max(tw / iw, th / ih)
          : Math.min(tw / iw, th / ih);
      const dw = iw * scale;
      const dh = ih * scale;
      ctx.drawImage(img, (tw - dw) / 2, (th - dh) / 2, dw, dh);

      let quality = 0.92;
      let blob = await canvasToBlob(canvas, 'image/jpeg', quality);
      while (blob.size > targetBytes && quality > 0.2) {
        quality = Math.max(0.2, quality - 0.06);
        blob = await canvasToBlob(canvas, 'image/jpeg', quality);
      }

      downloadBlob(blob, `rupeshtech-${tw}x${th}.jpg`);
      const over = blob.size > targetBytes;
      setSuccess(
        `Image ready: ${tw}×${th}px · ${formatBytes(blob.size)} · Quality ${Math.round(quality * 100)}%.${
          over ? ` Target ${kb} KB se thoda bada hai — chhoti size ke liye "Fit" mode try karein.` : ''
        }`,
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
        label="Photo ya signature select karein"
        hint="Form ke exact pixels aur KB ke liye preset choose karein"
      />

      {preview ? (
        <div className="flex items-center gap-4 rounded-card border border-border p-3 dark:border-border">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={preview}
            alt="Preview"
            className="h-20 w-20 rounded-[10px] bg-surface-2 object-contain dark:bg-surface-2"
          />
          <p className="text-sm muted">
            Selected file: <strong>{file?.name}</strong>
            <br />
            {file ? formatBytes(file.size) : ''}
          </p>
        </div>
      ) : null}

      <Field label="Form preset" hint="Preset choose karte hi width, height aur KB set ho jayenge">
        <select className={selectClass} value={preset} onChange={(e) => onPresetChange(e.target.value)}>
          {presets.map((p) => (
            <option key={p.id} value={p.id}>
              {p.label}
            </option>
          ))}
          <option value="custom">Custom (khud set karein)</option>
        </select>
      </Field>

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
        <Field label="Width (px)">
          <input
            type="number"
            className={inputClass}
            value={width}
            onChange={(e) => {
              setWidth(e.target.value);
              setPreset('custom');
            }}
          />
        </Field>
        <Field label="Height (px)">
          <input
            type="number"
            className={inputClass}
            value={height}
            onChange={(e) => {
              setHeight(e.target.value);
              setPreset('custom');
            }}
          />
        </Field>
        <Field label="Max size (KB)">
          <input
            type="number"
            className={inputClass}
            value={targetKb}
            onChange={(e) => {
              setTargetKb(e.target.value);
              setPreset('custom');
            }}
          />
        </Field>
      </div>

      <Field label="Image fit mode" hint="Photo ke liye Fill (crop) aur signature ke liye Fit (full) best hai">
        <select className={selectClass} value={fit} onChange={(e) => setFit(e.target.value)}>
          <option value="cover">Fill — exact size, center crop (Photo)</option>
          <option value="contain">Fit — poori image, white padding (Signature)</option>
        </select>
      </Field>

      {error ? <Alert type="error">{error}</Alert> : null}
      {success ? <Alert type="success">{success}</Alert> : null}

      <Button onClick={run} disabled={busy || !file} size="lg" className="w-full sm:w-auto">
        {busy ? <Spinner /> : null} {busy ? 'Processing...' : 'Resize for Form & Download'}
      </Button>
    </div>
  );
}
