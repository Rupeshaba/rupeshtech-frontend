'use client';

import dynamic from 'next/dynamic';
import type { ComponentType } from 'react';
import { Loader2 } from 'lucide-react';

function ToolLoading() {
  return (
    <div className="flex items-center justify-center gap-2 py-12 text-sm muted">
      <Loader2 className="h-4 w-4 animate-spin" /> Loading tool...
    </div>
  );
}

const components: Record<string, ComponentType> = {
  'merge-pdf': dynamic(() => import('./pdf/MergePdf').then((m) => m.MergePdf), {
    loading: ToolLoading,
  }),
  'split-pdf': dynamic(() => import('./pdf/SplitPdf').then((m) => m.SplitPdf), {
    loading: ToolLoading,
  }),
  'rotate-pdf': dynamic(() => import('./pdf/RotatePdf').then((m) => m.RotatePdf), {
    loading: ToolLoading,
  }),
  'remove-pages': dynamic(() => import('./pdf/RemovePages').then((m) => m.RemovePages), {
    loading: ToolLoading,
  }),
  'add-page-numbers': dynamic(
    () => import('./pdf/AddPageNumbers').then((m) => m.AddPageNumbers),
    { loading: ToolLoading },
  ),
  'watermark-pdf': dynamic(() => import('./pdf/WatermarkPdf').then((m) => m.WatermarkPdf), {
    loading: ToolLoading,
  }),
  'jpg-to-pdf': dynamic(() => import('./pdf/JpgToPdf').then((m) => m.JpgToPdf), {
    loading: ToolLoading,
  }),
  'pdf-to-jpg': dynamic(() => import('./pdf/PdfToJpg').then((m) => m.PdfToJpg), {
    loading: ToolLoading,
  }),
  'resize-image': dynamic(() => import('./image/ResizeImage').then((m) => m.ResizeImage), {
    loading: ToolLoading,
  }),
  'compress-image': dynamic(
    () => import('./image/CompressImage').then((m) => m.CompressImage),
    { loading: ToolLoading },
  ),
  'crop-image': dynamic(() => import('./image/CropImage').then((m) => m.CropImage), {
    loading: ToolLoading,
  }),
  'convert-image': dynamic(() => import('./image/ConvertImage').then((m) => m.ConvertImage), {
    loading: ToolLoading,
  }),
  'rotate-image': dynamic(() => import('./image/RotateImage').then((m) => m.RotateImage), {
    loading: ToolLoading,
  }),
  'watermark-image': dynamic(
    () => import('./image/WatermarkImage').then((m) => m.WatermarkImage),
    { loading: ToolLoading },
  ),
  'meme-generator': dynamic(
    () => import('./image/MemeGenerator').then((m) => m.MemeGenerator),
    { loading: ToolLoading },
  ),
  'photo-editor': dynamic(() => import('./image/PhotoEditor').then((m) => m.PhotoEditor), {
    loading: ToolLoading,
  }),
  'image-resizer': dynamic(
    () => import('./sarkari/SarkariImageResizer').then((m) => m.SarkariImageResizer),
    { loading: ToolLoading },
  ),
  'photo-signature-joiner': dynamic(
    () => import('./sarkari/PhotoSignatureJoiner').then((m) => m.PhotoSignatureJoiner),
    { loading: ToolLoading },
  ),
  'name-date-on-photo': dynamic(
    () => import('./sarkari/NameDateOnPhoto').then((m) => m.NameDateOnPhoto),
    { loading: ToolLoading },
  ),
  'age-calculator': dynamic(
    () => import('./sarkari/AgeCalculator').then((m) => m.AgeCalculator),
    { loading: ToolLoading },
  ),
  'typing-test': dynamic(() => import('./sarkari/TypingTest').then((m) => m.TypingTest), {
    loading: ToolLoading,
  }),
  'percentage-calculator': dynamic(
    () => import('./sarkari/PercentageCalculator').then((m) => m.PercentageCalculator),
    { loading: ToolLoading },
  ),
  'date-calculator': dynamic(
    () => import('./sarkari/DateCalculator').then((m) => m.DateCalculator),
    { loading: ToolLoading },
  ),
  'resume-maker': dynamic(
    () => import('./sarkari/ResumeMaker').then((m) => m.ResumeMaker),
    { loading: ToolLoading },
  ),
  'biodata-maker': dynamic(
    () => import('./sarkari/BiodataMaker').then((m) => m.BiodataMaker),
    { loading: ToolLoading },
  ),
};

export function ToolRenderer({ slug }: { slug: string }) {
  const Comp = components[slug];
  if (!Comp) return null;
  return <Comp />;
}
