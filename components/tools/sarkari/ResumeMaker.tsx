'use client';

import { useState } from 'react';
import { jsPDF } from 'jspdf';
import { Button } from '@/components/ui';
import { Alert, Field, Spinner, inputClass } from '@/components/tools/shared';
import { downloadBlob } from '@/lib/utils';

export function ResumeMaker() {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [summary, setSummary] = useState('');
  const [education, setEducation] = useState('');
  const [experience, setExperience] = useState('');
  const [skills, setSkills] = useState('');
  const [languages, setLanguages] = useState('');
  const [hobbies, setHobbies] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  function generate() {
    setError(null);
    setSuccess(null);
    try {
      if (!fullName.trim()) throw new Error('Naam zaroor likhein.');

      const doc = new jsPDF({ unit: 'pt', format: 'a4' });
      const pageW = doc.internal.pageSize.getWidth();
      const pageH = doc.internal.pageSize.getHeight();
      const margin = 42;
      const maxW = pageW - margin * 2;
      let y = 58;

      const ensure = (need: number) => {
        if (y + need > pageH - margin) {
          doc.addPage();
          y = margin + 10;
        }
      };

      /* Header */
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(22);
      doc.setTextColor(17, 24, 39);
      doc.text(fullName.trim(), margin, y);
      y += 19;

      const contact = [phone.trim(), email.trim(), address.trim()].filter(Boolean).join('  |  ');
      if (contact) {
        doc.setFont('helvetica', 'normal');
        doc.setFontSize(9.5);
        doc.setTextColor(90, 100, 115);
        const lines = doc.splitTextToSize(contact, maxW) as string[];
        lines.forEach((line) => {
          ensure(13);
          doc.text(line, margin, y);
          y += 12;
        });
      }
      y += 4;

      const section = (title: string) => {
        ensure(34);
        y += 10;
        doc.setDrawColor(33, 72, 232);
        doc.setLineWidth(1.2);
        doc.line(margin, y, pageW - margin, y);
        y += 15;
        doc.setFont('helvetica', 'bold');
        doc.setFontSize(11.5);
        doc.setTextColor(33, 72, 232);
        doc.text(title.toUpperCase(), margin, y);
        y += 15;
      };

      const paragraph = (text: string) => {
        doc.setFont('helvetica', 'normal');
        doc.setFontSize(10.5);
        doc.setTextColor(31, 41, 55);
        const lines = doc.splitTextToSize(text, maxW) as string[];
        lines.forEach((line) => {
          ensure(14);
          doc.text(line, margin, y);
          y += 14;
        });
      };

      const bulletList = (items: string[]) => {
        doc.setFont('helvetica', 'normal');
        doc.setFontSize(10.5);
        items.forEach((item) => {
          const wrapped = doc.splitTextToSize(item, maxW - 15) as string[];
          wrapped.forEach((line, i) => {
            ensure(14);
            if (i === 0) {
              doc.setTextColor(33, 72, 232);
              doc.text('\u2022', margin, y);
            }
            doc.setTextColor(31, 41, 55);
            doc.text(line, margin + 15, y);
            y += 14;
          });
          y += 2;
        });
      };

      if (summary.trim()) {
        section('Career Objective');
        paragraph(summary.trim());
      }
      if (education.trim()) {
        section('Education');
        bulletList(
          education
            .split(/\n+/)
            .map((s) => s.trim())
            .filter(Boolean),
        );
      }
      if (experience.trim()) {
        section('Experience');
        bulletList(
          experience
            .split(/\n+/)
            .map((s) => s.trim())
            .filter(Boolean),
        );
      }
      if (skills.trim()) {
        section('Skills');
        bulletList(
          skills
            .split(/,|\n/)
            .map((s) => s.trim())
            .filter(Boolean),
        );
      }
      if (languages.trim()) {
        section('Languages');
        paragraph(languages.trim());
      }
      if (hobbies.trim()) {
        section('Hobbies');
        paragraph(hobbies.trim());
      }

      /* Footer on every page */
      const pages = doc.getNumberOfPages();
      for (let i = 1; i <= pages; i++) {
        doc.setPage(i);
        doc.setFont('helvetica', 'normal');
        doc.setFontSize(8);
        doc.setTextColor(140, 150, 165);
        doc.text('Generated with RupeshTech Resume Maker', margin, pageH - 22);
        doc.text(`Page ${i} / ${pages}`, pageW - margin, pageH - 22, { align: 'right' });
      }

      const blob = doc.output('blob');
      const safe = fullName.trim().toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
      downloadBlob(blob, `resume-${safe || 'my'}.pdf`);
      setSuccess('Resume PDF ban gaya aur download start ho gaya!');
    } catch (e) {
      setError(e instanceof Error ? e.message : 'PDF generate nahi hua. Dobara try karein.');
    }
  }

  function onSubmit() {
    setBusy(true);
    setTimeout(() => {
      generate();
      setBusy(false);
    }, 30);
  }

  return (
    <div className="space-y-4">
      <Alert>
        Simple resume ke liye details bharein aur PDF download karein. Best results ke liye English
        text use karein (PDF standard font Hindi characters support nahi karta).
      </Alert>

      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Full name">
          <input
            className={inputClass}
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            placeholder="e.g. Rupesh Kumar"
          />
        </Field>
        <Field label="Phone">
          <input
            className={inputClass}
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+91 98765 43210"
          />
        </Field>
        <Field label="Email">
          <input
            className={inputClass}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
          />
        </Field>
        <Field label="Address">
          <input
            className={inputClass}
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            placeholder="City, State"
          />
        </Field>
      </div>

      <Field label="Career objective / summary">
        <textarea
          className={`${inputClass} h-24 resize-y py-2.5`}
          value={summary}
          onChange={(e) => setSummary(e.target.value)}
          placeholder="Short summary about your goals and strengths..."
        />
      </Field>

      <Field label="Education" hint="Ek line me ek qualification: Degree | Institute | Year | Percentage">
        <textarea
          className={`${inputClass} h-28 resize-y py-2.5`}
          value={education}
          onChange={(e) => setEducation(e.target.value)}
          placeholder={'B.Sc (Computer Science) | XYZ University | 2024 | 78%\n12th (UP Board) | ABC Inter College | 2021 | 82%'}
        />
      </Field>

      <Field label="Experience" hint="Ek line me ek experience: Role | Company | Duration">
        <textarea
          className={`${inputClass} h-24 resize-y py-2.5`}
          value={experience}
          onChange={(e) => setExperience(e.target.value)}
          placeholder={'Computer Operator | ABC Office | 2024 - 2026'}
        />
      </Field>

      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Skills" hint="Comma se alag karein">
          <input
            className={inputClass}
            value={skills}
            onChange={(e) => setSkills(e.target.value)}
            placeholder="MS Office, Typing, Data Entry"
          />
        </Field>
        <Field label="Languages">
          <input
            className={inputClass}
            value={languages}
            onChange={(e) => setLanguages(e.target.value)}
            placeholder="Hindi, English"
          />
        </Field>
      </div>

      <Field label="Hobbies">
        <input
          className={inputClass}
          value={hobbies}
          onChange={(e) => setHobbies(e.target.value)}
          placeholder="Reading, Cricket"
        />
      </Field>

      {error ? <Alert type="error">{error}</Alert> : null}
      {success ? <Alert type="success">{success}</Alert> : null}

      <Button onClick={onSubmit} disabled={busy} size="lg" className="w-full sm:w-auto">
        {busy ? <Spinner /> : null} {busy ? 'Generating PDF...' : 'Generate Resume PDF'}
      </Button>
    </div>
  );
}
