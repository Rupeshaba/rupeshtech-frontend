'use client';

import { Suspense, useEffect, useRef, useState } from 'react';
import { usePathname, useSearchParams } from 'next/navigation';

const PRESSED_SELECTOR = 'a[href], button, summary, [role="button"], label[for]';

function clearPressed(el: Element | null) {
  if (!el) return;
  el.removeAttribute('data-pressed');
}

function isInternalNavigation(event: MouseEvent, anchor: HTMLAnchorElement): boolean {
  if (event.defaultPrevented || event.button !== 0) return false;
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return false;
  if (anchor.target && anchor.target !== '_self') return false;
  if (anchor.hasAttribute('download')) return false;
  const href = anchor.getAttribute('href') ?? '';
  if (!href || href.startsWith('#') || /^(?:mailto|tel|javascript):/i.test(href)) return false;
  try {
    const url = new URL(anchor.href, window.location.href);
    if (url.origin !== window.location.origin) return false;
    return `${url.pathname}${url.search}${url.hash}` !== `${window.location.pathname}${window.location.search}${window.location.hash}`;
  } catch {
    return false;
  }
}

function NavigationFeedback() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [navigating, setNavigating] = useState(false);
  const timerRef = useRef<number | null>(null);
  const pressedRef = useRef<Element | null>(null);

  const stopNavigating = () => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    setNavigating(false);
    document.documentElement.classList.remove('is-navigating');
  };

  useEffect(() => {
    stopNavigating();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname, searchParams]);

  useEffect(() => {
    const startNavigating = () => {
      setNavigating(true);
      document.documentElement.classList.add('is-navigating');
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
      timerRef.current = window.setTimeout(stopNavigating, 15000);
    };

    const releasePressed = () => {
      const el = pressedRef.current;
      pressedRef.current = null;
      if (!el) return;
      window.setTimeout(() => clearPressed(el), 120);
    };

    const onPointerDown = (event: PointerEvent) => {
      const target = event.target instanceof Element ? event.target.closest(PRESSED_SELECTOR) : null;
      if (!target) return;
      clearPressed(pressedRef.current);
      pressedRef.current = target;
      target.setAttribute('data-pressed', 'true');
    };

    const onPointerUp = () => releasePressed();
    const onPointerCancel = () => releasePressed();

    const onClick = (event: MouseEvent) => {
      const target = event.target instanceof Element ? event.target.closest(PRESSED_SELECTOR) : null;
      if (target) {
        target.setAttribute('data-pressed', 'true');
        pressedRef.current = target;
        window.setTimeout(() => clearPressed(target), 180);
      }
      const anchor = event.target instanceof Element ? event.target.closest('a[href]') : null;
      if (anchor instanceof HTMLAnchorElement && isInternalNavigation(event, anchor)) {
        startNavigating();
      }
    };

    const onSubmit = (event: SubmitEvent) => {
      if (event.defaultPrevented) return;
      const form = event.target instanceof HTMLFormElement ? event.target : null;
      if (!form) return;
      if ((form.getAttribute('method') ?? 'get').toLowerCase() === 'get') return;
      startNavigating();
    };

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Enter' && event.key !== ' ') return;
      const target = event.target instanceof Element ? event.target.closest(PRESSED_SELECTOR) : null;
      if (target) target.setAttribute('data-pressed', 'true');
    };

    document.addEventListener('pointerdown', onPointerDown, true);
    document.addEventListener('pointerup', onPointerUp, true);
    document.addEventListener('pointercancel', onPointerCancel, true);
    document.addEventListener('click', onClick, true);
    document.addEventListener('submit', onSubmit, true);
    document.addEventListener('keydown', onKeyDown, true);
    window.addEventListener('popstate', stopNavigating);

    return () => {
      document.removeEventListener('pointerdown', onPointerDown, true);
      document.removeEventListener('pointerup', onPointerUp, true);
      document.removeEventListener('pointercancel', onPointerCancel, true);
      document.removeEventListener('click', onClick, true);
      document.removeEventListener('submit', onSubmit, true);
      document.removeEventListener('keydown', onKeyDown, true);
      window.removeEventListener('popstate', stopNavigating);
      clearPressed(pressedRef.current);
      stopNavigating();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (!navigating) return null;
  return (
    <div
      className="nav-progress fixed inset-x-0 top-0 z-[100] h-[3px] overflow-hidden bg-primary-100/70"
      role="progressbar"
      aria-label="Loading page"
    >
      <span className="nav-progress-bar block h-full w-2/5 bg-primary-600" />
    </div>
  );
}

export function ClickFeedback() {
  return (
    <Suspense fallback={null}>
      <NavigationFeedback />
    </Suspense>
  );
}
