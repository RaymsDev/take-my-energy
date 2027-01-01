/** Quotes are asked by mail: go to the footer, where the address is shown. */
export function goToContact(): void {
  const contact = document.getElementById('contact');
  const reducedMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)',
  ).matches;

  contact?.focus({ preventScroll: true });
  contact?.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth' });
}
