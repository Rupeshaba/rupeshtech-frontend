import { PDFDocument } from 'pdf-lib';

export function bytesToBlob(bytes: Uint8Array, type: string) {
  const ab = new ArrayBuffer(bytes.byteLength);
  new Uint8Array(ab).set(bytes);
  return new Blob([ab], { type });
}

export function parsePageSpec(input: string, total: number): number[] {
  const cleaned = input.trim();
  if (!cleaned) throw new Error('Page numbers likhein, jaise 1-3,5');
  const set = new Set<number>();
  for (const part of cleaned.split(',')) {
    const p = part.trim();
    if (!p) continue;
    const range = p.match(/^(\d+)\s*-\s*(\d+)$/);
    if (range) {
      let a = parseInt(range[1], 10);
      let b = parseInt(range[2], 10);
      if (a > b) [a, b] = [b, a];
      if (a < 1 || b > total) {
        throw new Error(`Page range "${p}" invalid hai (total pages: ${total}).`);
      }
      for (let i = a; i <= b; i++) set.add(i);
    } else if (/^\d+$/.test(p)) {
      const n = parseInt(p, 10);
      if (n < 1 || n > total) {
        throw new Error(`Page ${n} invalid hai (total pages: ${total}).`);
      }
      set.add(n);
    } else {
      throw new Error(`Invalid page format: "${p}". Example: 1-3,5`);
    }
  }
  const arr = Array.from(set).sort((a, b) => a - b);
  if (!arr.length) throw new Error('Koi valid page number nahi mila.');
  return arr.map((n) => n - 1);
}

export async function loadPdf(file: File) {
  const bytes = await file.arrayBuffer();
  return PDFDocument.load(bytes, { ignoreEncryption: true });
}

export function friendlyError(e: unknown) {
  const msg = e instanceof Error ? e.message : String(e);
  if (/password|encrypt/i.test(msg)) {
    return 'Ye PDF password-protected lagti hai. Pehle password remove karein.';
  }
  if (/Failed to parse|No PDF header|parse/i.test(msg)) {
    return 'Ye file valid PDF nahi lagti. Sahi PDF select karein.';
  }
  return msg || 'Kuch galat ho gaya. Dobara try karein.';
}
