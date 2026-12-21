'use client';

import { useEffect, useMemo, useState } from 'react';
import { CalendarDays, CalendarPlus } from 'lucide-react';
import { Field, inputClass, Alert } from '@/components/tools/shared';

function toInputDate(d: Date) {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function parseDate(s: string): Date | null {
  if (!s) return null;
  const d = new Date(`${s}T00:00:00`);
  return Number.isNaN(d.getTime()) ? null : d;
}

function diffDates(a: Date, b: Date) {
  const [start, end] = a <= b ? [a, b] : [b, a];
  let years = end.getFullYear() - start.getFullYear();
  let months = end.getMonth() - start.getMonth();
  let days = end.getDate() - start.getDate();
  if (days < 0) {
    months -= 1;
    const dim = new Date(end.getFullYear(), end.getMonth(), 0).getDate();
    days += dim;
  }
  if (months < 0) {
    years -= 1;
    months += 12;
  }
  const totalDays = Math.round((end.getTime() - start.getTime()) / 86400000);
  return {
    years,
    months,
    days,
    totalDays,
    totalMonths: years * 12 + months,
    weeks: Math.floor(totalDays / 7),
    remDays: totalDays % 7,
  };
}

export function DateCalculator() {
  const [fromStr, setFromStr] = useState('');
  const [toStr, setToStr] = useState('');

  const [startStr, setStartStr] = useState('');
  const [addDays, setAddDays] = useState('30');

  useEffect(() => {
    const today = toInputDate(new Date());
    setFromStr(today);
    setToStr(today);
    setStartStr(today);
  }, []);

  const diff = useMemo(() => {
    const a = parseDate(fromStr);
    const b = parseDate(toStr);
    if (!a || !b) return null;
    return diffDates(a, b);
  }, [fromStr, toStr]);

  const added = useMemo(() => {
    const d = parseDate(startStr);
    const n = parseInt(addDays, 10);
    if (!d || !Number.isFinite(n)) return null;
    const res = new Date(d);
    res.setDate(res.getDate() + n);
    return res;
  }, [startStr, addDays]);

  return (
    <div className="space-y-5">
      {/* Difference */}
      <div className="surface rounded-card p-4">
        <h3 className="flex items-center gap-2 text-base font-extrabold">
          <CalendarDays className="h-5 w-5 text-primary-600 dark:text-primary-400" />
          Date Difference
        </h3>
        <div className="mt-3 grid gap-4 sm:grid-cols-2">
          <Field label="From date">
            <input
              type="date"
              className={inputClass}
              value={fromStr}
              onChange={(e) => setFromStr(e.target.value)}
            />
          </Field>
          <Field label="To date">
            <input
              type="date"
              className={inputClass}
              value={toStr}
              onChange={(e) => setToStr(e.target.value)}
            />
          </Field>
        </div>

        {diff ? (
          <>
            <div className="mt-4 grid grid-cols-3 gap-3">
              {[
                { label: 'Years', value: diff.years },
                { label: 'Months', value: diff.months },
                { label: 'Days', value: diff.days },
              ].map((x) => (
                <div
                  key={x.label}
                  className="rounded-[10px] bg-gradient-to-br from-primary-600 to-primary-800 p-3 text-center text-white"
                >
                  <p className="text-2xl font-extrabold">{x.value}</p>
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-primary-100">
                    {x.label}
                  </p>
                </div>
              ))}
            </div>
            <div className="mt-3 grid gap-3 sm:grid-cols-3">
              {[
                { label: 'Total days', value: diff.totalDays.toLocaleString('en-IN') },
                { label: 'Total months', value: diff.totalMonths.toLocaleString('en-IN') },
                { label: 'Total weeks', value: `${diff.weeks}w ${diff.remDays}d` },
              ].map((x) => (
                <div key={x.label} className="rounded-[10px] border border-border p-3 dark:border-border">
                  <p className="text-xs muted">{x.label}</p>
                  <p className="text-lg font-extrabold">{x.value}</p>
                </div>
              ))}
            </div>
          </>
        ) : (
          <div className="mt-3">
            <Alert>Dono dates select karein.</Alert>
          </div>
        )}
      </div>

      {/* Add / subtract */}
      <div className="surface rounded-card p-4">
        <h3 className="flex items-center gap-2 text-base font-extrabold">
          <CalendarPlus className="h-5 w-5 text-primary-600 dark:text-primary-400" />
          Add / Subtract Days
        </h3>
        <p className="mt-0.5 text-xs muted">
          Kisi date me days jodein ya ghataein (negative number se subtract hoga)
        </p>
        <div className="mt-3 grid gap-4 sm:grid-cols-2">
          <Field label="Start date">
            <input
              type="date"
              className={inputClass}
              value={startStr}
              onChange={(e) => setStartStr(e.target.value)}
            />
          </Field>
          <Field label="Days (+ / -)">
            <input
              type="number"
              className={inputClass}
              value={addDays}
              onChange={(e) => setAddDays(e.target.value)}
              placeholder="e.g. 30 or -15"
            />
          </Field>
        </div>

        {added ? (
          <div className="mt-4 rounded-[10px] border border-primary-100 bg-primary-50/60 p-4 dark:border-primary-500/25 dark:bg-primary-500/10">
            <p className="text-xs font-semibold uppercase tracking-wider text-primary-600 dark:text-primary-300">
              Result date
            </p>
            <p className="mt-1 text-2xl font-extrabold text-text dark:text-white">
              {added.toLocaleDateString('en-IN', {
                weekday: 'long',
                day: 'numeric',
                month: 'long',
                year: 'numeric',
              })}
            </p>
            <p className="mt-0.5 text-sm muted">{toInputDate(added)}</p>
          </div>
        ) : null}
      </div>
    </div>
  );
}
