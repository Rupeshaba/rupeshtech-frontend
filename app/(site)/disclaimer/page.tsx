import type { Metadata } from 'next';
import { LegalPage } from '@/components/LegalPage';

export const metadata: Metadata = {
  title: 'Disclaimer',
  description: 'Important disclaimer: RupeshTech is not a government website.',
  alternates: { canonical: '/disclaimer' },
};

export default function DisclaimerPage() {
  return (
    <LegalPage
      title="Disclaimer"
      titleHi="डिस्क्लेमर"
      updated="16 December 2026"
      intro="RupeshTech (rupeshtech.in) ek independent information platform hai. Ye kisi bhi government ministry, department ya organization se affiliated, endorsed ya operated nahi hai."
      sections={[
        {
          heading: 'Not a Government Website',
          paragraphs: [
            'Is website par di gayi sabhi information general awareness aur madad ke liye hai. Ye official notification nahi hai.',
            'Kisi bhi form, fee, date ya eligibility ke liye hamesha sambandhit official website par verify karein.',
          ],
        },
        {
          heading: 'Information Accuracy',
          paragraphs: [
            'Hum official sources se information collect karte hain, fir bhi kisi technical error, typo ya late update ki sambhavna ho sakti hai. Hum kisi bhi galat information se hone wale nuksaan ke liye zimmedar nahi hain.',
          ],
        },
        {
          heading: 'External Links',
          paragraphs: [
            'Website par official aur third-party websites ke links diye jaate hain. Un websites ke content, availability ya policies ke liye RupeshTech zimmedar nahi hai.',
          ],
        },
        {
          heading: 'Tools Usage',
          paragraphs: [
            'Hamare free tools aapki suvidha ke liye hain. Tool se banaye gaye documents ko official portal par upload karne se pehle unki specifications (size, format, dimensions) official notification se match karein.',
            'File processing aapke browser me hoti hai, isliye aapki files hamare server par store nahi hoti (jab tak alag se na bataya jaye).',
          ],
        },
        {
          heading: 'No Legal Responsibility',
          paragraphs: [
            'Website ke use se hone wale kisi bhi direct ya indirect nuksaan ke liye RupeshTech, iske owners ya team zimmedar nahi hogi.',
          ],
        },
        {
          heading: 'Trademarks',
          paragraphs: [
            'Kisi bhi government department, exam board ya organization ke naam aur logos unke respective owners ke trademarks hain aur sirf identification ke liye use kiye gaye hain.',
          ],
        },
      ]}
    />
  );
}
