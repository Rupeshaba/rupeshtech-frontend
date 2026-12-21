import type { Metadata } from 'next';
import { LegalPage } from '@/components/LegalPage';

export const metadata: Metadata = {
  title: 'Terms & Conditions',
  description: 'Terms and conditions for using RupeshTech website and tools.',
  alternates: { canonical: '/terms' },
};

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms & Conditions"
      titleHi="नियम व शर्तें"
      updated="16 December 2026"
      intro="RupeshTech (rupeshtech.in) use karne se pehle ye terms dhyan se padhein. Website use karke aap in terms se sehmat maane jaate hain."
      sections={[
        {
          heading: '1. Use of Website',
          paragraphs: [
            'Ye website sirf general information aur utility ke liye hai. Aap website ka use kisi bhi illegal ya harmful purpose ke liye nahi kar sakte.',
            'Aap website ke content ko copy karke apne naam par publish nahi kar sakte bina permission ke.',
          ],
        },
        {
          heading: '2. Information Accuracy',
          paragraphs: [
            'Hum accurate aur updated information dene ki poori koshish karte hain, lekin koi guarantee nahi dete ki sabhi information 100% error-free ya latest hai.',
            'Government jobs, results, dates aur fees ke liye official website hi final authority hai.',
          ],
        },
        {
          heading: '3. Tools Disclaimer',
          paragraphs: [
            'Hamare tools "as is" basis par free available hain. Tools se generate hue documents ki accuracy aur acceptability ki zimmedari user ki hai.',
            'Kisi form ko submit karne se pehle official guidelines ke according documents verify karein.',
          ],
        },
        {
          heading: '4. Intellectual Property',
          paragraphs: [
            'Website ka design, logo aur original content RupeshTech ki property hai. Third-party trademarks unke respective owners ke hain.',
          ],
        },
        {
          heading: '5. Limitation of Liability',
          paragraphs: [
            'Kisi bhi direct ya indirect loss ke liye RupeshTech zimmedar nahi hoga jo website ke use ya information par bharosa karne se ho.',
          ],
        },
        {
          heading: '6. Third-Party Links',
          paragraphs: [
            'Website par official aur third-party links ho sakte hain. Un websites ke content aur policies ke liye hum zimmedar nahi hain.',
          ],
        },
        {
          heading: '7. Changes',
          paragraphs: [
            'Hum in terms ko kabhi bhi update kar sakte hain. Updated terms is page par publish honge.',
          ],
        },
      ]}
    />
  );
}
