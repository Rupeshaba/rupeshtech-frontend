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

function wrapLines(ctx: CanvasRenderingContext2D, text: string, maxWidth: number) {
  const words = text.trim().split(/\s+/);
  const lines: string[] = [];
  let line = '';
  for (const word of words) {
    const test = line ? `${line} ${word}` : word;
    if (ctx.measureText(test).width > maxWidth && line) {
      lines.push(line);
      line = word;
    } else {
      line = test;
    }
  }
  if (line) lines.push(line);
  return lines;
}

export function MemeGenerator() {
  const [files, setFiles] = useState<File[]>([]);
  const file = files[0];
  const preview = useObjectUrl(file);

  const [topText, setTopText] = useState('');
  const [bottomText, setBottomText] = useState('');
  const [fontPct, setFontPct] = useState('10');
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
      if (!topText.trim() && !bottomText.trim()) {
        throw new Error('Kam se kam top ya bottom text likhein.');
      }
      const img = await loadImage(file);
      const W = img.naturalWidth;
      const H = img.naturalHeight;
      const canvas = makeCanvas(W, H);
      const ctx = canvas.getContext('2d');
      if (!ctx) throw new Error('Browser canvas support nahi karta.');
      ctx.drawImage(img, 0, 0);

      const pct = Math.min(25, Math.max(4, parseFloat(fontPct) || 10));
      const size = Math.max(16, Math.round((H * pct) / 100));
      ctx.font = `900 ${size}px Impact, "Arial Black", system-ui, sans-serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'top';
      ctx.lineJoin = 'round';
      ctx.lineWidth = Math.max(2, size * 0.08);
      ctx.strokeStyle = '#000000';
      ctx.fillStyle = color;

      const margin = Math.round(Math.min(W, H) * 0.03);
      const maxWidth = W - margin * 2;
      const lineHeight = Math.round(size * 1.08);

      const drawBlock = (text: string, atTop: boolean) => {
        if (!text.trim()) return;
        const lines = wrapLines(ctx, text.toUpperCase(), maxWidth);
        const blockHeight = lines.length * lineHeight;
        const startY = atTop ? margin : H - margin - blockHeight;
        lines.forEach((line, i) => {
          const y = startY + i * lineHeight;
          ctx.strokeText(line, W / 2, y);
          ctx.fillText(line, W / 2, y);
        });
      };

      drawBlock(topText, true);
      drawBlock(bottomText, false);

      const blob = await canvasToBlob(canvas, 'image/jpeg', 0.93);
      setResult(blob);
      downloadBlob(blob, 'rupeshtech-meme.jpg');
      setSuccess(`Meme ready (${W}×${H}px, ${formatBytes(blob.size)}). Download start ho gaya.`);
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
        label="Meme template image select karein"
        hint="Koi bhi photo — upar aur neeche text add hoga"
      />

      {preview ? (
        <div className="rounded-card border border-border p-3 text-center dark:border-border">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={preview} alt="Preview" className="mx-auto max-h-60 w-auto rounded-[10px]" />
        </div>
      ) : null}

      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Top text">
          <input
            className={inputClass}
            value={topText}
            onChange={(e) => setTopText(e.target.value)}
            placeholder="e.g. WHEN THE RESULT IS OUT"
          />
        </Field>
        <Field label="Bottom text">
          <input
            className={inputClass}
            value={bottomText}
            onChange={(e) => setBottomText(e.target.value)}
            placeholder="e.g. BUT THE SERVER IS DOWN"
          />
        </Field>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <Field label="Font size">
          <select className={selectClass} value={fontPct} onChange={(e) => setFontPct(e.target.value)}>
            <option value="6">Small (6%)</option>
            <option value="8">Medium (8%)</option>
            <option value="10">Large (10%) — Recommended</option>
            <option value="13">Extra Large (13%)</option>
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
        {busy ? <Spinner /> : null} {busy ? 'Creating meme...' : 'Create Meme & Download'}
      </Button>

      {result ? (
        <div className="rounded-card border border-border p-4 text-center dark:border-border">
          <BlobImage
            blob={result}
            alt="Meme result"
            className="mx-auto max-h-80 w-auto rounded-[10px]"
          />
        </div>
      ) : null}
    </div>
  );
}
