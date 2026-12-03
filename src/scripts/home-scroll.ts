// Homepage scroll story: "from complexity to control".
// Content is fully visible without JS or with reduced motion; this only adds motion on top.
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const EASE = 'power3.out';
// Pinned, scrubbed scenes need room: wide and tall viewports only.
const FULL = '(min-width: 1101px) and (min-height: 760px) and (prefers-reduced-motion: no-preference)';
const TABLET = '(min-width: 961px) and (max-width: 1100px) and (prefers-reduced-motion: no-preference), (min-width: 961px) and (max-height: 759px) and (prefers-reduced-motion: no-preference)';
const MOBILE = '(max-width: 960px) and (prefers-reduced-motion: no-preference)';

const $ = <T extends Element = HTMLElement>(sel: string, root: ParentNode = document) => root.querySelector<T>(sel);
const $$ = <T extends Element = HTMLElement>(sel: string, root: ParentNode = document) => Array.from(root.querySelectorAll<T>(sel));

/* Scene 01 — fragments enter, then drift apart by depth as the hero leaves. */
function hero(parallax: boolean): void {
  const stage = $('[data-hero-stage]');
  if (!stage) return;
  const wins = $$('.hf-w', stage);
  gsap.timeline({ defaults: { ease: EASE } })
    .from(wins, { opacity: 0, y: 48, scale: 0.94, duration: 1.1, stagger: 0.12 })
    .from($$('.hf-wires', stage), { opacity: 0, duration: 0.8 }, '-=0.6')
    .from($$('.hf-core', stage), { opacity: 0, y: 20, duration: 0.8 }, '-=0.6')
    .from($$('.hf-out > div', stage), { opacity: 0, y: 12, stagger: 0.08, duration: 0.6 }, '-=0.5');
  if (!parallax) return;
  const scroll = { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: 0.6 };
  wins.forEach((w) => {
    const depth = Number(w.dataset.depth ?? 1);
    const side = w.offsetLeft + w.offsetWidth / 2 < stage.offsetWidth / 2 ? -1 : 1;
    gsap.to(w, { yPercent: -depth * 22, x: side * depth * 14, ease: 'none', scrollTrigger: scroll });
  });
  gsap.to($$('.hf-wires', stage), { opacity: 0.2, ease: 'none', scrollTrigger: scroll });
}

/* Scene 02 — one network accumulates per "more X" row: nodes pop in, links draw, congestion lights up. */
function complexity(pin: boolean): void {
  const sec = $('[data-od-id="costo"]');
  const field = sec && $('[data-complexity]', sec);
  if (!sec || !field) return;
  const rows = $$('.cf-row', sec);
  const nodes = (n: number) => $$(`.cx-n[data-step="${n}"], .cx-stub[data-step="${n}"]`, field);
  const links = (n: number) => $$(`.cx-l[data-step="${n}"]:not(.cx-stub)`, field);
  const close = $('.cost-close', sec);
  const accent = close && $('em', close);
  const hot = $('.cx-hot', field);
  const net = $('svg', field);

  // Links draw from their first node outward (pathLength=1 makes 1 a full length).
  gsap.set($$('.cx-l:not(.cx-stub)', field), { strokeDasharray: '1 1', strokeDashoffset: 1 });
  const stage = (tl: gsap.core.Timeline, n: number, at: number) => {
    tl.from(nodes(n), { opacity: 0, scale: 0.3, duration: 0.45, stagger: 0.025, ease: 'power2.out' }, at)
      .to(links(n), { strokeDashoffset: 0, duration: 0.55, stagger: 0.015, ease: 'power1.inOut' }, at + 0.15);
  };

  if (!pin) {
    // Unpinned (tablet/mobile): the network builds while it crosses the viewport.
    const build = gsap.timeline({ scrollTrigger: { trigger: field, start: 'top 90%', end: 'bottom 55%', scrub: 0.6 } });
    rows.forEach((_, i) => stage(build, i + 1, i * 0.6));
    return;
  }

  const tl = gsap.timeline({
    defaults: { ease: 'none' },
    scrollTrigger: { trigger: sec, start: 'top top', end: '+=300%', pin: true, scrub: 0.6 }
  });
  gsap.set(rows, { opacity: 0.28 });
  if (hot) gsap.set(hot, { opacity: 0 });
  rows.forEach((row, i) => {
    tl.to(row, { opacity: 1, duration: 0.3 }, i);
    if (i > 0) tl.to(rows[i - 1]!, { opacity: 0.5, duration: 0.3 }, i);
    stage(tl, i + 1, i + 0.05);
  });
  const end = rows.length;
  // Final reveal: congested paths light up over a dimmed network, the conclusion lands.
  if (hot) tl.to($('.cx-links', field), { opacity: 0.55, duration: 0.4 }, end).to(hot, { opacity: 1, duration: 0.4 }, end);
  if (close) tl.fromTo(close, { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.5 }, end);
  if (accent) tl.fromTo(accent, { color: '#ffffff' }, { color: '#9dbcfb', duration: 0.5 }, end + 0.4);
  tl.to(rows, { opacity: 1, duration: 0.3 }, end);
  tl.to({}, { duration: 0.5 });
  // Hand-off to the next scene: the tangle recedes before the section releases.
  if (net) tl.to(net, { scale: 0.92, opacity: 0.6, transformOrigin: '50% 50%', duration: 0.5, ease: 'power1.in' });
}

/* Scene 03 — scattered "before" items align, wires form through the hub, "after" items light up. */
function transformation(pin: boolean): () => void {
  const sec = $('.bridge');
  const ba = sec && $('.ba', sec);
  const hub = ba && $('.ba-mid', ba);
  if (!sec || !ba || !hub) return () => {};
  const before = $$('.ba-before li', ba);
  const after = $$('.ba-after li', ba);

  const NS = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(NS, 'svg');
  svg.setAttribute('class', 'hs-wires');
  svg.setAttribute('aria-hidden', 'true');
  ba.prepend(svg);
  const mk = (cls: string) => {
    const p = document.createElementNS(NS, 'path');
    p.setAttribute('class', cls);
    p.setAttribute('pathLength', '1');
    svg.append(p);
    return p;
  };
  const left = before.map(() => mk('w'));
  const right = after.map(() => mk('w'));
  const flow = [...before.map(() => mk('f')), ...after.map(() => mk('f'))];

  // Layout positions (offsets ignore transforms), so wires match the aligned end state.
  const pos = (el: HTMLElement) => {
    let x = 0, y = 0;
    for (let n: HTMLElement | null = el; n && n !== ba; n = n.offsetParent as HTMLElement | null) { x += n.offsetLeft; y += n.offsetTop; }
    return { x, y, w: el.offsetWidth, h: el.offsetHeight };
  };
  const curve = (x1: number, y1: number, x2: number, y2: number) => {
    const mx = (x1 + x2) / 2;
    return `M${x1},${y1} C${mx},${y1} ${mx},${y2} ${x2},${y2}`;
  };
  const layout = () => {
    svg.setAttribute('viewBox', `0 0 ${ba.offsetWidth} ${ba.offsetHeight}`);
    const h = pos(hub);
    const hy = h.y + h.h / 2;
    before.forEach((li, i) => {
      const p = pos(li);
      const d = curve(p.x + p.w, p.y + p.h / 2, h.x, hy);
      left[i]!.setAttribute('d', d);
      flow[i]!.setAttribute('d', d);
    });
    after.forEach((li, i) => {
      const p = pos(li);
      const d = curve(h.x + h.w, hy, p.x - 12, p.y + p.h / 2);
      right[i]!.setAttribute('d', d);
      flow[before.length + i]!.setAttribute('d', d);
    });
  };
  layout();
  ScrollTrigger.addEventListener('refreshInit', layout);

  const scatter = [
    { x: -70, y: -40, rotation: -6 }, { x: 50, y: 26, rotation: 5 }, { x: -110, y: 44, rotation: -3 },
    { x: 36, y: -22, rotation: 7 }, { x: -48, y: 36, rotation: -5 }
  ];
  const beforeCol = $('.ba-before', ba)!;
  const afterCol = $('.ba-after', ba)!;
  const tl = gsap.timeline({
    defaults: { ease: 'none' },
    scrollTrigger: pin
      ? { trigger: sec, start: 'top top', end: '+=220%', pin: true, scrub: 0.6 }
      : { trigger: ba, start: 'top 90%', end: 'bottom 85%', scrub: 0.6 }
  });
  gsap.set([...left, ...right], { strokeDasharray: 1, strokeDashoffset: 1 });
  tl.from(before, { x: (i) => scatter[i % 5]!.x, y: (i) => scatter[i % 5]!.y, rotation: (i) => scatter[i % 5]!.rotation, duration: 1, stagger: 0.04, ease: 'power2.inOut' }, 0)
    .from(beforeCol, { backgroundColor: 'rgba(247,248,250,0)', borderColor: 'rgba(227,231,237,0)', duration: 0.6 }, 0.4)
    .from(hub, { scale: 0.4, opacity: 0.2, duration: 0.5 }, 1)
    .to(left, { strokeDashoffset: 0, duration: 0.6, stagger: 0.05 }, 1)
    .from(afterCol, { opacity: 0, x: -24, duration: 0.5 }, 1.5)
    .to(right, { strokeDashoffset: 0, duration: 0.6, stagger: 0.05 }, 1.6)
    .from(after, { opacity: 0, x: -20, duration: 0.5, stagger: 0.08 }, 1.7)
    .to(beforeCol, { opacity: 0.6, duration: 0.5 }, 2.1)
    .to(flow, { opacity: 1, duration: 0.4 }, 2.3)
    .to({}, { duration: 0.3 });

  return () => {
    ScrollTrigger.removeEventListener('refreshInit', layout);
    svg.remove();
  };
}

/* Scene 04 — the stage follows whichever service is in reading position. */
function services(): void {
  const sec = $('#capacidades');
  const stage = sec && $('[data-services-stage]', sec);
  if (!sec || !stage) return;
  const caps = $$('.cap', sec);
  caps[0]?.classList.add('is-active');
  caps.forEach((cap, i) => {
    ScrollTrigger.create({
      trigger: cap,
      start: 'top 60%',
      end: 'bottom 60%',
      onToggle: (self) => {
        if (!self.isActive) return;
        stage.dataset.state = String(i);
        caps.forEach((c) => c.classList.toggle('is-active', c === cap));
      }
    });
  });
}

// Release the CSS pre-hide first so tweens read real end values (same task, no paint in between).
document.documentElement.classList.add('nw-ready');
const mm = gsap.matchMedia();
mm.add(FULL, () => {
  hero(true);
  complexity(true);
  const undo = transformation(true);
  services();
  return undo;
});
mm.add(TABLET, () => {
  hero(false);
  complexity(false);
  const undo = transformation(false);
  services();
  return undo;
});
mm.add(MOBILE, () => {
  hero(false);
  complexity(false);
});
// Web fonts change text metrics; re-measure pins once they settle.
document.fonts?.ready.then(() => ScrollTrigger.refresh());
