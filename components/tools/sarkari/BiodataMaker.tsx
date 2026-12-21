'use client';

import { useState } from 'react';
import { jsPDF } from 'jspdf';
import { Button } from '@/components/ui';
import { Alert, Field, Spinner, inputClass } from '@/components/tools/shared';
import { downloadBlob } from '@/lib/utils';

export function BiodataMaker() {
  const [fullName, setFullName] = useState('');
  const [dob, setDob] = useState('');
  const [birthTime, setBirthTime] = useState('');
  const [height, setHeight] = useState('');
  const [complexion, setComplexion] = useState('');
  const [religion, setReligion] = useState('');
  const [caste, setCaste] = useState('');
  const [gotra, setGotra] = useState('');
  const [education, setEducation] = useState('');
  const [occupation, setOccupation] = useState('');
  const [income, setIncome] = useState('');
  const [fatherName, setFatherName] = useState('');
  const [motherName, setMotherName] = useState('');
  const [familyDetails, setFamilyDetails] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [address, setAddress] = useState('');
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
      const margin = 46;
      const maxW = pageW - margin * 2;
      let y = 54;

      const ensure = (need: number) => {
        if (y + need > pageH - margin) {
          doc.addPage();
          y = margin + 10;
        }
      };

      /* Title */
      doc.setFillColor(33, 72, 232);
      doc.rect(0, 0, pageW, 8, 'F');
      y = 66;
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(20);
      doc.setTextColor(33, 72, 232);
      doc.text('MARRIAGE BIODATA', pageW / 2, y, { align: 'center' });
      y += 26;

      doc.setFont('helvetica', 'bold');
      doc.setFontSize(16);
      doc.setTextColor(17, 24, 39);
      doc.text(fullName.trim(), pageW / 2, y, { align: 'center' });
      y += 10;

      doc.setDrawColor(33, 72, 232);
      doc.setLineWidth(1.2);
      doc.line(pageW / 2 - 70, y, pageW / 2 + 70, y);
      y += 20;

      const section = (title: string) => {
        ensure(32);
        doc.setFillColor(238, 244, 255);
        doc.rect(margin, y - 12, maxW, 20, 'F');
        doc.setFont('helvetica', 'bold');
        doc.setFontSize(11);
        doc.setTextColor(33, 72, 232);
        doc.text(title.toUpperCase(), margin + 8, y + 2);
        y += 24;
      };

      const kv = (label: string, value: string) => {
        if (!value.trim()) return;
        const valX = margin + 140;
        const valMaxW = maxW - 140;
        doc.setFont('helvetica', 'normal');
        doc.setFontSize(10.5);
        const lines = doc.splitTextToSize(value.trim(), valMaxW) as string[];
        ensure(Math.max(16, lines.length * 14 + 4));
        doc.setFont('helvetica', 'bold');
        doc.setFontSize(10.5);
        doc.setTextColor(71, 85, 105);
        doc.text(label, margin + 6, y);
        doc.setFont('helvetica', 'normal');
        doc.setTextColor(17, 24, 39);
        lines.forEach((line, i) => {
          if (i > 0) ensure(14);
          doc.text(line, valX, y);
          y += 14;
        });
        y += 3;
      };

      const kvLabel = (label: string, value: string) => kv(label, value);

      section('Personal Details');
      kvLabel('Date of Birth', dob);
      kvLabel('Time of Birth', birthTime);
      kvLabel('Height', height);
      kvLabel('Complexion', complexion);
      kvLabel('Religion', religion);
      kvLabel('Caste', caste);
      kvLabel('Gotra', gotra);
      kvLabel('Education', education);
      kvLabel('Occupation', occupation);
      kvLabel('Annual Income', income);

      section('Family Details');
      kvLabel('Father\u2019s Name', fatherName);
      kvLabel('Mother\u2019s Name', motherName);
      kvLabel('Family Background', familyDetails);

      section('Contact Details');
      kvLabel('Mobile', phone);
      kvLabel('Email', email);
      kvLabel('Address', address);

      if (hobbies.trim()) {
        section('Hobbies / Interests');
        kvLabel('Hobbies', hobbies);
      }

      /* Footer */
      const pages = doc.getNumberOfPages();
      for (let i = 1; i <= pages; i++) {
        doc.setPage(i);
        doc.setFont('helvetica', 'normal');
        doc.setFontSize(8);
        doc.setTextColor(140, 150, 165);
        doc.text('Generated with RupeshTech Marriage Biodata Maker', margin, pageH - 22);
        doc.text(`Page ${i} / ${pages}`, pageW - margin, pageH - 22, { align: 'right' });
      }

      const blob = doc.output('blob');
      const safe = fullName.trim().toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
      downloadBlob(blob, `biodata-${safe || 'my'}.pdf`);
      setSuccess('Biodata PDF ban gaya aur download start ho gaya!');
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
        Shaadi ke biodata ke liye details bharein aur clean PDF download karein. English text best
        results deta hai (PDF standard font Hindi characters support nahi karta).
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
        <Field label="Date of birth">
          <input
            className={inputClass}
            value={dob}
            onChange={(e) => setDob(e.target.value)}
            placeholder="DD/MM/YYYY"
          />
        </Field>
        <Field label="Time of birth">
          <input
            className={inputClass}
            value={birthTime}
            onChange={(e) => setBirthTime(e.target.value)}
            placeholder="e.g. 10:30 AM"
          />
        </Field>
        <Field label="Height">
          <input
            className={inputClass}
            value={height}
            onChange={(e) => setHeight(e.target.value)}
            placeholder={'e.g. 5\'8"'}
          />
        </Field>
        <Field label="Complexion">
          <input
            className={inputClass}
            value={complexion}
            onChange={(e) => setComplexion(e.target.value)}
            placeholder="e.g. Fair"
          />
        </Field>
        <Field label="Religion">
          <input
            className={inputClass}
            value={religion}
            onChange={(e) => setReligion(e.target.value)}
            placeholder="e.g. Hindu"
          />
        </Field>
        <Field label="Caste">
          <input
            className={inputClass}
            value={caste}
            onChange={(e) => setCaste(e.target.value)}
            placeholder="e.g. General / OBC"
          />
        </Field>
        <Field label="Gotra">
          <input
            className={inputClass}
            value={gotra}
            onChange={(e) => setGotra(e.target.value)}
            placeholder="Optional"
          />
        </Field>
        <Field label="Education">
          <input
            className={inputClass}
            value={education}
            onChange={(e) => setEducation(e.target.value)}
            placeholder="e.g. B.Sc, B.Ed"
          />
        </Field>
        <Field label="Occupation">
          <input
            className={inputClass}
            value={occupation}
            onChange={(e) => setOccupation(e.target.value)}
            placeholder="e.g. Teacher / Govt. Job"
          />
        </Field>
        <Field label="Annual income">
          <input
            className={inputClass}
            value={income}
            onChange={(e) => setIncome(e.target.value)}
            placeholder="Optional"
          />
        </Field>
        <Field label="Hobbies">
          <input
            className={inputClass}
            value={hobbies}
            onChange={(e) => setHobbies(e.target.value)}
            placeholder="Reading, Cooking, Sports"
          />
        </Field>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Father's name">
          <input
            className={inputClass}
            value={fatherName}
            onChange={(e) => setFatherName(e.target.value)}
          />
        </Field>
        <Field label="Mother's name">
          <input
            className={inputClass}
            value={motherName}
            onChange={(e) => setMotherName(e.target.value)}
          />
        </Field>
      </div>

      <Field label="Family background">
        <textarea
          className={`${inputClass} h-20 resize-y py-2.5`}
          value={familyDetails}
          onChange={(e) => setFamilyDetails(e.target.value)}
          placeholder="Family members, occupation, etc."
        />
      </Field>

      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Mobile">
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
      </div>

      <Field label="Address">
        <input
          className={inputClass}
          value={address}
          onChange={(e) => setAddress(e.target.value)}
          placeholder="Village / City, District, State"
        />
      </Field>

      {error ? <Alert type="error">{error}</Alert> : null}
      {success ? <Alert type="success">{success}</Alert> : null}

      <Button onClick={onSubmit} disabled={busy} size="lg" className="w-full sm:w-auto">
        {busy ? <Spinner /> : null} {busy ? 'Generating PDF...' : 'Generate Biodata PDF'}
      </Button>
    </div>
  );
}
