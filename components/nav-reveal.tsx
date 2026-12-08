'use client';

import { useEffect } from 'react';

/**
 * Keeps the navigation out of the way until the visitor actually interacts
 * with the page, then reveals it for the rest of the session.
 */
export function NavReveal() {
  useEffect(() => {
    const root = document.documentElement;
    const events = ['pointermove', 'pointerdown', 'touchstart', 'wheel', 'scroll', 'keydown'];
    let revealed = false;

    function reveal() {
      if (revealed) return;
      revealed = true;
      root.classList.add('nav-ready');
      events.forEach((event) => window.removeEventListener(event, reveal));
    }

    events.forEach((event) =>
      window.addEventListener(event, reveal, { passive: true }),
    );

    return () => {
      events.forEach((event) => window.removeEventListener(event, reveal));
    };
  }, []);

  return null;
}
