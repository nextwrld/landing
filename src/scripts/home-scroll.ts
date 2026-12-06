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

/* Scene 02 — each "more X" row lights up when it reaches reading position (and dims again going back). */
function complexity(): void {
  $$('[data-od-id="problema"] .prow, [data-od-id="problema"] .cf-row').forEach((row) => {
    ScrollTrigger.create({ trigger: row, start: 'top 65%', toggleClass: 'is-on', end: 'max' });
  });
}

/* Scene 03 — (auto-plays on enter) scattered "before" items align, wires form through the hub, "after" items light up. */
function transformation(): () => void {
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
    defaults: { ease: 'power1.inOut' },
    // Plays on its own once the lists are in view; rewinds when scrolling back above so it can replay.
    scrollTrigger: { trigger: ba, start: 'top 70%', toggleActions: 'play none none reverse' }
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

/* Scene 05 — process: the stage follows scroll. Desktop reads progress through the sticky track; mobile follows each step. */
function processStory(desktop: boolean): () => void {
  const root = $('[data-process]');
  const frame = root && $('.ps-frame', root);
  if (!root || !frame) return () => {};
  const steps = $$('.ps-step', root);
  const navs = $$('[data-go]', root);
  const set = (i: number) => {
    if (root.dataset.stage === String(i)) return;
    root.dataset.stage = String(i);
    steps.forEach((s, j) => s.classList.toggle('is-active', j === i));
    navs.forEach((b, j) => {
      b.classList.toggle('is-active', j === i);
      if (j === i) b.setAttribute('aria-current', 'step');
      else b.removeAttribute('aria-current');
    });
  };
  let go: (i: number) => void;
  if (desktop) {
    // Sticky range: from the frame reaching its CSS top until the end of the track releases it.
    const top = () => parseFloat(getComputedStyle(frame).top) || 0;
    const sync = (p: number) => {
      root.style.setProperty('--p', p.toFixed(3));
      set(Math.min(steps.length - 1, Math.floor(p * steps.length)));
    };
    const st = ScrollTrigger.create({
      trigger: root,
      start: () => `top ${top()}px`,
      end: () => `bottom ${top() + frame.offsetHeight}px`,
      onUpdate: (self) => sync(self.progress)
    });
    sync(st.progress);
    go = (i) => window.scrollTo({ top: st.start + ((i + 0.5) / steps.length) * (st.end - st.start), behavior: 'smooth' });
  } else {
    steps.forEach((s, i) => ScrollTrigger.create({ trigger: s, start: 'top 75%', end: 'bottom 75%', onToggle: (self) => { if (self.isActive) set(i); } }));
    go = (i) => steps[i]?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
  const onClick = (e: Event) => {
    const b = (e.target as Element).closest<HTMLElement>('[data-go]');
    if (b) go(Number(b.dataset.go));
  };
  root.addEventListener('click', onClick);
  return () => {
    root.removeEventListener('click', onClick);
    root.style.removeProperty('--p');
  };
}

// Release the CSS pre-hide first so tweens read real end values (same task, no paint in between).
document.documentElement.classList.add('nw-ready');
const mm = gsap.matchMedia();
mm.add(FULL, () => {
  hero(true);
  complexity();
  const undo = transformation();
  services();
  const undoProcess = processStory(true);
  return () => { undo(); undoProcess(); };
});
mm.add(TABLET, () => {
  hero(false);
  complexity();
  const undo = transformation();
  services();
  const undoProcess = processStory(true);
  return () => { undo(); undoProcess(); };
});
mm.add(MOBILE, () => {
  hero(false);
  complexity();
  return processStory(false);
});
// Web fonts change text metrics; re-measure pins once they settle.
document.fonts?.ready.then(() => ScrollTrigger.refresh());
