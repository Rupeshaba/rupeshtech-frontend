'use client';

import { useEffect, useMemo, useState } from 'react';
import { Cake, CalendarClock, Clock, PartyPopper } from 'lucide-react';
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

export function AgeCalculator() {
  const [dobStr, setDobStr] = useState('');
  const [asOnStr, setAsOnStr] = useState('');

  useEffect(() => {
    setAsOnStr(toInputDate(new Date()));
  }, []);

  const result = useMemo(() => {
    const dob = parseDate(dobStr);
    const asOn = parseDate(asOnStr);
    if (!dob || !asOn) return null;
    if (dob > asOn) return { error: 'Date of birth, as-on date se pehle honi chahiye.' };

    let years = asOn.getFullYear() - dob.getFullYear();
    let months = asOn.getMonth() - dob.getMonth();
    let days = asOn.getDate() - dob.getDate();

    if (days < 0) {
      months -= 1;
      const daysInPrevMonth = new Date(asOn.getFullYear(), asOn.getMonth(), 0).getDate();
      days += daysInPrevMonth;
    }
    if (months < 0) {
      years -= 1;
      months += 12;
    }

    const totalDays = Math.round((asOn.getTime() - dob.getTime()) / 86400000);
    const totalMonths = years * 12 + months;

    let next = new Date(asOn.getFullYear(), dob.getMonth(), dob.getDate());
    if (next < asOn) next = new Date(asOn.getFullYear() + 1, dob.getMonth(), dob.getDate());
    const daysToBirthday = Math.round((next.getTime() - asOn.getTime()) / 86400000);

    return {
      years,
      months,
      days,
      totalDays,
      totalMonths,
      totalWeeks: Math.floor(totalDays / 7),
      totalHours: totalDays * 24,
      daysToBirthday,
    };
  }, [dobStr, asOnStr]);

  return (
    <div className="space-y-5">
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Date of Birth">
          <input
            type="date"
            className={inputClass}
            value={dobStr}
            onChange={(e) => setDobStr(e.target.value)}
            max={asOnStr}
          />
        </Field>
        <Field label="Calculate age as on">
          <input
            type="date"
            className={inputClass}
            value={asOnStr}
            onChange={(e) => setAsOnStr(e.target.value)}
          />
        </Field>
      </div>

      {!dobStr ? (
        <Alert>Apni date of birth select karein — exact age years, months aur days me dikhegi.</Alert>
      ) : null}

      {result && 'error' in result ? <Alert type="error">{result.error}</Alert> : null}

      {result && !('error' in result) ? (
        <>
          <div className="grid grid-cols-3 gap-3">
            {[
              { label: 'Years', value: result.years },
              { label: 'Months', value: result.months },
              { label: 'Days', value: result.days },
            ].map((x) => (
              <div
                key={x.label}
                className="rounded-card bg-gradient-to-br from-primary-600 to-primary-800 p-4 text-center text-white"
              >
                <p className="text-3xl font-extrabold sm:text-4xl">{x.value}</p>
                <p className="mt-0.5 text-xs font-semibold uppercase tracking-wider text-primary-100">
                  {x.label}
                </p>
              </div>
            ))}
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            {[
              { icon: CalendarClock, label: 'Total months', value: result.totalMonths.toLocaleString('en-IN') },
              { icon: CalendarClock, label: 'Total weeks', value: result.totalWeeks.toLocaleString('en-IN') },
              { icon: Clock, label: 'Total days', value: result.totalDays.toLocaleString('en-IN') },
              { icon: Clock, label: 'Approx total hours', value: result.totalHours.toLocaleString('en-IN') },
            ].map(({ icon: Icon, label, value }) => (
              <div
                key={label}
                className="surface flex items-center gap-3 rounded-[10px] p-3.5"
              >
                <span className="grid h-10 w-10 place-items-center rounded-[10px] bg-primary-50 text-primary-600 dark:bg-primary-500/15 dark:text-primary-300">
                  <Icon className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-xs muted">{label}</p>
                  <p className="text-lg font-extrabold">{value}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="flex items-center gap-3 rounded-card border border-accent-200 bg-accent-50 p-4 dark:border-accent-500/25 dark:bg-accent-500/10">
            <PartyPopper className="h-6 w-6 shrink-0 text-accent-600 dark:text-accent-400" />
            <div className="text-sm">
              <p className="font-bold text-accent-800 dark:text-accent-200">
                {result.daysToBirthday === 0
                  ? 'Aaj aapka birthday hai! 🎂'
                  : `Next birthday in ${result.daysToBirthday} day${result.daysToBirthday === 1 ? '' : 's'}`}
              </p>
              <p className="text-accent-700 dark:text-accent-300">
                Age as on selected date: {result.years} years, {result.months} months, {result.days} days.
              </p>
            </div>
          </div>

          <p className="flex items-center gap-1.5 text-xs muted">
            <Cake className="h-3.5 w-3.5" /> Age calculation calendar months ke hisaab se hai.
          </p>
        </>
      ) : null}
    </div>
  );
}
