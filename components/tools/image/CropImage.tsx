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
import { canvasToBlob, extForType, loadImage, makeCanvas } from '@/lib/image-helpers';
import { friendlyError } from '@/lib/tool-helpers';
import { downloadBlob, formatBytes } from '@/lib/utils';

const presets: { label: string; ratio: number | null }[] = [
  { label: 'Free', ratio: null },
  { label: '1:1', ratio: 1 },
  { label: '4:3', ratio: 4 / 3 },
  { label: '3:4', ratio: 3 / 4 },
  { label: '16:9', ratio: 16 / 9 },
  { label: '3:2', ratio: 3 / 2 },
];

export function CropImage() {
  const [files, setFiles] = useState<File[]>([]);
  const file = files[0];
  const preview = useObjectUrl(file);

  const [natural, setNatural] = useState<{ w: number; h: number } | null>(null);
  const [x, setX] = useState('0');
  const [y, setY] = useState('0');
  const [w, setW] = useState('0');
  const [h, setH] = useState('0');
  const [format, setFormat] = useState('image/jpeg');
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
        const nw = img.naturalWidth;
        const nh = img.naturalHeight;
        setNatural({ w: nw, h: nh });
        setX('0');
        setY('0');
        setW(String(nw));
        setH(String(nh));
      })
      .catch((e) => setError(friendlyError(e)));
    return () => {
      cancelled = true;
    };
  }, [file]);

  const nw = natural?.w ?? 0;
  const nh = natural?.h ?? 0;
  const cx = Math.min(Math.max(0, parseInt(x, 10) || 0), Math.max(0, nw - 1));
  const cy = Math.min(Math.max(0, parseInt(y, 10) || 0), Math.max(0, nh - 1));
  const cw = Math.min(Math.max(1, parseInt(w, 10) || 1), Math.max(1, nw - cx));
  const ch = Math.min(Math.max(1, parseInt(h, 10) || 1), Math.max(1, nh - cy));

  function applyPreset(ratio: number | null) {
    if (!natural || ratio === null) return;
    const W = natural.w;
    const H = natural.h;
    let width = W;
    let height = Math.round(W / ratio);
    if (height > H) {
      height = H;
      width = Math.round(H * ratio);
    }
    setW(String(width));
    setH(String(height));
    setX(String(Math.round((W - width) / 2)));
    setY(String(Math.round((H - height) / 2)));
  }

  async function run() {
    setError(null);
    setSuccess(null);
    setBusy(true);
    try {
      if (!file || !natural) throw new Error('Pehle ek image select karein.');
      const img = await loadImage(file);
      const canvas = makeCanvas(cw, ch);
      const ctx = canvas.getContext('2d');
      if (!ctx) throw new Error('Browser canvas support nahi karta.');
      if (format === 'image/jpeg') {
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, cw, ch);
      }
      ctx.drawImage(img, cx, cy, cw, ch, 0, 0, cw, ch);
      const blob = await canvasToBlob(canvas, format, 0.92);
      downloadBlob(blob, `rupeshtech-cropped.${extForType(format)}`);
      setSuccess(`Image crop ho gayi (${cw}×${ch}px, ${formatBytes(blob.size)}).`);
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
        hint="Crop area neeche pixels me set karein"
      />

      {preview && natural ? (
        <div className="rounded-card border border-border p-4 dark:border-border">
          <div className="relative inline-block max-w-full overflow-hidden rounded-[10px]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={preview} alt="Crop preview" className="block max-h-80 w-auto" />
            <div
              className="pointer-events-none absolute border-2 border-white shadow-[0_0_0_9999px_rgba(15,23,42,0.55)]"
              style={{
                left: `${(cx / nw) * 100}%`,
                top: `${(cy / nh) * 100}%`,
                width: `${(cw / nw) * 100}%`,
                height: `${(ch / nh) * 100}%`,
              }}
            />
          </div>
          <p className="mt-2 text-xs muted">
            Original: {nw} × {nh} px · Crop: {cw} × {ch} px
          </p>
        </div>
      ) : null}

      <div className="flex flex-wrap gap-2">
        {presets.map((p) => (
          <button
            key={p.label}
            type="button"
            onClick={() => applyPreset(p.ratio)}
            disabled={!natural}
            className="rounded-full bg-surface-2 px-3 py-1.5 text-xs font-semibold text-text-soft transition-colors hover:bg-primary-100 hover:text-primary-700 disabled:opacity-40 dark:bg-surface-2 dark:text-text-soft"
          >
            {p.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
        <Field label="X (px)">
          <input type="number" className={inputClass} value={x} onChange={(e) => setX(e.target.value)} />
        </Field>
        <Field label="Y (px)">
          <input type="number" className={inputClass} value={y} onChange={(e) => setY(e.target.value)} />
        </Field>
        <Field label="Width (px)">
          <input type="number" className={inputClass} value={w} onChange={(e) => setW(e.target.value)} />
        </Field>
        <Field label="Height (px)">
          <input type="number" className={inputClass} value={h} onChange={(e) => setH(e.target.value)} />
        </Field>
      </div>

      <Field label="Output format">
        <select className={selectClass} value={format} onChange={(e) => setFormat(e.target.value)}>
          <option value="image/jpeg">JPG</option>
          <option value="image/png">PNG</option>
        </select>
      </Field>

      {error ? <Alert type="error">{error}</Alert> : null}
      {success ? <Alert type="success">{success}</Alert> : null}

      <Button onClick={run} disabled={busy || !file || !natural} size="lg" className="w-full sm:w-auto">
        {busy ? <Spinner /> : null} {busy ? 'Cropping...' : 'Crop Image & Download'}
      </Button>
    </div>
  );
}
