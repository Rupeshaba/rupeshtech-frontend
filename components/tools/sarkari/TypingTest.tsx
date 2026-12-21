'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { Button } from '@/components/ui';
import { Field, selectClass, Alert } from '@/components/tools/shared';
import { Play, RotateCcw, Timer, CheckCircle2 } from 'lucide-react';

const passages: Record<'en' | 'hi', string[]> = {
  en: [
    'Government jobs require dedication and consistent practice. Every day thousands of students prepare for competitive examinations across the country. Success comes to those who stay focused, manage their time well and keep learning from their mistakes. Typing speed is an important skill for many clerical and computer based posts, so practice daily and improve your accuracy along with speed.',
    'A strong foundation in mathematics helps students solve problems quickly during competitive exams. Regular revision of formulas, consistent practice and analysing mistakes can improve scores significantly. Time management is equally important, so attempt easier questions first and keep an eye on the clock while solving the paper.',
  ],
  hi: [
    'सरकारी नौकरी पाने के लिए मेहनत और निरंतर अभ्यास बहुत जरूरी है। हर दिन देश भर में हजारों छात्र प्रतियोगी परीक्षाओं की तैयारी करते हैं। सफलता उन्हें मिलती है जो अपना ध्यान केंद्रित रखते हैं और समय का सही उपयोग करते हैं। टाइपिंग की गति कई कंप्यूटर आधारित पदों के लिए एक महत्वपूर्ण कौशल है, इसलिए रोज अभ्यास करें और शुद्धता भी सुधारें।',
    'परीक्षा की तैयारी में सही रणनीति और नियमित दिनचर्या बहुत मदद करती है। रोज एक निश्चित समय तक पढ़ाई करें, नोट्स बनाएं और पुराने प्रश्नपत्रों को हल करें। जो विषय कठिन लगे उस पर अधिक समय दें और अपनी गलतियों से सीख लें।',
  ],
};

interface Result {
  wpm: number;
  accuracy: number;
  correct: number;
  typed: number;
  time: number;
}

export function TypingTest() {
  const [lang, setLang] = useState<'en' | 'hi'>('en');
  const [duration, setDuration] = useState(60);
  const [passageIndex, setPassageIndex] = useState(0);
  const [input, setInput] = useState('');
  const [running, setRunning] = useState(false);
  const [finished, setFinished] = useState(false);
  const [timeLeft, setTimeLeft] = useState(60);
  const [result, setResult] = useState<Result | null>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const target = passages[lang][passageIndex % passages[lang].length];

  const live = useMemo(() => {
    const typed = input.length;
    let correct = 0;
    for (let i = 0; i < typed && i < target.length; i++) {
      if (input[i] === target[i]) correct++;
    }
    return { typed, correct, accuracy: typed ? Math.round((correct / typed) * 100) : 0 };
  }, [input, target]);

  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => setTimeLeft((t) => Math.max(0, t - 1)), 1000);
    return () => clearInterval(id);
  }, [running]);

  useEffect(() => {
    if (running && timeLeft === 0) {
      finishTest();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [timeLeft, running]);

  function reset(nextDuration = duration, nextLang = lang, nextPassage = passageIndex) {
    setDuration(nextDuration);
    setLang(nextLang);
    setPassageIndex(nextPassage);
    setInput('');
    setRunning(false);
    setFinished(false);
    setResult(null);
    setTimeLeft(nextDuration);
  }

  function start() {
    setInput('');
    setResult(null);
    setFinished(false);
    setTimeLeft(duration);
    setRunning(true);
    setTimeout(() => textareaRef.current?.focus(), 50);
  }

  function finishTest() {
    if (!running) return;
    setRunning(false);
    const elapsed = Math.max(1, duration - timeLeft);
    const typed = input.length;
    let correct = 0;
    for (let i = 0; i < typed && i < target.length; i++) {
      if (input[i] === target[i]) correct++;
    }
    const accuracy = typed ? Math.round((correct / typed) * 100) : 0;
    const wpm = Math.round(correct / 5 / (elapsed / 60));
    setResult({ wpm, accuracy, correct, typed, time: elapsed });
    setFinished(true);
  }

  function nextPassage() {
    const count = passages[lang].length;
    reset(duration, lang, (passageIndex + 1) % count);
  }

  const progress = duration ? (timeLeft / duration) * 100 : 0;

  return (
    <div className="space-y-5">
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label="Language">
          <select
            className={selectClass}
            value={lang}
            disabled={running}
            onChange={(e) => reset(duration, e.target.value as 'en' | 'hi', 0)}
          >
            <option value="en">English</option>
            <option value="hi">हिंदी (Hindi)</option>
          </select>
        </Field>
        <Field label="Test duration">
          <select
            className={selectClass}
            value={duration}
            disabled={running}
            onChange={(e) => reset(parseInt(e.target.value, 10), lang, passageIndex)}
          >
            <option value={30}>30 seconds</option>
            <option value={60}>1 minute</option>
            <option value={120}>2 minutes</option>
          </select>
        </Field>
      </div>

      {/* Stats bar */}
      <div className="grid grid-cols-3 gap-3">
        <div className="surface rounded-[10px] p-3 text-center">
          <p className="text-[11px] font-bold uppercase tracking-wider text-muted">Time left</p>
          <p className="mt-0.5 text-2xl font-extrabold text-primary-600 dark:text-primary-400">
            {timeLeft}s
          </p>
        </div>
        <div className="surface rounded-[10px] p-3 text-center">
          <p className="text-[11px] font-bold uppercase tracking-wider text-muted">Accuracy</p>
          <p className="mt-0.5 text-2xl font-extrabold">{live.accuracy}%</p>
        </div>
        <div className="surface rounded-[10px] p-3 text-center">
          <p className="text-[11px] font-bold uppercase tracking-wider text-muted">Typed</p>
          <p className="mt-0.5 text-2xl font-extrabold">{live.typed}</p>
        </div>
      </div>

      <div className="h-2 overflow-hidden rounded-full bg-border dark:bg-surface-2">
        <div
          className="h-full bg-primary-600 transition-all duration-1000 ease-linear"
          style={{ width: `${progress}%` }}
        />
      </div>

      {/* Passage */}
      <div className="max-h-56 overflow-y-auto whitespace-pre-wrap rounded-card border border-border bg-surface-2 p-4 text-lg leading-loose dark:border-border dark:bg-surface/50">
        {target.split('').map((ch, i) => {
          let cls = 'text-muted dark:text-muted';
          if (i < input.length) {
            cls =
              input[i] === ch
                ? 'text-success-600 dark:text-success-400'
                : 'rounded bg-danger-100 text-danger-600 dark:bg-danger-500/20 dark:text-danger-400';
          } else if (i === input.length && running) {
            cls = 'rounded bg-primary-200 text-primary-900 dark:bg-primary-500/40 dark:text-white';
          }
          return (
            <span key={i} className={cls}>
              {ch}
            </span>
          );
        })}
      </div>

      <textarea
        ref={textareaRef}
        value={input}
        onChange={(e) => setInput(e.target.value)}
        onPaste={(e) => e.preventDefault()}
        disabled={!running}
        rows={4}
        placeholder={
          running
            ? 'Type yahan karein... (paste allowed nahi hai)'
            : 'Start button dabayein, phir yahan type karein'
        }
        className="w-full resize-none rounded-card border border-border bg-surface p-4 text-base outline-none transition-colors focus:border-primary-400 focus:ring-2 focus:ring-primary-100 disabled:opacity-60 dark:border-border dark:bg-surface"
      />

      <div className="flex flex-wrap gap-2.5">
        {!running ? (
          <Button onClick={start} size="lg">
            <Play className="h-4 w-4" /> {finished ? 'Restart Test' : 'Start Test'}
          </Button>
        ) : (
          <Button onClick={finishTest} size="lg" variant="accent">
            <Timer className="h-4 w-4" /> Finish Test
          </Button>
        )}
        <Button onClick={nextPassage} variant="outline" size="lg" disabled={running}>
          <RotateCcw className="h-4 w-4" /> New Passage
        </Button>
      </div>

      {result ? (
        <div className="space-y-3 rounded-card border border-success-200 bg-success-50/60 p-4 dark:border-success-500/25 dark:bg-success-500/5">
          <p className="flex items-center gap-2 font-extrabold text-success-700 dark:text-success-300">
            <CheckCircle2 className="h-5 w-5" /> Test Complete
          </p>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {[
              { label: 'WPM', value: result.wpm },
              { label: 'Accuracy', value: `${result.accuracy}%` },
              { label: 'Correct chars', value: result.correct },
              { label: 'Time', value: `${result.time}s` },
            ].map((x) => (
              <div key={x.label} className="rounded-[10px] bg-surface p-3 text-center dark:bg-surface">
                <p className="text-2xl font-extrabold text-primary-600 dark:text-primary-400">{x.value}</p>
                <p className="text-[11px] font-semibold uppercase tracking-wider text-muted">
                  {x.label}
                </p>
              </div>
            ))}
          </div>
          <p className="text-xs muted">
            WPM correct characters ke basis par calculate hota hai (standard: 5 chars = 1 word).
          </p>
        </div>
      ) : null}

      {!running && !finished ? (
        <Alert>Tip: Screen par dikhe hue passage ko exactly type karein. Time khatam hone par result apne aap aa jayega.</Alert>
      ) : null}
    </div>
  );
}
