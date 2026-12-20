(() => {
  'use strict';
  const pointer = window.matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)');
  const selector = 'button, [role="button"], input[type="button"], input[type="submit"], a[class*="rounded"]';
  let active = null;
  function reset() {
    if (!active) return;
    active.classList.remove('is-magnetic-hover');
    active.style.removeProperty('--button-pull-x');
    active.style.removeProperty('--button-pull-y');
    active = null;
  }
  document.addEventListener('pointermove', event => {
    if (!pointer.matches || event.pointerType !== 'mouse') { reset(); return; }
    const button = event.target.closest?.(selector);
    if (!button || button.disabled || button.getAttribute('aria-disabled') === 'true') { reset(); return; }
    if (active !== button) reset();
    active = button;
    const rect = button.getBoundingClientRect();
    const x = Math.max(-4, Math.min(4, (event.clientX - rect.left - rect.width / 2) * .08));
    const y = Math.max(-3, Math.min(3, (event.clientY - rect.top - rect.height / 2) * .12));
    button.classList.add('is-magnetic-hover');
    button.style.setProperty('--button-pull-x', `${x}px`);
    button.style.setProperty('--button-pull-y', `${y}px`);
  }, { passive: true });
  document.addEventListener('pointerout', event => { if (active && !active.contains(event.relatedTarget)) reset(); }, { passive: true });
  window.addEventListener('blur', reset);
  pointer.addEventListener?.('change', reset);
})();
