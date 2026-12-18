(function () {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = matchMedia('(pointer: fine)').matches;

  const top = document.querySelector('.top');
  const onScroll = () => { if (top) top.classList.toggle('scrolled', scrollY > 8); };
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  const revealEls = [...document.querySelectorAll('.reveal')];
  const show = el => {
    if (el.classList.contains('in')) return;
    el.classList.add('in');
    el.addEventListener('transitionend', e => {
      if (e.propertyName === 'opacity' || e.propertyName === 'transform') el.classList.add('reveal-done');
    });
    setTimeout(() => el.classList.add('reveal-done'), 1500);
  };
  if (!('IntersectionObserver' in window) || reduced) {
    revealEls.forEach(el => {
      el.classList.add('in');
      el.classList.add('reveal-done');
    });
  } else {
    const io = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          show(e.target);
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0 });
    revealEls.forEach(el => io.observe(el));
    let sweepQueued = false;
    addEventListener('scroll', () => {
      if (sweepQueued) return;
      sweepQueued = true;
      requestAnimationFrame(() => {
        sweepQueued = false;
        const vh = innerHeight;
        revealEls.forEach(el => {
          if (el.classList.contains('in')) return;
          const r = el.getBoundingClientRect();
          if (r.bottom > 0 && r.top < vh) show(el);
        });
      });
    }, { passive: true });
  }

  const counters = [...document.querySelectorAll('.count')];
  const easeOut = t => 1 - Math.pow(1 - t, 3);
  function animateCount(el) {
    const target = parseFloat(el.dataset.count);
    const pre = el.dataset.prefix || '';
    const suf = el.dataset.suffix || '';
    if (reduced || !isFinite(target)) {
      el.textContent = pre + target + suf;
      return;
    }
    const t0 = performance.now(), dur = 1100;
    const tick = now => {
      const p = Math.min((now - t0) / dur, 1);
      el.textContent = pre + Math.round(target * easeOut(p)) + suf;
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }
  if (!('IntersectionObserver' in window)) {
    counters.forEach(animateCount);
  } else {
    const cio = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          animateCount(e.target);
          cio.unobserve(e.target);
        }
      });
    }, { threshold: .25 });
    counters.forEach(el => cio.observe(el));
  }

  const hero = document.querySelector('.hero');
  if (hero && fine && !reduced) {
    const layers = [...hero.querySelectorAll('.ph')].map(ph => ({
      el: ph,
      depth: parseFloat(ph.dataset.depth || '1')
    }));
    const target = { x: 0, y: 0 }, cur = { x: 0, y: 0 };
    let raf = null;
    hero.addEventListener('mousemove', e => {
      const r = hero.getBoundingClientRect();
      target.x = ((e.clientX - r.left) / r.width - .5) * 2;
      target.y = ((e.clientY - r.top) / r.height - .5) * 2;
      hero.style.setProperty('--mx', (e.clientX - r.left) + 'px');
      hero.style.setProperty('--my', (e.clientY - r.top) + 'px');
      if (!raf) raf = requestAnimationFrame(loop);
    });
    hero.addEventListener('mouseleave', () => {
      target.x = 0;
      target.y = 0;
      hero.style.removeProperty('--mx');
      hero.style.removeProperty('--my');
      if (!raf) raf = requestAnimationFrame(loop);
    });
    function loop() {
      cur.x += (target.x - cur.x) * .08;
      cur.y += (target.y - cur.y) * .08;
      layers.forEach(l => {
        l.el.style.transform = 'translate3d(' + (cur.x * l.depth * 18).toFixed(2) + 'px,' + (cur.y * l.depth * 14).toFixed(2) + 'px,0)';
      });
      if (Math.abs(target.x - cur.x) > .001 || Math.abs(target.y - cur.y) > .001) {
        raf = requestAnimationFrame(loop);
      } else {
        raf = null;
      }
    }
  }

  if (fine && !reduced) {
    document.querySelectorAll('.card').forEach(card => {
      const rx = { cur: 0, tgt: 0 }, ry = { cur: 0, tgt: 0 };
      let raf = null;
      card.addEventListener('mousemove', e => {
        if (!card.classList.contains('in')) return;
        const r = card.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width;
        const py = (e.clientY - r.top) / r.height;
        rx.tgt = (py - .5) * -7;
        ry.tgt = (px - .5) * 9;
        card.style.setProperty('--mx', (e.clientX - r.left) + 'px');
        card.style.setProperty('--my', (e.clientY - r.top) + 'px');
        if (!raf) raf = requestAnimationFrame(tilt);
      });
      card.addEventListener('mouseleave', () => {
        rx.tgt = 0;
        ry.tgt = 0;
        if (!raf) raf = requestAnimationFrame(tilt);
      });
      function tilt() {
        rx.cur += (rx.tgt - rx.cur) * .14;
        ry.cur += (ry.tgt - ry.cur) * .14;
        if (Math.abs(rx.cur) > .01 || Math.abs(ry.cur) > .01 || rx.tgt || ry.tgt) {
          card.style.transform = 'perspective(900px) rotateX(' + rx.cur.toFixed(2) + 'deg) rotateY(' + ry.cur.toFixed(2) + 'deg) translateY(-4px)';
          raf = requestAnimationFrame(tilt);
        } else {
          card.style.transform = '';
          raf = null;
        }
      }
    });
  }
})();
