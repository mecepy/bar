/* ==========================================================================
   MECEPY BAR 2.0 — Silnik Wizualizacji Szklanek, Fizyki Płynu i Półki SVG
   Eksport globalny: window.BarVisualizer
   Zależności: window.BarArt, window.BarParser, opcjonalnie window.BarSound
   ========================================================================== */
(function () {
  'use strict';

  let uidCounter = 0;
  const activePlaybacks = new WeakMap(); // containerEl -> { stop(), timers[] }

  const MYSTIC_GLASSES = new Set(['witch_cauldron', 'alchemist_flask', 'crystal_ball']);
  const SPARKLE_GLASSES = new Set(['disco_ball', 'star_flute', 'xmas_ornament', 'golden_pineapple', 'ice_prism', 'tilted_diamond', 'heart_chalice']);
  const SMOKE_GLASSES = new Set(['wydech', 'kanister']);

  function nextUid(prefix = 'mbv') {
    uidCounter += 1;
    return `${prefix}_${uidCounter}`;
  }

  function escapeHtml(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  function clamp(v, min, max) {
    return Math.max(min, Math.min(max, v));
  }

  function getSound() {
    return window.BarSound || null;
  }

  function injectAuxStyles() {
    if (document.getElementById('mbVisualizerAuxStyles')) return;
    const style = document.createElement('style');
    style.id = 'mbVisualizerAuxStyles';
    style.textContent = `
      .mb-wave-strip {
        animation: mbWaveScroll 3.1s linear infinite;
        will-change: transform;
      }
      .mb-bubble-drift {
        animation: mbBubbleDrift 2.7s linear infinite;
        will-change: transform, opacity;
      }
      .mb-glint {
        transform-box: fill-box;
        transform-origin: center;
        animation: mbGlintTwinkle 2.8s ease-in-out infinite;
      }
      .mb-splash-ring {
        transform-box: fill-box;
        transform-origin: center;
        animation: mbSplashPulse 0.74s ease-out both;
      }
      .mb-splash-drop {
        animation: mbSplashDrop 0.68s ease-out both;
      }
      .mb-shake-streak {
        animation: mbShakeStreak 0.52s ease-out both;
      }
      .mb-stir-spoon {
        transform-box: fill-box;
        transform-origin: 50% 8%;
        animation: mbSpoonSwirl 0.62s ease-in-out both;
      }
      .mb-stir-vortex {
        transform-box: fill-box;
        transform-origin: center;
        animation: mbVortexSpin 0.62s ease-out both;
      }
      .mb-shelf-bottle {
        transform-box: fill-box;
        transform-origin: bottom center;
        animation: mbBottlePop 0.34s cubic-bezier(0.34, 1.56, 0.64, 1) backwards;
        animation-delay: var(--bt-d, 0ms);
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
        padding: 5px 12px;
        border-radius: 999px;
        background: rgba(8, 11, 18, 0.92);
        border: 1px solid rgba(255, 255, 255, 0.16);
        color: #f3f4f6;
        font-size: 0.72rem;
        font-weight: 700;
        white-space: nowrap;
        pointer-events: none;
        box-shadow: 0 10px 26px -10px rgba(0, 0, 0, 0.96);
        animation: mbFadeUp 0.18s ease both;
      }
      .mb-pour-badge-dot {
        width: 9px;
        height: 9px;
        border-radius: 50%;
        border: 1px solid rgba(255, 255, 255, 0.48);
        flex-shrink: 0;
      }
      @keyframes mbWaveScroll {
        0%   { transform: translateX(0px); }
        100% { transform: translateX(-40px); }
      }
      @keyframes mbBubbleDrift {
        0%   { transform: translate(0px, 0px) scale(0.75); opacity: 0; }
        18%  { opacity: 0.82; }
        55%  { transform: translate(var(--bx, 3px), -26px) scale(1); opacity: 0.68; }
        85%  { opacity: 0.45; }
        100% { transform: translate(calc(var(--bx, 3px) * -0.8), -54px) scale(0.85); opacity: 0; }
      }
      @keyframes mbGlintTwinkle {
        0%, 100% { opacity: 0.12; transform: scale(0.6) rotate(0deg); }
        50%      { opacity: 0.92; transform: scale(1.18) rotate(35deg); }
      }
      @keyframes mbSplashPulse {
        0%   { opacity: 0; transform: scale(0.32); }
        28%  { opacity: 0.9; transform: scale(0.95); }
        100% { opacity: 0; transform: scale(1.75); }
      }
      @keyframes mbSplashDrop {
        0%   { opacity: 0; transform: translate(0, 0) scale(0.55); }
        34%  { opacity: 0.95; transform: translate(var(--dx, 0px), var(--dy, -12px)) scale(1.05); }
        100% { opacity: 0; transform: translate(calc(var(--dx, 0px) * 1.45), 5px) scale(0.45); }
      }
      @keyframes mbShakeStreak {
        0%   { opacity: 0; transform: translateY(4px) scale(0.92); }
        35%  { opacity: 0.78; transform: translateY(-2px) scale(1.04); }
        100% { opacity: 0; transform: translateY(-8px) scale(1.08); }
      }
      @keyframes mbSpoonSwirl {
        0%   { transform: rotate(-11deg) translateX(-4px); opacity: 0; }
        18%  { opacity: 0.95; }
        42%  { transform: rotate(10deg) translateX(5px); }
        70%  { transform: rotate(-8deg) translateX(-3px); }
        100% { transform: rotate(4deg) translateX(2px); opacity: 0; }
      }
      @keyframes mbVortexSpin {
        0%   { opacity: 0; transform: scale(0.5) rotate(0deg); }
        35%  { opacity: 0.75; transform: scale(1.02) rotate(120deg); }
        100% { opacity: 0; transform: scale(1.18) rotate(260deg); }
      }
      @keyframes mbBottlePop {
        0%   { opacity: 0; transform: translateY(10px) scaleY(0.82); }
        100% { opacity: 1; transform: translateY(0px) scaleY(1); }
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
    const opacity = mlSum > 0 ? clamp(opSum / mlSum + 0.14, 0.32, 0.95) : 0.65;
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
    const clamped = clamp(fillRatio * maxVisRatio, 0.075, maxVisRatio);
    const liquidHeight = innerH * clamped;
    const surfaceY = shape.bottomY - liquidHeight;
    return {
      liquidHeight,
      surfaceY,
      bottomPadY: shape.bottomY + 10
    };
  }

  // Bezszwowa fala menisku (okres 40 px dla płynnej pętli translateX(-40px))
  function buildMeniscusWavePath(sy, amp = 2.1) {
    const y = Number(sy);
    let d = `M -20 ${y.toFixed(2)}`;
    for (let x = -20; x < 260; x += 20) {
      const midX = x + 10;
      const endX = x + 20;
      const dir = ((x + 20) / 20) % 2 === 0 ? -amp : amp;
      d += ` Q ${midX} ${(y + dir).toFixed(2)} ${endX} ${y.toFixed(2)}`;
    }
    return d;
  }

  // --- GENEROWANIE WARSTW PŁYNU (MIXED / LAYERED / GRADIENT / FLOAT / HOT) ---
  function renderLiquidContent(metrics, mode, shape, geom, uid, compact) {
    if (!metrics || metrics.liquidMl <= 0 || geom.liquidHeight <= 0) {
      return { defs: '', body: '', topColor: '#38bdf8' };
    }

    const x0 = Math.min(shape.rimLeft, 20) - 16;
    const fullW = 232;
    const sy = geom.surfaceY;
    const lh = geom.liquidHeight;
    const totalH = lh + 14;
    const layers = metrics.layers || [];
    let defs = '';
    let body = '';
    let topColor = metrics.mixedColor;
    let topOpacity = metrics.mixedOpacity;

    // 1. TRYB WARSTWOWY
    if (mode === 'layered' && layers.length > 0) {
      let curBottom = shape.bottomY;
      const rects = [];

      for (let i = 0; i < layers.length; i++) {
        const l = layers[i];
        const segH = Math.max(2, lh * l.ratio);
        const yTop = i === layers.length - 1 ? sy : (curBottom - segH);
        const hDraw = (i === 0 ? segH + 14 : segH + 1.0);
        const op = clamp(l.opacity + 0.17, 0.42, 0.97);

        rects.push(`
          <rect class="mb-liquid-layer" x="${x0}" y="${yTop.toFixed(2)}" width="${fullW}" height="${hDraw.toFixed(2)}"
            fill="${l.color}" fill-opacity="${op.toFixed(2)}" />
        `);
        if (i < layers.length - 1) {
          rects.push(`
            <line x1="${x0}" y1="${yTop.toFixed(2)}" x2="${x0 + fullW}" y2="${yTop.toFixed(2)}"
              stroke="rgba(255,255,255,0.24)" stroke-width="1" />
          `);
        }
        curBottom = yTop;
        topColor = l.color;
        topOpacity = op;
      }
      body = rects.join('');
    }
    // 2. TRYB GRADIENT (sortowany po gęstości)
    else if (mode === 'gradient' && layers.length >= 2) {
      const sorted = layers.slice().sort((a, b) => (b.density || 1) - (a.density || 1));
      const gradId = `${uid}_grd`;
      const stops = [];
      let accum = 0;

      for (let i = 0; i < sorted.length; i++) {
        const l = sorted[i];
        const midPct = clamp((accum + l.ratio * 0.5) * 100, 0, 100);
        const op = clamp(l.opacity + 0.18, 0.42, 0.97);
        if (i === 0) {
          stops.push(`<stop offset="0%" stop-color="${l.color}" stop-opacity="${op.toFixed(2)}" />`);
        }
        stops.push(`<stop offset="${midPct.toFixed(1)}%" stop-color="${l.color}" stop-opacity="${op.toFixed(2)}" />`);
        accum += l.ratio;
        if (i === sorted.length - 1) {
          stops.push(`<stop offset="100%" stop-color="${l.color}" stop-opacity="${op.toFixed(2)}" />`);
          topColor = l.color;
          topOpacity = op;
        }
      }

      defs += `<linearGradient id="${gradId}" x1="0" y1="1" x2="0" y2="0">${stops.join('')}</linearGradient>`;
      body = `<rect class="mb-liquid-layer" x="${x0}" y="${sy.toFixed(2)}" width="${fullW}" height="${totalH.toFixed(2)}" fill="url(#${gradId})" />`;
    }
    // 3. TRYB FLOAT (baza wymieszana + kontrastowa warstwa pływająca na górze)
    else if (mode === 'float' && layers.length >= 2) {
      const floater = layers[layers.length - 1];
      const baseMix = mixLayerSubset(layers.slice(0, -1));
      const floatRatio = clamp(floater.ratio, 0.16, 0.34);
      const floatH = lh * floatRatio;
      const splitY = sy + floatH;
      const gradId = `${uid}_flt`;

      defs += `
        <linearGradient id="${gradId}" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="${floater.color}" stop-opacity="${clamp(floater.opacity + 0.15, 0.55, 0.96).toFixed(2)}" />
          <stop offset="70%" stop-color="${floater.color}" stop-opacity="${clamp(floater.opacity + 0.08, 0.45, 0.9).toFixed(2)}" />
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
      topOpacity = clamp(floater.opacity + 0.15, 0.55, 0.96);
    }
    // 4. TRYB WYMIESZANY / GORĄCY
    else {
      const gradId = `${uid}_mix`;
      const topTone = tintHex(metrics.mixedColor, 0.16);
      const botTone = shadeHex(metrics.mixedColor, 0.70);
      const op = metrics.mixedOpacity;

      defs += `
        <linearGradient id="${gradId}" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="${topTone}" stop-opacity="${op.toFixed(2)}" />
          <stop offset="56%" stop-color="${metrics.mixedColor}" stop-opacity="${Math.min(0.98, op + 0.06).toFixed(2)}" />
          <stop offset="100%" stop-color="${botTone}" stop-opacity="${Math.min(0.99, op + 0.13).toFixed(2)}" />
        </linearGradient>
      `;
      body = `<rect class="mb-liquid-layer" x="${x0}" y="${sy.toFixed(2)}" width="${fullW}" height="${totalH.toFixed(2)}" fill="url(#${gradId})" />`;
      topColor = topTone;
      topOpacity = op;
    }

    // Cieniowanie boczne 3D + wewnętrzny blask od dna (kaustyka)
    const shadeId = `${uid}_shd`;
    const glowId = `${uid}_glw`;
    defs += `
      <linearGradient id="${shadeId}" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stop-color="#000000" stop-opacity="0.26" />
        <stop offset="21%" stop-color="#ffffff" stop-opacity="0.14" />
        <stop offset="50%" stop-color="#ffffff" stop-opacity="0.02" />
        <stop offset="82%" stop-color="#000000" stop-opacity="0.09" />
        <stop offset="100%" stop-color="#000000" stop-opacity="0.30" />
      </linearGradient>
      <radialGradient id="${glowId}" cx="50%" cy="94%" r="58%">
        <stop offset="0%" stop-color="${tintHex(topColor, 0.45)}" stop-opacity="0.24" />
        <stop offset="100%" stop-color="${topColor}" stop-opacity="0" />
      </radialGradient>
    `;

    const cx = (shape.rimLeft + shape.rimRight) / 2;
    const rx = Math.max(18, (shape.rimRight - shape.rimLeft) * 0.56);
    const waveLight = tintHex(topColor, 0.36);

    let meniscus = `
      <ellipse cx="${cx.toFixed(1)}" cy="${sy.toFixed(2)}" rx="${rx.toFixed(1)}" ry="3.8"
        fill="${waveLight}" fill-opacity="0.54" />
      <ellipse cx="${cx.toFixed(1)}" cy="${sy.toFixed(2)}" rx="${rx.toFixed(1)}" ry="3.8"
        fill="none" stroke="rgba(255,255,255,0.46)" stroke-width="1.15" />
    `;

    // Żywa fala menisku w widoku Kreatora i Modalu (wyłączona na małych kartach dla 60 FPS)
    if (!compact && lh > 18) {
      const wPath = buildMeniscusWavePath(sy, 1.9);
      const fillWave = `${wPath} L 260 ${(sy + 12).toFixed(2)} L -20 ${(sy + 12).toFixed(2)} Z`;
      meniscus += `
        <g class="mb-wave-strip" pointer-events="none">
          <path d="${fillWave}" fill="${topColor}" fill-opacity="${Math.min(0.45, topOpacity * 0.45).toFixed(2)}" />
          <path d="${wPath}" fill="none" stroke="rgba(255,255,255,0.42)" stroke-width="1.2" />
        </g>
      `;
    }

    const fullBody = `
      ${body}
      <rect x="${x0}" y="${sy.toFixed(2)}" width="${fullW}" height="${totalH.toFixed(2)}" fill="url(#${glowId})" pointer-events="none" />
      <rect x="${x0}" y="${sy.toFixed(2)}" width="${fullW}" height="${totalH.toFixed(2)}" fill="url(#${shadeId})" pointer-events="none" />
      ${meniscus}
    `;

    return { defs, body: fullBody, topColor };
  }

  // --- BĄBELKI CO₂, PIANKA, PARA I ATMOSFERA NACZYŃ SPECJALNYCH ---
  function renderFizzBubbles(shape, geom, compact) {
    if (geom.liquidHeight < 14) return '';
    const cx = (shape.rimLeft + shape.rimRight) / 2;
    const w = (shape.midWidth || 64) * 0.74;
    const count = compact ? 7 : 18;
    const circles = [];

    for (let i = 0; i < count; i++) {
      const px = cx + ((((i * 37 + 13) % 100) / 100) - 0.5) * w;
      const py = shape.bottomY - 5 - (((i * 29 + 7) % 82) / 100) * Math.max(10, geom.liquidHeight - 8);
      const r = compact ? (1.1 + (i % 3) * 0.6) : (0.95 + (i % 4) * 0.62);
      const delay = ((i * 0.27) % 2.6).toFixed(2);
      const dur = (1.85 + (i % 5) * 0.36).toFixed(2);
      const bx = ((i % 2 === 0 ? 1 : -1) * (2.5 + (i % 3) * 1.4)).toFixed(1);

      if (compact) {
        circles.push(`<circle cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="${r.toFixed(1)}" fill="rgba(255,255,255,0.58)" />`);
      } else {
        circles.push(`
          <circle class="mb-bubble-drift" style="--bx:${bx}px;animation-delay:-${delay}s;animation-duration:${dur}s;"
            cx="${px.toFixed(1)}" cy="${py.toFixed(1)}" r="${r.toFixed(1)}"
            fill="rgba(255,255,255,0.68)" stroke="rgba(255,255,255,0.3)" stroke-width="0.4" />
        `);
      }
    }
    return `<g pointer-events="none">${circles.join('')}</g>`;
  }

  function renderAutoFoam(shape, geom, isCoffee, isBeer) {
    if (geom.liquidHeight < 12) return '';
    const cx = (shape.rimLeft + shape.rimRight) / 2;
    const rx = Math.max(18, (shape.rimRight - shape.rimLeft) * 0.58);
    const fh = clamp(geom.liquidHeight * (isBeer ? 0.17 : 0.13), 7, 16);
    const yTop = geom.surfaceY - fh * 0.48;
    const c1 = isCoffee ? '#d6b28b' : (isBeer ? '#fef9e7' : '#f8fafc');
    const c2 = isCoffee ? '#ebd4bc' : '#ffffff';

    return `
      <g pointer-events="none">
        <rect x="${shape.rimLeft - 12}" y="${yTop.toFixed(1)}" width="${(shape.rimRight - shape.rimLeft + 24).toFixed(1)}" height="${fh.toFixed(1)}" fill="${c1}" opacity="0.93" />
        <ellipse cx="${cx.toFixed(1)}" cy="${yTop.toFixed(1)}" rx="${rx.toFixed(1)}" ry="4.4" fill="${c2}" opacity="0.96" />
        <circle cx="${(cx - rx * 0.34).toFixed(1)}" cy="${(yTop + fh * 0.38).toFixed(1)}" r="1.5" fill="rgba(255,255,255,0.72)" />
        <circle cx="${(cx + rx * 0.22).toFixed(1)}" cy="${(yTop + fh * 0.52).toFixed(1)}" r="1.1" fill="rgba(255,255,255,0.64)" />
        <circle cx="${(cx + rx * 0.04).toFixed(1)}" cy="${(yTop + fh * 0.30).toFixed(1)}" r="1.3" fill="rgba(255,255,255,0.7)" />
      </g>
    `;
  }

  function renderHotSteam(shape, compact) {
    const cx = (shape.rimLeft + shape.rimRight) / 2;
    const y0 = shape.rimY - 5;
    const cls = compact ? '' : 'class="mb-steam"';
    return `
      <g fill="none" stroke="rgba(226,232,240,0.46)" stroke-width="2.2" stroke-linecap="round" pointer-events="none">
        <path ${cls} style="animation-delay:0s;" d="M ${(cx - 15).toFixed(1)} ${y0} Q ${(cx - 21).toFixed(1)} ${y0 - 12} ${(cx - 13).toFixed(1)} ${y0 - 25} T ${(cx - 16).toFixed(1)} ${y0 - 42}" />
        <path ${cls} style="animation-delay:-0.95s;" d="M ${cx.toFixed(1)} ${y0 - 2} Q ${(cx + 7).toFixed(1)} ${y0 - 16} ${cx.toFixed(1)} ${y0 - 29} T ${(cx + 3).toFixed(1)} ${y0 - 48}" />
        <path ${cls} style="animation-delay:-1.85s;" d="M ${(cx + 15).toFixed(1)} ${y0} Q ${(cx + 21).toFixed(1)} ${y0 - 11} ${(cx + 13).toFixed(1)} ${y0 - 23} T ${(cx + 17).toFixed(1)} ${y0 - 40}" />
      </g>
    `;
  }

  // Atmosfera dla customowych naczyń (mgiełka alchemiczna / refleksy gwiazdek / dymek)
  function renderSpecialAtmosphere(shape, topColor, hasLiquid, compact) {
    if (compact || !hasLiquid) return '';
    const sid = shape.id || '';
    const cx = (shape.rimLeft + shape.rimRight) / 2;
    const y0 = shape.rimY - 6;

    if (MYSTIC_GLASSES.has(sid)) {
      const mistCol = tintHex(topColor || '#a855f7', 0.35);
      return `
        <g pointer-events="none">
          <circle class="mb-mist" style="animation-delay:0s;" cx="${(cx - 14).toFixed(1)}" cy="${(y0 - 10).toFixed(1)}" r="10" fill="${mistCol}" opacity="0.22" />
          <circle class="mb-mist" style="animation-delay:-1.4s;" cx="${(cx + 12).toFixed(1)}" cy="${(y0 - 16).toFixed(1)}" r="13" fill="${mistCol}" opacity="0.18" />
          <circle class="mb-mist" style="animation-delay:-2.7s;" cx="${cx.toFixed(1)}" cy="${(y0 - 26).toFixed(1)}" r="8" fill="#ffffff" opacity="0.14" />
        </g>
      `;
    }

    if (SPARKLE_GLASSES.has(sid)) {
      const star = (x, y, s, delay) => `
        <path class="mb-glint" style="animation-delay:${delay}s;"
          d="M ${x} ${(y - s).toFixed(1)} L ${(x + s * 0.28).toFixed(1)} ${(y - s * 0.28).toFixed(1)} L ${(x + s).toFixed(1)} ${y} L ${(x + s * 0.28).toFixed(1)} ${(y + s * 0.28).toFixed(1)} L ${x} ${(y + s).toFixed(1)} L ${(x - s * 0.28).toFixed(1)} ${(y + s * 0.28).toFixed(1)} L ${(x - s).toFixed(1)} ${y} L ${(x - s * 0.28).toFixed(1)} ${(y - s * 0.28).toFixed(1)} Z"
          fill="#ffffff" opacity="0.75" />
      `;
      return `
        <g pointer-events="none">
          ${star(shape.rimLeft - 4, shape.rimY + 14, 6.5, 0)}
          ${star(shape.rimRight + 5, shape.rimY + 34, 5.2, -1.1)}
          ${star(cx + 14, shape.rimY - 12, 4.5, -2.0)}
        </g>
      `;
    }

    if (SMOKE_GLASSES.has(sid)) {
      return `
        <g fill="none" stroke="rgba(148,163,184,0.34)" stroke-width="3.2" stroke-linecap="round" pointer-events="none">
          <path class="mb-steam" style="animation-delay:0s;" d="M ${(cx - 6).toFixed(1)} ${y0} Q ${(cx - 16).toFixed(1)} ${y0 - 15} ${(cx - 4).toFixed(1)} ${y0 - 30}" />
          <path class="mb-steam" style="animation-delay:-1.3s;" d="M ${(cx + 8).toFixed(1)} ${y0 - 2} Q ${(cx + 18).toFixed(1)} ${y0 - 16} ${(cx + 6).toFixed(1)} ${y0 - 34}" />
        </g>
      `;
    }

    return '';
  }

  // --- STRUMIEŃ NALEWANIA + ROZBRYZG NA MENISKU ---
  function renderPourOverlay(shape, geom, pourColor, pourOpacity) {
    if (!pourColor) return '';
    const cx = (shape.rimLeft + shape.rimRight) / 2;
    const targetY = Math.min(shape.bottomY - 2, geom.surfaceY + 6);
    const streamH = Math.max(24, targetY - 2);
    const op = clamp(Number(pourOpacity) || 0.86, 0.58, 0.96);
    const highlight = tintHex(pourColor, 0.5);

    return `
      <g class="mb-pour-stream" pointer-events="none">
        <path d="M ${(cx - 4.6).toFixed(1)} 2 Q ${(cx - 3.3).toFixed(1)} ${(streamH * 0.5).toFixed(1)} ${(cx - 2.6).toFixed(1)} ${targetY.toFixed(1)} L ${(cx + 2.6).toFixed(1)} ${targetY.toFixed(1)} Q ${(cx + 3.3).toFixed(1)} ${(streamH * 0.5).toFixed(1)} ${(cx + 4.6).toFixed(1)} 2 Z"
          fill="${pourColor}" fill-opacity="${op.toFixed(2)}" />
        <line x1="${(cx - 1.2).toFixed(1)}" y1="4" x2="${(cx - 0.8).toFixed(1)}" y2="${(targetY - 2).toFixed(1)}"
          stroke="${highlight}" stroke-width="1.7" stroke-linecap="round" opacity="0.76" />
        <ellipse class="mb-splash-ring" cx="${cx.toFixed(1)}" cy="${geom.surfaceY.toFixed(1)}" rx="15" ry="4"
          fill="none" stroke="${highlight}" stroke-width="1.9" />
        <ellipse class="mb-splash-ring" style="animation-delay:0.15s;" cx="${cx.toFixed(1)}" cy="${geom.surfaceY.toFixed(1)}" rx="24" ry="5.6"
          fill="none" stroke="${pourColor}" stroke-width="1.2" opacity="0.82" />
        <circle class="mb-splash-drop" style="--dx:-13px;--dy:-14px;" cx="${(cx - 3).toFixed(1)}" cy="${(geom.surfaceY - 1).toFixed(1)}" r="2.3" fill="${highlight}" />
        <circle class="mb-splash-drop" style="--dx:14px;--dy:-12px;animation-delay:0.07s;" cx="${(cx + 3).toFixed(1)}" cy="${(geom.surfaceY - 1).toFixed(1)}" r="2.1" fill="${pourColor}" />
        <circle class="mb-splash-drop" style="--dx:-6px;--dy:-18px;animation-delay:0.13s;" cx="${cx.toFixed(1)}" cy="${(geom.surfaceY - 2).toFixed(1)}" r="1.6" fill="#ffffff" />
        <circle class="mb-splash-drop" style="--dx:7px;--dy:-16px;animation-delay:0.18s;" cx="${(cx + 2).toFixed(1)}" cy="${(geom.surfaceY - 2).toFixed(1)}" r="1.4" fill="${highlight}" />
      </g>
    `;
  }

  // Nakładki akcji barmańskich (Wstrząśnij / Zamieszaj)
  function renderActionOverlay(actionType, shape, geom) {
    const cx = (shape.rimLeft + shape.rimRight) / 2;
    if (actionType === 'shake') {
      return `
        <g class="mb-shake-streak" pointer-events="none" fill="none" stroke-linecap="round">
          <path d="M ${(shape.rimLeft - 14).toFixed(1)} ${(shape.rimY + 26).toFixed(1)} Q ${(shape.rimLeft - 22).toFixed(1)} ${(shape.rimY + 56).toFixed(1)} ${(shape.rimLeft - 12).toFixed(1)} ${(shape.rimY + 86).toFixed(1)}" stroke="rgba(186,230,253,0.75)" stroke-width="2.4" />
          <path d="M ${(shape.rimRight + 14).toFixed(1)} ${(shape.rimY + 26).toFixed(1)} Q ${(shape.rimRight + 22).toFixed(1)} ${(shape.rimY + 56).toFixed(1)} ${(shape.rimRight + 12).toFixed(1)} ${(shape.rimY + 86).toFixed(1)}" stroke="rgba(186,230,253,0.75)" stroke-width="2.4" />
          <path d="M ${(shape.rimLeft - 22).toFixed(1)} ${(shape.rimY + 40).toFixed(1)} Q ${(shape.rimLeft - 28).toFixed(1)} ${(shape.rimY + 56).toFixed(1)} ${(shape.rimLeft - 20).toFixed(1)} ${(shape.rimY + 72).toFixed(1)}" stroke="rgba(255,255,255,0.45)" stroke-width="1.6" />
          <path d="M ${(shape.rimRight + 22).toFixed(1)} ${(shape.rimY + 40).toFixed(1)} Q ${(shape.rimRight + 28).toFixed(1)} ${(shape.rimY + 56).toFixed(1)} ${(shape.rimRight + 20).toFixed(1)} ${(shape.rimY + 72).toFixed(1)}" stroke="rgba(255,255,255,0.45)" stroke-width="1.6" />
        </g>
      `;
    }
    if (actionType === 'stir') {
      const topY = Math.max(8, shape.rimY - 46);
      const botY = Math.min(shape.bottomY - 8, geom.surfaceY + Math.max(18, geom.liquidHeight * 0.68));
      return `
        <g pointer-events="none">
          <g class="mb-stir-spoon">
            <line x1="${cx.toFixed(1)}" y1="${topY.toFixed(1)}" x2="${(cx + 3).toFixed(1)}" y2="${botY.toFixed(1)}"
              stroke="#e2e8f0" stroke-width="3.2" stroke-linecap="round" />
            <line x1="${(cx - 0.8).toFixed(1)}" y1="${topY.toFixed(1)}" x2="${(cx + 2.2).toFixed(1)}" y2="${botY.toFixed(1)}"
              stroke="#ffffff" stroke-width="1" stroke-linecap="round" opacity="0.7" />
            <ellipse cx="${(cx + 3).toFixed(1)}" cy="${(botY + 3).toFixed(1)}" rx="5.5" ry="3.2" fill="#cbd5e1" stroke="#ffffff" stroke-width="0.8" />
          </g>
          <ellipse class="mb-stir-vortex" cx="${cx.toFixed(1)}" cy="${geom.surfaceY.toFixed(1)}" rx="${Math.max(14, (shape.midWidth || 64) * 0.36).toFixed(1)}" ry="4.5"
            fill="none" stroke="rgba(255,255,255,0.68)" stroke-width="1.6" stroke-dasharray="14 8" />
        </g>
      `;
    }
    return '';
  }

  // --- GŁÓWNY RENDERER SVG SZKLANKI ---
  function renderDrinkSvg(spec, db, opts = {}) {
    const Art = window.BarArt;
    const Parser = window.BarParser;
    if (!Art || !Parser) return '';

    const glassDef = (db && db.glassMap && db.glassMap.get(spec.glassId)) || null;
    const shape = Art.getGlassShape(glassDef ? (glassDef.svgType || glassDef.id) : spec.glassId);

    const metrics = (spec && spec.layers && typeof spec.fillRatio === 'number' && !opts.recalc)
      ? spec
      : Parser.calculateMetrics(spec, db);

    const effectiveMode = opts.modeOverride || spec.mode || 'mixed';
    const compact = Boolean(opts.compact);
    const hasLiquid = metrics.liquidMl > 0;
    const geom = computeSurfaceGeometry(shape, metrics.fillRatio, hasLiquid, metrics.overflow);

    const uid = nextUid('g');
    const clipId = `${uid}_clip`;
    const liq = renderLiquidContent(metrics, effectiveMode, shape, geom, uid, compact);

    const garnishDefs = (Array.isArray(spec.garnishes) ? spec.garnishes : [])
      .map((gid) => (db && db.garnishMap ? db.garnishMap.get(gid) : null) || { id: gid, svgType: gid, color: '#34d399', color2: '#ffffff' });

    const hasExplicitFoam = garnishDefs.some((g) => g.id === 'foam_white' || g.id === 'foam_coffee' || g.id === 'whipped_cream' || g.svgType === 'foam' || g.svgType === 'cream');
    const garn = Art.renderGarnishes(garnishDefs, shape, geom.surfaceY, metrics.fillRatio);

    const iceSvg = Art.renderIce(spec.ice || 'none', shape, geom.surfaceY, metrics.fillRatio);
    const bubblesSvg = (hasLiquid && metrics.hasFizz) ? renderFizzBubbles(shape, geom, compact) : '';

    const ingList = spec.ingredients || [];
    const isCoffee = ingList.some((i) => /kawa|espresso|kahlua/i.test(String(i.id)));
    const isBeer = ingList.some((i) => /piwo|tyskie|heineken|guinness|zubr_piwo|harnas|perla|radler|karmi/i.test(String(i.id)));
    const autoFoamSvg = (hasLiquid && (metrics.hasFoam || isBeer) && !hasExplicitFoam)
      ? renderAutoFoam(shape, geom, isCoffee, isBeer)
      : '';

    const steamSvg = (hasLiquid && (metrics.isHot || effectiveMode === 'hot')) ? renderHotSteam(shape, compact) : '';
    const atmosSvg = renderSpecialAtmosphere(shape, liq.topColor, hasLiquid, compact);
    const pourSvg = opts.pourColor ? renderPourOverlay(shape, geom, opts.pourColor, opts.pourOpacity) : '';
    const actionSvg = opts.actionOverlay ? renderActionOverlay(opts.actionOverlay, shape, geom) : '';

    const classes = ['mb-glass-svg'];
    if (opts.glassBump) classes.push('mb-glass-bump');
    if (opts.glassAnim === 'shake') classes.push('mb-glass-shake');
    if (opts.glassAnim === 'stir') classes.push('mb-glass-stir');

    return `
      <svg class="${classes.join(' ')}" viewBox="${shape.viewBox}" data-glass-id="${escapeHtml(shape.id)}" data-surface-y="${geom.surfaceY.toFixed(1)}" aria-hidden="true">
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

        <!-- 5. Para, atmosfera naczyń, akcje barmańskie i strumień nalewania -->
        ${steamSvg}
        ${atmosSvg}
        ${actionSvg}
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

  function animateLiquidRiseAndSlosh(containerEl, deltaY, duration = 640) {
    const liqGroup = containerEl.querySelector('.mb-liquid-group');
    if (!liqGroup || typeof liqGroup.animate !== 'function') return;
    const dy = Math.max(0, Number(deltaY) || 0);
    if (dy <= 0.8) return;
    try {
      liqGroup.animate(
        [
          { transform: `translateY(${dy.toFixed(1)}px) skewY(0deg)` },
          { transform: `translateY(${(dy * 0.22).toFixed(1)}px) skewY(-1.8deg)`, offset: 0.62 },
          { transform: 'translateY(-1.5px) skewY(1.1deg)', offset: 0.82 },
          { transform: 'translateY(0px) skewY(0deg)' }
        ],
        { duration, easing: 'cubic-bezier(0.22, 1, 0.36, 1)', fill: 'both' }
      );
    } catch (e) {}
  }

  function renderInto(containerEl, spec, db, opts = {}) {
    if (!containerEl) return;
    injectAuxStyles();
    if (opts.keepPlayback !== true) {
      stopPlayback(containerEl);
    }
    containerEl.innerHTML = renderDrinkSvg(spec, db, opts);
  }

  // Pojedyncze nalewanie w Kreatorze (strumień + płynne podniesienie + slosh + dźwięk)
  function animateSinglePour(containerEl, spec, db, pourOpts = {}) {
    if (!containerEl) return;
    injectAuxStyles();
    stopPlayback(containerEl);

    const Art = window.BarArt;
    const Parser = window.BarParser;
    const Sound = getSound();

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

    animateLiquidRiseAndSlosh(containerEl, deltaY, 640);

    // Dźwięk nalewania spięty z fizyką (poziom płynu, gęstość, gaz)
    if (Sound && !pourOpts.silent) {
      if (pourOpts.glassUpgraded) Sound.playGlassUpgrade();
      const lastIng = spec.ingredients && spec.ingredients.length
        ? spec.ingredients[spec.ingredients.length - 1]
        : null;
      const ingDef = lastIng && db && db.ingredientMap ? db.ingredientMap.get(lastIng.id) : null;
      Sound.playPour({
        prevFillRatio: prevRatio,
        fillRatio: metrics.fillRatio,
        duration: 0.62,
        density: ingDef ? ingDef.density : 1.0,
        isFizz: ingDef ? ingDef.flags.includes('gaz') : metrics.hasFizz,
        isCreamy: ingDef ? ingDef.flags.includes('krem') : metrics.isCreamy
      });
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

  // Animacja wstrząsania w shakerze (Kreator)
  function animateShake(containerEl, spec, db, opts = {}) {
    if (!containerEl || !spec) return;
    injectAuxStyles();
    stopPlayback(containerEl);

    const Sound = getSound();
    if (Sound && !opts.silent) Sound.playShake(0.58);

    containerEl.innerHTML = renderDrinkSvg(spec, db, {
      recalc: true,
      modeOverride: opts.modeOverride || 'mixed',
      glassAnim: 'shake',
      actionOverlay: 'shake'
    });
    setPourBadge(containerEl, opts.badgeLabel || 'Wstrząsanie w shakerze...', '#38bdf8');

    const timers = [];
    const t = setTimeout(() => {
      if (!containerEl.isConnected) return;
      containerEl.innerHTML = renderDrinkSvg(spec, db, {
        recalc: true,
        modeOverride: opts.modeOverride || 'mixed'
      });
      setPourBadge(containerEl, null);
      activePlaybacks.delete(containerEl);
      if (typeof opts.onDone === 'function') opts.onDone();
    }, 620);
    timers.push(t);

    activePlaybacks.set(containerEl, {
      timers,
      stop() {
        timers.forEach((id) => clearTimeout(id));
        setPourBadge(containerEl, null);
      }
    });
  }

  // Animacja mieszania łyżką barmańską (Kreator)
  function animateStir(containerEl, spec, db, opts = {}) {
    if (!containerEl || !spec) return;
    injectAuxStyles();
    stopPlayback(containerEl);

    const Sound = getSound();
    if (Sound && !opts.silent) Sound.playStir(0.64);

    containerEl.innerHTML = renderDrinkSvg(spec, db, {
      recalc: true,
      modeOverride: opts.modeOverride || null,
      glassAnim: 'stir',
      actionOverlay: 'stir'
    });
    setPourBadge(containerEl, opts.badgeLabel || 'Mieszanie łyżką barmańską...', '#a78bfa');

    const timers = [];
    const t = setTimeout(() => {
      if (!containerEl.isConnected) return;
      containerEl.innerHTML = renderDrinkSvg(spec, db, {
        recalc: true,
        modeOverride: opts.modeOverride || null
      });
      setPourBadge(containerEl, null);
      activePlaybacks.delete(containerEl);
      if (typeof opts.onDone === 'function') opts.onDone();
    }, 680);
    timers.push(t);

    activePlaybacks.set(containerEl, {
      timers,
      stop() {
        timers.forEach((id) => clearTimeout(id));
        setPourBadge(containerEl, null);
      }
    });
  }

  // Odtwarzanie nalewania całego przepisu krok po kroku (z pełnym udźwiękowieniem)
  function playStepByStep(containerEl, spec, db, opts = {}) {
    if (!containerEl || !spec || !Array.isArray(spec.ingredients) || !spec.ingredients.length) {
      return { stop() {} };
    }
    injectAuxStyles();
    stopPlayback(containerEl);

    const Parser = window.BarParser;
    const Sound = getSound();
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

    // Krok 0: pusta szklanka z lodem + dźwięk wrzucania lodu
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
    if (Sound && !opts.silent && spec.ice && spec.ice !== 'none') {
      Sound.playIce(spec.ice);
    }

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
        animateLiquidRiseAndSlosh(containerEl, deltaY, 620);

        if (Sound && !opts.silent) {
          Sound.playPour({
            prevFillRatio,
            fillRatio: stepMetrics.fillRatio,
            duration: 0.66,
            density: ingDef ? ingDef.density : 1.0,
            isFizz: ingDef ? ingDef.flags.includes('gaz') : false,
            isCreamy: ingDef ? ingDef.flags.includes('krem') : false
          });
        }

        prevFillRatio = stepMetrics.fillRatio;
        if (typeof opts.onStep === 'function') {
          opts.onStep({ index: idx, total: steps.length, item, ingDef });
        }
      }, 260 + idx * stepInterval);

      timers.push(t);
    });

    // Finał: wymieszanie / nałożenie dekoracji + dźwięk wykończenia
    const finalTimer = setTimeout(() => {
      if (stopped || !containerEl.isConnected) return;
      containerEl.innerHTML = renderDrinkSvg(spec, db, {
        recalc: true,
        modeOverride: opts.finalModeOverride || null
      });
      setPourBadge(containerEl, null);
      if (Sound && !opts.silent) {
        if (spec.garnishes && spec.garnishes.length) {
          Sound.playGarnish(spec.garnishes[0]);
        } else if (spec.method === 'mieszany' || spec.method === 'shaker') {
          Sound.playStir(0.42);
        }
      }
      activePlaybacks.delete(containerEl);
      if (typeof opts.onComplete === 'function') opts.onComplete();
    }, 260 + steps.length * stepInterval + 280);

    timers.push(finalTimer);
    return controller;
  }

  // Zestawienie proporcji do legendy warstw (Modal i Flavor Bar)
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

  // --- DYNAMICZNA PÓŁKA BAROWA SVG (MÓJ BAREK 2.0) ---
  function drawShelfItemSvg(ing, x, baseY, idx) {
    const col = ing.color || '#38bdf8';
    const light = tintHex(col, 0.34);
    const dark = shadeHex(col, 0.62);
    const cat = ing.category || 'alkohol';
    const delay = Math.min(360, idx * 24);
    const title = `${ing.name}${ing.abv > 0 ? ` (${ing.abv}%)` : ' (0%)'}`;

    let shapeSvg = '';
    if (cat === 'alkohol') {
      // Klasyczna wysoka butelka alkoholu
      shapeSvg = `
        <path d="M ${x + 8} ${baseY - 76} L ${x + 16} ${baseY - 76} L ${x + 16} ${baseY - 58} C ${x + 22} ${baseY - 54} ${x + 24} ${baseY - 48} ${x + 24} ${baseY - 40} L ${x + 24} ${baseY - 2} Q ${x + 12} ${baseY} ${x} ${baseY - 2} L ${x} ${baseY - 40} C ${x} ${baseY - 48} ${x + 2} ${baseY - 54} ${x + 8} ${baseY - 58} Z"
          fill="${col}" fill-opacity="0.78" stroke="rgba(255,255,255,0.45)" stroke-width="1.2" />
        <rect x="${x + 7.5}" y="${baseY - 82}" width="9" height="7" rx="1.5" fill="#e2e8f0" opacity="0.88" />
        <rect x="${x + 3.5}" y="${baseY - 36}" width="17" height="16" rx="2" fill="rgba(10,14,24,0.68)" stroke="rgba(255,255,255,0.22)" stroke-width="0.8" />
        <line x1="${x + 6}" y1="${baseY - 30}" x2="${x + 18}" y2="${baseY - 30}" stroke="${light}" stroke-width="1.6" stroke-linecap="round" />
        <line x1="${x + 7}" y1="${baseY - 25}" x2="${x + 16}" y2="${baseY - 25}" stroke="rgba(255,255,255,0.4)" stroke-width="1.1" stroke-linecap="round" />
        <line x1="${x + 3.5}" y1="${baseY - 44}" x2="${x + 3.5}" y2="${baseY - 6}" stroke="rgba(255,255,255,0.38)" stroke-width="1.6" stroke-linecap="round" />
      `;
    } else if (cat === 'likier') {
      // Pękata butelka likieru / amaro
      shapeSvg = `
        <path d="M ${x + 9} ${baseY - 68} L ${x + 17} ${baseY - 68} L ${x + 17} ${baseY - 52} C ${x + 25} ${baseY - 46} ${x + 27} ${baseY - 30} ${x + 25} ${baseY - 12} Q ${x + 24} ${baseY} ${x + 13} ${baseY} Q ${x + 2} ${baseY} ${x + 1} ${baseY - 12} C ${x - 1} ${baseY - 30} ${x + 1} ${baseY - 46} ${x + 9} ${baseY - 52} Z"
          fill="${col}" fill-opacity="0.84" stroke="rgba(255,255,255,0.44)" stroke-width="1.2" />
        <rect x="${x + 8.5}" y="${baseY - 73}" width="9" height="6" rx="2" fill="${dark}" stroke="rgba(255,255,255,0.4)" stroke-width="0.8" />
        <circle cx="${x + 13}" cy="${baseY - 26}" r="6.5" fill="rgba(10,14,24,0.62)" stroke="${light}" stroke-width="0.9" />
        <path d="M ${x + 4} ${baseY - 36} Q ${x + 2} ${baseY - 22} ${x + 5} ${baseY - 10}" fill="none" stroke="rgba(255,255,255,0.34)" stroke-width="1.6" stroke-linecap="round" />
      `;
    } else if (cat === 'sok') {
      // Karton / karafka soku
      shapeSvg = `
        <path d="M ${x + 2} ${baseY - 54} L ${x + 12} ${baseY - 64} L ${x + 22} ${baseY - 54} L ${x + 22} ${baseY - 1} L ${x + 2} ${baseY - 1} Z"
          fill="${col}" fill-opacity="0.84" stroke="rgba(255,255,255,0.42)" stroke-width="1.15" stroke-linejoin="round" />
        <line x1="${x + 2}" y1="${baseY - 54}" x2="${x + 22}" y2="${baseY - 54}" stroke="rgba(255,255,255,0.35)" stroke-width="1" />
        <rect x="${x + 9.5}" y="${baseY - 66}" width="5" height="4" rx="1" fill="#f8fafc" />
        <circle cx="${x + 12}" cy="${baseY - 28}" r="5.5" fill="${light}" opacity="0.65" />
      `;
    } else if (cat === 'gazowane') {
      // Smukła puszka / butelka toniku lub napoju gazowanego
      shapeSvg = `
        <path d="M ${x + 4} ${baseY - 54} L ${x + 20} ${baseY - 54} L ${x + 22} ${baseY - 49} L ${x + 22} ${baseY - 3} Q ${x + 12} ${baseY} ${x + 2} ${baseY - 3} L ${x + 2} ${baseY - 49} Z"
          fill="${col}" fill-opacity="0.82" stroke="rgba(255,255,255,0.48)" stroke-width="1.15" />
        <line x1="${x + 4}" y1="${baseY - 54}" x2="${x + 20}" y2="${baseY - 54}" stroke="#e2e8f0" stroke-width="2.4" stroke-linecap="round" />
        <circle cx="${x + 10}" cy="${baseY - 22}" r="1.8" fill="#ffffff" opacity="0.7" />
        <circle cx="${x + 15}" cy="${baseY - 30}" r="1.4" fill="#ffffff" opacity="0.6" />
        <circle cx="${x + 12}" cy="${baseY - 38}" r="1.1" fill="#ffffff" opacity="0.55" />
      `;
    } else if (cat === 'syrop') {
      // Wysoka smukła butelka syropu (styl Monin)
      shapeSvg = `
        <path d="M ${x + 8} ${baseY - 82} L ${x + 14} ${baseY - 82} L ${x + 14} ${baseY - 60} L ${x + 20} ${baseY - 50} L ${x + 20} ${baseY - 1} L ${x + 2} ${baseY - 1} L ${x + 2} ${baseY - 50} L ${x + 8} ${baseY - 60} Z"
          fill="${col}" fill-opacity="0.88" stroke="rgba(255,255,255,0.46)" stroke-width="1.15" />
        <rect x="${x + 7.5}" y="${baseY - 87}" width="7" height="6" rx="1.2" fill="#f59e0b" />
        <rect x="${x + 4}" y="${baseY - 36}" width="14" height="14" rx="2" fill="rgba(255,255,255,0.18)" />
      `;
    } else {
      // Słoiczek dodatku / bittersa
      shapeSvg = `
        <rect x="${x + 4}" y="${baseY - 36}" width="16" height="35" rx="4" fill="${col}" fill-opacity="0.82" stroke="rgba(255,255,255,0.45)" stroke-width="1.15" />
        <rect x="${x + 6}" y="${baseY - 42}" width="12" height="6" rx="1.5" fill="#cbd5e1" />
        <line x1="${x + 7.5}" y1="${baseY - 24}" x2="${x + 16.5}" y2="${baseY - 24}" stroke="rgba(255,255,255,0.55)" stroke-width="1.4" stroke-linecap="round" />
      `;
    }

    return `<g class="mb-shelf-bottle" style="--bt-d:${delay}ms;"><title>${escapeHtml(title)}</title>${shapeSvg}</g>`;
  }

  function renderBarShelfSvg(ownedIngredients, maxVisible = 18) {
    injectAuxStyles();
    const list = Array.isArray(ownedIngredients) ? ownedIngredients : [];
    const W = 640;
    const H = 114;
    const baseY = 98;
    const uid = nextUid('sh');

    let itemsHtml = '';
    let overflowBadge = '';

    if (!list.length) {
      // Pusta półka — delikatne duchy butelek zachęcające do zapełnienia
      const ghostXs = [150, 206, 262, 320, 378, 434];
      const ghostHs = [72, 60, 78, 56, 70, 64];
      itemsHtml = ghostXs.map((gx, i) => `
        <g opacity="0.24">
          <rect x="${gx}" y="${baseY - ghostHs[i]}" width="24" height="${ghostHs[i]}" rx="6"
            fill="none" stroke="rgba(255,255,255,0.55)" stroke-width="1.4" stroke-dasharray="4 3" />
          <rect x="${gx + 7}" y="${baseY - ghostHs[i] - 8}" width="10" height="8" rx="2"
            fill="none" stroke="rgba(255,255,255,0.45)" stroke-width="1.2" />
        </g>
      `).join('');
    } else {
      // Równomierny dobór reprezentacji, jeśli użytkownik ma > maxVisible składników
      let sample = list;
      if (list.length > maxVisible) {
        sample = [];
        const step = list.length / maxVisible;
        for (let i = 0; i < maxVisible; i++) {
          sample.push(list[Math.floor(i * step)]);
        }
        const extra = list.length - maxVisible;
        overflowBadge = `
          <g transform="translate(${W - 52} ${baseY - 28})">
            <rect x="0" y="0" width="38" height="22" rx="11" fill="rgba(15,23,42,0.9)" stroke="var(--mb-accent,#38bdf8)" stroke-width="1.2" />
            <text x="19" y="14.5" text-anchor="middle" fill="#f8fafc" font-family="Inter,sans-serif" font-size="10.5" font-weight="800">+${extra}</text>
          </g>
        `;
      }

      const usableW = overflowBadge ? (W - 96) : (W - 44);
      const slotW = Math.min(34, usableW / Math.max(1, sample.length));
      const totalSpan = slotW * sample.length;
      const startX = Math.max(20, (usableW - totalSpan) / 2 + 16);

      itemsHtml = sample.map((ing, idx) => {
        const x = Math.round(startX + idx * slotW + (slotW - 24) / 2);
        return drawShelfItemSvg(ing, x, baseY, idx);
      }).join('');
    }

    return `
      <svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMax meet" role="img" aria-label="Półka barowa (${list.length} składników)">
        <defs>
          <linearGradient id="${uid}_led" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stop-color="var(--mb-accent,#38bdf8)" stop-opacity="0" />
            <stop offset="22%" stop-color="var(--mb-accent,#38bdf8)" stop-opacity="0.72" />
            <stop offset="50%" stop-color="#ffffff" stop-opacity="0.9" />
            <stop offset="78%" stop-color="var(--mb-accent,#38bdf8)" stop-opacity="0.72" />
            <stop offset="100%" stop-color="var(--mb-accent,#38bdf8)" stop-opacity="0" />
          </linearGradient>
          <linearGradient id="${uid}_plank" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#273248" />
            <stop offset="100%" stop-color="#0f1522" />
          </linearGradient>
        </defs>

        <!-- Subtelna poświata tła półki -->
        <ellipse cx="${W / 2}" cy="${baseY - 4}" rx="${W * 0.42}" ry="26" fill="var(--mb-accent,#38bdf8)" opacity="0.09" />

        <!-- Butelki i składniki -->
        ${itemsHtml}
        ${overflowBadge}

        <!-- Deska półki barowej + listwa LED -->
        <rect x="12" y="${baseY}" width="${W - 24}" height="10" rx="4" fill="url(#${uid}_plank)" stroke="rgba(255,255,255,0.16)" stroke-width="1" />
        <rect x="26" y="${baseY + 9}" width="${W - 52}" height="2.4" rx="1.2" fill="url(#${uid}_led)" />
      </svg>
    `;
  }

  window.BarVisualizer = Object.freeze({
    renderDrinkSvg,
    renderInto,
    animateSinglePour,
    animateShake,
    animateStir,
    playStepByStep,
    stopPlayback,
    buildLayerBreakdown,
    renderBarShelfSvg
  });
})();
