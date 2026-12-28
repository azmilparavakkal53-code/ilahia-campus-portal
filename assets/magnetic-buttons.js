(() => {
  'use strict';
  const pointer = window.matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)');
  const selector = 'button, [role="button"], input[type="button"], input[type="submit"], a[class*="rounded"]';
  let active = null;
  let lastSpark = 0;
  function sparkle(x, y) {
    if (!Element.prototype.animate || !document.body) return;
    const now = performance.now();
    if (now - lastSpark < 110) return;
    lastSpark = now;
    const spark = document.createElement('span');
    const size = 3 + Math.random() * 3;
    const dx = (Math.random() - .5) * 24;
    const dy = -8 - Math.random() * 16;
    spark.setAttribute('aria-hidden', 'true');
    Object.assign(spark.style, {
      position: 'fixed', left: `${x}px`, top: `${y}px`, width: `${size}px`, height: `${size}px`,
      borderRadius: '50%', background: '#f5cf72', boxShadow: '0 0 7px #f5cf72',
      pointerEvents: 'none', zIndex: '9999'
    });
    document.body.appendChild(spark);
    const animation = spark.animate([
      { transform: 'translate(-50%, -50%) scale(1)', opacity: .8 },
      { transform: `translate(${dx}px, ${dy}px) scale(.2)`, opacity: 0 }
    ], { duration: 420, easing: 'ease-out', fill: 'forwards' });
    animation.onfinish = animation.oncancel = () => spark.remove();
  }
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
    sparkle(event.clientX, event.clientY);
  }, { passive: true });
  document.addEventListener('pointerout', event => { if (active && !active.contains(event.relatedTarget)) reset(); }, { passive: true });
  window.addEventListener('blur', reset);
  pointer.addEventListener?.('change', reset);
})();
