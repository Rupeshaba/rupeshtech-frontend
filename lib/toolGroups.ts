import type { ToolCategory } from '@/lib/types';

export type ToolGroup = 'pdf' | 'image' | 'document' | 'form' | 'utility';

export const toolGroups: Record<
  ToolGroup,
  { en: string; hi: string; subEn: string; subHi: string; from: string; to: string }
> = {
  pdf: {
    en: 'PDF Tools',
    hi: 'PDF टूल्स',
    subEn: 'Merge, Compress',
    subHi: 'मर्ज, कंप्रेस',
    from: '#fb7185',
    to: '#e11d48',
  },
  image: {
    en: 'Image Tools',
    hi: 'इमेज टूल्स',
    subEn: 'Convert, Resize',
    subHi: 'कन्वर्ट, रीसाइज़',
    from: '#34d399',
    to: '#059669',
  },
  document: {
    en: 'Document Tools',
    hi: 'डॉक्यूमेंट टूल्स',
    subEn: 'Word, Excel',
    subHi: 'वर्ड, एक्सेल',
    from: '#38bdf8',
    to: '#0284c7',
  },
  form: {
    en: 'Form Tools',
    hi: 'फॉर्म टूल्स',
    subEn: 'Fill, Download',
    subHi: 'भरें, डाउनलोड',
    from: '#818cf8',
    to: '#4f46e5',
  },
  utility: {
    en: 'Utility Tools',
    hi: 'यूटिलिटी टूल्स',
    subEn: 'Other Tools',
    subHi: 'अन्य टूल्स',
    from: '#fbbf24',
    to: '#d97706',
  },
};

const PDF = [
  'merge-pdf', 'split-pdf', 'rotate-pdf', 'remove-pages', 'add-page-numbers',
  'watermark-pdf', 'compress-pdf', 'protect-pdf', 'unlock-pdf', 'edit-pdf',
  'sign-pdf', 'crop-pdf', 'organize-pdf', 'repair-pdf', 'compare-pdf',
  'redact-pdf', 'pdf-to-pdfa', 'ocr-pdf', 'ai-summarize-pdf', 'translate-pdf',
  'pdf-to-markdown',
];
const IMAGE = [
  'resize-image', 'compress-image', 'crop-image', 'convert-image', 'rotate-image',
  'watermark-image', 'meme-generator', 'photo-editor', 'remove-background',
  'upscale-image', 'blur-face', 'html-to-image', 'pdf-to-jpg',
];
const DOCUMENT = [
  'jpg-to-pdf', 'pdf-to-word', 'pdf-to-excel', 'excel-to-pdf', 'pdf-to-powerpoint',
  'powerpoint-to-pdf', 'html-to-pdf',
];
const FORM = [
  'image-resizer', 'photo-signature-joiner', 'name-date-on-photo', 'resume-maker', 'biodata-maker',
];
const UTILITY = ['age-calculator', 'typing-test', 'percentage-calculator', 'date-calculator'];

const map: Record<string, ToolGroup> = {};
for (const s of PDF) map[s] = 'pdf';
for (const s of IMAGE) map[s] = 'image';
for (const s of DOCUMENT) map[s] = 'document';
for (const s of FORM) map[s] = 'form';
for (const s of UTILITY) map[s] = 'utility';

export function getToolGroup(slug: string, category?: ToolCategory): ToolGroup {
  return (
    map[slug] ??
    (category === 'pdf' ? 'pdf' : category === 'image' ? 'image' : 'form')
  );
}

export const groupOrder: ToolGroup[] = ['pdf', 'image', 'document', 'form', 'utility'];
