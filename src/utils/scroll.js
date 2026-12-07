const prefersReducedMotion = () =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/**
 * Smoothly scroll to a section, update the URL hash and move keyboard focus
 * to the target so screen-reader and keyboard users land in the right place.
 */
export function scrollToSection(id) {
  const target = id === 'top' ? document.body : document.getElementById(id);
  if (!target) return;

  const behavior = prefersReducedMotion() ? 'auto' : 'smooth';
  if (id === 'top' || id === 'home') {
    window.scrollTo({ top: 0, behavior });
  } else {
    target.scrollIntoView({ behavior, block: 'start' });
  }

  history.replaceState(null, '', id === 'top' ? window.location.pathname : `#${id}`);

  const focusTarget = id === 'top' ? document.getElementById('home') : target;
  if (focusTarget) {
    if (!focusTarget.hasAttribute('tabindex')) focusTarget.setAttribute('tabindex', '-1');
    focusTarget.focus({ preventScroll: true });
  }
}

/** onClick handler factory for in-page anchor links. */
export const handleAnchorClick = (id, after) => (event) => {
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.button === 1) return;
  event.preventDefault();
  after?.();
  scrollToSection(id);
};
