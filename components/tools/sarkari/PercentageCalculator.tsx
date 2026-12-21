'use client';

import { useState } from 'react';
import { Field, inputClass } from '@/components/tools/shared';

function num(v: string) {
  const n = parseFloat(v);
  return Number.isFinite(n) ? n : null;
}

function fmt(n: number) {
  if (!Number.isFinite(n)) return '—';
  return (Math.round(n * 100) / 100).toLocaleString('en-IN');
}

function ResultBox({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-[10px] border border-primary-100 bg-primary-50/60 p-3.5 dark:border-primary-500/25 dark:bg-primary-500/10">
      <p className="text-xs font-semibold uppercase tracking-wider text-primary-600 dark:text-primary-300">
        {label}
      </p>
      <p className="mt-1 text-2xl font-extrabold text-text dark:text-white">{value}</p>
    </div>
  );
}

function MarksPercent() {
  const [obtained, setObtained] = useState('');
  const [total, setTotal] = useState('');
  const o = num(obtained);
  const t = num(total);
  const res = o !== null && t !== null && t !== 0 ? (o / t) * 100 : null;

  return (
    <div className="surface rounded-card p-4">
      <h3 className="text-base font-extrabold">Marks Percentage</h3>
      <p className="mt-0.5 text-xs muted">Obtained marks ka total marks se percentage</p>
      <div className="mt-3 grid gap-3 sm:grid-cols-2">
        <Field label="Obtained marks">
          <input
            type="number"
            className={inputClass}
            value={obtained}
            onChange={(e) => setObtained(e.target.value)}
            placeholder="e.g. 450"
          />
        </Field>
        <Field label="Total marks">
          <input
            type="number"
            className={inputClass}
            value={total}
            onChange={(e) => setTotal(e.target.value)}
            placeholder="e.g. 600"
          />
        </Field>
      </div>
      {res !== null ? (
        <div className="mt-3">
          <ResultBox label="Percentage" value={`${fmt(res)}%`} />
        </div>
      ) : null}
    </div>
  );
}

function PercentOf() {
  const [percent, setPercent] = useState('');
  const [value, setValue] = useState('');
  const p = num(percent);
  const v = num(value);
  const res = p !== null && v !== null ? (p / 100) * v : null;

  return (
    <div className="surface rounded-card p-4">
      <h3 className="text-base font-extrabold">X% of Y</h3>
      <p className="mt-0.5 text-xs muted">Kisi number ka kitna percent nikalna hai</p>
      <div className="mt-3 grid gap-3 sm:grid-cols-2">
        <Field label="Percentage (%)">
          <input
            type="number"
            className={inputClass}
            value={percent}
            onChange={(e) => setPercent(e.target.value)}
            placeholder="e.g. 25"
          />
        </Field>
        <Field label="Number">
          <input
            type="number"
            className={inputClass}
            value={value}
            onChange={(e) => setValue(e.target.value)}
            placeholder="e.g. 800"
          />
        </Field>
      </div>
      {res !== null ? (
        <div className="mt-3">
          <ResultBox label={`${fmt(p!)}% of ${fmt(v!)}`} value={fmt(res)} />
        </div>
      ) : null}
    </div>
  );
}

function PercentChange() {
  const [oldVal, setOldVal] = useState('');
  const [newVal, setNewVal] = useState('');
  const o = num(oldVal);
  const n = num(newVal);
  const res = o !== null && n !== null && o !== 0 ? ((n - o) / Math.abs(o)) * 100 : null;

  return (
    <div className="surface rounded-card p-4">
      <h3 className="text-base font-extrabold">Percentage Increase / Decrease</h3>
      <p className="mt-0.5 text-xs muted">Purani value se nayi value me badlav</p>
      <div className="mt-3 grid gap-3 sm:grid-cols-2">
        <Field label="Old value">
          <input
            type="number"
            className={inputClass}
            value={oldVal}
            onChange={(e) => setOldVal(e.target.value)}
            placeholder="e.g. 5000"
          />
        </Field>
        <Field label="New value">
          <input
            type="number"
            className={inputClass}
            value={newVal}
            onChange={(e) => setNewVal(e.target.value)}
            placeholder="e.g. 6000"
          />
        </Field>
      </div>
      {res !== null ? (
        <div className="mt-3">
          <ResultBox
            label={res >= 0 ? 'Increase' : 'Decrease'}
            value={`${res >= 0 ? '+' : ''}${fmt(res)}%`}
          />
        </div>
      ) : null}
    </div>
  );
}

export function PercentageCalculator() {
  return (
    <div className="space-y-4">
      <MarksPercent />
      <PercentOf />
      <PercentChange />
    </div>
  );
}
