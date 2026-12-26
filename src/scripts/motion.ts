// Small, dependency-free motion helpers. Everything here is optional polish:
// the site reads fine with JavaScript off or reduced motion on.

const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function reveal() {
  const els = document.querySelectorAll<HTMLElement>('[data-reveal]:not(.is-in)');
  if (reduced() || !('IntersectionObserver' in window)) {
    els.forEach((el) => el.classList.add('is-in'));
    return;
  }
  const io = new IntersectionObserver(
    (entries) => {
      for (const e of entries) {
        if (e.isIntersecting) {
          e.target.classList.add('is-in');
          io.unobserve(e.target);
        }
      }
    },
    { rootMargin: '0px 0px -8% 0px' },
  );
  els.forEach((el) => io.observe(el));
}

let navBound = false;
function navShadow() {
  if (navBound) return;
  navBound = true;
  const set = () => document.documentElement.classList.toggle('scrolled', window.scrollY > 8);
  set();
  window.addEventListener('scroll', set, { passive: true });
}

// Hero: cards lean toward the pointer, and the hero words can "pull" one color forward in the sky.
function paint() {
  const hero = document.querySelector<HTMLElement>('[data-paint]');
  if (!hero || reduced()) return;
  let tx = 0, ty = 0, x = 0, y = 0, raf = 0;
  const tick = () => {
    x += (tx - x) * 0.06;
    y += (ty - y) * 0.06;
    hero.style.setProperty('--px', x.toFixed(3));
    hero.style.setProperty('--py', y.toFixed(3));
    raf = Math.abs(tx - x) + Math.abs(ty - y) > 0.001 ? requestAnimationFrame(tick) : 0;
  };
  hero.addEventListener('pointermove', (e) => {
    const r = hero.getBoundingClientRect();
    tx = (e.clientX - r.left) / r.width - 0.5;
    ty = (e.clientY - r.top) / r.height - 0.5;
    if (!raf) raf = requestAnimationFrame(tick);
  });
  hero.querySelectorAll<HTMLElement>('[data-pull]').forEach((chip) => {
    const on = () => (hero.dataset.focus = chip.dataset.pull);
    const off = () => delete hero.dataset.focus;
    chip.addEventListener('pointerenter', on);
    chip.addEventListener('focus', on);
    chip.addEventListener('pointerleave', off);
    chip.addEventListener('blur', off);
  });
}

// Work filter: chips toggle which disciplines are shown; state lives in ?filter=
function filters() {
  document.querySelectorAll<HTMLElement>('[data-filter-root]').forEach((root) => {
    const chips = root.querySelectorAll<HTMLButtonElement>('[data-filter]');
    const cards = root.querySelectorAll<HTMLElement>('[data-disciplines]');
    const empty = root.querySelector<HTMLElement>('[data-empty]');
    const apply = (f: string, push: boolean) => {
      chips.forEach((c) => c.setAttribute('aria-pressed', String(c.dataset.filter === f)));
      let shown = 0;
      cards.forEach((card) => {
        const show = f === 'all' || card.dataset.disciplines!.split(' ').includes(f);
        card.hidden = !show;
        if (show) shown++;
      });
      if (empty) empty.hidden = shown > 0;
      root.dataset.active = f;
      if (push && root.hasAttribute('data-filter-url')) {
        const u = new URL(location.href);
        f === 'all' ? u.searchParams.delete('filter') : u.searchParams.set('filter', f);
        history.replaceState(history.state, '', u);
      }
    };
    chips.forEach((c) => c.addEventListener('click', () => apply(c.dataset.filter!, true)));
    const initial = new URL(location.href).searchParams.get('filter');
    if (initial && root.hasAttribute('data-filter-url')) apply(initial, false);
  });
}

function lightbox() {
  const dlg = document.getElementById('lightbox') as HTMLDialogElement | null;
  if (!dlg) return;
  const img = dlg.querySelector('img')!;
  const cap = dlg.querySelector('figcaption')!;
  // Every zoomable image on the page, in reading order, so the arrows can step through them.
  const all = [...document.querySelectorAll<HTMLImageElement>('.prose img:not(.wordmark img, .doclink img), img[data-zoom]')];
  let at = 0;
  const show = (i: number) => {
    at = (i + all.length) % all.length;
    const el = all[at];
    img.src = el.currentSrc || el.src;
    img.alt = el.alt;
    cap.textContent = el.alt;
    dlg.dataset.single = all.length < 2 ? 'true' : 'false';
    dlg.dataset.tall = el.naturalWidth && el.naturalHeight / el.naturalWidth > 2.2 ? 'true' : 'false';
    dlg.querySelector('.lightbox__fig')?.scrollTo(0, 0);
  };
  all.forEach((el, i) => el.addEventListener('click', () => { show(i); dlg.showModal(); }));
  dlg.querySelector('.lightbox__nav--prev')?.addEventListener('click', () => show(at - 1));
  dlg.querySelector('.lightbox__nav--next')?.addEventListener('click', () => show(at + 1));
  dlg.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') show(at - 1);
    if (e.key === 'ArrowRight') show(at + 1);
  });
  dlg.addEventListener('click', (e) => { if (e.target === dlg) dlg.close(); });
}

// Case-study media eases in as you scroll to it, like the rest of the page.
function proseMedia() {
  document.querySelectorAll<HTMLElement>('.cs .prose > p:has(> img), .cs .prose .gallery > p, .cs .prose > .split, .cs .prose > .embed, .cs .prose .mail').forEach((el, i) => {
    if (!el.hasAttribute('data-reveal')) {
      el.setAttribute('data-reveal', '');
      el.style.setProperty('--delay', `${(i % 3) * 0.06}s`);
    }
  });
}

// Remember the reader's lens across case studies.
function lens() {
  const inputs = document.querySelectorAll<HTMLInputElement>('input[name="lens"]');
  if (!inputs.length) return;
  try {
    const saved = localStorage.getItem('lens');
    inputs.forEach((i) => { if (i.value === saved) i.checked = true; });
  } catch {}
  inputs.forEach((i) => i.addEventListener('change', () => {
    try { localStorage.setItem('lens', i.value); } catch {}
  }));
}

// TikTok's embed script turns .tiktok-embed blockquotes into a profile player.
// Load it again on every page view so it also works after client-side navigation.
function tiktok() {
  if (!document.querySelector('.tiktok-embed')) return;
  document.getElementById('tiktok-embed-js')?.remove();
  const s = document.createElement('script');
  s.id = 'tiktok-embed-js';
  s.async = true;
  s.src = 'https://www.tiktok.com/embed.js';
  document.body.appendChild(s);
}


// Muted social clips: load and play only while on screen, with a pause button.
function clips() {
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      const v = e.target as HTMLVideoElement;
      if (!e.isIntersecting) v.pause();
      else if (!calm && !v.dataset.held) v.play().catch(() => {});
    });
  }, { threshold: 0.35 });
  document.querySelectorAll<HTMLVideoElement>('video[data-clip]').forEach((v) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'clip__btn';
    const label = () => {
      v.parentElement!.classList.toggle('is-playing', !v.paused);
      btn.setAttribute('aria-label', v.paused ? 'Play video' : 'Pause video');
    };
    const toggle = () => {
      if (v.paused) { delete v.dataset.held; v.play().catch(() => {}); }
      else { v.dataset.held = '1'; v.pause(); }
    };
    v.muted = true;
    v.after(btn);
    v.addEventListener('play', label);
    v.addEventListener('pause', label);
    v.addEventListener('click', toggle);
    btn.addEventListener('click', toggle);
    label();
    io.observe(v);
  });
}

// Story case studies: a chapter list that highlights where you are.
function chapters() {
  const nav = document.querySelector<HTMLElement>('.chapnav');
  const chaps = [...document.querySelectorAll<HTMLElement>('.cs--story .prose .chap')];
  if (!nav || !chaps.length) return;
  const ol = nav.querySelector('ol')!;
  const links = chaps.map((c, i) => {
    c.id ||= `chapter-${i + 1}`;
    const a = document.createElement('a');
    a.href = `#${c.id}`;
    a.textContent = c.querySelector('.chap__t')?.textContent ?? `Chapter ${i + 1}`;
    const li = document.createElement('li'); li.append(a); ol.append(li);
    return a;
  });
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      const i = chaps.indexOf(e.target as HTMLElement);
      links.forEach((l, j) => l.classList.toggle('is-current', j === i));
    });
  }, { rootMargin: '-20% 0px -70% 0px' });
  chaps.forEach((c) => io.observe(c));
  // Show the list once the story starts, hide it near the end of the page.
  const first = chaps[0];
  const onScroll = () => {
    const top = first.getBoundingClientRect().top;
    const end = document.querySelector('.cs__next')?.getBoundingClientRect().top ?? Infinity;
    nav.classList.toggle('is-on', top < innerHeight * 0.6 && end > innerHeight * 0.6);
  };
  addEventListener('scroll', onScroll, { passive: true }); onScroll();
}

export function initMotion() {
  chapters();
  proseMedia();
  tiktok();
  clips();
  reveal();
  navShadow();
  paint();
  filters();
  lightbox();
  lens();
}
