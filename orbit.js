/* Órbitas inclinadas ao redor do botão INICIAR.
   - Os itens passam à frente (parte baixa) e por trás (parte alta) do círculo.
   - Cada vez que um item some atrás do círculo, volta com outro nome do site. */
document.addEventListener('DOMContentLoaded', () => {
  const portal = document.querySelector('.orbital-portal');
  const home = document.getElementById('screen-home');
  if (!portal || !home) return;

  const TWO_PI = Math.PI * 2;

  /* Temas e tópicos do site (nome + ícone) */
  const POOL = [
    { l: 'HARDWARE',      d: 'M3 9a3 3 0 0 1 3-3h12a3 3 0 0 1 3 3v6a3 3 0 0 1-3 3h-3l-2-3h-4l-2 3H6a3 3 0 0 1-3-3V9z' },
    { l: 'SENSORES',      d: 'M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM12 2v3M12 19v3M2 12h3M19 12h3' },
    { l: 'SOFTWARE',      d: 'M8 7l-5 5 5 5M16 7l5 5-5 5M14 5l-4 14' },
    { l: 'MEDICINA',      d: 'M12 5v14M5 12h14' },
    { l: 'ROI',           d: 'M3 17l6-6 4 4 8-8M15 7h6v6' },
    { l: 'CYBERSICKNESS', d: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM8 14s1.5 2 4 2 4-2 4-2M9 9h.01M15 9h.01' },
    { l: 'IMERSÃO',       d: 'M12 3l8 4.5v9L12 21l-8-4.5v-9L12 3zM12 12l8-4.5M12 12v9M12 12L4 7.5' },
    { l: 'SIMULAÇÃO',     d: 'M6 9h12a3 3 0 0 1 3 3v2a3 3 0 0 1-5 2l-1-1H9l-1 1a3 3 0 0 1-5-2v-2a3 3 0 0 1 3-3zM8 11v3M6.5 12.5h3' },
    { l: 'TREINAMENTO',   d: 'M2 9l10-5 10 5-10 5L2 9zM6 11.5V16c0 1.5 3 3 6 3s6-1.5 6-3v-4.5' },
    { l: 'ERGONOMIA',     d: 'M5 12a7 7 0 0 1 14 0M8.5 12a3.5 3.5 0 0 1 7 0M12 12h.01M12 16v4' },
    { l: 'CIRURGIA',      d: 'M12 21s-7-4.5-7-10a4 4 0 0 1 7-2.5A4 4 0 0 1 19 11c0 5.5-7 10-7 10z' },
    { l: 'LATÊNCIA',      d: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 7v5l3 2' },
    { l: 'ÓCULOS VR',     d: 'M3 9a3 3 0 0 1 3-3h12a3 3 0 0 1 3 3v6a3 3 0 0 1-3 3h-3l-2-3h-4l-2 3H6a3 3 0 0 1-3-3V9zM8 12h.01M16 12h.01' },
    { l: 'CONTROLES',     d: 'M7 4h10v8a5 5 0 0 1-10 0V4zM12 17v4' },
    { l: 'AMBIENTES 3D',  d: 'M12 3l8 4.5v9L12 21l-8-4.5v-9L12 3z' },
    { l: 'ECONOMIA',      d: 'M12 2v20M17 6H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6' },
    { l: 'FOCO TOTAL',    d: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8z' },
    { l: 'SEGURANÇA',     d: 'M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6l8-3z' },
    { l: 'METAVERSO',      d: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18' },
    { l: 'ENGAJAMENTO',    d: 'M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9L12 3z' },
    { l: 'GAMIFICAÇÃO',    d: 'M8 4h8v5a4 4 0 0 1-8 0V4zM8 6H4v1a3 3 0 0 0 4 3M16 6h4v1a3 3 0 0 1-4 3M12 13v4M8 20h8' },
    { l: 'COLABORAÇÃO',    d: 'M9 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM3 20a6 6 0 0 1 12 0M17 11a3 3 0 1 0 0-6M18 14a5 5 0 0 1 3 6' },
    { l: 'RASTREAMENTO',   d: 'M12 3v4M12 17v4M3 12h4M17 12h4M12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6z' },
    { l: 'PRESENÇA',       d: 'M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM5 21a7 7 0 0 1 14 0' },
    { l: 'HÁPTICA',        d: 'M9 11V6a2 2 0 0 1 4 0v5M13 10a2 2 0 0 1 4 0v4a6 6 0 0 1-6 6h-1a5 5 0 0 1-4-2l-2-3a2 2 0 0 1 3-2l1 1' },
    { l: 'CAMPO DE VISÃO', d: 'M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12zM12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6z' },
    { l: 'REALIDADE AUMENTADA', d: 'M4 8V5a1 1 0 0 1 1-1h3M16 4h3a1 1 0 0 1 1 1v3M20 16v3a1 1 0 0 1-1 1h-3M8 20H5a1 1 0 0 1-1-1v-3M9 9h6v6H9z' },
    { l: 'REALIDADE MISTA', d: 'M9 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10zM15 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10z' },
    { l: '6 DOF',          d: 'M12 3v18M3 12h18M12 3l-2 2M12 3l2 2M12 21l-2-2M12 21l2-2M3 12l2-2M3 12l2 2M21 12l-2-2M21 12l-2 2' },
    { l: 'GIROSCÓPIO',     d: 'M3 12a9 4 0 1 0 18 0 9 4 0 0 0-18 0zM12 3v18' },
    { l: 'ACELERÔMETRO',   d: 'M3 17h4l3-10 4 14 3-8h4' },
    { l: 'AVATARES',       d: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21c0-4 3.5-6 8-6s8 2 8 6' },
    { l: 'EDUCAÇÃO',       d: 'M12 6c-2-1.5-5-2-8-2v14c3 0 6 .5 8 2 2-1.5 5-2 8-2V4c-3 0-6 .5-8 2zM12 6v14' },
    { l: 'GAMES',          d: 'M6 9h12a3 3 0 0 1 3 3v2a3 3 0 0 1-5 2l-1-1H9l-1 1a3 3 0 0 1-5-2v-2a3 3 0 0 1 3-3zM6 12h4M8 10v4M15 12h.01M17 14h.01' },
    { l: 'ARQUITETURA',    d: 'M3 21h18M5 21V8l7-5 7 5v13M10 21v-6h4v6' },
    { l: 'TURISMO VIRTUAL', d: 'M12 21s-6-5.5-6-10a6 6 0 0 1 12 0c0 4.5-6 10-6 10zM12 8a3 3 0 1 0 0 6 3 3 0 0 0 0-6z' },
    { l: 'REABILITAÇÃO',   d: 'M3 12h4l2-5 4 10 2-5h6' },
    { l: 'DESEMPENHO',     d: 'M4 20V10M10 20V4M16 20v-8M22 20H2' },
    { l: 'RESOLUÇÃO',      d: 'M3 5h18v14H3zM7 9h4M7 13h10' },
    { l: 'FPS',            d: 'M5 3l14 9-14 9V3z' },
    { l: 'RETENÇÃO',       d: 'M6 3h12v18l-6-4-6 4V3z' },
    { l: 'ÁUDIO 3D',       d: 'M4 9v6h4l5 4V5L8 9H4zM16 9a4 4 0 0 1 0 6M19 6a8 8 0 0 1 0 12' }
  ];

  const orbitBox = portal.querySelector('.orbit3d') || portal;
  /* Mais itens girando (só no desktop): clona itens já existentes de cada órbita */
  const EXTRA = { a: 7, b: 6 };
  Object.keys(EXTRA).forEach(key => {
    const model = portal.querySelector(`.orbit-node[data-orbit="${key}"]`);
    if (!model) return;
    for (let k = 0; k < EXTRA[key]; k++) {
      const el = model.cloneNode(true);
      el.classList.remove('c1', 'c2', 'c3');
      el.classList.add('c' + (((k + 1) % 3) + 1));
      el._extra = true;
      orbitBox.appendChild(el);
    }
  });

  const nodes = [...portal.querySelectorAll('.orbit-node')];
  const orbits = {
    a: { rx: 0.56, ry: 0.24, tilt: -14, period: 16000, dir: 1 },
    b: { rx: 0.5,  ry: 0.22, tilt: 16,  period: 12000, dir: -1 }
  };

  /* fase inicial: itens de cada órbita igualmente espaçados
     (_phase = com os itens extras no desktop; _phase0 = só os originais, p/ mobile) */
  ['a', 'b'].forEach(key => {
    const group = nodes.filter(n => n.dataset.orbit === key);
    const extras = group.filter(n => n._extra);
    const origs = group.filter(n => !n._extra);
    const T = group.length;
    const xs = new Set(extras.map((_, k) => Math.floor((k + 0.5) * T / extras.length)));
    let oi = 0, ei = 0;
    for (let sl = 0; sl < T; sl++) {
      if (xs.has(sl)) { extras[ei++]._phase = (sl / T) * TWO_PI; }
      else { const n = origs[oi]; n._phase = (sl / T) * TWO_PI; n._phase0 = (oi / origs.length) * TWO_PI; oi++; }
    }
    extras.forEach(n => { n._phase0 = 0; });
  });
  nodes.forEach((n, i) => {
    n._lbl = n.querySelector('.lbl');
    n._path = n.querySelector('path');
    n._hasIcon = n.dataset.orbit === 'b';
    n._idx = i;                       // cada item começa com um nome diferente
    n._lap = null;
  });

  function setTopic(n, idx) {
    n._idx = idx;
    const t = POOL[idx];
    n._lbl.textContent = (n._hasIcon ? '' : '◈ ') + t.l;
    if (n._path) n._path.setAttribute('d', t.d);
  }
  nodes.forEach(n => setTopic(n, n._idx));

  /* próximo nome ainda não exibido por outro item */
  function nextTopic(n) {
    const used = new Set(nodes.filter(o => o !== n).map(o => o._idx));
    for (let j = 1; j <= POOL.length; j++) {
      const cand = (n._idx + j) % POOL.length;
      if (!used.has(cand)) return cand;
    }
    return n._idx;
  }

  /* se o sistema pede "reduzir movimento", a órbita continua, só mais lenta */
  const speed = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 0.5 : 1;
  let clock = 0, last = null;

  /* Desktop: os itens percorrem a borda do círculo (entre o anel colorido e o disco),
     centrados no centro do círculo. Quando passam pela parte fora da tela (lado direito),
     voltam com outro nome. Mobile: mantém a órbita elíptica original. */
  const rim = {
    a: { off: 28, period: 55000, dir: 1 },
    b: { off: 74, period: 45000, dir: -1 }
  };

  function render() {
    const ps = orbitBox.clientWidth || portal.clientWidth;
    const small = window.innerWidth <= 600;
    const rimMode = window.innerWidth > 960;
    const D = portal.clientWidth;

    nodes.forEach(n => {
      const key = n.dataset.orbit;

      /* itens extras só aparecem no desktop */
      if (n._extra) {
        if (n._shown !== rimMode) { n.style.display = rimMode ? '' : 'none'; n._shown = rimMode; }
        if (!rimMode) return;
      }

      if (rimMode) {
        const r = rim[key];
        const th = n._phase + r.dir * (clock / r.period) * TWO_PI;

        /* troca o nome ao passar pelo ponto mais à direita (fora da tela) */
        const lap = Math.floor(th / TWO_PI);
        if (n._lap === null) n._lap = lap;
        else if (lap !== n._lap) {
          n._lap = lap;
          setTopic(n, nextTopic(n));
        }

        const R = D / 2 - r.off;
        const x = R * Math.cos(th);
        const y = R * Math.sin(th);
        const front = (1 - Math.cos(th)) / 2;          // 1 = lado esquerdo (visível), 0 = direito
        const scale = 0.82 + 0.22 * front;
        n.style.transform = `translate(-50%, -50%) translate(${x.toFixed(1)}px, ${y.toFixed(1)}px) scale(${scale.toFixed(3)})`;
        n.style.opacity = (0.45 + 0.55 * front).toFixed(2);
        n.style.zIndex = 4;
        return;
      }

      const o = orbits[key];
      const th = n._phase0 + o.dir * (clock / o.period) * TWO_PI;

      /* a cada passagem pelo ponto mais ao fundo (atrás do círculo), troca o nome */
      const lap = Math.floor((th + Math.PI / 2) / TWO_PI);
      if (n._lap === null) n._lap = lap;
      else if (lap !== n._lap) {
        n._lap = lap;
        setTopic(n, nextTopic(n));
      }

      const rx = ps * o.rx * (small && key === 'a' ? 0.92 : 1);
      const x0 = rx * Math.cos(th);
      const y0 = ps * o.ry * Math.sin(th);
      const t = o.tilt * Math.PI / 180;
      const x = x0 * Math.cos(t) - y0 * Math.sin(t);
      const y = x0 * Math.sin(t) + y0 * Math.cos(t);
      const depth = (Math.sin(th) + 1) / 2;           // 0 = atrás, 1 = frente
      const scale = 0.76 + 0.3 * depth;
      n.style.transform = `translate(-50%, -50%) translate(${x.toFixed(1)}px, ${y.toFixed(1)}px) scale(${scale.toFixed(3)})`;
      n.style.opacity = (0.4 + 0.6 * depth).toFixed(2);
      n.style.zIndex = depth > 0.5 ? 4 : -1;          // -1 = atrás do círculo
    });
  }

  function frame(now) {
    if (last === null) last = now;
    const dt = now - last;
    last = now;
    if (home.classList.contains('active')) {
      clock += Math.min(dt, 100) * speed;   // limita saltos quando a aba volta ao foco
      render();
    }
    requestAnimationFrame(frame);
  }

  render();
  requestAnimationFrame(frame);
  window.addEventListener('resize', render);
});