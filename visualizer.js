/* ==========================================================================
   MECEPY BAR — Silnik Wizualizacji Szklanek i Animacji Nalewania Płynów (SVG)
   Eksport globalny: window.BarVisualizer
   Zależności: window.BarArt, window.BarParser
   ========================================================================== */
(function () {
  'use strict';

  let uidCounter = 0;
  const activePlaybacks = new WeakMap(); // containerEl -> { stop(), timers[] }

  function nextUid(prefix = 'mbv') {
    uidCounter += 1;
    return `${prefix}_${uidCounter}`;
  }

  function escapeHtml(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function injectAuxStyles() {
    if (document.getElementById('mbVisualizerAuxStyles')) return;
    const style = document.createElement('style');
    style.id = 'mbVisualizerAuxStyles';
    style.textContent = `
      .mb-splash-ring {
        transform-box: fill-box;
        transform-origin: center;
        animation: mbSplashPulse 0.72s ease-out both;
      }
      .mb-splash-drop {
        animation: mbSplashDrop 0.65s ease-out both;
      }
      .mb-pour-badge {
        position: absolute;
        left: 50%;
        bottom: 10px;
        transform: translateX(-50%);
        z-index: 6;
        display: inline-flex;
        align-items: center;
        gap: 7px;
        padding: 5px 11px;
        border-radius: 999px;
        background: rgba(8, 11, 18, 0.9);
        border: 1px solid rgba(255, 255, 255, 0.16);
        color: #f3f4f6;
        font-size: 0.73rem;
        font-weight: 700;
        white-space: nowrap;
        pointer-events: none;
        box-shadow: 0 10px 24px -10px rgba(0, 0, 0, 0.95);
        animation: mbFadeUp 0.18s ease both;
      }
      .mb-pour-badge-dot {
        width: 9px;
        height: 9px;
        border-radius: 50%;
        border: 1px solid rgba(255, 255, 255, 0.45);
        flex-shrink: 0;
      }
      @keyframes mbSplashPulse {
        0%   { opacity: 0; transform: scale(0.35); }
        30%  { opacity: 0.85; transform: scale(0.95); }
        100% { opacity: 0; transform: scale(1.65); }
      }
      @keyframes mbSplashDrop {
        0%   { opacity: 0; transform: translate(0, 0) scale(0.6); }
        35%  { opacity: 0.9; transform: translate(var(--dx, 0px), var(--dy, -10px)) scale(1); }
        100% { opacity: 0; transform: translate(calc(var(--dx, 0px) * 1.4), 4px) scale(0.5); }
      }
    `;
    document.head.appendChild(style);
  }

  // --- POMOCNIKI KOLORÓW ---
  function shadeHex(hex, factor) {
    const P = window.BarParser;
    if (!P) return hex;
    const rgb = P.hexToRgb(hex);
    return P.rgbToHex(rgb.r * factor, rgb.g * factor, rgb.b * factor);
  }

  function tintHex(hex, amount) {
    const P = window.BarParser;
    if (!P) return hex;
    const rgb = P.hexToRgb(hex);
    return P.rgbToHex(
      rgb.r + (255 - rgb.r) * amount,
      rgb.g + (255 - rgb.g) * amount,
      rgb.b + (255 - rgb.b) * amount
    );
  }

  function mixLayerSubset(subset) {
    const P = window.BarParser;
    if (!P || !subset.length) return { color: '#38bdf8', opacity: 0.65 };
    let r = 0, g = 0, b = 0, wSum = 0, opSum = 0, mlSum = 0;
    subset.forEach((l) => {
      const rgb = P.hexToRgb(l.color);
      const w = l.ml * Math.pow(Math.max(0.08, l.opacity), 1.35);
      r += rgb.r * w;
      g += rgb.g * w;
      b += rgb.b * w;
      wSum += w;
      opSum += l.opacity * l.ml;
      mlSum += l.ml;
    });
    const color = wSum > 0 ? P.rgbToHex(r / wSum, g / wSum, b / wSum) : '#38bdf8';
    const opacity = mlSum > 0 ? Math.max(0.32, Math.min(0.95, opSum / mlSum + 0.14)) : 0.65;
    return { color, opacity };
  }

  // --- OBLICZENIE POZIOMU POWIERZCHNI PŁYNU W PIXELACH SVG ---
  function computeSurfaceGeometry(shape, fillRatio, hasLiquid, overflow) {
    const innerH = Math.max(24, shape.bottomY - shape.topY);
    if (!hasLiquid || fillRatio <= 0) {
      return {
        liquidHeight: 0,
        surfaceY: shape.bottomY,
        bottomPadY: shape.bottomY + 10
      };
    }

    const maxVisRatio = overflow ? 0.985 : 0.935;
    const clamped = Math.max(0.075, Math.min(maxVisRatio, fillRatio * maxVisRatio));
    const liquidHeight = innerH * clamped;
    const surfaceY = shape.bottomY - liquidHeight;
    return {
      liquidHeight,
      surfaceY,
      bottomPadY: shape.bottomY + 10
    };
  }

  // --- GENEROWANIE WARSTW PŁYNU (MIXED / LAYERED / GRADIENT / FLOAT / HOT) ---
  function renderLiquidContent(metrics, mode, shape, geom, uid) {
    if (!metrics || metrics.liquidMl <= 0 || geom.liquidHeight <= 0) {
      return { defs: '', body: '', topColor: '#38bdf8' };
    }

    const x0 = Math.min(shape.rimLeft, 20) - 12;
    const fullW = 224;
    const sy = geom.surfaceY;
    const lh = geom.liquidHeight;
    const totalH = lh + 12; // zapas pod dno (przycięty przez clipPath)
    const layers = metrics.layers || [];
    let defs = '';
    let body = '';
    let topColor = metrics.mixedColor;

    // 1. TRYB WARSTWOWY (kolejność z przepisu: indeks 0 na dnie -> ostatni u góry)
    if (mode === 'layered' && layers.length > 0) {
      let curBottom = shape.bottomY;
      const rects = [];

      for (let i = 0; i < layers.length; i++) {
        const l = layers[i];
        const segH = Math.max(2, lh * l.ratio);
        const yTop = i === layers.length - 1 ? sy : (curBottom - segH);
        const hDraw = (i === 0 ? segH + 12 : segH + 0.8);
        const op = Math.max(0.42, Math.min(0.97, l.opacity + 0.16));

        rects.push(`
          <rect class="mb-liquid-layer" x="${x0}" y="${yTop.toFixed(2)}" width="${fullW}" height="${hDraw.toFixed(2)}"
            fill="${l.color}" fill-opacity="${op.toFixed(2)}" />
        `);
        if (i < layers.length - 1) {
          rects.push(`
            <line x1="${x0}" y1="${yTop.toFixed(2)}" x2="${x0 + fullW}" y2="${yTop.toFixed(2)}"
              stroke="rgba(255,255,255,0.2)" stroke-width="0.9" />
          `);
        }
        curBottom = yTop;
        topColor = l.color;
      }
      body = rects.join('');
    }
    // 2. TRYB GRADIENT (sortowanie po gęstości: ciężkie syropy na dnie, lekkie u góry)
    else if (mode === 'gradient' && layers.length >= 2) {
      const sorted = layers.slice().sort((a, b) => (b.density || 1) - (a.density || 1));
      const gradId = `${uid}_grd`;
      const stops = [];
      let accum = 0;

      for (let i = 0; i < sorted.length; i++) {
        const l = sorted[i];
        const midPct = Math.max(0, Math.min(100, (accum + l.ratio * 0.5) * 100));
        const op = Math.max(0.42, Math.min(0.97, l.opacity + 0.18));
        if (i === 0) {
          stops.push(`<stop offset="0%" stop-color="${l.color}" stop-opacity="${op.toFixed(2)}" />`);
        }
        stops.push(`<stop offset="${midPct.toFixed(1)}%" stop-color="${l.color}" stop-opacity="${op.toFixed(2)}" />`);
        accum += l.ratio;
        if (i === sorted.length - 1) {
          stops.push(`<stop offset="100%" stop-color="${l.color}" stop-opacity="${op.toFixed(2)}" />`);
          topColor = l.color;
        }
      }

      defs += `<linearGradient id="${gradId}" x1="0" y1="1" x2="0" y2="0">${stops.join('')}</linearGradient>`;
      body = `<rect class="mb-liquid-layer" x="${x0}" y="${sy.toFixed(2)}" width="${fullW}" height="${totalH.toFixed(2)}" fill="url(#${gradId})" />`;
    }
    // 3. TRYB FLOAT (baza wymieszana na dole + kontrastowa warstwa unosząca się pod powierzchnią)
    else if (mode === 'float' && layers.length >= 2) {
      const floater = layers[layers.length - 1];
      const baseMix = mixLayerSubset(layers.slice(0, -1));
      const floatRatio = Math.max(0.16, Math.min(0.32, floater.ratio));
      const floatH = lh * floatRatio;
      const splitY = sy + floatH;
      const gradId = `${uid}_flt`;

      defs += `
        <linearGradient id="${gradId}" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="${floater.color}" stop-opacity="${Math.max(0.55, Math.min(0.96, floater.opacity + 0.14)).toFixed(2)}" />
          <stop offset="72%" stop-color="${floater.color}" stop-opacity="${Math.max(0.45, Math.min(0.9, floater.opacity + 0.08)).toFixed(2)}" />
          <stop offset="100%" stop-color="${baseMix.color}" stop-opacity="0" />
        </linearGradient>
      `;

      body = `
        <rect class="mb-liquid-layer" x="${x0}" y="${(splitY - 2).toFixed(2)}" width="${fullW}" height="${(totalH - floatH + 4).toFixed(2)}"
          fill="${baseMix.color}" fill-opacity="${baseMix.opacity.toFixed(2)}" />
        <rect class="mb-liquid-layer" x="${x0}" y="${sy.toFixed(2)}" width="${fullW}" height="${(floatH + 5).toFixed(2)}"
          fill="url(#${gradId})" />
      `;
      topColor = floater.color;
    }
    // 4. TRYB WYMIESTANY / GORĄCY (jednolita mieszanina ważona objętością i kryciem)
    else {
      const gradId = `${uid}_mix`;
      const topTone = tintHex(metrics.mixedColor, 0.14);
      const botTone = shadeHex(metrics.mixedColor, 0.72);
      const op = metrics.mixedOpacity;

      defs += `
        <linearGradient id="${gradId}" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="${topTone}" stop-opacity="${op.toFixed(2)}" />
          <stop offset="60%" stop-color="${metrics.mixedColor}" stop-opacity="${Math.min(0.98, op + 0.06).toFixed(2)}" />
          <stop offset="100%" stop-color="${botTone}" stop-opacity="${Math.min(0.99, op + 0.12).toFixed(2)}" />
        </linearGradient>
      `;
      body = `<rect class="mb-liquid-layer" x="${x0}" y="${sy.toFixed(2)}" width="${fullW}" height="${totalH.toFixed(2)}" fill="url(#${gradId})" />`;
      topColor = topTone;
    }

    // Subtelne cieniowanie boczne 3D nadające objętość w szkle
    const shadeId = `${uid}_shd`;
    defs += `
      <linearGradient id="${shadeId}" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stop-color="#000000" stop-opacity="0.24" />
        <stop offset="22%" stop-color="#ffffff" stop-opacity="0.1" />
        <stop offset="52%" stop-color="#ffffff" stop-opacity="0.02" />
        <stop offset="82%" stop-color="#000000" stop-opacity="0.08" />
        <stop offset="100%" stop-color="#000000" stop-opacity="0.28" />
      </linearGradient>
    `;

    // Menisk (lśniąca krawędź powierzchni cieczy)
    const cx = (shape.rimLeft + shape.rimRight) / 2;
    const rx = Math.max(18, (shape.rimRight - shape.rimLeft) * 0.56);
    const meniscus = `
      <ellipse cx="${cx.toFixed(1)}" cy="${sy.toFixed(2)}" rx="${rx.toFixed(1)}" ry="3.8"
        fill="${tintHex(topColor, 0.32)}" fill-opacity="0.52" />
      <ellipse cx="${cx.toFixed(1)}" cy="${sy.toFixed(2)}" rx="${rx.toFixed(1)}" ry="3.8"
        fill="none" stroke="rgba(255,255,255,0.42)" stroke-width="1.1" />
    `;

    const fullBody = `
      ${body}
      <rect x="${x0}" y="${sy.toFixed(2)}" width="${fullW}" height="${totalH.toFixed(2)}" fill="url(#${shadeId})" pointer-events="none" />
      ${meniscus}
    `;

    return { defs, body: fullBody, topColor };
  }

  // --- BĄBELKI CO2, AUTOMATYCZNA PIANKA I PARA (HOT) ---
  function renderFizzBubbles(shape, geom, compact) {
    if (geom.liquidHeight < 14) return '';
    const cx = (shape.rimLeft + shape.rimRight) / 2;
    const w = (shape.midWidth || 64) * 0.72;
    const count = compact ? 7 : 13;
    const circles = [];

    for (let i = 0; i < count; i++) {
      const px = cx + ((((i * 37) % 100) / 100) - 0.5) * w;
      const py = shape.bottomY - 6 - (((i * 29) % 75) / 100) * Math.max(10, geom.liquidHeight - 10);
      const r = 1.2 + (i % 3) * 0.75;
      const delay = ((i * 0.31) % 2.4).toFixed(2);
      const dur = (2.0 + (i % 4) * 0.45).toFixed(2);
      const cls = compact ? '' : 'class="mb-bubble"';
      const style = compact ? '' : `style="animation-delay:-${delay}s;animation-duration:${dur}s;"`;
      circles.push(`<circle ${cls} ${style} cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="${r.toFixed(1)}" fill="rgba(255,255,255,0.62)" />`);
    }
    return `<g pointer-events="none">${circles.join('')}</g>`;
  }

  function renderAutoFoam(shape, geom, isCoffee) {
    if (geom.liquidHeight < 12) return '';
    const cx = (shape.rimLeft + shape.rimRight) / 2;
    const rx = Math.max(18, (shape.rimRight - shape.rimLeft) * 0.58);
    const fh = Math.max(7, Math.min(13, geom.liquidHeight * 0.14));
    const c1 = isCoffee ? '#d6b28b' : '#f8fafc';
    const c2 = isCoffee ? '#e7ccb0' : '#ffffff';
    return `
      <g pointer-events="none">
        <rect x="${shape.rimLeft - 10}" y="${(geom.surfaceY - fh * 0.45).toFixed(1)}" width="${(shape.rimRight - shape.rimLeft + 20).toFixed(1)}" height="${fh.toFixed(1)}" fill="${c1}" opacity="0.9" />
        <ellipse cx="${cx.toFixed(1)}" cy="${(geom.surfaceY - fh * 0.45).toFixed(1)}" rx="${rx.toFixed(1)}" ry="4" fill="${c2}" opacity="0.92" />
      </g>
    `;
  }

  function renderHotSteam(shape, compact) {
    const cx = (shape.rimLeft + shape.rimRight) / 2;
    const y0 = shape.rimY - 6;
    const cls = compact ? '' : 'class="mb-steam"';
    return `
      <g fill="none" stroke="rgba(226,232,240,0.42)" stroke-width="2.2" stroke-linecap="round" pointer-events="none">
        <path ${cls} style="animation-delay:0s;" d="M ${(cx - 14).toFixed(1)} ${y0} Q ${(cx - 20).toFixed(1)} ${y0 - 12} ${(cx - 12).toFixed(1)} ${y0 - 24} T ${(cx - 15).toFixed(1)} ${y0 - 40}" />
        <path ${cls} style="animation-delay:-0.9s;" d="M ${cx.toFixed(1)} ${y0 - 2} Q ${(cx + 7).toFixed(1)} ${y0 - 16} ${cx.toFixed(1)} ${y0 - 28} T ${(cx + 3).toFixed(1)} ${y0 - 46}" />
        <path ${cls} style="animation-delay:-1.7s;" d="M ${(cx + 14).toFixed(1)} ${y0} Q ${(cx + 20).toFixed(1)} ${y0 - 11} ${(cx + 12).toFixed(1)} ${y0 - 22} T ${(cx + 16).toFixed(1)} ${y0 - 38}" />
      </g>
    `;
  }

  // --- STRUMIEŃ NALEWANIA + ROZBRYZG NA MENISKU ---
  function renderPourOverlay(shape, geom, pourColor, pourOpacity) {
    if (!pourColor) return '';
    const cx = (shape.rimLeft + shape.rimRight) / 2;
    const targetY = Math.min(shape.bottomY - 2, geom.surfaceY + 5);
    const streamH = Math.max(24, targetY - 4);
    const op = Math.max(0.58, Math.min(0.96, Number(pourOpacity) || 0.85));
    const highlight = tintHex(pourColor, 0.48);

    return `
      <g class="mb-pour-stream" pointer-events="none">
        <!-- Główna struga cieczy -->
        <path d="M ${(cx - 4.4).toFixed(1)} 4 Q ${(cx - 3.2).toFixed(1)} ${(streamH * 0.5).toFixed(1)} ${(cx - 2.6).toFixed(1)} ${targetY.toFixed(1)} L ${(cx + 2.6).toFixed(1)} ${targetY.toFixed(1)} Q ${(cx + 3.2).toFixed(1)} ${(streamH * 0.5).toFixed(1)} ${(cx + 4.4).toFixed(1)} 4 Z"
          fill="${pourColor}" fill-opacity="${op.toFixed(2)}" />
        <!-- Połysk wzdłuż strumienia -->
        <line x1="${(cx - 1.2).toFixed(1)}" y1="6" x2="${(cx - 0.8).toFixed(1)}" y2="${(targetY - 2).toFixed(1)}"
          stroke="${highlight}" stroke-width="1.6" stroke-linecap="round" opacity="0.72" />
        <!-- Kręgi rozbryzgu na powierzchni -->
        <ellipse class="mb-splash-ring" cx="${cx.toFixed(1)}" cy="${geom.surfaceY.toFixed(1)}" rx="14" ry="3.8"
          fill="none" stroke="${highlight}" stroke-width="1.8" />
        <ellipse class="mb-splash-ring" style="animation-delay:0.14s;" cx="${cx.toFixed(1)}" cy="${geom.surfaceY.toFixed(1)}" rx="22" ry="5.2"
          fill="none" stroke="${pourColor}" stroke-width="1.2" opacity="0.8" />
        <!-- Drobne kropelki odbite od powierzchni -->
        <circle class="mb-splash-drop" style="--dx:-11px;--dy:-12px;" cx="${(cx - 3).toFixed(1)}" cy="${(geom.surfaceY - 1).toFixed(1)}" r="2.2" fill="${highlight}" />
        <circle class="mb-splash-drop" style="--dx:12px;--dy:-10px;animation-delay:0.08s;" cx="${(cx + 3).toFixed(1)}" cy="${(geom.surfaceY - 1).toFixed(1)}" r="2" fill="${pourColor}" />
        <circle class="mb-splash-drop" style="--dx:-5px;--dy:-15px;animation-delay:0.14s;" cx="${cx.toFixed(1)}" cy="${(geom.surfaceY - 2).toFixed(1)}" r="1.6" fill="#ffffff" />
      </g>
    `;
  }

  // --- GŁÓWNY RENDERER SVG SZKLANKI ---
  function renderDrinkSvg(spec, db, opts = {}) {
    const Art = window.BarArt;
    const Parser = window.BarParser;
    if (!Art || !Parser) return '';

    const glassDef = (db && db.glassMap && db.glassMap.get(spec.glassId)) || null;
    const shape = Art.getGlassShape(glassDef ? (glassDef.svgType || glassDef.id) : spec.glassId);

    // Jeśli przekazano surową specyfikację z Kreatora, wyliczamy świeże metryki
    const metrics = (spec && spec.layers && typeof spec.fillRatio === 'number' && !opts.recalc)
      ? spec
      : Parser.calculateMetrics(spec, db);

    const effectiveMode = opts.modeOverride || spec.mode || 'mixed';
    const compact = Boolean(opts.compact);
    const hasLiquid = metrics.liquidMl > 0;
    const geom = computeSurfaceGeometry(shape, metrics.fillRatio, hasLiquid, metrics.overflow);

    const uid = nextUid('g');
    const clipId = `${uid}_clip`;
    const liq = renderLiquidContent(metrics, effectiveMode, shape, geom, uid);

    // Rozwiązanie obiektów dodatków z bazy
    const garnishDefs = (Array.isArray(spec.garnishes) ? spec.garnishes : [])
      .map((gid) => (db && db.garnishMap ? db.garnishMap.get(gid) : null) || { id: gid, svgType: gid, color: '#34d399', color2: '#ffffff' });

    const hasExplicitFoam = garnishDefs.some((g) => g.id === 'foam_white' || g.id === 'foam_coffee' || g.id === 'whipped_cream' || g.svgType === 'foam' || g.svgType === 'cream');
    const garn = Art.renderGarnishes(garnishDefs, shape, geom.surfaceY, metrics.fillRatio);

    const iceSvg = Art.renderIce(spec.ice || 'none', shape, geom.surfaceY, metrics.fillRatio);
    const bubblesSvg = (hasLiquid && metrics.hasFizz) ? renderFizzBubbles(shape, geom, compact) : '';
    const autoFoamSvg = (hasLiquid && metrics.hasFoam && !hasExplicitFoam)
      ? renderAutoFoam(shape, geom, (spec.ingredients || []).some((i) => String(i.id).includes('kawa') || String(i.id).includes('espresso')))
      : '';
    const steamSvg = (hasLiquid && (metrics.isHot || effectiveMode === 'hot')) ? renderHotSteam(shape, compact) : '';
    const pourSvg = opts.pourColor ? renderPourOverlay(shape, geom, opts.pourColor, opts.pourOpacity) : '';

    const svgClass = opts.glassBump ? 'mb-glass-svg mb-glass-bump' : 'mb-glass-svg';

    return `
      <svg class="${svgClass}" viewBox="${shape.viewBox}" data-glass-id="${escapeHtml(shape.id)}" data-surface-y="${geom.surfaceY.toFixed(1)}" aria-hidden="true">
        <defs>
          <clipPath id="${clipId}">
            <path d="${shape.innerPath}" />
          </clipPath>
          ${liq.defs}
        </defs>

        <!-- 1. Tylna ścianka szkła -->
        ${shape.backSvg}

        <!-- 2. Zawartość przycięta do wnętrza szklanki -->
        <g clip-path="url(#${clipId})">
          <g class="mb-liquid-group">
            ${liq.body}
            ${bubblesSvg}
          </g>
          ${iceSvg}
          ${garn.inside}
          ${autoFoamSvg}
          ${garn.surface}
        </g>

        <!-- 3. Przednie krawędzie i szklane refleksy -->
        ${shape.frontSvg}

        <!-- 4. Crusta na rancie i dodatki wystające ponad szkło -->
        ${garn.rim}
        ${garn.top}

        <!-- 5. Para (napoje gorące) i aktywny strumień nalewania -->
        ${steamSvg}
        ${pourSvg}
      </svg>
    `;
  }

  // --- ZARZĄDZANIE ANIMACJAMI W KONTENERZE ---
  function stopPlayback(containerEl) {
    if (!containerEl) return;
    const prev = activePlaybacks.get(containerEl);
    if (prev) {
      prev.stop();
      activePlaybacks.delete(containerEl);
    }
  }

  function setPourBadge(containerEl, label, color) {
    if (!containerEl) return;
    let badge = containerEl.querySelector('.mb-pour-badge');
    if (!label) {
      if (badge) badge.remove();
      return;
    }
    if (!badge) {
      badge = document.createElement('div');
      badge.className = 'mb-pour-badge';
      containerEl.appendChild(badge);
    }
    badge.innerHTML = `<span class="mb-pour-badge-dot" style="background:${escapeHtml(color || '#38bdf8')};"></span><span>${escapeHtml(label)}</span>`;
  }

  function renderInto(containerEl, spec, db, opts = {}) {
    if (!containerEl) return;
    injectAuxStyles();
    if (opts.keepPlayback !== true) {
      stopPlayback(containerEl);
    }
    containerEl.innerHTML = renderDrinkSvg(spec, db, opts);
  }

  // Pojedyncze nalewanie w Kreatorze (strumień + płynne podniesienie lustra cieczy + opcjonalne powiększenie szkła)
  function animateSinglePour(containerEl, spec, db, pourOpts = {}) {
    if (!containerEl) return;
    injectAuxStyles();
    stopPlayback(containerEl);

    const Art = window.BarArt;
    const Parser = window.BarParser;
    const glassDef = db && db.glassMap ? db.glassMap.get(spec.glassId) : null;
    const shape = Art.getGlassShape(glassDef ? (glassDef.svgType || glassDef.id) : spec.glassId);
    const metrics = Parser.calculateMetrics(spec, db);
    const nextGeom = computeSurfaceGeometry(shape, metrics.fillRatio, metrics.liquidMl > 0, metrics.overflow);

    const prevRatio = typeof pourOpts.prevFillRatio === 'number' ? pourOpts.prevFillRatio : 0;
    const prevGeom = computeSurfaceGeometry(shape, prevRatio, prevRatio > 0, false);
    const deltaY = Math.max(0, prevGeom.surfaceY - nextGeom.surfaceY);

    containerEl.innerHTML = renderDrinkSvg(spec, db, {
      recalc: true,
      modeOverride: pourOpts.modeOverride || null,
      pourColor: pourOpts.color || '#38bdf8',
      pourOpacity: pourOpts.opacity || 0.86,
      glassBump: Boolean(pourOpts.glassUpgraded)
    });

    if (pourOpts.badgeLabel) {
      setPourBadge(containerEl, pourOpts.badgeLabel, pourOpts.color);
    }

    // Płynne podnoszenie płynu ściśle w obrębie maski clipPath
    const liqGroup = containerEl.querySelector('.mb-liquid-group');
    if (liqGroup && deltaY > 1 && typeof liqGroup.animate === 'function') {
      try {
        liqGroup.animate(
          [
            { transform: `translateY(${deltaY.toFixed(1)}px)` },
            { transform: 'translateY(0px)' }
          ],
          { duration: 640, easing: 'cubic-bezier(0.22, 1, 0.36, 1)', fill: 'both' }
        );
      } catch (e) {}
    }

    const timers = [];
    const finishTimer = setTimeout(() => {
      if (!containerEl.isConnected) return;
      const stream = containerEl.querySelector('.mb-pour-stream');
      if (stream) stream.remove();
      setPourBadge(containerEl, null);
      if (typeof pourOpts.onDone === 'function') pourOpts.onDone();
    }, 780);
    timers.push(finishTimer);

    activePlaybacks.set(containerEl, {
      timers,
      stop() {
        timers.forEach((t) => clearTimeout(t));
        setPourBadge(containerEl, null);
      }
    });
  }

  // Odtwarzanie nalewania całego przepisu krok po kroku (w Katalogu i Kreatorze)
  function playStepByStep(containerEl, spec, db, opts = {}) {
    if (!containerEl || !spec || !Array.isArray(spec.ingredients) || !spec.ingredients.length) {
      return { stop() {} };
    }
    injectAuxStyles();
    stopPlayback(containerEl);

    const Parser = window.BarParser;
    const steps = spec.ingredients.slice();
    const timers = [];
    let stopped = false;

    const controller = {
      timers,
      stop() {
        stopped = true;
        timers.forEach((t) => clearTimeout(t));
        setPourBadge(containerEl, null);
      }
    };
    activePlaybacks.set(containerEl, controller);

    // Krok 0: pusta szklanka z lodem (jeśli drink ma lód)
    const emptySpec = {
      glassId: spec.glassId,
      ice: spec.ice || 'none',
      mode: 'layered',
      method: spec.method,
      ingredients: [],
      garnishes: [],
      tags: spec.tags || [],
      options: {}
    };
    containerEl.innerHTML = renderDrinkSvg(emptySpec, db, { recalc: true });

    let prevFillRatio = 0;
    const pouredSoFar = [];
    const stepInterval = Number(opts.stepMs) || 840;

    steps.forEach((item, idx) => {
      const t = setTimeout(() => {
        if (stopped || !containerEl.isConnected) return;

        pouredSoFar.push(item);
        const ingDef = db && db.ingredientMap ? db.ingredientMap.get(item.id) : null;
        const ingName = ingDef ? ingDef.name : item.id;
        const ingColor = ingDef ? ingDef.color : '#38bdf8';
        const ingOp = ingDef ? ingDef.opacity : 0.85;

        const stepSpec = {
          glassId: spec.glassId,
          ice: spec.ice || 'none',
          mode: (spec.mode === 'layered' || spec.mode === 'gradient' || spec.mode === 'float') ? spec.mode : 'layered',
          method: spec.method,
          ingredients: pouredSoFar.slice(),
          garnishes: [],
          tags: spec.tags || [],
          options: {}
        };

        const stepMetrics = Parser.calculateMetrics(stepSpec, db);
        const Art = window.BarArt;
        const glassDef = db && db.glassMap ? db.glassMap.get(spec.glassId) : null;
        const shape = Art.getGlassShape(glassDef ? (glassDef.svgType || glassDef.id) : spec.glassId);
        const nextGeom = computeSurfaceGeometry(shape, stepMetrics.fillRatio, true, stepMetrics.overflow);
        const prevGeom = computeSurfaceGeometry(shape, prevFillRatio, prevFillRatio > 0, false);
        const deltaY = Math.max(0, prevGeom.surfaceY - nextGeom.surfaceY);

        containerEl.innerHTML = renderDrinkSvg(stepSpec, db, {
          recalc: true,
          pourColor: ingColor,
          pourOpacity: ingOp
        });

        setPourBadge(containerEl, `${idx + 1}/${steps.length} · ${ingName} (${Math.round(item.ml)} ml)`, ingColor);

        const liqGroup = containerEl.querySelector('.mb-liquid-group');
        if (liqGroup && deltaY > 1 && typeof liqGroup.animate === 'function') {
          try {
            liqGroup.animate(
              [
                { transform: `translateY(${deltaY.toFixed(1)}px)` },
                { transform: 'translateY(0px)' }
              ],
              { duration: 620, easing: 'cubic-bezier(0.22, 1, 0.36, 1)', fill: 'both' }
            );
          } catch (e) {}
        }

        prevFillRatio = stepMetrics.fillRatio;
        if (typeof opts.onStep === 'function') {
          opts.onStep({ index: idx, total: steps.length, item, ingDef });
        }
      }, 240 + idx * stepInterval);

      timers.push(t);
    });

    // Finał: pełne wymieszanie (wg trybu drinka) + nałożenie dekoracji
    const finalTimer = setTimeout(() => {
      if (stopped || !containerEl.isConnected) return;
      containerEl.innerHTML = renderDrinkSvg(spec, db, {
        recalc: true,
        modeOverride: opts.finalModeOverride || null
      });
      setPourBadge(containerEl, null);
      activePlaybacks.delete(containerEl);
      if (typeof opts.onComplete === 'function') opts.onComplete();
    }, 240 + steps.length * stepInterval + 260);

    timers.push(finalTimer);
    return controller;
  }

  // Zestawienie proporcji do legendy warstw (np. w modalu drinka)
  function buildLayerBreakdown(spec, db, portionMult = 1) {
    const Parser = window.BarParser;
    if (!Parser || !spec) return [];
    const metrics = Parser.calculateMetrics(spec, db);
    const total = Math.max(1, metrics.liquidMl);
    return (metrics.layers || []).map((l) => ({
      id: l.id,
      name: l.name,
      ml: Math.round(l.ml * portionMult),
      pct: Math.round((l.ml / total) * 100),
      color: l.color,
      abv: l.abv,
      category: l.category
    }));
  }

  window.BarVisualizer = Object.freeze({
    renderDrinkSvg,
    renderInto,
    animateSinglePour,
    playStepByStep,
    stopPlayback,
    buildLayerBreakdown
  });
})();
