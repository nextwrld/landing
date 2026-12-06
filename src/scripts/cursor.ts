// Desktop-only custom cursor: a dot that tracks the pointer and a ring that trails it.
// Touch / coarse pointers keep the native cursor; text fields keep the native caret.
const fine = window.matchMedia('(hover: hover) and (pointer: fine)');

if (fine.matches) {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const dot = document.createElement('div');
  const ring = document.createElement('div');
  dot.className = 'nw-cursor-dot';
  ring.className = 'nw-cursor-ring';
  dot.setAttribute('aria-hidden', 'true');
  ring.setAttribute('aria-hidden', 'true');
  document.body.append(ring, dot);
  document.documentElement.classList.add('nw-cursor');

  let x = -100, y = -100, rx = x, ry = y;
  const INTERACTIVE = 'a, button, summary, label, select, [role="button"], [data-go]';
  const TEXT = 'input, textarea, [contenteditable="true"]';

  const tick = () => {
    // Trailing ring; snaps when motion is reduced.
    const k = reduced ? 1 : 0.18;
    rx += (x - rx) * k;
    ry += (y - ry) * k;
    dot.style.transform = `translate(${x}px, ${y}px)`;
    ring.style.transform = `translate(${rx}px, ${ry}px)`;
    requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);

  window.addEventListener('pointermove', (e) => {
    if (e.pointerType !== 'mouse') return;
    x = e.clientX;
    y = e.clientY;
    const t = e.target instanceof Element ? e.target : null;
    const root = document.documentElement;
    root.classList.add('nw-cursor-on');
    root.classList.toggle('nw-cursor-hover', !!t?.closest(INTERACTIVE));
    root.classList.toggle('nw-cursor-text', !!t?.closest(TEXT));
  }, { passive: true });
  document.addEventListener('pointerdown', () => document.documentElement.classList.add('nw-cursor-down'));
  document.addEventListener('pointerup', () => document.documentElement.classList.remove('nw-cursor-down'));
  document.documentElement.addEventListener('mouseleave', () => document.documentElement.classList.remove('nw-cursor-on'));
}
