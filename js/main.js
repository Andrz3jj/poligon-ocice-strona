/* =========================================================
   POLIGON OCICE — skrypty
   ========================================================= */
(() => {
  'use strict';

  const $  = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];

  /* Obrazki mogą się wysypać zanim skrypt wystartuje, więc obok
     nasłuchu sprawdzamy też stan już wczytanych elementów. */
  const onBroken = (img, fn) => {
    const broken = () => img.complete && img.naturalWidth === 0;
    if (broken()) { fn(); return; }
    img.addEventListener('error', fn, { once: true });
  };

  /* ── zdjęcie zastępcze, gdy docelowego jeszcze nie ma ─── */
  $$('img[data-fallback]').forEach(img => {
    onBroken(img, () => {
      const alt = img.dataset.fallback;
      delete img.dataset.fallback;
      img.src = alt;
    });
  });

  /* ── brakujące zdjęcia: chowamy zamiast pokazywać krzyżyk ── */
  $$('img[data-optional], [data-optional] img').forEach(img => {
    onBroken(img, () => (img.closest('figure') || img).remove());
  });

  /* ── menu mobilne ─────────────────────────────────────── */
  const burger = $('.burger');
  const menu   = $('#menu');

  const closeMenu = () => {
    burger.setAttribute('aria-expanded', 'false');
    menu.classList.remove('is-open');
  };

  burger.addEventListener('click', () => {
    const open = burger.getAttribute('aria-expanded') === 'true';
    burger.setAttribute('aria-expanded', String(!open));
    menu.classList.toggle('is-open', !open);
  });

  menu.addEventListener('click', e => { if (e.target.tagName === 'A') closeMenu(); });
  window.addEventListener('keydown', e => { if (e.key === 'Escape') closeMenu(); });

  /* ── nawigacja: cień po przewinięciu ──────────────────── */
  const nav = $('#nav');
  const onScroll = () => nav.classList.toggle('is-stuck', window.scrollY > 12);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  /* ── animacje wejścia ─────────────────────────────────── */
  const rises = $$('.rise');
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
    rises.forEach(el => el.classList.add('in'));
  } else {
    const io = new IntersectionObserver((entries, obs) => {
      entries.forEach(en => {
        if (!en.isIntersecting) return;
        const sibs = [...(en.target.parentElement?.children || [])].filter(c => c.classList.contains('rise'));
        en.target.style.transitionDelay = `${Math.min(sibs.indexOf(en.target), 7) * 70}ms`;
        en.target.classList.add('in');
        obs.unobserve(en.target);
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    rises.forEach(el => io.observe(el));
  }

  /* ── podświetlenie aktywnej sekcji ────────────────────── */
  const links    = $$('.menu a[href^="#"]:not(.btn)');
  const sections = links.map(a => $(a.getAttribute('href'))).filter(Boolean);

  if (sections.length) {
    const spy = new IntersectionObserver(entries => {
      entries.forEach(en => {
        if (!en.isIntersecting) return;
        links.forEach(a => a.classList.toggle('is-active', a.getAttribute('href') === `#${en.target.id}`));
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    sections.forEach(s => spy.observe(s));
  }

  /* ── lightbox galerii ─────────────────────────────────── */
  const lb    = $('#lb');
  const lbImg = $('#lbImg');
  const lbCap = $('#lbCap');
  let figs = [], idx = 0;

  const refresh = () => { figs = $$('#gal .gal__i'); };

  const show = i => {
    refresh();
    if (!figs.length) return;
    idx = (i + figs.length) % figs.length;
    const fig = figs[idx];
    const img = $('img', fig);
    lbImg.src = img.currentSrc || img.src;
    lbImg.alt = img.alt;
    lbCap.textContent = fig.dataset.cap || '';
    lb.hidden = false;
    document.body.classList.add('lb-open');
  };

  const hide = () => {
    lb.hidden = true;
    lbImg.removeAttribute('src');
    document.body.classList.remove('lb-open');
  };

  $('#gal')?.addEventListener('click', e => {
    const fig = e.target.closest('.gal__i');
    if (!fig) return;
    refresh();
    show(figs.indexOf(fig));
  });

  $('.lb__x').addEventListener('click', hide);
  $('.lb__nav--prev').addEventListener('click', () => show(idx - 1));
  $('.lb__nav--next').addEventListener('click', () => show(idx + 1));
  lb.addEventListener('click', e => { if (e.target === lb) hide(); });

  window.addEventListener('keydown', e => {
    if (lb.hidden) return;
    if (e.key === 'Escape')     hide();
    if (e.key === 'ArrowLeft')  show(idx - 1);
    if (e.key === 'ArrowRight') show(idx + 1);
  });

  /* ── kopiowanie współrzędnych ─────────────────────────── */
  const copyBtn = $('#copyCoords');
  copyBtn?.addEventListener('click', async () => {
    const txt  = '50.544899, 21.679173';
    const orig = copyBtn.textContent;
    try {
      await navigator.clipboard.writeText(txt);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = txt;
      ta.style.cssText = 'position:fixed;opacity:0';
      document.body.append(ta);
      ta.select();
      document.execCommand('copy');
      ta.remove();
    }
    copyBtn.textContent = 'Skopiowano ✓';
    setTimeout(() => { copyBtn.textContent = orig; }, 1800);
  });
})();
