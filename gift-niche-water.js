/* Local surface ripples: no clock runs until the certificate is disturbed. */
(() => {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const clamp = (v, min, max) => Math.max(min, Math.min(max, v));
  const tau = 2 * Math.PI;

  function mountTouchRipples(art, button, canvas) {
    // Avoid painting a masked, translucent canvas during iOS compositing.
    canvas.hidden = true;
    let effect;
    let pressed = button.getAttribute('aria-pressed');
    const stop = () => { effect?.remove(); effect = null; };
    const flip = new MutationObserver(() => {
      const next = button.getAttribute('aria-pressed');
      if (next === pressed) return;
      pressed = next;
      stop();
      if (reduced.matches || document.hidden) return;

      effect = document.createElement('div');
      effect.className = 'gift-niche-touch-ripples';
      effect.dataset.direction = next === 'true' ? 'right' : 'left';
      effect.setAttribute('aria-hidden', 'true');
      for (let i = 0; i < 3; i++) effect.append(document.createElement('span'));
      effect.lastElementChild.addEventListener('animationend', stop, { once: true });
      canvas.after(effect);
    });
    flip.observe(button, { attributes: true, attributeFilter: ['aria-pressed'] });
    const visibility = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) stop();
    });
    visibility.observe(art);
    reduced.addEventListener('change', stop);
    document.addEventListener('visibilitychange', stop);
    return () => {
      stop();
      canvas.hidden = false;
      flip.disconnect();
      visibility.disconnect();
      reduced.removeEventListener('change', stop);
      document.removeEventListener('visibilitychange', stop);
    };
  }

  function mount(niche) {
    const art = niche.querySelector('.gift-art');
    const card = art.querySelector('.gift-card');
    const button = art.querySelector('[data-turn-card]');
    const canvas = art.querySelector('.gift-niche-water');
    if (!('IntersectionObserver' in window)) return () => {};
    if (matchMedia('(hover: none) and (pointer: coarse)').matches) {
      return mountTouchRipples(art, button, canvas);
    }
    const ctx = canvas.getContext('2d');
    if (!ctx || !('ResizeObserver' in window)) return () => {};
    const events = new AbortController();
    const options = { signal: events.signal, passive: true };
    const waves = [];
    let width = 0, height = 0, dpr = 1, frame = 0;
    let pointer = null, lastPulse = -Infinity, hide = false;

    function stop() {
      cancelAnimationFrame(frame);
      frame = 0;
      waves.length = 0;
      ctx.clearRect(0, 0, width, height);
    }
    function size() {
      const nextWidth = art.clientWidth, nextHeight = art.clientHeight;
      const nextDpr = Math.min(devicePixelRatio || 1, 1.5);
      if (nextWidth === width && nextHeight === height && nextDpr === dpr && canvas.width > 0) return;
      width = nextWidth; height = nextHeight; dpr = nextDpr;
      canvas.width = Math.max(1, Math.round(width * dpr));
      canvas.height = Math.max(1, Math.round(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      stop();
    }
    function draw(time) {
      frame = 0;
      ctx.clearRect(0, 0, width, height);
      for (let i = waves.length - 1; i >= 0; i--) {
        const w = waves[i], age = time - w.start;
        if (age < 0) continue;
        const p = age / w.life;
        if (p >= 1) { waves.splice(i, 1); continue; }
        if (w.edge) {
          // Soft, closed ripples grow around the certificate in all directions.
          const spread = w.reach * (1 - Math.pow(1 - p, 1.35));
          const fade = Math.sin(Math.PI * p) ** 1.7 * w.energy;
          const rx = w.rx + spread, ry = w.ry + spread * .22;
          const x = w.x + w.dx * spread * .12;
          const gradient = ctx.createLinearGradient(x - rx, w.y - ry, x + rx, w.y + ry);
          gradient.addColorStop(0, 'rgba(225,185,135,0)');
          gradient.addColorStop(.2, 'rgba(225,185,135,.40)');
          gradient.addColorStop(.48, 'rgba(246,218,177,.65)');
          gradient.addColorStop(.76, 'rgba(225,185,135,.34)');
          gradient.addColorStop(1, 'rgba(225,185,135,0)');
          ctx.beginPath();
          ctx.ellipse(x, w.y, rx, ry, 0, 0, tau);
          ctx.globalAlpha = fade * .32;
          ctx.strokeStyle = gradient; ctx.lineWidth = 7; ctx.stroke();
          ctx.globalAlpha = fade * .72;
          ctx.lineWidth = 1.2; ctx.stroke();
          continue;
        }
        const radius = 3 + w.reach * (1 - Math.pow(1 - p, 1.35));
        const x = w.x + w.dx * radius * .39;
        const y = w.y + w.dy * radius * .25;
        const opacity = w.energy * Math.min(1, age / 100) * Math.pow(1 - p, 1.65);
        const gradient = ctx.createLinearGradient(x - radius, y - radius * .46, x + radius, y + radius * .46);
        gradient.addColorStop(0, 'rgba(255,225,174,.96)');
        gradient.addColorStop(.47, 'rgba(243,193,125,.54)');
        gradient.addColorStop(1, 'rgba(210,153,93,.82)');
        for (const [offset, color, weight] of [[2.4, '#211109', 1.9], [0, gradient, 1.25]]) {
          ctx.beginPath();
          for (let j = 0; j <= 64; j++) {
            const a = j * tau / 64;
            const push = Math.cos(a) * w.dx + Math.sin(a) * w.dy;
            const r = radius * (1 + .29 * push + .037 * Math.sin(a * 3 + p * 5 + w.phase));
            const px = x + Math.cos(a) * r;
            const py = y + Math.sin(a) * r * .46 + Math.cos(a) * w.dy * r * .13 + offset;
            if (j) ctx.lineTo(px, py); else ctx.moveTo(px, py);
          }
          ctx.closePath();
          ctx.globalAlpha = opacity;
          ctx.strokeStyle = color;
          ctx.lineWidth = weight;
          ctx.stroke();
        }
      }
      ctx.globalAlpha = 1;
      if (waves.length) frame = requestAnimationFrame(draw);
    }

    function emit(clientX, clientY, dx, dy, energy, flip = false) {
      if (reduced.matches || hide || !width || !height) return;
      const rect = art.getBoundingClientRect(), face = card.getBoundingClientRect();
      const norm = Math.hypot(dx, dy) || 1;
      dx /= norm; dy /= norm;
      // Intersect a ray from the contact point with the card silhouette's bounds.
      // The crest starts at the edge and moves outwards instead of crossing the logo.
      const sx = clamp(clientX, face.left, face.right), sy = clamp(clientY, face.top, face.bottom);
      const tx = dx > .005 ? (face.right - sx) / dx : dx < -.005 ? (face.left - sx) / dx : Infinity;
      const ty = dy > .005 ? (face.bottom - sy) / dy : dy < -.005 ? (face.top - sy) / dy : Infinity;
      const t = Math.min(tx, ty);
      const x = sx + dx * t - rect.left, y = sy + dy * t - rect.top;
      const now = performance.now();
      function crest(delay, strength, reach) {
        waves.push({ x, y, dx, dy, energy: strength, reach: Math.min(width * .5, 305) * reach,
          start: now + delay, life: flip ? 1620 : 750 + 600 * energy, phase: now % tau });
      }
      crest(0, energy, .47 + energy * .52);
      if (energy > .48) crest(flip ? 155 : 90, energy * .56, .38 + energy * .40);
      if (flip) crest(325, energy * .30, .69);
      if (waves.length > 16) waves.splice(0, waves.length - 16);
      if (!frame) frame = requestAnimationFrame(draw);
    }
    function outward(event, strength) {
      const r = card.getBoundingClientRect();
      const dx = (event.clientX - r.left) / r.width - .5;
      const dy = (event.clientY - r.top) / r.height - .5;
      emit(event.clientX, event.clientY, dx, dy || .025, strength);
    }
    card.addEventListener('pointerenter', event => {
      if (event.pointerType === 'touch') return;
      pointer = { x: event.clientX, y: event.clientY };
      outward(event, .34);
    }, options);
    card.addEventListener('pointermove', event => {
      if (event.pointerType === 'touch' || !pointer) return;
      const now = performance.now(), dx = event.clientX - pointer.x, dy = event.clientY - pointer.y;
      if (now - lastPulse < 88 || Math.hypot(dx, dy) < 12) return;
      emit(event.clientX, event.clientY, dx, dy, clamp(Math.hypot(dx, dy) / 110, .24, .52));
      pointer = { x: event.clientX, y: event.clientY };
      lastPulse = now;
    }, options);
    card.addEventListener('pointerleave', () => { pointer = null; }, options);
    button.addEventListener('focus', () => {
      if (!button.matches(':focus-visible') || !matchMedia('(hover: hover) and (pointer: fine)').matches) return;
      const r = card.getBoundingClientRect();
      emit(r.left + r.width * .5, r.bottom, 0, 1, .31);
    }, options);
    const flipObserver = new MutationObserver(records => {
      if (!records.length || button.getAttribute('aria-pressed') === records[0].oldValue) return;
      if (reduced.matches || hide || !width || !height) return;
      const r = card.getBoundingClientRect(), bounds = art.getBoundingClientRect();
      const direction = button.getAttribute('aria-pressed') === 'true' ? 1 : -1;
      const now = performance.now();
      // Replace any in-flight flip waves so quick repeated taps stay responsive.
      for (let i = waves.length - 1; i >= 0; i--) if (waves[i].edge) waves.splice(i, 1);
      for (let i = 0; i < 3; i++) waves.push({ edge: true,
        x: r.left + r.width * .5 - bounds.left, y: r.bottom - bounds.top + 2,
        rx: r.width * .28, ry: r.height * .045, dx: direction,
        reach: Math.min(width * .34, 155), energy: .78 - i * .13,
        start: now + i * 280, life: 2450 });
      if (!frame) frame = requestAnimationFrame(draw);
    });
    flipObserver.observe(button, { attributes: true, attributeOldValue: true, attributeFilter: ['aria-pressed'] });
    const resize = new ResizeObserver(size);
    resize.observe(art);
    const visibility = new IntersectionObserver(([entry]) => {
      hide = !entry.isIntersecting;
      if (hide) stop();
    });
    visibility.observe(art);
    reduced.addEventListener('change', stop, options);
    size();
    return () => { events.abort(); flipObserver.disconnect(); resize.disconnect(); visibility.disconnect(); stop(); };
  }

  window.ExtraGiftRipples = { mount };
})();
