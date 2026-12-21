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
  BlobImage,
} from '@/components/tools/shared';
import { canvasToBlob, loadImage, makeCanvas } from '@/lib/image-helpers';
import { friendlyError } from '@/lib/tool-helpers';
import { downloadBlob, formatBytes } from '@/lib/utils';

function todayStr() {
  const d = new Date();
  return d.toLocaleDateString('en-GB'); // DD/MM/YYYY
}

export function NameDateOnPhoto() {
  const [files, setFiles] = useState<File[]>([]);
  const file = files[0];
  const preview = useObjectUrl(file);

  const [name, setName] = useState('');
  const [date, setDate] = useState('');
  const [position, setPosition] = useState('bottom');
  const [fontSize, setFontSize] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [result, setResult] = useState<Blob | null>(null);

  useEffect(() => {
    setDate(todayStr());
  }, []);

  async function run() {
    setError(null);
    setSuccess(null);
    setResult(null);
    setBusy(true);
    try {
      if (!file) throw new Error('Pehle ek photo select karein.');
      const lines = [name.trim(), date.trim()].filter(Boolean);
      if (!lines.length) throw new Error('Kam se kam naam ya date likhein.');

      const img = await loadImage(file);
      const W = img.naturalWidth;
      const H = img.naturalHeight;
      const canvas = makeCanvas(W, H);
      const ctx = canvas.getContext('2d');
      if (!ctx) throw new Error('Browser canvas support nahi karta.');
      ctx.drawImage(img, 0, 0);

      const autoSize = Math.max(14, Math.round(W * 0.055));
      const size = parseInt(fontSize, 10) > 0 ? Math.min(300, parseInt(fontSize, 10)) : autoSize;
      const lineHeight = size * 1.35;
      const padding = size * 0.5;
      const barHeight = lines.length * lineHeight + padding * 2;
      const barY = position === 'top' ? 0 : H - barHeight;

      ctx.fillStyle = 'rgba(0, 0, 0, 0.6)';
      ctx.fillRect(0, barY, W, barHeight);

      ctx.font = `bold ${size}px system-ui, -apple-system, 'Segoe UI', sans-serif`;
      ctx.fillStyle = '#ffffff';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      lines.forEach((line, i) => {
        const y = barY + padding + lineHeight * i + lineHeight / 2;
        ctx.fillText(line, W / 2, y);
      });

      const blob = await canvasToBlob(canvas, 'image/jpeg', 0.93);
      setResult(blob);
      downloadBlob(blob, 'rupeshtech-name-date-photo.jpg');
      setSuccess(`Photo par naam aur date add ho gaya (${formatBytes(blob.size)}).`);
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
        label="Photo select karein"
        hint="Exam form ke photo par naam aur date print karne ke liye"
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
            Selected: <strong>{file?.name}</strong>
            <br />
            {file ? formatBytes(file.size) : ''}
          </p>
        </div>
      ) : null}

      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Candidate name">
          <input
            className={inputClass}
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="e.g. RUPESH KUMAR"
          />
        </Field>
        <Field label="Date">
          <input
            className={inputClass}
            value={date}
            onChange={(e) => setDate(e.target.value)}
            placeholder="DD/MM/YYYY"
          />
        </Field>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Position">
          <select className={selectClass} value={position} onChange={(e) => setPosition(e.target.value)}>
            <option value="bottom">Bottom strip</option>
            <option value="top">Top strip</option>
          </select>
        </Field>
        <Field label="Font size (px) — optional" hint="Khali chhodne par auto size hoga">
          <input
            type="number"
            min={8}
            max={300}
            className={inputClass}
            value={fontSize}
            onChange={(e) => setFontSize(e.target.value)}
            placeholder="Auto"
          />
        </Field>
      </div>

      {error ? <Alert type="error">{error}</Alert> : null}
      {success ? <Alert type="success">{success}</Alert> : null}

      <Button onClick={run} disabled={busy || !file} size="lg" className="w-full sm:w-auto">
        {busy ? <Spinner /> : null} {busy ? 'Adding text...' : 'Add Name & Date & Download'}
      </Button>

      {result ? (
        <div className="rounded-card border border-border p-4 text-center dark:border-border">
          <BlobImage
            blob={result}
            alt="Photo with name and date"
            className="mx-auto max-h-80 w-auto rounded-[10px]"
          />
        </div>
      ) : null}
    </div>
  );
}
