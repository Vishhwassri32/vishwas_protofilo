(() => {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* 1. Rotating Live Pipeline Status in Hero Terminal */
  const statusEl = document.getElementById('live-status');
  const statuses = [
    'Running anomaly & risk scoring pipeline... <span class="ok">[98.4% PRECISION]</span>',
    'Querying RAG vector index & Gemini context... <span class="ok">[142ms LATENCY]</span>',
    'Aggregating SQL & Tableau/Streamlit KPIs... <span class="ok">[SYNCED]</span>',
    'Evaluating feature engineering & model metrics... <span class="ok">[READY]</span>'
  ];

  if (statusEl) {
    let statusIdx = 0;
    setInterval(() => {
      statusIdx = (statusIdx + 1) % statuses.length;
      statusEl.innerHTML = `<span class="prompt">&gt;</span> ${statuses[statusIdx]}`;
    }, 3200);
  }

  /* 2. Bento Card Cursor Spotlight */
  document.querySelectorAll('.bento-card').forEach((card) => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      card.style.setProperty('--mx', `${e.clientX - rect.left}px`);
      card.style.setProperty('--my', `${e.clientY - rect.top}px`);
    });
  });

  if (prefersReducedMotion) return;

  /* 3. Neural Node Canvas (#neural in Hero) */
  const neuralCanvas = document.getElementById('neural');
  if (neuralCanvas && neuralCanvas.getContext) {
    const ctx = neuralCanvas.getContext('2d');
    let width = 0;
    let height = 0;
    let nodes = [];
    const pointer = { x: null, y: null };

    const resizeNeural = () => {
      const rect = neuralCanvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = Math.max(rect.width, 1);
      height = Math.max(rect.height, 1);
      neuralCanvas.width = Math.floor(width * dpr);
      neuralCanvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = Math.min(55, Math.max(22, Math.floor((width * height) / 22000)));
      nodes = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.45,
        vy: (Math.random() - 0.5) * 0.45,
        r: 1.5 + Math.random() * 1.8
      }));
    };

    window.addEventListener('resize', resizeNeural, { passive: true });
    window.addEventListener(
      'mousemove',
      (e) => {
        const rect = neuralCanvas.getBoundingClientRect();
        pointer.x = e.clientX - rect.left;
        pointer.y = e.clientY - rect.top;
      },
      { passive: true }
    );
    window.addEventListener(
      'mouseleave',
      () => {
        pointer.x = null;
        pointer.y = null;
      },
      { passive: true }
    );

    resizeNeural();

    const stepNeural = () => {
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        a.x += a.vx;
        a.y += a.vy;

        if (a.x < 0 || a.x > width) a.vx *= -1;
        if (a.y < 0 || a.y > height) a.vy *= -1;

        if (pointer.x !== null && pointer.y !== null) {
          const dx = pointer.x - a.x;
          const dy = pointer.y - a.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 140 && dist > 1) {
            a.vx += (dx / dist) * 0.012;
            a.vy += (dy / dist) * 0.012;
          }
        }

        // Dampen velocity slightly
        a.vx *= 0.992;
        a.vy *= 0.992;

        ctx.beginPath();
        ctx.arc(a.x, a.y, a.r, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(56, 189, 248, 0.75)';
        ctx.fill();

        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const dist = Math.hypot(a.x - b.x, a.y - b.y);
          if (dist < 125) {
            const alpha = (1 - dist / 125) * 0.24;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.strokeStyle = `rgba(129, 140, 248, ${alpha.toFixed(3)})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }
      }

      requestAnimationFrame(stepNeural);
    };

    requestAnimationFrame(stepNeural);
  }

  /* 4. Subtle Analytics Signal Canvas (#analytics in Projects) */
  const analyticsCanvas = document.getElementById('analytics');
  if (analyticsCanvas && analyticsCanvas.getContext) {
    const actx = analyticsCanvas.getContext('2d');
    let aw = 0;
    let ah = 0;
    let phase = 0;

    const resizeAnalytics = () => {
      const rect = analyticsCanvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      aw = Math.max(rect.width, 1);
      ah = Math.max(rect.height, 1);
      analyticsCanvas.width = Math.floor(aw * dpr);
      analyticsCanvas.height = Math.floor(ah * dpr);
      actx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    window.addEventListener('resize', resizeAnalytics, { passive: true });
    resizeAnalytics();

    const drawSignal = (amp, freq, speed, yOffset, color) => {
      actx.beginPath();
      for (let x = 0; x <= aw; x += 12) {
        const y =
          yOffset +
          Math.sin(x * freq + phase * speed) * amp +
          Math.cos(x * freq * 0.5 - phase * speed * 0.7) * (amp * 0.45);
        if (x === 0) actx.moveTo(x, y);
        else actx.lineTo(x, y);
      }
      actx.strokeStyle = color;
      actx.lineWidth = 1.5;
      actx.stroke();
    };

    const stepAnalytics = () => {
      actx.clearRect(0, 0, aw, ah);
      phase += 0.015;
      drawSignal(26, 0.008, 1, ah * 0.35, 'rgba(56, 189, 248, 0.28)');
      drawSignal(18, 0.012, 1.35, ah * 0.68, 'rgba(129, 140, 248, 0.22)');
      requestAnimationFrame(stepAnalytics);
    };

    requestAnimationFrame(stepAnalytics);
  }
})();