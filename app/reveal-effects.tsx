'use client';

import { useEffect } from 'react';

export function RevealEffects() {
  useEffect(() => {
    if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const items = document.querySelectorAll<HTMLElement>('.reveal');
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          observer.unobserve(entry.target);
        }
      }
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

    items.forEach((item) => observer.observe(item));
    document.documentElement.dataset.reveals = '';

    return () => {
      observer.disconnect();
      delete document.documentElement.dataset.reveals;
    };
  }, []);

  return null;
}
