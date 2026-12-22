/* ==========================================================================
   MECEPY BAR 2.0 — Proceduralny Silnik Dźwiękowy (Web Audio API)
   Synteza fizyczna: nalewanie płynu (rezonans wnęki + bąbelki Minnaerta),
   musowanie CO₂, 5 rodzajów lodu, shaker, mieszanie łyżką, szkło, butelki,
   ruletka, akordy ocen i mikro-interakcje UI. Zero zewnętrznych plików audio.
   Eksport globalny: window.BarSound
   ========================================================================== */
(function () {
  'use strict';

  const STORAGE_KEY = 'mecepy_bar_sound_v1';

  const state = {
    enabled: true,
    volume: 0.65, // 0.0 – 1.0
    ctx: null,
    masterGain: null,
    compressor: null,
    buffers: null,
    lastThrottle: Object.create(null)
  };

  // --- ODCZYT / ZAPIS PREFERENCJI ---
  function loadPrefs() {
    try {
      const raw = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
      if (raw && typeof raw === 'object') {
        if (typeof raw.enabled === 'boolean') state.enabled = raw.enabled;
        if (typeof raw.volume === 'number' && Number.isFinite(raw.volume)) {
          state.volume = Math.max(0, Math.min(1, raw.volume));
        }
      }
    } catch (e) {}
  }

  function savePrefs() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({
        enabled: state.enabled,
        volume: Math.round(state.volume * 100) / 100
      }));
    } catch (e) {}
  }

  loadPrefs();

  // --- INICJALIZACJA AUDIO CONTEXT I BUFORÓW SZUMU ---
  function ensureContext() {
    if (!state.enabled || state.volume <= 0.001) return null;

    if (!state.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      try {
        const ctx = new AudioCtx();
        const compressor = ctx.createDynamicsCompressor();
        compressor.threshold.setValueAtTime(-16, ctx.currentTime);
        compressor.knee.setValueAtTime(18, ctx.currentTime);
        compressor.ratio.setValueAtTime(6, ctx.currentTime);
        compressor.attack.setValueAtTime(0.004, ctx.currentTime);
        compressor.release.setValueAtTime(0.14, ctx.currentTime);

        const masterGain = ctx.createGain();
        masterGain.gain.setValueAtTime(state.volume * 0.85, ctx.currentTime);

        masterGain.connect(compressor);
        compressor.connect(ctx.destination);

        state.ctx = ctx;
        state.masterGain = masterGain;
        state.compressor = compressor;
        state.buffers = buildNoiseBuffers(ctx);
      } catch (e) {
        return null;
      }
    }

    if (state.ctx && state.ctx.state === 'suspended') {
      try { state.ctx.resume(); } catch (e) {}
    }

    return state.ctx;
  }

  function buildNoiseBuffers(ctx) {
    const sr = ctx.sampleRate;
    const len = Math.floor(sr * 2.2);

    // 1. Szum biały (bąbelki CO₂, metaliczny połysk shakera, crusta)
    const white = ctx.createBuffer(1, len, sr);
    const wData = white.getChannelData(0);
    for (let i = 0; i < len; i++) {
      wData[i] = Math.random() * 2 - 1;
    }

    // 2. Szum różowy — filtr Paula Kelleta (ciepły, naturalny dla cieczy i lodu)
    const pink = ctx.createBuffer(1, len, sr);
    const pData = pink.getChannelData(0);
    let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
    for (let i = 0; i < len; i++) {
      const x = Math.random() * 2 - 1;
      b0 = 0.99886 * b0 + x * 0.0555179;
      b1 = 0.99332 * b1 + x * 0.0750759;
      b2 = 0.96900 * b2 + x * 0.1538520;
      b3 = 0.86650 * b3 + x * 0.3104856;
      b4 = 0.55000 * b4 + x * 0.5329522;
      b5 = -0.7616 * b5 - x * 0.0168980;
      pData[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + x * 0.5362) * 0.11;
      b6 = x * 0.115926;
    }

    // 3. Szum brązowy (głębokie tło gęstych syropów, drewniany blat, ciężki lód)
    const brown = ctx.createBuffer(1, len, sr);
    const brData = brown.getChannelData(0);
    let lastOut = 0;
    for (let i = 0; i < len; i++) {
      const x = Math.random() * 2 - 1;
      lastOut = (lastOut + 0.02 * x) / 1.02;
      brData[i] = Math.max(-1, Math.min(1, lastOut * 3.4));
    }

    return { white, pink, brown };
  }

  function unlock() {
    if (!state.enabled) return;
    if (!state.ctx) {
      ensureContext();
    } else if (state.ctx.state === 'suspended') {
      try { state.ctx.resume(); } catch (e) {}
    }
  }

  // Automatyczne odblokowanie audio przy pierwszej interakcji z dokumentem
  function bindAutoUnlock() {
    const onFirstGesture = () => {
      unlock();
      window.removeEventListener('pointerdown', onFirstGesture, true);
      window.removeEventListener('keydown', onFirstGesture, true);
    };
    window.addEventListener('pointerdown', onFirstGesture, { capture: true, passive: true });
    window.addEventListener('keydown', onFirstGesture, { capture: true, passive: true });
  }
  bindAutoUnlock();

  // --- HELPERY SYNTEZY I PANORAMY ---
  function canRun(key, minIntervalMs) {
    const now = performance.now();
    const prev = state.lastThrottle[key] || 0;
    if (now - prev < minIntervalMs) return false;
    state.lastThrottle[key] = now;
    return true;
  }

  function clamp(v, min, max) {
    return Math.max(min, Math.min(max, v));
  }

  function rand(min, max) {
    return min + Math.random() * (max - min);
  }

  function connectOut(ctx, node, pan = 0) {
    if (!state.masterGain) return;
    if (pan !== 0 && typeof ctx.createStereoPanner === 'function') {
      const panner = ctx.createStereoPanner();
      panner.pan.setValueAtTime(clamp(pan, -0.85, 0.85), ctx.currentTime);
      node.connect(panner);
      panner.connect(state.masterGain);
    } else {
      node.connect(state.masterGain);
    }
  }

  function createNoiseSource(ctx, type = 'pink') {
    const src = ctx.createBufferSource();
    src.buffer = (state.buffers && state.buffers[type]) || state.buffers.pink;
    src.loop = true;
    return src;
  }

  // Krótki ton harmoniczny z czystym opadaniem wykładniczym
  function playTone(ctx, {
    freq = 440,
    endFreq = null,
    startTime = null,
    duration = 0.14,
    attack = 0.004,
    gain = 0.12,
    wave = 'sine',
    pan = 0
  }) {
    const t0 = startTime != null ? startTime : ctx.currentTime;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();

    osc.type = wave;
    osc.frequency.setValueAtTime(Math.max(30, freq), t0);
    if (endFreq != null && endFreq !== freq) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(30, endFreq), t0 + Math.max(0.015, duration));
    }

    const peak = Math.max(0.0005, gain);
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.linearRampToValueAtTime(peak, t0 + Math.min(attack, duration * 0.4));
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + duration);

    osc.connect(g);
    connectOut(ctx, g, pan);

    osc.start(t0);
    osc.stop(t0 + duration + 0.03);
  }

  // Pojedynczy rezonansowy bąbelek powietrza przy nalewaniu (Minnaert chirp)
  function scheduleLiquidBubble(ctx, t0, baseFreq, amp, pan) {
    const dur = rand(0.018, 0.044);
    const fStart = clamp(baseFreq * rand(0.82, 1.18), 260, 3200);
    const fEnd = clamp(fStart * rand(1.45, 2.05), 420, 4800);
    playTone(ctx, {
      freq: fStart,
      endFreq: fEnd,
      startTime: t0,
      duration: dur,
      attack: 0.003,
      gain: amp,
      wave: 'sine',
      pan
    });
  }

  // Pojedyncze krystaliczne uderzenie szkła / lodu (nieharmoniczne składowe)
  function scheduleCrystalClink(ctx, t0, baseFreq = 2400, gain = 0.09, decay = 0.15, pan = 0) {
    const ratios = [1.0, 1.47, 2.21, 3.09];
    const weights = [1.0, 0.56, 0.28, 0.14];
    ratios.forEach((r, idx) => {
      const f = baseFreq * r * rand(0.985, 1.015);
      if (f > 11000) return;
      playTone(ctx, {
        freq: f,
        startTime: t0,
        duration: decay * (1 - idx * 0.18),
        attack: 0.002,
        gain: gain * weights[idx],
        wave: 'sine',
        pan
      });
    });
  }

  // =========================================================================
  // 1. NALEWANIE PŁYNU (GŁÓWNY EFEKT BAROWY)
  // =========================================================================
  function playPour(opts = {}) {
    const ctx = ensureContext();
    if (!ctx || !canRun('pour', 75)) return;

    const now = ctx.currentTime;
    const prevFill = clamp(Number(opts.prevFillRatio) || 0, 0, 0.95);
    const nextFill = clamp(Number(opts.fillRatio) || Math.min(1, prevFill + 0.22), prevFill + 0.04, 1);
    const dur = clamp(Number(opts.duration) || 0.62, 0.28, 1.4);
    const density = clamp(Number(opts.density) || 1.0, 0.85, 1.4);
    const isFizz = Boolean(opts.isFizz);
    const isCreamy = Boolean(opts.isCreamy);
    const isThick = density >= 1.18 || isCreamy;
    const volScale = clamp(Number(opts.volume) || 1, 0.2, 1.3);

    // Gęste syropy/kremy mają niższy, cieplejszy rezonans i wolniejsze bulgotanie
    const viscFactor = isThick ? 0.72 : 1.0;

    // A. Główny strumień cieczy (szum różowy przez 2 ruchome filtry wnęki szkła)
    const src = createNoiseSource(ctx, isThick ? 'brown' : 'pink');

    const cavityF1 = ctx.createBiquadFilter();
    cavityF1.type = 'bandpass';
    cavityF1.Q.setValueAtTime(isThick ? 3.2 : 5.4, now);
    const f1Start = (380 + prevFill * 520) * viscFactor;
    const f1End = (460 + nextFill * 760) * viscFactor;
    cavityF1.frequency.setValueAtTime(f1Start, now);
    cavityF1.frequency.exponentialRampToValueAtTime(f1End, now + dur);

    const cavityF2 = ctx.createBiquadFilter();
    cavityF2.type = 'bandpass';
    cavityF2.Q.setValueAtTime(isThick ? 2.2 : 3.6, now);
    cavityF2.frequency.setValueAtTime(f1Start * 2.15, now);
    cavityF2.frequency.exponentialRampToValueAtTime(f1End * 2.25, now + dur);

    const streamGain1 = ctx.createGain();
    const streamGain2 = ctx.createGain();
    const g1Peak = (isThick ? 0.28 : 0.22) * volScale;
    const g2Peak = (isThick ? 0.08 : 0.12) * volScale;

    streamGain1.gain.setValueAtTime(0.0001, now);
    streamGain1.gain.linearRampToValueAtTime(g1Peak, now + 0.06);
    streamGain1.gain.setValueAtTime(g1Peak * 0.92, now + dur * 0.78);
    streamGain1.gain.exponentialRampToValueAtTime(0.0001, now + dur + 0.06);

    streamGain2.gain.setValueAtTime(0.0001, now);
    streamGain2.gain.linearRampToValueAtTime(g2Peak, now + 0.07);
    streamGain2.gain.exponentialRampToValueAtTime(0.0001, now + dur + 0.05);

    // Subtelna modulacja falowania strugi (naturalne "bulgotanie")
    const lfo = ctx.createOscillator();
    const lfoGain = ctx.createGain();
    lfo.frequency.setValueAtTime(isThick ? 7.5 : 13.5, now);
    lfoGain.gain.setValueAtTime(g1Peak * 0.24, now);
    lfo.connect(lfoGain);
    lfoGain.connect(streamGain1.gain);

    src.connect(cavityF1);
    cavityF1.connect(streamGain1);
    connectOut(ctx, streamGain1, -0.08);

    src.connect(cavityF2);
    cavityF2.connect(streamGain2);
    connectOut(ctx, streamGain2, 0.08);

    const offset = Math.random() * 0.8;
    src.start(now, offset);
    src.stop(now + dur + 0.1);
    lfo.start(now);
    lfo.stop(now + dur + 0.1);

    // B. Kropelki i pęcherzyki na powierzchni (Minnaert resonance chirps)
    const bubbleCount = isThick ? Math.round(dur * 11) : Math.round(dur * 20);
    for (let i = 0; i < bubbleCount; i++) {
      const frac = i / Math.max(1, bubbleCount);
      const t = now + 0.03 + frac * (dur - 0.06) + rand(-0.012, 0.014);
      const curLevel = prevFill + (nextFill - prevFill) * frac;
      const bFreq = (540 + curLevel * 920) * viscFactor;
      const bAmp = (isThick ? 0.036 : 0.048) * volScale * rand(0.65, 1.2);
      scheduleLiquidBubble(ctx, Math.max(now, t), bFreq, bAmp, rand(-0.22, 0.22));
    }

    // C. Miękkie "plusknięcie" na początku strugi
    playTone(ctx, {
      freq: 290 * viscFactor,
      endFreq: 680 * viscFactor,
      startTime: now + 0.015,
      duration: 0.055,
      attack: 0.005,
      gain: 0.06 * volScale,
      wave: 'sine',
      pan: 0
    });

    // D. Jeśli składnik gazowany — od razu dograj realistyczne musowanie CO₂
    if (isFizz) {
      playFizz({
        delay: dur * 0.45,
        duration: 1.05,
        intensity: 0.88 * volScale
      });
    }
  }

  // =========================================================================
  // 2. MUSOWANIE I BĄBELKI CO₂ (PROSECCO, TONIK, COLA, PIWO)
  // =========================================================================
  function playFizz(opts = {}) {
    const ctx = ensureContext();
    if (!ctx) return;

    const delay = Math.max(0, Number(opts.delay) || 0);
    const dur = clamp(Number(opts.duration) || 0.95, 0.25, 2.2);
    const intensity = clamp(Number(opts.intensity) || 0.78, 0.2, 1.2);
    const t0 = ctx.currentTime + delay;

    // Delikatny szum piany gazowanej (wysokopasmowy)
    const src = createNoiseSource(ctx, 'white');
    const hp = ctx.createBiquadFilter();
    hp.type = 'highpass';
    hp.frequency.setValueAtTime(5200, t0);

    const lp = ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.setValueAtTime(11800, t0);

    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.linearRampToValueAtTime(0.055 * intensity, t0 + 0.09);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);

    src.connect(hp);
    hp.connect(lp);
    lp.connect(g);
    connectOut(ctx, g, 0);

    src.start(t0, Math.random() * 0.9);
    src.stop(t0 + dur + 0.06);

    // Pojedyncze iskierki pękających bąbelków w stereo
    const pops = Math.round(16 + dur * 16);
    for (let i = 0; i < pops; i++) {
      const pt = t0 + rand(0.02, dur * 0.92);
      const decayFactor = 1 - ((pt - t0) / dur) * 0.55;
      const popFreq = rand(3200, 7800);
      playTone(ctx, {
        freq: popFreq,
        endFreq: popFreq * rand(1.12, 1.38),
        startTime: pt,
        duration: rand(0.008, 0.019),
        attack: 0.0015,
        gain: 0.026 * intensity * decayFactor * rand(0.5, 1.25),
        wave: 'sine',
        pan: rand(-0.48, 0.48)
      });
    }
  }

  // =========================================================================
  // 3. LÓD W SZKLE (5 TRYBÓW: NONE / CUBES / BIG_CUBE / CRUSHED / FROZEN)
  // =========================================================================
  function playIce(iceType = 'cubes') {
    const ctx = ensureContext();
    if (!ctx || !canRun('ice', 90)) return;

    const now = ctx.currentTime;
    const type = String(iceType || 'cubes').toLowerCase();

    if (type === 'none') {
      playClick();
      return;
    }

    if (type === 'big_cube') {
      // Ciężka bryła opadająca na dno szkła Old Fashioned
      playTone(ctx, { freq: 165, endFreq: 72, startTime: now, duration: 0.11, attack: 0.002, gain: 0.16, wave: 'triangle' });
      scheduleCrystalClink(ctx, now + 0.012, 1780, 0.1, 0.24, -0.08);
      scheduleCrystalClink(ctx, now + 0.065, 2240, 0.055, 0.16, 0.1);
      scheduleLiquidBubble(ctx, now + 0.04, 460, 0.045, 0);
      return;
    }

    if (type === 'crushed') {
      // Sypanie kruszonego lodu (szeleszczące kryształki + chrupnięcia)
      const src = createNoiseSource(ctx, 'white');
      const bp = ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.setValueAtTime(3400, now);
      bp.Q.setValueAtTime(1.4, now);

      const g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, now);
      g.gain.linearRampToValueAtTime(0.14, now + 0.04);
      g.gain.exponentialRampToValueAtTime(0.0001, now + 0.34);

      src.connect(bp);
      bp.connect(g);
      connectOut(ctx, g, 0);
      src.start(now, Math.random());
      src.stop(now + 0.38);

      for (let i = 0; i < 8; i++) {
        const t = now + i * 0.032 + rand(0, 0.016);
        scheduleCrystalClink(ctx, t, rand(3400, 5200), 0.035, 0.055, rand(-0.35, 0.35));
      }
      return;
    }

    if (type === 'frozen') {
      // Gładki sorbet / krótkie zakręcenie blendera
      const src = createNoiseSource(ctx, 'pink');
      const bp = ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.setValueAtTime(620, now);
      bp.frequency.exponentialRampToValueAtTime(1450, now + 0.16);
      bp.frequency.exponentialRampToValueAtTime(520, now + 0.42);
      bp.Q.setValueAtTime(2.0, now);

      const g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, now);
      g.gain.linearRampToValueAtTime(0.14, now + 0.06);
      g.gain.exponentialRampToValueAtTime(0.0001, now + 0.44);

      src.connect(bp);
      bp.connect(g);
      connectOut(ctx, g, 0);
      src.start(now, Math.random());
      src.stop(now + 0.48);

      playTone(ctx, { freq: 180, endFreq: 310, startTime: now, duration: 0.22, attack: 0.03, gain: 0.045, wave: 'sawtooth' });
      return;
    }

    // Domyślne: kostki lodu (cubes) — 3–4 krystaliczne obicia o ścianki szkła
    const hits = [
      { dt: 0.0,   f: 2550, amp: 0.085, dec: 0.17, pan: -0.2 },
      { dt: 0.065, f: 3120, amp: 0.072, dec: 0.14, pan:  0.18 },
      { dt: 0.125, f: 2790, amp: 0.06,  dec: 0.12, pan: -0.06 },
      { dt: 0.195, f: 3480, amp: 0.042, dec: 0.09, pan:  0.12 }
    ];
    hits.forEach((h) => {
      scheduleCrystalClink(ctx, now + h.dt, h.f * rand(0.96, 1.04), h.amp, h.dec, h.pan);
    });
  }

  // =========================================================================
  // 4. SHAKER I MIESZANIE ŁYŻKĄ BARMAŃSKĄ
  // =========================================================================
  function playShake(duration = 0.62) {
    const ctx = ensureContext();
    if (!ctx || !canRun('shake', 220)) return;

    const now = ctx.currentTime;
    const strokes = 5;
    const step = clamp(duration, 0.4, 1.0) / strokes;

    for (let i = 0; i < strokes; i++) {
      const t = now + i * step;
      const pan = i % 2 === 0 ? -0.28 : 0.28;
      const accent = i === strokes - 1 ? 1.1 : (i % 2 === 0 ? 1.0 : 0.82);

      // Szum lodu i cieczy w metalowym kubku
      const src = createNoiseSource(ctx, 'pink');
      const bp = ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.setValueAtTime(i % 2 === 0 ? 2450 : 2850, t);
      bp.Q.setValueAtTime(1.8, t);

      const g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, t);
      g.gain.linearRampToValueAtTime(0.19 * accent, t + 0.018);
      g.gain.exponentialRampToValueAtTime(0.0001, t + step * 0.86);

      src.connect(bp);
      bp.connect(g);
      connectOut(ctx, g, pan);
      src.start(t, Math.random());
      src.stop(t + step);

      // Uderzenie bryłek lodu o stalową ściankę shakera
      scheduleCrystalClink(ctx, t + 0.012, rand(3300, 4400), 0.045 * accent, 0.05, pan);
    }
  }

  function playStir(duration = 0.64) {
    const ctx = ensureContext();
    if (!ctx || !canRun('stir', 200)) return;

    const now = ctx.currentTime;
    const dur = clamp(duration, 0.4, 1.1);

    // Delikatny ruch cieczy w szklanicy
    const src = createNoiseSource(ctx, 'pink');
    const bp = ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.setValueAtTime(780, now);
    bp.frequency.linearRampToValueAtTime(1060, now + dur * 0.5);
    bp.frequency.linearRampToValueAtTime(720, now + dur);
    bp.Q.setValueAtTime(3.2, now);

    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, now);
    g.gain.linearRampToValueAtTime(0.075, now + 0.09);
    g.gain.exponentialRampToValueAtTime(0.0001, now + dur);

    src.connect(bp);
    bp.connect(g);
    connectOut(ctx, g, 0);
    src.start(now, Math.random());
    src.stop(now + dur + 0.05);

    // 4 subtelne muśnięcia metalowej łyżki o ściankę szkła
    const clinks = 4;
    for (let i = 0; i < clinks; i++) {
      const ct = now + 0.06 + i * ((dur - 0.14) / clinks);
      const pan = Math.sin((i / clinks) * Math.PI * 2) * 0.32;
      scheduleCrystalClink(ctx, ct, 2750 + (i % 2) * 320, 0.048, 0.14, pan);
    }
  }

  // =========================================================================
  // 5. SZKŁO, DODATKI, BUTELKI W MOIM BARKU I WYLEWANIE
  // =========================================================================
  function playGlassSelect() {
    const ctx = ensureContext();
    if (!ctx || !canRun('glass', 65)) return;
    const now = ctx.currentTime;
    // Postawienie szklanki na barze (niskie stuknięcie + krystaliczny dzwonek)
    playTone(ctx, { freq: 148, endFreq: 68, startTime: now, duration: 0.075, attack: 0.002, gain: 0.11, wave: 'triangle' });
    scheduleCrystalClink(ctx, now + 0.008, 2180, 0.072, 0.22, 0);
  }

  function playGlassUpgrade() {
    const ctx = ensureContext();
    if (!ctx || !canRun('glassUp', 160)) return;
    const now = ctx.currentTime;
    scheduleCrystalClink(ctx, now, 1980, 0.07, 0.2, -0.18);
    scheduleCrystalClink(ctx, now + 0.09, 2640, 0.085, 0.26, 0.18);
  }

  function playGarnish(subgroupOrId = '') {
    const ctx = ensureContext();
    if (!ctx || !canRun('garnish', 60)) return;
    const now = ctx.currentTime;
    const key = String(subgroupOrId || '').toLowerCase();

    if (key.includes('rim') || key.includes('rant')) {
      // Posypka / sól / cukier na rancie
      const src = createNoiseSource(ctx, 'white');
      const hp = ctx.createBiquadFilter();
      hp.type = 'highpass';
      hp.frequency.setValueAtTime(4600, now);
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, now);
      g.gain.linearRampToValueAtTime(0.075, now + 0.025);
      g.gain.exponentialRampToValueAtTime(0.0001, now + 0.19);
      src.connect(hp);
      hp.connect(g);
      connectOut(ctx, g, 0);
      src.start(now, Math.random());
      src.stop(now + 0.22);
      return;
    }

    if (key.includes('foam') || key.includes('cream') || key.includes('pian')) {
      // Miękkie nałożenie pianki / bitej śmietany
      const src = createNoiseSource(ctx, 'pink');
      const lp = ctx.createBiquadFilter();
      lp.type = 'lowpass';
      lp.frequency.setValueAtTime(1900, now);
      lp.frequency.exponentialRampToValueAtTime(620, now + 0.22);
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, now);
      g.gain.linearRampToValueAtTime(0.12, now + 0.03);
      g.gain.exponentialRampToValueAtTime(0.0001, now + 0.24);
      src.connect(lp);
      lp.connect(g);
      connectOut(ctx, g, 0);
      src.start(now, Math.random());
      src.stop(now + 0.27);
      return;
    }

    if (key.includes('straw') || key.includes('umbrella') || key.includes('akces')) {
      // Lekkie pstryknięcie słomki o krawędź
      scheduleCrystalClink(ctx, now, 3250, 0.055, 0.09, 0.12);
      return;
    }

    // Domyślny owoc / zioło / szpadka — soczysty plusk w płynie
    playTone(ctx, { freq: 240, endFreq: 690, startTime: now, duration: 0.068, attack: 0.003, gain: 0.09, wave: 'sine' });
    scheduleLiquidBubble(ctx, now + 0.038, 980, 0.036, 0.1);
  }

  function playBottlePlace(added = true) {
    const ctx = ensureContext();
    if (!ctx || !canRun('bottle', 45)) return;
    const now = ctx.currentTime;

    if (added) {
      // Postawienie butelki na drewnianej półce + krystaliczny klik
      playTone(ctx, { freq: 132, endFreq: 62, startTime: now, duration: 0.065, attack: 0.002, gain: 0.12, wave: 'triangle' });
      playTone(ctx, { freq: 520, endFreq: 780, startTime: now + 0.015, duration: 0.075, attack: 0.003, gain: 0.055, wave: 'sine', pan: rand(-0.25, 0.25) });
      scheduleCrystalClink(ctx, now + 0.01, 2450, 0.045, 0.1, rand(-0.2, 0.2));
    } else {
      // Zdjęcie z półki — krótkie miękkie opadnięcie
      playTone(ctx, { freq: 360, endFreq: 210, startTime: now, duration: 0.075, attack: 0.003, gain: 0.06, wave: 'sine' });
    }
  }

  function playClear() {
    const ctx = ensureContext();
    if (!ctx || !canRun('clear', 160)) return;
    const now = ctx.currentTime;

    const src = createNoiseSource(ctx, 'pink');
    const bp = ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.setValueAtTime(1150, now);
    bp.frequency.exponentialRampToValueAtTime(280, now + 0.32);
    bp.Q.setValueAtTime(2.5, now);

    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, now);
    g.gain.linearRampToValueAtTime(0.14, now + 0.04);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 0.35);

    src.connect(bp);
    bp.connect(g);
    connectOut(ctx, g, 0);
    src.start(now, Math.random());
    src.stop(now + 0.38);
  }

  // =========================================================================
  // 6. RULETKA LOSOWANIA I AKORDY OCEN SILNIKA
  // =========================================================================
  function playRouletteTick(progress = 0.5) {
    const ctx = ensureContext();
    if (!ctx || !canRun('rtick', 28)) return;
    const now = ctx.currentTime;
    const p = clamp(Number(progress) || 0, 0, 1);
    const freq = 520 + p * 440;
    playTone(ctx, { freq, endFreq: freq * 0.72, startTime: now, duration: 0.032, attack: 0.001, gain: 0.065, wave: 'triangle', pan: rand(-0.18, 0.18) });
  }

  function playRouletteWin() {
    const ctx = ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    // Toast dwoma kieliszkami + ciepły akord barowy (Cmaj9)
    scheduleCrystalClink(ctx, now, 2320, 0.08, 0.28, -0.2);
    scheduleCrystalClink(ctx, now + 0.025, 2890, 0.07, 0.26, 0.2);

    const notes = [523.25, 659.25, 783.99, 987.77, 1174.66];
    notes.forEach((f, idx) => {
      playTone(ctx, {
        freq: f,
        startTime: now + 0.05 + idx * 0.045,
        duration: 0.34,
        attack: 0.008,
        gain: 0.048,
        wave: 'triangle',
        pan: (idx - 2) * 0.16
      });
    });
  }

  function playRating(score, isDanger = false) {
    const ctx = ensureContext();
    if (!ctx || !canRun('rating', 360)) return;
    const now = ctx.currentTime;
    const val = Number(score) || 0;

    if (isDanger || val < 1.8) {
      // Stłumione ostrzeżenie przy tragicznym/niejadalnym miksie
      playTone(ctx, { freq: 210, endFreq: 165, startTime: now, duration: 0.14, attack: 0.005, gain: 0.065, wave: 'triangle' });
      playTone(ctx, { freq: 162, endFreq: 118, startTime: now + 0.1, duration: 0.19, attack: 0.005, gain: 0.075, wave: 'triangle' });
      return;
    }

    if (val >= 4.4) {
      // Wybitny miks — subtelny krystaliczny akord
      [587.33, 880.0, 1174.66].forEach((f, idx) => {
        playTone(ctx, {
          freq: f,
          startTime: now + idx * 0.045,
          duration: 0.26,
          attack: 0.006,
          gain: 0.042,
          wave: 'sine',
          pan: (idx - 1) * 0.2
        });
      });
    }
  }

  // =========================================================================
  // 7. MIKRO-INTERAKCJE INTERFEJSU
  // =========================================================================
  function playClick() {
    const ctx = ensureContext();
    if (!ctx || !canRun('click', 32)) return;
    const now = ctx.currentTime;
    playTone(ctx, { freq: 620, endFreq: 310, startTime: now, duration: 0.024, attack: 0.001, gain: 0.042, wave: 'sine' });
  }

  function playToggle(isOn = true) {
    const ctx = ensureContext();
    if (!ctx || !canRun('toggle', 40)) return;
    const now = ctx.currentTime;
    playTone(ctx, {
      freq: isOn ? 460 : 540,
      endFreq: isOn ? 690 : 350,
      startTime: now,
      duration: 0.065,
      attack: 0.003,
      gain: 0.055,
      wave: 'sine'
    });
  }

  function playTabSwitch() {
    const ctx = ensureContext();
    if (!ctx || !canRun('tab', 55)) return;
    const now = ctx.currentTime;
    playTone(ctx, { freq: 380, endFreq: 560, startTime: now, duration: 0.055, attack: 0.004, gain: 0.045, wave: 'triangle' });
  }

  function playFav(isFav = true) {
    const ctx = ensureContext();
    if (!ctx || !canRun('fav', 55)) return;
    const now = ctx.currentTime;
    if (isFav) {
      playTone(ctx, { freq: 587.33, startTime: now, duration: 0.09, attack: 0.003, gain: 0.06, wave: 'sine' });
      playTone(ctx, { freq: 880.0, startTime: now + 0.055, duration: 0.16, attack: 0.004, gain: 0.065, wave: 'sine' });
    } else {
      playTone(ctx, { freq: 440, endFreq: 293.66, startTime: now, duration: 0.09, attack: 0.003, gain: 0.05, wave: 'sine' });
    }
  }

  function playDrawer(isOpen = true) {
    const ctx = ensureContext();
    if (!ctx || !canRun('drawer', 90)) return;
    const now = ctx.currentTime;
    const src = createNoiseSource(ctx, 'pink');
    const bp = ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.setValueAtTime(isOpen ? 420 : 1200, now);
    bp.frequency.exponentialRampToValueAtTime(isOpen ? 1350 : 380, now + 0.16);
    bp.Q.setValueAtTime(1.6, now);

    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, now);
    g.gain.linearRampToValueAtTime(0.06, now + 0.035);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 0.18);

    src.connect(bp);
    bp.connect(g);
    connectOut(ctx, g, isOpen ? 0.35 : -0.2);
    src.start(now, Math.random());
    src.stop(now + 0.21);
  }

  function playSliderTick(normVal = 0.5) {
    const ctx = ensureContext();
    if (!ctx || !canRun('slider', 46)) return;
    const now = ctx.currentTime;
    const n = clamp(Number(normVal) || 0.5, 0, 1);
    playTone(ctx, {
      freq: 380 + n * 520,
      startTime: now,
      duration: 0.02,
      attack: 0.001,
      gain: 0.032,
      wave: 'sine'
    });
  }

  function playSuccess() {
    const ctx = ensureContext();
    if (!ctx || !canRun('ok', 120)) return;
    const now = ctx.currentTime;
    playTone(ctx, { freq: 523.25, startTime: now, duration: 0.11, attack: 0.004, gain: 0.055, wave: 'triangle' });
    playTone(ctx, { freq: 783.99, startTime: now + 0.065, duration: 0.18, attack: 0.004, gain: 0.06, wave: 'triangle' });
  }

  function playWarn() {
    const ctx = ensureContext();
    if (!ctx || !canRun('warn', 140)) return;
    const now = ctx.currentTime;
    playTone(ctx, { freq: 310, endFreq: 245, startTime: now, duration: 0.12, attack: 0.003, gain: 0.065, wave: 'triangle' });
  }

  function playTest() {
    const ctx = ensureContext();
    if (!ctx) return;
    scheduleCrystalClink(ctx, ctx.currentTime, 2480, 0.075, 0.22, 0);
  }

  // --- STEROWANIE PUBLICZNE ---
  function isEnabled() {
    return state.enabled;
  }

  function setEnabled(flag) {
    state.enabled = Boolean(flag);
    savePrefs();
    if (state.masterGain && state.ctx) {
      state.masterGain.gain.setTargetAtTime(state.enabled ? state.volume * 0.85 : 0.0001, state.ctx.currentTime, 0.02);
    }
    if (state.enabled) playTest();
    return state.enabled;
  }

  function getVolume() {
    return state.volume;
  }

  function setVolume(vol) {
    const v = clamp(Number(vol), 0, 1);
    if (!Number.isFinite(v)) return state.volume;
    state.volume = v;
    savePrefs();
    if (state.masterGain && state.ctx) {
      state.masterGain.gain.setTargetAtTime(state.enabled ? v * 0.85 : 0.0001, state.ctx.currentTime, 0.02);
    }
    return state.volume;
  }

  window.BarSound = Object.freeze({
    unlock,
    isEnabled,
    setEnabled,
    getVolume,
    setVolume,
    playPour,
    playFizz,
    playIce,
    playShake,
    playStir,
    playGlassSelect,
    playGlassUpgrade,
    playGarnish,
    playBottlePlace,
    playClear,
    playRouletteTick,
    playRouletteWin,
    playRating,
    playClick,
    playToggle,
    playTabSwitch,
    playFav,
    playDrawer,
    playSliderTick,
    playSuccess,
    playWarn,
    playTest
  });
})();
