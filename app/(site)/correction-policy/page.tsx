import type { Metadata } from 'next';
import { LegalPage } from '@/components/LegalPage';

export const metadata: Metadata = {
  title: 'Correction Policy',
  description: 'How to report an error or correction on RupeshTech.',
  alternates: { canonical: '/correction-policy' },
};

export default function CorrectionPolicyPage() {
  return (
    <LegalPage
      title="Correction Policy"
      titleHi="सुधार नीति"
      updated="16 December 2026"
      intro="RupeshTech accuracy ko sabse zyada importance deta hai. Agar aapko hamare kisi article ya tool me koi galti dikhti hai, to hum use jaldi se jaldi theek karna chahte hain."
      sections={[
        {
          heading: 'How to Report a Correction',
          paragraphs: [
            'Correction request bhejne ke liye contact@rupeshtech.in par email karein aur neeche di gayi details include karein:',
          ],
          bullets: [
            'Article ka URL ya title',
            'Galat kya hai aur sahi information kya honi chahiye',
            'Official source ka link ya proof (PDF/notification/screenshot)',
            'Aapka naam (optional)',
          ],
        },
        {
          heading: 'Our Process',
          bullets: [
            'Humari team 48–72 hours me report review karti hai.',
            'Sahi proof milne par hum article ko update karte hain aur "Updated" date ke saath note karte hain.',
            'Agar information official source se match nahi karti to hum clarification add karte hain.',
          ],
        },
        {
          heading: 'Important Note',
          paragraphs: [
            'Hum kisi bhi correction ko verify kiye bina publish nahi karte. Isliye official proof attach karna zaroori hai.',
            'Government updates ke liye official website hi final source hoti hai.',
          ],
        },
        {
          heading: 'Content Removal Requests',
          paragraphs: [
            'Agar aapko lagta hai ki kisi content se copyright ya kisi aur ka haq affect ho raha hai, to email par details bhejein. Hum valid requests ko priority par handle karenge.',
          ],
        },
      ]}
    />
  );
}
