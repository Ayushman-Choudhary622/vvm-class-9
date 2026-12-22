/* =====================================================================
   VVM Class 9 Virtual Science Laboratory — Complete App & Sim Engine
   Covers ALL 44 NCERT Class 9 Lab Manual Experiments (Units I, II, III)
   ===================================================================== */

(() => {
  const TRACKS = {
    sci9: { label: 'Class 9 Science', short: 'V9', sub: 'NCERT Science · 44 Experiments', data: window.EXPERIMENTS_9 || window.EXPERIMENTS || [], lsDone: 'vvm_class9_completed_v1', lsStar: 'vvm_class9_starred_v1' },
    sci10: { label: 'Class 10 Science', short: 'V10', sub: 'NCERT Science · 56 Experiments', data: window.EXPERIMENTS_10 || [], lsDone: 'vvm_class10_completed_v1', lsStar: 'vvm_class10_starred_v1' },
    math9: { label: 'Class 9 Maths', short: 'M9', sub: 'NCERT Maths Lab · 34 Activities', data: window.MATH_9 || [], lsDone: 'vvm_math9_completed_v1', lsStar: 'vvm_math9_starred_v1' },
    math10: { label: 'Class 10 Maths', short: 'M10', sub: 'NCERT Maths Lab · 32 Activities', data: window.MATH_10 || [], lsDone: 'vvm_math10_completed_v1', lsStar: 'vvm_math10_starred_v1' }
  };
  let currentTrack = 'sci9';
  let EXPS = TRACKS.sci9.data;

  const STAGES = [
    { key: 'theory', label: 'Theory' },
    { key: 'setup', label: 'Setup' },
    { key: 'perform', label: 'Perform' },
    { key: 'observe', label: 'Observe' },
    { key: 'conclusion', label: 'Conclusion' },
    { key: 'notes', label: 'Notes' },
    { key: 'guide', label: 'Exam Guide' },
    { key: 'questions', label: 'Questions' }
  ];

  const loadSet = key => {
    try {
      const s = JSON.parse(localStorage.getItem(key) || '[]');
      return new Set(Array.isArray(s) ? s : []);
    } catch { return new Set(); }
  };
  const completedByTrack = {
    sci9: loadSet(TRACKS.sci9.lsDone),
    sci10: loadSet(TRACKS.sci10.lsDone),
    math9: loadSet(TRACKS.math9.lsDone),
    math10: loadSet(TRACKS.math10.lsDone)
  };
  const starredByTrack = {
    sci9: loadSet(TRACKS.sci9.lsStar),
    sci10: loadSet(TRACKS.sci10.lsStar),
    math9: loadSet(TRACKS.math9.lsStar),
    math10: loadSet(TRACKS.math10.lsStar)
  };
  let completedSet = completedByTrack.sci9;
  let starredSet = starredByTrack.sci9;

  let state = {
    unitFilter: 'all',
    search: '',
    exp: null,
    stage: 0,
    placedItems: new Set(),
    checkedSteps: new Set(),
    capturedImages: [],      // [{ dataUrl, caption }]
    numericVals: {},
    qualVals: {},
    revealedAnswers: new Set(),
    mcqAnswers: {},
    simReadings: {},
    animId: null,
    simTimer: null,
    audioCtx: null
  };

  /* ---------- Utilities ---------- */
  const $ = (sel, root = document) => root.querySelector(sel);
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;' }[c]));

  /* Textbook-quality square root vinculum renderer (unbroken top bar over whole expression!) */
  function fmtMath(str) {
    let s = esc(str);
    // √(...)  with balanced inner parens handled up to 2 levels
    s = s.replace(/√\(([^()]*(?:\([^()]*\)[^()]*)*)\)/g, '<span class="math-rad"><span class="rad-sym">√</span><span class="rad-body">$1</span></span>');
    // √[...]
    s = s.replace(/√\[([^\]]+)\]/g, '<span class="math-rad"><span class="rad-sym">√</span><span class="rad-body">$1</span></span>');
    // Single token like √2, √L, √T, √μ, √n
    s = s.replace(/√([A-Za-z0-9ₙ₋₁₂₃₄]+)/g, '<span class="math-rad"><span class="rad-sym">√</span><span class="rad-body">$1</span></span>');
    return s;
  }

  /* Crisp Stage 1 Reference Figures so "From the figure..." ALWAYS shows the real figure! */
  function renderTheoryFigure(exp) {
    const t = (exp.shortTitle + ' ' + exp.aim).toLowerCase();
    // If this is a Mathematics activity with an exact mathMode, render its real bespoke figure right inside Theory!
    if (exp.simType === 'math_lab' && exp.simConfig?.mathMode) {
      const cfg = getMathControls(exp.simConfig.mathMode);
      const mSvg = buildMathSvg(exp.simConfig.mathMode, cfg.d1 ?? 5, cfg.d2 ?? 3, exp);
      if (mSvg) {
        return `<div class="theory-fig-box"><svg viewBox="0 0 540 290">${mSvg.svg}</svg><small>Reference Figure: ${esc(mSvg.caption || exp.shortTitle)}</small></div>`;
      }
    }
    if (t.includes('spiral')) {
      let parts = '';
      const ox = 200, oy = 165, u = 42;
      let ang = 0, px = ox + u, py = oy;
      parts += `<line x1="${ox}" y1="${oy}" x2="${px}" y2="${py}" stroke="#1e293b" stroke-width="3"/>`;
      parts += `<text x="${ox-14}" y="${oy+16}" font-family="monospace" font-size="13" font-weight="700" fill="#1e293b">A</text>`;
      parts += `<text x="${px+6}" y="${py+16}" font-family="monospace" font-size="13" font-weight="700" fill="#1e293b">B</text>`;
      parts += `<text x="${(ox+px)/2}" y="${oy+18}" text-anchor="middle" font-family="monospace" font-size="11" fill="#475569">1</text>`;
      const labels = ['C','D','E','F','G','H'];
      for (let i = 1; i <= 5; i++) {
        const prevAng = ang;
        ang += Math.atan(1 / Math.sqrt(i));
        const r = u * Math.sqrt(i + 1);
        const nx = ox + Math.cos(-ang) * r, ny = oy + Math.sin(-ang) * r;
        // Right angle small square cue
        const dx = (ox - px) / Math.hypot(ox - px, oy - py) * 7, dy = (oy - py) / Math.hypot(ox - px, oy - py) * 7;
        const lx = (nx - px) / Math.hypot(nx - px, ny - py) * 7, ly = (ny - py) / Math.hypot(nx - px, ny - py) * 7;
        parts += `<polyline points="${px+dx},${py+dy} ${px+dx+lx},${py+dy+ly} ${px+lx},${py+ly}" fill="none" stroke="#d97706" stroke-width="1.5"/>`;
        parts += `<line x1="${px}" y1="${py}" x2="${nx}" y2="${ny}" stroke="#0f766e" stroke-width="2.5"/>`;
        parts += `<line x1="${ox}" y1="${oy}" x2="${nx}" y2="${ny}" stroke="#1d4ed8" stroke-width="2.5"/>`;
        parts += `<circle cx="${nx}" cy="${ny}" r="3.2" fill="#1d4ed8"/>`;
        parts += `<text x="${nx + Math.cos(-ang)*12}" y="${ny + Math.sin(-ang)*12 + 4}" text-anchor="middle" font-family="monospace" font-size="12" font-weight="700" fill="#1e293b">${labels[i-1]}</text>`;
        const radTxt = i + 1 === 4 ? '√4 = 2' : `√${i+1}`;
        parts += `<text x="${(ox+nx)/2 - 4}" y="${(oy+ny)/2 - 4}" text-anchor="middle" font-family="monospace" font-size="11" font-weight="700" fill="#be123c">${radTxt}</text>`;
        px = nx; py = ny;
      }
      return `<div class="theory-fig-box"><svg viewBox="0 0 420 270">${parts}</svg><small>Reference Figure: Square Root Spiral (each outer leg = 1 unit, each corner = 90°)</small></div>`;
    }
    // 2. Separation of Sand, Salt & NH4Cl (Exp 11)
    if (exp.simType === 'separation_3') {
      return `<div class="theory-fig-box"><svg viewBox="0 0 600 165">
        <g transform="translate(15,20)"><rect x="20" y="92" width="60" height="8" fill="#475569"/><path d="M22,90 Q50,115 78,90 Z" fill="#f1f5f9" stroke="#334155" stroke-width="2"/><polygon points="28,88 50,35 72,88" fill="rgba(226,232,240,0.6)" stroke="#334155" stroke-width="2"/><text x="50" y="130" text-anchor="middle" font-family="monospace" font-size="10.5" font-weight="700">1. Sublime NH₄Cl</text></g>
        <text x="148" y="82" font-size="22" fill="#0f766e">→</text>
        <g transform="translate(168,20)"><rect x="22" y="38" width="56" height="62" rx="6" fill="#bae6fd" stroke="#334155" stroke-width="2"/><rect x="26" y="86" width="48" height="10" fill="#c2a378"/><text x="50" y="130" text-anchor="middle" font-family="monospace" font-size="10.5" font-weight="700">2. Dissolve Salt</text></g>
        <text x="298" y="82" font-size="22" fill="#0f766e">→</text>
        <g transform="translate(318,20)"><polygon points="22,30 78,30 55,68 45,68" fill="#fff" stroke="#334155" stroke-width="2"/><ellipse cx="50" cy="48" rx="14" ry="5" fill="#c2a378"/><rect x="26" y="74" width="48" height="28" rx="4" fill="#e0f2fe" stroke="#334155" stroke-width="2"/><text x="50" y="130" text-anchor="middle" font-family="monospace" font-size="10.5" font-weight="700">3. Filter Sand</text></g>
        <text x="448" y="82" font-size="22" fill="#0f766e">→</text>
        <g transform="translate(468,20)"><path d="M20,76 Q50,108 80,76 Z" fill="#fff" stroke="#334155" stroke-width="2"/><ellipse cx="50" cy="76" rx="22" ry="5" fill="#f8fafc" stroke="#94a3b8"/><path d="M36,62 Q40,42 36,28 M50,60 Q54,40 50,24 M64,62 Q68,42 64,28" stroke="#64748b" stroke-width="2" fill="none" stroke-dasharray="3 2"/><text x="50" y="130" text-anchor="middle" font-family="monospace" font-size="10.5" font-weight="700">4. Evaporate Water</text></g>
      </svg><small>Reference Figure: 4-Stage Sequential Separation Flowchart</small></div>`;
    }
    // 3. Sublimation funnel figure (Exp 6)
    if (exp.simType === 'sublimation') {
      return `<div class="theory-fig-box"><svg viewBox="0 0 360 190">
        <line x1="125" y1="128" x2="105" y2="178" stroke="#334155" stroke-width="4"/><line x1="235" y1="128" x2="255" y2="178" stroke="#334155" stroke-width="4"/>
        <rect x="115" y="122" width="130" height="7" fill="#64748b"/>
        <path d="M130,106 Q180,140 230,106 Z" fill="#f8fafc" stroke="#334155" stroke-width="2.5"/>
        <polygon points="140,104 180,34 220,104" fill="rgba(226,232,240,0.55)" stroke="#334155" stroke-width="2.5"/>
        <circle cx="180" cy="24" r="9" fill="#fef3c7" stroke="#92400e" stroke-width="2"/>
        <ellipse cx="180" cy="154" rx="10" ry="18" fill="#f97316"/>
        <text x="238" y="30" font-family="monospace" font-size="11">Cotton plug</text>
        <text x="236" y="75" font-family="monospace" font-size="11">Inverted funnel</text>
        <text x="236" y="114" font-family="monospace" font-size="11">China dish</text>
        <text x="200" y="162" font-family="monospace" font-size="11">Burner</text>
      </svg><small>Reference Figure: Sublimation Apparatus</small></div>`;
    }
    // 4. Quadratic Parabola (10th Maths Act 2)
    if (t.includes('parabola') || t.includes('quadratic')) {
      let pts = '';
      for (let gx = -5.2; gx <= 5.2; gx += 0.25) pts += `${200+gx*18},${136 - (gx*gx - 9)*4.2} `;
      return `<div class="theory-fig-box"><svg viewBox="0 0 400 220">
        <line x1="30" y1="136" x2="370" y2="136" stroke="#475569" stroke-width="2"/><line x1="200" y1="15" x2="200" y2="205" stroke="#475569" stroke-width="2"/>
        <polyline points="${pts}" fill="none" stroke="#7c3aed" stroke-width="3.5"/>
        <circle cx="146" cy="136" r="5" fill="#dc2626"/><circle cx="254" cy="136" r="5" fill="#dc2626"/>
        <text x="146" y="156" text-anchor="middle" font-family="monospace" font-size="12" font-weight="700" fill="#dc2626">α</text>
        <text x="254" y="156" text-anchor="middle" font-family="monospace" font-size="12" font-weight="700" fill="#dc2626">β</text>
      </svg><small>Reference Figure: Parabola y = ax² + bx + c showing real zeroes α &amp; β</small></div>`;
    }
    // 5. Wave Pulse / Linear Mass Density reference diagram (Exp 42)
    if (exp.simType === 'wave_pulse') {
      return `<div class="theory-fig-box"><svg viewBox="0 0 460 130">
        <rect x="20" y="25" width="12" height="80" fill="#334155"/><rect x="428" y="25" width="12" height="80" fill="#334155"/>
        <path d="M32,75 L155,75 Q195,18 235,75 L428,75" fill="none" stroke="#1d4ed8" stroke-width="4"/>
        <line x1="32" y1="108" x2="428" y2="108" stroke="#64748b" stroke-width="1.5" stroke-dasharray="4 3"/>
        <text x="230" y="122" text-anchor="middle" font-family="monospace" font-size="11.5" font-weight="700">Length L · Tension T · Linear Mass Density μ = m / L · Speed v = √(T/μ)</text>
      </svg><small>Reference Figure: Transverse Pulse Travelling Along Stretched String</small></div>`;
    }
    return '';
  }

  function unitColor(u) {
    if (u === 1) return { accent: '#0f766e', soft: '#e6f5f3' };
    if (u === 2) return { accent: '#15803d', soft: '#e8f6ec' };
    if (u === 4) return { accent: '#7c3aed', soft: '#f3eefe' };
    return { accent: '#1d4ed8', soft: '#ebf1fe' };
  }

  function itemIcon(item) {
    const t = (item.id + ' ' + item.label).toLowerCase();
    if (t.includes('microscope') || t.includes('scope')) return '🔬';
    if (t.includes('lens')) return '🔍';
    if (t.includes('slide') || t.includes('cover')) return '🧫';
    if (t.includes('spring') || t.includes('balance')) return '⚖️';
    if (t.includes('cylinder') || t.includes('beaker') || t.includes('flask') || t.includes('overflow')) return '🧪';
    if (t.includes('syringe')) return '💉';
    if (t.includes('burner') || t.includes('lamp')) return '🔥';
    if (t.includes('thermo')) return '🌡️';
    if (t.includes('watch') || t.includes('clock')) return '⏱️';
    if (t.includes('magnet')) return '🧲';
    if (t.includes('funnel') || t.includes('filter')) return '▽';
    if (t.includes('graph') || t.includes('chart')) return '📈';
    if (t.includes('pencil') || t.includes('ruler') || t.includes('protractor') || t.includes('scale')) return '📐';
    if (t.includes('pendulum') || t.includes('bob')) return '🟡';
    if (t.includes('slinky') || t.includes('string') || t.includes('thread') || t.includes('rope')) return '〰️';
    if (t.includes('pipe')) return '🎺';
    if (t.includes('egg')) return '🥚';
    if (t.includes('onion')) return '🧅';
    if (t.includes('potato')) return '🥔';
    if (t.includes('dal') || t.includes('pea')) return '🫘';
    if (t.includes('leaf') || t.includes('stem') || t.includes('twig') || t.includes('plant') || t.includes('dicot') || t.includes('monocot')) return '🌿';
    if (t.includes('ice')) return '🧊';
    if (t.includes('water') || t.includes('liquid') || t.includes('oil') || t.includes('kerosene') || t.includes('spirit') || t.includes('juice')) return '💧';
    if (t.includes('acid') || t.includes('hcl') || t.includes('hno') || t.includes('cs2') || t.includes('iodine') || t.includes('stain') || t.includes('safranin') || t.includes('methylene')) return '🧴';
    if (t.includes('salt') || t.includes('sugar') || t.includes('chalk') || t.includes('sand') || t.includes('sulphur') || t.includes('nh4cl') || t.includes('bacl') || t.includes('na2so')) return '🧂';
    if (t.includes('forceps') || t.includes('needle') || t.includes('blade') || t.includes('knife') || t.includes('spatula')) return '✂️';
    if (t.includes('dish') || t.includes('watch glass')) return '🥣';
    if (t.includes('pulley')) return '⚙️';
    if (t.includes('block')) return '🪵';
    if (t.includes('torch')) return '🔦';
    if (t.includes('card') || t.includes('news')) return '📄';
    if (t.includes('wall')) return '🧱';
    return item.kind === 'chemical' ? '⚗️' : item.kind === 'specimen' ? '🧬' : '🧰';
  }

  function playChime(freq = 660, dur = 0.09) {
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      if (!state.audioCtx) state.audioCtx = new AC();
      const ctx = state.audioCtx;
      if (ctx.state === 'suspended') ctx.resume();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.value = freq;
      gain.gain.setValueAtTime(0.06, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + dur);
      osc.connect(gain); gain.connect(ctx.destination);
      osc.start(); osc.stop(ctx.currentTime + dur);
    } catch {}
  }

  let toastTimer = null;
  function toast(msg) {
    const el = $('#toast');
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('show'), 2400);
  }

  function stopAnimations() {
    if (state.animId) { cancelAnimationFrame(state.animId); state.animId = null; }
    if (state.simTimer) { clearInterval(state.simTimer); state.simTimer = null; }
  }

  window.toggleFullscreen = function () {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen?.().catch(() => {});
    } else {
      document.exitFullscreen?.().catch(() => {});
    }
  };

  function saveCompleted() {
    try { localStorage.setItem(TRACKS[currentTrack].lsDone, JSON.stringify([...completedSet])); } catch {}
  }
  function saveStarred() {
    try { localStorage.setItem(TRACKS[currentTrack].lsStar, JSON.stringify([...starredSet])); } catch {}
  }
  window.toggleStar = function (id, ev) {
    if (ev) ev.stopPropagation();
    if (starredSet.has(id)) starredSet.delete(id);
    else { starredSet.add(id); playChime(880, 0.08); toast('★ Added to Starred!'); }
    saveStarred();
    renderUnitTabs();
    renderDashboard();
  };
  window.resetCurrentProgress = function () {
    const tr = TRACKS[currentTrack];
    if (!confirm(`Reset all completed progress for ${tr.label}? (Your starred items will stay safe.)`)) return;
    completedSet.clear();
    saveCompleted();
    playChime(320, 0.14);
    toast(`↻ Progress reset for ${tr.label}.`);
    renderDashboard();
  };

  function updateClassCards() {
    if ($('#csProg9')) $('#csProg9').textContent = `${completedByTrack.sci9.size} / ${TRACKS.sci9.data.length} completed`;
    if ($('#csProg10')) $('#csProg10').textContent = `${completedByTrack.sci10.size} / ${TRACKS.sci10.data.length} completed`;
    if ($('#csProgM')) $('#csProgM').textContent = `${completedByTrack.math9.size + completedByTrack.math10.size} / ${TRACKS.math9.data.length + TRACKS.math10.data.length} completed`;
  }

  function renderUnitTabs() {
    const tabsEl = $('#unitTabs');
    if (!tabsEl) return;
    const c = u => EXPS.filter(e => e.unit === u).length;
    const stCnt = starredSet.size;
    if (currentTrack === 'sci9') {
      tabsEl.innerHTML = `
        <button class="tab ${state.unitFilter==='all'?'active':''}" data-unit="all">All <span class="tab-count">${EXPS.length}</span></button>
        <button class="tab ${state.unitFilter==='star'?'active':''}" data-unit="star">★ Starred <span class="tab-count">${stCnt}</span></button>
        <button class="tab t1 ${state.unitFilter==='1'?'active':''}" data-unit="1">Unit I · Materials <span class="tab-count">${c(1)}</span></button>
        <button class="tab t2 ${state.unitFilter==='2'?'active':''}" data-unit="2">Unit II · Biology <span class="tab-count">${c(2)}</span></button>
        <button class="tab t3 ${state.unitFilter==='3'?'active':''}" data-unit="3">Unit III · Physics <span class="tab-count">${c(3)}</span></button>
      `;
    } else if (currentTrack === 'sci10') {
      tabsEl.innerHTML = `
        <button class="tab ${state.unitFilter==='all'?'active':''}" data-unit="all">All <span class="tab-count">${EXPS.length}</span></button>
        <button class="tab ${state.unitFilter==='star'?'active':''}" data-unit="star">★ Starred <span class="tab-count">${stCnt}</span></button>
        <button class="tab t1 ${state.unitFilter==='1'?'active':''}" data-unit="1">Unit I · Chemistry <span class="tab-count">${c(1)}</span></button>
        <button class="tab t2 ${state.unitFilter==='2'?'active':''}" data-unit="2">Unit II · Biology <span class="tab-count">${c(2)}</span></button>
        <button class="tab t3 ${state.unitFilter==='3'?'active':''}" data-unit="3">Unit III · Optics <span class="tab-count">${c(3)}</span></button>
        <button class="tab t4 ${state.unitFilter==='4'?'active':''}" data-unit="4">Unit IV · Elec &amp; Mag <span class="tab-count">${c(4)}</span></button>
      `;
    } else {
      tabsEl.innerHTML = `
        <button class="tab ${state.unitFilter==='all'?'active':''}" data-unit="all">All <span class="tab-count">${EXPS.length}</span></button>
        <button class="tab ${state.unitFilter==='star'?'active':''}" data-unit="star">★ Starred <span class="tab-count">${stCnt}</span></button>
        <button class="tab t1 ${state.unitFilter==='1'?'active':''}" data-unit="1">Part 1 · Algebra <span class="tab-count">${c(1)}</span></button>
        <button class="tab t2 ${state.unitFilter==='2'?'active':''}" data-unit="2">Part 2 · Geometry <span class="tab-count">${c(2)}</span></button>
        <button class="tab t3 ${state.unitFilter==='3'?'active':''}" data-unit="3">Part 3 · Mensur. &amp; Stats <span class="tab-count">${c(3)}</span></button>
      `;
    }
  }

  window.dismissSplash = function () {
    const sp = $('#entrySplash');
    if (sp) sp.classList.add('gone');
    const cs = $('#classSelectView');
    if (cs) cs.classList.add('active');
    updateClassCards();
  };

  window.showClassSelector = function () {
    stopAnimations();
    state.exp = null;
    $('#studioView').classList.remove('active');
    $('#dashboardView').classList.add('hidden');
    $('#dashTopbar').style.display = 'none';
    $('#classSelectView').classList.add('active');
    updateClassCards();
    window.scrollTo(0, 0);
  };

  window.selectTrack = function (trKey) {
    currentTrack = TRACKS[trKey] ? trKey : 'sci9';
    const tr = TRACKS[currentTrack];
    EXPS = tr.data;
    completedSet = completedByTrack[currentTrack];
    starredSet = starredByTrack[currentTrack];
    state.unitFilter = 'all';
    state.search = '';
    if ($('#searchInput')) $('#searchInput').value = '';
    if ($('#brandMark')) $('#brandMark').textContent = tr.short;
    if ($('#brandTitle')) $('#brandTitle').textContent = `VVM ${tr.label}`;
    if ($('#brandSub')) $('#brandSub').textContent = tr.sub;
    if ($('#dashHeading')) $('#dashHeading').innerHTML = `${tr.label}<br />Interactive Lab`;
    document.title = `VVM ${tr.label} — Virtual Lab`;
    $('#classSelectView').classList.remove('active');
    $('#dashboardView').classList.remove('hidden');
    $('#dashTopbar').style.display = 'flex';
    renderUnitTabs();
    renderDashboard();
    playChime(700, 0.12);
    window.scrollTo(0, 0);
  };
  window.selectClass = cls => window.selectTrack(cls === 10 ? 'sci10' : 'sci9');

  function updateGlobalProgress() {
    const done = completedSet.size;
    const total = EXPS.length || 44;
    const pct = Math.round((done / total) * 100);
    const pill = $('#topProgressPill');
    if (pill) {
      pill.textContent = `${done} / ${total} Completed`;
      pill.classList.toggle('done', done === total);
    }
    if ($('#heroPercent')) $('#heroPercent').textContent = `${pct}%`;
    if ($('#heroDoneText')) $('#heroDoneText').textContent = `${done} of ${total} done`;
    if ($('#heroBar')) $('#heroBar').style.width = `${pct}%`;
  }

  /* ---------- Safe Formula Evaluator ---------- */
  function evalCalc(formula, vars) {
    try {
      const names = Object.keys(vars);
      const vals = names.map(k => {
        const v = Number(vars[k]);
        return Number.isFinite(v) ? v : NaN;
      });
      const fn = new Function(...names, `return (${formula});`);
      const res = fn(...vals);
      if (!Number.isFinite(res)) return null;
      return Math.round(res * 1000) / 1000;
    } catch { return null; }
  }

  function getCalcValues(exp) {
    const out = {};
    const vars = {};
    (exp.observations?.numeric || []).forEach(n => {
      const raw = state.numericVals[n.id];
      vars[n.id] = (raw !== undefined && raw !== '') ? Number(raw) : n.sample;
    });
    (exp.observations?.calculations || []).forEach(c => {
      const rawCheck = (exp.observations?.numeric || []).every(n => state.numericVals[n.id] !== undefined && state.numericVals[n.id] !== '');
      const hasAny = (exp.observations?.numeric || []).some(n => state.numericVals[n.id] !== undefined && state.numericVals[n.id] !== '');
      if (!hasAny) {
        out[c.id] = evalCalc(c.formula, vars);
      } else {
        const actualVars = {};
        (exp.observations?.numeric || []).forEach(n => {
          actualVars[n.id] = state.numericVals[n.id] !== undefined && state.numericVals[n.id] !== '' ? Number(state.numericVals[n.id]) : NaN;
        });
        out[c.id] = evalCalc(c.formula, actualVars) ?? evalCalc(c.formula, vars);
      }
    });
    return out;
  }

  function interpolateResult(text, exp) {
    const calcs = getCalcValues(exp);
    const map = {};
    (exp.observations?.numeric || []).forEach(n => {
      const v = state.numericVals[n.id];
      map[n.id] = (v !== undefined && v !== '') ? v : n.sample;
    });
    Object.keys(calcs).forEach(k => { map[k] = calcs[k] ?? '—'; });
    return String(text).replace(/\{(\w+)\}/g, (_, k) => (map[k] !== undefined ? map[k] : '—'));
  }

  /* ---------- Dashboard ---------- */
  function renderDashboard() {
    updateGlobalProgress();
    const grid = $('#expGrid');
    const q = state.search.trim().toLowerCase();
    const list = EXPS.filter(e => {
      if (state.unitFilter === 'star' && !starredSet.has(e.id)) return false;
      else if (state.unitFilter !== 'all' && state.unitFilter !== 'star' && String(e.unit) !== state.unitFilter) return false;
      if (!q) return true;
      const hay = `${e.id} ${e.title} ${e.shortTitle} ${e.aim} ${e.subject} ${e.unitName} ${(e.materials||[]).map(m=>m.label).join(' ')}`.toLowerCase();
      return hay.includes(q);
    });

    if (!list.length) {
      grid.innerHTML = `<div class="card" style="grid-column:1/-1;text-align:center;"><h3>${state.unitFilter==='star'?'No starred experiments yet!':'No matches found'}</h3><p style="color:var(--ink-muted)">${state.unitFilter==='star'?'Click ☆ on any card to bookmark important experiments.':'Try clearing your search or switching tabs.'}</p></div>`;
      return;
    }

    grid.innerHTML = list.map(e => {
      const uc = unitColor(e.unit);
      const isDone = completedSet.has(e.id);
      const isStar = starredSet.has(e.id);
      const prefix = currentTrack.startsWith('math') ? 'ACT' : 'EXP';
      const tags = [
        e.subject,
        `${(e.questions || []).length} Qs`,
        e.observations?.captureImage ? '📷 Image Lab' : '📊 Data Lab'
      ];
      return `
        <article class="exp-card ${isDone ? 'is-done' : ''}" style="--card-accent:${uc.accent};--card-soft:${uc.soft}" onclick="openExperiment(${e.id})">
          <div>
            <div class="exp-card-head">
              <span class="exp-num">${prefix} ${e.id} · UNIT ${e.unit}</span>
              <div style="display:flex;align-items:center;gap:6px;">
                ${isDone ? `<span class="done-badge">✓ Done</span>` : ''}
                <button class="star-btn ${isStar ? 'starred' : ''}" title="${isStar?'Remove bookmark':'Star experiment'}" onclick="toggleStar(${e.id}, event)">${isStar ? '★' : '☆'}</button>
              </div>
            </div>
            <h3>${esc(e.shortTitle)}</h3>
            <p>${esc(e.aim)}</p>
          </div>
          <div class="exp-meta">
            ${tags.map(t => `<span class="chip">${esc(t)}</span>`).join('')}
            <span class="card-cta">${isDone ? 'Review →' : 'Open Lab →'}</span>
          </div>
        </article>
      `;
    }).join('');
  }

  window.showDashboard = function () {
    stopAnimations();
    state.exp = null;
    $('#studioView').classList.remove('active');
    $('#dashboardView').classList.remove('hidden');
    $('#dashTopbar').style.display = 'flex';
    renderDashboard();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  window.openExperiment = function (id) {
    stopAnimations();
    const exp = EXPS.find(e => e.id === id);
    if (!exp) return;
    state.exp = exp;
    state.stage = 0;
    state.placedItems = new Set();
    state.checkedSteps = new Set();
    state.capturedImages = [];
    state.numericVals = {};
    state.qualVals = {};
    state.revealedAnswers = new Set();
    state.mcqAnswers = {};
    state.simReadings = {};

    const uc = unitColor(exp.unit);
    document.documentElement.style.setProperty('--accent', uc.accent);
    document.documentElement.style.setProperty('--accent-soft', uc.soft);

    $('#dashTopbar').style.display = 'none';
    $('#dashboardView').classList.add('hidden');
    $('#studioView').classList.add('active');
    $('#studioNum').textContent = `EXP ${exp.id}`;
    $('#studioNum').style.background = uc.soft;
    $('#studioNum').style.color = uc.accent;
    $('#studioTitle').textContent = exp.shortTitle;

    renderStage();
  };

  function setupComplete() {
    if (!state.exp) return false;
    return (state.exp.setupChecklist || []).every(c => state.placedItems.has(c.requires));
  }

  function renderStepper() {
    const canPerform = setupComplete();
    $('#stepper').innerHTML = STAGES.map((st, idx) => {
      const active = idx === state.stage;
      const done = idx < state.stage;
      const locked = idx === 2 && !canPerform;
      return `<button class="step-btn ${active ? 'active' : ''} ${done ? 'done' : ''}" ${locked ? 'disabled title="Complete the setup checklist first"' : ''} onclick="goStage(${idx})">
        <span class="step-i">${done ? '✓' : idx + 1}</span>
        <span>${st.label}</span>
      </button>`;
    }).join('');
  }

  window.goStage = function (idx) {
    if (idx === 2 && !setupComplete()) {
      toast('Finish the setup checklist first to unlock the experiment!');
      return;
    }
    stopAnimations();
    state.stage = Math.max(0, Math.min(STAGES.length - 1, idx));
    renderStage();
    window.scrollTo(0, 0);
  };

  window.renderStage = renderStage;
  function renderStage() {
    renderStepper();
    const body = $('#studioBody');
    const exp = state.exp;
    if (!exp) return;

    switch (STAGES[state.stage].key) {
      case 'theory': renderTheory(body, exp); break;
      case 'setup': renderSetup(body, exp); break;
      case 'perform': renderPerform(body, exp); break;
      case 'observe': renderObserve(body, exp); break;
      case 'conclusion': renderConclusion(body, exp); break;
      case 'notes': renderNotes(body, exp); break;
      case 'guide': renderExamGuide(body, exp); break;
      case 'questions': renderQuestions(body, exp); break;
    }
  }

  /* ---------- STAGE 1: THEORY ---------- */
  function renderTheory(body, exp) {
    body.innerHTML = `
      <div class="stage-eyebrow">Stage 1 of 8 · Unit ${exp.unit} · ${esc(exp.unitName)}</div>
      <h1 class="stage-title">${esc(exp.title)}</h1>

      <div class="aim-banner">
        <small>Aim of the Experiment</small>
        <h2>${esc(exp.aim)}</h2>
      </div>

      <div class="card prose-lg">
        <h3>Key Theory &amp; Scientific Principles</h3>
        ${(exp.theory || []).map(p => `<p>${fmtMath(p)}</p>`).join('')}
        ${renderTheoryFigure(exp)}
        ${(exp.formulas && exp.formulas.length) ? `
          <div class="formula-grid">
            ${exp.formulas.map(f => `<div class="formula-box"><small>${esc(f.label)}</small><code>${fmtMath(f.expr)}</code></div>`).join('')}
          </div>
        ` : ''}
      </div>

      ${exp.simConfig?.parts ? `
        <div class="card">
          <h3>Labeled Parts Reference (${esc(exp.shortTitle)})</h3>
          <div class="obs-grid">
            ${exp.simConfig.parts.map((pt, i) => `
              <div class="obs-field">
                <label>${i + 1}. ${esc(pt.name)}</label>
                <div style="font-size:15px;color:var(--ink-soft)">${esc(pt.desc)}</div>
              </div>
            `).join('')}
          </div>
        </div>
      ` : ''}

      <div class="stage-footer">
        <button class="btn-secondary" onclick="showDashboard()">← Back to Dashboard</button>
        <button class="btn-primary" onclick="goStage(1)">Continue to Lab Setup →</button>
      </div>
    `;
  }

  /* ---------- Realistic 2D SVG Apparatus Illustrations ---------- */
  function realisticToolSvg(item) {
    const t = (item.id + ' ' + item.label).toLowerCase();
    if (t.includes('microscope') || t.includes('scope')) {
      return `<svg viewBox="0 0 80 80"><rect x="18" y="64" width="44" height="8" rx="3" fill="#1e293b"/><path d="M52,64 C62,48 62,24 44,18" stroke="#334155" stroke-width="6" fill="none"/><rect x="26" y="46" width="28" height="4" rx="2" fill="#475569"/><rect x="30" y="14" width="12" height="24" rx="3" fill="#cbd5e1" stroke="#334155" stroke-width="2" transform="rotate(-12 36 26)"/><circle cx="36" cy="57" r="5" fill="#93c5fd" stroke="#1e293b" stroke-width="1.5"/></svg>`;
    }
    if (t.includes('burner') || t.includes('lamp')) {
      return `<svg viewBox="0 0 80 80"><ellipse cx="40" cy="66" rx="20" ry="6" fill="#475569"/><rect x="34" y="34" width="12" height="32" rx="2" fill="#64748b" stroke="#1e293b" stroke-width="1.5"/><path d="M40,8 C28,22 30,36 40,36 C50,36 52,22 40,8 Z" fill="#f97316"/><path d="M40,18 C34,26 35,34 40,34 C45,34 46,26 40,18 Z" fill="#fde047"/></svg>`;
    }
    if (t.includes('tripod') || t.includes('gauze')) {
      return `<svg viewBox="0 0 80 80"><rect x="14" y="24" width="52" height="6" rx="2" fill="#475569"/><line x1="18" y1="30" x2="10" y2="70" stroke="#1e293b" stroke-width="4"/><line x1="62" y1="30" x2="70" y2="70" stroke="#1e293b" stroke-width="4"/><line x1="40" y1="30" x2="40" y2="72" stroke="#334155" stroke-width="3.5"/></svg>`;
    }
    if (t.includes('funnel')) {
      const inv = t.includes('inverted');
      return `<svg viewBox="0 0 80 80"><polygon points="${inv?'14,62 66,62 45,32 45,12 35,12 35,32':'14,18 66,18 45,48 45,68 35,68 35,48'}" fill="rgba(186,230,253,0.58)" stroke="#334155" stroke-width="2.5"/></svg>`;
    }
    if (t.includes('cotton')) {
      return `<svg viewBox="0 0 80 80"><path d="M22,52 C14,52 14,36 26,35 C28,22 44,20 50,30 C64,28 68,48 56,52 Z" fill="#f8fafc" stroke="#64748b" stroke-width="2.5"/><path d="M28,44 Q40,38 52,44" stroke="#cbd5e1" stroke-width="2" fill="none"/></svg>`;
    }
    if (t.includes('dish')) {
      return `<svg viewBox="0 0 80 80"><path d="M12,38 Q40,68 68,38 Z" fill="#f8fafc" stroke="#334155" stroke-width="2.5"/><ellipse cx="40" cy="38" rx="28" ry="6" fill="#e2e8f0" stroke="#334155" stroke-width="2"/></svg>`;
    }
    if (t.includes('cylinder')) {
      return `<svg viewBox="0 0 80 80"><rect x="28" y="10" width="24" height="58" rx="3" fill="rgba(186,230,253,0.35)" stroke="#334155" stroke-width="2.5"/><rect x="30" y="34" width="20" height="32" fill="#38bdf8" opacity="0.6"/><rect x="20" y="66" width="40" height="6" rx="2" fill="#475569"/></svg>`;
    }
    if (t.includes('beaker') || t.includes('flask')) {
      return `<svg viewBox="0 0 80 80"><rect x="20" y="20" width="40" height="48" rx="5" fill="rgba(186,230,253,0.32)" stroke="#334155" stroke-width="2.5"/><rect x="22" y="42" width="36" height="24" rx="3" fill="#60a5fa" opacity="0.65"/></svg>`;
    }
    if (t.includes('spring') || t.includes('balance')) {
      return `<svg viewBox="0 0 80 80"><rect x="28" y="8" width="24" height="48" rx="6" fill="#e2e8f0" stroke="#334155" stroke-width="2.5"/><rect x="35" y="16" width="10" height="32" fill="#fff" stroke="#64748b"/><line x1="34" y1="30" x2="46" y2="30" stroke="#dc2626" stroke-width="3"/><path d="M40,56 C40,66 48,66 48,60" stroke="#1e293b" stroke-width="3" fill="none"/></svg>`;
    }
    if (t.includes('slide') || t.includes('cover')) {
      return `<svg viewBox="0 0 80 80"><rect x="10" y="30" width="60" height="20" rx="2" fill="rgba(186,230,253,0.65)" stroke="#0284c7" stroke-width="2"/><rect x="30" y="32" width="20" height="16" fill="#fda4af" opacity="0.7" stroke="#be123c" stroke-width="1"/></svg>`;
    }
    if (t.includes('thermo')) {
      return `<svg viewBox="0 0 80 80"><rect x="35" y="10" width="10" height="46" rx="5" fill="#fff" stroke="#334155" stroke-width="2"/><rect x="38" y="28" width="4" height="28" fill="#dc2626"/><circle cx="40" cy="62" r="9" fill="#dc2626"/></svg>`;
    }
    if (t.includes('magnet')) {
      return `<svg viewBox="0 0 80 80"><rect x="14" y="28" width="26" height="24" rx="3" fill="#dc2626"/><rect x="40" y="28" width="26" height="24" rx="3" fill="#1d4ed8"/><text x="27" y="45" text-anchor="middle" fill="#fff" font-size="13" font-weight="700">N</text><text x="53" y="45" text-anchor="middle" fill="#fff" font-size="13" font-weight="700">S</text></svg>`;
    }
    if (t.includes('watch') || t.includes('clock')) {
      return `<svg viewBox="0 0 80 80"><circle cx="40" cy="44" r="24" fill="#fff" stroke="#1e293b" stroke-width="3"/><rect x="34" y="12" width="12" height="8" rx="2" fill="#dc2626"/><line x1="40" y1="44" x2="40" y2="28" stroke="#1e293b" stroke-width="3"/><line x1="40" y1="44" x2="52" y2="48" stroke="#dc2626" stroke-width="2"/></svg>`;
    }
    if (t.includes('acid') || t.includes('hcl') || t.includes('stain') || t.includes('iodine') || t.includes('hno') || t.includes('solution') || t.includes('safranin') || t.includes('methylene')) {
      return `<svg viewBox="0 0 80 80"><rect x="26" y="26" width="28" height="42" rx="6" fill="#fef08a" stroke="#78350f" stroke-width="2.5"/><rect x="33" y="14" width="14" height="12" fill="#334155"/><rect x="29" y="40" width="22" height="14" rx="2" fill="#fff"/><text x="40" y="51" text-anchor="middle" font-size="8" font-weight="700" fill="#1e293b">REAG</text></svg>`;
    }
    if (t.includes('compass') || t.includes('protractor')) {
      return `<svg viewBox="0 0 80 80"><path d="M12,56 A28,28 0 0,1 68,56 Z" fill="rgba(254,243,199,0.85)" stroke="#b45309" stroke-width="2.5"/><line x1="40" y1="56" x2="40" y2="30" stroke="#92400e" stroke-width="1.5"/></svg>`;
    }
    return `<svg viewBox="0 0 80 80"><rect x="16" y="18" width="48" height="44" rx="12" fill="${item.kind==='chemical'?'#fef3c7':item.kind==='specimen'?'#dcfce7':'#e0f2fe'}" stroke="#334155" stroke-width="2.5"/><text x="40" y="49" text-anchor="middle" font-size="26">${itemIcon(item)}</text></svg>`;
  }

  function slotCoords(i, total) {
    const cols = Math.min(4, Math.max(2, Math.ceil(Math.sqrt(total * 1.6))));
    const row = Math.floor(i / cols);
    const col = i % cols;
    const rows = Math.ceil(total / cols);
    const xPct = cols === 1 ? 50 : 18 + (col / (cols - 1)) * 64;
    const yPct = rows === 1 ? 52 : 30 + (row / (rows - 1)) * 38;
    return { x: xPct, y: yPct };
  }

  /* ---------- STAGE 2: REALISTIC 2D DRAG & MAGNETIC SNAP BENCH ---------- */
  function renderSetup(body, exp) {
    const allOk = setupComplete();
    const doneCount = exp.setupChecklist.filter(c => state.placedItems.has(c.requires)).length;
    const slots = exp.materials.map((m, i) => ({ m, ...slotCoords(i, exp.materials.length) }));

    body.innerHTML = `
      <div class="stage-eyebrow">Stage 2 of 8 · Real 2D Interactive Setup Bench</div>
      <h1 class="stage-title">Drag Apparatus Into Place</h1>
      <p style="font-size:18px;color:var(--ink-soft);margin:0 0 18px;max-width:860px;">
        Drag each realistic 2D apparatus/chemical near its matching dashed slot on the workbench — it will <strong>magnetically snap into position</strong> and turn your checklist <strong style="color:var(--green)">green</strong> automatically! (Or click a tool to place quickly.)
      </p>

      <div class="bench-2d-wrap">
        <div>
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;flex-wrap:wrap;gap:8px;">
            <strong style="font-family:var(--font-mono);font-size:13px;text-transform:uppercase;color:var(--ink-soft);">2D Lab Tabletop · ${state.placedItems.size}/${exp.materials.length} snapped</strong>
            <div style="display:flex;gap:8px;">
              ${!allOk ? `<button class="btn-secondary" style="padding:7px 14px;font-size:13px;" onclick="placeAllItems()">Quick-Assemble All</button>` : ''}
              ${state.placedItems.size ? `<button class="btn-secondary" style="padding:7px 14px;font-size:13px;" onclick="resetSetup()">Clear Bench</button>` : ''}
            </div>
          </div>

          <div class="bench-2d-canvas" id="bench2d">
            <div class="bench-wall-grid"></div>
            <div class="bench-table-line"></div>
            ${slots.map(s => {
              const placed = state.placedItems.has(s.m.id);
              return `<div class="snap-slot ${placed?'filled':''}" data-slot="${esc(s.m.id)}" style="left:${s.x}%;top:${s.y}%;width:104px;height:104px;">
                ${placed ? realisticToolSvg(s.m) : `<span style="font-size:11px;font-family:var(--font-mono);color:#64748b;">DROP HERE</span>`}
                <small>${esc(s.m.label.split('(')[0].trim())}</small>
              </div>`;
            }).join('')}
          </div>

          <div class="tray-title"><span>Apparatus, Chemicals &amp; Specimens Tray</span><span>Drag onto bench →</span></div>
          <div class="tool-dock">
            ${exp.materials.map(m => {
              const placed = state.placedItems.has(m.id);
              return `<div class="tool-card ${placed?'placed':''}" data-mid="${esc(m.id)}">
                ${realisticToolSvg(m)}
                <strong>${esc(m.label)}</strong>
                <span style="font-family:var(--font-mono);font-size:10.5px;color:${placed?'var(--green)':'var(--ink-muted)'};">${placed?'✓ Snapped':'Drag or click'}</span>
              </div>`;
            }).join('')}
          </div>
        </div>

        <aside class="checklist-panel">
          <div class="ref-blueprint">
            <small>📐 Reference Setup Layout</small>
            <svg viewBox="0 0 260 110" style="width:100%;height:auto;background:#0b1220;border-radius:10px;">
              ${slots.map(s => `<circle cx="${(s.x/100)*260}" cy="${(s.y/100)*110}" r="8" fill="${state.placedItems.has(s.m.id)?'#22c55e':'#38bdf8'}" opacity="0.85"/>
                <text x="${(s.x/100)*260}" y="${(s.y/100)*110+18}" text-anchor="middle" font-size="6.8" fill="#cbd5e1" font-family="monospace">${esc(s.m.label.slice(0,11))}</text>`).join('')}
            </svg>
          </div>

          <div class="checklist-head">
            <h3>Setup Checklist</h3>
            <span class="cl-score ${allOk ? 'all-ok' : ''}">${doneCount} / ${exp.setupChecklist.length}</span>
          </div>
          <div class="cl-list">
            ${exp.setupChecklist.map(c => {
              const ok = state.placedItems.has(c.requires);
              return `<div class="cl-item ${ok ? 'done' : ''}">
                <span class="cl-dot">${ok ? '✓' : ''}</span>
                <span>${esc(c.text)}</span>
              </div>`;
            }).join('')}
          </div>
          <button class="btn-primary ${allOk ? 'ready-glow' : ''}" style="width:100%;justify-content:center;" ${allOk ? '' : 'disabled'} onclick="goStage(2)">
            ${allOk ? '▶ Start Experiment' : 'Complete Checklist to Unlock'}
          </button>
        </aside>
      </div>

      <div class="stage-footer">
        <button class="btn-secondary" onclick="goStage(0)">← Back to Theory</button>
      </div>
    `;

    // Wire smooth pointer-based drag with magnetic snap!
    const canvas = $('#bench2d');
    body.querySelectorAll('.tool-card').forEach(card => {
      const mid = card.dataset.mid;
      if (state.placedItems.has(mid)) return;
      const mat = exp.materials.find(x => x.id === mid);
      card.addEventListener('pointerdown', ev => {
        ev.preventDefault();
        const startX = ev.clientX, startY = ev.clientY;
        let moved = false;
        const ghost = document.createElement('div');
        ghost.className = 'drag-ghost';
        ghost.innerHTML = realisticToolSvg(mat);
        ghost.style.width = '84px'; ghost.style.height = '84px';
        ghost.style.left = startX + 'px'; ghost.style.top = startY + 'px';
        document.body.appendChild(ghost);

        const slotEl = canvas.querySelector(`.snap-slot[data-slot="${CSS.escape(mid)}"]`);
        const onMove = me => {
          if (Math.hypot(me.clientX - startX, me.clientY - startY) > 6) moved = true;
          ghost.style.left = me.clientX + 'px'; ghost.style.top = me.clientY + 'px';
          if (slotEl) {
            const sr = slotEl.getBoundingClientRect();
            const d = Math.hypot(me.clientX - (sr.left + sr.width/2), me.clientY - (sr.top + sr.height/2));
            slotEl.classList.toggle('near', d < 110);
          }
        };
        const onUp = ue => {
          document.removeEventListener('pointermove', onMove);
          document.removeEventListener('pointerup', onUp);
          ghost.remove();
          if (slotEl) {
            slotEl.classList.remove('near');
            const sr = slotEl.getBoundingClientRect();
            const d = Math.hypot(ue.clientX - (sr.left + sr.width/2), ue.clientY - (sr.top + sr.height/2));
            const cr = canvas.getBoundingClientRect();
            const insideBench = ue.clientX >= cr.left && ue.clientX <= cr.right && ue.clientY >= cr.top && ue.clientY <= cr.bottom;
            if (!moved || d < 120 || insideBench) {
              placeItem(mid);
            }
          }
        };
        document.addEventListener('pointermove', onMove);
        document.addEventListener('pointerup', onUp);
      });
    });
  }

  window.placeItem = function (mid) {
    if (state.placedItems.has(mid)) return;
    state.placedItems.add(mid);
    const doneNow = setupComplete();
    playChime(doneNow ? 880 : 587, doneNow ? 0.18 : 0.08);
    if (doneNow) toast('✓ Entire setup checklist complete — ready to start!');
    renderStage();
  };
  window.placeAllItems = function () {
    state.exp.materials.forEach(m => state.placedItems.add(m.id));
    playChime(880, 0.2);
    toast('✓ All apparatus placed! Ready to start experiment.');
    renderStage();
  };
  window.resetSetup = function () {
    state.placedItems.clear();
    renderStage();
  };

  /* ---------- Image Capture Utility (SVG or Canvas → PNG dataUrl) ---------- */
  function captureSvgElement(svgEl, caption, bg = '#fffdf7') {
    const clone = svgEl.cloneNode(true);
    const vb = svgEl.getAttribute('viewBox') || '0 0 400 400';
    const [, , w, h] = vb.split(/\s+/).map(Number);
    clone.setAttribute('xmlns', 'http://www.w3.org/2000/svg');
    clone.setAttribute('width', w * 2);
    clone.setAttribute('height', h * 2);
    clone.style.filter = 'none';
    const str = new XMLSerializer().serializeToString(clone);
    const url = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(str);
    const img = new Image();
    img.onload = () => {
      const c = document.createElement('canvas');
      c.width = w * 2; c.height = h * 2;
      const ctx = c.getContext('2d');
      ctx.fillStyle = bg; ctx.fillRect(0, 0, c.width, c.height);
      ctx.drawImage(img, 0, 0, c.width, c.height);
      addCapturedImage(c.toDataURL('image/png'), caption);
    };
    img.src = url;
  }

  window.captureSvgElement = captureSvgElement;

  function addCapturedImage(dataUrl, caption) {
    state.capturedImages.push({ dataUrl, caption });
    playChime(784, 0.12);
    toast(`📷 Saved "${caption}" — auto-uploaded to Observations!`);
    renderCapStrip();
  }

  function renderCapStrip() {
    const strip = $('#capturedStrip');
    if (!strip) return;
    strip.innerHTML = state.capturedImages.map(im => `
      <div class="cap-thumb">
        <img src="${im.dataUrl}" alt="${esc(im.caption)}" />
        <span>${esc(im.caption)}</span>
      </div>
    `).join('');
  }

  window.uploadExternalPhoto = function (input) {
    const file = input.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = e => addCapturedImage(e.target.result, file.name);
    reader.readAsDataURL(file);
  };

  /* ---------- STAGE 3: PERFORM (All Interactive Simulation Engines) ---------- */
  function renderPerform(body, exp) {
    const mats = (exp.materials || []).slice(0, 6);
    const procCount = (exp.procedure || []).length;
    body.innerHTML = `
      <div class="stage-eyebrow">Stage 3 of 8 · Interactive First-Person Virtual Bench</div>
      <h1 class="stage-title">Perform: ${esc(exp.shortTitle)}</h1>

      <div class="sim-layout">
        <div class="sim-stage">
          <div class="fp-bar" id="fpShelf">
            <div class="fp-bar-head">
              <span class="fp-bar-label">✋ Drag (or tap) each tool onto the canvas below to perform hands-on:</span>
              <span class="fp-progress-pill" id="fpProgPill">0 / ${mats.length} placed</span>
            </div>
            ${mats.map(m => `<span class="fp-tool" data-mid="${esc(m.id)}" title="${esc(m.label)}">${realisticToolSvg(m)}<span>${esc(m.label.split('(')[0].trim().slice(0,22))}</span></span>`).join('')}
          </div>
          <div id="simContainer"></div>
          <div class="fp-bench-log" id="fpBenchLog"></div>
          <div class="captured-strip" id="capturedStrip"></div>
          <div style="margin-top:16px;display:flex;gap:10px;flex-wrap:wrap;align-items:center;" id="fpActionRow">
            ${exp.observations?.captureImage ? `
              <label class="btn-secondary" style="cursor:pointer;">
                📁 Upload Real Photo
                <input type="file" accept="image/*" hidden onchange="uploadExternalPhoto(this)" />
              </label>
            ` : ''}
          </div>
        </div>

        <aside class="proc-sidebar">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:4px;">
            <h3 style="margin:0;">Procedure Steps</h3>
            <span class="proc-progress-badge" id="procProgBadge">${state.checkedSteps.size} / ${procCount}</span>
          </div>
          <p style="font-size:13px;color:var(--ink-muted);margin:2px 0 12px;">Auto-ticks as you place tools — click any step to toggle.</p>
          ${(exp.procedure || []).map((st, i) => `
            <div class="proc-step ${state.checkedSteps.has(i) ? 'checked' : ''}" data-pidx="${i}" onclick="toggleProcStep(${i}, this)">
              <span class="pn">${state.checkedSteps.has(i) ? '✓' : i + 1}</span>
              <span>${esc(st)}</span>
            </div>
          `).join('')}
        </aside>
      </div>

      <div class="stage-footer">
        <button class="btn-secondary" onclick="goStage(1)">← Back to Setup</button>
        <button class="btn-primary" onclick="goStage(3)">Record Observations →</button>
      </div>
    `;
    renderCapStrip();
    mountSimulation($('#simContainer'), exp);
    // Universal snapshot capture fallback so EVERY visual experiment lets students capture into Stage 4
    const sc = $('#simContainer');
    const ar = $('#fpActionRow');
    if (sc && ar && !sc.innerHTML.includes('captureSvgElement')) {
      const svg = sc.querySelector('svg');
      if (svg) {
        if (!svg.id) svg.id = 'activeSimSvg';
        const btn = document.createElement('button');
        btn.className = 'btn-secondary';
        btn.textContent = '📷 Capture Bench Snapshot';
        btn.onclick = () => {
          const liveSvg = $('#simContainer svg');
          if (liveSvg) captureSvgElement(liveSvg, exp.shortTitle);
        };
        ar.prepend(btn);
      }
    }
    wireFirstPersonShelf(exp);
  }

  /* Lets students physically drag (or tap) tools from their shelf straight onto the active experiment canvas! */
  function wireFirstPersonShelf(exp) {
    const shelf = $('#fpShelf');
    const target = $('#simContainer');
    const pill = $('#fpProgPill');
    const log = $('#fpBenchLog');
    if (!shelf || !target) return;
    const tools = [...shelf.querySelectorAll('.fp-tool')];
    const usedSet = new Set();

    const applyTool = (tool, mat) => {
      if (usedSet.has(mat.id)) return;
      usedSet.add(mat.id);
      tool.classList.add('fp-used');
      if (pill) {
        pill.textContent = `${usedSet.size} / ${tools.length} placed`;
        if (usedSet.size === tools.length) pill.classList.add('all-done');
      }
      const cleanName = mat.label.split('(')[0].trim();
      playChime(660 + usedSet.size * 45, 0.08);
      if (log) {
        log.textContent = `✓ Applied "${cleanName}" to the bench (${usedSet.size}/${tools.length} tools ready)`;
        log.classList.add('show');
      }
      toast(`✓ Applied "${cleanName}"!`);
      // Auto-tick the next unchecked procedure step so the student feels real forward momentum
      const procEls = [...document.querySelectorAll('.proc-step')];
      const nextUnchecked = procEls.find(el => !el.classList.contains('checked'));
      if (nextUnchecked) {
        const idx = Number(nextUnchecked.dataset.pidx);
        state.checkedSteps.add(idx);
        nextUnchecked.classList.add('checked');
        const pn = nextUnchecked.querySelector('.pn');
        if (pn) pn.textContent = '✓';
        const badge = $('#procProgBadge');
        if (badge) badge.textContent = `${state.checkedSteps.size} / ${procEls.length}`;
      }
      // Safely trigger a simulation action button only when it starts/advances (never Reset or Capture!)
      const actBtn = [...target.querySelectorAll('.btn-primary:not([disabled])')].find(b => {
        const tx = b.textContent.toLowerCase();
        return !tx.includes('capture') && !tx.includes('reset') && !tx.includes('off') && !tx.includes('↺');
      });
      if (actBtn && usedSet.size === 1) actBtn.click();
    };

    tools.forEach(tool => {
      const mat = (exp.materials || []).find(m => m.id === tool.dataset.mid);
      if (!mat) return;
      tool.addEventListener('pointerdown', ev => {
        if (usedSet.has(mat.id)) return;
        ev.preventDefault();
        const startX = ev.clientX, startY = ev.clientY;
        let dragged = false;
        const ghost = document.createElement('div');
        ghost.className = 'drag-ghost';
        ghost.innerHTML = realisticToolSvg(mat);
        ghost.style.width = '76px'; ghost.style.height = '76px';
        ghost.style.left = ev.clientX + 'px'; ghost.style.top = ev.clientY + 'px';
        document.body.appendChild(ghost);
        const onMove = me => {
          if (Math.hypot(me.clientX - startX, me.clientY - startY) > 6) dragged = true;
          ghost.style.left = me.clientX + 'px'; ghost.style.top = me.clientY + 'px';
          const tr = target.getBoundingClientRect();
          const inside = me.clientX >= tr.left && me.clientX <= tr.right && me.clientY >= tr.top && me.clientY <= tr.bottom;
          target.classList.toggle('fp-drop-active', inside);
        };
        const onUp = ue => {
          document.removeEventListener('pointermove', onMove);
          document.removeEventListener('pointerup', onUp);
          ghost.remove();
          target.classList.remove('fp-drop-active');
          const tr = target.getBoundingClientRect();
          const droppedOnBench = ue.clientX >= tr.left && ue.clientX <= tr.right && ue.clientY >= tr.top && ue.clientY <= tr.bottom;
          if (droppedOnBench || !dragged) applyTool(tool, mat);
        };
        document.addEventListener('pointermove', onMove);
        document.addEventListener('pointerup', onUp);
      });
    });
  }

  window.toggleProcStep = function (i, el) {
    if (state.checkedSteps.has(i)) state.checkedSteps.delete(i);
    else { state.checkedSteps.add(i); playChime(523, 0.06); }
    el.classList.toggle('checked', state.checkedSteps.has(i));
    el.querySelector('.pn').textContent = state.checkedSteps.has(i) ? '✓' : (i + 1);
    const badge = $('#procProgBadge');
    const total = document.querySelectorAll('.proc-step').length;
    if (badge) badge.textContent = `${state.checkedSteps.size} / ${total}`;
  };

  function mountSimulation(box, exp) {
    switch (exp.simType) {
      case 'microscope': return simMicroscope(box, exp);
      case 'density_liquid': return simDensityLiquid(box, exp);
      case 'density_solid': return simDensitySolid(box, exp);
      case 'gas_syringe': return simGasSyringe(box, exp);
      case 'sublimation': return simSublimation(box, exp);
      case 'evaporation': return simEvaporation(box, exp);
      case 'phase_change': return simPhaseChange(box, exp);
      case 'solubility': return simSolubility(box, exp);
      case 'mass_percent': return simMassPercent(box, exp);
      case 'separation_3': return simSeparation3(box, exp);
      case 'solutions_mix': return simSolutionsMix(box, exp);
      case 'colloid_tubes': return simColloidTubes(box, exp);
      case 'separating_funnel': return simSepFunnel(box, exp);
      case 'distillation': return simDistillation(box, exp);
      case 'mixture_compound': return simMixtureCompound(box, exp);
      case 'conservation_mass': return simConservationMass(box, exp);
      case 'osmosis_egg': return simOsmosisEgg(box, exp);
      case 'food_test': return simFoodTest(box, exp);
      case 'herbarium': return simHerbarium(box, exp);
      case 'animal_specimens': return simAnimalSpecimens(box, exp);
      case 'monocot_dicot': return simMonocotDicot(box, exp);
      case 'lifecycle': return simLifecycle(box, exp);
      case 'graph_st':
      case 'graph_vt':
      case 'cooling_curve': return simGraph(box, exp);
      case 'third_law': return simThirdLaw(box, exp);
      case 'friction': return simFriction(box, exp);
      case 'archimedes': return simArchimedes(box, exp);
      case 'pendulum': return simPendulum(box, exp);
      case 'wave_pulse': return simWavePulse(box, exp);
      case 'sound_reflection': return simSoundReflection(box, exp);
      // Class 10 Interactive Simulation Engines
      case 'microscope10_stomata': return simStomata10(box, exp);
      case 'microscope10_asexual': return simAsexual10(box, exp);
      case 'flower10': return simFlower10(box, exp);
      case 'ph_scale': return simPhScale10(box, exp);
      case 'chem10_lab': return simChem10(box, exp);
      case 'electrolysis10': return simElectrolysis10(box, exp);
      case 'bio10_lab': return simBio10(box, exp);
      case 'optics_plane': return simOpticsPlane(box, exp);
      case 'optics_concave': return simOpticsSpherical(box, exp, 'concave');
      case 'optics_convex': return simOpticsSpherical(box, exp, 'convex');
      case 'optics_slab': return simOpticsSlab(box, exp);
      case 'optics_prism': return simOpticsPrism(box, exp);
      case 'electric10': return simElectric10(box, exp);
      case 'magnet10': return simMagnet10(box, exp);
      case 'math_lab': return simMathLab(box, exp);
    }
  }

  /* =====================================================================
     SIMULATION 1: MICROSCOPE (with Real PNG Snapshot Capture!)
     ===================================================================== */
  function getSpecimenSvg(specId, labels) {
    const lbl = (x, y, text) => labels ? `<g><rect x="${x-2}" y="${y-11}" width="${text.length*6.4+6}" height="15" rx="3" fill="rgba(15,23,42,0.82)"/><text x="${x+1}" y="${y}" font-size="10" font-family="monospace" fill="#fff">${text}</text></g>` : '';
    switch (specId) {
      case 'onion_peel':
      case 'onion_perm': {
        let cells = '';
        for (let r = 0; r < 5; r++) {
          for (let c = 0; c < 4; c++) {
            const x = 18 + c * 92 + (r % 2 ? 12 : 0), y = 30 + r * 68;
            cells += `<rect x="${x}" y="${y}" width="88" height="64" rx="5" fill="#fde2e8" stroke="#be123c" stroke-width="3.2"/>
              <rect x="${x+5}" y="${y+5}" width="78" height="54" rx="4" fill="#fff5f7" stroke="#f43f5e" stroke-width="1"/>
              <ellipse cx="${x+44}" cy="${y+32}" rx="28" ry="18" fill="rgba(255,255,255,0.88)" stroke="#fbcfe8" stroke-dasharray="3 2"/>
              <circle cx="${x+19}" cy="${y+22}" r="6.5" fill="#881337"/>`;
          }
        }
        return `<svg viewBox="0 0 400 400">${cells}${lbl(115,48,'Cell wall')}${lbl(124,96,'Nucleus')}${lbl(215,172,'Vacuole')}${lbl(198,240,'Cytoplasm')}</svg>`;
      }
      case 'cheek_cells': {
        const pts = [[120,120],[230,115],[175,215],[280,220],[115,280],[225,305]];
        const cells = pts.map(([cx,cy]) => `
          <path d="M${cx-48},${cy-10} Q${cx-36},${cy-48} ${cx+6},${cy-42} Q${cx+50},${cy-32} ${cx+46},${cy+10} Q${cx+36},${cy+48} ${cx-8},${cy+44} Q${cx-52},${cy+34} ${cx-48},${cy-10} Z" fill="rgba(147,197,253,0.45)" stroke="#1d4ed8" stroke-width="2.4"/>
          <circle cx="${cx+2}" cy="${cy+1}" r="10" fill="#1e3a8a" opacity="0.88"/>`).join('');
        return `<svg viewBox="0 0 400 400"><rect width="400" height="400" fill="#eff6ff"/>${cells}${lbl(135,105,'Cell membrane')}${lbl(180,235,'Nucleus')}${lbl(230,275,'Cytoplasm')}</svg>`;
      }
      case 'rhoeo_turgid':
      case 'rhoeo_plasmolysed': {
        const plas = specId === 'rhoeo_plasmolysed';
        let g = '';
        for (let r = 0; r < 5; r++) {
          for (let c = 0; c < 4; c++) {
            const x = 32 + c * 84, y = 36 + r * 66;
            const d = `M${x+16},${y} L${x+64},${y} L${x+80},${y+30} L${x+64},${y+60} L${x+16},${y+60} L${x},${y+30} Z`;
            g += `<path d="${d}" fill="#f8fafc" stroke="#334155" stroke-width="2.5"/>`;
            if (plas) {
              g += `<path d="M${x+26},${y+15} Q${x+52},${y+12} ${x+58},${y+30} Q${x+52},${y+48} ${x+26},${y+45} Q${x+18},${y+30} ${x+26},${y+15} Z" fill="#db2777" opacity="0.85"/>`;
            } else {
              g += `<path d="${d}" fill="#ec4899" opacity="0.68" stroke="#9d174d" stroke-width="1"/>`;
            }
          }
        }
        return `<svg viewBox="0 0 400 400">${g}${lbl(45,62, plas ? 'Shrunk protoplast' : 'Turgid pink cell')}${lbl(210,162, plas ? 'Colourless gap' : 'Cell wall')}</svg>`;
      }
      case 'parenchyma': {
        let g = '';
        const coords = [[80,100],[170,95],[260,105],[330,110],[120,185],[215,180],[305,190],[80,275],[175,270],[265,280],[330,275],[140,340],[245,345]];
        coords.forEach(([x,y]) => {
          g += `<circle cx="${x}" cy="${y}" r="42" fill="#dcfce7" stroke="#15803d" stroke-width="2.2"/><circle cx="${x+12}" cy="${y-10}" r="6" fill="#166534"/>`;
        });
        return `<svg viewBox="0 0 400 400"><rect width="400" height="400" fill="#fefce8"/>${g}${lbl(130,145,'Intercellular space')}${lbl(200,195,'Large lumen')}${lbl(120,90,'Thin cell wall')}</svg>`;
      }
      case 'sclerenchyma': {
        let g = '';
        for (let r=0;r<6;r++) for (let c=0;c<6;c++) {
          const x = 40 + c*58 + (r%2?29:0), y = 45 + r*54;
          const p = `${x},${y-29} ${x+27},${y-14} ${x+27},${y+14} ${x},${y+29} ${x-27},${y+14} ${x-27},${y-14}`;
          g += `<polygon points="${p}" fill="#be123c" stroke="#881337" stroke-width="2"/><circle cx="${x}" cy="${y}" r="6" fill="#ffe4e6"/>`;
        }
        return `<svg viewBox="0 0 400 400">${g}${lbl(105,118,'Thick lignified wall')}${lbl(155,215,'Reduced lumen (no nucleus)')}</svg>`;
      }
      case 'striated_muscle':
      case 'muscle_perm': {
        let g = '';
        for (let row = 0; row < 4; row++) {
          const y = 48 + row * 82;
          g += `<rect x="12" y="${y}" width="376" height="58" rx="10" fill="#fecdd3" stroke="#9f1239" stroke-width="2.5"/>`;
          for (let x = 22; x < 378; x += 18) g += `<rect x="${x}" y="${y+2}" width="9" height="54" fill="#9f1239" opacity="0.65"/>`;
          g += `<ellipse cx="75" cy="${y+9}" rx="12" ry="4" fill="#1e293b"/><ellipse cx="220" cy="${y+49}" rx="12" ry="4" fill="#1e293b"/><ellipse cx="330" cy="${y+10}" rx="12" ry="4" fill="#1e293b"/>`;
        }
        return `<svg viewBox="0 0 400 400"><rect width="400" height="400" fill="#fff1f2"/>${g}${lbl(50,38,'Peripheral nucleus')}${lbl(155,148,'Dark & light bands (striations)')}</svg>`;
      }
      case 'nerve_fibre': {
        return `<svg viewBox="0 0 400 400"><rect width="400" height="400" fill="#f8fafc"/>
          <path d="M90,200 C60,170 40,145 25,110 M90,200 C55,190 35,195 16,185 M90,200 C65,220 40,245 25,280 M110,165 C95,125 90,100 80,75 M115,235 C100,270 95,295 85,320" stroke="#7c3aed" stroke-width="4" fill="none" stroke-linecap="round"/>
          <circle cx="115" cy="200" r="38" fill="#ddd6fe" stroke="#5b21b6" stroke-width="3.5"/>
          <circle cx="115" cy="200" r="14" fill="#4c1d95"/>
          <line x1="153" y1="200" x2="345" y2="200" stroke="#5b21b6" stroke-width="6"/>
          <rect x="172" y="185" width="38" height="30" rx="10" fill="#c4b5fd" stroke="#6d28d9" stroke-width="2"/>
          <rect x="220" y="185" width="38" height="30" rx="10" fill="#c4b5fd" stroke="#6d28d9" stroke-width="2"/>
          <rect x="268" y="185" width="38" height="30" rx="10" fill="#c4b5fd" stroke="#6d28d9" stroke-width="2"/>
          <path d="M345,200 L375,170 M345,200 L382,200 M345,200 L375,230" stroke="#5b21b6" stroke-width="3.5" fill="none"/>
          ${lbl(22,95,'Dendrites')}${lbl(82,150,'Cell body')}${lbl(90,260,'Nucleus')}${lbl(215,174,'Myelin sheath')}${lbl(305,248,'Synaptic terminal')}
        </svg>`;
      }
      case 'spirogyra': {
        let g = '';
        for (let i = 0; i < 4; i++) {
          const y = 30 + i * 85;
          g += `<rect x="125" y="${y}" width="150" height="85" fill="#ecfccb" stroke="#3f6212" stroke-width="4"/>
            <path d="M132,${y+12} C265,${y+25} 135,${y+55} 268,${y+72}" stroke="#16a34a" stroke-width="14" fill="none" stroke-linecap="round" opacity="0.88"/>
            <circle cx="200" cy="${y+42}" r="9" fill="#365314"/>`;
        }
        return `<svg viewBox="0 0 400 400"><rect width="400" height="400" fill="#f7fee7"/>${g}${lbl(15,82,'Cell wall')}${lbl(225,130,'Spiral chloroplast')}${lbl(220,245,'Nucleus')}</svg>`;
      }
      case 'agaricus':
        return `<svg viewBox="0 0 400 400"><rect width="400" height="400" fill="#fafaf9"/>
          <rect x="176" y="165" width="48" height="175" rx="18" fill="#fef3c7" stroke="#78350f" stroke-width="3"/>
          <ellipse cx="200" cy="240" rx="34" ry="8" fill="#fde68a" stroke="#92400e" stroke-width="2"/>
          <path d="M75,180 C75,70 325,70 325,180 Q200,210 75,180 Z" fill="#fed7aa" stroke="#9a3412" stroke-width="3.5"/>
          <path d="M90,180 Q200,204 310,180" fill="#92400e" opacity="0.35"/>
          ${lbl(140,86,'Pileus (cap)')}${lbl(248,195,'Gills (spores)')}${lbl(245,244,'Annulus')}${lbl(238,305,'Stalk')}
        </svg>`;
      case 'moss':
        return `<svg viewBox="0 0 400 400"><rect width="400" height="400" fill="#f0fdf4"/>
          <path d="M200,320 L200,150" stroke="#15803d" stroke-width="6"/>
          <path d="M200,150 C200,90 225,65 232,95" stroke="#92400e" stroke-width="3" fill="none"/>
          <ellipse cx="235" cy="100" rx="12" ry="18" fill="#b45309" stroke="#78350f" stroke-width="2"/>
          ${[185,210,235,260,285].map(y=>`<ellipse cx="176" cy="${y}" rx="25" ry="7" fill="#22c55e" transform="rotate(-18 176 ${y})"/><ellipse cx="224" cy="${y}" rx="25" ry="7" fill="#16a34a" transform="rotate(18 224 ${y})"/>`).join('')}
          <path d="M200,320 L165,365 M200,320 L195,372 M200,320 L228,366" stroke="#78350f" stroke-width="2.5"/>
          ${lbl(254,102,'Capsule')}${lbl(256,225,'Leaf-like structures')}${lbl(245,355,'Rhizoids')}
        </svg>`;
      case 'fern':
        return `<svg viewBox="0 0 400 400"><rect width="400" height="400" fill="#f0fdf4"/>
          <line x1="200" y1="310" x2="200" y2="55" stroke="#166534" stroke-width="5"/>
          ${[80,115,150,185,220,255].map((y,i)=>`<ellipse cx="${160+i*2}" cy="${y}" rx="${48-i*2}" ry="10" fill="#15803d" transform="rotate(-12 ${160+i*2} ${y})"/><ellipse cx="${240-i*2}" cy="${y}" rx="${48-i*2}" ry="10" fill="#16a34a" transform="rotate(12 ${240-i*2} ${y})"/>`).join('')}
          <ellipse cx="200" cy="316" rx="34" ry="12" fill="#78350f"/>
          <path d="M180,324 L155,365 M200,328 L200,372 M220,324 L245,365" stroke="#92400e" stroke-width="3"/>
          ${lbl(262,152,'Leaflets (pinnules)')}${lbl(215,280,'Rachis')}${lbl(242,322,'Rhizome stem')}
        </svg>`;
      case 'pinus':
        return `<svg viewBox="0 0 400 400"><rect width="400" height="400" fill="#fefce8"/>
          <line x1="120" y1="340" x2="240" y2="110" stroke="#78350f" stroke-width="14" stroke-linecap="round"/>
          ${[0,1,2,3,4].map(i=>`<line x1="${180+i*12}" y1="${230-i*24}" x2="${120+i*6}" y2="${180-i*20}" stroke="#166534" stroke-width="3"/><line x1="${180+i*12}" y1="${230-i*24}" x2="${250+i*12}" y2="${175-i*20}" stroke="#15803d" stroke-width="3"/>`).join('')}
          <ellipse cx="220" cy="240" rx="22" ry="34" fill="#92400e" stroke="#451a03" stroke-width="2.5"/>
          <ellipse cx="275" cy="145" rx="11" ry="18" fill="#eab308" stroke="#854d0e" stroke-width="2"/>
          ${lbl(245,244,'Female cone (woody)')}${lbl(290,148,'Male cone')}${lbl(65,155,'Needle leaves')}
        </svg>`;
      case 'angiosperm':
        return `<svg viewBox="0 0 400 400"><rect width="400" height="400" fill="#f0fdf4"/>
          <line x1="200" y1="310" x2="200" y2="110" stroke="#15803d" stroke-width="8"/>
          <path d="M200,310 L200,375 M200,325 L160,360 M200,340 L242,365" stroke="#92400e" stroke-width="3"/>
          <ellipse cx="150" cy="220" rx="45" ry="18" fill="#22c55e" transform="rotate(-18 150 220)"/>
          <ellipse cx="250" cy="195" rx="45" ry="18" fill="#16a34a" transform="rotate(18 250 195)"/>
          ${[0,72,144,216,288].map(a=>`<ellipse cx="${200+Math.cos(a*Math.PI/180)*26}" cy="${95+Math.sin(a*Math.PI/180)*26}" rx="20" ry="13" fill="#f43f5e" transform="rotate(${a} ${200+Math.cos(a*Math.PI/180)*26} ${95+Math.sin(a*Math.PI/180)*26})"/>`).join('')}
          <circle cx="200" cy="95" r="14" fill="#facc15"/>
          ${lbl(245,95,'Flower')}${lbl(262,210,'Leaf (node)')}${lbl(245,355,'Tap root')}
        </svg>`;
      case 'leaf_rust':
      case 'plant_blight':
        return `<svg viewBox="0 0 400 400"><rect width="400" height="400" fill="#ecfdf5"/>
          <path d="M120,300 C80,180 180,55 310,95 C295,220 225,315 120,300 Z" fill="#86efac" stroke="#15803d" stroke-width="3"/>
          <circle cx="195" cy="175" r="24" fill="#b45309" opacity="0.88"/>
          <circle cx="240" cy="145" r="15" fill="#92400e" opacity="0.88"/>
          <path d="M180,175 Q150,150 120,165 M200,180 Q220,230 260,245 M240,145 Q280,120 300,130" stroke="#ffffff" stroke-width="2.5" fill="none" stroke-dasharray="4 2"/>
          <circle cx="185" cy="168" r="4" fill="#fef3c7"/><circle cx="202" cy="172" r="4" fill="#fef3c7"/><circle cx="195" cy="186" r="4" fill="#fef3c7"/>
          ${lbl(195,120,'Rust spores')}${lbl(120,245,'Branched hyphae')}
        </svg>`;
      default: // leaf_part / insect_wing
        return `<svg viewBox="0 0 400 400"><rect width="400" height="400" fill="#fffbeb"/>
          <path d="M55,215 C95,90 295,85 350,205 C280,295 125,315 55,215 Z" fill="${specId==='insect_wing'?'rgba(186,230,253,0.55)':'#bbf7d0'}" stroke="${specId==='insect_wing'?'#0369a1':'#15803d'}" stroke-width="3"/>
          <path d="M62,214 L344,205 M130,208 L180,135 M185,208 L245,125 M235,207 L295,145 M145,212 L205,275 M215,210 L275,260" stroke="${specId==='insect_wing'?'#0284c7':'#166534'}" stroke-width="2" fill="none"/>
          ${lbl(145,115, specId==='insect_wing' ? 'Membranous wing veins' : 'Leaf vein network')}
        </svg>`;
    }
  }

  function simMicroscope(box, exp) {
    const cfg = exp.simConfig;
    const specs = cfg.specimens;
    let curIdx = 0;
    let zoom = cfg.mode === 'simple' ? 1 : 1; // 1 = low, 1.85 = high
    let coarse = 35; // target 50
    let fine = 46;   // target 50
    let light = 95;
    let labels = true;

    const render = () => {
      const sp = specs[curIdx];
      const blurVal = Math.abs(coarse - 50) * 0.28 + Math.abs(fine - 50) * 0.08;
      const sharp = blurVal < 0.7;
      box.innerHTML = `
        <div class="scope-grid">
          <div class="eyepiece-wrap">
            <div class="eyepiece" id="microEye">
              <div id="microSvgHost" style="width:100%;height:100%;filter:blur(${blurVal.toFixed(1)}px) brightness(${(light/100).toFixed(2)});transform:scale(${zoom});transition:transform 0.3s ease;">
                ${getSpecimenSvg(sp.id, labels)}
              </div>
            </div>
            <div class="scope-tag">${esc(sp.label)} · ${sharp ? '✓ SHARP FOCUS' : 'Adjust focus knobs'}</div>
          </div>

          <div style="display:flex;flex-direction:column;gap:14px;">
            <div>
              <div style="font-family:var(--font-mono);font-size:12px;font-weight:700;text-transform:uppercase;color:var(--ink-muted);margin-bottom:6px;">Specimen / Slide</div>
              <div class="seg-btns">
                ${specs.map((s, i) => `<button class="seg-btn ${i===curIdx?'active':''}" onclick="window._scSpec(${i})">${esc(s.label.split(':')[0])}</button>`).join('')}
              </div>
            </div>

            <div>
              <div style="font-family:var(--font-mono);font-size:12px;font-weight:700;text-transform:uppercase;color:var(--ink-muted);margin-bottom:6px;">Objective / Power</div>
              <div class="seg-btns">
                <button class="seg-btn ${zoom===1?'active':''}" onclick="window._scZoom(1)">${cfg.mode==='simple'?'10X':'Low (10X → 100X)'}</button>
                <button class="seg-btn ${zoom>1?'active':''}" onclick="window._scZoom(1.75)">${cfg.mode==='simple'?'20X':'High (40X → 400X)'}</button>
              </div>
            </div>

            <div class="ctrl-group">
              <label id="scCoarseLbl">Coarse Focus (${coarse})</label>
              <input type="range" min="10" max="90" value="${coarse}" oninput="window._scCoarse(this.value)" />
            </div>
            <div class="ctrl-group">
              <label id="scFineLbl">Fine Focus (${fine})</label>
              <input type="range" min="40" max="60" value="${fine}" oninput="window._scFine(this.value)" />
            </div>
            <div class="ctrl-group">
              <label id="scLightLbl">Diaphragm / Mirror Light (${light}%)</label>
              <input type="range" min="50" max="135" value="${light}" oninput="window._scLight(this.value)" />
            </div>
            <label style="display:flex;align-items:center;gap:8px;font-size:14px;font-weight:700;cursor:pointer;">
              <input type="checkbox" ${labels?'checked':''} onchange="window._scLabels(this.checked)" /> Show structure labels
            </label>

            <button class="btn-primary" style="justify-content:center;" onclick="window._scCapture()">
              📷 Capture Microscope Image
            </button>
          </div>
        </div>
      `;
    };
    window._scSpec = i => { curIdx = i; render(); };
    window._scZoom = z => { zoom = z; render(); };
    window._scCoarse = v => { coarse = Number(v); if ($('#scCoarseLbl')) $('#scCoarseLbl').textContent = `Coarse Focus (${coarse})`; const b = Math.abs(coarse-50)*0.28 + Math.abs(fine-50)*0.08; const h = $('#microSvgHost'); if (h) h.style.filter = `blur(${b.toFixed(1)}px) brightness(${(light/100).toFixed(2)})`; const t = $('.scope-tag'); if (t) t.textContent = `${specs[curIdx].label} · ${b<0.7?'✓ SHARP FOCUS':'Adjust focus knobs'}`; };
    window._scFine = v => { fine = Number(v); if ($('#scFineLbl')) $('#scFineLbl').textContent = `Fine Focus (${fine})`; window._scCoarse(coarse); };
    window._scLight = v => { light = Number(v); if ($('#scLightLbl')) $('#scLightLbl').textContent = `Diaphragm / Mirror Light (${light}%)`; window._scCoarse(coarse); };
    window._scLabels = v => { labels = v; render(); };
    window._scCapture = () => {
      const svg = $('#microSvgHost svg');
      if (svg) captureSvgElement(svg, `${specs[curIdx].label} (${zoom>1?'High':'Low'})`);
    };
    render();
  }

  /* =====================================================================
     SIMULATION 2 & 3: DENSITY OF LIQUID / SOLID
     ===================================================================== */
  function simDensityLiquid(box, exp) {
    const cfg = exp.simConfig;
    let liqIdx = 0, vol = 60, mode = 'filled'; // 'empty' | 'filled'
    const render = () => {
      const liq = cfg.liquids[liqIdx];
      const m1 = cfg.emptyCylinderMass + cfg.bagMass;
      const mLiq = +(vol * liq.density).toFixed(1);
      const m2 = +(m1 + mLiq).toFixed(1);
      const reading = mode === 'empty' ? m1 : m2;
      const h = Math.round((vol / 100) * 140);
      box.innerHTML = `
        <svg viewBox="0 0 640 310" style="width:100%;max-height:310px;background:#faf8f3;border-radius:16px;border:1px solid var(--border)">
          <rect x="40" y="25" width="76" height="118" rx="10" fill="#e2e8f0" stroke="#334155" stroke-width="2.5"/>
          <rect x="66" y="42" width="24" height="82" fill="#fff" stroke="#475569" stroke-width="1.5"/>
          <line x1="66" y1="${42 + Math.min(82, reading/500*82)}" x2="90" y2="${42 + Math.min(82, reading/500*82)}" stroke="#dc2626" stroke-width="3.5"/>
          <text x="78" y="160" text-anchor="middle" font-family="monospace" font-size="13" font-weight="700" fill="#1e293b">${reading} g</text>
          <text x="78" y="18" text-anchor="middle" font-size="12" fill="#475569">Spring Balance (0–500 g)</text>

          <line x1="78" y1="143" x2="78" y2="178" stroke="#334155" stroke-width="2"/>
          <rect x="48" y="178" width="60" height="98" rx="6" fill="${mode==='filled'?liq.color:'#fff'}" fill-opacity="0.7" stroke="#334155" stroke-width="2.5"/>
          <text x="78" y="295" text-anchor="middle" font-size="12" fill="#475569">${mode==='empty'?'Empty Cylinder':'Filled Cylinder'}</text>

          <g transform="translate(360,55)">
            <text x="65" y="-12" text-anchor="middle" font-size="13" font-weight="700" fill="#1e293b">Measuring Cylinder (100 mL)</text>
            <rect x="25" y="0" width="80" height="185" rx="6" fill="#fff" stroke="#334155" stroke-width="3"/>
            <rect x="27" y="${183-h}" width="76" height="${h}" fill="${liq.color}"/>
            <path d="M27,${183-h} Q65,${190-h} 103,${183-h}" stroke="#0284c7" stroke-width="2.5" fill="none"/>
            ${[20,40,60,80,100].map(v => `<line x1="25" y1="${183-v*1.4}" x2="45" y2="${183-v*1.4}" stroke="#475569"/><text x="115" y="${187-v*1.4}" font-family="monospace" font-size="12">${v} mL</text>`).join('')}
            <text x="65" y="212" text-anchor="middle" font-family="monospace" font-size="13" font-weight="700" fill="#0f766e">V = ${vol} mL (lowest meniscus)</text>
          </g>
        </svg>
        <div class="sim-controls">
          <div class="ctrl-group"><label>Select Liquid</label>
            <div class="seg-btns">${cfg.liquids.map((l,i)=>`<button class="seg-btn ${i===liqIdx?'active':''}" onclick="window._dlLiq(${i})">${esc(l.name)}</button>`).join('')}</div>
          </div>
          <div class="ctrl-group"><label>Volume (V = ${vol} mL)</label><input type="range" min="20" max="90" step="5" value="${vol}" oninput="window._dlVol(this.value)"/></div>
          <div class="seg-btns">
            <button class="seg-btn ${mode==='empty'?'active':''}" onclick="window._dlMode('empty')">Weigh Empty (M₁)</button>
            <button class="seg-btn ${mode==='filled'?'active':''}" onclick="window._dlMode('filled')">Weigh Filled (M₂)</button>
          </div>
        </div>
        <div class="readout-row">
          <div class="readout"><small>Empty Cyl (M₁)</small><strong>${m1} g</strong></div>
          <div class="readout"><small>Filled Cyl (M₂)</small><strong>${m2} g</strong></div>
          <div class="readout"><small>Volume (V)</small><strong>${vol} mL</strong></div>
          <div class="readout"><small>Density (ρ)</small><strong>${liq.density} g/mL</strong></div>
        </div>
      `;
      state.simReadings = { sb_range: 500, sb_lc: 5, mc_range: 100, mc_lc: 1, m1, m2, vol };
    };
    window._dlLiq = i => { liqIdx = i; render(); };
    window._dlVol = v => { vol = Number(v); render(); };
    window._dlMode = m => { mode = m; render(); };
    render();
  }

  function simDensitySolid(box, exp) {
    const cfg = exp.simConfig;
    let sIdx = 0, v1 = 50, immersed = false;
    const render = () => {
      const s = cfg.solids[sIdx];
      const vol = Math.round(s.mass / s.density);
      const v2 = v1 + vol;
      const curV = immersed ? v2 : v1;
      const h = Math.round((curV / 100) * 165);
      box.innerHTML = `
        <svg viewBox="0 0 600 300" style="width:100%;max-height:300px;background:#faf8f3;border-radius:16px;border:1px solid var(--border)">
          <rect x="65" y="25" width="70" height="105" rx="8" fill="#e2e8f0" stroke="#334155" stroke-width="2.5"/>
          <line x1="100" y1="130" x2="100" y2="178" stroke="#334155" stroke-width="2"/>
          <rect x="78" y="178" width="44" height="44" rx="5" fill="${s.color}" stroke="#1e293b" stroke-width="2"/>
          <text x="100" y="246" text-anchor="middle" font-family="monospace" font-size="14" font-weight="700">M = ${s.mass} g</text>
          <g transform="translate(330,45)">
            <rect x="25" y="0" width="90" height="190" rx="6" fill="#fff" stroke="#334155" stroke-width="3"/>
            <rect x="27" y="${188-h}" width="86" height="${h}" fill="#bae6fd"/>
            ${immersed ? `<rect x="48" y="${184-38}" width="44" height="38" rx="4" fill="${s.color}" stroke="#1e293b" stroke-width="2"/>` : ''}
            <text x="130" y="${192-h}" font-family="monospace" font-size="14" font-weight="700" fill="#0284c7">${curV} mL</text>
          </g>
        </svg>
        <div class="sim-controls">
          <div class="seg-btns">${cfg.solids.map((x,i)=>`<button class="seg-btn ${i===sIdx?'active':''}" onclick="window._dsSol(${i})">${esc(x.name)}</button>`).join('')}</div>
          <div class="ctrl-group"><label>Initial Water V₁ (${v1} mL)</label><input type="range" min="30" max="70" step="10" value="${v1}" oninput="window._dsV1(this.value)"/></div>
          <button class="btn-primary" style="padding:10px 18px;font-size:15px;" onclick="window._dsTog()">${immersed ? '↑ Lift Solid Out' : '↓ Immerse Solid in Water'}</button>
        </div>
        <div class="readout-row">
          <div class="readout"><small>Mass (M)</small><strong>${s.mass} g</strong></div>
          <div class="readout"><small>Initial V₁</small><strong>${v1} mL</strong></div>
          <div class="readout"><small>Final V₂</small><strong>${immersed?v2:'—'} mL</strong></div>
          <div class="readout"><small>Density (M/V)</small><strong>${s.density} g/mL</strong></div>
        </div>
      `;
      state.simReadings = { mass: s.mass, v1_1: 50, v2_1: 50+vol, v1_2: 60, v2_2: 60+vol, v1_3: 70, v2_3: 70+vol };
    };
    window._dsSol = i => { sIdx = i; immersed = false; render(); };
    window._dsV1 = v => { v1 = Number(v); render(); };
    window._dsTog = () => { immersed = !immersed; render(); };
    render();
  }

  /* =====================================================================
     SIMULATION 4: GAS VS LIQUID COMPRESSIBILITY (SYRINGE)
     ===================================================================== */
  function simGasSyringe(box, exp) {
    const cfg = exp.simConfig;
    let mIdx = 0, force = 0;
    const render = () => {
      const m = cfg.materials[mIdx];
      const reading = +(m.initial - (m.initial - m.minCompressed) * (force / 100)).toFixed(1);
      const frac = reading / 50;
      const barW = Math.round(frac * 320);
      let dots = '';
      for (let i = 0; i < (m.isGas ? 14 : 38); i++) {
        const px = 110 + ((i * 53) % Math.max(24, barW - 16));
        const py = 95 + ((i * 37) % 62);
        dots += `<circle cx="${px}" cy="${py}" r="${m.isGas?4.5:5}" fill="${m.isGas?'#1d4ed8':'#0284c7'}" opacity="0.72"/>`;
      }
      box.innerHTML = `
        <svg viewBox="0 0 620 230" style="width:100%;background:#faf8f3;border-radius:16px;border:1px solid var(--border)">
          <rect x="82" y="108" width="22" height="36" rx="4" fill="#94a3b8"/>
          <rect x="64" y="102" width="20" height="48" rx="6" fill="#be123c"/>
          <text x="74" y="170" text-anchor="middle" font-size="11" font-weight="700" fill="#be123c">Cork Plug</text>
          <rect x="104" y="84" width="350" height="84" rx="8" fill="#fff" stroke="#334155" stroke-width="3.5"/>
          <rect x="106" y="87" width="${barW}" height="78" fill="${m.color}"/>
          ${dots}
          <rect x="${106+barW}" y="87" width="16" height="78" fill="#1e293b"/>
          <rect x="${122+barW}" y="114" width="120" height="24" fill="#cbd5e1" stroke="#475569" stroke-width="2"/>
          <rect x="${242+barW}" y="88" width="16" height="76" rx="4" fill="#334155"/>
          <text x="280" y="55" text-anchor="middle" font-family="monospace" font-size="17" font-weight="700" fill="#1e293b">${esc(m.label)}: Reading = ${reading} mL (ΔV = ${(m.initial-reading).toFixed(1)} mL)</text>
        </svg>
        <div class="sim-controls">
          <div class="seg-btns">${cfg.materials.map((x,i)=>`<button class="seg-btn ${i===mIdx?'active':''}" onclick="window._gsMat(${i})">${esc(x.label.split(' ')[0])}</button>`).join('')}</div>
          <div class="ctrl-group"><label>Push Force on Piston (${force}%)</label><input type="range" min="0" max="100" value="${force}" oninput="window._gsForce(this.value)"/></div>
        </div>
        <div class="readout-row">
          <div class="readout"><small>Initial</small><strong>${m.initial} mL</strong></div>
          <div class="readout"><small>Final</small><strong>${reading} mL</strong></div>
          <div class="readout"><small>Compression ΔV</small><strong>${(m.initial-reading).toFixed(1)} mL</strong></div>
          <div class="readout"><small>Result</small><strong>${m.isGas?'Compressible':'Incompressible'}</strong></div>
        </div>
      `;
    };
    window._gsMat = i => { mIdx = i; force = 0; render(); };
    window._gsForce = v => { force = Number(v); render(); };
    render();
  }

  /* =====================================================================
     SIMULATION 5: SUBLIMATION
     ===================================================================== */
  function simSublimation(box, exp) {
    let sIdx = 0, heat = 0;
    const render = () => {
      const s = exp.simConfig.solids[sIdx];
      const vapors = heat > 25 ? Math.round((heat - 25) / 5) : 0;
      const crystals = heat > 55 ? Math.round((heat - 55) / 6) : 0;
      box.innerHTML = `
        <svg viewBox="0 0 560 320" style="width:100%;max-height:320px;background:#faf8f3;border-radius:16px;border:1px solid var(--border)">
          <line x1="210" y1="220" x2="180" y2="295" stroke="#334155" stroke-width="5"/>
          <line x1="350" y1="220" x2="380" y2="295" stroke="#334155" stroke-width="5"/>
          <rect x="195" y="214" width="170" height="8" fill="#64748b"/>
          ${heat > 10 ? `<ellipse cx="280" cy="${268 - heat*0.2}" rx="${12+heat*0.1}" ry="${16+heat*0.28}" fill="#f97316" opacity="0.85"/><ellipse cx="280" cy="${270 - heat*0.15}" rx="7" ry="${10+heat*0.15}" fill="#fde047"/>` : ''}
          <rect x="268" y="275" width="24" height="30" rx="3" fill="#475569"/>
          <path d="M210,185 Q280,242 350,185 Z" fill="#f8fafc" stroke="#334155" stroke-width="3"/>
          <path d="M225,186 L280,82 L335,186 Z" fill="rgba(226,232,240,0.45)" stroke="#334155" stroke-width="3"/>
          <rect x="272" y="55" width="16" height="32" rx="4" fill="#e2e8f0" stroke="#475569" stroke-width="2"/>
          <circle cx="280" cy="48" r="10" fill="#fef3c7" stroke="#92400e" stroke-width="2"/>
          ${Array.from({length:vapors}).map((_,i)=>`<circle cx="${248+(i*29)%64}" cy="${182-(i*17)%76}" r="5" fill="${s.vaporColor}" stroke="#94a3b8" opacity="0.8"/>`).join('')}
          ${Array.from({length:crystals}).map((_,i)=>`<circle cx="${240+i*11}" cy="${175 - (i%3)*20}" r="4.5" fill="${s.crystalColor}" stroke="#475569"/>`).join('')}
          <text x="280" y="28" text-anchor="middle" font-family="monospace" font-size="14" font-weight="700">${esc(s.label)} — ${heat>55?'Subliming & Depositing Crystals!':heat>25?'Vapours Rising (NO liquid!)':'Increase burner heat'}</text>
        </svg>
        <div class="sim-controls">
          <div class="seg-btns">${exp.simConfig.solids.map((x,i)=>`<button class="seg-btn ${i===sIdx?'active':''}" onclick="window._subS(${i})">${esc(x.label.split(' ')[0])}</button>`).join('')}</div>
          <div class="ctrl-group"><label>Burner Flame (${heat}%)</label><input type="range" min="0" max="100" value="${heat}" oninput="window._subH(this.value)"/></div>
        </div>
      `;
    };
    window._subS = i => { sIdx = i; heat = 0; render(); };
    window._subH = v => { heat = Number(v); render(); };
    render();
  }

  /* =====================================================================
     SIMULATION 6: EVAPORATION
     ===================================================================== */
  function simEvaporation(box) {
    let sample = 'water', time = 0, flame = false;
    const render = () => {
      const rate = sample === 'spirit' ? 1.55 : (flame ? 1.25 : 0.14);
      const remain = Math.max(0, 100 - time * rate);
      const warning = sample === 'spirit' && flame;
      box.innerHTML = `
        <svg viewBox="0 0 560 270" style="width:100%;background:#faf8f3;border-radius:16px;border:1px solid var(--border)">
          <path d="M180,140 Q280,225 380,140 Z" fill="#f1f5f9" stroke="#334155" stroke-width="3"/>
          <rect x="200" y="${182 - remain*0.42}" width="160" height="${remain*0.42}" rx="8" fill="${sample==='spirit'?'#c7d2fe':'#7dd3fc'}"/>
          ${Array.from({length: remain>0 && (flame||sample==='spirit') ? 8 : 2}).map((_,i)=>`<path d="M${210+i*20},${130} Q${215+i*20},105 ${206+i*20},82" stroke="#64748b" stroke-width="2" fill="none" stroke-dasharray="4 3"/>`).join('')}
          ${flame && !warning ? `<ellipse cx="280" cy="222" rx="16" ry="26" fill="#f97316"/>` : ''}
          <text x="280" y="38" text-anchor="middle" font-family="monospace" font-size="15" font-weight="700" fill="${warning?'#be123c':'#1e293b'}">${warning?'⚠ DANGER: Never heat spirit directly on flame!':`${sample.toUpperCase()} remaining: ${Math.round(remain)}%`}</text>
        </svg>
        <div class="sim-controls">
          <div class="seg-btns">
            <button class="seg-btn ${sample==='water'?'active':''}" onclick="window._evS('water')">Tap Water (50 mL)</button>
            <button class="seg-btn ${sample==='spirit'?'active':''}" onclick="window._evS('spirit')">Spirit (15 mL)</button>
          </div>
          <button class="seg-btn ${flame?'active':''}" onclick="window._evF()">${flame?'🔥 Burner ON':'Turn Burner ON'}</button>
          <div class="ctrl-group"><label>Elapsed Time (${time} min)</label><input type="range" min="0" max="80" value="${time}" oninput="window._evT(this.value)"/></div>
        </div>
      `;
    };
    window._evS = s => { sample = s; time = 0; flame = false; render(); };
    window._evF = () => { flame = !flame; if (sample==='spirit' && flame) toast('⚠ Safety: Spirit must NEVER be heated directly on flame!'); render(); };
    window._evT = v => { time = Number(v); render(); };
    render();
  }

  /* =====================================================================
     SIMULATION 7: PHASE CHANGE (BOILING WATER / MELTING ICE)
     ===================================================================== */
  function simPhaseChange(box, exp) {
    let part = 'water', step = 0;
    const render = () => {
      const data = part === 'water' ? exp.simConfig.waterData : exp.simConfig.iceData;
      const cur = data[Math.min(step, data.length - 1)];
      const barPct = part === 'water' ? Math.max(5, ((cur.temp + 10) / 120) * 100) : Math.max(5, ((cur.temp + 10) / 20) * 100);
      box.innerHTML = `
        <svg viewBox="0 0 600 280" style="width:100%;background:#faf8f3;border-radius:16px;border:1px solid var(--border)">
          <rect x="85" y="38" width="22" height="190" rx="11" fill="#fff" stroke="#334155" stroke-width="3"/>
          <rect x="91" y="${216 - barPct*1.65}" width="10" height="${barPct*1.65}" rx="5" fill="#dc2626"/>
          <circle cx="96" cy="232" r="18" fill="#dc2626"/>
          <text x="128" y="135" font-family="monospace" font-size="30" font-weight="700" fill="#dc2626">${cur.temp} °C</text>
          <text x="128" y="162" font-family="monospace" font-size="14" fill="#475569">Time: ${cur.t} min</text>
          <rect x="330" y="90" width="170" height="145" rx="12" fill="${part==='water'?'#bae6fd':'#e0f2fe'}" stroke="#334155" stroke-width="3"/>
          ${part==='water' && cur.temp===100 ? [360,395,425,455,478].map((x,i)=>`<circle cx="${x}" cy="${130+(i%2)*28}" r="7" fill="#fff" opacity="0.85"/>`).join('') : ''}
          ${part==='ice' && cur.temp<=0 ? [355,390,435,465].map(x=>`<rect x="${x}" y="150" width="26" height="24" rx="4" fill="#fff" stroke="#38bdf8" stroke-width="2"/>`).join('') : ''}
          <text x="415" y="260" text-anchor="middle" font-family="monospace" font-size="13" font-weight="700">${part==='water' ? (cur.temp===100?'BOILING — temp plateaus at 100 °C!':'Heating water...') : `State: ${cur.state}`}</text>
        </svg>
        <div class="sim-controls">
          <div class="seg-btns">
            <button class="seg-btn ${part==='water'?'active':''}" onclick="window._pcPart('water')">Part A: Boiling Water</button>
            <button class="seg-btn ${part==='ice'?'active':''}" onclick="window._pcPart('ice')">Part B: Melting Ice</button>
          </div>
          <div class="ctrl-group"><label>Time Progression (${cur.t} min)</label><input type="range" min="0" max="${data.length-1}" value="${step}" oninput="window._pcStep(this.value)"/></div>
        </div>
      `;
    };
    window._pcPart = p => { part = p; step = 0; render(); };
    window._pcStep = v => { step = Number(v); render(); };
    render();
  }

  /* =====================================================================
     SIMULATION 8: SOLUBILITY
     ===================================================================== */
  function simSolubility(box) {
    let salt = 0, method = 'density';
    const render = () => {
      const dissolved = Math.min(36, salt);
      const undissolved = Math.max(0, salt - 36);
      box.innerHTML = `
        <svg viewBox="0 0 580 260" style="width:100%;background:#faf8f3;border-radius:16px;border:1px solid var(--border)">
          <rect x="80" y="65" width="145" height="145" rx="10" fill="#e0f2fe" stroke="#334155" stroke-width="3"/>
          ${Array.from({length:Math.round(undissolved*1.4)}).map((_,i)=>`<circle cx="${96+(i*17)%112}" cy="${200-(i%3)*5}" r="4.5" fill="#fff" stroke="#64748b"/>`).join('')}
          <text x="152" y="232" text-anchor="middle" font-family="monospace" font-size="13" font-weight="700">100 mL water @ 25 °C</text>
          <g transform="translate(275,70)">
            <rect width="250" height="135" rx="14" fill="#16202e"/>
            <text x="18" y="34" font-family="monospace" font-size="13" fill="#94a3b8">${method==='density'?'DENSITY METHOD':'EVAPORATION METHOD (25 mL)'}</text>
            <text x="18" y="68" font-family="monospace" font-size="18" fill="#6ee7b7">Dissolved: ${dissolved} g / 100 g</text>
            <text x="18" y="96" font-family="monospace" font-size="16" fill="${undissolved?'#fcd34d':'#cbd5e1'}">${undissolved?`SATURATED! (${undissolved} g left)`:'Add more salt to saturate'}</text>
            <text x="18" y="120" font-family="monospace" font-size="12" fill="#94a3b8">${method==='density'?'m₁=110g, m₂=246g → 36 g/100g':'Dish m₁=65g, m₂=74g → (9/25)×100=36'}</text>
          </g>
        </svg>
        <div class="sim-controls">
          <div class="ctrl-group"><label>Add Common Salt (${salt} g)</label><input type="range" min="0" max="50" value="${salt}" oninput="window._solS(this.value)"/></div>
          <div class="seg-btns">
            <button class="seg-btn ${method==='density'?'active':''}" onclick="window._solM('density')">Density Method</button>
            <button class="seg-btn ${method==='evap'?'active':''}" onclick="window._solM('evap')">Evaporation Method</button>
          </div>
        </div>
      `;
    };
    window._solS = v => { salt = Number(v); render(); };
    window._solM = m => { method = m; render(); };
    render();
  }

  /* =====================================================================
     SIMULATION 9: 10% SOLUTION BY MASS
     ===================================================================== */
  function simMassPercent(box) {
    let salt = 10, water = 90;
    const render = () => {
      const total = salt + water;
      const pct = total ? ((salt / total) * 100).toFixed(2) : '0.00';
      const ok = Math.abs(salt - 10) < 0.01 && Math.abs(water - 90) < 0.01;
      box.innerHTML = `
        <div class="readout-row" style="margin-top:0;">
          <div class="readout"><small>Salt (Solute)</small><strong>${salt} g</strong></div>
          <div class="readout"><small>Distilled Water</small><strong>${water} mL</strong></div>
          <div class="readout"><small>Total Solution</small><strong>${total} g</strong></div>
          <div class="readout"><small>Mass %</small><strong style="color:${ok?'#4ade80':'#fde047'}">${pct}%</strong></div>
        </div>
        <div style="margin-top:16px;padding:18px;border-radius:14px;background:${ok?'var(--green-soft)':'var(--surface-soft)'};border:2px solid ${ok?'var(--green)':'var(--border)'};font-size:17px;font-weight:700;text-align:center;">
          ${ok ? '✓ EXACT 10% BY MASS SOLUTION PREPARED! (10 g NaCl + 90 mL water = 100 g)' : 'Adjust salt & water until you hit exactly 10 g solute and 90 mL solvent (100 g total = 10.00%).'}
        </div>
        <div class="sim-controls">
          <div class="ctrl-group"><label>Salt on Watch Glass (${salt} g)</label><input type="range" min="0" max="25" value="${salt}" oninput="window._mpS(this.value)"/></div>
          <div class="ctrl-group"><label>Distilled Water (${water} mL)</label><input type="range" min="50" max="120" value="${water}" oninput="window._mpW(this.value)"/></div>
        </div>
      `;
    };
    window._mpS = v => { salt = Number(v); render(); };
    window._mpW = v => { water = Number(v); render(); };
    render();
  }

  /* =====================================================================
     SIMULATION 10: REAL 4-STAGE SVG SEPARATION OF SAND, SALT & NH₄Cl
     ===================================================================== */
  function simSeparation3(box, exp) {
    let st = 0, run = false;
    const stagesMeta = [
      { title: '1. Sublimation (Separate NH₄Cl)', btn: '🔥 Heat China Dish', desc: 'Heat mixture under inverted funnel + cotton plug. White NH₄Cl vapours rise and crystallise directly on the cool inner funnel wall!' },
      { title: '2. Dissolution (Dissolve NaCl)', btn: '💧 Pour Water & Stir', desc: 'Add water to the Sand + Salt residue and stir thoroughly. Common salt dissolves cleanly; brown sand stays insoluble at the bottom.' },
      { title: '3. Filtration (Separate Sand)', btn: '▽ Pour Through Filter', desc: 'Pour the mixture through folded filter paper in a funnel. Brown sand collects as RESIDUE; clear salt solution drips into the beaker as FILTRATE.' },
      { title: '4. Evaporation (Recover Salt)', btn: '♨️ Evaporate Water', desc: 'Gently heat the clear salt-solution filtrate in the china dish until all water turns to steam, leaving pure dry white NaCl salt crystals!' }
    ];
    const render = () => {
      const m = stagesMeta[st];
      let svg = '';
      if (st === 0) {
        svg = `<line x1="205" y1="196" x2="180" y2="250" stroke="#334155" stroke-width="5"/><line x1="355" y1="196" x2="380" y2="250" stroke="#334155" stroke-width="5"/><rect x="195" y="190" width="170" height="8" fill="#64748b"/>
          ${run?`<ellipse cx="280" cy="232" rx="16" ry="28" fill="#f97316"/><ellipse cx="280" cy="236" rx="8" ry="15" fill="#fde047"/>`:''}
          <path d="M210,165 Q280,215 350,165 Z" fill="#f8fafc" stroke="#334155" stroke-width="3"/>
          <ellipse cx="280" cy="166" rx="52" ry="8" fill="#c2a378"/>
          <polygon points="220,164 280,55 340,164" fill="rgba(226,232,240,0.48)" stroke="#334155" stroke-width="3"/>
          <circle cx="280" cy="44" r="11" fill="#f8fafc" stroke="#64748b" stroke-width="2"/>
          ${run?`<circle cx="255" cy="138" r="6" fill="#fff"/><circle cx="305" cy="135" r="6" fill="#fff"/><circle cx="268" cy="112" r="5" fill="#fff"/><circle cx="294" cy="108" r="5" fill="#fff"/><circle cx="280" cy="86" r="5" fill="#fff"/><text x="280" y="24" text-anchor="middle" font-family="monospace" font-size="13" font-weight="700" fill="#0f766e">✓ White NH₄Cl crystals deposited on funnel walls!</text>`:`<text x="280" y="24" text-anchor="middle" font-family="monospace" font-size="12.5" fill="#475569">Drag Burner onto bench or click Heat below</text>`}`;
      } else if (st === 1) {
        svg = `<rect x="200" y="75" width="160" height="150" rx="12" fill="${run?'#bae6fd':'#fff'}" stroke="#334155" stroke-width="3"/>
          <rect x="205" y="196" width="150" height="24" rx="4" fill="#c2a378"/>
          ${run?`<line x1="280" y1="35" x2="292" y2="178" stroke="#64748b" stroke-width="6" stroke-linecap="round"/><text x="280" y="248" text-anchor="middle" font-family="monospace" font-size="12.5" font-weight="700" fill="#0f766e">✓ Salt dissolved into clear solution; sand settled!</text>`:`<rect x="235" y="180" width="90" height="16" rx="4" fill="#fff"/><text x="280" y="45" text-anchor="middle" font-family="monospace" font-size="12.5" fill="#475569">Click Pour Water &amp; Stir to dissolve NaCl</text>`}`;
      } else if (st === 2) {
        svg = `<polygon points="210,55 350,55 294,140 266,140" fill="#fff" stroke="#334155" stroke-width="3"/>
          ${run?`<ellipse cx="280" cy="108" rx="34" ry="12" fill="#c2a378"/><text x="372" y="102" font-family="monospace" font-size="12" font-weight="700" fill="#92400e">Sand residue</text><line x1="280" y1="140" x2="280" y2="178" stroke="#38bdf8" stroke-width="4" stroke-dasharray="5 5"/>`:''}
          <rect x="220" y="168" width="120" height="65" rx="8" fill="${run?'#bae6fd':'#fff'}" stroke="#334155" stroke-width="3"/>
          <text x="280" y="252" text-anchor="middle" font-family="monospace" font-size="12.5" font-weight="700" fill="#0f766e">${run?'✓ Sand caught on filter paper · Salt filtrate below!':'Click Pour Through Filter to separate sand'}</text>`;
      } else {
        svg = `<line x1="210" y1="190" x2="185" y2="245" stroke="#334155" stroke-width="5"/><line x1="350" y1="190" x2="375" y2="245" stroke="#334155" stroke-width="5"/><rect x="195" y="184" width="170" height="8" fill="#64748b"/>
          ${run?`<ellipse cx="280" cy="224" rx="16" ry="26" fill="#f97316"/><path d="M250,125 Q258,95 248,68 M280,122 Q288,92 278,62 M310,125 Q318,95 308,68" stroke="#64748b" stroke-width="2.5" fill="none" stroke-dasharray="4 3"/>`:''}
          <path d="M208,155 Q280,208 352,155 Z" fill="#f8fafc" stroke="#334155" stroke-width="3"/>
          ${run?`<ellipse cx="280" cy="158" rx="46" ry="10" fill="#ffffff" stroke="#94a3b8" stroke-width="2"/>`:`<rect x="222" y="146" width="116" height="14" rx="5" fill="#7dd3fc"/>`}
          <text x="280" y="34" text-anchor="middle" font-family="monospace" font-size="12.5" font-weight="700" fill="#0f766e">${run?'✓ All water evaporated — pure dry NaCl salt recovered!':'Click Evaporate Water to recover common salt'}</text>`;
      }
      box.innerHTML = `
        <div class="seg-btns" style="margin-bottom:14px;">
          ${stagesMeta.map((x,i)=>`<button class="seg-btn ${i===st?'active':''}" onclick="window._s3(${i})">${esc(x.title)}</button>`).join('')}
        </div>
        <svg id="sep3Svg" viewBox="0 0 560 265" style="width:100%;max-height:270px;background:#faf8f3;border-radius:16px;border:1px solid var(--border)">${svg}</svg>
        <p style="font-size:16.5px;color:var(--ink-soft);margin:14px 0 12px;">${esc(m.desc)}</p>
        <div class="sim-controls" style="justify-content:space-between;">
          <button class="btn-primary" style="padding:11px 22px;" onclick="window._s3Run()">${run?'↺ Reset Step':'▶ ' + m.btn}</button>
          <button class="btn-secondary" onclick="window._s3(${Math.min(3,st+1)})">${st<3?'Next Stage →':'All 4 Stages Done ✓'}</button>
        </div>
      `;
    };
    window._s3 = i => { st = i; run = false; render(); };
    window._s3Run = () => { run = !run; playChime(run?760:420, 0.1); render(); };
    render();
  }

  /* =====================================================================
     SIMULATION 11: TRUE SOLUTIONS VS SUSPENSIONS
     ===================================================================== */
  function simSolutionsMix(box, exp) {
    let idx = 0, torch = false, stood = false;
    const render = () => {
      const s = exp.simConfig.solutes[idx];
      box.innerHTML = `
        <svg viewBox="0 0 580 260" style="width:100%;background:#1e293b;border-radius:16px;">
          <rect x="220" y="55" width="150" height="160" rx="12" fill="${s.scatters?'rgba(226,232,240,0.4)':'rgba(186,230,253,0.22)'}" stroke="#cbd5e1" stroke-width="3"/>
          ${torch ? `<polygon points="60,122 220,108 220,162 60,148" fill="rgba(253,224,71,0.45)"/>` : ''}
          ${torch && s.scatters ? `<polygon points="220,108 370,102 370,168 220,162" fill="rgba(253,224,71,0.55)"/>` : ''}
          ${s.scatters ? Array.from({length:24}).map((_,i)=>`<circle cx="${232+(i*23)%126}" cy="${stood ? 202-(i%3)*5 : 76+(i*31)%126}" r="4.5" fill="${s.color}"/>`).join('') : ''}
          <rect x="25" y="114" width="40" height="42" rx="6" fill="#475569"/>
          <text x="295" y="242" text-anchor="middle" font-family="monospace" font-size="14" fill="#e2e8f0" font-weight="700">${esc(s.label)} — ${s.nature} (${s.type})</text>
        </svg>
        <div class="sim-controls">
          <div class="seg-btns">${exp.simConfig.solutes.map((x,i)=>`<button class="seg-btn ${i===idx?'active':''}" onclick="window._smIdx(${i})">${esc(x.label.split(' ')[0])}</button>`).join('')}</div>
          <button class="seg-btn ${torch?'active':''}" onclick="window._smTorch()">${torch?'🔦 Torch ON':'Shine Torch'}</button>
          <button class="seg-btn ${stood?'active':''}" onclick="window._smStand()">${stood?'Reshake':'Let Stand'}</button>
        </div>
      `;
    };
    window._smIdx = i => { idx = i; stood = false; render(); };
    window._smTorch = () => { torch = !torch; render(); };
    window._smStand = () => { stood = !stood; render(); };
    render();
  }

  /* =====================================================================
     SIMULATION 12: COLLOID VS TRUE SOLUTION VS SUSPENSION (TUBES A, B, C)
     ===================================================================== */
  function simColloidTubes(box, exp) {
    let torch = false, filtered = false;
    const render = () => {
      box.innerHTML = `
        <svg viewBox="0 0 600 250" style="width:100%;background:#1e293b;border-radius:16px;">
          ${torch ? `<rect x="40" y="115" width="520" height="32" fill="rgba(253,224,71,0.18)"/>` : ''}
          <g transform="translate(110,45)">
            <rect width="70" height="165" rx="35" fill="rgba(254,249,195,0.68)" stroke="#fff" stroke-width="2.5"/>
            ${torch ? `<rect x="2" y="70" width="66" height="32" fill="rgba(253,224,71,0.75)"/>` : ''}
            <text x="35" y="192" text-anchor="middle" fill="#fde047" font-family="monospace" font-size="13" font-weight="700">Tube A (Colloid)</text>
          </g>
          <g transform="translate(265,45)">
            <rect width="70" height="165" rx="35" fill="rgba(186,230,253,0.22)" stroke="#fff" stroke-width="2.5"/>
            <text x="35" y="192" text-anchor="middle" fill="#7dd3fc" font-family="monospace" font-size="13" font-weight="700">Tube B (True)</text>
          </g>
          <g transform="translate(420,45)">
            <rect width="70" height="165" rx="35" fill="rgba(226,232,240,0.72)" stroke="#fff" stroke-width="2.5"/>
            ${torch ? `<rect x="2" y="70" width="66" height="32" fill="rgba(253,224,71,0.55)"/>` : ''}
            ${filtered ? `<ellipse cx="35" cy="148" rx="22" ry="9" fill="#fff"/>` : ''}
            <text x="35" y="192" text-anchor="middle" fill="#e2e8f0" font-family="monospace" font-size="13" font-weight="700">Tube C (Susp.)</text>
          </g>
        </svg>
        <div class="sim-controls">
          <button class="seg-btn ${torch?'active':''}" onclick="window._ctTorch()">${torch?'🔦 Tyndall Beam ON':'Test Transparency / Tyndall Beam'}</button>
          <button class="seg-btn ${filtered?'active':''}" onclick="window._ctFilt()">${filtered?'✓ Filtered (Residue in C only)':'Run Filtration Test'}</button>
        </div>
        <div class="readout-row">
          <div class="readout"><small>Tube A (Sulphur)</small><strong>Translucent · No residue</strong></div>
          <div class="readout"><small>Tube B (Salt)</small><strong>Transparent · No residue</strong></div>
          <div class="readout"><small>Tube C (Chalk)</small><strong>Opaque · Chalk residue</strong></div>
        </div>
      `;
    };
    window._ctTorch = () => { torch = !torch; render(); };
    window._ctFilt = () => { filtered = !filtered; render(); };
    render();
  }

  /* =====================================================================
     SIMULATION 13: SEPARATING FUNNEL
     ===================================================================== */
  function simSepFunnel(box) {
    let lidOpen = false, drained = 0; // 0..100
    const render = () => {
      const waterH = Math.max(0, 58 - drained * 0.58);
      box.innerHTML = `
        <svg viewBox="0 0 540 310" style="width:100%;max-height:310px;background:#faf8f3;border-radius:16px;border:1px solid var(--border)">
          <rect x="255" y="${lidOpen?12:34}" width="30" height="22" rx="4" fill="#92400e"/>
          <path d="M210,55 L330,55 L292,165 L248,165 Z" fill="#fff" stroke="#334155" stroke-width="3"/>
          <rect x="224" y="68" width="92" height="44" fill="#fde047" opacity="0.88"/>
          <rect x="236" y="${165-waterH}" width="68" height="${waterH}" fill="#60a5fa"/>
          <rect x="262" y="165" width="16" height="50" fill="#fff" stroke="#334155" stroke-width="2.5"/>
          <rect x="225" y="232" width="90" height="62" rx="8" fill="#fff" stroke="#334155" stroke-width="2.5"/>
          <rect x="228" y="${292-drained*0.52}" width="84" height="${drained*0.52}" fill="#60a5fa"/>
          <text x="120" y="95" font-family="monospace" font-size="13" font-weight="700" fill="#a16207">Kerosene (0.81 g/mL)</text>
          <text x="120" y="145" font-family="monospace" font-size="13" font-weight="700" fill="#1d4ed8">Water (1.0 g/mL)</text>
        </svg>
        <div class="sim-controls">
          <button class="seg-btn ${lidOpen?'active':''}" onclick="window._sfLid()">${lidOpen?'✓ Top Lid Removed':'1. Remove Top Lid First'}</button>
          <button class="btn-primary" style="padding:10px 18px;font-size:15px;" ${!lidOpen?'disabled':''} onclick="window._sfDrain()">2. Open Stop-Cock (Drain Water)</button>
          <button class="btn-secondary" style="padding:9px 14px;font-size:14px;" onclick="window._sfReset()">Reset</button>
        </div>
      `;
    };
    window._sfLid = () => { lidOpen = !lidOpen; render(); };
    window._sfDrain = () => { if (!lidOpen) return; drained = Math.min(100, drained + 25); if (drained===100) toast('✓ Stop-cock closed right at junction — pure kerosene remains!'); render(); };
    window._sfReset = () => { lidOpen = false; drained = 0; render(); };
    render();
  }

  /* =====================================================================
     SIMULATION 14: SIMPLE DISTILLATION
     ===================================================================== */
  function simDistillation(box) {
    let temp = 25;
    const render = () => {
      const stage = temp < 56 ? 'Heating Acetone + Water mixture...' : temp < 62 ? '56 °C PLATEAU: Pure ACETONE distilling into Beaker 1!' : temp < 99 ? 'Transition — discard intermediate fraction!' : '100 °C PLATEAU: Pure WATER distilling into Beaker 2!';
      box.innerHTML = `
        <svg viewBox="0 0 620 270" style="width:100%;background:#faf8f3;border-radius:16px;border:1px solid var(--border)">
          <circle cx="150" cy="175" r="56" fill="#e0f2fe" stroke="#334155" stroke-width="3"/>
          <rect x="144" y="42" width="12" height="100" fill="#fff" stroke="#334155" stroke-width="2"/>
          <line x1="156" y1="95" x2="430" y2="145" stroke="#334155" stroke-width="10"/>
          <rect x="235" y="92" width="130" height="46" rx="14" fill="rgba(56,189,248,0.35)" stroke="#0284c7" stroke-width="2.5" transform="rotate(10 300 115)"/>
          <rect x="430" y="160" width="90" height="80" rx="8" fill="#fff" stroke="#334155" stroke-width="2.5"/>
          <rect x="433" y="${238-Math.max(0,(temp-50)*0.9)}" width="84" height="${Math.max(0,(temp-50)*0.9)}" fill="${temp<65?'#fde68a':'#7dd3fc'}"/>
          <text x="150" y="255" text-anchor="middle" font-family="monospace" font-size="14" font-weight="700" fill="#dc2626">${temp} °C</text>
          <text x="310" y="30" text-anchor="middle" font-family="monospace" font-size="14" font-weight="700" fill="#0f766e">${esc(stage)}</text>
        </svg>
        <div class="sim-controls">
          <div class="ctrl-group"><label>Heating Temperature (${temp} °C)</label><input type="range" min="25" max="105" value="${temp}" oninput="window._distT(this.value)"/></div>
        </div>
      `;
    };
    window._distT = v => { temp = Number(v); render(); };
    render();
  }

  /* =====================================================================
     SIMULATION 15: MIXTURE VS COMPOUND (Fe & S)
     ===================================================================== */
  function simMixtureCompound(box) {
    let test = 'magnet';
    const data = {
      magnet: { title: 'Magnet Test', a: 'Iron filings jump and stick strongly to the bar magnet. Yellow sulphur remains behind.', b: 'NO attraction — black iron sulphide (FeS) is completely non-magnetic!' },
      acid: { title: 'Dil. HCl Gas Test', a: 'Colourless H₂ gas evolves (exothermic) — burns with a POP sound near lighted splinter!', b: 'Rotten-egg H₂S gas evolves — turns wet lead acetate paper shiny BLACK (PbS)!' },
      cs2: { title: 'CS₂ Solubility Test (Away from Flame!)', a: 'Yellow sulphur dissolves in CS₂; grey iron filings stay insoluble at the bottom.', b: 'Black FeS compound is completely insoluble in carbon disulphide (CS₂)!' }
    };
    const render = () => {
      const d = data[test];
      box.innerHTML = `
        <div class="seg-btns" style="margin-bottom:16px;">
          <button class="seg-btn ${test==='magnet'?'active':''}" onclick="window._mcT('magnet')">🧲 Magnet Test</button>
          <button class="seg-btn ${test==='acid'?'active':''}" onclick="window._mcT('acid')">⚗️ Dil. HCl Gas Test</button>
          <button class="seg-btn ${test==='cs2'?'active':''}" onclick="window._mcT('cs2')">🧪 CS₂ Solubility Test</button>
        </div>
        <div class="obs-grid">
          <div class="card" style="background:#fefce8;border-color:#fde047;margin:0;"><h3>Sample A: Mixture (Fe + S)</h3><p style="font-size:18px;">${esc(d.a)}</p></div>
          <div class="card" style="background:#f1f5f9;border-color:#64748b;margin:0;"><h3>Sample B: Compound (FeS)</h3><p style="font-size:18px;">${esc(d.b)}</p></div>
        </div>
      `;
    };
    window._mcT = t => { test = t; render(); };
    render();
  }

  /* =====================================================================
     SIMULATION 16: CONSERVATION OF MASS
     ===================================================================== */
  function simConservationMass(box) {
    let mixed = false;
    const render = () => {
      box.innerHTML = `
        <svg viewBox="0 0 580 260" style="width:100%;background:#faf8f3;border-radius:16px;border:1px solid var(--border)">
          <rect x="200" y="65" width="180" height="145" rx="12" fill="${mixed?'#f8fafc':'#e0f2fe'}" stroke="#334155" stroke-width="3"/>
          ${mixed ? `<rect x="204" y="160" width="172" height="46" rx="8" fill="#ffffff" stroke="#cbd5e1"/><text x="290" y="188" text-anchor="middle" font-size="13" font-weight="700" fill="#334155">White BaSO₄ ppt ↓</text>` : `<text x="290" y="138" text-anchor="middle" font-size="14" fill="#0369a1">BaCl₂ (107.2 g) + Na₂SO₄ (116.1 g)</text>`}
          <text x="290" y="236" text-anchor="middle" font-family="monospace" font-size="18" font-weight="700" fill="#16a34a">Total Mass (with 112 g beaker) = 335.3 g — EXACTLY EQUAL!</text>
        </svg>
        <div class="sim-controls">
          <button class="btn-primary" onclick="window._cmMix()">${mixed?'↺ Reset Reactants':'⚗️ Pour & Mix Both Solutions'}</button>
        </div>
      `;
    };
    window._cmMix = () => { mixed = !mixed; playChime(mixed?740:440); render(); };
    render();
  }

  /* =====================================================================
     SIMULATION 17: OSMOSIS IN DE-SHELLED EGGS
     ===================================================================== */
  function simOsmosisEgg(box) {
    let hrs = 0;
    const render = () => {
      const rWater = 36 + hrs * 3.8;
      const rSalt = 36 - hrs * 3.1;
      box.innerHTML = `
        <svg viewBox="0 0 580 270" style="width:100%;background:#faf8f3;border-radius:16px;border:1px solid var(--border)">
          <rect x="75" y="65" width="170" height="160" rx="12" fill="#e0f2fe" stroke="#334155" stroke-width="3"/>
          <ellipse cx="160" cy="155" rx="${rWater}" ry="${rWater*1.2}" fill="#fef9c3" stroke="#ca8a04" stroke-width="2.5"/>
          <text x="160" y="248" text-anchor="middle" font-family="monospace" font-size="13" font-weight="700" fill="#0369a1">Pure Water → ${hrs>0?'SWELLS (Endosmosis)':'Initial'}</text>
          <rect x="335" y="65" width="170" height="160" rx="12" fill="#fef3c7" stroke="#334155" stroke-width="3"/>
          <ellipse cx="420" cy="155" rx="${rSalt}" ry="${rSalt*1.15}" fill="#fde68a" stroke="#b45309" stroke-width="2.5"/>
          <text x="420" y="248" text-anchor="middle" font-family="monospace" font-size="13" font-weight="700" fill="#92400e">25% Salt → ${hrs>0?'SHRINKS (Exosmosis)':'Initial'}</text>
          <text x="290" y="34" text-anchor="middle" font-family="monospace" font-size="16" font-weight="700">Elapsed Time: ${hrs} / 4 hours</text>
        </svg>
        <div class="sim-controls">
          <div class="ctrl-group"><label>Time Elapsed (${hrs} hours)</label><input type="range" min="0" max="4" step="0.5" value="${hrs}" oninput="window._osH(this.value)"/></div>
        </div>
      `;
    };
    window._osH = v => { hrs = Number(v); render(); };
    render();
  }

  /* =====================================================================
     SIMULATION 18: FOOD TESTS (STARCH & METANIL YELLOW)
     ===================================================================== */
  function simFoodTest(box) {
    let added = { potato: false, pure: false, adult: false };
    const render = () => {
      box.innerHTML = `
        <div class="obs-grid">
          <div class="card" style="text-align:center;margin:0;background:${added.potato?'#eef2ff':'#fff'};">
            <div style="width:92px;height:66px;border-radius:40%;margin:0 auto 12px;background:${added.potato?'#1e1b4b':'#fef3c7'};border:3px solid #92400e;transition:all 0.4s;"></div>
            <h3>Potato + Iodine</h3>
            <p style="font-size:14.5px;min-height:42px;">${added.potato?'✓ Blue-black colour — STARCH present!':'Click below to add iodine drops'}</p>
            <button class="btn-secondary" onclick="window._ft('potato')">Add Iodine Drops</button>
          </div>
          <div class="card" style="text-align:center;margin:0;">
            <div style="width:66px;height:92px;border-radius:10px 10px 30px 30px;margin:0 auto 12px;background:${added.pure?'#fde047':'#fef08a'};border:3px solid #ca8a04;transition:all 0.4s;"></div>
            <h3>Pure Arhar Dal + HCl</h3>
            <p style="font-size:14.5px;min-height:42px;">${added.pure?'No pink colour — unadulterated!':'Click below to add conc. HCl'}</p>
            <button class="btn-secondary" onclick="window._ft('pure')">Add Conc. HCl</button>
          </div>
          <div class="card" style="text-align:center;margin:0;background:${added.adult?'#fdf2f8':'#fff'};">
            <div style="width:66px;height:92px;border-radius:10px 10px 30px 30px;margin:0 auto 12px;background:${added.adult?'#ec4899':'#facc15'};border:3px solid #be185d;transition:all 0.4s;"></div>
            <h3>Adulterated Dal + HCl</h3>
            <p style="font-size:14.5px;min-height:42px;">${added.adult?'⚠ Bright PINK — Metanil Yellow!':'Click below to add conc. HCl'}</p>
            <button class="btn-secondary" onclick="window._ft('adult')">Add Conc. HCl</button>
          </div>
        </div>
      `;
    };
    window._ft = k => { added[k] = true; playChime(k==='adult'?420:720); render(); };
    render();
  }

  /* =====================================================================
     SIMULATION 19: HERBARIUM STUDIO (40 × 28 cm + PNG Capture!)
     ===================================================================== */
  function simHerbarium(box) {
    let ventral = true, stitched = true, student = 'Class 9 Student', plant = 'Hibiscus rosa-sinensis', place = 'School Garden', date = '2026-12-22';
    const render = () => {
      box.innerHTML = `
        <svg id="herbSvg" viewBox="0 0 560 380" style="width:100%;max-height:380px;background:#fffef8;border:3px solid #d6d3d1;border-radius:8px;box-shadow:var(--shadow-sm)">
          <rect x="14" y="14" width="532" height="352" fill="none" stroke="#e5e7eb" stroke-width="2"/>
          <path d="M235,315 Q245,210 275,90" stroke="#166534" stroke-width="6" fill="none"/>
          <ellipse cx="195" cy="215" rx="48" ry="20" fill="#15803d" transform="rotate(-24 195 215)"/>
          <ellipse cx="305" cy="185" rx="48" ry="20" fill="${ventral?'#86efac':'#16a34a'}" stroke="#166534" stroke-width="2" transform="rotate(20 305 185)"/>
          ${ventral ? `<text x="305" y="188" text-anchor="middle" font-size="10" font-family="monospace" fill="#14532d">ventral side</text>` : ''}
          ${[0,72,144,216,288].map(a=>`<ellipse cx="${275+Math.cos(a*Math.PI/180)*24}" cy="${82+Math.sin(a*Math.PI/180)*24}" rx="18" ry="11" fill="#e11d48" transform="rotate(${a} ${275+Math.cos(a*Math.PI/180)*24} ${82+Math.sin(a*Math.PI/180)*24})"/>`).join('')}
          <circle cx="275" cy="82" r="10" fill="#facc15"/>
          ${stitched ? `<line x1="226" y1="265" x2="256" y2="265" stroke="#334155" stroke-width="3"/><line x1="238" y1="150" x2="270" y2="150" stroke="#334155" stroke-width="3"/>` : ''}
          <rect x="348" y="268" width="186" height="86" fill="#fff" stroke="#334155" stroke-width="1.8"/>
          <text x="358" y="286" font-family="monospace" font-size="10.5" fill="#1e293b">Name: ${esc(student)}</text>
          <text id="hbPlantText" x="358" y="305" font-family="monospace" font-size="10.5" fill="#1e293b">Plant: ${esc(plant)}</text>
          <text x="358" y="324" font-family="monospace" font-size="10.5" fill="#1e293b">Place: ${esc(place)}</text>
          <text x="358" y="343" font-family="monospace" font-size="10.5" fill="#1e293b">Date: ${esc(date)}</text>
          <text x="28" y="36" font-family="monospace" font-size="11" fill="#64748b">40 × 28 cm Card Sheet</text>
        </svg>
        <div class="sim-controls">
          <button class="seg-btn ${ventral?'active':''}" onclick="window._hbV()">${ventral?'✓ 1 Leaf Flipped Ventrally':'Flip 1 Leaf Ventrally'}</button>
          <button class="seg-btn ${stitched?'active':''}" onclick="window._hbS()">${stitched?'✓ Stitched with Thread':'Stitch Twig'}</button>
          <input type="text" value="${esc(plant)}" placeholder="Plant name" oninput="window._hbP(this.value)" style="padding:8px 10px;border-radius:9px;border:1px solid var(--border-strong);"/>
          <button class="btn-primary" style="padding:10px 18px;font-size:15px;" onclick="captureSvgElement(document.getElementById('herbSvg'), 'Herbarium Sheet: ' + '${esc(plant)}')">📷 Capture Herbarium Sheet</button>
        </div>
      `;
    };
    window._hbV = () => { ventral = !ventral; render(); };
    window._hbS = () => { stitched = !stitched; render(); };
    window._hbP = v => { plant = v; const t = $('#hbPlantText'); if (t) t.textContent = 'Plant: ' + v; };
    window.captureSvgElement = captureSvgElement;
    render();
  }

  /* =====================================================================
     SIMULATION 20: ANIMAL SPECIMENS (EXP 27)
     ===================================================================== */
  function simAnimalSpecimens(box, exp) {
    let idx = 0, labels = true;
    const draw = (id) => {
      const l = (x,y,t) => labels ? `<text x="${x}" y="${y}" font-family="monospace" font-size="12" font-weight="700" fill="#1e293b">${t}</text>` : '';
      if (id === 'earthworm') return `<svg id="anSvg" viewBox="0 0 500 220" style="width:100%;max-height:240px;background:#fefce8;border-radius:14px;"><path d="M55,115 C160,65 320,165 445,105" stroke="#b45309" stroke-width="26" fill="none" stroke-linecap="round"/><path d="M165,93 Q195,97 220,109" stroke="#f59e0b" stroke-width="30" fill="none"/>${l(155,62,'Clitellum (seg. 14–17)')}${l(300,175,'Metameres (segments)')}</svg>`;
      if (id === 'cockroach') return `<svg id="anSvg" viewBox="0 0 500 220" style="width:100%;max-height:240px;background:#fef3c7;border-radius:14px;"><ellipse cx="250" cy="110" rx="95" ry="38" fill="#78350f"/><path d="M165,95 L100,45 M165,125 L100,175" stroke="#451a03" stroke-width="3"/>${[205,250,295].map(x=>`<line x1="${x}" y1="74" x2="${x-14}" y2="32" stroke="#451a03" stroke-width="4"/><line x1="${x}" y1="146" x2="${x-14}" y2="188" stroke="#451a03" stroke-width="4"/>`).join('')}${l(320,42,'3 pairs jointed legs')}${l(205,198,'Chitinous cuticle + spiracles')}</svg>`;
      if (id === 'fish') return `<svg id="anSvg" viewBox="0 0 500 220" style="width:100%;max-height:240px;background:#e0f2fe;border-radius:14px;"><path d="M110,110 Q250,35 375,110 Q250,185 110,110 Z" fill="#38bdf8" stroke="#0369a1" stroke-width="3"/><polygon points="370,110 435,62 435,158" fill="#0284c7"/><path d="M190,74 Q175,110 190,146" stroke="#0f172a" stroke-width="3" fill="none"/><circle cx="155" cy="100" r="6" fill="#0f172a"/>${l(160,52,'Operculum (covers gills)')}${l(250,192,'Streamlined body & fins')}</svg>`;
      return `<svg id="anSvg" viewBox="0 0 500 220" style="width:100%;max-height:240px;background:#f0f9ff;border-radius:14px;"><ellipse cx="250" cy="122" rx="78" ry="44" fill="#cbd5e1" stroke="#334155" stroke-width="3"/><path d="M210,110 C245,15 335,25 365,98 Z" fill="#64748b"/><circle cx="165" cy="95" r="24" fill="#cbd5e1" stroke="#334155" stroke-width="3"/><polygon points="142,95 115,103 142,109" fill="#f59e0b"/>${l(330,45,'Wings (forelimbs)')}${l(195,196,'Boat-shaped body & feathers')}</svg>`;
    };
    const render = () => {
      const a = exp.simConfig.animals[idx];
      box.innerHTML = `
        <div class="seg-btns" style="margin-bottom:14px;">${exp.simConfig.animals.map((x,i)=>`<button class="seg-btn ${i===idx?'active':''}" onclick="window._anIdx(${i})">${esc(x.name)}</button>`).join('')}</div>
        ${draw(a.id)}
        <div class="readout-row">
          <div class="readout"><small>Phylum / Class</small><strong style="font-size:17px;">${esc(a.phylum)}</strong></div>
          <div class="readout"><small>Habitat</small><strong style="font-size:17px;">${esc(a.habitat)}</strong></div>
        </div>
        <p style="font-size:16px;margin:14px 0 6px;"><strong>Diagnostic Feature:</strong> ${esc(a.feature)}</p>
        <p style="font-size:16px;margin:0 0 14px;"><strong>Adaptive Features:</strong> ${esc(a.adaptation)}</p>
        <button class="btn-primary" style="padding:10px 18px;font-size:15px;" onclick="window._anCap()">📷 Capture Specimen Image</button>
      `;
    };
    window._anIdx = i => { idx = i; render(); };
    window._anCap = () => captureSvgElement($('#anSvg'), exp.simConfig.animals[idx].name);
    render();
  }

  /* =====================================================================
     SIMULATION 21: MONOCOT VS DICOT (EXP 28)
     ===================================================================== */
  function simMonocotDicot(box, exp) {
    let view = 0;
    const pairs = [
      { m: 'Fibrous root cluster (equal thin roots)', d: 'Tap root (single thick primary root + branches)' },
      { m: 'Parallel venation (narrow elongated leaf)', d: 'Reticulate venation (broad net-veined leaf)' },
      { m: 'Trimerous flower (multiples of 3)', d: 'Pentamerous / Tetramerous (multiples of 4 or 5)' },
      { m: 'Tricarpellary ovary (3 carpels)', d: 'Bicarpellary / Pentacarpellary ovary (2 or 5)' },
      { m: '1 Cotyledon (e.g. maize, rice, wheat)', d: '2 Cotyledons (e.g. pea, bean, gram)' }
    ];
    const render = () => {
      box.innerHTML = `
        <div class="seg-btns" style="margin-bottom:16px;">${exp.simConfig.views.map((v,i)=>`<button class="seg-btn ${i===view?'active':''}" onclick="window._mdV(${i})">${esc(v)}</button>`).join('')}</div>
        <div class="obs-grid" id="mdPair">
          <div class="card" style="background:#f0fdf4;border-color:#86efac;margin:0;"><h3>Monocot — ${esc(exp.simConfig.views[view])}</h3><p style="font-size:19px;">${esc(pairs[view].m)}</p></div>
          <div class="card" style="background:#fefce8;border-color:#fde047;margin:0;"><h3>Dicot — ${esc(exp.simConfig.views[view])}</h3><p style="font-size:19px;">${esc(pairs[view].d)}</p></div>
        </div>
        <div style="margin-top:16px;"><button class="btn-primary" style="padding:10px 18px;font-size:15px;" onclick="window._mdCap()">📷 Capture Comparison Card</button></div>
      `;
    };
    window._mdV = i => { view = i; render(); };
    window._mdCap = () => {
      const svg = document.createElementNS('http://www.w3.org/2000/svg','svg');
      svg.setAttribute('viewBox','0 0 560 220');
      svg.innerHTML = `<rect width="560" height="220" fill="#fff"/><rect x="20" y="25" width="248" height="170" rx="14" fill="#f0fdf4" stroke="#16a34a" stroke-width="3"/><text x="40" y="65" font-size="18" font-weight="700" fill="#15803d">Monocot (${exp.simConfig.views[view]})</text><text x="40" y="110" font-size="14" fill="#1e293b">${pairs[view].m}</text><rect x="292" y="25" width="248" height="170" rx="14" fill="#fefce8" stroke="#ca8a04" stroke-width="3"/><text x="312" y="65" font-size="18" font-weight="700" fill="#a16207">Dicot (${exp.simConfig.views[view]})</text><text x="312" y="110" font-size="14" fill="#1e293b">${pairs[view].d}</text>`;
      captureSvgElement(svg, `Monocot vs Dicot — ${exp.simConfig.views[view]}`);
    };
    render();
  }

  /* =====================================================================
     SIMULATION 22: LIFE CYCLES (EXP 29 MOSQUITO & EXP 30 PLASMODIUM)
     ===================================================================== */
  function simLifecycle(box, exp) {
    let idx = 0;
    const stages = exp.simConfig.stages;
    const render = () => {
      const s = stages[idx];
      const nodes = stages.map((st, i) => {
        const ang = (i / stages.length) * Math.PI * 2 - Math.PI / 2;
        const x = 250 + Math.cos(ang) * 120, y = 165 + Math.sin(ang) * 105;
        const active = i === idx;
        return `<g style="cursor:pointer" onclick="window._lcIdx(${i})"><circle cx="${x}" cy="${y}" r="${active?34:26}" fill="${active?'#15803d':'#e2e8f0'}" stroke="${active?'#14532d':'#94a3b8'}" stroke-width="3"/><text x="${x}" y="${y+5}" text-anchor="middle" font-family="monospace" font-size="12" font-weight="700" fill="${active?'#fff':'#1e293b'}">${st.id.toUpperCase()}</text></g>`;
      }).join('');
      box.innerHTML = `
        <svg id="lcSvg" viewBox="0 0 500 330" style="width:100%;max-height:330px;background:#faf8f3;border-radius:16px;border:1px solid var(--border)">
          <ellipse cx="250" cy="165" rx="120" ry="105" fill="none" stroke="#cbd5e1" stroke-width="3" stroke-dasharray="6 5"/>
          ${nodes}
          <text x="250" y="160" text-anchor="middle" font-family="Fraunces,serif" font-size="18" font-weight="700" fill="#1e293b">${esc(exp.simConfig.organism==='mosquito'?'Mosquito':'Plasmodium')}</text>
          <text x="250" y="182" text-anchor="middle" font-family="monospace" font-size="11" fill="#64748b">Click any stage</text>
        </svg>
        <div class="card" style="margin:14px 0 0;background:var(--accent-soft);border-color:var(--accent);">
          <div style="font-family:var(--font-mono);font-size:12px;font-weight:700;color:var(--accent);text-transform:uppercase;">Habitat: ${esc(s.habitat)}</div>
          <h3 style="margin:6px 0 8px;">${esc(s.title)}</h3>
          <p style="font-size:17px;margin:0;">${esc(s.desc)}</p>
        </div>
        <div class="sim-controls" style="justify-content:space-between;">
          <div class="seg-btns">
            <button class="btn-secondary" onclick="window._lcIdx(${(idx-1+stages.length)%stages.length})">← Prev</button>
            <button class="btn-secondary" onclick="window._lcIdx(${(idx+1)%stages.length})">Next →</button>
          </div>
          <button class="btn-primary" style="padding:10px 18px;font-size:15px;" onclick="captureSvgElement(document.getElementById('lcSvg'), '${esc(exp.shortTitle)} — ${esc(s.title)}')">📷 Capture Diagram</button>
        </div>
      `;
    };
    window._lcIdx = i => { idx = i; render(); };
    render();
  }

  /* =====================================================================
     SIMULATION 23: INTERACTIVE GRAPH PAPER (EXP 32, 33, 38)
     ===================================================================== */
  function simGraph(box, exp) {
    const cfg = exp.simConfig;
    const pts = cfg.points;
    let plotted = 4, showSlope = true, showArea = exp.simType === 'graph_vt';

    const drawCanvas = () => {
      const c = $('#graphCanvas');
      if (!c) return;
      const ctx = c.getContext('2d');
      const W = c.width, H = c.height, padL = 70, padB = 56, padT = 36, padR = 32;
      const xMax = exp.simType === 'cooling_curve' ? 16 : cfg.xMax;
      const yMax = exp.simType === 'cooling_curve' ? 45 : cfg.yMax;
      const px = x => padL + (x / xMax) * (W - padL - padR);
      const py = y => H - padB - (y / yMax) * (H - padT - padB);
      const dataPts = exp.simType === 'cooling_curve' ? pts.map(([t, temp]) => [t, temp - cfg.roomTemp]) : pts;

      ctx.fillStyle = '#fffef9'; ctx.fillRect(0, 0, W, H);
      // Grid
      ctx.strokeStyle = '#d1fae5'; ctx.lineWidth = 1;
      for (let i = 0; i <= 10; i++) {
        const gx = padL + (i/10)*(W-padL-padR), gy = padT + (i/10)*(H-padT-padB);
        ctx.beginPath(); ctx.moveTo(gx, padT); ctx.lineTo(gx, H-padB); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(padL, gy); ctx.lineTo(W-padR, gy); ctx.stroke();
      }
      // Axes
      ctx.strokeStyle = '#1e293b'; ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.moveTo(padL, padT); ctx.lineTo(padL, H-padB); ctx.lineTo(W-padR, H-padB); ctx.stroke();
      ctx.fillStyle = '#1e293b'; ctx.font = 'bold 14px monospace';
      ctx.fillText(exp.simType==='cooling_curve'?'Time, t (min)':cfg.xLabel, W/2-40, H-16);
      ctx.save(); ctx.translate(22, H/2+40); ctx.rotate(-Math.PI/2);
      ctx.fillText(exp.simType==='cooling_curve'?'Excess Temp θ = θ₂−θ₁ (°C)':cfg.yLabel, 0, 0); ctx.restore();

      const slice = dataPts.slice(0, plotted);
      // Area under v-t
      if (showArea && slice.length > 1) {
        ctx.fillStyle = 'rgba(29, 78, 216, 0.14)';
        ctx.beginPath(); ctx.moveTo(px(slice[0][0]), py(0));
        slice.forEach(([x,y]) => ctx.lineTo(px(x), py(y)));
        ctx.lineTo(px(slice[slice.length-1][0]), py(0)); ctx.closePath(); ctx.fill();
      }
      // Line
      if (slice.length > 1) {
        ctx.strokeStyle = '#1d4ed8'; ctx.lineWidth = 3.2; ctx.beginPath();
        ctx.moveTo(px(slice[0][0]), py(slice[0][1]));
        slice.slice(1).forEach(([x,y]) => ctx.lineTo(px(x), py(y)));
        ctx.stroke();
      }
      // Slope triangle
      if (showSlope && exp.simType !== 'cooling_curve' && slice.length >= 7) {
        const a = slice[2], b = slice[6];
        ctx.strokeStyle = '#dc2626'; ctx.lineWidth = 2; ctx.setLineDash([5,4]);
        ctx.beginPath(); ctx.moveTo(px(a[0]), py(a[1])); ctx.lineTo(px(b[0]), py(a[1])); ctx.lineTo(px(b[0]), py(b[1])); ctx.stroke();
        ctx.setLineDash([]);
        const slope = ((b[1]-a[1])/(b[0]-a[0])).toFixed(1);
        ctx.fillStyle = '#dc2626'; ctx.font = 'bold 13px monospace';
        ctx.fillText(`Slope = ${slope}`, px((a[0]+b[0])/2)-32, py(a[1])+20);
      }
      // Points
      slice.forEach(([x,y]) => {
        ctx.fillStyle = '#0f766e'; ctx.beginPath(); ctx.arc(px(x), py(y), 5.5, 0, Math.PI*2); ctx.fill();
      });
    };

    const render = () => {
      box.innerHTML = `
        <div class="graph-canvas-wrap"><canvas id="graphCanvas" width="660" height="390"></canvas></div>
        <div class="sim-controls">
          <button class="btn-secondary" onclick="window._grNext()">+ Plot Next Point (${plotted}/${pts.length})</button>
          <button class="btn-secondary" onclick="window._grAll()">Plot All Points</button>
          ${exp.simType!=='cooling_curve'?`<button class="seg-btn ${showSlope?'active':''}" onclick="window._grSlope()">${showSlope?'✓ Slope Triangle':'Show Slope Triangle'}</button>`:''}
          ${exp.simType==='graph_vt'?`<button class="seg-btn ${showArea?'active':''}" onclick="window._grArea()">${showArea?'✓ Shaded Area':'Show Shaded Area'}</button>`:''}
          <button class="btn-primary" style="padding:10px 18px;font-size:15px;" onclick="window._grCap()">📷 Capture Graph Image</button>
        </div>
      `;
      drawCanvas();
    };
    window._grNext = () => { plotted = Math.min(pts.length, plotted + 1); render(); };
    window._grAll = () => { plotted = pts.length; render(); };
    window._grSlope = () => { showSlope = !showSlope; render(); };
    window._grArea = () => { showArea = !showArea; render(); };
    window._grCap = () => {
      const c = $('#graphCanvas');
      if (c) addCapturedImage(c.toDataURL('image/png'), `${exp.shortTitle} (${plotted} pts)`);
    };
    render();
  }

  /* =====================================================================
     SIMULATION 24: NEWTON'S THIRD LAW (EXP 34)
     ===================================================================== */
  function simThirdLaw(box, exp) {
    let m = 100;
    const render = () => {
      const totalG = m + exp.simConfig.panMassG;
      const forceN = ((totalG / 1000) * exp.simConfig.g).toFixed(2);
      const ext = Math.round(totalG * 0.16);
      box.innerHTML = `
        <svg viewBox="0 0 600 260" style="width:100%;background:#faf8f3;border-radius:16px;border:1px solid var(--border)">
          <rect x="20" y="75" width="22" height="90" fill="#334155"/>
          <rect x="42" y="96" width="${120+ext*0.4}" height="48" rx="8" fill="#dbeafe" stroke="#1d4ed8" stroke-width="2.5"/>
          <text x="${102+ext*0.2}" y="125" text-anchor="middle" font-family="monospace" font-size="14" font-weight="700" fill="#1e3a8a">B: ${forceN} N</text>
          <line x1="${162+ext*0.4}" y1="120" x2="${206+ext*0.4}" y2="120" stroke="#334155" stroke-width="3"/>
          <rect x="${206+ext*0.4}" y="96" width="${120+ext*0.4}" height="48" rx="8" fill="#dcfce7" stroke="#15803d" stroke-width="2.5"/>
          <text x="${266+ext*0.6}" y="125" text-anchor="middle" font-family="monospace" font-size="14" font-weight="700" fill="#14532d">A: ${forceN} N</text>
          <line x1="${326+ext*0.8}" y1="120" x2="495" y2="120" stroke="#334155" stroke-width="2.5"/>
          <circle cx="495" cy="134" r="16" fill="#94a3b8" stroke="#334155" stroke-width="2.5"/>
          <line x1="511" y1="134" x2="511" y2="188" stroke="#334155" stroke-width="2.5"/>
          <rect x="480" y="188" width="62" height="36" rx="5" fill="#fde68a" stroke="#b45309" stroke-width="2"/>
          <text x="511" y="211" text-anchor="middle" font-family="monospace" font-size="12" font-weight="700">${m} g</text>
          <text x="275" y="45" text-anchor="middle" font-family="monospace" font-size="16" font-weight="700" fill="#16a34a">Action FA (${forceN} N) = Reaction FB (${forceN} N) → |FA − FB| = 0.00 N</text>
        </svg>
        <div class="sim-controls">
          <div class="seg-btns">${exp.simConfig.masses.map(x=>`<button class="seg-btn ${x===m?'active':''}" onclick="window._tlM(${x})">${x} g</button>`).join('')}</div>
        </div>
      `;
    };
    window._tlM = x => { m = x; render(); };
    render();
  }

  /* =====================================================================
     SIMULATION 25: LIMITING FRICTION (EXP 35)
     ===================================================================== */
  function simFriction(box, exp) {
    let sIdx = 0, q = 0, p = 0;
    const render = () => {
      const s = exp.simConfig.surfaces[sIdx];
      const totalBlock = exp.simConfig.blockMass + q;
      const reqPanTotal = Math.round(totalBlock * s.mu);
      const curPanTotal = exp.simConfig.panMass + p;
      const slides = curPanTotal >= reqPanTotal;
      const flim = ((curPanTotal / 1000) * 9.8).toFixed(2);
      box.innerHTML = `
        <svg viewBox="0 0 600 260" style="width:100%;background:#faf8f3;border-radius:16px;border:1px solid var(--border)">
          <rect x="40" y="160" width="445" height="20" fill="${s.color}" stroke="#334155" stroke-width="2"/>
          <rect x="${slides?275:110}" y="106" width="110" height="54" rx="6" fill="#d97706" stroke="#78350f" stroke-width="2.5" style="transition:all 0.35s;"/>
          <text x="${slides?330:165}" y="138" text-anchor="middle" font-family="monospace" font-size="13" font-weight="700" fill="#fff">${totalBlock} g</text>
          <line x1="${slides?385:220}" y1="133" x2="495" y2="133" stroke="#334155" stroke-width="2.5"/>
          <circle cx="495" cy="148" r="15" fill="#94a3b8" stroke="#334155" stroke-width="2"/>
          <line x1="510" y1="148" x2="510" y2="${slides?208:192}" stroke="#334155" stroke-width="2.5"/>
          <rect x="478" y="${slides?208:192}" width="64" height="32" rx="5" fill="#fde047" stroke="#92400e" stroke-width="2"/>
          <text x="510" y="${slides?229:213}" text-anchor="middle" font-family="monospace" font-size="12" font-weight="700">${curPanTotal} g</text>
          <text x="290" y="42" text-anchor="middle" font-family="monospace" font-size="16" font-weight="700" fill="${slides?'#16a34a':'#1e293b'}">${slides?`✓ BLOCK SLIDES! Limiting Friction ≈ ${flim} N`:`Stationary — need ~${Math.max(0, reqPanTotal-exp.simConfig.panMass)} g on pan`}</text>
        </svg>
        <div class="sim-controls">
          <div class="seg-btns">${exp.simConfig.surfaces.map((x,i)=>`<button class="seg-btn ${i===sIdx?'active':''}" onclick="window._frS(${i})">${esc(x.label)}</button>`).join('')}</div>
          <div class="seg-btns">${[0,200,400].map(x=>`<button class="seg-btn ${x===q?'active':''}" onclick="window._frQ(${x})">q = ${x} g</button>`).join('')}</div>
          <div class="ctrl-group"><label>Pan Mass p (${p} g)</label><input type="range" min="0" max="240" step="2" value="${p}" oninput="window._frP(this.value)"/></div>
        </div>
      `;
    };
    window._frS = i => { sIdx = i; p = 0; render(); };
    window._frQ = x => { q = x; p = 0; render(); };
    window._frP = v => { p = Number(v); render(); };
    render();
  }

  /* =====================================================================
     SIMULATION 26: ARCHIMEDES' PRINCIPLE (EXP 36 & 37)
     ===================================================================== */
  function simArchimedes(box, exp) {
    let liqIdx = 0, solIdx = 0, depth = 0;
    const render = () => {
      const l = exp.simConfig.liquids[liqIdx];
      const s = exp.simConfig.solids[solIdx];
      const wAir = +(s.massG / 1000 * 9.8).toFixed(2);
      const dispMl = +(s.volMl * (depth / 100)).toFixed(1);
      const buoy = +((dispMl / 1000) * l.density * 9.8).toFixed(2);
      const wApp = +(wAir - buoy).toFixed(2);
      box.innerHTML = `
        <svg viewBox="0 0 600 290" style="width:100%;max-height:290px;background:#faf8f3;border-radius:16px;border:1px solid var(--border)">
          <rect x="145" y="18" width="70" height="80" rx="8" fill="#e2e8f0" stroke="#334155" stroke-width="2.5"/>
          <text x="180" y="64" text-anchor="middle" font-family="monospace" font-size="14" font-weight="700" fill="#1d4ed8">${wApp} N</text>
          <rect x="105" y="138" width="150" height="125" rx="8" fill="#fff" stroke="#334155" stroke-width="3"/>
          <rect x="108" y="155" width="144" height="105" fill="${l.color}" fill-opacity="0.72"/>
          <line x1="255" y1="162" x2="325" y2="178" stroke="#334155" stroke-width="5"/>
          <line x1="180" y1="98" x2="180" y2="${110+depth*0.65}" stroke="#334155" stroke-width="2"/>
          <rect x="155" y="${110+depth*0.65}" width="50" height="48" rx="5" fill="#64748b" stroke="#0f172a" stroke-width="2"/>
          <rect x="330" y="160" width="66" height="105" rx="6" fill="#fff" stroke="#334155" stroke-width="2.5"/>
          <rect x="332" y="${262-dispMl*1.8}" width="62" height="${dispMl*1.8}" fill="${l.color}"/>
          <text x="415" y="218" font-family="monospace" font-size="14" font-weight="700" fill="#0369a1">${dispMl} mL displaced</text>
        </svg>
        <div class="sim-controls">
          ${exp.simConfig.liquids.length>1?`<div class="seg-btns">${exp.simConfig.liquids.map((x,i)=>`<button class="seg-btn ${i===liqIdx?'active':''}" onclick="window._arL(${i})">${esc(x.label)}</button>`).join('')}</div>`:''}
          ${exp.simConfig.solids.length>1?`<div class="seg-btns">${exp.simConfig.solids.map((x,i)=>`<button class="seg-btn ${i===solIdx?'active':''}" onclick="window._arS(${i})">${esc(x.label.split(':')[0])}</button>`).join('')}</div>`:''}
          <div class="ctrl-group"><label>Immersion Depth (${depth}%)</label><input type="range" min="0" max="100" value="${depth}" oninput="window._arD(this.value)"/></div>
        </div>
        <div class="readout-row">
          <div class="readout"><small>Weight in Air W₀</small><strong>${wAir} N</strong></div>
          <div class="readout"><small>Apparent Weight W₁</small><strong>${wApp} N</strong></div>
          <div class="readout"><small>Loss (W₀ − W₁)</small><strong>${buoy} N</strong></div>
          <div class="readout"><small>Displaced Weight Ww</small><strong>${buoy} N</strong></div>
        </div>
      `;
    };
    window._arL = i => { liqIdx = i; render(); };
    window._arS = i => { solIdx = i; render(); };
    window._arD = v => { depth = Number(v); render(); };
    render();
  }

  /* =====================================================================
     SIMULATION 27: SIMPLE PENDULUM (EXP 39, 40, 41)
     ===================================================================== */
  function simPendulum(box, exp) {
    const cfg = exp.simConfig;
    let lengthCm = cfg.fixedLengthCm || 100;
    let ampCm = cfg.fixedAmplitudeCm || 8;
    let bobIdx = 0;
    let running = false, tSim = 0, lastTs = 0;

    const getPeriod = () => {
      const L = lengthCm / 100;
      const theta = Math.asin(Math.min(0.45, ampCm / lengthCm));
      return 2 * Math.PI * Math.sqrt(L / 9.8) * (1 + (theta * theta) / 16);
    };

    const tick = (ts) => {
      if (!running) return;
      if (!lastTs) lastTs = ts;
      tSim += (ts - lastTs) / 1000;
      lastTs = ts;
      const T = getPeriod();
      const omega = (2 * Math.PI) / T;
      const thetaMax = Math.asin(Math.min(0.45, ampCm / lengthCm));
      const ang = thetaMax * Math.sin(omega * tSim);
      const pxLen = 110 + (lengthCm / 120) * 105;
      const bx = 260 + Math.sin(ang) * pxLen;
      const by = 46 + Math.cos(ang) * pxLen;
      const line = $('#pendLine'), bob = $('#pendBob'), clk = $('#pendClock'), osc = $('#pendOsc');
      if (line) { line.setAttribute('x2', bx); line.setAttribute('y2', by); }
      if (bob) { bob.setAttribute('cx', bx); bob.setAttribute('cy', by); }
      if (clk) clk.textContent = `${tSim.toFixed(2)} s`;
      if (osc) osc.textContent = `${Math.floor(tSim / T)} osc`;
      state.animId = requestAnimationFrame(tick);
    };

    const render = () => {
      const T = getPeriod();
      const thetaDeg = (Math.asin(Math.min(0.45, ampCm / lengthCm)) * 180 / Math.PI).toFixed(1);
      const bColor = cfg.bobs ? cfg.bobs[bobIdx].color : '#d4a64a';
      const pxLen = 110 + (lengthCm / 120) * 105;
      box.innerHTML = `
        <svg viewBox="0 0 520 295" style="width:100%;max-height:295px;background:#faf8f3;border-radius:16px;border:1px solid var(--border)">
          <rect x="190" y="28" width="140" height="18" rx="4" fill="#334155"/>
          <path d="M210,46 A50,50 0 0,0 310,46" fill="none" stroke="#94a3b8" stroke-width="2" stroke-dasharray="4 3"/>
          <line x1="260" y1="46" x2="260" y2="270" stroke="#cbd5e1" stroke-dasharray="4 4"/>
          <line id="pendLine" x1="260" y1="46" x2="260" y2="${46+pxLen}" stroke="#1e293b" stroke-width="2.5"/>
          <circle id="pendBob" cx="260" cy="${46+pxLen}" r="16" fill="${bColor}" stroke="#1e293b" stroke-width="2.5"/>
          <text x="260" y="284" text-anchor="middle" font-family="monospace" font-size="13" fill="#475569">L = ${lengthCm} cm · a = ${ampCm} cm · θ = ${thetaDeg}° · Theoretical T = ${T.toFixed(2)} s</text>
        </svg>
        <div class="sim-controls">
          ${cfg.mode==='amplitude'?`<div class="seg-btns">${cfg.amplitudesCm.map(a=>`<button class="seg-btn ${a===ampCm?'active':''}" onclick="window._pdA(${a})">${a} cm</button>`).join('')}</div>`:''}
          ${cfg.mode==='length'?`<div class="seg-btns">${cfg.lengthsCm.map(l=>`<button class="seg-btn ${l===lengthCm?'active':''}" onclick="window._pdL(${l})">${l} cm</button>`).join('')}</div>`:''}
          ${cfg.mode==='mass'?`<div class="seg-btns">${cfg.bobs.map((b,i)=>`<button class="seg-btn ${i===bobIdx?'active':''}" onclick="window._pdB(${i})">${b.massG} g</button>`).join('')}</div>`:''}
          <button class="btn-primary" style="padding:10px 18px;font-size:15px;" onclick="window._pdTog()">${running?'⏸ Pause':'▶ Start Swing & Stopwatch'}</button>
          <button class="btn-secondary" style="padding:9px 14px;font-size:14px;" onclick="window._pdRes()">Reset</button>
        </div>
        <div class="readout-row">
          <div class="readout"><small>Stop-watch</small><strong id="pendClock">${tSim.toFixed(2)} s</strong></div>
          <div class="readout"><small>Oscillations</small><strong id="pendOsc">0 osc</strong></div>
          <div class="readout"><small>Time for 10 osc</small><strong>${(T*10).toFixed(2)} s</strong></div>
          <div class="readout"><small>Period T</small><strong>${T.toFixed(2)} s</strong></div>
        </div>
      `;
    };
    window._pdA = a => { ampCm = a; tSim = 0; lastTs = 0; render(); };
    window._pdL = l => { lengthCm = l; tSim = 0; lastTs = 0; render(); };
    window._pdB = i => { bobIdx = i; tSim = 0; lastTs = 0; render(); };
    window._pdTog = () => { running = !running; lastTs = 0; render(); if (running) state.animId = requestAnimationFrame(tick); };
    window._pdRes = () => { running = false; stopAnimations(); tSim = 0; lastTs = 0; render(); };
    render();
  }

  /* =====================================================================
     SIMULATION 28: REALISTIC MANUAL-STOP WAVE PULSE (NO AUTO-STOP!)
     ===================================================================== */
  function simWavePulse(box, exp) {
    const trans = exp.simConfig.mode === 'transverse';
    let lIdx = 0, running = false, tSim = 0, lastTs = 0, feedback = '';
    const drawWave = () => {
      const cfg = exp.simConfig.lengths[lIdx];
      const dist = tSim * cfg.speed;
      const journeys = Math.floor(dist / cfg.l);
      let pos = (dist % cfg.l) / cfg.l;
      if (journeys % 2 === 1) pos = 1 - pos;
      // Natural slow damping — DOES NOT auto-stop at 4 journeys!
      const amp = Math.max(0.09, Math.exp(-journeys * 0.085));
      const px = 40 + pos * 500;
      const host = $('#waveHost');
      if (!host) return;
      if (trans) {
        const sign = journeys % 2 === 1 ? 1 : -1;
        host.innerHTML = `<path d="M40,120 L${Math.max(40,px-45)},120 Q${px},${120+sign*72*amp} ${Math.min(540,px+45)},120 L540,120" stroke="#1d4ed8" stroke-width="5" fill="none" stroke-linecap="round"/>`;
      } else {
        let coils = '';
        for (let i = 0; i <= 32; i++) {
          const base = 40 + (i / 32) * 500;
          const d = Math.abs(base - px);
          const shift = d < 46 ? ((base - px) / 46) * -15 * amp : 0;
          coils += `<ellipse cx="${base+shift}" cy="120" rx="8" ry="34" fill="none" stroke="#0f766e" stroke-width="3"/>`;
        }
        host.innerHTML = coils;
      }
      if ($('#wvT')) $('#wvT').textContent = `${tSim.toFixed(2)} s`;
      if ($('#wvN')) $('#wvN').textContent = `${journeys}`;
    };
    const tick = (ts) => {
      if (!running) return;
      if (!lastTs) lastTs = ts;
      tSim += (ts - lastTs) / 1000;
      lastTs = ts;
      drawWave();
      state.animId = requestAnimationFrame(tick);
    };
    const render = () => {
      const cfg = exp.simConfig.lengths[lIdx];
      box.innerHTML = `
        <svg viewBox="0 0 580 230" style="width:100%;background:#faf8f3;border-radius:16px;border:1px solid var(--border)">
          <rect x="24" y="68" width="16" height="104" rx="3" fill="#334155"/>
          <rect x="540" y="68" width="16" height="104" rx="3" fill="#334155"/>
          <g id="waveHost"></g>
          <text x="290" y="210" text-anchor="middle" font-family="monospace" font-size="12.5" fill="#475569">Length l = ${cfg.l} m · Watch carefully &amp; click STOP manually after 4 journeys!</text>
        </svg>
        <div class="sim-controls">
          <div class="seg-btns">${exp.simConfig.lengths.map((x,i)=>`<button class="seg-btn ${i===lIdx?'active':''}" onclick="window._wvL(${i})">l = ${x.l} m</button>`).join('')}</div>
          ${running
            ? `<button class="btn-primary" style="background:#be123c;padding:11px 22px;font-size:15.5px;" onclick="window._wvStop()">⏹ Stop Stopwatch (Manual)</button>`
            : `<button class="btn-primary" style="padding:11px 22px;font-size:15.5px;" onclick="window._wvGo()">▶ ${trans?'Jerk String &amp; Start Timer':'Compress &amp; Start Timer'}</button>`
          }
          <button class="btn-secondary" style="padding:9px 14px;" onclick="window._wvRes()">Reset</button>
        </div>
        <div class="readout-row">
          <div class="readout"><small>Your Timer (t)</small><strong id="wvT">${tSim.toFixed(2)} s</strong></div>
          <div class="readout"><small>Bounces / Journeys</small><strong id="wvN">${Math.floor(tSim*cfg.speed/cfg.l)}</strong></div>
          <div class="readout"><small>Target (n = 4)</small><strong>Manual Stop!</strong></div>
        </div>
        ${feedback ? `<div class="diag-box" style="margin-top:14px;">${feedback}</div>` : ''}
      `;
      drawWave();
    };
    window._wvL = i => { lIdx = i; running = false; stopAnimations(); tSim = 0; lastTs = 0; feedback = ''; render(); };
    window._wvGo = () => { running = true; feedback = ''; tSim = 0; lastTs = 0; render(); state.animId = requestAnimationFrame(tick); };
    window._wvStop = () => {
      running = false; stopAnimations();
      const cfg = exp.simConfig.lengths[lIdx];
      const ideal4 = 4 * cfg.l / cfg.speed;
      const dt = tSim - ideal4;
      const pct = Math.abs(dt / ideal4) * 100;
      const vUser = tSim > 0.1 ? (4 * cfg.l / tSim) : 0;
      const cls = pct <= 6 ? 'good' : pct <= 18 ? 'warn' : 'bad';
      feedback = `<div class="diag-row ${cls}"><span><strong>Your stop time:</strong> ${tSim.toFixed(2)} s · <strong>True 4-journey time:</strong> ${ideal4.toFixed(2)} s (${dt>=0?'+':''}${dt.toFixed(2)} s reaction error, <strong>${pct.toFixed(1)}%</strong>)<br/><small>${pct<=6?'🎯 Excellent stopwatch timing!':(dt>0?'You stopped slightly LATE — human reaction lag inflated t and lowered calculated speed v!':'You stopped slightly EARLY — make sure all 4 complete journeys finish before hitting stop!')}</small></span><strong>Your v = ${vUser.toFixed(2)} m/s</strong></div>`;
      state.simReadings[`t${lIdx+1}`] = +tSim.toFixed(2);
      state.simReadings[`l${lIdx+1}`] = cfg.l;
      playChime(pct<=6?840:520, 0.12);
      render();
    };
    window._wvRes = () => { running = false; stopAnimations(); tSim = 0; lastTs = 0; feedback = ''; render(); };
    render();
  }

  /* =====================================================================
     SIMULATION 29: REFLECTION OF SOUND (EXP 44)
     ===================================================================== */
  function simSoundReflection(box) {
    let angI = 35, angR = 50, lifted = false;
    const render = () => {
      const diff = Math.abs(angI - angR);
      const loudness = lifted ? Math.max(4, Math.round(18 - diff*0.3)) : Math.max(5, Math.round(100 * Math.exp(-(diff*diff)/120)));
      const radI = angI * Math.PI / 180, radR = angR * Math.PI / 180;
      const ix = 290 - Math.sin(radI)*185, iy = 55 + Math.cos(radI)*185;
      const rx = 290 + Math.sin(radR)*185, ry = 55 + Math.cos(radR)*185;
      box.innerHTML = `
        <svg viewBox="0 0 580 280" style="width:100%;max-height:280px;background:#faf8f3;border-radius:16px;border:1px solid var(--border)">
          <rect x="40" y="34" width="500" height="21" fill="#334155"/>
          <text x="290" y="25" text-anchor="middle" font-family="monospace" font-size="12" fill="#475569">Smooth Hard Reflecting Wall</text>
          <line x1="290" y1="55" x2="290" y2="255" stroke="#dc2626" stroke-width="2" stroke-dasharray="6 4"/>
          <text x="296" y="250" font-family="monospace" font-size="12" fill="#dc2626">Normal ON</text>
          <line x1="290" y1="55" x2="${ix}" y2="${iy}" stroke="#1d4ed8" stroke-width="18" stroke-linecap="round" opacity="0.8"/>
          <line x1="290" y1="55" x2="${rx}" y2="${ry}" stroke="${lifted?'#94a3b8':'#15803d'}" stroke-width="18" stroke-linecap="round" opacity="0.8"/>
          <text x="${ix}" y="${iy+22}" text-anchor="middle" font-family="monospace" font-size="12" font-weight="700" fill="#1d4ed8">⏰ Pipe PQ (∠i=${angI}°)</text>
          <text x="${rx}" y="${ry+22}" text-anchor="middle" font-family="monospace" font-size="12" font-weight="700" fill="${lifted?'#64748b':'#15803d'}">👂 Pipe RS (∠r=${angR}°${lifted?' · LIFTED':''})</text>
        </svg>
        <div class="sim-controls">
          <div class="ctrl-group"><label>Incident ∠i (${angI}°)</label><input type="range" min="15" max="65" value="${angI}" oninput="window._srI(this.value)"/></div>
          <div class="ctrl-group"><label>Receiver ∠r (${angR}°)</label><input type="range" min="15" max="65" value="${angR}" oninput="window._srR(this.value)"/></div>
          <button class="seg-btn ${lifted?'active':''}" onclick="window._srL()">${lifted?'↓ Lower End S to Table':'↑ Lift End S Vertically'}</button>
        </div>
        <div class="readout-row">
          <div class="readout"><small>Loudness Heard</small><strong style="color:${loudness>85?'#4ade80':'#fde047'}">${loudness}%</strong></div>
          <div class="readout"><small>|∠i − ∠r|</small><strong>${diff}°</strong></div>
          <div class="readout"><small>Law Status</small><strong>${lifted?'Out of Plane!':diff<=2?'✓ MAX SOUND (∠i=∠r)':'Sweep Pipe RS'}</strong></div>
        </div>
      `;
    };
    window._srI = v => { angI = Number(v); render(); };
    window._srR = v => { angR = Number(v); render(); };
    window._srL = () => { lifted = !lifted; render(); };
    render();
  }

  /* ---------- STAGE 4: OBSERVATIONS (Numeric + Auto-Uploaded Images + Qualitative) ---------- */
  function renderObserve(body, exp) {
    const obs = exp.observations || {};
    const hasNum = obs.numeric && obs.numeric.length > 0;
    const hasQual = obs.qualitative && obs.qualitative.length > 0;
    const hasImg = obs.captureImage;

    body.innerHTML = `
      <div class="stage-eyebrow">Stage 4 of 8 · Observations &amp; Calculations</div>
      <h1 class="stage-title">Record Your Lab Observations</h1>

      ${hasImg ? `
        <div class="card">
          <h3>Captured Lab Images (Auto-Uploaded)</h3>
          <p style="font-size:15.5px;color:var(--ink-soft);margin-top:-6px;">${esc(obs.imagePrompt || 'Images captured during your experiment appear here automatically.')}</p>
          ${state.capturedImages.length ? `
            <div class="uploaded-gallery">
              ${state.capturedImages.map(im => `<figure class="uploaded-card" style="margin:0;"><img src="${im.dataUrl}" alt="${esc(im.caption)}"/><figcaption>✓ ${esc(im.caption)}</figcaption></figure>`).join('')}
            </div>
          ` : `
            <div style="padding:20px;border:2px dashed var(--border-strong);border-radius:14px;background:var(--surface-soft);display:flex;justify-content:space-between;align-items:center;gap:14px;flex-wrap:wrap;">
              <span style="color:var(--ink-soft);font-weight:600;">No image captured yet — go back to Stage 3 and click "Capture Image", or upload a photo now.</span>
              <div style="display:flex;gap:8px;">
                <button class="btn-secondary" onclick="goStage(2)">← Capture in Lab</button>
                <label class="btn-secondary" style="cursor:pointer;">📁 Upload<input type="file" accept="image/*" hidden onchange="uploadExternalPhoto(this);setTimeout(()=>renderStage(),250)"/></label>
              </div>
            </div>
          `}
        </div>
      ` : ''}

      ${hasNum ? `
        <div class="card">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;margin-bottom:16px;">
            <h3 style="margin:0;">Numerical Readings (Type Your Values)</h3>
            <div style="display:flex;gap:8px;flex-wrap:wrap;">
              <button class="btn-primary" style="padding:8px 16px;font-size:14px;" onclick="diagnoseReadings()">🔍 Check &amp; Diagnose Errors</button>
              <button class="btn-secondary" style="padding:8px 14px;font-size:14px;" onclick="fillSampleNumbers()">Use Reference Readings</button>
            </div>
          </div>
          <div class="obs-grid">
            ${obs.numeric.map(n => `
              <div class="obs-field">
                <label>${esc(n.label)}</label>
                <div class="obs-input-row">
                  <input type="number" step="any" placeholder="${esc(n.placeholder || '')}" value="${esc(state.numericVals[n.id] ?? '')}" oninput="updateNumObs('${n.id}', this.value)" />
                  <span class="obs-unit">${esc(n.unit)}</span>
                </div>
              </div>
            `).join('')}
          </div>
          <div id="diagResultHost"></div>
          ${(obs.calculations && obs.calculations.length) ? `
            <h4 style="font-family:var(--font-mono);text-transform:uppercase;font-size:12.5px;color:var(--ink-muted);letter-spacing:0.08em;margin:22px 0 10px;">Live Auto-Calculated Values</h4>
            <div class="obs-grid" id="calcOutGrid"></div>
          ` : ''}
        </div>
      ` : ''}

      ${hasQual ? `
        <div class="card">
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:12px;margin-bottom:16px;">
            <h3 style="margin:0;">Qualitative / Table Observations</h3>
            <button class="btn-secondary" style="padding:8px 14px;font-size:14px;" onclick="revealProbableQual()">✨ Show Most Probable Observations</button>
          </div>
          ${obs.qualitative.map(q => {
            const val = state.qualVals[q.id] || '';
            const ok = val === q.answer;
            return `<div class="qual-row ${ok?'correct':''}">
              <strong style="font-size:16.5px;">${esc(q.label)}</strong>
              <select onchange="updateQualObs('${q.id}', this.value)">
                <option value="">— Select observation —</option>
                ${q.options.map(o => `<option value="${esc(o)}" ${val===o?'selected':''}>${esc(o)}</option>`).join('')}
              </select>
            </div>`;
          }).join('')}
        </div>
      ` : ''}

      <div class="stage-footer">
        <button class="btn-secondary" onclick="goStage(2)">← Back to Experiment</button>
        <button class="btn-primary" onclick="goStage(4)">View Conclusion &amp; Results →</button>
      </div>
    `;
    updateCalcGrid();
  }

  function updateCalcGrid() {
    const grid = $('#calcOutGrid');
    if (!grid || !state.exp) return;
    const vals = getCalcValues(state.exp);
    grid.innerHTML = (state.exp.observations?.calculations || []).map(c => `
      <div class="calc-box">
        <span style="font-weight:700;font-size:15px;">${esc(c.label)}</span>
        <strong>${vals[c.id] !== null && vals[c.id] !== undefined ? vals[c.id] : '—'} ${esc(c.unit)}</strong>
      </div>
    `).join('');
  }

  window.updateNumObs = function (id, val) {
    state.numericVals[id] = val;
    updateCalcGrid();
  };
  window.diagnoseReadings = function () {
    const host = $('#diagResultHost');
    if (!host || !state.exp) return;
    const nums = state.exp.observations?.numeric || [];
    const rows = nums.map(n => {
      const raw = state.numericVals[n.id];
      if (raw === undefined || raw === '') return `<div class="diag-row warn"><span><strong>${esc(n.label)}</strong>: Not entered yet — measure in Stage 3 and type your value!</span><span>—</span></div>`;
      const val = Number(raw);
      const ref = Number(n.sample);
      const err = ref ? Math.abs((val - ref) / ref) * 100 : Math.abs(val - ref) * 10;
      const cls = err <= 5 ? 'good' : err <= 15 ? 'warn' : 'bad';
      let hint = err <= 5 ? 'Accurate reading!' : (val > ref ? 'Higher than expected — check stopwatch lag, parallax, air bubbles, or zero error.' : 'Lower than expected — check if stopped early, partial immersion, or leakage.');
      return `<div class="diag-row ${cls}"><span><strong>${esc(n.label)}</strong>: You entered <code>${val} ${esc(n.unit)}</code> (Expected ≈ ${ref} ${esc(n.unit)})<br/><small>${hint}</small></span><strong>${err.toFixed(1)}% error</strong></div>`;
    }).join('');
    host.innerHTML = `<div class="diag-box"><strong style="font-family:var(--font-display);font-size:18px;display:block;margin-bottom:10px;">Accuracy &amp; Error Diagnosis</strong>${rows}</div>`;
    playChime(690, 0.1);
  };
  window.fillSampleNumbers = function () {
    (state.exp.observations?.numeric || []).forEach(n => {
      state.numericVals[n.id] = state.simReadings[n.id] !== undefined ? state.simReadings[n.id] : n.sample;
    });
    playChime(660, 0.08);
    toast('✓ Reference readings filled!');
    renderStage();
  };
  window.updateQualObs = function (id, val) {
    state.qualVals[id] = val;
    renderStage();
  };
  window.revealProbableQual = function () {
    (state.exp.observations?.qualitative || []).forEach(q => { state.qualVals[q.id] = q.answer; });
    playChime(784, 0.1);
    toast('✓ Most probable book observations filled!');
    renderStage();
  };

  /* ---------- STAGE 5: CONCLUSION ---------- */
  function renderConclusion(body, exp) {
    body.innerHTML = `
      <div class="stage-eyebrow">Stage 5 of 8 · Results &amp; Discussion</div>
      <h1 class="stage-title">Conclusion (as per NCERT Book)</h1>

      <div class="card prose-lg" style="border-left:6px solid var(--green);background:linear-gradient(135deg,#fff,#f0fdf4);">
        <h3>Verified Result</h3>
        ${(exp.results || []).map(r => `<p>${esc(interpolateResult(r, exp))}</p>`).join('')}
      </div>

      ${(exp.applications && exp.applications.length) ? `
        <div class="note-card app">
          <h3>Real-Life Applications</h3>
          <ul>${exp.applications.map(a => `<li>${esc(a)}</li>`).join('')}</ul>
        </div>
      ` : ''}

      <div class="stage-footer">
        <button class="btn-secondary" onclick="goStage(3)">← Back to Observations</button>
        <button class="btn-primary" onclick="goStage(5)">Precautions &amp; Teacher's Notes →</button>
      </div>
    `;
  }

  /* ---------- STAGE 6: PRECAUTIONS & TEACHER'S NOTES ---------- */
  function renderNotes(body, exp) {
    body.innerHTML = `
      <div class="stage-eyebrow">Stage 6 of 8 · Safety &amp; Educator Guidance</div>
      <h1 class="stage-title">Precautions, Errors &amp; Teacher's Notes</h1>

      <div class="note-grid">
        <div class="note-card prec">
          <h3>⚠ Precautions</h3>
          ${(exp.precautions && exp.precautions.length)
            ? `<ul>${exp.precautions.map(p => `<li>${esc(p)}</li>`).join('')}</ul>`
            : `<p style="font-size:17px;color:#78350f;">Follow general laboratory safety practices and handle charts, specimens, and microscopes gently.</p>`}
        </div>

        <div class="note-card teach">
          <h3>👩‍🏫 Note for the Teacher</h3>
          ${(exp.teacherNotes && exp.teacherNotes.length)
            ? `<ul>${exp.teacherNotes.map(n => `<li>${esc(n)}</li>`).join('')}</ul>`
            : `<p style="font-size:17px;color:#4c1d95;">No extra teacher note listed in the book for this experiment.</p>`}
        </div>

        ${(exp.sourcesOfError && exp.sourcesOfError.length) ? `
          <div class="note-card err">
            <h3>Sources of Error</h3>
            <ul>${exp.sourcesOfError.map(e => `<li>${esc(e)}</li>`).join('')}</ul>
          </div>
        ` : ''}
      </div>

      <div class="stage-footer">
        <button class="btn-secondary" onclick="goStage(4)">← Back to Conclusion</button>
        <button class="btn-primary" onclick="goStage(6)">Deep Exam Guide &amp; VVM Extras →</button>
      </div>
    `;
  }

  /* ---------- STAGE 7: DEEP EXAM GUIDE & VVM / OLYMPIAD EXTRAS ---------- */
  function renderExamGuide(body, exp) {
    const g = exp.examGuide || {
      topics: ['Core NCERT Principle', 'Exam Applications'],
      extraFormulas: exp.formulas || [],
      deepNotes: exp.theory || [],
      traps: exp.precautions || [],
      viva: []
    };
    body.innerHTML = `
      <div class="stage-eyebrow">Stage 7 of 8 · Beyond-the-Book Deep Study Guide</div>
      <h1 class="stage-title">Exam Guide, Hidden Formulas &amp; VVM Extras</h1>
      <p style="font-size:18.5px;color:var(--ink-soft);margin:0 0 22px;max-width:860px;">
        Everything related to this experiment that examiners ask — including <strong>beyond-the-book concepts &amp; previous-year VVM topics</strong> explained plainly right here so you don't need extra textbooks.
      </p>

      <div class="card">
        <h3>Key Related Topics Tested</h3>
        <div class="guide-pills">
          ${(g.topics || []).map(t => `<span class="guide-pill">${esc(t)}</span>`).join('')}
        </div>
        ${(g.extraFormulas && g.extraFormulas.length) ? `
          <div class="formula-grid">
            ${g.extraFormulas.map(f => `<div class="formula-box"><small>${esc(f.label)}</small><code>${fmtMath(f.expr)}</code></div>`).join('')}
          </div>
        ` : ''}
      </div>

      <div class="guide-deep">
        <h3>Clear Concept Guide (Read &amp; Understand Everything)</h3>
        ${(g.deepNotes || []).map(n => `<div class="guide-note">${fmtMath(n)}</div>`).join('')}
      </div>

      ${(g.traps && g.traps.length) ? `
        <div class="trap-card">
          <h3>⚡ Common Exam Traps &amp; Misconceptions</h3>
          <ul>${g.traps.map(t => `<li>${fmtMath(t)}</li>`).join('')}</ul>
        </div>
      ` : ''}

      ${(g.viva && g.viva.length) ? `
        <div class="card">
          <h3>🎯 Tricky Viva / Previous-Year Style Questions</h3>
          ${g.viva.map(v => `<div class="viva-item"><strong>Q: ${fmtMath(v.q)}</strong><p><strong>→</strong> ${fmtMath(v.a)}</p></div>`).join('')}
        </div>
      ` : ''}

      <div class="stage-footer">
        <button class="btn-secondary" onclick="goStage(5)">← Back to Precautions &amp; Notes</button>
        <button class="btn-primary" onclick="goStage(7)">All Book Questions →</button>
      </div>
    `;
  }

  /* ---------- STAGE 8: ALL QUESTIONS + OKAY RETURN TO DASHBOARD ---------- */
  function renderQuestions(body, exp) {
    const qs = exp.questions || [];
    body.innerHTML = `
      <div class="stage-eyebrow">Stage 8 of 8 · Complete Assessment (${qs.length} Questions)</div>
      <h1 class="stage-title">All In-Text &amp; End-of-Experiment Questions</h1>

      ${qs.map((q, i) => {
        const isMcq = q.type === 'mcq';
        const chosen = state.mcqAnswers[i];
        const revealed = state.revealedAnswers.has(i);
        return `
          <div class="q-card">
            <div class="q-head">
              <span class="q-tag ${q.source==='intext'?'intext':'end'}">${q.source==='intext'?'In-Text Question':'End Question'} · Q${i+1}</span>
              ${isMcq ? `<span class="q-tag mcq">MCQ</span>` : ''}
            </div>
            <p class="q-text">${fmtMath(q.q)}</p>

            ${isMcq ? `
              <div class="mcq-opts">
                ${q.options.map((opt, oi) => {
                  let cls = '';
                  if (chosen !== undefined) {
                    if (oi === q.correct) cls = 'right';
                    else if (oi === chosen) cls = 'wrong';
                  }
                  return `<button class="mcq-opt ${cls}" onclick="pickMcq(${i}, ${oi})">${esc(opt)}</button>`;
                }).join('')}
              </div>
            ` : `
              <textarea class="q-scratch" placeholder="Write your own answer here to practice before revealing the model answer..."></textarea>
            `}

            <button class="btn-secondary" style="padding:8px 16px;font-size:14px;" onclick="toggleAns(${i})">
              ${revealed ? 'Hide Model Answer' : 'Show Model Answer'}
            </button>
            <div class="q-ans ${revealed || chosen !== undefined ? 'show' : ''}">
              <strong>Answer:</strong> ${fmtMath(q.a)}
            </div>
          </div>
        `;
      }).join('')}

      <div class="card" style="text-align:center;background:linear-gradient(135deg,#f0fdf4,#fff);border:2px solid #86efac;">
        <h3 style="margin-bottom:8px;">Completed Experiment ${exp.id}?</h3>
        <p style="font-size:17px;color:var(--ink-soft);margin:0 0 20px;">Mark this experiment complete and return to the full dashboard.</p>
        <button class="btn-primary ready-glow" style="font-size:19px;padding:16px 38px;" onclick="finishExperiment()">
          ✓ Okay — Return to Dashboard
        </button>
      </div>

      <div class="stage-footer">
        <button class="btn-secondary" onclick="goStage(6)">← Back to Exam Guide</button>
      </div>
    `;
  }

  /* =====================================================================
     CLASS 10 INTERACTIVE SIMULATION ENGINES (All 56 Experiments!)
     ===================================================================== */
  function simStomata10(box, exp) {
    let type = 'dicot';
    const render = () => {
      const isD = type === 'dicot';
      box.innerHTML = `
        <svg id="stoSvg" viewBox="0 0 400 320" style="width:100%;max-height:300px;background:#ecfdf5;border-radius:16px;border:2px solid #86efac">
          ${[1,2,3].map(r=>[1,2].map(c=>`<rect x="${20+c*120-80}" y="${15+r*90-80}" width="110" height="78" rx="18" fill="#bbf7d0" stroke="#15803d" stroke-width="2"/>`).join('')).join('')}
          ${isD ? `
            <path d="M165,160 C165,105 198,105 198,160 C198,215 165,215 165,160 Z" fill="#16a34a" stroke="#14532d" stroke-width="3"/>
            <path d="M235,160 C235,105 202,105 202,160 C202,215 235,215 235,160 Z" fill="#16a34a" stroke="#14532d" stroke-width="3"/>
            <ellipse cx="200" cy="160" rx="8" ry="30" fill="#0f172a"/>
            <text x="200" y="295" text-anchor="middle" font-family="monospace" font-size="14" font-weight="700" fill="#14532d">DICOT: Kidney/Bean-shaped Guard Cells</text>
          ` : `
            <rect x="174" y="102" width="22" height="116" rx="11" fill="#16a34a" stroke="#14532d" stroke-width="3"/>
            <rect x="204" y="102" width="22" height="116" rx="11" fill="#16a34a" stroke="#14532d" stroke-width="3"/>
            <rect x="197" y="128" width="6" height="64" rx="3" fill="#0f172a"/>
            <text x="200" y="295" text-anchor="middle" font-family="monospace" font-size="14" font-weight="700" fill="#14532d">MONOCOT: Dumbbell-shaped Guard Cells</text>
          `}
        </svg>
        <div class="sim-controls">
          <div class="seg-btns">
            <button class="seg-btn ${isD?'active':''}" onclick="window._st10('dicot')">Dicot Leaf (Bean-shaped)</button>
            <button class="seg-btn ${!isD?'active':''}" onclick="window._st10('monocot')">Monocot Leaf (Dumbbell)</button>
          </div>
          <button class="btn-primary" style="padding:10px 18px;font-size:15px;" onclick="captureSvgElement(document.getElementById('stoSvg'), 'Stomata — ${type}')">📷 Capture Image</button>
        </div>
      `;
    };
    window._st10 = t => { type = t; render(); };
    render();
  }

  function simAsexual10(box) {
    let mode = 'amoeba', step = 1;
    const descs = {
      amoeba: ['Parent Amoeba with central nucleus', 'Nucleus elongates and divides (karyokinesis)', 'Cytoplasm pinches inward (cytokinesis)', 'Two identical daughter Amoebae separate!'],
      yeast: ['Parent yeast cell', 'Small bud bulge emerges at one end', 'Nucleus divides & migrates into bud', 'Chain of buds formed by budding!']
    };
    const render = () => {
      box.innerHTML = `
        <svg id="asxSvg" viewBox="0 0 460 240" style="width:100%;max-height:250px;background:#f8fafc;border-radius:16px;border:2px solid var(--border)">
          ${mode==='amoeba' ? (step<3
            ? `<ellipse cx="230" cy="120" rx="${55+step*22}" ry="48" fill="#bae6fd" stroke="#0369a1" stroke-width="3"/><circle cx="${230-step*12}" cy="120" r="14" fill="#1e3a8a"/>${step>=1?`<circle cx="${230+step*12}" cy="120" r="14" fill="#1e3a8a"/>`:''}`
            : `<ellipse cx="148" cy="120" rx="52" ry="44" fill="#bae6fd" stroke="#0369a1" stroke-width="3"/><circle cx="148" cy="120" r="13" fill="#1e3a8a"/><ellipse cx="312" cy="120" rx="52" ry="44" fill="#bae6fd" stroke="#0369a1" stroke-width="3"/><circle cx="312" cy="120" r="13" fill="#1e3a8a"/>`
          ) : `<circle cx="195" cy="130" r="52" fill="#fde68a" stroke="#b45309" stroke-width="3"/><circle cx="195" cy="130" r="14" fill="#78350f"/>${step>=1?`<circle cx="255" cy="100" r="${16+step*9}" fill="#fef08a" stroke="#b45309" stroke-width="3"/>`:''}${step>=3?`<circle cx="308" cy="80" r="22" fill="#fef9c3" stroke="#b45309" stroke-width="3"/>`:''}`}
          <text x="230" y="218" text-anchor="middle" font-family="monospace" font-size="13" font-weight="700" fill="#1e293b">${descs[mode][step]}</text>
        </svg>
        <div class="sim-controls">
          <div class="seg-btns">
            <button class="seg-btn ${mode==='amoeba'?'active':''}" onclick="window._axM('amoeba')">Binary Fission (Amoeba)</button>
            <button class="seg-btn ${mode==='yeast'?'active':''}" onclick="window._axM('yeast')">Budding (Yeast)</button>
          </div>
          <div class="ctrl-group"><label>Stage (${step+1}/4)</label><input type="range" min="0" max="3" value="${step}" oninput="window._axS(this.value)"/></div>
          <button class="btn-primary" style="padding:10px 18px;font-size:15px;" onclick="captureSvgElement(document.getElementById('asxSvg'), '${mode} stage ${step+1}')">📷 Capture</button>
        </div>
      `;
    };
    window._axM = m => { mode = m; step = 0; render(); };
    window._axS = v => { step = Number(v); render(); };
    render();
  }

  function simFlower10(box) {
    let part = 'all';
    const info = {
      all: 'Click any floral whorl button to highlight its reproductive role!',
      sepals: 'Calyx (Sepals): Green outer leaves protecting the unopened flower bud.',
      petals: 'Corolla (Petals): Brightly coloured & scented to attract insect pollinators.',
      stamen: 'Androecium (Stamen — Male): Filament + Anther producing pollen grains.',
      pistil: 'Gynoecium (Pistil/Carpel — Female): Stigma + Style + Ovary containing ovules (seeds!).'
    };
    const render = () => {
      const dim = k => (part==='all'||part===k) ? 1 : 0.25;
      box.innerHTML = `
        <svg id="flwSvg" viewBox="0 0 460 290" style="width:100%;max-height:290px;background:#fffef8;border-radius:16px;border:1px solid var(--border)">
          <line x1="230" y1="220" x2="230" y2="275" stroke="#15803d" stroke-width="10"/>
          <path d="M170,205 Q200,235 230,220 Q260,235 290,205" fill="#4ade80" stroke="#166534" stroke-width="3" opacity="${dim('sepals')}"/>
          <ellipse cx="145" cy="145" rx="68" ry="40" fill="#fb7185" transform="rotate(-28 145 145)" opacity="${dim('petals')}"/>
          <ellipse cx="315" cy="145" rx="68" ry="40" fill="#fb7185" transform="rotate(28 315 145)" opacity="${dim('petals')}"/>
          <g opacity="${dim('stamen')}"><line x1="190" y1="195" x2="165" y2="95" stroke="#ca8a04" stroke-width="4"/><ellipse cx="165" cy="90" rx="14" ry="8" fill="#eab308"/><line x1="270" y1="195" x2="295" y2="95" stroke="#ca8a04" stroke-width="4"/><ellipse cx="295" cy="90" rx="14" ry="8" fill="#eab308"/></g>
          <g opacity="${dim('pistil')}"><ellipse cx="230" cy="186" rx="28" ry="34" fill="#86efac" stroke="#15803d" stroke-width="3"/><rect x="223" y="96" width="14" height="62" fill="#4ade80" stroke="#15803d" stroke-width="2"/><ellipse cx="230" cy="92" rx="20" ry="9" fill="#16a34a"/><circle cx="222" cy="184" r="6" fill="#fff"/><circle cx="238" cy="184" r="6" fill="#fff"/><circle cx="230" cy="198" r="6" fill="#fff"/></g>
        </svg>
        <p style="font-size:17px;font-weight:600;color:var(--ink);margin:14px 0;">${info[part]}</p>
        <div class="sim-controls">
          ${['all','sepals','petals','stamen','pistil'].map(k=>`<button class="seg-btn ${part===k?'active':''}" onclick="window._flP('${k}')">${k.toUpperCase()}</button>`).join('')}
          <button class="btn-primary" style="padding:9px 16px;font-size:14px;" onclick="captureSvgElement(document.getElementById('flwSvg'), 'Flower L.S.')">📷 Capture</button>
        </div>
      `;
    };
    window._flP = k => { part = k; render(); };
    render();
  }

  function simPhScale10(box) {
    const samples = [
      { name: 'Dil. HCl', ph: 1.2, col: '#dc2626' }, { name: 'Lemon Juice', ph: 2.2, col: '#ef4444' },
      { name: 'Vinegar', ph: 3.0, col: '#f97316' }, { name: 'Tomato Juice', ph: 4.2, col: '#f59e0b' },
      { name: 'Distilled Water', ph: 7.0, col: '#22c55e' }, { name: 'Baking Soda', ph: 8.5, col: '#06b6d4' },
      { name: 'Milk of Magnesia', ph: 10.2, col: '#3b82f6' }, { name: 'Dil. NaOH', ph: 13.5, col: '#6d28d9' }
    ];
    let idx = 1;
    const render = () => {
      const s = samples[idx];
      const nature = s.ph < 6.8 ? 'ACIDIC' : s.ph > 7.2 ? 'BASIC (ALKALINE)' : 'NEUTRAL';
      box.innerHTML = `
        <div style="display:flex;height:36px;border-radius:10px;overflow:hidden;margin-bottom:18px;border:1px solid var(--border);">
          ${['#b91c1c','#dc2626','#ef4444','#f97316','#f59e0b','#eab308','#84cc16','#22c55e','#14b8a6','#06b6d4','#0ea5e9','#3b82f6','#6366f1','#7c3aed'].map((c,i)=>`<div style="flex:1;background:${c};display:grid;place-items:center;color:#fff;font-family:monospace;font-size:12px;font-weight:700;">${i+1}</div>`).join('')}
        </div>
        <div style="text-align:center;padding:28px;border-radius:18px;background:var(--surface-soft);border:2px solid var(--border);">
          <div style="width:60px;height:140px;margin:0 auto 14px;border-radius:10px;background:linear-gradient(180deg,#fef9c3 40%, ${s.col} 42%);border:3px solid #334155;"></div>
          <h3 style="font-family:var(--font-display);font-size:28px;margin:0;">${esc(s.name)} → pH ${s.ph}</h3>
          <p style="font-family:var(--font-mono);font-size:16px;font-weight:700;color:${s.col};margin:6px 0 0;">${nature}</p>
        </div>
        <div class="sim-controls"><div class="seg-btns">${samples.map((x,i)=>`<button class="seg-btn ${i===idx?'active':''}" onclick="window._phI(${i})">${esc(x.name)}</button>`).join('')}</div></div>
      `;
    };
    window._phI = i => { idx = i; render(); };
    render();
  }

  function lerpHex(c1, c2, t) {
    const p = h => [parseInt(h.slice(1,3),16), parseInt(h.slice(3,5),16), parseInt(h.slice(5,7),16)];
    const a = p(c1), b = p(c2);
    const m = (i) => Math.round(a[i] + (b[i] - a[i]) * Math.max(0, Math.min(1, t)));
    return `rgb(${m(0)},${m(1)},${m(2)})`;
  }

  function simChem10(box, exp) {
    const id = exp.id;
    const isSoap = [20, 21, 22].includes(id);
    const isThermo = id === 3;
    const isHeat = [2, 10, 14, 15, 18, 19].includes(id);
    const isMetal = [1, 11, 12, 13].includes(id);
    const palettes = {
      1: { before: '#2563eb', after: '#86efac', ppt: '#b45309', gas: false, label: 'Fe + CuSO₄(blue) → FeSO₄(pale green) + reddish-brown Cu on nail!' },
      2: { before: '#e2e8f0', after: '#f8fafc', ppt: '#cbd5e1', gas: true, label: 'Clear Na₂SO₄ + BaCl₂ → Thick WHITE BaSO₄↓ precipitate!' },
      3: { before: '#dbeafe', after: '#fca5a5', ppt: '', gas: false, label: 'Exothermic CaO+H₂O (+ΔT) vs Endothermic NH₄Cl+H₂O (−ΔT)!' },
      4: { before: '#f8fafc', after: '#e0f2fe', ppt: '', gas: true, label: 'HCl + Zn/Na₂CO₃ → Rapid H₂/CO₂ bubbles + indicator shift!' },
      5: { before: '#ec4899', after: '#f8fafc', ppt: '', gas: false, label: 'NaOH + phenolphthalein (pink) → colourless on adding HCl!' },
      8: { before: '#fef08a', after: '#f8fafc', ppt: '#fde68a', gas: true, label: 'Bleaching powder releases Cl₂ — bleaches moist litmus white!' },
      9: { before: '#e0f2fe', after: '#fbcfe8', ppt: '', gas: true, label: 'Na₂CO₃ vs NaHCO₃: brisk CO₂ effervescence & alkalinity test!' },
      10: { before: '#2563eb', after: '#f1f5f9', ppt: '', gas: false, label: 'Blue CuSO₄·5H₂O → White anhydrous CuSO₄ + water droplets!' },
      11: { before: '#3b82f6', after: '#cbd5e1', ppt: '#b45309', gas: true, label: 'Higher reactivity metal displaces lower metal (Mg>Al>Zn>Fe>Cu)!' },
      12: { before: '#e0f2fe', after: '#bae6fd', ppt: '', gas: true, label: 'Metal + Water → Bubbles rate rises with reactivity & heat!' },
      13: { before: '#f1f5f9', after: '#dcfce7', ppt: '', gas: true, label: 'Metal + Dil. Acid → H₂ gas pops near burning splint!' },
      14: { before: '#fb923c', after: '#22c55e', ppt: '', gas: true, label: 'SO₂ turns orange K₂Cr₂O₇ paper bright GREEN!' },
      15: { before: '#f1f5f9', after: '#ffffff', ppt: '#e2e8f0', gas: true, label: 'CO₂ gas turns clear lime water Ca(OH)₂ MILKY (CaCO₃↓)!' },
      17: { before: '#f8fafc', after: '#fef3c7', ppt: '', gas: true, label: 'Ethanoic acid: vinegar smell, turns blue litmus red, CO₂ fizz!' },
      18: { before: '#fef3c7', after: '#fed7aa', ppt: '', gas: true, label: 'CH₃COOH + C₂H₅OH (+H₂SO₄) → Sweet fruity ESTER layer!' },
      19: { before: '#c084fc', after: '#f8fafc', ppt: '', gas: false, label: 'Alk. KMnO₄ (purple) decolourises as ethanol oxidises to acid!' },
      20: { before: '#fef08a', after: '#f8fafc', ppt: '#fffbeb', gas: false, label: 'Oil + NaOH (heat) → Soap cake precipitated by NaCl (salting out)!' },
      21: { before: '#e0f2fe', after: '#dbeafe', ppt: '', gas: false, label: 'Shaking compares foam/lather column height across soap samples!' },
      22: { before: '#e0f2fe', after: '#f1f5f9', ppt: '#e2e8f0', gas: false, label: 'Soft water → rich lather | Hard water → white curdy Ca²⁺/Mg²⁺ scum!' }
    };
    const p = palettes[id] || { before: '#bae6fd', after: '#86efac', ppt: '#fef08a', gas: true, label: (exp.results || [exp.aim])[0] };
    let progress = 0, mode = 0; // mode used for exo/endo or metal choice
    const metals = [{n:'Mg',rate:10,col:'#cbd5e1'},{n:'Zn',rate:6,col:'#94a3b8'},{n:'Fe',rate:3.5,col:'#64748b'},{n:'Cu',rate:0,col:'#b45309'}];
    const render = () => {
      const t = progress / 100;
      const col = lerpHex(p.before, p.after, t);
      let svgBody = '';
      if (isSoap) {
        const foamL = Math.round(t * (id === 22 ? 66 : 58));
        const foamR = Math.round(t * (id === 22 ? 12 : 34));
        svgBody = `
          <rect x="0" y="218" width="560" height="42" fill="#d6cab8"/>
          <g transform="translate(155,22)">
            <rect x="0" y="0" width="58" height="156" rx="28" fill="#f8fafc" stroke="#334155" stroke-width="3"/>
            <rect x="4" y="80" width="50" height="72" rx="24" fill="#7dd3fc" fill-opacity="0.72"/>
            ${foamL>2?`<rect x="4" y="${80-foamL}" width="50" height="${foamL}" rx="12" fill="#fff" stroke="#cbd5e1" stroke-width="1.5"/>`:''}
            <text x="29" y="176" text-anchor="middle" font-family="monospace" font-size="11.5" font-weight="700">${id===22?'Soft Water':'Soap A'}</text>
            <text x="29" y="190" text-anchor="middle" font-family="monospace" font-size="10" fill="#15803d">${foamL} mm foam</text>
          </g>
          <g transform="translate(345,22)">
            <rect x="0" y="0" width="58" height="156" rx="28" fill="#f8fafc" stroke="#334155" stroke-width="3"/>
            <rect x="4" y="80" width="50" height="72" rx="24" fill="${id===22?'#cbd5e1':'#93c5fd'}" fill-opacity="0.75"/>
            ${foamR>2?`<rect x="4" y="${80-foamR}" width="50" height="${foamR}" rx="10" fill="${id===22?'#f1f5f9':'#fff'}" stroke="#94a3b8" stroke-width="1.5"/>`:''}
            ${id===22 && t>0.3 ? `<rect x="6" y="132" width="46" height="18" rx="8" fill="#e2e8f0" stroke="#94a3b8"/>` : ''}
            <text x="29" y="176" text-anchor="middle" font-family="monospace" font-size="11.5" font-weight="700">${id===22?'Hard Water':'Soap B'}</text>
            <text x="29" y="190" text-anchor="middle" font-family="monospace" font-size="10" fill="#be123c">${id===22?'Curdy scum!':foamR+' mm foam'}</text>
          </g>
          <text x="280" y="246" text-anchor="middle" font-family="monospace" font-size="11.5" font-weight="700" fill="#0f172a">${t>0.4?esc(p.label.slice(0,72)):'Shake test tubes (drag slider) to compare lather & scum!'}</text>`;
      } else if (isThermo) {
        const exo = mode === 0;
        const temp = exo ? +(25 + t * 19).toFixed(1) : +(25 - t * 11).toFixed(1);
        const hCol = exo ? 46 + t * 72 : 46 - t * 28;
        const liqCol = exo ? lerpHex('#dbeafe', '#fecaca', t) : lerpHex('#dbeafe', '#a5f3fc', t);
        svgBody = `
          <rect x="0" y="214" width="560" height="46" fill="#d6cab8"/>
          <path d="M185,84 L185,204 Q185,212 195,212 L365,212 Q375,212 375,204 L375,84 Z" fill="${liqCol}" stroke="#334155" stroke-width="3.5"/>
          <rect x="272" y="26" width="16" height="156" rx="8" fill="#fff" stroke="#334155" stroke-width="2.5"/>
          <rect x="276" y="${174-hCol}" width="8" height="${hCol}" fill="#dc2626"/>
          <circle cx="280" cy="182" r="13" fill="#dc2626"/>
          <rect x="395" y="72" width="132" height="58" rx="12" fill="#0f172a"/>
          <text x="461" y="95" text-anchor="middle" font-family="monospace" font-size="10.5" fill="#94a3b8">${exo?'EXOTHERMIC':'ENDOTHERMIC'}</text>
          <text x="461" y="120" text-anchor="middle" font-family="monospace" font-size="22" font-weight="700" fill="${exo?'#f87171':'#38bdf8'}">${temp} °C</text>
          <text x="280" y="246" text-anchor="middle" font-family="monospace" font-size="12" font-weight="700" fill="#0f172a">${exo?'CaO + H₂O releases heat (ΔT = +'+ (temp-25).toFixed(1) +' °C)':'NH₄Cl + H₂O absorbs heat (ΔT = '+ (temp-25).toFixed(1) +' °C)'}</text>`;
      } else if (isHeat) {
        const flameH = t > 0.05 ? 18 + t * 24 : 0;
        svgBody = `
          <rect x="0" y="214" width="560" height="46" fill="#d6cab8"/>
          <rect x="135" y="168" width="24" height="46" fill="#475569"/>
          ${flameH?`<path d="M147,${168-flameH} Q135,${160-flameH/2} 147,168 Q159,${160-flameH/2} 147,${168-flameH}" fill="#f97316"/>`:''}
          <g transform="translate(152,112) rotate(-24)">
            <rect x="0" y="0" width="132" height="36" rx="18" fill="${col}" stroke="#334155" stroke-width="3"/>
            ${id===10 && t>0.3?`<circle cx="96" cy="10" r="3.5" fill="#38bdf8"/><circle cx="110" cy="18" r="3" fill="#38bdf8"/><circle cx="102" cy="24" r="3.2" fill="#38bdf8"/>`:''}
          </g>
          <path d="M268,72 L352,72 L352,172" fill="none" stroke="#64748b" stroke-width="5" stroke-linecap="round"/>
          <rect x="330" y="114" width="44" height="98" rx="18" fill="${id===14?lerpHex('#fb923c','#22c55e',t):id===15?lerpHex('#e0f2fe','#ffffff',t):'#e0f2fe'}" stroke="#334155" stroke-width="3"/>
          ${p.gas && t>0.18 ? [0,1,2,3].map(i=>`<circle cx="${345+(i%2)*14}" cy="${182-i*14-t*14}" r="4" fill="#fff" opacity="0.85"/>`).join('') : ''}
          <text x="280" y="246" text-anchor="middle" font-family="monospace" font-size="11.5" font-weight="700" fill="#0f172a">${t>0.35?esc(p.label.slice(0,74)):'Apply heat & watch gas / colour / droplet formation!'}</text>`;
      } else {
        const met = metals[mode] || metals[2];
        const bubCount = isMetal ? Math.round(t * met.rate * 1.4) : (p.gas ? Math.round(t * 7) : 0);
        svgBody = `
          <rect x="0" y="214" width="560" height="46" fill="#d6cab8"/>
          <rect x="195" y="64" width="170" height="148" rx="14" fill="#fff" stroke="#334155" stroke-width="3.5"/>
          <rect x="198" y="96" width="164" height="113" rx="10" fill="${col}" fill-opacity="0.84"/>
          ${isMetal ? (id===1
            ? `<rect x="272" y="42" width="16" height="54" rx="4" fill="#64748b" stroke="#1e293b" stroke-width="2"/><rect x="272" y="96" width="16" height="94" rx="3" fill="${lerpHex('#64748b','#b45309',t)}" stroke="#1e293b" stroke-width="2"/>`
            : `<rect x="272" y="42" width="16" height="148" rx="4" fill="${met.col}" stroke="#1e293b" stroke-width="2"/>`) : `<path d="M276,20 L284,20 L282,52 L278,52 Z" fill="#475569"/>${t>0.05 && t<0.95?`<circle cx="280" cy="${60+(progress%35)}" r="4.5" fill="${p.after}"/>`:''}`}
          ${p.ppt && t>0.3 ? `<rect x="204" y="${204-t*22}" width="152" height="${t*22}" rx="6" fill="${p.ppt}" opacity="0.9"/>` : ''}
          ${Array.from({length:bubCount},(_,i)=>`<circle cx="${220+(i*27)%115}" cy="${192-((i*19+progress*0.7)%85)}" r="${3.5+(i%2)}" fill="#fff" opacity="0.88"/>`).join('')}
          <text x="280" y="246" text-anchor="middle" font-family="monospace" font-size="11.5" font-weight="700" fill="#0f172a">${t>0.35?esc(p.label.slice(0,74)):'Mix reagent (slide forward) to observe live colour & gas changes!'}</text>`;
      }
      box.innerHTML = `
        <svg id="chem10Svg" viewBox="0 0 560 260" style="width:100%;max-height:270px;background:#f8fafc;border-radius:16px;border:2px solid var(--border)">${svgBody}</svg>
        <div class="sim-controls">
          ${isThermo ? `<div class="chem-tube-tabs"><button class="chem-tube-tab ${mode===0?'active':''}" onclick="window._c10M(0)">🔥 Exothermic (NaOH/CaO)</button><button class="chem-tube-tab ${mode===1?'active':''}" onclick="window._c10M(1)">❄️ Endothermic (NH₄Cl)</button></div>` : ''}
          ${isMetal && id !== 1 ? `<div class="chem-tube-tabs">${metals.map((m,i)=>`<button class="chem-tube-tab ${mode===i?'active':''}" onclick="window._c10M(${i})">${m.n}</button>`).join('')}</div>` : ''}
          <div class="ctrl-group"><label>${isSoap?'Shaking Intensity':isHeat?'Heating Progress':'Reaction Progress'} (${progress}%)</label><input type="range" min="0" max="100" value="${progress}" oninput="window._c10P(this.value)"/></div>
          <button class="btn-primary" style="padding:10px 18px;font-size:15px;" onclick="window._c10P(${progress>55?0:100})">${progress>55?'↺ Reset Bench':'▶ Run Reaction'}</button>
          <button class="btn-secondary" style="padding:10px 16px;font-size:14px;" onclick="captureSvgElement(document.getElementById('chem10Svg'), '${esc(exp.shortTitle)}')">📷 Capture</button>
        </div>
      `;
    };
    window._c10P = v => { progress = Number(v); playChime(progress>55?740:480, 0.06); render(); };
    window._c10M = m => { mode = m; progress = Math.max(progress, 70); render(); };
    render();
  }

  /* =====================================================================
     COMPLETE BESPOKE MATHEMATICS LAB ENGINE — ZERO GENERIC BAR CHARTS!
     Handles ALL 66 Class 9 & Class 10 NCERT Maths Activities accurately
     ===================================================================== */
  function getMathControls(mode) {
    const map = {
      spiral:          { l1: 'Spiral Steps (n)', min1: 1, max1: 10, d1: 6, l2: 'Zoom Scale', min2: 1, max2: 10, d2: 5 },
      numberline_sqrt: { l1: 'Choose √n', min1: 1, max1: 5, d1: 2 },
      id_apb2:         { l1: 'Side a', min1: 2, max1: 7, d1: 5, l2: 'Side b', min2: 1, max2: 4, d2: 2 },
      id_amb2:         { l1: 'Side a', min1: 4, max1: 8, d1: 6, l2: 'Side b', min2: 1, max2: 3, d2: 2 },
      id_a2mb2:        { l1: 'Cut Side b', min1: 2, max1: 8, d1: 4, l2: 'Rearrange %', min2: 0, max2: 10, d2: 10 },
      id_abc2:         { l1: 'Side a', min1: 2, max1: 6, d1: 4, l2: 'Side b', min2: 1, max2: 5, d2: 3 },
      id_cubic:        { l1: 'Side a', min1: 2, max1: 6, d1: 4, l2: 'Side b', min2: 1, max2: 3, d2: 2 },
      coords:          { l1: 'Abscissa (x)', min1: -5, max1: 5, d1: 3, l2: 'Ordinate (y)', min2: -4, max2: 4, d2: 2 },
      coords_pic:      { l1: 'Plot Step', min1: 1, max1: 9, d1: 9, l2: 'Shift X', min2: -2, max2: 2, d2: 0 },
      voa:             { l1: 'Tilt Angle θ', min1: 20, max1: 155, d1: 55 },
      parallel_trans:  { l1: 'Transversal ∠', min1: 42, max1: 135, d1: 68 },
      tri_sum:         { l1: 'Base ∠A (°)', min1: 30, max1: 85, d1: 60, l2: 'Base ∠B (°)', min2: 30, max2: 75, d2: 55 },
      ext_angle:       { l1: 'Interior ∠A (°)', min1: 30, max1: 75, d1: 52, l2: 'Interior ∠B (°)', min2: 30, max2: 75, d2: 58 },
      quad_sum:        { l1: 'Vertex D Shift', min1: 1, max1: 10, d1: 5 },
      para_same_base:  { l1: 'Shear Top Edge', min1: 1, max1: 10, d1: 7 },
      para_diag:       { l1: 'Slant Angle', min1: 1, max1: 10, d1: 6 },
      tri_same_base:   { l1: 'Slide Apex C', min1: 1, max1: 10, d1: 5 },
      tri_para_ratio:  { l1: 'Slide Apex C', min1: 1, max1: 10, d1: 6 },
      centre_angle:    { l1: 'Arc Angle (°)', min1: 50, max1: 150, d1: 100, l2: 'Point C Pos', min2: 1, max2: 9, d2: 5 },
      same_segment:    { l1: 'Arc Angle (°)', min1: 50, max1: 140, d1: 96, l2: 'Move ∠C & ∠D', min2: 1, max2: 9, d2: 5 },
      cyclic_quad:     { l1: 'Move Vertex A', min1: 1, max1: 9, d1: 5, l2: 'Move Vertex C', min2: 1, max2: 9, d2: 5 },
      circle_area:     { l1: 'No. of Sectors', min1: 3, max1: 12, d1: 6 },
      cube_sa:         { l1: 'Edge a', min1: 2, max1: 8, d1: 5 },
      cuboid_sa:       { l1: 'Length l', min1: 3, max1: 8, d1: 5, l2: 'Breadth b', min2: 2, max2: 6, d2: 3 },
      sector_cone:     { l1: 'Sector Angle θ (°)', min1: 60, max1: 300, d1: 180, l2: 'Radius R (cm)', min2: 6, max2: 14, d2: 10 },
      cyl_cone_vol:    { l1: 'Cone Pours (0–3)', min1: 0, max1: 3, d1: 2 },
      cyl_csa:         { l1: 'Unroll %', min1: 0, max1: 10, d1: 10, l2: 'Height h', min2: 3, max2: 9, d2: 6 },
      sphere_sa:       { l1: 'Radius r (cm)', min1: 2, max1: 8, d1: 5 },
      histogram:       { l1: 'Mode (≤5 Equal, >5 Unequal)', min1: 1, max1: 10, d1: 3 },
      euclid_hcf:      { l1: 'Length a', min1: 24, max1: 60, d1: 48, l2: 'Width b', min2: 10, max2: 36, d2: 18 },
      parabola:        { l1: 'Coeff a (×0.2)', min1: -5, max1: 5, d1: 3, l2: 'Shift c', min2: -6, max2: 4, d2: -3 },
      quad_solve:      { l1: 'Coeff b', min1: -4, max1: 4, d1: -2, l2: 'Constant c', min2: -6, max2: 4, d2: -3 },
      linear_pair:     { l1: 'Case (0 Int / 1 Coin / 2 Par)', min1: 0, max1: 2, d1: 0 },
      ap_identify:     { l1: 'Mode (≤5 AP, >5 Not AP)', min1: 1, max1: 10, d1: 3, l2: 'Common Diff d', min2: 1, max2: 5, d2: 3 },
      sum_nat:         { l1: 'Terms n', min1: 2, max1: 8, d1: 5 },
      sum_odd:         { l1: 'Terms n', min1: 2, max1: 7, d1: 5 },
      sum_even:        { l1: 'Terms n', min1: 2, max1: 6, d1: 4 },
      sum_squares:     { l1: 'Terms n', min1: 2, max1: 5, d1: 4 },
      dist_formula:    { l1: 'Point B x₂', min1: 2, max1: 9, d1: 7, l2: 'Point B y₂', min2: 1, max2: 6, d2: 5 },
      section_formula: { l1: 'Ratio m', min1: 1, max1: 9, d1: 3, l2: 'Ratio n', min2: 1, max2: 9, d2: 2 },
      tri_area_coord:  { l1: 'Vertex C x₃', min1: 1, max1: 8, d1: 4, l2: 'Vertex C y₃', min2: 1, max2: 6, d2: 5 },
      bpt:             { l1: 'Cut Ratio AD/AB', min1: 2, max1: 8, d1: 5 },
      similar_shapes:  { l1: 'Scale Factor k (×0.2)', min1: 3, max1: 9, d1: 7 },
      similar_squares: { l1: 'Scale Factor k (×0.2)', min1: 3, max1: 9, d1: 6 },
      sim_area_ratio:  { l1: 'Scale Factor k (×0.2)', min1: 3, max1: 9, d1: 7 },
      sim_quad:        { l1: 'Scale Factor k (×0.2)', min1: 3, max1: 9, d1: 7 },
      pythagoras:      { l1: 'Leg a', min1: 2, max1: 5, d1: 3, l2: 'Leg b', min2: 2, max2: 5, d2: 4 },
      tangent_perp:    { l1: 'Point P Angle (°)', min1: 0, max1: 10, d1: 5, l2: 'Distance OP', min2: 10, max2: 18, d2: 14 },
      tangent_count:   { l1: 'Distance OP', min1: 3, max1: 18, d1: 14 },
      tangent_equal:   { l1: 'Distance OP', min1: 10, max1: 20, d1: 14 },
      clinometer:      { l1: 'Elevation ∠θ (°)', min1: 15, max1: 65, d1: 42, l2: 'Distance d (m)', min2: 10, max2: 35, d2: 20 },
      circle_area_10:  { l1: 'Slices', min1: 3, max1: 12, d1: 8 },
      frustum:         { l1: 'Top Radius r', min1: 2, max1: 6, d1: 3, l2: 'Height h', min2: 4, max2: 10, d2: 7 },
      ogive_less:      { l1: 'Inspect Percentile %', min1: 10, max1: 90, d1: 50 },
      ogive_more:      { l1: 'Inspect Percentile %', min1: 10, max1: 90, d1: 50 },
    };
    return map[mode] || { l1: 'Value A', min1: 1, max1: 10, d1: 5 };
  }

  function diePipsSvg(cx, cy, size, val, fill = '#0f172a') {
    const r = size * 0.088, d = size * 0.255;
    const pos = {
      1: [[0,0]],
      2: [[-d,-d],[d,d]],
      3: [[-d,-d],[0,0],[d,d]],
      4: [[-d,-d],[d,-d],[-d,d],[d,d]],
      5: [[-d,-d],[d,-d],[0,0],[-d,d],[d,d]],
      6: [[-d,-d],[d,-d],[-d,0],[d,0],[-d,d],[d,d]]
    }[val] || [[0,0]];
    return `<rect x="${cx-size/2}" y="${cy-size/2}" width="${size}" height="${size}" rx="${size*0.18}" fill="#ffffff" stroke="#1e293b" stroke-width="3"/>
      <rect x="${cx-size/2+4}" y="${cy-size/2+4}" width="${size-8}" height="${size-8}" rx="${size*0.14}" fill="#f8fafc" stroke="#e2e8f0" stroke-width="1"/>
      ${pos.map(([dx,dy])=>`<circle cx="${cx+dx}" cy="${cy+dy}" r="${r}" fill="${val===1?'#be123c':fill}"/>`).join('')}`;
  }

  function buildMathSvg(mode, p1, p2, exp, extra) {
    const cx = 270, cy = 140;
    const tLow = ((exp?.shortTitle || '') + ' ' + (exp?.aim || '')).toLowerCase();
    switch (mode) {
      case 'spiral': {
        const n = Math.max(1, Math.min(10, Math.round(p1)));
        const u = 24 + (p2 || 5) * 1.15;
        let svg = '', ox = 250, oy = 148, ang = 0, px = ox + u, py = oy;
        svg += `<line x1="${ox}" y1="${oy}" x2="${px}" y2="${py}" stroke="#1e293b" stroke-width="2.8"/>`;
        svg += `<circle cx="${ox}" cy="${oy}" r="3.5" fill="#1e293b"/><text x="${ox-13}" y="${oy+14}" font-family="monospace" font-size="11" font-weight="700">A</text><text x="${px+6}" y="${py+14}" font-family="monospace" font-size="11" font-weight="700">B</text>`;
        const lbs = ['C','D','E','F','G','H','I','J','K','L'];
        for (let i = 1; i <= n; i++) {
          ang += Math.atan(1 / Math.sqrt(i));
          const r = u * Math.sqrt(i + 1);
          const nx = ox + Math.cos(-ang) * r, ny = oy + Math.sin(-ang) * r;
          const dx = (ox - px) / Math.hypot(ox - px, oy - py) * 6, dy = (oy - py) / Math.hypot(ox - px, oy - py) * 6;
          const lx = (nx - px) / Math.hypot(nx - px, ny - py) * 6, ly = (ny - py) / Math.hypot(nx - px, ny - py) * 6;
          const shade = i % 2 === 0 ? 'rgba(59,130,246,0.10)' : 'rgba(15,118,110,0.10)';
          svg += `<polygon points="${ox},${oy} ${px},${py} ${nx},${ny}" fill="${shade}"/>`;
          svg += `<polyline points="${px+dx},${py+dy} ${px+dx+lx},${py+dy+ly} ${px+lx},${py+ly}" fill="none" stroke="#d97706" stroke-width="1.3"/>`;
          svg += `<line x1="${px}" y1="${py}" x2="${nx}" y2="${ny}" stroke="#0f766e" stroke-width="2.2"/>`;
          svg += `<line x1="${ox}" y1="${oy}" x2="${nx}" y2="${ny}" stroke="#1d4ed8" stroke-width="2.1"/>`;
          svg += `<circle cx="${nx}" cy="${ny}" r="2.8" fill="#1d4ed8"/>`;
          svg += `<text x="${nx+Math.cos(-ang)*12}" y="${ny+Math.sin(-ang)*12+4}" text-anchor="middle" font-family="monospace" font-size="10.5" font-weight="700">${lbs[i-1]||''}</text>`;
          if (i === n || i === 1 || i === 3 || i === 8) {
            const radTxt = i+1===4 ? '√4=2' : i+1===9 ? '√9=3' : `√${i+1}`;
            svg += `<text x="${ox+(nx-ox)*0.62}" y="${oy+(ny-oy)*0.62}" text-anchor="middle" font-family="monospace" font-size="9.5" font-weight="700" fill="#be123c">${radTxt}</text>`;
          }
          px = nx; py = ny;
        }
        svg += `<text x="270" y="274" text-anchor="middle" font-family="monospace" font-size="12.5" font-weight="700" fill="#0f172a">Theodorus Spiral up to √${n+1} ≈ ${Math.sqrt(n+1).toFixed(3)} (outer leg = 1, corner = 90°)</text>`;
        return { svg, caption: `Theodorus Square Root Spiral up to √(${n+1})` };
      }
      case 'numberline_sqrt': {
        const opts = [{n:2,a:1,b:1},{n:5,a:2,b:1},{n:10,a:3,b:1},{n:13,a:3,b:2},{n:17,a:4,b:1}];
        const pick = opts[Math.max(0, Math.min(opts.length-1, Math.round(p1)-1))];
        const sc = 76, ox = 82, oy = 200;
        const r = Math.sqrt(pick.n) * sc;
        const svg = `<line x1="38" y1="${oy}" x2="504" y2="${oy}" stroke="#1e293b" stroke-width="3"/>
          ${[0,1,2,3,4,5].map(k=>`<line x1="${ox+k*sc}" y1="${oy-7}" x2="${ox+k*sc}" y2="${oy+7}" stroke="#1e293b" stroke-width="2"/><text x="${ox+k*sc}" y="${oy+23}" text-anchor="middle" font-family="monospace" font-size="12">${k}</text>`).join('')}
          <polygon points="${ox},${oy} ${ox+pick.a*sc},${oy} ${ox+pick.a*sc},${oy-pick.b*sc}" fill="rgba(29,78,216,0.14)" stroke="#1d4ed8" stroke-width="2.5"/>
          <polyline points="${ox+pick.a*sc-10},${oy} ${ox+pick.a*sc-10},${oy-10} ${ox+pick.a*sc},${oy-10}" fill="none" stroke="#d97706" stroke-width="1.8"/>
          <text x="${ox+pick.a*sc/2}" y="${oy-6}" text-anchor="middle" font-family="monospace" font-size="11" font-weight="700" fill="#1d4ed8">base = ${pick.a}</text>
          <text x="${ox+pick.a*sc+8}" y="${oy-pick.b*sc/2}" font-family="monospace" font-size="11" font-weight="700" fill="#0f766e">${pick.b}</text>
          <path d="M ${ox+pick.a*sc},${oy-pick.b*sc} A ${r},${r} 0 0,1 ${ox+r},${oy}" fill="none" stroke="#dc2626" stroke-width="2.5" stroke-dasharray="6 4"/>
          <circle cx="${ox+r}" cy="${oy}" r="6" fill="#dc2626"/>
          <text x="${ox+r}" y="${oy-14}" text-anchor="middle" font-family="monospace" font-size="12" font-weight="700" fill="#dc2626">√${pick.n} ≈ ${Math.sqrt(pick.n).toFixed(2)}</text>
          <text x="270" y="34" text-anchor="middle" font-family="monospace" font-size="13.5" font-weight="700" fill="#0f172a">√(${pick.a}² + ${pick.b}²) = √${pick.n} dropped to number line via compass arc</text>`;
        return { svg, caption: `Number Line Representation of √${pick.n}` };
      }
      case 'id_apb2': {
        const av = Math.max(2, Math.min(7, Math.round(p1))), bv = Math.max(1, Math.min(4, Math.round(p2)));
        const sc = Math.min(24, Math.floor(196 / (av + bv)));
        const a = av * sc, b = bv * sc;
        const x0 = cx - (a+b)/2, y0 = 32;
        const svg = `<rect x="${x0}" y="${y0}" width="${a}" height="${a}" fill="#93c5fd" stroke="#1e293b" stroke-width="2"/>
          <rect x="${x0+a}" y="${y0}" width="${b}" height="${a}" fill="#fde68a" stroke="#1e293b" stroke-width="2"/>
          <rect x="${x0}" y="${y0+a}" width="${a}" height="${b}" fill="#fde68a" stroke="#1e293b" stroke-width="2"/>
          <rect x="${x0+a}" y="${y0+a}" width="${b}" height="${b}" fill="#86efac" stroke="#1e293b" stroke-width="2"/>
          <text x="${x0+a/2}" y="${y0-8}" text-anchor="middle" font-family="monospace" font-size="11" font-weight="700">a=${av}</text>
          <text x="${x0+a+b/2}" y="${y0-8}" text-anchor="middle" font-family="monospace" font-size="11" font-weight="700">b=${bv}</text>
          <text x="${x0-10}" y="${y0+a/2+4}" text-anchor="end" font-family="monospace" font-size="11" font-weight="700">a</text>
          <text x="${x0-10}" y="${y0+a+b/2+4}" text-anchor="end" font-family="monospace" font-size="11" font-weight="700">b</text>
          <text x="${x0+a/2}" y="${y0+a/2+5}" text-anchor="middle" font-family="monospace" font-size="13" font-weight="700">a²=${av*av}</text>
          <text x="${x0+a+b/2}" y="${y0+a/2+4}" text-anchor="middle" font-family="monospace" font-size="11" font-weight="700">ab</text>
          <text x="${x0+a/2}" y="${y0+a+b/2+4}" text-anchor="middle" font-family="monospace" font-size="11" font-weight="700">ab</text>
          <text x="${x0+a+b/2}" y="${y0+a+b/2+4}" text-anchor="middle" font-family="monospace" font-size="10.5" font-weight="700">b²</text>
          <text x="270" y="268" text-anchor="middle" font-family="monospace" font-size="13" font-weight="700" fill="#1e293b">(${av} + ${bv})² = ${av*av} + 2(${av}×${bv}) + ${bv*bv} = ${(av+bv)**2}</text>`;
        return { svg, caption: `(a + b)² = a² + 2ab + b² Area Proof` };
      }
      case 'id_amb2': {
        const av = Math.max(4, Math.min(8, Math.round(p1))), bv = Math.max(1, Math.min(av-1, Math.round(p2)));
        const sc = Math.floor(196 / av);
        const a = av * sc, b = bv * sc, d = a - b;
        const x0 = cx - a/2, y0 = 32;
        const svg = `<rect x="${x0}" y="${y0}" width="${a}" height="${a}" fill="#e2e8f0" stroke="#1e293b" stroke-width="2.5"/>
          <rect x="${x0}" y="${y0}" width="${d}" height="${d}" fill="#86efac" stroke="#15803d" stroke-width="2.5"/>
          <rect x="${x0+d}" y="${y0}" width="${b}" height="${a}" fill="rgba(251,146,60,0.45)" stroke="#c2410c" stroke-dasharray="4 3"/>
          <rect x="${x0}" y="${y0+d}" width="${a}" height="${b}" fill="rgba(244,63,94,0.35)" stroke="#be123c" stroke-dasharray="4 3"/>
          <rect x="${x0+d}" y="${y0+d}" width="${b}" height="${b}" fill="#fde047" stroke="#a16207" stroke-width="1.8"/>
          <text x="${x0+d/2}" y="${y0+d/2+5}" text-anchor="middle" font-family="monospace" font-size="13" font-weight="700">(a−b)²</text>
          <text x="${x0+d+b/2}" y="${y0+d+b/2+4}" text-anchor="middle" font-family="monospace" font-size="10.5" font-weight="700">+b²</text>
          <text x="${x0+a/2}" y="${y0-8}" text-anchor="middle" font-family="monospace" font-size="11" font-weight="700">whole side a = ${av}, subtracted b = ${bv}</text>
          <text x="270" y="268" text-anchor="middle" font-family="monospace" font-size="12.5" font-weight="700">(${av}−${bv})² = ${av*av} − 2(${av}×${bv}) + ${bv*bv} = ${(av-bv)**2}</text>`;
        return { svg, caption: `(a − b)² = a² − 2ab + b² Cut-Out Proof` };
      }
      case 'id_a2mb2': {
        const av = 10, bv = Math.max(2, Math.min(7, Math.round(p1)));
        const sc = 13, a = av * sc, b = bv * sc, d = a - b;
        const svg = `<g transform="translate(42,58)"><rect x="0" y="0" width="${a}" height="${a}" fill="#93c5fd" stroke="#1e293b" stroke-width="2.5"/>
          <rect x="${d}" y="0" width="${b}" height="${b}" fill="#fff" stroke="#dc2626" stroke-width="2.2" stroke-dasharray="5 3"/>
          <line x1="${d}" y1="${b}" x2="${a}" y2="${b}" stroke="#0f766e" stroke-dasharray="4 3" stroke-width="1.8"/>
          <text x="${d/2}" y="${a/2}" text-anchor="middle" font-family="monospace" font-size="12.5" font-weight="700">a²−b²</text>
          <text x="${d+b/2}" y="${b/2+4}" text-anchor="middle" font-family="monospace" font-size="10" fill="#dc2626">cut b²</text></g>
          <text x="200" y="130" font-size="26" fill="#0f766e" font-weight="700">=</text>
          <g transform="translate(238,76)"><rect x="0" y="0" width="${a}" height="${d}" fill="#93c5fd" stroke="#1e293b" stroke-width="2.2"/>
          <rect x="${a}" y="0" width="${b}" height="${d}" fill="#86efac" stroke="#15803d" stroke-width="2.2"/>
          <text x="${a/2}" y="${d/2+4}" text-anchor="middle" font-family="monospace" font-size="12" font-weight="700">a</text>
          <text x="${a+b/2}" y="${d/2+4}" text-anchor="middle" font-family="monospace" font-size="11.5" font-weight="700">b</text>
          <text x="${(a+b)/2}" y="${d+18}" text-anchor="middle" font-family="monospace" font-size="11" font-weight="700">width = a + b = ${av+bv}</text></g>
          <text x="270" y="262" text-anchor="middle" font-family="monospace" font-size="13" font-weight="700">${av}² − ${bv}² = (${av}+${bv})(${av}−${bv}) = ${av+bv} × ${av-bv} = ${av*av-bv*bv}</text>`;
        return { svg, caption: `a² − b² = (a + b)(a − b) Rearrangement Proof` };
      }
      case 'id_abc2': {
        const av = Math.max(2, Math.min(6, Math.round(p1))), bv = Math.max(1, Math.min(5, Math.round(p2))), cv = 2;
        const tot = av + bv + cv, sc = 186 / tot;
        const s = [av*sc, bv*sc, cv*sc], x0 = cx - 93, y0 = 32;
        const cols = [['#93c5fd','#fde68a','#fca5a5'],['#fde68a','#86efac','#c4b5fd'],['#fca5a5','#c4b5fd','#fdba74']];
        const lbs = [['a²','ab','ac'],['ab','b²','bc'],['ac','bc','c²']];
        let rSvg = '', yy = y0;
        for (let r = 0; r < 3; r++) {
          let xx = x0;
          for (let c = 0; c < 3; c++) {
            rSvg += `<rect x="${xx}" y="${yy}" width="${s[c]}" height="${s[r]}" fill="${cols[r][c]}" stroke="#1e293b" stroke-width="1.8"/><text x="${xx+s[c]/2}" y="${yy+s[r]/2+4}" text-anchor="middle" font-family="monospace" font-size="11" font-weight="700">${lbs[r][c]}</text>`;
            xx += s[c];
          }
          yy += s[r];
        }
        return { svg: rSvg + `<text x="270" y="254" text-anchor="middle" font-family="monospace" font-size="12.5" font-weight="700">(${av}+${bv}+${cv})² = ${av*av}+${bv*bv}+${cv*cv}+2(${av*bv}+${bv*cv}+${cv*av}) = ${tot*tot}</text>`, caption: `3×3 Grid Proof of (a + b + c)²` };
      }
      case 'id_cubic': {
        const a = Math.max(2, Math.min(6, Math.round(p1))), b = Math.max(1, Math.min(a-1, Math.round(p2)));
        let formula = `(a+b)³ = a³ + b³ + 3a²b + 3ab²`, val = `${(a+b)**3} = ${a**3} + ${b**3} + ${3*a*a*b} + ${3*a*b*b}`, sub = `1 cube (a³) + 1 cube (b³) + 3 slabs (a²b) + 3 bars (ab²)`;
        let colA = '#60a5fa', colB = '#4ade80';
        if (tLow.includes('− b)³') || tLow.includes('- b)³') || tLow.includes('(a−b)³')) {
          formula = `(a−b)³ = a³ − b³ − 3a²b + 3ab²`; val = `${(a-b)**3} = ${a**3} − ${b**3} − ${3*a*a*b} + ${3*a*b*b}`; sub = `Remove b³ & 3a²b slabs, add back overlapping 3ab² bars`; colA = '#a78bfa'; colB = '#fb7185';
        } else if (tLow.includes('a³ + b³') || tLow.includes('a³+b³')) {
          formula = `a³ + b³ = (a + b)(a² − ab + b²)`; val = `${a**3+b**3} = (${a+b})(${a*a - a*b + b*b})`; sub = `Volume sum of cube a³ and cube b³ rearranged into cuboid`; colA = '#38bdf8'; colB = '#fbbf24';
        } else if (tLow.includes('a³ − b³') || tLow.includes('a³-b³')) {
          formula = `a³ − b³ = (a − b)(a² + ab + b²)`; val = `${a**3-b**3} = (${a-b})(${a*a + a*b + b*b})`; sub = `Slice small cube b³ from a³ → 3 cuboids of common thickness (a−b)`; colA = '#f472b6'; colB = '#94a3b8';
        }
        const sa = 52 + a * 8, sb = 26 + b * 7;
        const svg = `<text x="270" y="34" text-anchor="middle" font-family="monospace" font-size="14" font-weight="700" fill="#0f172a">${formula}</text>
          <g transform="translate(115,58)">
            <rect x="0" y="${95-sa}" width="${sa}" height="${sa}" fill="${colA}" stroke="#1e293b" stroke-width="2"/>
            <polygon points="0,${95-sa} ${sa*0.42},${95-sa-sa*0.32} ${sa*1.42},${95-sa-sa*0.32} ${sa},${95-sa}" fill="#e0f2fe" stroke="#1e293b" stroke-width="1.8"/>
            <polygon points="${sa},${95-sa} ${sa*1.42},${95-sa-sa*0.32} ${sa*1.42},${95-sa*0.32} ${sa},95" fill="#1e3a8a" fill-opacity="0.28" stroke="#1e293b" stroke-width="1.8"/>
            <text x="${sa/2}" y="${95-sa/2+6}" text-anchor="middle" font-family="monospace" font-size="16" font-weight="700">a³=${a**3}</text>
          </g>
          <g transform="translate(300,98)">
            <rect x="0" y="${55-sb}" width="${sb}" height="${sb}" fill="${colB}" stroke="#1e293b" stroke-width="2"/>
            <polygon points="0,${55-sb} ${sb*0.45},${55-sb-sb*0.32} ${sb*1.45},${55-sb-sb*0.32} ${sb},${55-sb}" fill="#fef9c3" stroke="#1e293b" stroke-width="1.8"/>
            <polygon points="${sb},${55-sb} ${sb*1.45},${55-sb-sb*0.32} ${sb*1.45},${55-sb*0.32} ${sb},55" fill="#0f172a" fill-opacity="0.22" stroke="#1e293b" stroke-width="1.8"/>
            <text x="${sb/2}" y="${55-sb/2+5}" text-anchor="middle" font-family="monospace" font-size="12" font-weight="700">b³=${b**3}</text>
          </g>
          <rect x="44" y="205" width="452" height="58" rx="12" fill="#0f172a"/>
          <text x="270" y="230" text-anchor="middle" font-family="monospace" font-size="13.5" font-weight="700" fill="#7dd3fc">a=${a}, b=${b}  →  ${val}</text>
          <text x="270" y="250" text-anchor="middle" font-family="monospace" font-size="11" fill="#e2e8f0">${sub}</text>`;
        return { svg, caption: formula };
      }
      case 'coords': {
        const xv = Math.round(p1), yv = Math.round(p2);
        const px = xv * 28, py = yv * 23;
        let grid = '';
        for (let i=-5;i<=5;i++) grid += `<line x1="${cx+i*28}" y1="30" x2="${cx+i*28}" y2="246" stroke="#e2e8f0"/>`;
        for (let j=-4;j<=4;j++) grid += `<line x1="115" y1="${cy+j*23}" x2="425" y2="${cy+j*23}" stroke="#e2e8f0"/>`;
        const quad = xv===0&&yv===0?'Origin':xv===0?'Y-axis':yv===0?'X-axis':xv>0&&yv>0?'Q-I':xv<0&&yv>0?'Q-II':xv<0&&yv<0?'Q-III':'Q-IV';
        const svg = `${grid}<line x1="115" y1="${cy}" x2="425" y2="${cy}" stroke="#1e293b" stroke-width="2.5"/><line x1="${cx}" y1="30" x2="${cx}" y2="246" stroke="#1e293b" stroke-width="2.5"/>
          <line x1="${cx+px}" y1="${cy}" x2="${cx+px}" y2="${cy-py}" stroke="#0f766e" stroke-dasharray="4 3" stroke-width="2"/>
          <line x1="${cx}" y1="${cy-py}" x2="${cx+px}" y2="${cy-py}" stroke="#d97706" stroke-dasharray="4 3" stroke-width="2"/>
          <line x1="${cx}" y1="${cy}" x2="${cx+px}" y2="${cy-py}" stroke="#1d4ed8" stroke-width="1.8" stroke-dasharray="2 3"/>
          <circle cx="${cx+px}" cy="${cy-py}" r="7" fill="#be123c"/>
          <text x="${cx+px+(xv>=0?10:-10)}" y="${cy-py-8}" text-anchor="${xv>=0?'start':'end'}" font-family="monospace" font-size="12.5" font-weight="700" fill="#be123c">P(${xv}, ${yv})</text>
          <text x="270" y="274" text-anchor="middle" font-family="monospace" font-size="12" font-weight="700">x=${xv}, y=${yv} · ${quad} · OP = √(${xv*xv}+${yv*yv}) = ${Math.hypot(xv,yv).toFixed(2)}</text>`;
        return { svg, caption: `Cartesian Plane — Abscissa, Ordinate & Quadrant` };
      }
      case 'coords_pic': {
        const sh = Math.round(p2 || 0), steps = Math.max(1, Math.min(9, Math.round(p1)));
        const pts = [[-3,-2],[-3,1],[-4,1],[0,4],[4,1],[3,1],[3,-2],[-3,-2]].map(([x,y])=>[x+sh,y]);
        const shown = pts.slice(0, Math.min(pts.length, steps));
        let grid = '';
        for (let i=-5;i<=5;i++) grid += `<line x1="${cx+i*28}" y1="30" x2="${cx+i*28}" y2="246" stroke="#e2e8f0"/>`;
        for (let j=-4;j<=4;j++) grid += `<line x1="115" y1="${cy+j*23}" x2="425" y2="${cy+j*23}" stroke="#e2e8f0"/>`;
        const poly = shown.map(([x,y])=>`${cx+x*28},${cy-y*23}`).join(' ');
        const svg = `${grid}<line x1="115" y1="${cy}" x2="425" y2="${cy}" stroke="#1e293b" stroke-width="2"/><line x1="${cx}" y1="30" x2="${cx}" y2="246" stroke="#1e293b" stroke-width="2"/>
          <polyline points="${poly}" fill="rgba(29,78,216,0.12)" stroke="#1d4ed8" stroke-width="3"/>
          ${shown.map(([x,y],i)=>`<circle cx="${cx+x*28}" cy="${cy-y*23}" r="4.5" fill="#be123c"/><text x="${cx+x*28+6}" y="${cy-y*23-5}" font-family="monospace" font-size="9.5" font-weight="700">(${x},${y})</text>`).join('')}
          <text x="270" y="274" text-anchor="middle" font-family="monospace" font-size="12" font-weight="700">Plotting ${shown.length}/${pts.length} coordinates reveals a House silhouette!</text>`;
        return { svg, caption: `Hidden Picture via Coordinate Plotting` };
      }
      case 'voa': {
        const th = Math.max(20, Math.min(155, Math.round(p1)));
        const rad = th * Math.PI / 180;
        const svg = `<line x1="115" y1="${cy}" x2="425" y2="${cy}" stroke="#1d4ed8" stroke-width="4"/>
          <line x1="${cx-Math.cos(rad)*145}" y1="${cy+Math.sin(rad)*110}" x2="${cx+Math.cos(rad)*145}" y2="${cy-Math.sin(rad)*110}" stroke="#be123c" stroke-width="4"/>
          <path d="M ${cx+38},${cy} A 38,38 0 0,0 ${cx+Math.cos(rad)*38},${cy-Math.sin(rad)*38}" fill="rgba(22,163,74,0.22)" stroke="#15803d" stroke-width="2"/>
          <path d="M ${cx-38},${cy} A 38,38 0 0,0 ${cx-Math.cos(rad)*38},${cy+Math.sin(rad)*38}" fill="rgba(22,163,74,0.22)" stroke="#15803d" stroke-width="2"/>
          <text x="${cx+52}" y="${cy-14}" font-family="monospace" font-size="13" font-weight="700" fill="#15803d">∠1=${th}°</text>
          <text x="${cx-102}" y="${cy+24}" font-family="monospace" font-size="13" font-weight="700" fill="#15803d">∠3=${th}°</text>
          <text x="${cx-24}" y="${cy-46}" font-family="monospace" font-size="12.5" font-weight="700" fill="#d97706">∠2=${180-th}°</text>
          <text x="${cx-24}" y="${cy+58}" font-family="monospace" font-size="12.5" font-weight="700" fill="#d97706">∠4=${180-th}°</text>
          <text x="270" y="272" text-anchor="middle" font-family="monospace" font-size="12.5" font-weight="700">Vertically Opposite: ∠1 = ∠3 = ${th}°, ∠2 = ∠4 = ${180-th}° (Sum = 360°)</text>`;
        return { svg, caption: `Vertically Opposite Angles Equal` };
      }
      case 'parallel_trans': {
        const th = Math.max(42, Math.min(135, Math.round(p1)));
        const dx = 92 / Math.tan(th * Math.PI / 180);
        const svg = `<line x1="82" y1="94" x2="458" y2="94" stroke="#1e293b" stroke-width="3.5"/><line x1="82" y1="186" x2="458" y2="186" stroke="#1e293b" stroke-width="3.5"/>
          <line x1="${cx+dx+32}" y1="36" x2="${cx-dx-32}" y2="242" stroke="#be123c" stroke-width="3.5"/>
          <text x="90" y="86" font-family="monospace" font-size="11" font-weight="700">l ∥ m</text>
          <text x="${cx+dx+6}" y="84" font-family="monospace" font-size="12" font-weight="700" fill="#15803d">${th}°</text>
          <text x="${cx-dx+8}" y="176" font-family="monospace" font-size="12" font-weight="700" fill="#15803d">${th}° (Corr)</text>
          <text x="${cx-dx-18}" y="206" text-anchor="end" font-family="monospace" font-size="12" font-weight="700" fill="#1d4ed8">${180-th}°</text>
          <text x="270" y="272" text-anchor="middle" font-family="monospace" font-size="12.5" font-weight="700">Corresponding = ${th}° · Alternate = ${th}° · Co-interior = ${th}°+${180-th}° = 180°</text>`;
        return { svg, caption: `Parallel Lines Cut by a Transversal` };
      }
      case 'tri_sum': {
        const A = Math.max(30, Math.min(85, Math.round(p1)));
        const B = Math.max(30, Math.min(75, Math.round(p2)));
        const C = 180 - A - B;
        const ax = 135, bx = 405, base = bx - ax, by = 212;
        const tA = Math.tan(A * Math.PI / 180), tB = Math.tan(B * Math.PI / 180);
        const cxTop = ax + base * tB / (tA + tB);
        const h = Math.min(148, (cxTop - ax) * tA);
        const cyTop = by - h;
        const svg = `<line x1="${cxTop-95}" y1="${cyTop}" x2="${cxTop+95}" y2="${cyTop}" stroke="#dc2626" stroke-width="2" stroke-dasharray="6 4"/>
          <polygon points="${ax},${by} ${bx},${by} ${cxTop},${cyTop}" fill="#eff6ff" stroke="#1d4ed8" stroke-width="3"/>
          <text x="${ax-14}" y="${by+4}" font-family="monospace" font-size="12" font-weight="700">A</text>
          <text x="${bx+8}" y="${by+4}" font-family="monospace" font-size="12" font-weight="700">B</text>
          <text x="${cxTop}" y="${cyTop-10}" text-anchor="middle" font-family="monospace" font-size="12" font-weight="700">C (${C}°)</text>
          <text x="${ax+26}" y="${by-10}" font-family="monospace" font-size="11.5" font-weight="700" fill="#15803d">${A}°</text>
          <text x="${bx-26}" y="${by-10}" text-anchor="end" font-family="monospace" font-size="11.5" font-weight="700" fill="#d97706">${B}°</text>
          <text x="${cxTop-55}" y="${cyTop-6}" font-family="monospace" font-size="10.5" fill="#15803d">${A}°</text>
          <text x="${cxTop+38}" y="${cyTop-6}" font-family="monospace" font-size="10.5" fill="#d97706">${B}°</text>
          <text x="270" y="266" text-anchor="middle" font-family="monospace" font-size="13.5" font-weight="700">∠A + ∠B + ∠C = ${A}° + ${B}° + ${C}° = 180°</text>`;
        return { svg, caption: `Triangle Angle Sum Property = 180°` };
      }
      case 'ext_angle': {
        const A = Math.max(30, Math.min(75, Math.round(p1))), B = Math.max(30, Math.min(75, Math.round(p2))), ext = A + B;
        const svg = `<polygon points="105,205 320,205 225,78" fill="#fefce8" stroke="#1e293b" stroke-width="3"/>
          <line x1="320" y1="205" x2="468" y2="205" stroke="#be123c" stroke-width="3.5"/>
          <path d="M 352,205 A 32,32 0 0,0 301,179" fill="rgba(190,18,60,0.18)" stroke="#be123c" stroke-width="2"/>
          <text x="132" y="194" font-family="monospace" font-size="12" font-weight="700" fill="#1d4ed8">∠A=${A}°</text>
          <text x="225" y="114" text-anchor="middle" font-family="monospace" font-size="12" font-weight="700" fill="#15803d">∠B=${B}°</text>
          <text x="362" y="188" font-family="monospace" font-size="12.5" font-weight="700" fill="#be123c">Ext ∠=${ext}°</text>
          <text x="270" y="262" text-anchor="middle" font-family="monospace" font-size="13" font-weight="700">Exterior ∠ACD = ∠A + ∠B = ${A}° + ${B}° = ${ext}°</text>`;
        return { svg, caption: `Exterior Angle Property of a Triangle` };
      }
      case 'quad_sum': {
        const sx = 210 + (p1 - 5) * 18;
        const svg = `<polygon points="135,208 405,208 380,82 ${sx},68" fill="#f3eefe" stroke="#7c3aed" stroke-width="3"/>
          <line x1="135" y1="208" x2="380" y2="82" stroke="#be123c" stroke-width="2.2" stroke-dasharray="6 4"/>
          <text x="220" y="128" font-family="monospace" font-size="12" font-weight="700" fill="#be123c">△1 (180°)</text>
          <text x="295" y="182" font-family="monospace" font-size="12" font-weight="700" fill="#be123c">△2 (180°)</text>
          <text x="270" y="262" text-anchor="middle" font-family="monospace" font-size="13.5" font-weight="700">∠A + ∠B + ∠C + ∠D = 180° + 180° = 360°</text>`;
        return { svg, caption: `Quadrilateral Angle Sum = 360°` };
      }
      case 'para_same_base':
      case 'tri_same_base':
      case 'tri_para_ratio': {
        const shift = (p1 - 5) * 20;
        const isTri = mode === 'tri_same_base';
        const svg = `<line x1="55" y1="78" x2="485" y2="78" stroke="#64748b" stroke-width="2" stroke-dasharray="6 4"/>
          <line x1="55" y1="200" x2="485" y2="200" stroke="#64748b" stroke-width="2" stroke-dasharray="6 4"/>
          <polygon points="150,200 320,200 365,78 195,78" fill="rgba(59,130,246,0.18)" stroke="#1d4ed8" stroke-width="2.5"/>
          ${isTri
            ? `<polygon points="150,200 320,200 ${250+shift},78" fill="rgba(22,163,74,0.3)" stroke="#15803d" stroke-width="3"/>`
            : mode==='tri_para_ratio'
              ? `<polygon points="150,200 320,200 ${265+shift},78" fill="rgba(22,163,74,0.32)" stroke="#15803d" stroke-width="3"/>`
              : `<polygon points="150,200 320,200 ${320+shift+40},78 ${150+shift+40},78" fill="rgba(22,163,74,0.26)" stroke="#15803d" stroke-width="2.5"/>`}
          <text x="270" y="256" text-anchor="middle" font-family="monospace" font-size="12.5" font-weight="700">${mode==='tri_para_ratio'?'Area(△) = ½ × Area(▱) (same base & height h)':'Same base & between same parallels ⇒ Area stays CONSTANT!'}</text>`;
        return { svg, caption: `Same Base & Between Same Parallels` };
      }
      case 'para_diag': {
        const sl = 40 + p1 * 7;
        const svg = `<polygon points="110,200 330,200 ${330+sl},80 ${110+sl},80" fill="#ecfdf5" stroke="#15803d" stroke-width="3"/>
          <line x1="110" y1="200" x2="${330+sl}" y2="80" stroke="#dc2626" stroke-width="2.5"/>
          <line x1="${110+sl}" y1="80" x2="330" y2="200" stroke="#1d4ed8" stroke-width="2.5"/>
          <circle cx="${220+sl/2}" cy="140" r="5" fill="#1e293b"/><text x="${228+sl/2}" y="136" font-family="monospace" font-size="12" font-weight="700">O</text>
          <text x="270" y="256" text-anchor="middle" font-family="monospace" font-size="13" font-weight="700">Diagonals bisect each other: OA = OC and OB = OD</text>`;
        return { svg, caption: `Parallelogram Diagonals Bisect Each Other` };
      }
      case 'centre_angle':
      case 'same_segment': {
        const deg = Math.max(50, Math.min(150, Math.round(p1)));
        const rad = deg * Math.PI / 180, r = 80;
        const cAng = ((p2 || 5) - 5) * 0.24;
        const ax = cx - r*Math.sin(rad/2), ay = cy + r*Math.cos(rad/2);
        const bx = cx + r*Math.sin(rad/2), by = cy + r*Math.cos(rad/2);
        const px1 = cx + r*Math.sin(cAng), py1 = cy - r*Math.cos(cAng);
        const px2 = cx + r*Math.sin(cAng+0.62), py2 = cy - r*Math.cos(cAng+0.62);
        const svg = `<circle cx="${cx}" cy="${cy}" r="${r}" fill="#eff6ff" stroke="#1d4ed8" stroke-width="3"/>
          <circle cx="${cx}" cy="${cy}" r="3.5" fill="#1e293b"/><text x="${cx+6}" y="${cy-4}" font-family="monospace" font-size="10.5" font-weight="700">O</text>
          <line x1="${ax}" y1="${ay}" x2="${px1}" y2="${py1}" stroke="#15803d" stroke-width="2.5"/><line x1="${bx}" y1="${by}" x2="${px1}" y2="${py1}" stroke="#15803d" stroke-width="2.5"/>
          ${mode==='same_segment'
            ? `<line x1="${ax}" y1="${ay}" x2="${px2}" y2="${py2}" stroke="#d97706" stroke-width="2.5"/><line x1="${bx}" y1="${by}" x2="${px2}" y2="${py2}" stroke="#d97706" stroke-width="2.5"/><text x="${px2+6}" y="${py2-4}" font-family="monospace" font-size="11" font-weight="700" fill="#d97706">D (${(deg/2).toFixed(0)}°)</text>`
            : `<line x1="${ax}" y1="${ay}" x2="${cx}" y2="${cy}" stroke="#dc2626" stroke-width="2.5"/><line x1="${bx}" y1="${by}" x2="${cx}" y2="${cy}" stroke="#dc2626" stroke-width="2.5"/>`}
          <circle cx="${ax}" cy="${ay}" r="3.5" fill="#1e293b"/><text x="${ax-14}" y="${ay+12}" font-family="monospace" font-size="11" font-weight="700">A</text>
          <circle cx="${bx}" cy="${by}" r="3.5" fill="#1e293b"/><text x="${bx+6}" y="${by+12}" font-family="monospace" font-size="11" font-weight="700">B</text>
          <text x="${px1-8}" y="${py1-10}" font-family="monospace" font-size="11" font-weight="700" fill="#15803d">C (${(deg/2).toFixed(0)}°)</text>
          <text x="270" y="266" text-anchor="middle" font-family="monospace" font-size="12.5" font-weight="700">${mode==='same_segment'?`Angles in same segment: ∠C = ∠D = ${(deg/2).toFixed(1)}°`:`∠AOB = ${deg}° = 2 × ∠ACB (${(deg/2).toFixed(1)}°)`}</text>`;
        return { svg, caption: mode==='same_segment'?'Angles in Same Segment Equal':'Angle at Centre = 2 × Angle on Circle' };
      }
      case 'cyclic_quad': {
        const r = 82;
        const a1 = -2.7 + (p1 - 5) * 0.14, a2 = -0.7, a3 = 0.55 + ((p2||5)-5)*0.14, a4 = 2.15;
        const angs = [a1,a2,a3,a4];
        const pts = angs.map(a=>[cx+r*Math.cos(a), cy+r*Math.sin(a)]);
        const angAt = (i) => {
          const prev = pts[(i+3)%4], cur = pts[i], nxt = pts[(i+1)%4];
          const v1=[prev[0]-cur[0],prev[1]-cur[1]], v2=[nxt[0]-cur[0],nxt[1]-cur[1]];
          const dot = v1[0]*v2[0]+v1[1]*v2[1];
          return Math.round(Math.acos(Math.max(-1,Math.min(1,dot/(Math.hypot(...v1)*Math.hypot(...v2)))))*180/Math.PI);
        };
        const [AA,BB,CC,DD] = [0,1,2,3].map(angAt);
        const svg = `<circle cx="${cx}" cy="${cy}" r="${r}" fill="#fefce8" stroke="#ca8a04" stroke-width="3"/>
          <polygon points="${pts.map(p=>p.join(',')).join(' ')}" fill="rgba(29,78,216,0.12)" stroke="#1d4ed8" stroke-width="2.5"/>
          ${['A','B','C','D'].map((l,i)=>`<circle cx="${pts[i][0]}" cy="${pts[i][1]}" r="4.5" fill="#dc2626"/><text x="${pts[i][0]+Math.cos(angs[i])*16}" y="${pts[i][1]+Math.sin(angs[i])*16+4}" text-anchor="middle" font-family="monospace" font-size="11" font-weight="700">${l}(${[AA,BB,CC,DD][i]}°)</text>`).join('')}
          <text x="270" y="268" text-anchor="middle" font-family="monospace" font-size="12.5" font-weight="700">∠A+∠C = ${AA}°+${CC}° = ${AA+CC}°  ·  ∠B+∠D = ${BB}°+${DD}° = ${BB+DD}°</text>`;
        return { svg, caption: `Cyclic Quadrilateral Opposite Angles = 180°` };
      }
      case 'circle_area':
      case 'circle_area_10': {
        const n = Math.max(4, Math.round(p1) * 2);
        let wedges = '';
        for (let i = 0; i < n; i++) {
          const x = 95 + i * (350 / n);
          const up = i % 2 === 0;
          wedges += `<polygon points="${x},${up?192:88} ${x+350/n},${up?192:88} ${x+175/n},${up?88:192}" fill="${up?'#60a5fa':'#f472b6'}" stroke="#fff" stroke-width="1.2"/>`;
        }
        const svg = `${wedges}<text x="270" y="70" text-anchor="middle" font-family="monospace" font-size="13" font-weight="700">Length ≈ ½(2πr) = πr</text><text x="72" y="145" text-anchor="middle" font-family="monospace" font-size="12" font-weight="700">r</text><text x="270" y="254" text-anchor="middle" font-family="monospace" font-size="13" font-weight="700">${n} alternating sectors → rectangle πr × r ⇒ Area = πr²</text>`;
        return { svg, caption: `Circle Rearranged into Rectangle (Area = πr²)` };
      }
      case 'cube_sa':
      case 'cuboid_sa': {
        const av = Math.max(2, Math.min(8, Math.round(p1)));
        const bv = mode === 'cube_sa' ? av : Math.max(2, Math.min(6, Math.round(p2)));
        const a = 32 + av * 3.5, b = mode === 'cube_sa' ? a : 28 + bv * 3.5;
        const sa = mode === 'cube_sa' ? 6*av*av : 2*(av*bv + bv*3 + 3*av);
        const svg = `<g transform="translate(${cx-a*2},32)">
          <rect x="${a}" y="0" width="${a}" height="${a}" fill="#93c5fd" stroke="#1e293b" stroke-width="2"/>
          <rect x="0" y="${a}" width="${a}" height="${b}" fill="#fde68a" stroke="#1e293b" stroke-width="2"/>
          <rect x="${a}" y="${a}" width="${a}" height="${b}" fill="#86efac" stroke="#1e293b" stroke-width="2"/>
          <rect x="${a*2}" y="${a}" width="${a}" height="${b}" fill="#fde68a" stroke="#1e293b" stroke-width="2"/>
          <rect x="${a*3}" y="${a}" width="${a}" height="${b}" fill="#fca5a5" stroke="#1e293b" stroke-width="2"/>
          <rect x="${a}" y="${a+b}" width="${a}" height="${a}" fill="#93c5fd" stroke="#1e293b" stroke-width="2"/>
        </g><text x="270" y="268" text-anchor="middle" font-family="monospace" font-size="12.5" font-weight="700">${mode==='cube_sa'?`Cube Net (a=${av}): 6a² = ${sa} sq units`:`Cuboid Net (${av}×${bv}×3): 2(lb+bh+hl) = ${sa} sq units`}</text>`;
        return { svg, caption: mode==='cube_sa'?'Cube Unfolded Net (6a²)':'Cuboid Unfolded Net' };
      }
      case 'sector_cone': {
        const th = Math.max(60, Math.min(300, Math.round(p1))), R = Math.max(6, Math.min(14, Math.round(p2 || 10)));
        const r = +(R * th / 360).toFixed(2);
        const rad = th * Math.PI / 180, sr = 76;
        const x1 = sr * Math.cos(-rad/2), y1 = sr * Math.sin(-rad/2);
        const x2 = sr * Math.cos(rad/2), y2 = sr * Math.sin(rad/2);
        const large = th > 180 ? 1 : 0;
        const cr = 20 + r * 4.2, ch = Math.max(48, Math.sqrt(Math.max(100, 118*118 - cr*cr)));
        const svg = `<g transform="translate(145,135)">
            <path d="M0,0 L${x1.toFixed(1)},${y1.toFixed(1)} A${sr},${sr} 0 ${large},1 ${x2.toFixed(1)},${y2.toFixed(1)} Z" fill="#fde68a" stroke="#b45309" stroke-width="2.8"/>
            <text x="${-36}" y="4" text-anchor="middle" font-family="monospace" font-size="11.5" font-weight="700" fill="#92400e">θ=${th}°</text>
            <text x="${(x1+2)/2}" y="${(y1-10)/2}" font-family="monospace" font-size="10.5" font-weight="700">R=${R}</text>
          </g>
          <text x="270" y="140" text-anchor="middle" font-size="24" fill="#0f766e" font-weight="700">→</text>
          <g transform="translate(390,155)">
            <polygon points="0,${-ch+38} ${-cr},38 ${cr},38" fill="#bfdbfe" stroke="#1d4ed8" stroke-width="2.8"/>
            <ellipse cx="0" cy="38" rx="${cr}" ry="${Math.max(10,cr*0.26)}" fill="#93c5fd" stroke="#1d4ed8" stroke-width="2.4"/>
            <text x="0" y="72" text-anchor="middle" font-family="monospace" font-size="11" font-weight="700" fill="#1e3a8a">base r = ${r} cm</text>
          </g>
          <text x="270" y="268" text-anchor="middle" font-family="monospace" font-size="12.5" font-weight="700">l = R = ${R} cm · r = Rθ/360° = ${r} cm · CSA = πrl = ${(Math.PI*r*R).toFixed(1)} cm²</text>`;
        return { svg, caption: `Sector Folded into Cone (l = R, r = Rθ/360°)` };
      }
      case 'cyl_cone_vol': {
        const fills = Math.max(0, Math.min(3, Math.round(p1)));
        const svg = `<g transform="translate(115,58)"><polygon points="50,0 10,140 90,140" fill="#fde68a" stroke="#b45309" stroke-width="3"/><text x="50" y="168" text-anchor="middle" font-family="monospace" font-size="12" font-weight="700">Cone (⅓πr²h)</text></g>
          <text x="262" y="135" text-anchor="middle" font-family="monospace" font-size="18" font-weight="700">× 3 =</text>
          <g transform="translate(335,58)"><rect x="10" y="0" width="90" height="140" rx="4" fill="#fff" stroke="#1d4ed8" stroke-width="3"/><rect x="12" y="${140-fills*46}" width="86" height="${fills*46}" fill="#60a5fa"/><text x="55" y="168" text-anchor="middle" font-family="monospace" font-size="12" font-weight="700">Cylinder (πr²h)</text></g>
          <text x="270" y="266" text-anchor="middle" font-family="monospace" font-size="13" font-weight="700">${fills}/3 cone-fills poured → 3 × Vol(Cone) = Vol(Cylinder)</text>`;
        return { svg, caption: `3 Cones Fill 1 Identical Cylinder` };
      }
      case 'cyl_csa': {
        const un = (p1 || 10) / 10, h = 65 + (p2 || 6) * 10;
        const w = 65 + un * 130;
        const svg = `<g transform="translate(95,${135-h/2})"><rect x="0" y="12" width="76" height="${h}" fill="#93c5fd" stroke="#1d4ed8" stroke-width="2.8"/><ellipse cx="38" cy="12" rx="38" ry="11" fill="#bfdbfe" stroke="#1d4ed8" stroke-width="2.3"/><ellipse cx="38" cy="${12+h}" rx="38" ry="11" fill="#60a5fa" stroke="#1d4ed8" stroke-width="2.3"/></g>
          <text x="218" y="140" font-size="26" fill="#0f766e">→</text>
          <rect x="268" y="${147-h/2}" width="${w}" height="${h}" fill="#93c5fd" stroke="#1d4ed8" stroke-width="2.8"/>
          <text x="${268+w/2}" y="152" text-anchor="middle" font-family="monospace" font-size="13" font-weight="700">2πr × h</text>
          <text x="270" y="264" text-anchor="middle" font-family="monospace" font-size="12.5" font-weight="700">Unrolling cylinder yields rectangle of width 2πr &amp; height h (CSA = 2πrh)</text>`;
        return { svg, caption: `Cylinder Unrolled Rectangle Proof` };
      }
      case 'sphere_sa': {
        const rv = Math.max(2, Math.min(8, Math.round(p1)));
        const svg = `<circle cx="132" cy="135" r="${36+rv*4}" fill="#fca5a5" stroke="#be123c" stroke-width="3"/><text x="132" y="140" text-anchor="middle" font-family="monospace" font-size="12" font-weight="700">Sphere r=${rv}</text>
          <text x="234" y="142" font-size="24" fill="#0f766e">=</text>
          ${[[312,92],[416,92],[312,184],[416,184]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="${22+rv*2.2}" fill="#fca5a5" stroke="#be123c" stroke-width="2.3"/><text x="${x}" y="${y+5}" text-anchor="middle" font-family="monospace" font-size="11.5" font-weight="700">πr²</text>`).join('')}
          <text x="270" y="266" text-anchor="middle" font-family="monospace" font-size="12.5" font-weight="700">4πr² = 4 × π × ${rv}² = ${(4*Math.PI*rv*rv).toFixed(1)} sq units</text>`;
        return { svg, caption: `Sphere Surface Area = 4 Identical Circles` };
      }
      case 'histogram': {
        const unequal = p1 > 5;
        const bars = unequal
          ? [{x:75,w:40,h:70,l:'0-10',f:7},{x:115,w:40,h:120,l:'10-20',f:12},{x:155,w:80,h:80,l:'20-40',f:16},{x:235,w:120,h:50,l:'40-70',f:15},{x:355,w:80,h:90,l:'70-90',f:18}]
          : [{x:85,w:68,h:60,l:'0-10',f:6},{x:153,w:68,h:120,l:'10-20',f:12},{x:221,w:68,h:150,l:'20-30',f:15},{x:289,w:68,h:95,l:'30-40',f:9.5},{x:357,w:68,h:70,l:'40-50',f:7}];
        const svg = `${bars.map(b=>`<rect x="${b.x}" y="${214-b.h}" width="${b.w}" height="${b.h}" fill="#38bdf8" stroke="#0369a1" stroke-width="2"/><text x="${b.x+b.w/2}" y="232" text-anchor="middle" font-family="monospace" font-size="10">${b.l}</text><text x="${b.x+b.w/2}" y="${207-b.h}" text-anchor="middle" font-family="monospace" font-size="10" font-weight="700">${b.f}</text>`).join('')}
          <line x1="65" y1="214" x2="465" y2="214" stroke="#1e293b" stroke-width="2.5"/><line x1="65" y1="36" x2="65" y2="214" stroke="#1e293b" stroke-width="2.5"/>
          <text x="270" y="268" text-anchor="middle" font-family="monospace" font-size="12.5" font-weight="700">${unequal?'UNEQUAL Widths: Bar Height = Adjusted Freq Density (Area ∝ Freq!)':'EQUAL Widths: Continuous bars (ZERO gaps between classes)'}</text>`;
        return { svg, caption: `Continuous Histogram (${unequal?'Unequal':'Equal'} Class Widths)` };
      }
      case 'euclid_hcf': {
        let a = Math.max(12, Math.round(p1)), b = Math.max(6, Math.round(p2));
        if (b > a) { const t = a; a = b; b = t; }
        const sc = Math.min(390 / a, 152 / b);
        const x0 = cx - (a * sc)/2, y0 = 42;
        let rx = x0, ry = y0, w = a, h = b, rects = '', steps = [];
        const cols = ['#93c5fd','#86efac','#fde047','#fca5a5','#c4b5fd','#67e8f9'];
        let ci = 0, guard = 0;
        while (w > 0 && h > 0 && guard++ < 14) {
          if (w >= h) {
            const q = Math.floor(w / h), r = w % h;
            steps.push(`${w}=${h}×${q}+${r}`);
            for (let k=0;k<Math.min(q,6);k++) {
              rects += `<rect x="${rx+k*h*sc}" y="${ry}" width="${h*sc}" height="${h*sc}" fill="${cols[ci%cols.length]}" stroke="#1e293b" stroke-width="1.6"/>`;
              if (h*sc >= 28) rects += `<text x="${rx+(k+0.5)*h*sc}" y="${ry+h*sc/2+4}" text-anchor="middle" font-family="monospace" font-size="10.5" font-weight="700">${h}²</text>`;
            }
            rx += q * h * sc; w = r; ci++;
          } else {
            const q = Math.floor(h / w), r = h % w;
            steps.push(`${h}=${w}×${q}+${r}`);
            for (let k=0;k<Math.min(q,6);k++) {
              rects += `<rect x="${rx}" y="${ry+k*w*sc}" width="${w*sc}" height="${w*sc}" fill="${cols[ci%cols.length]}" stroke="#1e293b" stroke-width="1.6"/>`;
              if (w*sc >= 26) rects += `<text x="${rx+w*sc/2}" y="${ry+(k+0.5)*w*sc+4}" text-anchor="middle" font-family="monospace" font-size="10" font-weight="700">${w}²</text>`;
            }
            ry += q * w * sc; h = r; ci++;
          }
        }
        const hcf = Math.max(w, h) || 1;
        const gcd = (x,y)=>y===0?x:gcd(y,x%y);
        const realHcf = gcd(a, b);
        const svg = `<rect x="${x0}" y="${y0}" width="${a*sc}" height="${b*sc}" fill="#f8fafc" stroke="#1e293b" stroke-width="2.5"/>${rects}
          <text x="270" y="228" text-anchor="middle" font-family="monospace" font-size="11.5" font-weight="700" fill="#0f172a">${steps.slice(0,3).join('  →  ')}${steps.length>3?' → …':''}</text>
          <text x="270" y="256" text-anchor="middle" font-family="monospace" font-size="13.5" font-weight="700" fill="#0f766e">HCF(${a}, ${b}) = ${realHcf}  (largest exact square tile: ${realHcf} × ${realHcf})</text>`;
        return { svg, caption: `Euclid's Division Lemma Live Tiling HCF(${a}, ${b}) = ${realHcf}` };
      }
      case 'parabola':
      case 'quad_solve': {
        const a = mode === 'parabola' ? ((Math.round(p1) * 0.2) || 0.4) : 0.5;
        const b = mode === 'quad_solve' ? Math.round(p1) * 0.5 : 0;
        const c = Math.round(p2);
        let pts = '';
        for (let gx = -6; gx <= 6; gx += 0.2) {
          const yy = 148 - (a * gx * gx + b * gx + c) * 14;
          if (yy > 18 && yy < 244) pts += `${cx + gx * 30},${yy} `;
        }
        const disc = b*b - 4*a*c;
        let zerosSvg = '';
        if (disc >= 0) {
          const r1 = (-b - Math.sqrt(disc))/(2*a), r2 = (-b + Math.sqrt(disc))/(2*a);
          [r1,r2].forEach((r,i)=>{ if (Math.abs(r)<=6) zerosSvg += `<circle cx="${cx+r*30}" cy="148" r="5.5" fill="#dc2626"/><text x="${cx+r*30}" y="168" text-anchor="middle" font-family="monospace" font-size="10.5" font-weight="700" fill="#dc2626">${i?'β':'α'}=${r.toFixed(1)}</text>`; });
        }
        const svg = `<line x1="60" y1="148" x2="480" y2="148" stroke="#475569" stroke-width="2"/><line x1="${cx}" y1="22" x2="${cx}" y2="244" stroke="#475569" stroke-width="2"/>
          <polyline points="${pts}" fill="none" stroke="#7c3aed" stroke-width="3.8"/>${zerosSvg}
          <text x="270" y="272" text-anchor="middle" font-family="monospace" font-size="12.5" font-weight="700">y = ${a.toFixed(1)}x² ${b?`+ ${b.toFixed(1)}x `:''}${c>=0?'+ ':'− '}${Math.abs(c)}  |  D = ${disc.toFixed(1)} (${disc>0?'2 real roots':disc===0?'1 equal root':'No real roots'})</text>`;
        return { svg, caption: `Quadratic Polynomial Parabola & Real Zeroes` };
      }
      case 'linear_pair': {
        const c = Math.max(0, Math.min(2, Math.round(p1)));
        const svg = `<line x1="90" y1="185" x2="450" y2="75" stroke="#1d4ed8" stroke-width="4"/>
          ${c===0 ? `<line x1="90" y1="75" x2="450" y2="185" stroke="#be123c" stroke-width="4"/><circle cx="270" cy="130" r="6.5" fill="#16a34a"/>`
            : c===1 ? `<line x1="90" y1="185" x2="450" y2="75" stroke="#16a34a" stroke-width="3" stroke-dasharray="8 6"/>`
            : `<line x1="90" y1="222" x2="450" y2="112" stroke="#be123c" stroke-width="4"/>`}
          <text x="270" y="266" text-anchor="middle" font-family="monospace" font-size="12.5" font-weight="700">${['Intersecting → UNIQUE Solution (a₁/a₂ ≠ b₁/b₂)','Coincident → INFINITE Solutions (all ratios equal)','Parallel → NO Solution (inconsistent!)'][c]}</text>`;
        return { svg, caption: `Linear Pair Consistency Test` };
      }
      case 'ap_identify': {
        const isAP = p1 <= 5, d = Math.max(1, Math.min(5, Math.round(p2 || 3)));
        const seq = isAP ? [2, 2+d, 2+2*d, 2+3*d, 2+4*d] : [2, 2+d, 2+d+2, 2+d+6, 2+d+11];
        const svg = `<line x1="55" y1="170" x2="485" y2="170" stroke="#1e293b" stroke-width="2.5"/>
          ${seq.map((v,i)=>{
            const x = 90 + i * 86;
            const diff = i < seq.length-1 ? seq[i+1]-v : null;
            return `<circle cx="${x}" cy="170" r="14" fill="${isAP?'#0f766e':'#be123c'}"/><text x="${x}" y="175" text-anchor="middle" font-family="monospace" font-size="12" font-weight="700" fill="#fff">${v}</text>
              ${diff!==null?`<path d="M ${x+4},154 Q ${x+43},92 ${x+82},154" fill="none" stroke="${isAP?'#15803d':'#dc2626'}" stroke-width="2.5" stroke-dasharray="${isAP?'':'5 3'}"/><text x="${x+43}" y="114" text-anchor="middle" font-family="monospace" font-size="12" font-weight="700" fill="${isAP?'#15803d':'#dc2626'}">+${diff}</text>`:''}`;
          }).join('')}
          <text x="270" y="248" text-anchor="middle" font-family="monospace" font-size="13" font-weight="700">${isAP?`CONSTANT jump d = +${d} → YES, this IS an Arithmetic Progression!`:`UNEQUAL jumps → NOT an Arithmetic Progression!`}</text>`;
        return { svg, caption: `AP Identification via Jump Arcs (Common Difference d)` };
      }
      case 'sum_nat': {
        const n = Math.max(2, Math.min(8, Math.round(p1)));
        const sz = Math.min(28, Math.floor(190 / n));
        const ox = cx - (n + 1) * sz / 2, oy = 38;
        let sq = '';
        for (let r = 0; r < n; r++) {
          for (let c = 0; c < n + 1; c++) {
            const first = c <= r;
            sq += `<rect x="${ox+c*sz}" y="${oy+r*sz}" width="${sz-1.5}" height="${sz-1.5}" rx="2" fill="${first?'#0ea5e9':'#fde68a'}" stroke="#fff" stroke-width="1"/>`;
          }
        }
        return { svg: `${sq}<text x="270" y="250" text-anchor="middle" font-family="monospace" font-size="12" fill="#475569">Blue staircase + Gold mirror = ${n} × ${n+1} rectangle</text><text x="270" y="272" text-anchor="middle" font-family="monospace" font-size="13" font-weight="700">1+2+…+${n} = ${n}(${n+1})/2 = ${n*(n+1)/2}</text>`, caption: `Gauss Two-Staircase Proof: Σn = n(n+1)/2` };
      }
      case 'sum_odd': {
        const n = Math.max(2, Math.min(7, Math.round(p1)));
        const sz = Math.floor(196 / n), ox = cx - n*sz/2, oy = 30;
        const cols = ['#ef4444','#f59e0b','#10b981','#3b82f6','#8b5cf6','#ec4899','#14b8a6'];
        let sq = '';
        for (let r = 0; r < n; r++) {
          for (let c = 0; c < n; c++) {
            const layer = Math.max(r, c);
            sq += `<rect x="${ox+c*sz}" y="${oy+r*sz}" width="${sz-1.5}" height="${sz-1.5}" rx="2" fill="${cols[layer%cols.length]}" stroke="#fff" stroke-width="1"/>`;
          }
        }
        const terms = Array.from({length:n},(_,i)=>2*i+1).join('+');
        return { svg: `${sq}<text x="270" y="250" text-anchor="middle" font-family="monospace" font-size="11.5" fill="#475569">Each coloured L-layer adds the next odd number (1, 3, 5…)</text><text x="270" y="272" text-anchor="middle" font-family="monospace" font-size="13" font-weight="700">${terms} = ${n}² = ${n*n}</text>`, caption: `Concentric L-Layer Proof: Sum of Odd Numbers = n²` };
      }
      case 'sum_even': {
        const n = Math.max(2, Math.min(6, Math.round(p1)));
        const sz = Math.min(30, Math.floor(200 / (n + 1)));
        const ox = cx - (n + 1)*sz/2, oy = 38;
        const cols = ['#0ea5e9','#14b8a6','#6366f1','#f59e0b','#ec4899','#22c55e'];
        let sq = '';
        for (let r = 0; r < n; r++) {
          for (let c = 0; c < n + 1; c++) {
            const layer = r;
            sq += `<rect x="${ox+c*sz}" y="${oy+r*sz}" width="${sz-1.5}" height="${sz-1.5}" rx="3" fill="${cols[layer%cols.length]}" stroke="#fff" stroke-width="1"/>`;
          }
        }
        const terms = Array.from({length:n},(_,i)=>2*(i+1)).join('+');
        return { svg: `${sq}<text x="270" y="250" text-anchor="middle" font-family="monospace" font-size="11.5" fill="#475569">${n} rows × ${n+1} columns = ${n*(n+1)} paired unit tiles</text><text x="270" y="272" text-anchor="middle" font-family="monospace" font-size="13" font-weight="700">${terms} = n(n+1) = ${n}×${n+1} = ${n*(n+1)}</text>`, caption: `Paired Tile Grid Proof: Sum of Even Numbers = n(n+1)` };
      }
      case 'sum_squares': {
        const n = Math.max(2, Math.min(5, Math.round(p1)));
        const sz = 14;
        let sq = '';
        const startX = 65;
        let curX = startX;
        const cols = ['#ef4444','#f59e0b','#10b981','#3b82f6','#8b5cf6'];
        for (let k = 1; k <= n; k++) {
          for (let r = 0; r < k; r++) {
            for (let c = 0; c < k; c++) {
              sq += `<rect x="${curX+c*sz}" y="${208-(r+1)*sz}" width="${sz-1.2}" height="${sz-1.2}" rx="2" fill="${cols[(k-1)%cols.length]}"/>`;
            }
          }
          sq += `<text x="${curX+k*sz/2}" y="226" text-anchor="middle" font-family="monospace" font-size="11" font-weight="700">${k}²=${k*k}</text>`;
          curX += k * sz + 22;
        }
        const total = n*(n+1)*(2*n+1)/6;
        return { svg: `${sq}<text x="270" y="254" text-anchor="middle" font-family="monospace" font-size="12" fill="#475569">Count unit tiles across n = ${n} square blocks (1² + 2² + … + ${n}²)</text><text x="270" y="275" text-anchor="middle" font-family="monospace" font-size="13" font-weight="700">Σn² = n(n+1)(2n+1)/6 = ${total}</text>`, caption: `Unit-Square Blocks Proof of Σn²` };
      }
      case 'dist_formula':
      case 'section_formula':
      case 'tri_area_coord': {
        const ox = 85, oy = 212, sx = 38, sy = 26;
        const x1 = 1, y1 = 1;
        const x2 = mode==='dist_formula' ? Math.max(2, Math.min(9, Math.round(p1))) : 8;
        const y2 = mode==='dist_formula' ? Math.max(1, Math.min(6, Math.round(p2))) : 5;
        const ax = ox + x1*sx, ay = oy - y1*sy, bx = ox + x2*sx, by = oy - y2*sy;
        let grid = '';
        for (let i=0;i<=10;i++) grid += `<line x1="${ox+i*sx}" y1="32" x2="${ox+i*sx}" y2="${oy}" stroke="#e2e8f0"/>`;
        for (let j=0;j<=6;j++) grid += `<line x1="${ox}" y1="${oy-j*sy}" x2="${ox+10*sx}" y2="${oy-j*sy}" stroke="#e2e8f0"/>`;
        const dx = x2-x1, dy = y2-y1, dist = Math.hypot(dx,dy);
        if (mode === 'section_formula') {
          const m = Math.max(1, Math.round(p1)), nn = Math.max(1, Math.round(p2));
          const frac = m / (m + nn);
          const mx = ax + (bx - ax) * frac, my = ay + (by - ay) * frac;
          const pxv = ((m*x2+nn*x1)/(m+nn)).toFixed(1), pyv = ((m*y2+nn*y1)/(m+nn)).toFixed(1);
          return { svg: `${grid}<line x1="${ox}" y1="${oy}" x2="${ox+10*sx}" y2="${oy}" stroke="#1e293b" stroke-width="2"/><line x1="${ox}" y1="32" x2="${ox}" y2="${oy}" stroke="#1e293b" stroke-width="2"/>
            <line x1="${ax}" y1="${ay}" x2="${bx}" y2="${by}" stroke="#1d4ed8" stroke-width="3.2"/>
            <circle cx="${ax}" cy="${ay}" r="5.5" fill="#1e293b"/><text x="${ax}" y="${ay+18}" text-anchor="middle" font-family="monospace" font-size="11" font-weight="700">A(1,1)</text>
            <circle cx="${bx}" cy="${by}" r="5.5" fill="#1e293b"/><text x="${bx}" y="${by-10}" text-anchor="middle" font-family="monospace" font-size="11" font-weight="700">B(8,5)</text>
            <circle cx="${mx}" cy="${my}" r="7" fill="#be123c"/><text x="${mx}" y="${my-12}" text-anchor="middle" font-family="monospace" font-size="11.5" font-weight="700" fill="#be123c">P(${pxv}, ${pyv})</text>
            <text x="270" y="264" text-anchor="middle" font-family="monospace" font-size="12.5" font-weight="700">Ratio m:n = ${m}:${nn}  ⇒  P = ((${m}·8+${nn}·1)/${m+nn}, (${m}·5+${nn}·1)/${m+nn}) = (${pxv}, ${pyv})</text>`, caption: `Section Formula Internal Division` };
        }
        if (mode === 'tri_area_coord') {
          const x3 = Math.max(1, Math.min(8, Math.round(p1))), y3 = Math.max(1, Math.min(6, Math.round(p2)));
          const cx3 = ox + x3*sx, cy3 = oy - y3*sy;
          const area = Math.abs(x1*(y2-y3)+x2*(y3-y1)+x3*(y1-y2))/2;
          return { svg: `${grid}<line x1="${ox}" y1="${oy}" x2="${ox+10*sx}" y2="${oy}" stroke="#1e293b" stroke-width="2"/><line x1="${ox}" y1="32" x2="${ox}" y2="${oy}" stroke="#1e293b" stroke-width="2"/>
            <polygon points="${ax},${ay} ${bx},${by} ${cx3},${cy3}" fill="rgba(16,185,129,0.22)" stroke="#0f766e" stroke-width="3"/>
            <circle cx="${ax}" cy="${ay}" r="5" fill="#1e293b"/><text x="${ax}" y="${ay+17}" text-anchor="middle" font-family="monospace" font-size="11" font-weight="700">A(1,1)</text>
            <circle cx="${bx}" cy="${by}" r="5" fill="#1e293b"/><text x="${bx}" y="${by-9}" text-anchor="middle" font-family="monospace" font-size="11" font-weight="700">B(8,5)</text>
            <circle cx="${cx3}" cy="${cy3}" r="6" fill="#be123c"/><text x="${cx3}" y="${cy3-10}" text-anchor="middle" font-family="monospace" font-size="11" font-weight="700" fill="#be123c">C(${x3},${y3})</text>
            <text x="270" y="264" text-anchor="middle" font-family="monospace" font-size="12.5" font-weight="700">Area(△ABC) = ½|x₁(y₂−y₃)+x₂(y₃−y₁)+x₃(y₁−y₂)| = ${area.toFixed(1)} sq units</text>`, caption: `Coordinate Area of a Triangle` };
        }
        return { svg: `${grid}<line x1="${ox}" y1="${oy}" x2="${ox+10*sx}" y2="${oy}" stroke="#1e293b" stroke-width="2"/><line x1="${ox}" y1="32" x2="${ox}" y2="${oy}" stroke="#1e293b" stroke-width="2"/>
          <line x1="${ax}" y1="${ay}" x2="${bx}" y2="${ay}" stroke="#0f766e" stroke-dasharray="5 4" stroke-width="2.4"/><line x1="${bx}" y1="${ay}" x2="${bx}" y2="${by}" stroke="#d97706" stroke-dasharray="5 4" stroke-width="2.4"/>
          <line x1="${ax}" y1="${ay}" x2="${bx}" y2="${by}" stroke="#1d4ed8" stroke-width="3.5"/>
          <circle cx="${ax}" cy="${ay}" r="5.5" fill="#1e293b"/><text x="${ax}" y="${ay+18}" text-anchor="middle" font-family="monospace" font-size="11" font-weight="700">A(1,1)</text>
          <circle cx="${bx}" cy="${by}" r="6" fill="#be123c"/><text x="${bx}" y="${by-10}" text-anchor="middle" font-family="monospace" font-size="11" font-weight="700" fill="#be123c">B(${x2},${y2})</text>
          <text x="${(ax+bx)/2}" y="${ay+16}" text-anchor="middle" font-family="monospace" font-size="10.5" fill="#0f766e">Δx=${dx}</text>
          <text x="${bx+8}" y="${(ay+by)/2+4}" font-family="monospace" font-size="10.5" fill="#d97706">Δy=${dy}</text>
          <text x="270" y="264" text-anchor="middle" font-family="monospace" font-size="13" font-weight="700">d = √[(${x2}−1)² + (${y2}−1)²] = √${dx*dx+dy*dy} ≈ ${dist.toFixed(2)} units</text>`, caption: `Distance Formula Right Triangle` };
      }
      case 'bpt': {
        const k = Math.max(0.22, Math.min(0.82, p1 / 10));
        const dx = 270 - (270-125)*k, ex = 270 + (415-270)*k, dy = 52 + 162*k;
        const svg = `<polygon points="270,52 125,214 415,214" fill="#eff6ff" stroke="#1d4ed8" stroke-width="3"/>
          <line x1="${dx}" y1="${dy}" x2="${ex}" y2="${dy}" stroke="#be123c" stroke-width="3.5"/>
          <text x="270" y="38" text-anchor="middle" font-family="monospace" font-size="13" font-weight="700">A</text>
          <text x="${dx-16}" y="${dy+4}" font-family="monospace" font-size="12" font-weight="700" fill="#be123c">D</text>
          <text x="${ex+8}" y="${dy+4}" font-family="monospace" font-size="12" font-weight="700" fill="#be123c">E</text>
          <text x="108" y="228" font-family="monospace" font-size="12" font-weight="700">B</text>
          <text x="422" y="228" font-family="monospace" font-size="12" font-weight="700">C</text>
          <text x="270" y="266" text-anchor="middle" font-family="monospace" font-size="12.5" font-weight="700">DE ∥ BC  ⇒  AD/AB = AE/AC = DE/BC = ${k.toFixed(2)}  |  AD/DB = ${(k/(1-k)).toFixed(2)}</text>`;
        return { svg, caption: `Basic Proportionality Theorem (Thales)` };
      }
      case 'similar_shapes':
      case 'similar_squares':
      case 'sim_area_ratio':
      case 'sim_quad': {
        const k = +(p1 * 0.2).toFixed(2);
        const w1 = 76, h1 = 68;
        const w2 = w1 * k, h2 = h1 * k;
        let shape = '';
        if (mode === 'similar_squares' || mode === 'sim_quad') {
          shape = `<rect x="85" y="${150-h1/2}" width="${w1}" height="${h1}" fill="#93c5fd" stroke="#1d4ed8" stroke-width="2.5"/>
            <text x="${85+w1/2}" y="155" text-anchor="middle" font-family="monospace" font-size="11.5" font-weight="700">1×1</text>
            <rect x="260" y="${150-h2/2}" width="${w2}" height="${h2}" fill="#86efac" stroke="#15803d" stroke-width="2.5"/>
            <text x="${260+w2/2}" y="155" text-anchor="middle" font-family="monospace" font-size="11.5" font-weight="700">k=${k}</text>`;
        } else {
          shape = `<polygon points="80,205 ${80+w1*1.25},205 ${80+w1*0.5},${205-h1*1.2}" fill="#93c5fd" stroke="#1d4ed8" stroke-width="2.5"/>
            <polygon points="270,205 ${270+w2*1.25},205 ${270+w2*0.5},${205-h2*1.2}" fill="#86efac" stroke="#15803d" stroke-width="2.5"/>
            <text x="${80+w1*0.55}" y="224" text-anchor="middle" font-family="monospace" font-size="11" font-weight="700">△ABC</text>
            <text x="${270+w2*0.55}" y="224" text-anchor="middle" font-family="monospace" font-size="11" font-weight="700">△DEF (k=${k})</text>`;
        }
        return { svg: `${shape}<text x="270" y="264" text-anchor="middle" font-family="monospace" font-size="12.5" font-weight="700">Sides &amp; Perimeters ratio = ${k}  |  Area ratio = k² = ${(k*k).toFixed(2)}</text>`, caption: `Similar Figures — Scale Factor k & Area Ratio k²` };
      }
      case 'pythagoras': {
        const av = Math.max(2, Math.min(5, Math.round(p1))), bv = Math.max(2, Math.min(5, Math.round(p2)));
        const cv = Math.hypot(av, bv);
        const sc = Math.min(13.5, Math.floor(68 / Math.max(av, bv)));
        const ox = 205, oy = 178;
        const B = [ox, oy], A = [ox, oy - av*sc], C = [ox + bv*sc, oy];
        // Hypotenuse square outward normal
        const ux = (C[0]-A[0]), uy = (C[1]-A[1]);
        const nx = uy, ny = -ux;
        const A2 = [A[0]+nx, A[1]+ny], C2 = [C[0]+nx, C[1]+ny];
        const svg = `<rect x="${ox-av*sc}" y="${oy-av*sc}" width="${av*sc}" height="${av*sc}" fill="#fde68a" stroke="#b45309" stroke-width="2.2"/>
          <text x="${ox-av*sc/2}" y="${oy-av*sc/2+4}" text-anchor="middle" font-family="monospace" font-size="11.5" font-weight="700">a²=${av*av}</text>
          <rect x="${ox}" y="${oy}" width="${bv*sc}" height="${bv*sc}" fill="#93c5fd" stroke="#1d4ed8" stroke-width="2.2"/>
          <text x="${ox+bv*sc/2}" y="${oy+bv*sc/2+4}" text-anchor="middle" font-family="monospace" font-size="11.5" font-weight="700">b²=${bv*bv}</text>
          <polygon points="${A[0]},${A[1]} ${C[0]},${C[1]} ${C2[0]},${C2[1]} ${A2[0]},${A2[1]}" fill="#86efac" stroke="#15803d" stroke-width="2.2"/>
          <text x="${(A[0]+C2[0])/2}" y="${(A[1]+C2[1])/2+4}" text-anchor="middle" font-family="monospace" font-size="11.5" font-weight="700">c²=${av*av+bv*bv}</text>
          <polygon points="${B[0]},${B[1]} ${C[0]},${C[1]} ${A[0]},${A[1]}" fill="#eff6ff" stroke="#1e293b" stroke-width="2.8"/>
          <polyline points="${ox+9},${oy} ${ox+9},${oy-9} ${ox},${oy-9}" fill="none" stroke="#dc2626" stroke-width="1.8"/>
          <text x="270" y="274" text-anchor="middle" font-family="monospace" font-size="12.5" font-weight="700">a² + b² = ${av}² + ${bv}² = ${av*av+bv*bv} = c²  (c = √${av*av+bv*bv} ≈ ${cv.toFixed(2)})</text>`;
        return { svg, caption: `Pythagoras Theorem — Proportional Squares on All 3 Sides` };
      }
      case 'tangent_perp':
      case 'tangent_count':
      case 'tangent_equal': {
        const dScale = mode==='tangent_perp' ? Math.max(10, Math.round(p2 || 14)) : Math.max(3, Math.round(p1 || 14));
        const r = 68, ox = 165, px = ox + dScale * 12;
        const dist = px - ox;
        const tang = dist > r + 2, onCircle = Math.abs(dist - r) <= 2;
        let tSvg = '';
        if (tang) {
          const tx = ox + (r*r)/dist, dy = Math.sqrt(r*r - ((r*r)/dist)**2);
          tSvg = `<line x1="${px}" y1="${cy}" x2="${tx}" y2="${cy-dy}" stroke="#15803d" stroke-width="3"/>
            <line x1="${px}" y1="${cy}" x2="${tx}" y2="${cy+dy}" stroke="#15803d" stroke-width="3"/>
            <line x1="${ox}" y1="${cy}" x2="${tx}" y2="${cy-dy}" stroke="#d97706" stroke-dasharray="4 3" stroke-width="2"/>
            <line x1="${ox}" y1="${cy}" x2="${tx}" y2="${cy+dy}" stroke="#d97706" stroke-dasharray="4 3" stroke-width="2"/>
            <circle cx="${tx}" cy="${cy-dy}" r="4.5" fill="#15803d"/><text x="${tx-6}" y="${cy-dy-10}" font-family="monospace" font-size="11.5" font-weight="700">A (90°)</text>
            <circle cx="${tx}" cy="${cy+dy}" r="4.5" fill="#15803d"/><text x="${tx-6}" y="${cy+dy+18}" font-family="monospace" font-size="11.5" font-weight="700">B (90°)</text>`;
        } else if (onCircle) {
          tSvg = `<line x1="${px}" y1="45" x2="${px}" y2="235" stroke="#15803d" stroke-width="3"/>`;
        }
        const len = tang ? Math.sqrt((dScale*dScale) - (r/12)**2).toFixed(2) : '0';
        const svg = `<circle cx="${ox}" cy="${cy}" r="${r}" fill="#eff6ff" stroke="#1d4ed8" stroke-width="3"/>
          <circle cx="${ox}" cy="${cy}" r="3.5" fill="#1e293b"/><text x="${ox-14}" y="${cy+4}" font-family="monospace" font-size="11.5" font-weight="700">O</text>
          <line x1="${ox}" y1="${cy}" x2="${px}" y2="${cy}" stroke="#64748b" stroke-dasharray="4 3" stroke-width="1.8"/>
          <circle cx="${px}" cy="${cy}" r="6" fill="#be123c"/><text x="${px+10}" y="${cy+4}" font-family="monospace" font-size="12" font-weight="700" fill="#be123c">P</text>${tSvg}
          <text x="270" y="266" text-anchor="middle" font-family="monospace" font-size="12.5" font-weight="700">${!tang?(onCircle?'Point ON circle → 1 Tangent (⊥ radius)':'Point INSIDE circle → 0 Tangents'):`PA = PB = √(OP²−r²) = ${len} cm  ·  OA ⊥ PA (90°)`}</text>`;
        return { svg, caption: `Circle & Tangent Theorems` };
      }
      case 'clinometer': {
        const th = Math.max(15, Math.min(65, Math.round(p1))), d = Math.max(10, Math.min(35, Math.round(p2 || 20)));
        const h = +(d * Math.tan(th * Math.PI / 180) + 1.5).toFixed(1);
        const bh = Math.min(165, Math.max(36, h * 3.8));
        const svg = `<line x1="45" y1="220" x2="495" y2="220" stroke="#334155" stroke-width="3"/>
          <rect x="378" y="${220-bh}" width="56" height="${bh}" fill="#cbd5e1" stroke="#334155" stroke-width="2.5"/>
          <line x1="115" y1="204" x2="378" y2="204" stroke="#64748b" stroke-dasharray="5 4" stroke-width="2"/>
          <line x1="115" y1="204" x2="378" y2="${220-bh}" stroke="#be123c" stroke-width="3"/>
          <path d="M 155,204 A 40,40 0 0,0 ${115+40*Math.cos(th*Math.PI/180)},${204-40*Math.sin(th*Math.PI/180)}" fill="none" stroke="#be123c" stroke-width="2"/>
          <text x="164" y="198" font-family="monospace" font-size="11.5" font-weight="700" fill="#be123c">θ=${th}°</text>
          <text x="245" y="218" text-anchor="middle" font-family="monospace" font-size="11" font-weight="700" fill="#334155">d = ${d} m</text>
          <text x="270" y="262" text-anchor="middle" font-family="monospace" font-size="12.5" font-weight="700">H = d·tan(${th}°) + 1.5 m (eye) = ${h} m</text>`;
        return { svg, caption: `Clinometer Height & Distance Measurement` };
      }
      case 'frustum': {
        const rv = Math.max(2, Math.min(6, Math.round(p1))), hv = Math.max(4, Math.min(10, Math.round(p2 || 7))), Rv = 8;
        const topW = rv * 10, baseW = Rv * 10, fy = 198 - hv * 12;
        const l = Math.sqrt(hv*hv + (Rv-rv)**2);
        const vol = (Math.PI * hv / 3) * (Rv*Rv + rv*rv + Rv*rv);
        const svg = `<polygon points="270,${Math.max(18,fy-62)} ${270-topW},${fy} ${270+topW},${fy}" fill="none" stroke="#94a3b8" stroke-dasharray="5 4" stroke-width="2"/>
          <polygon points="${270-topW},${fy} ${270+topW},${fy} ${270+baseW},198 ${270-baseW},198" fill="#fde68a" stroke="#b45309" stroke-width="3"/>
          <ellipse cx="270" cy="${fy}" rx="${topW}" ry="10" fill="#fef3c7" stroke="#b45309" stroke-width="2.4"/>
          <ellipse cx="270" cy="198" rx="${baseW}" ry="16" fill="#fbbf24" stroke="#b45309" stroke-width="2.4"/>
          <text x="270" y="${fy-14}" text-anchor="middle" font-family="monospace" font-size="11" font-weight="700" fill="#92400e">r=${rv}</text>
          <text x="270" y="203" text-anchor="middle" font-family="monospace" font-size="11" font-weight="700" fill="#92400e">R=${Rv}</text>
          <text x="270" y="252" text-anchor="middle" font-family="monospace" font-size="12" font-weight="700">h=${hv}, l=√[h²+(R−r)²]=${l.toFixed(1)}  ·  V=${vol.toFixed(0)} cm³</text>
          <text x="270" y="274" text-anchor="middle" font-family="monospace" font-size="11" fill="#475569">CSA = π(R+r)l  |  Dashed cone shows sliced-off upper portion</text>`;
        return { svg, caption: `Frustum of a Cone (r, R, h, l)` };
      }
      case 'ogive_less':
      case 'ogive_more': {
        const pct = Math.max(10, Math.min(90, Math.round(p1)));
        const yVal = 212 - (pct / 100) * 168;
        const xVal = 85 + (pct / 100) * 340;
        const svg = `<line x1="85" y1="212" x2="455" y2="212" stroke="#1e293b" stroke-width="2.5"/><line x1="85" y1="36" x2="85" y2="212" stroke="#1e293b" stroke-width="2.5"/>
          <polyline points="85,212 155,190 225,146 295,96 365,58 425,44" fill="none" stroke="#1d4ed8" stroke-width="${mode==='ogive_less'?'4':'2.6'}"/>
          <polyline points="85,44 155,66 225,110 295,158 365,194 425,212" fill="none" stroke="#be123c" stroke-width="${mode==='ogive_more'?'4':'2.6'}" stroke-dasharray="6 4"/>
          <line x1="85" y1="${yVal}" x2="${xVal}" y2="${yVal}" stroke="#16a34a" stroke-dasharray="4 3" stroke-width="2"/>
          <line x1="${xVal}" y1="${yVal}" x2="${xVal}" y2="212" stroke="#16a34a" stroke-dasharray="4 3" stroke-width="2"/>
          <circle cx="${xVal}" cy="${yVal}" r="6" fill="#16a34a"/>
          <text x="58" y="${yVal+4}" text-anchor="middle" font-family="monospace" font-size="10.5" font-weight="700" fill="#16a34a">${pct}%</text>
          <text x="270" y="256" text-anchor="middle" font-family="monospace" font-size="12" font-weight="700">Reading at ${pct}% cumulative freq · Median sits at intersection (N/2 = 50%)</text>
          <text x="270" y="276" text-anchor="middle" font-family="monospace" font-size="10.5" fill="#475569">Blue = Less-than Ogive (Upper limits) · Red = More-than Ogive (Lower limits)</text>`;
        return { svg, caption: `Cumulative Frequency Ogive Curve & Median` };
      }
      case 'prob_spinner': {
        const sides = ['0','1','2','3','4','5'];
        const pick = Math.floor(Math.abs(p1)) % sides.length;
        const rot = -(pick * 60 + 30);
        const trials = extra?.trials || 0, hits = extra?.hits || 0;
        const svg = `<g transform="translate(170,136)">
            <g transform="rotate(${rot})">
              <circle cx="0" cy="0" r="88" fill="#f8fafc" stroke="#1e293b" stroke-width="3"/>
              ${sides.map((s,i)=>{const a=(i*60-90)*Math.PI/180; const cols=['#dbeafe','#dcfce7','#fef9c3','#fee2e2','#f3e8ff','#e0f2fe']; const x1=Math.cos(a)*88, y1=Math.sin(a)*88, x2=Math.cos(a+Math.PI/3)*88, y2=Math.sin(a+Math.PI/3)*88; return `<path d="M0,0 L${x1},${y1} A88,88 0 0,1 ${x2},${y2} Z" fill="${cols[i]}" stroke="#64748b" stroke-width="1.5"/><text x="${Math.cos(a+Math.PI/6)*56}" y="${Math.sin(a+Math.PI/6)*56+6}" text-anchor="middle" font-size="21" font-weight="700" fill="${i===pick?'#be123c':'#1e293b'}">${s}</text>`;}).join('')}
            </g>
            <polygon points="0,-78 -10,-98 10,-98" fill="#be123c" stroke="#fff" stroke-width="1.5"/>
          </g>
          <g transform="translate(300,56)"><rect width="205" height="156" rx="14" fill="#0f172a"/>
            <text x="16" y="32" font-family="monospace" font-size="11.5" fill="#94a3b8">SPINNER RESULT</text>
            <text x="16" y="74" font-family="monospace" font-size="36" font-weight="700" fill="#fde047">${sides[pick]}</text>
            <text x="16" y="108" font-family="monospace" font-size="12" fill="#6ee7b7">P(theo) = 1/6 ≈ 16.7%</text>
            <text x="16" y="134" font-family="monospace" font-size="11.5" fill="#e2e8f0">Trials: ${trials} · Even: ${hits}</text>
          </g>`;
        return { svg, caption: `Experimental Probability Spinner (0–5)` };
      }
      case 'prob_dice': {
        const d1 = (Math.floor(Math.abs(p1)) % 6) + 1;
        const trials = extra?.trials || 0, hits = extra?.hits || 0;
        const svg = `${diePipsSvg(160, 134, 118, d1)}
          <g transform="translate(275,56)"><rect width="225" height="156" rx="14" fill="#0f172a"/>
            <text x="16" y="32" font-family="monospace" font-size="11.5" fill="#94a3b8">SINGLE DIE ROLL</text>
            <text x="16" y="76" font-family="monospace" font-size="38" font-weight="700" fill="#fde047">${d1}</text>
            <text x="16" y="110" font-family="monospace" font-size="12" fill="#6ee7b7">P(theo = ${d1}) = 1/6 ≈ 16.7%</text>
            <text x="16" y="136" font-family="monospace" font-size="11.5" fill="#e2e8f0">Trials: ${trials} · Even: ${hits} (${trials?((hits/trials)*100).toFixed(0):0}%)</text>
          </g>`;
        return { svg, caption: `Single Die Experimental Probability` };
      }
      case 'prob_dice2': {
        const d1 = (Math.floor(Math.abs(p1)) % 6) + 1;
        const d2 = (Math.floor(Math.abs(p2 || 3)) % 6) + 1;
        const sum = d1 + d2;
        const ways = Math.min(sum - 1, 13 - sum);
        const trials = extra?.trials || 0, hits = extra?.hits || 0;
        const svg = `${diePipsSvg(112, 134, 96, d1)}${diePipsSvg(228, 134, 96, d2)}
          <g transform="translate(302,52)"><rect width="212" height="164" rx="14" fill="#0f172a"/>
            <text x="14" y="30" font-family="monospace" font-size="11" fill="#94a3b8">TWO DICE SUM</text>
            <text x="14" y="72" font-family="monospace" font-size="34" font-weight="700" fill="#fde047">${d1} + ${d2} = ${sum}</text>
            <text x="14" y="106" font-family="monospace" font-size="12" fill="#6ee7b7">P(sum=${sum}) = ${ways}/36 (${(ways*100/36).toFixed(1)}%)</text>
            <text x="14" y="136" font-family="monospace" font-size="11" fill="#e2e8f0">Trials: ${trials} · Sum=7: ${hits}</text>
          </g>
          <text x="270" y="256" text-anchor="middle" font-family="monospace" font-size="12" font-weight="700">Total sample space = 6 × 6 = 36 equally likely outcomes</text>`;
        return { svg, caption: `Two Dice Experimental Probability (36 Outcomes)` };
      }
      case 'prob_cards': {
        const suits = [{s:'♠',c:'#0f172a',n:'Spade'},{s:'♥',c:'#dc2626',n:'Heart'},{s:'♦',c:'#dc2626',n:'Diamond'},{s:'♣',c:'#0f172a',n:'Club'}];
        const ranks = ['A','2','3','4','5','6','7','8','9','10','J','Q','K'];
        const suit = suits[Math.floor(Math.abs(p1)) % 4];
        const rank = ranks[Math.floor(Math.abs(p2 || 0)) % 13];
        const isFace = ['J','Q','K'].includes(rank);
        const trials = extra?.trials || 0, hits = extra?.hits || 0;
        const svg = `<g transform="translate(108,42)">
            <rect width="128" height="184" rx="14" fill="#fff" stroke="#1e293b" stroke-width="3"/>
            <text x="16" y="34" font-family="serif" font-size="24" font-weight="700" fill="${suit.c}">${rank}</text>
            <text x="16" y="56" font-size="20" fill="${suit.c}">${suit.s}</text>
            <text x="64" y="114" text-anchor="middle" font-size="60" fill="${suit.c}">${suit.s}</text>
            <text x="112" y="168" text-anchor="end" font-family="serif" font-size="22" font-weight="700" fill="${suit.c}">${rank}</text>
          </g>
          <g transform="translate(275,54)"><rect width="225" height="160" rx="14" fill="#0f172a"/>
            <text x="16" y="32" font-family="monospace" font-size="11.5" fill="#94a3b8">CARD DRAWN (52 DECK)</text>
            <text x="16" y="72" font-family="monospace" font-size="26" font-weight="700" fill="#fde047">${rank} of ${suit.n}s</text>
            <text x="16" y="106" font-family="monospace" font-size="11.5" fill="#6ee7b7">P(suit) = 13/52 = 1/4 = 25%</text>
            <text x="16" y="128" font-family="monospace" font-size="11.5" fill="#7dd3fc">${isFace?'Face Card! P(face) = 12/52':'Non-face Card (P = 40/52)'}</text>
            <text x="16" y="148" font-family="monospace" font-size="11" fill="#e2e8f0">Draws: ${trials} · Red: ${hits}</text>
          </g>`;
        return { svg, caption: `Playing Cards Experimental Probability (52-Card Deck)` };
      }
      default:
        return { svg: `<circle cx="270" cy="140" r="78" fill="#eff6ff" stroke="#1d4ed8" stroke-width="3"/><text x="270" y="145" text-anchor="middle" font-family="monospace" font-size="14" font-weight="700">${esc(exp.shortTitle)}</text>`, caption: exp.shortTitle };
    }
  }

  function simMathLab(box, exp) {
    const mode = exp.simConfig?.mathMode || 'spiral';
    const cfg = getMathControls(mode);
    let p1 = cfg.d1 ?? 5, p2 = cfg.d2 ?? 3;
    const isProb = mode.startsWith('prob_');
    let trials = 0, hits = 0;
    const rollOne = () => {
      p1 = Math.floor(Math.random() * 12);
      p2 = Math.floor(Math.random() * 13);
      trials++;
      if (mode === 'prob_spinner' && (p1 % 6) % 2 === 0) hits++;
      if (mode === 'prob_dice' && ((p1 % 6) + 1) % 2 === 0) hits++;
      if (mode === 'prob_dice2' && ((p1 % 6) + (p2 % 6) + 2) === 7) hits++;
      if (mode === 'prob_cards' && (p1 % 4 === 1 || p1 % 4 === 2)) hits++;
    };
    const render = () => {
      const m = buildMathSvg(mode, p1, p2, exp, { trials, hits });
      box.innerHTML = `
        <svg id="mathSvg" viewBox="0 0 540 290" style="width:100%;max-height:310px;background:#fffef9;border-radius:16px;border:2px solid var(--border)">${m.svg}</svg>
        <div class="sim-controls">
          ${isProb
            ? `<button class="btn-primary" style="padding:10px 18px;" onclick="window._mRoll(1)">🎲 Roll / Draw Once</button>
               <button class="btn-secondary" style="padding:10px 14px;" onclick="window._mRoll(20)">⚡ Run 20 Trials</button>
               <button class="btn-secondary" style="padding:10px 12px;" onclick="window._mResetProb()">↺ Reset</button>`
            : `<div class="ctrl-group"><label>${esc(cfg.l1)}: <strong>${p1}</strong></label><input type="range" min="${cfg.min1}" max="${cfg.max1}" value="${p1}" oninput="window._mP1(this.value)"/></div>
               ${cfg.l2 ? `<div class="ctrl-group"><label>${esc(cfg.l2)}: <strong>${p2}</strong></label><input type="range" min="${cfg.min2}" max="${cfg.max2}" value="${p2}" oninput="window._mP2(this.value)"/></div>` : ''}`
          }
          <button class="btn-primary" style="padding:10px 18px;font-size:15px;" onclick="captureSvgElement(document.getElementById('mathSvg'), '${esc(exp.shortTitle)}')">📷 Capture Construction</button>
        </div>
      `;
    };
    window._mP1 = v => { p1 = Number(v); render(); };
    window._mP2 = v => { p2 = Number(v); render(); };
    window._mRoll = n => { for (let i=0;i<n;i++) rollOne(); playChime(740, 0.08); render(); };
    window._mResetProb = () => { trials = 0; hits = 0; p1 = 1; p2 = 1; render(); };
    render();
  }

  function simElectrolysis10(box, exp) {
    let on = false, volts = 6;
    const isWater = exp.id === 16;
    const render = () => {
      const h2h = on && isWater ? Math.min(72, 18 + volts * 5) : 0;
      const o2h = Math.round(h2h / 2);
      const glow = on ? Math.min(1, 0.35 + volts / 14) : 0;
      box.innerHTML = `
        <svg id="elec10Svg" viewBox="0 0 560 265" style="width:100%;max-height:275px;background:#faf8f3;border-radius:16px;border:2px solid var(--border)">
          <rect x="0" y="218" width="560" height="47" fill="#d6cab8"/>
          <rect x="165" y="88" width="230" height="130" rx="12" fill="#e0f2fe" stroke="#334155" stroke-width="3"/>
          ${isWater
            ? `<rect x="208" y="42" width="34" height="128" rx="8" fill="rgba(255,255,255,0.6)" stroke="#334155" stroke-width="2.2"/>
               <rect x="210" y="44" width="30" height="${h2h}" rx="5" fill="#fde047" opacity="0.85"/>
               <rect x="318" y="42" width="34" height="128" rx="8" fill="rgba(255,255,255,0.6)" stroke="#334155" stroke-width="2.2"/>
               <rect x="320" y="44" width="30" height="${o2h}" rx="5" fill="#7dd3fc" opacity="0.85"/>
               <text x="225" y="34" text-anchor="middle" font-family="monospace" font-size="11.5" font-weight="700">H₂ (${h2h?Math.round(h2h/2)+' mL':'0'})</text>
               <text x="335" y="34" text-anchor="middle" font-family="monospace" font-size="11.5" font-weight="700">O₂ (${o2h?Math.round(o2h/2)+' mL':'0'})</text>`
            : `<circle cx="280" cy="40" r="24" fill="${on?'#fde047':'#cbd5e1'}" opacity="${on?glow:1}" stroke="#334155" stroke-width="2.5"/>
               <text x="280" y="45" text-anchor="middle" font-size="16">💡</text>`}
          <rect x="218" y="96" width="14" height="106" fill="#334155"/><rect x="328" y="96" width="14" height="106" fill="#334155"/>
          <text x="225" y="213" text-anchor="middle" font-family="monospace" font-size="10.5" font-weight="700">Cathode (−)</text>
          <text x="335" y="213" text-anchor="middle" font-family="monospace" font-size="10.5" font-weight="700">Anode (+)</text>
          ${on ? [0,1,2,3,4,5].map(i=>`<circle cx="${219+(i%2)*10}" cy="${182-i*16}" r="4.2" fill="#fff"/>`).join('') : ''}
          ${on ? [0,1,2].map(i=>`<circle cx="${335}" cy="${178-i*24}" r="4.2" fill="#fff"/>`).join('') : ''}
          <text x="280" y="248" text-anchor="middle" font-family="monospace" font-size="12.5" font-weight="700">${on ? (isWater?`V = ${volts}V · H₂ : O₂ volume = 2 : 1 exactly!`:`V = ${volts}V · Ions carry charge — bulb glows!`) : 'Switch OFF — close circuit to start electrolysis'}</text>
        </svg>
        <div class="sim-controls">
          <button class="btn-primary" onclick="window._el10()">${on?'⏹ Switch OFF':'⚡ Switch Power ON'}</button>
          <div class="ctrl-group"><label>Battery Voltage (${volts} V)</label><input type="range" min="3" max="12" value="${volts}" oninput="window._elV(this.value)"/></div>
          <button class="btn-secondary" onclick="captureSvgElement(document.getElementById('elec10Svg'), '${esc(exp.shortTitle)}')">📷 Capture</button>
        </div>
      `;
    };
    window._el10 = () => { on = !on; playChime(on?820:420); render(); };
    window._elV = v => { volts = Number(v); render(); };
    render();
  }

  function simBio10(box, exp) {
    const id = exp.id;
    let step = 0, mode = 0; // step: 0..100 progress slider
    const render = () => {
      const t = step / 100;
      let svg = '', hint = 'Slide progress forward or click Run Experiment to observe!';
      if (id === 24 || id === 25) {
        const starchCol = lerpHex('#dcfce7', '#1e1b4b', Math.max(0, (t - 0.5) * 2));
        const maskCol = lerpHex('#4ade80', '#fde68a', Math.max(0, (t - 0.5) * 2));
        svg = `<rect x="0" y="218" width="560" height="42" fill="#d6cab8"/>
          <g transform="translate(175,42)">
            ${id===25?`<path d="M-25,176 C-25,12 225,12 225,176 Z" fill="rgba(186,230,253,0.28)" stroke="#0284c7" stroke-width="2.8"/><rect x="135" y="148" width="44" height="22" rx="6" fill="#fef08a" stroke="#78350f"/><text x="157" y="163" text-anchor="middle" font-size="9" font-weight="700">KOH</text>`:`<circle cx="42" cy="-2" r="22" fill="#fde047" opacity="${0.35+t*0.6}"/>`}
            <path d="M100,174 C100,115 28,95 28,68 C28,42 100,26 100,82 C100,26 172,42 172,68 C172,95 100,115 100,174 Z" fill="${starchCol}" stroke="#14532d" stroke-width="2.5"/>
            <rect x="66" y="48" width="68" height="36" rx="4" fill="${t<0.5?'#1e293b':maskCol}" stroke="#0f172a" stroke-width="1.5"/>
            <text x="100" y="70" text-anchor="middle" font-family="monospace" font-size="10" font-weight="700" fill="${t<0.5?'#fff':'#78350f'}">${id===25?'NO CO₂':'DARK'}</text>
          </g>
          <text x="280" y="246" text-anchor="middle" font-family="monospace" font-size="11.5" font-weight="700">${t<0.5?(id===25?'Step 1: KOH absorbs CO₂ inside bell jar':'Step 1: Black strip blocks sunlight'):(id===25?'Iodine Test: NO CO₂ → leaf stays brown-yellow!':'Iodine Test: Exposed = BLUE-BLACK (starch!), Covered = brown!')}</text>`;
        hint = id===25?'KOH absorbs CO₂ → no starch formed':'Uncovered part makes starch → turns blue-black with iodine!';
      } else if (id === 26 || id === 27) {
        const lw = lerpHex('#e0f2fe', '#ffffff', t);
        svg = `<rect x="0" y="218" width="560" height="42" fill="#d6cab8"/>
          <polygon points="105,212 205,212 175,92 135,92" fill="${id===27?'#fef3c7':'#ecfdf5'}" stroke="#334155" stroke-width="3"/>
          ${id===26
            ? [128,148,168,138,158,176].map((x,i)=>`<ellipse cx="${x}" cy="${196-(i%2)*10}" rx="9" ry="6" fill="#84cc16" stroke="#365314"/>`).join('')
            : `<rect x="115" y="152" width="80" height="56" rx="6" fill="#fde68a"/>${t>0.15?[128,148,168,154].map((x,i)=>`<circle cx="${x}" cy="${168-i*6-t*16}" r="4.5" fill="#fff"/>`).join(''):''}`}
          <path d="M155,92 L155,58 L370,58 L370,168" fill="none" stroke="#64748b" stroke-width="6" stroke-linecap="round"/>
          <rect x="342" y="102" width="56" height="110" rx="22" fill="${lw}" stroke="#334155" stroke-width="3"/>
          ${t>0.2?[358,370,382].map((x,i)=>`<circle cx="${x}" cy="${186-i*14-t*12}" r="4.5" fill="#cbd5e1"/>`).join(''):''}
          <text x="155" y="238" text-anchor="middle" font-family="monospace" font-size="11" font-weight="700">${id===26?'Germinating Seeds':'Yeast + Sugar (35°C)'}</text>
          <text x="370" y="238" text-anchor="middle" font-family="monospace" font-size="11" font-weight="700">Lime Water (${t>0.4?'MILKY!':'Clear'})</text>`;
        hint = 'CO₂ gas bubbles through bent tube → turns clear lime water milky (CaCO₃↓)!';
      } else if (id === 28) {
        const tubeA = lerpHex('#e0f2fe', '#1e1b4b', Math.max(0,(t-0.35)*1.5));
        const tubeB = lerpHex('#e0f2fe', '#fde68a', Math.max(0,(t-0.35)*1.5));
        svg = `<rect x="0" y="218" width="560" height="42" fill="#d6cab8"/>
          <g transform="translate(155,24)"><rect width="62" height="142" rx="28" fill="#fff" stroke="#334155" stroke-width="3"/>
            <rect x="4" y="56" width="54" height="82" rx="24" fill="${tubeA}"/>
            <text x="31" y="164" text-anchor="middle" font-family="monospace" font-size="11" font-weight="700">Tube A</text>
            <text x="31" y="178" text-anchor="middle" font-family="monospace" font-size="9.5" fill="#1d4ed8">Starch+Water</text></g>
          <g transform="translate(340,24)"><rect width="62" height="142" rx="28" fill="#fff" stroke="#334155" stroke-width="3"/>
            <rect x="4" y="56" width="54" height="82" rx="24" fill="${tubeB}"/>
            <text x="31" y="164" text-anchor="middle" font-family="monospace" font-size="11" font-weight="700">Tube B</text>
            <text x="31" y="178" text-anchor="middle" font-family="monospace" font-size="9.5" fill="#15803d">Starch+Saliva</text></g>
          <text x="280" y="246" text-anchor="middle" font-family="monospace" font-size="11.5" font-weight="700">${t>0.5?'Iodine added: A turns BLUE-BLACK (starch!) · B stays BROWN (maltose!)':'Incubate at 37°C then add iodine drops'}</text>`;
        hint = 'Salivary amylase in Tube B breaks starch into sugar — no blue-black colour!';
      } else if (id === 29) {
        const rx = 10 + t * 8, ry = 7 + t * 6;
        const m1 = 5.0, m2 = +(m1 + t * 3.2).toFixed(2), pct = (((m2-m1)/m1)*100).toFixed(1);
        svg = `<rect x="0" y="218" width="560" height="42" fill="#d6cab8"/>
          <rect x="120" y="92" width="180" height="120" rx="14" fill="#bae6fd" stroke="#334155" stroke-width="3"/>
          ${[[165,165],[210,180],[245,155],[190,145],[235,186]].map(([x,y])=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="#7c2d12" stroke="#451a03" stroke-width="1.5"/>`).join('')}
          <rect x="345" y="76" width="170" height="114" rx="14" fill="#0f172a"/>
          <text x="430" y="102" text-anchor="middle" font-family="monospace" font-size="11" fill="#94a3b8">MASS &amp; IMBIBITION</text>
          <text x="430" y="132" text-anchor="middle" font-family="monospace" font-size="22" font-weight="700" fill="#fde047">${m2.toFixed(2)} g</text>
          <text x="430" y="158" text-anchor="middle" font-family="monospace" font-size="12" fill="#6ee7b7">Initial m₁ = ${m1.toFixed(1)} g</text>
          <text x="430" y="178" text-anchor="middle" font-family="monospace" font-size="12" fill="#7dd3fc">Water = +${pct}%</text>`;
        hint = 'Endosmosis swells dry raisins: % water imbibed = (m₂ − m₁)/m₁ × 100';
      } else if (id === 30) {
        const sunX = mode === 0 ? 110 : 450;
        const bend = (mode === 0 ? -1 : 1) * (15 + t * 52);
        svg = `<rect x="0" y="218" width="560" height="42" fill="#d6cab8"/>
          <circle cx="${sunX}" cy="58" r="26" fill="#fde047" stroke="#f59e0b" stroke-width="3"/>
          <polygon points="240,214 320,214 308,164 252,164" fill="#b45309" stroke="#78350f" stroke-width="2.5"/>
          <path d="M280,164 Q280,115 ${280+bend},82" fill="none" stroke="#16a34a" stroke-width="7" stroke-linecap="round"/>
          <ellipse cx="${280+bend+10}" cy="76" rx="14" ry="7" fill="#22c55e" transform="rotate(${bend*0.4} ${280+bend} 76)"/>
          <path d="M280,168 Q284,188 276,204" fill="none" stroke="#78350f" stroke-width="3.5"/>
          <text x="280" y="246" text-anchor="middle" font-family="monospace" font-size="12" font-weight="700">Stem bends ${mode===0?'LEFT':'RIGHT'} toward light (+ve Phototropism) · Roots grow down (+ve Geotropism)</text>`;
        hint = 'Move the window sunlight left/right to observe auxin-driven stem bending!';
      } else {
        const names = ['Potato (Eyes / Buds)', 'Bryophyllum (Leaf Margin)', 'Water Hyacinth (Offset)'];
        const spr = 10 + t * 44;
        svg = `<rect x="0" y="218" width="560" height="42" fill="#d6cab8"/>
          ${mode===0
            ? `<ellipse cx="280" cy="148" rx="108" ry="62" fill="#d6b48a" stroke="#78350f" stroke-width="3"/>${[[230,112],[280,96],[335,120]].map(([x,y])=>`<line x1="${x}" y1="${y}" x2="${x}" y2="${y-spr}" stroke="#16a34a" stroke-width="5" stroke-linecap="round"/><circle cx="${x}" cy="${y-spr}" r="7" fill="#4ade80"/>`).join('')}`
            : mode===1
              ? `<ellipse cx="280" cy="148" rx="115" ry="52" fill="#22c55e" stroke="#14532d" stroke-width="3"/>${[[205,112],[280,96],[355,112]].map(([x,y])=>`<line x1="${x}" y1="${y}" x2="${x}" y2="${y-spr*0.8}" stroke="#15803d" stroke-width="4"/><circle cx="${x}" cy="${y-spr*0.8}" r="8" fill="#86efac"/>`).join('')}`
              : `<rect x="90" y="138" width="380" height="72" rx="10" fill="#bae6fd"/><line x1="185" y1="142" x2="${185+t*150}" y2="142" stroke="#16a34a" stroke-width="6"/><circle cx="185" cy="126" r="24" fill="#22c55e"/><circle cx="${185+t*150}" cy="126" r="${12+t*12}" fill="#4ade80"/>`}
          <text x="280" y="246" text-anchor="middle" font-family="monospace" font-size="12.5" font-weight="700">${names[mode]} — Sprout Growth: ${Math.round(t*100)}%</text>`;
        hint = 'Switch plant specimen tabs and drag growth slider to watch vegetative budding!';
      }
      box.innerHTML = `
        <svg id="bio10Svg" viewBox="0 0 560 260" style="width:100%;max-height:270px;background:#faf8f3;border-radius:16px;border:2px solid var(--border)">${svg}</svg>
        <div class="sim-controls">
          ${id===30?`<div class="chem-tube-tabs"><button class="chem-tube-tab ${mode===0?'active':''}" onclick="window._b10M(0)">☀️ Sun Left</button><button class="chem-tube-tab ${mode===1?'active':''}" onclick="window._b10M(1)">☀️ Sun Right</button></div>`:''}
          ${id===32?`<div class="chem-tube-tabs"><button class="chem-tube-tab ${mode===0?'active':''}" onclick="window._b10M(0)">🥔 Potato</button><button class="chem-tube-tab ${mode===1?'active':''}" onclick="window._b10M(1)">🌿 Bryophyllum</button><button class="chem-tube-tab ${mode===2?'active':''}" onclick="window._b10M(2)">💧 Offset</button></div>`:''}
          <div class="ctrl-group"><label>Progress / Time (${step}%)</label><input type="range" min="0" max="100" value="${step}" oninput="window._b10S(this.value)"/></div>
          <button class="btn-primary" style="padding:10px 18px;" onclick="window._b10S(${step>60?0:100})">${step>60?'↺ Reset Lab':'▶ Run Experiment'}</button>
          <button class="btn-secondary" style="padding:10px 16px;" onclick="captureSvgElement(document.getElementById('bio10Svg'), '${esc(exp.shortTitle)}')">📷 Capture</button>
        </div>
        <p style="font-size:13.5px;color:var(--ink-soft);margin:8px 0 0;">${esc(hint)}</p>
      `;
    };
    window._b10S = v => { step = Number(v); playChime(step>60?740:460, 0.06); render(); };
    window._b10M = m => { mode = m; step = Math.max(step, 70); render(); };
    render();
  }

  function simOpticsPlane(box) {
    let i = 40;
    const render = () => {
      const r = i * Math.PI / 180;
      const ix = 280 - Math.sin(r)*175, iy = 210 - Math.cos(r)*175;
      const rx = 280 + Math.sin(r)*175, ry = 210 - Math.cos(r)*175;
      box.innerHTML = `
        <svg id="opSvg" viewBox="0 0 560 260" style="width:100%;max-height:260px;background:#faf8f3;border-radius:16px;border:1px solid var(--border)">
          <rect x="60" y="210" width="440" height="14" fill="#64748b"/>
          <line x1="280" y1="30" x2="280" y2="210" stroke="#dc2626" stroke-width="2" stroke-dasharray="5 4"/>
          <line x1="${ix}" y1="${iy}" x2="280" y2="210" stroke="#1d4ed8" stroke-width="4"/>
          <line x1="280" y1="210" x2="${rx}" y2="${ry}" stroke="#15803d" stroke-width="4"/>
          <text x="280" y="246" text-anchor="middle" font-family="monospace" font-size="14" font-weight="700">∠i = ${i}°  |  ∠r = ${i}°  (Plane Mirror Law Verified!)</text>
        </svg>
        <div class="sim-controls">
          <div class="ctrl-group"><label>Angle of Incidence ∠i (${i}°)</label><input type="range" min="10" max="75" value="${i}" oninput="window._opI(this.value)"/></div>
          <button class="btn-primary" style="padding:10px 18px;font-size:15px;" onclick="captureSvgElement(document.getElementById('opSvg'), 'Plane Mirror Reflection ∠i=${i}°')">📷 Capture Ray Diagram</button>
        </div>
      `;
    };
    window._opI = v => { i = Number(v); render(); };
    render();
  }

  function simOpticsSpherical(box, exp, kind) {
    let uMag = exp.shortTitle.includes('f < u') ? 30 : (exp.shortTitle.includes('u = 2f') ? 40 : 52);
    const f = 20, pxPerCm = 3.1, ox = 300, oy = 128, ho = 42;
    const render = () => {
      const u = -uMag;
      const fSigned = kind === 'convex' ? f : -f;
      const denom = kind === 'convex' ? (1/fSigned) + (1/u) : (1/fSigned) - (1/u);
      const vRaw = Math.abs(denom) > 0.002 ? 1/denom : Infinity;
      const vShow = Number.isFinite(vRaw) && Math.abs(vRaw) < 280 ? vRaw.toFixed(1) : '∞';
      const objX = ox + u * pxPerCm;
      const imgX = Number.isFinite(vRaw) ? Math.max(24, Math.min(576, ox + vRaw * pxPerCm)) : null;
      const m = Number.isFinite(vRaw) ? (kind === 'convex' ? vRaw / u : -vRaw / u) : null;
      const imgH = m !== null ? Math.max(-88, Math.min(88, ho * m)) : 0;
      const isVirt = kind === 'convex' ? uMag < f : uMag < f;
      const nature = Math.abs(uMag - f) < 1 ? 'At ∞ (Parallel Rays)' : (isVirt ? 'Virtual, Erect, Magnified' : (Math.abs(uMag - 2*f) < 1.5 ? 'Real, Inverted, Same Size' : (uMag > 2*f ? 'Real, Inverted, Diminished' : 'Real, Inverted, Magnified')));
      let rays = '';
      if (kind === 'convex') {
        rays += `<line x1="${objX}" y1="${oy-ho}" x2="${ox}" y2="${oy-ho}" stroke="#f59e0b" stroke-width="2.2"/>`;
        rays += `<line x1="${ox}" y1="${oy-ho}" x2="${imgX??580}" y2="${imgX?oy-imgH:oy+40}" stroke="#f59e0b" stroke-width="2.2" ${isVirt?'stroke-dasharray="5 3"':''}/>`;
        rays += `<line x1="${objX}" y1="${oy-ho}" x2="${imgX??580}" y2="${imgX?oy-imgH:oy+40}" stroke="#10b981" stroke-width="2.1"/>`;
      } else {
        rays += `<line x1="${objX}" y1="${oy-ho}" x2="${ox}" y2="${oy-ho}" stroke="#f59e0b" stroke-width="2.2"/>`;
        if (imgX !== null) rays += `<line x1="${ox}" y1="${oy-ho}" x2="${imgX}" y2="${oy-imgH}" stroke="#f59e0b" stroke-width="2.2" ${isVirt?'stroke-dasharray="5 3"':''}/>`;
        rays += `<line x1="${objX}" y1="${oy-ho}" x2="${ox}" y2="${oy}" stroke="#10b981" stroke-width="2"/>`;
        if (imgX !== null) rays += `<line x1="${ox}" y1="${oy}" x2="${imgX}" y2="${oy-imgH}" stroke="#10b981" stroke-width="2" ${isVirt?'stroke-dasharray="5 3"':''}/>`;
      }
      box.innerHTML = `
        <svg id="sphSvg" viewBox="0 0 600 264" style="width:100%;max-height:270px;background:#faf8f3;border-radius:16px;border:2px solid var(--border)">
          <line x1="20" y1="${oy}" x2="580" y2="${oy}" stroke="#64748b" stroke-width="2"/>
          ${kind==='convex'
            ? `<ellipse cx="${ox}" cy="${oy}" rx="12" ry="88" fill="#bae6fd" stroke="#0284c7" stroke-width="3"/>`
            : `<path d="M${ox+14},38 Q${ox-16},${oy} ${ox+14},218" fill="none" stroke="#1e293b" stroke-width="7"/>`}
          ${[-2*f,-f,f,2*f].map(d=>`<circle cx="${ox+d*pxPerCm}" cy="${oy}" r="3.8" fill="#dc2626"/><text x="${ox+d*pxPerCm}" y="${oy+16}" text-anchor="middle" font-size="10.5" font-family="monospace" font-weight="700">${Math.abs(d)===f?'F':'2F'}</text>`).join('')}
          ${rays}
          <line x1="${objX}" y1="${oy}" x2="${objX}" y2="${oy-ho}" stroke="#1d4ed8" stroke-width="4.5"/>
          <polygon points="${objX},${oy-ho-8} ${objX-5},${oy-ho+2} ${objX+5},${oy-ho+2}" fill="#1d4ed8"/>
          <text x="${objX}" y="${oy+16}" text-anchor="middle" font-size="10" font-family="monospace" fill="#1d4ed8" font-weight="700">Obj</text>
          ${imgX !== null && Math.abs(uMag-f) >= 1 ? `<line x1="${imgX}" y1="${oy}" x2="${imgX}" y2="${oy-imgH}" stroke="#be123c" stroke-width="4" ${isVirt?'stroke-dasharray="5 3"':''}/><text x="${imgX}" y="${oy-imgH+(imgH>0?-8:16)}" text-anchor="middle" font-size="10" font-family="monospace" fill="#be123c" font-weight="700">Img</text>` : ''}
          <text x="300" y="248" text-anchor="middle" font-family="monospace" font-size="12" font-weight="700">u=−${uMag} cm · f=${kind==='convex'?'+':'−'}${f} cm · v≈${vShow} cm · ${nature}</text>
        </svg>
        <div class="sim-controls">
          <div class="ctrl-group"><label>Object Distance |u| (${uMag} cm, f = ${f} cm)</label><input type="range" min="10" max="75" value="${uMag}" oninput="window._spU(this.value)"/></div>
          <button class="btn-primary" style="padding:10px 18px;font-size:15px;" onclick="captureSvgElement(document.getElementById('sphSvg'), '${kind} ray diagram u=-${uMag}cm')">📷 Capture Ray Diagram</button>
        </div>
      `;
    };
    window._spU = val => { uMag = Number(val); render(); };
    render();
  }

  function simOpticsSlab(box) {
    let i = 40;
    const render = () => {
      const n = 1.5;
      const rDeg = +(Math.asin(Math.sin(i*Math.PI/180)/n)*180/Math.PI).toFixed(1);
      const lat = +(5 * Math.sin((i-rDeg)*Math.PI/180)/Math.cos(rDeg*Math.PI/180)).toFixed(2);
      box.innerHTML = `
        <svg id="slSvg" viewBox="0 0 640 270" style="width:100%;max-height:270px;background:#faf8f3;border-radius:16px;border:1px solid var(--border)">
          <rect x="170" y="90" width="300" height="90" fill="rgba(186,230,253,0.45)" stroke="#0284c7" stroke-width="3"/>
          <line x1="260" y1="30" x2="260" y2="230" stroke="#dc2626" stroke-dasharray="4 4"/>
          <line x1="${260-Math.sin(i*Math.PI/180)*75}" y1="${90-Math.cos(i*Math.PI/180)*75}" x2="260" y2="90" stroke="#1d4ed8" stroke-width="4"/>
          <line x1="260" y1="90" x2="${260+Math.tan(rDeg*Math.PI/180)*90}" y2="180" stroke="#0f766e" stroke-width="4"/>
          <line x1="${260+Math.tan(rDeg*Math.PI/180)*90}" y1="180" x2="${260+Math.tan(rDeg*Math.PI/180)*90+Math.sin(i*Math.PI/180)*75}" y2="${180+Math.cos(i*Math.PI/180)*75}" stroke="#15803d" stroke-width="4"/>
          <text x="320" y="254" text-anchor="middle" font-family="monospace" font-size="11.5" font-weight="700">∠i=${i}° | ∠r=${rDeg}° | ∠e=${i}° | n=${n} | Lat. shift ≈ ${lat} cm</text>
        </svg>
        <div class="sim-controls">
          <div class="ctrl-group"><label>Angle of Incidence ∠i (${i}°)</label><input type="range" min="15" max="70" value="${i}" oninput="window._slI(this.value)"/></div>
          <button class="btn-primary" style="padding:10px 18px;font-size:15px;" onclick="captureSvgElement(document.getElementById('slSvg'), 'Glass Slab ∠i=${i}° ∠r=${rDeg}°')">📷 Capture Ray Diagram</button>
        </div>
      `;
    };
    window._slI = v => { i = Number(v); render(); };
    render();
  }

  function simOpticsPrism(box) {
    let i = 45;
    const render = () => {
      const n = 1.5, A = 60;
      const r1 = Math.asin(Math.sin(i*Math.PI/180)/n) * 180 / Math.PI;
      const r2 = A - r1;
      const eRad = Math.asin(Math.min(0.99, n * Math.sin(r2*Math.PI/180)));
      const e = +(eRad * 180 / Math.PI).toFixed(1);
      const dev = +(i + e - A).toFixed(1);
      const inY = 175 - (i - 30) * 1.1;
      const outY = 132 + (dev - 36) * 1.6;
      const cols = ['#ef4444','#f97316','#eab308','#22c55e','#3b82f6','#6366f1','#a855f7'];
      box.innerHTML = `
        <svg id="prSvg" viewBox="0 0 560 270" style="width:100%;max-height:270px;background:#faf8f3;border-radius:16px;border:2px solid var(--border)">
          <polygon points="280,42 155,216 405,216" fill="rgba(186,230,253,0.45)" stroke="#0284c7" stroke-width="3"/>
          <line x1="65" y1="${inY}" x2="215" y2="138" stroke="#1e293b" stroke-width="4"/>
          <line x1="215" y1="138" x2="345" y2="${132+(r1-26)*0.6}" stroke="#0f766e" stroke-width="3.2"/>
          ${cols.map((c,k)=>`<line x1="345" y1="${132+(r1-26)*0.6}" x2="495" y2="${outY-18+k*9}" stroke="${c}" stroke-width="3"/>`).join('')}
          <text x="280" y="252" text-anchor="middle" font-family="monospace" font-size="12" font-weight="700">A=60° · ∠i=${i}° · ∠r₁=${r1.toFixed(1)}° · ∠e=${e}° · Deviation δ=${dev}° (min ≈ 37° near 49°!)</text>
        </svg>
        <div class="sim-controls">
          <div class="ctrl-group"><label>Angle of Incidence ∠i (${i}°)</label><input type="range" min="32" max="70" value="${i}" oninput="window._prI(this.value)"/></div>
          <button class="btn-primary" style="padding:10px 18px;font-size:15px;" onclick="captureSvgElement(document.getElementById('prSvg'), 'Prism Deviation ∠i=${i}°')">📷 Capture Ray Diagram</button>
        </div>
      `;
    };
    window._prI = v => { i = Number(v); render(); };
    render();
  }

  function simElectric10(box, exp) {
    let V = 6, r1 = 6, r2 = 12, mode = exp.id === 51 ? 'parallel' : 'series', sw = true;
    const render = () => {
      const Req = exp.id >= 50 ? (mode === 'series' ? r1 + r2 : +((r1*r2)/(r1+r2)).toFixed(2)) : r1;
      const I = sw ? +(V / Req).toFixed(2) : 0;
      const wires = mode === 'parallel' && exp.id >= 50
        ? `<rect x="210" y="42" width="140" height="22" rx="4" fill="#fde68a" stroke="#b45309" stroke-width="2"/><text x="280" y="57" text-anchor="middle" font-family="monospace" font-size="11" font-weight="700">R₁=${r1}Ω</text>
           <line x1="175" y1="53" x2="210" y2="53" stroke="#1e293b" stroke-width="3"/><line x1="350" y1="53" x2="385" y2="53" stroke="#1e293b" stroke-width="3"/>
           <rect x="210" y="84" width="140" height="22" rx="4" fill="#bbf7d0" stroke="#15803d" stroke-width="2"/><text x="280" y="99" text-anchor="middle" font-family="monospace" font-size="11" font-weight="700">R₂=${r2}Ω</text>
           <line x1="175" y1="53" x2="175" y2="95" stroke="#1e293b" stroke-width="3"/><line x1="385" y1="53" x2="385" y2="95" stroke="#1e293b" stroke-width="3"/>
           <line x1="175" y1="95" x2="210" y2="95" stroke="#1e293b" stroke-width="3"/><line x1="350" y1="95" x2="385" y2="95" stroke="#1e293b" stroke-width="3"/>`
        : `<rect x="195" y="54" width="${exp.id>=50?76:165}" height="24" rx="4" fill="#fde68a" stroke="#b45309" stroke-width="2"/><text x="${exp.id>=50?233:277}" y="70" text-anchor="middle" font-family="monospace" font-size="11" font-weight="700">R₁=${r1}Ω</text>
           ${exp.id>=50?`<line x1="271" y1="66" x2="294" y2="66" stroke="#1e293b" stroke-width="3"/><rect x="294" y="54" width="76" height="24" rx="4" fill="#bbf7d0" stroke="#15803d" stroke-width="2"/><text x="332" y="70" text-anchor="middle" font-family="monospace" font-size="11" font-weight="700">R₂=${r2}Ω</text>`:''}`;
      box.innerHTML = `
        <svg id="elecCircSvg" viewBox="0 0 560 225" style="width:100%;max-height:240px;background:#faf8f3;border-radius:16px;border:2px solid var(--border)">
          <path d="${mode==='parallel' && exp.id>=50 ? 'M110,66 L175,66 M385,66 L450,66 L450,175 L110,175 L110,66' : 'M110,66 L195,66 M370,66 L450,66 L450,175 L110,175 L110,66'}" fill="none" stroke="#1e293b" stroke-width="3.2"/>
          ${wires}
          <circle cx="450" cy="122" r="20" fill="#dbeafe" stroke="#1d4ed8" stroke-width="2.5"/><text x="450" y="126" text-anchor="middle" font-family="monospace" font-size="12" font-weight="700">A</text>
          <text x="480" y="126" font-family="monospace" font-size="11" font-weight="700" fill="#1d4ed8">${I}A</text>
          <rect x="240" y="156" width="80" height="38" rx="8" fill="#0f172a"/><text x="280" y="180" text-anchor="middle" font-family="monospace" font-size="13" font-weight="700" fill="#fde047">${V} V</text>
          <circle cx="110" cy="122" r="18" fill="${sw?'#dcfce7':'#fee2e2'}" stroke="${sw?'#16a34a':'#dc2626'}" stroke-width="2.5"/><text x="110" y="126" text-anchor="middle" font-family="monospace" font-size="10.5" font-weight="700">${sw?'ON':'OFF'}</text>
          ${sw?[0,1,2,3].map(i=>`<circle cx="${145+i*88}" cy="175" r="4" fill="#2563eb"/>`).join(''):''}
          <text x="280" y="213" text-anchor="middle" font-family="monospace" font-size="12" font-weight="700">Req = ${Req} Ω · I = V/R = ${I} A · Power P = VI = ${(V*I).toFixed(1)} W</text>
        </svg>
        <div class="readout-row" style="margin-top:10px;">
          <div class="readout"><small>Voltage (V)</small><strong>${V} V</strong></div>
          <div class="readout"><small>Current (I)</small><strong>${I} A</strong></div>
          <div class="readout"><small>Equiv. R</small><strong>${Req} Ω</strong></div>
          <div class="readout"><small>Power</small><strong>${(V*I).toFixed(1)} W</strong></div>
        </div>
        <div class="sim-controls">
          <button class="btn-primary" style="padding:9px 15px;" onclick="window._eSw()">${sw?'⏹ Open Switch':'⚡ Close Switch'}</button>
          <div class="ctrl-group"><label>Battery V (${V} V)</label><input type="range" min="1" max="12" value="${V}" oninput="window._eV(this.value)"/></div>
          <div class="ctrl-group"><label>R₁ (${r1} Ω)</label><input type="range" min="2" max="20" value="${r1}" oninput="window._eR1(this.value)"/></div>
          ${exp.id>=50?`<div class="ctrl-group"><label>R₂ (${r2} Ω)</label><input type="range" min="2" max="20" value="${r2}" oninput="window._eR2(this.value)"/></div><div class="seg-btns"><button class="seg-btn ${mode==='series'?'active':''}" onclick="window._eM('series')">Series</button><button class="seg-btn ${mode==='parallel'?'active':''}" onclick="window._eM('parallel')">Parallel</button></div>`:''}
          <button class="btn-secondary" style="padding:9px 14px;" onclick="captureSvgElement(document.getElementById('elecCircSvg'), 'Circuit Exp ${exp.id}')">📷 Capture</button>
        </div>
      `;
    };
    window._eV = v => { V = Number(v); render(); };
    window._eR1 = v => { r1 = Number(v); render(); };
    window._eR2 = v => { r2 = Number(v); render(); };
    window._eM = m => { mode = m; render(); };
    window._eSw = () => { sw = !sw; playChime(sw?780:380); render(); };
    render();
  }

  function simMagnet10(box, exp) {
    let pos = 0, flipped = false, turns = 8;
    const render = () => {
      let inner = '';
      if (exp.id === 56) {
        const defl = pos === 0 ? 0 : Math.max(-52, Math.min(52, pos * 5));
        const rad = (defl - 90) * Math.PI / 180;
        inner = `<rect x="${90+pos*6}" y="106" width="68" height="36" rx="4" fill="#dc2626"/><text x="${124+pos*6}" y="130" text-anchor="middle" fill="#fff" font-family="monospace" font-size="14" font-weight="700">N</text>
          <rect x="${158+pos*6}" y="106" width="68" height="36" rx="4" fill="#1d4ed8"/><text x="${192+pos*6}" y="130" text-anchor="middle" fill="#fff" font-family="monospace" font-size="14" font-weight="700">S</text>
          ${[0,1,2,3,4].map(i=>`<ellipse cx="${265+i*12}" cy="124" rx="7" ry="40" fill="none" stroke="#b45309" stroke-width="4"/>`).join('')}
          <path d="M265,84 L388,84 L388,96 M313,164 L388,164 L388,152" fill="none" stroke="#b45309" stroke-width="2.6"/>
          <circle cx="430" cy="124" r="54" fill="#fff" stroke="#1e293b" stroke-width="3.5"/>
          <line x1="430" y1="124" x2="${430+Math.cos(rad)*42}" y2="${124+Math.sin(rad)*42}" stroke="#dc2626" stroke-width="3.5" stroke-linecap="round"/>
          <text x="430" y="160" text-anchor="middle" font-family="monospace" font-size="11" font-weight="700">G: ${defl}°</text>
          <text x="280" y="232" text-anchor="middle" font-family="monospace" font-size="12.5" font-weight="700">${defl===0?'Move magnet in/out to induce current in coil!':`Faraday Induction! Galvanometer needle deflects ${defl}°`}</text>`;
      } else if (exp.id === 53) {
        inner = `<rect x="135" y="70" width="290" height="108" rx="14" fill="#f1f5f9" stroke="#64748b" stroke-width="2.5"/>
          ${[26,50,74].map(r=>`<ellipse cx="280" cy="124" rx="${r*1.8}" ry="${r*0.58}" fill="none" stroke="#7c3aed" stroke-width="2.2" stroke-dasharray="6 3"/>`).join('')}
          <line x1="280" y1="16" x2="280" y2="212" stroke="#1e293b" stroke-width="7"/>
          <text x="280" y="236" text-anchor="middle" font-family="monospace" font-size="12.5" font-weight="700">Current ${flipped?'DOWN ↓ (Clockwise circles)':'UP ↑ (Anticlockwise circles — Right-Hand Thumb Rule!)'}</text>`;
      } else if (exp.id === 54) {
        inner = `<rect x="165" y="108" width="230" height="32" rx="6" fill="#64748b" stroke="#1e293b" stroke-width="2.5"/>
          ${Array.from({length:turns},(_,i)=>`<ellipse cx="${182+i*(196/turns)}" cy="124" rx="7" ry="26" fill="none" stroke="#b45309" stroke-width="3.5"/>`).join('')}
          <text x="280" y="192" text-anchor="middle" font-family="monospace" font-size="12" fill="#0f766e" font-weight="700">📎 Paperclips attracted: ${flipped?0:turns*2}</text>
          <text x="280" y="234" text-anchor="middle" font-family="monospace" font-size="12.5" font-weight="700">Solenoid (${turns} turns) · Power ${flipped?'OFF (No magnetism)':'ON (Strong Electromagnet!)'}</text>`;
      } else if (exp.id === 55) {
        const kick = flipped ? -36 : 36;
        inner = `<path d="M190,56 L190,185 Q190,210 215,210 L345,210 Q370,210 370,185 L370,56" fill="none" stroke="#475569" stroke-width="22"/>
          <rect x="${268+kick}" y="82" width="24" height="72" rx="5" fill="#f59e0b" stroke="#78350f" stroke-width="2.5"/>
          <text x="280" y="236" text-anchor="middle" font-family="monospace" font-size="12.5" font-weight="700">Conductor kicks ${flipped?'LEFT ←':'RIGHT →'} (Fleming's Left-Hand Rule!)</text>`;
      } else {
        inner = `<rect x="190" y="100" width="90" height="44" rx="5" fill="${flipped?'#1d4ed8':'#dc2626'}"/><text x="235" y="128" text-anchor="middle" fill="#fff" font-family="monospace" font-size="16" font-weight="700">${flipped?'S':'N'}</text>
          <rect x="280" y="100" width="90" height="44" rx="5" fill="${flipped?'#dc2626':'#1d4ed8'}"/><text x="325" y="128" text-anchor="middle" fill="#fff" font-family="monospace" font-size="16" font-weight="700">${flipped?'N':'S'}</text>
          <path d="M195,100 C195,28 365,28 365,100" fill="none" stroke="#7c3aed" stroke-width="2.5" stroke-dasharray="5 3"/>
          <path d="M195,144 C195,216 365,216 365,144" fill="none" stroke="#7c3aed" stroke-width="2.5" stroke-dasharray="5 3"/>
          <text x="280" y="238" text-anchor="middle" font-family="monospace" font-size="12.5" font-weight="700">Field lines: ${flipped?'Reversed! S ← N':'Outside N → S · Inside S → N (Closed loops!)'}</text>`;
      }
      box.innerHTML = `
        <svg id="mgSvg" viewBox="0 0 560 250" style="width:100%;max-height:255px;background:#faf8f3;border-radius:16px;border:2px solid var(--border)">${inner}</svg>
        <div class="sim-controls">
          ${exp.id===56?`<div class="ctrl-group"><label>Move Magnet Speed/Pos (${pos})</label><input type="range" min="-10" max="10" value="${pos}" oninput="window._mgP(this.value)"/></div>`:''}
          ${exp.id===54?`<div class="ctrl-group"><label>Coil Turns (${turns})</label><input type="range" min="4" max="14" value="${turns}" oninput="window._mgT(this.value)"/></div>`:''}
          ${exp.id!==56?`<button class="btn-primary" onclick="window._mgF()">⇄ ${exp.id===54?'Toggle Current ON/OFF':'Reverse Polarity / Current'}</button>`:''}
          <button class="btn-secondary" onclick="captureSvgElement(document.getElementById('mgSvg'), 'Magnetic Field Exp ${exp.id}')">📷 Capture</button>
        </div>
      `;
    };
    window._mgP = v => { pos = Number(v); render(); };
    window._mgT = v => { turns = Number(v); render(); };
    window._mgF = () => { flipped = !flipped; playChime(flipped?440:720); render(); };
    render();
  }

  window.pickMcq = function (qi, oi) {
    state.mcqAnswers[qi] = oi;
    state.revealedAnswers.add(qi);
    const ok = oi === state.exp.questions[qi].correct;
    playChime(ok ? 784 : 260, 0.12);
    toast(ok ? '✓ Correct answer!' : 'Not quite — check the highlighted correct option.');
    renderStage();
  };
  window.toggleAns = function (qi) {
    if (state.revealedAnswers.has(qi)) state.revealedAnswers.delete(qi);
    else state.revealedAnswers.add(qi);
    renderStage();
  };
  window.finishExperiment = function () {
    if (state.exp) {
      completedSet.add(state.exp.id);
      saveCompleted();
      playChime(880, 0.22);
      toast(`🎉 Experiment ${state.exp.id} marked Complete!`);
    }
    showDashboard();
  };

  /* ---------- Wire Dashboard Tabs, Splash & Search ---------- */
  document.addEventListener('DOMContentLoaded', () => {
    $('#unitTabs').addEventListener('click', e => {
      const btn = e.target.closest('.tab');
      if (!btn) return;
      document.querySelectorAll('#unitTabs .tab').forEach(t => t.classList.remove('active'));
      btn.classList.add('active');
      state.unitFilter = btn.dataset.unit;
      renderDashboard();
    });
    $('#searchInput').addEventListener('input', e => {
      state.search = e.target.value;
      renderDashboard();
    });
    updateClassCards();
    // Auto-transition from entry splash animation to Class 9 / Class 10 selector
    setTimeout(() => {
      if (!$('#entrySplash')?.classList.contains('gone')) {
        window.dismissSplash();
      }
    }, 2350);
  });
})();
