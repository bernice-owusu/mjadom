import { useLayoutEffect } from 'react';

export function useRevealSections() {
  useLayoutEffect(() => {
    const sections = Array.from(
      document.querySelectorAll<HTMLElement>('main > section'),
    ).filter(
      (section) => section.id !== 'home' && section.id !== 'facility',
    );

    if (sections.length === 0) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;

    if (prefersReducedMotion) return;

    sections.forEach((section) => section.classList.add('scroll-reveal'));

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0, rootMargin: '0px 0px -12% 0px' },
    );

    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);
}
