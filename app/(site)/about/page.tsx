import type { Metadata } from 'next';
import { LegalPage } from '@/components/LegalPage';

export const metadata: Metadata = {
  title: 'About Us',
  description: 'Know more about RupeshTech — your trusted platform for government jobs, results, yojana and free online tools.',
  alternates: { canonical: '/about' },
};

export default function AboutPage() {
  return (
    <LegalPage
      title="About RupeshTech"
      titleHi="हमारे बारे में"
      intro="RupeshTech (rupeshtech.in) ek independent information and tools platform hai jo government jobs, results, admit cards, admission, scholarship, sarkari yojana aur free online tools ke baare me simple aur accurate jaankari deta hai."
      sections={[
        {
          heading: 'Our Mission',
          paragraphs: [
            'Har saal lakhs of students aur job-seekers sarkari naukri ke liye apply karte hain. RupeshTech ka mission hai un sabhi important updates ko ek hi jagah, simple Hindi aur English me provide karna.',
            'Hum sirf information nahi dete — form bharne me madad karne ke liye free PDF, image aur Sarkari tools bhi provide karte hain.',
          ],
        },
        {
          heading: 'What We Offer',
          bullets: [
            'Latest Sarkari Jobs, Results aur Admit Card updates',
            'Answer Keys, Syllabus aur Admission notifications',
            'Scholarship aur Sarkari Yojana guides',
            '25 working free tools (PDF, image & utility) with 25 more planned — all client-side and private',
            'Sarkari form tools: Image Resizer, Photo+Signature Joiner, Age Calculator, Typing Test',
          ],
        },
        {
          heading: 'Our Sources',
          paragraphs: [
            'Humari team official notifications, government portals aur trusted public sources se information collect karti hai aur use simple language me explain karti hai.',
            'Official source links are enabled only after we confirm they work. Until then, every unavailable link is clearly marked on the post so you never hit a dead button.',
          ],
        },
        {
          heading: 'Important Note',
          paragraphs: [
            'RupeshTech koi government website nahi hai aur kisi government ministry ya department se affiliated nahi hai. Important decisions lene se pehle official website par verify karein.',
          ],
        },
        {
          heading: 'Contact',
          paragraphs: ['Kisi bhi sawaal, suggestion ya correction ke liye hamein contact@rupeshtech.in par email karein.'],
        },
      ]}
    />
  );
}
