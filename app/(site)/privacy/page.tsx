import type { Metadata } from 'next';
import { LegalPage } from '@/components/LegalPage';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'How RupeshTech handles your data and privacy. Most tools run fully in your browser.',
  alternates: { canonical: '/privacy' },
};

export default function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      titleHi="प्राइवेसी पॉलिसी"
      updated="16 December 2026"
      intro="RupeshTech (rupeshtech.in) aapki privacy ka samman karta hai. Ye policy batati hai ki hum kaunsa data collect karte hain aur kaise use karte hain."
      sections={[
        {
          heading: '1. Tools aur File Processing',
          paragraphs: [
            'Hamare PDF, Image aur Sarkari tools browser me hi (client-side) chalte hain. Aapki files hamare server par upload nahi hoti jab tak kisi tool par alag se clearly na likha ho.',
            'Iska matlab hai aapki documents, photos aur signatures aapke device par hi process hote hain aur hamare paas store nahi hote.',
          ],
        },
        {
          heading: '2. Information We Collect',
          bullets: [
            'Contact form/email ke through aapka email address aur message.',
            'Newsletter ya alerts subscribe karne par aapka email/phone (agar aap voluntarily dein).',
            'Analytics ke through anonymous usage data (pages visited, device type, approximate location).',
          ],
        },
        {
          heading: '3. Cookies',
          paragraphs: [
            'Hum preferences (dark mode, language) yaad rakhne ke liye browser localStorage aur essential cookies use karte hain. Analytics aur advertising partners (jaise Google) apni cookies use kar sakte hain.',
            'Aap apne browser settings se cookies manage ya disable kar sakte hain.',
          ],
        },
        {
          heading: '4. Third-Party Services',
          paragraphs: [
            'Hum analytics (jaise Google Analytics) aur advertising (jaise Google AdSense) use kar sakte hain jo apni policies ke according data collect karte hain.',
            'External links par click karne par us website ki apni privacy policy lagu hogi.',
          ],
        },
        {
          heading: '5. Data Security',
          paragraphs: [
            'Hum reasonable security measures use karte hain. Lekin internet par koi bhi transmission 100% secure nahi hota. Isliye sensitive documents humein email karte waqt dhyan rakhein.',
          ],
        },
        {
          heading: '6. Children\u2019s Privacy',
          paragraphs: [
            'Hamari website 13 saal se kam umra ke bachchon se knowingly personal information collect nahi karti.',
          ],
        },
        {
          heading: '7. Changes to This Policy',
          paragraphs: [
            'Hum ye policy kabhi bhi update kar sakte hain. Date ke saath changes is page par publish kiye jayenge.',
          ],
        },
        {
          heading: '8. Contact',
          paragraphs: ['Privacy se judi kisi bhi query ke liye contact@rupeshtech.in par email karein.'],
        },
      ]}
    />
  );
}
