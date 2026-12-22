/* ==========================================================================
   MECEPY BAR — Główny Kontroler Aplikacji (Katalog, Kreator, Mój Barek, Motywy)
   + Regulamin 18+ (2 kroki), 3 tryby żartów (plain / marked / hidden)
   + Pełne wyłączanie zewnętrznych banerów i efektów z motywy.js
   Eksport globalny: window.MecepyBar
   Zależności: window.BarParser, window.BarArt, window.BarVisualizer
   ========================================================================== */
(function () {
  'use strict';

  const STORAGE_KEYS = Object.freeze({
    barOwned:   'mecepy_bar_owned_v1',
    barGarnish: 'mecepy_bar_garnish_v1',
    favorites:  'mecepy_bar_favs_v1',
    customList: 'mecepy_bar_custom_v1',
    prefs:      'mecepy_bar_prefs_v1'
  });

  const CATALOG_PAGE_SIZE = 48;

  const BAR_PRESETS = Object.freeze({
    kitchen:  ['woda_gaz', 'woda', 'cukier', 'syrop_cukr', 'sol', 'sok_cytryna', 'sok_limonka', 'herbata_czarna', 'kawa_espresso', 'mleko'],
    party:    ['wodka', 'rum_bialy', 'gin', 'cola', 'tonik', 'sprite', 'sok_pom', 'sok_zurawina', 'sok_jablko', 'sok_limonka', 'sok_cytryna', 'syrop_cukr'],
    tropical: ['rum_bialy', 'rum_ciemny', 'malibu', 'blue_curacao', 'sok_ananas', 'krem_kokos', 'sok_pom', 'sok_limonka', 'grenadyna', 'sok_marakuja'],
    zero:     ['woda_gaz', 'tonik', 'sprite', 'ginger_beer', 'sok_limonka', 'sok_cytryna', 'sok_pom', 'sok_ananas', 'sok_zurawina', 'syrop_cukr', 'grenadyna', 'krem_kokos']
  });

  const TASTE_SYNONYMS = Object.freeze({
    orzezwiajacy: ['orzezwiajacy', 'swiezy', 'lekki', 'letni'],
    slodki:       ['slodki', 'deserowy'],
    kwasny:       ['kwasny', 'cytrusowy', 'sour'],
    gorzki:       ['gorzki', 'wytrawny', 'aperitivo', 'ziolowy'],
    kremowy:      ['kremowy', 'deserowy', 'mleczny'],
    owocowy:      ['owocowy', 'tropikalny', 'tiki', 'jagodowy'],
    kawowy:       ['kawowy', 'espresso'],
    pikantny:     ['pikantny', 'korzenny', 'ostry', 'imbirowy'],
    shot:         ['shot', 'warstwowy']
  });

  const SEASON_ACCENTS = Object.freeze({
    winter:     { color: '#60a5fa', label: 'Motyw: Zima' },
    zima:       { color: '#60a5fa', label: 'Motyw: Zima' },
    christmas:  { color: '#f87171', label: 'Motyw: Święta' },
    swieta:     { color: '#f87171', label: 'Motyw: Święta' },
    halloween:  { color: '#fb923c', label: 'Motyw: Halloween' },
    easter:     { color: '#a3e635', label: 'Motyw: Wielkanoc' },
    wiosna:     { color: '#34d399', label: 'Motyw: Wiosna' },
    spring:     { color: '#34d399', label: 'Motyw: Wiosna' },
    summer:     { color: '#fbbf24', label: 'Motyw: Lato' },
    lato:       { color: '#fbbf24', label: 'Motyw: Lato' },
    valentine:  { color: '#f472b6', label: 'Motyw: Walentynki' },
    walentynki: { color: '#f472b6', label: 'Motyw: Walentynki' },
    newyear:    { color: '#fde047', label: 'Motyw: Sylwester' },
    sylwester:  { color: '#fde047', label: 'Motyw: Sylwester' },
    cyber:      { color: '#c084fc', label: 'Motyw: Cyber' },
    neon:       { color: '#22d3ee', label: 'Motyw: Neon' },
    gold:       { color: '#fbbf24', label: 'Motyw: Złoty' }
  });

  // --- AUTOMATYCZNY DETEKTOR POZYCJI ŻARTOBLIWYCH I NIEZDATNYCH DO PICIA ---
  const WARN_SVG = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M10.3 3.6 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.6a2 2 0 0 0-3.4 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>';

  const NON_POTABLE_TAGS = new Set([
    'nie_do_picia', 'niedopicia', 'toxic', 'trucizna', 'chemia', 'warsztat', 'garaz'
  ]);

  const JOKE_TAGS = new Set([
    'beka', 'absurd', 'zart', 'mem', 'meme', 'troll', 'prank', 'satyra', 'bekowy'
  ]);

  const NON_POTABLE_ING_RE = /(benzyn|paliw|ropa\b|diesel[_\s]?on|1\.9\s*tdi|olej[_\s]?(silnik|naped|przekladn|hamulc|maszyn)|5w30|10w40|naft\w*|rozpuszczaln|rozcienczaln|terpentyn|aceton|denaturat|metanol|borygo|glikol|chlodnic|spryskiwacz|hamulcow|towot|smar\b|piana[_\s]?aktywn|wybielacz|domestos|chlor\w*|detergent|kret do rur|odkamieniacz|zmywacz|plyn do (naczyn|mycia|prania|plukania|podlog|szyb)|kwas (siark|soln|akumulator|azot)|farb[aey]|lakier|klej\b|cement|zapraw|gips|tynk|wd[\s-]?40|odrdzew|silikon|szampon|mydl|zel pod prysznic|pasta do zeb|perfum|dezodorant|antyperspirant|spirytus salicylow|woda utlenion|jodyn|woda[_\s]?basen|kaluz|sciek|trucizn|toksyczn|niezdatn|nie do picia|nie do spozycia|wylacznie wirtualn|myjni)/i;

  const NON_POTABLE_VESSEL_RE = /(wydech|tlumik|kalosz|gumiak|trampek|kapec|kask|kanist|kubik|\bibc\b|basen|wiadr|konewk|butelk[ai]?[_\s]?pet|opon|felg|toalet|kibel|klozet|wann|betoniark|taczk|akwarium|doniczk|popielniczk|miska dla psa|kuwet|nocnik|cystern|szamb|rynn|beczk[ai]?\s*200|zbiornik\s*1000)/i;

  const NON_POTABLE_GARNISH_RE = /(cygar|kiep|papieros|niedopal|popiol|klucz[_\s]?10|klucz plask|srub|nakretk|gwozdz|zapalk|rekawiczk|kaczuszk|kolo[_\s]?ratunk|smar[_\s]?rim|ze smaru|rdza|rdzy|bateri|skarpet|szmat|gabk|szczotk|papier toalet|kabel|drut|blach|pilnik|mlotek)/i;

  const JOKE_ITEM_RE = /(spirytus|bimber|taniewino|amarena|jabol|krople[_\s]?zoladk|woda[_\s]?po[_\s]?ogork|woda[_\s]?po[_\s]?parow|woda[_\s]?z[_\s]?kapust|sok z kiszonej kapust|kranowk|woda[_\s]?z[_\s]?kranu|rosol|kostka[_\s]?rosol|maggi|veget|majonez|keczup|ketchup|musztard|kefir|maslank|zurek|bigos|sledz|kabanos|parowk|boczek|kielbas|pasztet|guma[_\s]?balon|zelki|zbrodni|absurd|beka|zart|troll|prank|satyr|sloik[_\s]?po[_\s]?ogork|sloik[_\s]?po[_\s]?musztard|musztardowk|termos[_\s]?budowlan|studencki budzet|cebula[_\s]?plaster|surowej cebuli)/i;

  // --- STAN APLIKACJI ---
  const state = {
    db: null,
    view: 'catalog', // 'catalog' | 'creator' | 'bar'
    zeroMode: false,
    themeSync: true,
    rulesAccepted: false,
    jokeMode: 'plain', // 'plain' (bez oznaczeń) | 'marked' (oznaczaj) | 'hidden' (ukryj całkowicie)
    favorites: new Set(),
    barOwned: new Set(),
    barGarnishes: new Set(),
    customDrinks: [],

    catalog: {
      search: '',
      sort: 'alpha_asc',
      diff: 'all',
      base: 'all',
      country: 'all',
      method: 'all',
      glass: 'all',
      taste: 'all',
      onlyFavs: false,
      limit: CATALOG_PAGE_SIZE
    },

    creator: {
      glassId: 'rocks',
      ice: 'cubes',
      mode: 'mixed',
      autoScale: true,
      dose: '40',
      rightTab: 'ingredients',
      pickerSearch: '',
      pickerCat: 'all',
      ingredients: [],
      garnishes: [],
      undoStack: [],
      scaleNoticeTimer: null
    },

    bar: {
      search: '',
      cat: 'all',
      ignoreGarnish: true,
      useSubs: true,
      resTab: 'ready',
      sort: 'diff_asc'
    },

    modal: {
      drink: null,
      showLayers: false,
      portion: '1'
    }
  };

  let catSearchTimer = null;
  let crSearchTimer = null;
  let barSearchTimer = null;
  let themeObserver = null;

  // --- NARZĘDZIA POMOCNICZE ---
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function norm(str) {
    if (window.BarParser && typeof window.BarParser.normalizeText === 'function') {
      return window.BarParser.normalizeText(str);
    }
    return String(str || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/ł/g, 'l');
  }

  function showToast(msg, type = 'info') {
    const host = $('#mbToastHost');
    if (!host) return;
    const el = document.createElement('div');
    el.className = `mb-toast ${type === 'ok' ? 'is-ok' : (type === 'warn' ? 'is-warn' : (type === 'error' ? 'is-error' : ''))}`;
    el.textContent = msg;
    host.appendChild(el);
    setTimeout(() => {
      if (el.isConnected) el.remove();
    }, 3400);
  }

  function copyToClipboard(text, okMsg = 'Skopiowano do schowka.') {
    if (!text) return;
    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      navigator.clipboard.writeText(text)
        .then(() => showToast(okMsg, 'ok'))
        .catch(() => fallbackCopy(text, okMsg));
    } else {
      fallbackCopy(text, okMsg);
    }
  }

  function fallbackCopy(text, okMsg) {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand('copy');
      showToast(okMsg, 'ok');
    } catch (e) {
      showToast('Nie udało się skopiować automatycznie — zaznacz tekst ręcznie.', 'warn');
    }
    ta.remove();
  }

  function downloadTextFile(filename, content) {
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  // --- WSTRZYKIWANIE STYLI (OSTRZEŻENIA + REGULAMIN 2-ETAPOWY) ---
  function injectDynamicStyles() {
    if (document.getElementById('mbDynamicAppStyles')) return;
    const style = document.createElement('style');
    style.id = 'mbDynamicAppStyles';
    style.textContent = `
      .mb-joke-pill {
        display: inline-flex;
        align-items: center;
        gap: 5px;
        align-self: flex-start;
        padding: 2px 7px;
        border-radius: 6px;
        font-size: 0.64rem;
        font-weight: 600;
        letter-spacing: 0.01em;
        color: #cbd5e1;
        background: rgba(148, 163, 184, 0.08);
        border: 1px dashed rgba(148, 163, 184, 0.28);
        opacity: 0.86;
      }
      .mb-joke-pill.is-danger {
        color: #fca5a5;
        background: rgba(248, 113, 113, 0.09);
        border-color: rgba(248, 113, 113, 0.36);
      }
      .mb-joke-pill svg {
        width: 11px;
        height: 11px;
        fill: none;
        stroke: currentColor;
        stroke-width: 2;
        stroke-linecap: round;
        stroke-linejoin: round;
        flex-shrink: 0;
      }
      .mb-joke-note {
        display: flex;
        align-items: flex-start;
        gap: 7px;
        margin-top: 8px;
        padding: 7px 10px;
        border-radius: 9px;
        background: rgba(148, 163, 184, 0.06);
        border: 1px dashed rgba(148, 163, 184, 0.25);
        color: var(--mb-text-muted, #94a3b8);
        font-size: 0.71rem;
        line-height: 1.45;
      }
      .mb-joke-note.is-danger {
        background: rgba(248, 113, 113, 0.07);
        border-color: rgba(248, 113, 113, 0.34);
        color: #fda4af;
      }
      .mb-joke-note svg {
        width: 13px;
        height: 13px;
        margin-top: 1px;
        fill: none;
        stroke: currentColor;
        stroke-width: 2;
        stroke-linecap: round;
        stroke-linejoin: round;
        flex-shrink: 0;
      }
      .mb-tile-flag {
        font-size: 0.6rem;
        font-weight: 700;
        letter-spacing: 0.02em;
        opacity: 0.85;
      }
      .mb-tile-flag.is-danger { color: #fca5a5; }
      .mb-tile-flag.is-joke   { color: #94a3b8; }

      .mb-footer-meta {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        justify-content: center;
        gap: 8px 14px;
        margin-top: 6px;
        font-size: 0.68rem;
        color: var(--mb-text-muted, #64748b);
      }
      .mb-footer-rules-btn {
        background: rgba(255, 255, 255, 0.04);
        border: 1px solid rgba(255, 255, 255, 0.12);
        color: #cbd5e1;
        border-radius: 999px;
        padding: 3px 10px;
        font-family: inherit;
        font-size: 0.67rem;
        font-weight: 600;
        cursor: pointer;
        transition: border-color 0.2s ease, color 0.2s ease, background 0.2s ease;
      }
      .mb-footer-rules-btn:hover {
        border-color: var(--mb-accent, #38bdf8);
        color: #f8fafc;
        background: rgba(255, 255, 255, 0.08);
      }

      /* Dwuetapowe okno regulaminu i trybu żartów */
      .mb-rules-backdrop {
        position: fixed;
        inset: 0;
        z-index: 2600;
        background: rgba(5, 7, 12, 0.86);
        backdrop-filter: blur(10px);
        -webkit-backdrop-filter: blur(10px);
        display: none;
        align-items: center;
        justify-content: center;
        padding: 16px;
      }
      .mb-rules-backdrop.open {
        display: flex;
      }
      .mb-rules-box {
        width: 100%;
        max-width: 510px;
        background: #0f121a;
        border: 1px solid rgba(255, 255, 255, 0.14);
        border-radius: 18px;
        padding: 22px;
        box-shadow: 0 24px 60px rgba(0, 0, 0, 0.72);
        color: #f3f4f6;
        display: flex;
        flex-direction: column;
        gap: 14px;
      }
      .mb-rules-head {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 10px;
      }
      .mb-rules-badge {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        padding: 3px 9px;
        border-radius: 999px;
        font-size: 0.68rem;
        font-weight: 700;
        letter-spacing: 0.06em;
        text-transform: uppercase;
        color: #fbbf24;
        background: rgba(251, 191, 36, 0.1);
        border: 1px solid rgba(251, 191, 36, 0.34);
      }
      .mb-rules-step {
        font-size: 0.7rem;
        color: #94a3b8;
        font-weight: 600;
      }
      .mb-rules-title {
        font-size: 1.15rem;
        font-weight: 700;
        margin: 0;
        color: #f8fafc;
      }
      .mb-rules-list {
        margin: 0;
        padding-left: 18px;
        display: flex;
        flex-direction: column;
        gap: 8px;
        font-size: 0.84rem;
        line-height: 1.5;
        color: #cbd5e1;
      }
      .mb-rules-list strong {
        color: #f8fafc;
      }
      .mb-rules-opts {
        display: flex;
        flex-direction: column;
        gap: 9px;
      }
      .mb-rules-opt {
        width: 100%;
        text-align: left;
        font-family: inherit;
        background: rgba(255, 255, 255, 0.03);
        border: 1px solid rgba(255, 255, 255, 0.11);
        border-radius: 12px;
        padding: 12px 14px;
        cursor: pointer;
        color: #e2e8f0;
        display: flex;
        flex-direction: column;
        gap: 3px;
        transition: border-color 0.2s ease, background 0.2s ease, transform 0.15s ease;
      }
      .mb-rules-opt:hover {
        border-color: rgba(255, 255, 255, 0.28);
        background: rgba(255, 255, 255, 0.06);
      }
      .mb-rules-opt.is-picked {
        border-color: var(--mb-accent, #38bdf8);
        background: rgba(56, 189, 248, 0.11);
      }
      .mb-rules-opt-top {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 8px;
        font-size: 0.88rem;
        font-weight: 700;
        color: #f8fafc;
      }
      .mb-rules-opt-tag {
        font-size: 0.65rem;
        font-weight: 700;
        padding: 2px 7px;
        border-radius: 999px;
        background: rgba(255, 255, 255, 0.08);
        color: #cbd5e1;
      }
      .mb-rules-opt.is-picked .mb-rules-opt-tag {
        background: var(--mb-accent, #38bdf8);
        color: #070b14;
      }
      .mb-rules-opt-desc {
        font-size: 0.76rem;
        line-height: 1.42;
        color: #94a3b8;
      }
      .mb-rules-actions {
        display: flex;
        align-items: center;
        justify-content: flex-end;
        gap: 10px;
        margin-top: 4px;
      }
    `;
    document.head.appendChild(style);
  }

  function ensureFooterControls() {
    const footer = document.querySelector('.mb-footer');
    if (!footer) return;
    let meta = footer.querySelector('.mb-footer-meta');
    if (!meta) {
      meta = document.createElement('div');
      meta.className = 'mb-footer-meta';
      footer.appendChild(meta);
    }
    const modeLabel = state.jokeMode === 'hidden'
      ? 'Żarty: ukryte'
      : (state.jokeMode === 'marked' ? 'Żarty: oznaczone' : 'Żarty: normalnie');
    meta.innerHTML = `
      <span>18+ · Symulator barmański (pozycje żartobliwe wyłącznie dla zabawy).</span>
      <button type="button" class="mb-footer-rules-btn" id="btnOpenRulesSettings">Regulamin i tryb żartów (${esc(modeLabel)})</button>
    `;
  }

  // --- SILNIK AUTOMATYCZNEJ KLASYFIKACJI SKŁADNIKÓW, NACZYŃ, DODATKÓW I DRINKÓW ---
  function classifyIngredient(ing) {
    if (!ing) return null;
    const blob = norm(`${ing.id || ''} ${ing.name || ''} ${ing.desc || ''} ${(ing.flags || []).join(' ')}`);
    if (NON_POTABLE_ING_RE.test(blob)) return 'danger';
    if (JOKE_ITEM_RE.test(blob) || Number(ing.abv) >= 75) return 'joke';
    return null;
  }

  function classifyGlass(glass) {
    if (!glass) return null;
    const blob = norm(`${glass.id || ''} ${glass.svgType || ''} ${glass.name || ''} ${glass.desc || ''}`);
    if (NON_POTABLE_VESSEL_RE.test(blob)) return 'danger';
    if (JOKE_ITEM_RE.test(blob) || Number(glass.capacity) > 2000) return 'joke';
    return null;
  }

  function classifyGarnish(garnish) {
    if (!garnish) return null;
    const sub = norm(garnish.subgroup || '');
    const blob = norm(`${garnish.id || ''} ${garnish.svgType || ''} ${garnish.name || ''} ${garnish.desc || ''}`);
    if (NON_POTABLE_GARNISH_RE.test(blob) || NON_POTABLE_ING_RE.test(blob)) return 'danger';
    if (sub === 'beka' || sub === 'absurd' || sub === 'warsztat' || JOKE_ITEM_RE.test(blob)) return 'joke';
    return null;
  }

  function analyzeDrinkNotice(spec, db) {
    if (!spec) return null;

    let nonPotable = false;
    let joke = false;
    const reasons = [];

    const opts = spec.options || {};
    if (opts.nie_do_picia || opts.toxic || opts.niedopicia) {
      nonPotable = true;
      reasons.push('oznaczenie w pliku');
    }
    if (opts.beka || opts.zart || opts.joke || opts.absurd) {
      joke = true;
    }

    const tags = Array.isArray(spec.tags) ? spec.tags : [];
    for (let i = 0; i < tags.length; i++) {
      const tg = norm(tags[i]);
      if (NON_POTABLE_TAGS.has(tg)) {
        nonPotable = true;
        reasons.push(`tag: ${tags[i]}`);
      } else if (JOKE_TAGS.has(tg)) {
        joke = true;
      }
    }

    if (spec.name || spec.instructions) {
      const drinkBlob = norm(`${spec.name || ''} ${spec.instructions || ''}`);
      if (NON_POTABLE_ING_RE.test(drinkBlob) || NON_POTABLE_VESSEL_RE.test(drinkBlob)) {
        nonPotable = true;
      } else if (JOKE_ITEM_RE.test(drinkBlob)) {
        joke = true;
      }
    }

    const glassDef = db && db.glassMap ? db.glassMap.get(spec.glassId) : { id: spec.glassId };
    const gLvl = classifyGlass(glassDef || { id: spec.glassId });
    if (gLvl === 'danger') {
      nonPotable = true;
      if (glassDef && glassDef.name) reasons.push(glassDef.name);
    } else if (gLvl === 'joke') {
      joke = true;
    }

    const ings = Array.isArray(spec.ingredients) ? spec.ingredients : [];
    for (let i = 0; i < ings.length; i++) {
      const def = (db && db.ingredientMap ? db.ingredientMap.get(ings[i].id) : null) || { id: ings[i].id };
      const lvl = classifyIngredient(def);
      if (lvl === 'danger') {
        nonPotable = true;
        if (def.name) reasons.push(def.name);
      } else if (lvl === 'joke') {
        joke = true;
      }
    }

    const garns = Array.isArray(spec.garnishes) ? spec.garnishes : [];
    for (let i = 0; i < garns.length; i++) {
      const def = (db && db.garnishMap ? db.garnishMap.get(garns[i]) : null) || { id: garns[i] };
      const lvl = classifyGarnish(def);
      if (lvl === 'danger') {
        nonPotable = true;
        if (def.name) reasons.push(def.name);
      } else if (lvl === 'joke') {
        joke = true;
      }
    }

    let abv = typeof spec.abv === 'number' ? spec.abv : null;
    let liquidMl = typeof spec.liquidMl === 'number' ? spec.liquidMl : null;
    if ((abv === null || liquidMl === null) && db && window.BarParser && ings.length) {
      const m = window.BarParser.calculateMetrics(spec, db);
      abv = m.abv;
      liquidMl = m.liquidMl;
    }
    if (liquidMl !== null && liquidMl > 2000) {
      joke = true;
    }
    if (abv !== null && abv >= 65 && liquidMl !== null && liquidMl >= 100) {
      nonPotable = true;
      reasons.push(`${abv.toFixed(0)}% ABV`);
    }

    if (!nonPotable && !joke) return null;

    const hint = reasons.length ? `Wykryto automatycznie: ${Array.from(new Set(reasons)).slice(0, 3).join(', ')}` : '';

    if (nonPotable) {
      return {
        nonPotable: true,
        short: 'Żart · niezdatne do picia',
        full: 'Uwaga (w formie żartu): ta pozycja istnieje wyłącznie dla zabawy w symulatorze — w rzeczywistości nie będzie dobra w smaku i jest całkowicie niezdatna do picia.',
        hint
      };
    }

    return {
      nonPotable: false,
      short: 'W formie żartu · symulator',
      full: 'Informacja (w formie żartu): ta pozycja ma charakter humorystyczny — w rzeczywistości nie będzie dobra w smaku, a część podobnych miksów w barze nie nadaje się do picia.',
      hint
    };
  }

  function isDrinkHidden(drink, db) {
    return state.jokeMode === 'hidden' && Boolean(analyzeDrinkNotice(drink, db));
  }

  function getVisibleDrinkNotice(spec, db) {
    if (state.jokeMode !== 'marked') return null;
    return analyzeDrinkNotice(spec, db);
  }

  function renderInlineJokeNotice(parentEl, elementId, info) {
    if (!parentEl) return;
    let el = document.getElementById(elementId);
    if (!info) {
      if (el) el.remove();
      return;
    }
    if (!el) {
      el = document.createElement('div');
      el.id = elementId;
      parentEl.appendChild(el);
    }
    el.className = `mb-joke-note${info.nonPotable ? ' is-danger' : ''}`;
    if (info.hint) el.title = info.hint;
    else el.removeAttribute('title');
    el.innerHTML = `${WARN_SVG}<span>${esc(info.full)}</span>`;
  }

  // --- DWUETAPOWE OKNO REGULAMINU I WYBORU TRYBU ŻARTÓW ---
  function openRulesModal(startStep = 1) {
    let bd = document.getElementById('mbRulesBackdrop');
    if (!bd) {
      bd = document.createElement('div');
      bd.id = 'mbRulesBackdrop';
      bd.className = 'mb-rules-backdrop';
      bd.setAttribute('role', 'dialog');
      bd.setAttribute('aria-modal', 'true');
      document.body.appendChild(bd);
    }

    let step = startStep === 2 ? 2 : 1;
    let pickedMode = state.jokeMode || 'plain';

    const renderStep = () => {
      if (step === 1) {
        bd.innerHTML = `
          <div class="mb-rules-box">
            <div class="mb-rules-head">
              <span class="mb-rules-badge">18+ · Regulamin</span>
              <span class="mb-rules-step">Krok 1 z 2</span>
            </div>
            <h2 class="mb-rules-title">Zanim wejdziesz do MECEPY BAR</h2>
            <ul class="mb-rules-list">
              <li><strong>Treści 18+:</strong> katalog zawiera przepisy na drinki alkoholowe. Strona jest przeznaczona dla osób pełnoletnich (dostępny jest też filtr bezalkoholowy <strong>0%</strong>).</li>
              <li><strong>Charakter symulatora:</strong> aplikacja służy wyłącznie do zabawy, nauki proporcji i eksperymentowania w Kreatorze.</li>
              <li><strong>Pozycje humorystyczne:</strong> część drinków, naczyń i składników w bazie powstała wyłącznie <strong>w formie żartu</strong> — nie będą dobre w smaku, a część z nich jest całkowicie niezdatna do picia.</li>
            </ul>
            <div class="mb-rules-actions">
              ${state.rulesAccepted ? `<button type="button" class="mb-btn mb-btn-secondary" id="btnRulesCancel">Zamknij</button>` : ''}
              <button type="button" class="mb-btn mb-btn-accent" id="btnRulesNext">Akceptuję — dalej →</button>
            </div>
          </div>
        `;

        const nextBtn = $('#btnRulesNext', bd);
        if (nextBtn) {
          nextBtn.addEventListener('click', () => {
            step = 2;
            renderStep();
          });
        }
        const cancelBtn = $('#btnRulesCancel', bd);
        if (cancelBtn) {
          cancelBtn.addEventListener('click', () => bd.classList.remove('open'));
        }
        return;
      }

      bd.innerHTML = `
        <div class="mb-rules-box">
          <div class="mb-rules-head">
            <span class="mb-rules-badge">Tryb żartów</span>
            <span class="mb-rules-step">Krok 2 z 2</span>
          </div>
          <h2 class="mb-rules-title">Jak wyświetlać żartobliwe pozycje?</h2>
          <div class="mb-rules-opts">
            <button type="button" class="mb-rules-opt ${pickedMode === 'plain' ? 'is-picked' : ''}" data-pick-joke="plain">
              <div class="mb-rules-opt-top">
                <span>Normalnie (bez oznaczeń)</span>
                <span class="mb-rules-opt-tag">Domyślne</span>
              </div>
              <div class="mb-rules-opt-desc">Wszystkie śmieszne drinki, naczynia i składniki są widoczne normalnie, bez dodatkowych etykiet i ostrzeżeń.</div>
            </button>

            <button type="button" class="mb-rules-opt ${pickedMode === 'marked' ? 'is-picked' : ''}" data-pick-joke="marked">
              <div class="mb-rules-opt-top">
                <span>Oznaczaj żarty</span>
                <span class="mb-rules-opt-tag">Strażnik</span>
              </div>
              <div class="mb-rules-opt-desc">Wszystko jest widoczne, ale przy żartobliwych i niezdatnych do picia pozycjach pojawiają się dyskretne ostrzeżenia.</div>
            </button>

            <button type="button" class="mb-rules-opt ${pickedMode === 'hidden' ? 'is-picked' : ''}" data-pick-joke="hidden">
              <div class="mb-rules-opt-top">
                <span>Wyłącz żarty całkowicie</span>
                <span class="mb-rules-opt-tag">Tylko realne</span>
              </div>
              <div class="mb-rules-opt-desc">Ukrywa wszystkie bekowe drinki, naczynia, dodatki i składniki ze strony — zostają wyłącznie realne koktajle.</div>
            </button>
          </div>
          <div class="mb-rules-actions">
            <button type="button" class="mb-btn mb-btn-secondary" id="btnRulesBack">← Wróć</button>
            <button type="button" class="mb-btn mb-btn-accent" id="btnRulesFinish">Wejdź do baru</button>
          </div>
        </div>
      `;

      $$('[data-pick-joke]', bd).forEach((btn) => {
        btn.addEventListener('click', () => {
          pickedMode = btn.dataset.pickJoke;
          $$('[data-pick-joke]', bd).forEach((el) => el.classList.toggle('is-picked', el.dataset.pickJoke === pickedMode));
        });
      });

      const backBtn = $('#btnRulesBack', bd);
      if (backBtn) {
        backBtn.addEventListener('click', () => {
          step = 1;
          renderStep();
        });
      }

      const finishBtn = $('#btnRulesFinish', bd);
      if (finishBtn) {
        finishBtn.addEventListener('click', () => {
          state.rulesAccepted = true;
          state.jokeMode = pickedMode;
          saveStorage('prefs');
          bd.classList.remove('open');
          ensureFooterControls();
          applyJokeModeToApp();
        });
      }
    };

    renderStep();
    bd.classList.add('open');
  }

  function applyJokeModeToApp() {
    const db = state.db;
    if (!db) return;

    // Jeśli w trybie 'hidden' aktualnie wybrane szkło w Kreatorze jest bekowe, wróć na rocks
    if (state.jokeMode === 'hidden') {
      const curG = db.glassMap.get(state.creator.glassId);
      if (classifyGlass(curG)) {
        state.creator.glassId = db.glassMap.has('rocks') ? 'rocks' : db.glasses[0].id;
      }
    }

    populateCatalogFilters();
    updateGlobalCounters();
    renderCatalogGrid();
    if (state.view === 'creator') renderCreatorAll();
    if (state.view === 'bar') renderBarAll();
    if (state.modal.drink && $('#drinkModal') && $('#drinkModal').classList.contains('open')) {
      renderDrinkModal();
    }
  }

  // --- ZAPIS I ODCZYT W localStorage ---
  function loadStorage() {
    try {
      const owned = JSON.parse(localStorage.getItem(STORAGE_KEYS.barOwned) || '[]');
      if (Array.isArray(owned)) state.barOwned = new Set(owned.map(String));

      const garn = JSON.parse(localStorage.getItem(STORAGE_KEYS.barGarnish) || '[]');
      if (Array.isArray(garn)) state.barGarnishes = new Set(garn.map(String));

      const favs = JSON.parse(localStorage.getItem(STORAGE_KEYS.favorites) || '[]');
      if (Array.isArray(favs)) state.favorites = new Set(favs.map(String));

      const customs = JSON.parse(localStorage.getItem(STORAGE_KEYS.customList) || '[]');
      if (Array.isArray(customs)) state.customDrinks = customs;

      const prefs = JSON.parse(localStorage.getItem(STORAGE_KEYS.prefs) || '{}');
      if (prefs && typeof prefs === 'object') {
        if (typeof prefs.themeSync === 'boolean') state.themeSync = prefs.themeSync;
        if (typeof prefs.zeroMode === 'boolean') state.zeroMode = prefs.zeroMode;
        if (typeof prefs.autoScale === 'boolean') state.creator.autoScale = prefs.autoScale;
        if (typeof prefs.ignoreGarnish === 'boolean') state.bar.ignoreGarnish = prefs.ignoreGarnish;
        if (typeof prefs.useSubs === 'boolean') state.bar.useSubs = prefs.useSubs;
        if (typeof prefs.rulesAccepted === 'boolean') state.rulesAccepted = prefs.rulesAccepted;
        if (['plain', 'marked', 'hidden'].includes(prefs.jokeMode)) state.jokeMode = prefs.jokeMode;
      }
    } catch (e) {}
  }

  function saveStorage(which = 'all') {
    try {
      if (which === 'all' || which === 'bar') {
        localStorage.setItem(STORAGE_KEYS.barOwned, JSON.stringify(Array.from(state.barOwned)));
        localStorage.setItem(STORAGE_KEYS.barGarnish, JSON.stringify(Array.from(state.barGarnishes)));
      }
      if (which === 'all' || which === 'favs') {
        localStorage.setItem(STORAGE_KEYS.favorites, JSON.stringify(Array.from(state.favorites)));
      }
      if (which === 'all' || which === 'custom') {
        localStorage.setItem(STORAGE_KEYS.customList, JSON.stringify(state.customDrinks));
      }
      if (which === 'all' || which === 'prefs') {
        localStorage.setItem(STORAGE_KEYS.prefs, JSON.stringify({
          themeSync: state.themeSync,
          zeroMode: state.zeroMode,
          autoScale: state.creator.autoScale,
          ignoreGarnish: state.bar.ignoreGarnish,
          useSubs: state.bar.useSubs,
          rulesAccepted: state.rulesAccepted,
          jokeMode: state.jokeMode
        }));
      }
    } catch (e) {}
  }

  // --- INTEGRACJA Z ../motywy.js (PEŁNE WYŁĄCZANIE BANERA I EFEKTÓW) ---
  function detectSiteTheme() {
    const root = document.documentElement;
    const body = document.body;

    if (window.MecepyThemes) {
      if (typeof window.MecepyThemes.getActiveSeason === 'function') {
        const info = window.MecepyThemes.getActiveSeason();
        if (info && info.active) {
          const idLow = String(info.id || '').toLowerCase();
          const hit = SEASON_ACCENTS[idLow];
          const label = typeof info.name === 'object' ? (info.name.pl || info.name.en) : (info.name || (hit ? hit.label : 'Motyw sezonowy'));
          return {
            color: info.accent || info.color || (hit ? hit.color : '#38bdf8'),
            label: `Motyw: ${label}`
          };
        }
      }
      if (typeof window.MecepyThemes.getAccent === 'function') {
        const acc = window.MecepyThemes.getAccent();
        if (acc) return { color: acc, label: 'Motyw strony głównej' };
      }
    }

    const tokens = [
      root.dataset.theme || '',
      root.dataset.season || '',
      root.dataset.motyw || '',
      body ? body.className : ''
    ].join(' ').toLowerCase();

    const keys = Object.keys(SEASON_ACCENTS);
    for (let i = 0; i < keys.length; i++) {
      if (tokens.includes(keys[i])) {
        return SEASON_ACCENTS[keys[i]];
      }
    }

    try {
      const cs = getComputedStyle(root);
      const extAccent = (cs.getPropertyValue('--accent') || cs.getPropertyValue('--theme-accent') || cs.getPropertyValue('--primary') || '').trim();
      if (/^#[0-9a-fA-F]{3,6}$/.test(extAccent) || extAccent.startsWith('rgb')) {
        return { color: extAccent, label: 'Motyw strony głównej' };
      }
    } catch (e) {}

    const d = new Date();
    const m = d.getMonth() + 1;
    const day = d.getDate();
    if ((m === 12 && day >= 10) || (m === 1 && day <= 10)) return SEASON_ACCENTS.winter;
    if (m === 10 && day >= 20) return SEASON_ACCENTS.halloween;
    if (m === 2 && day >= 10 && day <= 16) return SEASON_ACCENTS.valentine;
    if (m === 7 || m === 8) return SEASON_ACCENTS.summer;

    return { color: null, label: 'Motyw barowy (domyślny)' };
  }

  function toggleExternalThemeAssets(enabled) {
    // 1. Arkusze CSS z motywy.css i wstrzyknięte style motywów
    $$('link[rel="stylesheet"]').forEach((link) => {
      const href = String(link.getAttribute('href') || '').toLowerCase();
      if (href.includes('motywy')) {
        link.disabled = !enabled;
      }
    });

    $$('style').forEach((st) => {
      if (st.id === 'mbDynamicAppStyles') return;
      const idCls = `${st.id || ''} ${st.className || ''}`.toLowerCase();
      const txt = (st.textContent || '').slice(0, 500).toLowerCase();
      if (idCls.includes('motyw') || idCls.includes('theme') || idCls.includes('season') || txt.includes('motyw') || txt.includes('swiet')) {
        st.disabled = !enabled;
      }
    });

    // 2. Ukryj / przywróć baner świąteczny i warstwy efektów (canvas/śnieg/dekoracje) z motywy.js
    const themeElRe = /(motyw|theme-banner|season|holiday|swiet|xmas|christmas|snow|flake|banner|decor|garland|lampk)/i;
    Array.from(document.body ? document.body.children : []).forEach((el) => {
      const tag = el.tagName;
      if (tag === 'SCRIPT' || tag === 'STYLE' || tag === 'NOSCRIPT') return;
      const cls = String(el.className || '');
      const id = String(el.id || '');
      if (cls.includes('mb-') || id.startsWith('mb') || id.endsWith('Modal') || id.startsWith('view-')) return;

      const looksForeignBanner =
        themeElRe.test(id) ||
        themeElRe.test(cls) ||
        el.dataset.motywBanner !== undefined ||
        tag === 'CANVAS' ||
        (!cls && !id && (tag === 'DIV' || tag === 'ASIDE' || tag === 'SECTION'));

      if (looksForeignBanner) {
        if (!enabled) {
          if (el.dataset.mbPrevDisplay === undefined) {
            el.dataset.mbPrevDisplay = el.style.display || '';
          }
          el.style.setProperty('display', 'none', 'important');
        } else if (el.dataset.mbPrevDisplay !== undefined) {
          if (el.dataset.mbPrevDisplay) el.style.display = el.dataset.mbPrevDisplay;
          else el.style.removeProperty('display');
        }
      }
    });

    // 3. API motywy.js (jeśli dostępne)
    if (window.MecepyThemes) {
      if (!enabled && typeof window.MecepyThemes.disable === 'function') window.MecepyThemes.disable();
      if (enabled && typeof window.MecepyThemes.enable === 'function') window.MecepyThemes.enable();
    }
  }

  function applyThemeSync() {
    const root = document.documentElement;
    root.dataset.themeSync = state.themeSync ? 'on' : 'off';

    const btn = $('#btnThemeSync');
    const lbl = $('#themeSyncLabel');
    const sideName = $('#sidebarThemeName');

    if (btn) {
      btn.classList.toggle('is-active', state.themeSync);
      btn.setAttribute('aria-pressed', state.themeSync ? 'true' : 'false');
    }
    if (lbl) lbl.textContent = state.themeSync ? 'Motyw: WŁ' : 'Motyw: WYŁ';

    toggleExternalThemeAssets(state.themeSync);

    if (!state.themeSync) {
      root.style.removeProperty('--mb-accent');
      if (sideName) sideName.textContent = 'Motyw: WYŁ (bazowy)';
      return;
    }

    const detected = detectSiteTheme();
    if (detected && detected.color) {
      root.style.setProperty('--mb-accent', detected.color);
    } else {
      root.style.removeProperty('--mb-accent');
    }
    if (sideName) sideName.textContent = detected ? detected.label : 'Motyw domyślny';
  }

  function initThemeObserver() {
    if (typeof MutationObserver !== 'function') return;
    themeObserver = new MutationObserver(() => {
      if (state.themeSync) {
        applyThemeSync();
      } else {
        toggleExternalThemeAssets(false);
      }
    });
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-theme', 'data-season', 'data-motyw', 'class']
    });
    if (document.body) {
      themeObserver.observe(document.body, {
        attributes: true,
        childList: true,
        attributeFilter: ['class', 'data-theme']
      });
    }
    window.addEventListener('load', () => {
      setTimeout(applyThemeSync, 150);
    }, { once: true });
  }

  // --- NAWIGACJA I AKTUALIZACJA LICZNIKÓW ---
  function switchView(viewName) {
    if (!['catalog', 'creator', 'bar'].includes(viewName)) return;
    state.view = viewName;

    $$('.mb-view').forEach((sec) => {
      sec.classList.toggle('active', sec.id === `view-${viewName}`);
    });
    $$('.mb-nav-btn[data-view], .mb-bnav-btn[data-view]').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.view === viewName);
    });

    if (viewName === 'creator') {
      renderCreatorAll();
    } else if (viewName === 'bar') {
      renderBarAll();
    } else {
      renderCatalogGrid();
    }

    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function getVisibleDrinksList() {
    const db = state.db;
    if (!db) return [];
    if (state.jokeMode !== 'hidden') return db.drinks;
    return db.drinks.filter((d) => !isDrinkHidden(d, db));
  }

  function updateGlobalCounters() {
    const db = state.db;
    const visibleDrinks = getVisibleDrinksList();
    const totalDrinks = visibleDrinks.length;
    const barCnt = state.barOwned.size;

    const setText = (sel, val) => {
      const el = $(sel);
      if (el) el.textContent = String(val);
    };

    setText('#hudFavCount', state.favorites.size);
    setText('#hudBarCount', barCnt);
    setText('#navCatalogCount', totalDrinks);
    setText('#navCustomCount', state.customDrinks.length);
    setText('#navBarCount', barCnt);
    setText('#barSelectedCount', barCnt);
    setText('#crSavedTabCount', state.customDrinks.length);

    if (db) {
      const visibleIngs = state.jokeMode === 'hidden'
        ? db.ingredients.filter((i) => !classifyIngredient(i)).length
        : db.stats.ingredients;
      const visibleGlasses = state.jokeMode === 'hidden'
        ? db.glasses.filter((g) => !classifyGlass(g)).length
        : db.stats.glasses;
      const visibleGarnishes = state.jokeMode === 'hidden'
        ? db.garnishes.filter((g) => !classifyGarnish(g)).length
        : db.stats.garnishes;

      setText('#sideStatDrinks', totalDrinks);
      setText('#sideStatIngs', visibleIngs);
      setText('#sideStatGlasses', visibleGlasses);
      setText('#sideStatGarnishes', visibleGarnishes);
      setText('#hudLibraryStatus', `${totalDrinks} drinków · ${visibleIngs} składników`);
    }

    const btnZero = $('#btnZeroMode');
    if (btnZero) {
      btnZero.classList.toggle('is-active', state.zeroMode);
      btnZero.setAttribute('aria-pressed', state.zeroMode ? 'true' : 'false');
    }

    const btnFavFilter = $('#btnToggleFavFilter');
    if (btnFavFilter) {
      btnFavFilter.classList.toggle('is-active', state.catalog.onlyFavs);
      btnFavFilter.setAttribute('aria-pressed', state.catalog.onlyFavs ? 'true' : 'false');
    }

    const btnBarClr = $('#btnBarClear');
    if (btnBarClr) btnBarClr.disabled = (barCnt === 0 && state.barGarnishes.size === 0);
  }

  // --- RENDEROWANIE POJEDYNCZEJ KARTY DRINKA (KATALOG + MÓJ BAREK) ---
  function renderDrinkCard(drink, matchInfo = null) {
    const db = state.db;
    const isFav = state.favorites.has(drink.id);
    const diffCol = (drink.diffMeta && drink.diffMeta.color) || '#38bdf8';
    const cardAcc = drink.isZero ? 'var(--c-zero)' : diffCol;
    const jokeInfo = getVisibleDrinkNotice(drink, db);

    const svg = window.BarVisualizer.renderDrinkSvg(drink, db, { compact: true });
    const ingPreview = drink.ingredients
      .slice(0, 4)
      .map((i) => {
        const d = db.ingredientMap.get(i.id);
        return d ? d.name : i.id;
      })
      .join(', ') + (drink.ingredients.length > 4 ? ` +${drink.ingredients.length - 4}` : '');

    let matchBadges = '';
    if (matchInfo) {
      if (matchInfo.missing.length === 0) {
        matchBadges = `<span class="mb-tag mb-tag-ok">Gotowy 100%</span>`;
      } else {
        const missNames = matchInfo.missing.map((m) => m.name).join(', ');
        matchBadges = `<span class="mb-tag mb-tag-miss" title="Brakuje: ${esc(missNames)}">Brakuje: ${esc(missNames)}</span>`;
      }
    }

    const jokeBadgeHtml = jokeInfo
      ? `<div class="mb-joke-pill ${jokeInfo.nonPotable ? 'is-danger' : ''}" title="${esc(jokeInfo.full)}">${WARN_SVG}<span>${esc(jokeInfo.short)}</span></div>`
      : '';

    return `
      <article class="mb-drink-card" data-open-drink="${esc(drink.id)}" style="--card-acc:${cardAcc};">
        <div class="mb-card-top">
          <div class="mb-card-badges">
            ${drink.isZero
              ? `<span class="mb-tag mb-tag-zero">0% ABV</span>`
              : `<span class="mb-tag" style="color:${diffCol};border-color:${diffCol}55;">${drink.abv.toFixed(1)}% ABV</span>`}
            <span class="mb-tag" style="color:${diffCol};">${esc(drink.diffMeta ? drink.diffMeta.label : '')}</span>
          </div>
          <button type="button" class="mb-fav-mini ${isFav ? 'is-fav' : ''}" data-fav-toggle="${esc(drink.id)}" title="${isFav ? 'Usuń z ulubionych' : 'Dodaj do ulubionych'}" aria-label="Ulubione">
            ${window.BarArt.renderIcon('heart')}
          </button>
        </div>

        <div class="mb-card-glass-box">${svg}</div>

        <div class="mb-card-meta-row">
          <span>${esc(drink.country)}</span>
          <span>${esc(drink.glassName)}</span>
        </div>

        <div class="mb-card-title" title="${esc(drink.name)}">${esc(drink.name)}</div>
        <div class="mb-card-ing-preview">${esc(ingPreview)}</div>
        ${matchBadges ? `<div class="mb-card-badges">${matchBadges}</div>` : ''}
        ${jokeBadgeHtml}

        <div class="mb-card-foot">
          <span style="color:var(--mb-text-muted);">${drink.ingredients.length} skł. · ${drink.liquidMl} ml</span>
          <span style="color:${cardAcc};">${esc(drink.baseLabel)}</span>
        </div>
      </article>
    `;
  }

  // =========================================================================
  // SEGMENT 1: KATALOG DRINKÓW
  // =========================================================================
  function populateCatalogFilters() {
    const db = state.db;
    if (!db) return;
    const visDrinks = getVisibleDrinksList();

    const baseWrap = $('#catBaseChips');
    if (baseWrap) {
      const baseCounts = new Map();
      visDrinks.forEach((d) => baseCounts.set(d.baseId, (baseCounts.get(d.baseId) || 0) + 1));
      const chips = [
        `<button type="button" class="mb-chip ${state.catalog.base === 'all' ? 'active' : ''}" data-base="all">Wszystkie (${visDrinks.length})</button>`
      ];
      db.bases.forEach((b) => {
        const cnt = baseCounts.get(b.id) || 0;
        if (!cnt) return;
        const col = b.id === 'zero' ? 'var(--c-zero)' : (b.id === 'likiery' ? 'var(--c-likier)' : 'var(--c-alkohol)');
        chips.push(`
          <button type="button" class="mb-chip ${state.catalog.base === b.id ? 'active' : ''}" data-base="${esc(b.id)}" style="--chip-col:${col};">
            <span class="mb-chip-dot"></span>
            <span>${esc(b.label)} (${cnt})</span>
          </button>
        `);
      });
      baseWrap.innerHTML = chips.join('');
    }

    const cSel = $('#catCountryFilter');
    if (cSel) {
      const cCounts = new Map();
      visDrinks.forEach((d) => cCounts.set(d.country, (cCounts.get(d.country) || 0) + 1));
      const opts = ['<option value="all">Kraj: Wszystkie</option>'];
      db.countries.forEach((c) => {
        const cnt = cCounts.get(c.name) || 0;
        if (cnt > 0) opts.push(`<option value="${esc(c.name)}">${esc(c.name)} (${cnt})</option>`);
      });
      cSel.innerHTML = opts.join('');
      cSel.value = cCounts.has(state.catalog.country) ? state.catalog.country : 'all';
    }

    const gSel = $('#catGlassFilter');
    if (gSel) {
      const opts = ['<option value="all">Szkło: Wszystkie</option>'];
      db.glasses.forEach((g) => {
        if (state.jokeMode === 'hidden' && classifyGlass(g)) return;
        opts.push(`<option value="${esc(g.id)}">${esc(g.name)} (${g.capacity} ml)</option>`);
      });
      gSel.innerHTML = opts.join('');
      if (state.catalog.glass !== 'all' && state.jokeMode === 'hidden' && classifyGlass(db.glassMap.get(state.catalog.glass))) {
        state.catalog.glass = 'all';
      }
      gSel.value = state.catalog.glass;
    }
  }

  function getFilteredCatalogDrinks() {
    const db = state.db;
    if (!db) return [];
    const c = state.catalog;
    const q = window.BarParser.normalizeText(c.search);

    const list = getVisibleDrinksList().filter((d) => {
      if (state.zeroMode && !d.isZero) return false;
      if (c.onlyFavs && !state.favorites.has(d.id)) return false;
      if (c.diff !== 'all' && String(d.difficulty) !== String(c.diff)) return false;
      if (c.base !== 'all' && d.baseId !== c.base) return false;
      if (c.country !== 'all' && d.country !== c.country) return false;
      if (c.glass !== 'all' && d.glassId !== c.glass) return false;

      if (c.method !== 'all') {
        if (c.method === 'no_shaker') {
          if (d.method === 'shaker' || d.method === 'blender') return false;
        } else if (d.method !== c.method) {
          return false;
        }
      }

      if (c.taste !== 'all') {
        const syns = TASTE_SYNONYMS[c.taste] || [c.taste];
        const hit = syns.some((s) => d.tags.includes(s) || d.searchBlob.includes(s));
        if (!hit) return false;
      }

      if (q) {
        const terms = q.split(/\s+/).filter(Boolean);
        for (let i = 0; i < terms.length; i++) {
          if (!d.searchBlob.includes(terms[i])) return false;
        }
      }

      return true;
    });

    list.sort((a, b) => {
      switch (c.sort) {
        case 'alpha_desc': return b.name.localeCompare(a.name, 'pl');
        case 'diff_asc':   return a.difficulty - b.difficulty || a.name.localeCompare(b.name, 'pl');
        case 'diff_desc':  return b.difficulty - a.difficulty || a.name.localeCompare(b.name, 'pl');
        case 'abv_asc':    return a.abv - b.abv || a.name.localeCompare(b.name, 'pl');
        case 'abv_desc':   return b.abv - a.abv || a.name.localeCompare(b.name, 'pl');
        case 'ing_asc':    return a.ingredients.length - b.ingredients.length || a.name.localeCompare(b.name, 'pl');
        case 'vol_desc':   return b.liquidMl - a.liquidMl || a.name.localeCompare(b.name, 'pl');
        case 'alpha_asc':
        default:           return a.name.localeCompare(b.name, 'pl');
      }
    });

    return list;
  }

  function renderCatalogGrid() {
    const grid = $('#catGrid');
    const info = $('#catResultsInfo');
    if (!grid || !state.db) return;

    const filtered = getFilteredCatalogDrinks();
    if (info) {
      const zeroTag = state.zeroMode ? ' (tryb 0%)' : '';
      const favTag = state.catalog.onlyFavs ? ' · tylko ulubione' : '';
      info.textContent = `Wyświetlono ${Math.min(filtered.length, state.catalog.limit)} z ${filtered.length} drinków${zeroTag}${favTag}`;
    }

    if (!filtered.length) {
      grid.innerHTML = `<div class="mb-empty" style="grid-column:1/-1;">Brak drinków spełniających wybrane kryteria. Zmień wyszukiwanie lub wyczyść filtry.</div>`;
      return;
    }

    const slice = filtered.slice(0, state.catalog.limit);
    let html = slice.map((d) => renderDrinkCard(d)).join('');

    if (filtered.length > slice.length) {
      const rem = filtered.length - slice.length;
      html += `
        <div style="grid-column:1/-1;display:flex;justify-content:center;padding-top:6px;">
          <button type="button" class="mb-btn mb-btn-secondary" id="btnCatLoadMore">
            Pokaż więcej drinków (pozostało ${rem})
          </button>
        </div>
      `;
    }

    grid.innerHTML = html;
  }

  function resetCatalogFilters() {
    state.catalog.search = '';
    state.catalog.diff = 'all';
    state.catalog.base = 'all';
    state.catalog.country = 'all';
    state.catalog.method = 'all';
    state.catalog.glass = 'all';
    state.catalog.taste = 'all';
    state.catalog.onlyFavs = false;
    state.catalog.limit = CATALOG_PAGE_SIZE;

    if ($('#catSearch')) $('#catSearch').value = '';
    if ($('#catCountryFilter')) $('#catCountryFilter').value = 'all';
    if ($('#catMethodFilter')) $('#catMethodFilter').value = 'all';
    if ($('#catGlassFilter')) $('#catGlassFilter').value = 'all';
    if ($('#catTasteFilter')) $('#catTasteFilter').value = 'all';

    $$('#catDiffChips .mb-chip').forEach((b) => b.classList.toggle('active', b.dataset.diff === 'all'));
    $$('#catBaseChips .mb-chip').forEach((b) => b.classList.toggle('active', b.dataset.base === 'all'));

    updateGlobalCounters();
    renderCatalogGrid();
  }
   // =========================================================================
  // SEGMENT 2: KREATOR DRINKA (ANIMACJE NALEWANIA + AUTO-ROZMIAR SZKŁA)
  // =========================================================================
  function snapshotCreator() {
    const cr = state.creator;
    cr.undoStack.push({
      glassId: cr.glassId,
      ice: cr.ice,
      mode: cr.mode,
      ingredients: cr.ingredients.map((i) => ({ id: i.id, ml: i.ml })),
      garnishes: cr.garnishes.slice()
    });
    if (cr.undoStack.length > 40) cr.undoStack.shift();
  }

  function getCreatorSpec() {
    const cr = state.creator;
    return {
      glassId: cr.glassId,
      ice: cr.ice,
      mode: cr.mode,
      method: cr.mode === 'layered' ? 'warstwowy' : (cr.ice === 'frozen' ? 'blender' : 'budowany'),
      ingredients: cr.ingredients.map((i) => ({ id: i.id, ml: i.ml })),
      garnishes: cr.garnishes.slice(),
      tags: [],
      options: {}
    };
  }

  function estimateCreatorDifficulty(metrics) {
    const cnt = state.creator.ingredients.length;
    const gCnt = state.creator.garnishes.length;
    if (state.creator.mode === 'layered' || cnt >= 6 || (cnt >= 4 && gCnt >= 3)) return 4;
    if (cnt >= 4 || gCnt >= 2 || state.creator.mode === 'gradient') return 3;
    if (cnt >= 3) return 2;
    return 1;
  }

  function showScaleNotice(text) {
    const el = $('#creatorScaleNotice');
    if (!el) return;
    clearTimeout(state.creator.scaleNoticeTimer);
    if (!text) {
      el.style.display = 'none';
      return;
    }
    el.textContent = text;
    el.style.display = 'block';
    state.creator.scaleNoticeTimer = setTimeout(() => {
      if (el.isConnected) el.style.display = 'none';
    }, 4500);
  }

  function findClosestCatalogMatch() {
    const db = state.db;
    const ings = state.creator.ingredients;
    if (!db || ings.length < 2) return null;

    const mySet = new Set(ings.map((i) => i.id));
    let best = null;
    let bestScore = 0;

    const pool = getVisibleDrinksList();
    for (let i = 0; i < pool.length; i++) {
      const d = pool[i];
      if (d.ingredients.length < 2) continue;
      let shared = 0;
      for (let j = 0; j < d.ingredients.length; j++) {
        if (mySet.has(d.ingredients[j].id)) shared++;
      }
      if (shared < 2) continue;
      const union = mySet.size + d.ingredients.length - shared;
      const score = shared / union;
      if (score > bestScore && score >= 0.66) {
        bestScore = score;
        best = { drink: d, pct: Math.round(score * 100) };
      }
    }
    return best;
  }

  function pourIngredientInCreator(ingId) {
    const db = state.db;
    const P = window.BarParser;
    if (!db || !P) return;

    const ingDef = db.ingredientMap.get(ingId);
    if (!ingDef) return;

    const cr = state.creator;
    const curGlass = db.glassMap.get(cr.glassId) || db.glasses[0];
    const prevMetrics = P.calculateMetrics(getCreatorSpec(), db);
    const curLiquid = prevMetrics.liquidMl;

    let addMl = 40;
    if (cr.dose === 'fill') {
      const curDisp = P.getIceDisplacementMl(cr.ice, curGlass.capacity);
      const rem = Math.max(0, curGlass.capacity - (curLiquid + curDisp));
      if (rem >= 10) {
        addMl = Math.round(rem);
      } else if (cr.autoScale) {
        addMl = 60;
      } else {
        showToast('Szklanka jest pełna — włącz Auto-rozmiar szkła lub wybierz większe naczynie.', 'warn');
        return;
      }
    } else {
      addMl = Math.max(5, parseInt(cr.dose, 10) || 40);
    }

    const nextTotalMl = curLiquid + addMl;
    let nextGlass = curGlass;
    let glassUpgraded = false;
    let scaleMsg = '';

    if (cr.autoScale) {
      const scaled = P.findAutoScaledGlass(db, cr.glassId, nextTotalMl, cr.ice);
      if (scaled.glass) {
        nextGlass = scaled.glass;
        if (scaled.changed) {
          glassUpgraded = true;
          scaleMsg = `Powiększono szkło: ${curGlass.name} (${curGlass.capacity} ml) → ${nextGlass.name} (${nextGlass.capacity} ml)`;
        }
      }
      if (scaled.overflow) {
        const maxDisp = P.getIceDisplacementMl(cr.ice, nextGlass.capacity);
        const room = Math.max(0, nextGlass.capacity - (curLiquid + maxDisp));
        if (room < 5) {
          showToast(`Osiągnięto limit największego naczynia (${nextGlass.name} · ${nextGlass.capacity} ml).`, 'warn');
          return;
        }
        addMl = room;
        showToast(`Dolano ostatnie ${addMl} ml do pełnego naczynia (${nextGlass.name}).`, 'warn');
      }
    } else {
      const disp = P.getIceDisplacementMl(cr.ice, curGlass.capacity);
      if (nextTotalMl + disp > curGlass.capacity) {
        const room = Math.max(0, curGlass.capacity - (curLiquid + disp));
        if (room < 5) {
          showToast(`Szklanka ${curGlass.name} (${curGlass.capacity} ml) jest pełna. Włącz „Auto-rozmiar szkła” lub zmień szkło.`, 'warn');
          return;
        }
        addMl = room;
        showToast(`Dopełniono do pełna (+${addMl} ml). Aby lać dalej, włącz Auto-rozmiar.`, 'warn');
      }
    }

    snapshotCreator();

    const lastEntry = cr.ingredients[cr.ingredients.length - 1];
    if (cr.mode === 'layered') {
      if (lastEntry && lastEntry.id === ingId) {
        lastEntry.ml += addMl;
      } else {
        cr.ingredients.push({ id: ingId, ml: addMl });
      }
    } else {
      const existing = cr.ingredients.find((i) => i.id === ingId);
      if (existing) existing.ml += addMl;
      else cr.ingredients.push({ id: ingId, ml: addMl });
    }

    cr.glassId = nextGlass.id;

    const prevDispInTarget = curLiquid > 0 ? P.getIceDisplacementMl(cr.ice, nextGlass.capacity) : 0;
    const prevFillInTarget = nextGlass.capacity > 0 ? Math.min(1, (curLiquid + prevDispInTarget) / nextGlass.capacity) : 0;

    if (scaleMsg) {
      showScaleNotice(scaleMsg);
      showToast(scaleMsg, 'ok');
    }

    renderCreatorMetaAndLists();

    const mount = $('#creatorGlassMount');
    window.BarVisualizer.animateSinglePour(mount, getCreatorSpec(), db, {
      prevFillRatio: prevFillInTarget,
      color: ingDef.color,
      opacity: ingDef.opacity,
      glassUpgraded,
      badgeLabel: `+${addMl} ml · ${ingDef.name}`
    });
  }

  function adjustCreatorIngredient(idx, deltaMl) {
    const cr = state.creator;
    const item = cr.ingredients[idx];
    if (!item || !state.db) return;

    snapshotCreator();
    const nextMl = item.ml + deltaMl;
    if (nextMl <= 0) {
      cr.ingredients.splice(idx, 1);
    } else {
      const P = window.BarParser;
      const totalNext = cr.ingredients.reduce((s, it, i) => s + (i === idx ? nextMl : it.ml), 0);
      if (cr.autoScale) {
        const scaled = P.findAutoScaledGlass(state.db, cr.glassId, totalNext, cr.ice);
        if (scaled.overflow) {
          cr.undoStack.pop();
          showToast('Brak miejsca w największym naczyniu.', 'warn');
          return;
        }
        if (scaled.glass && scaled.changed) {
          const oldG = state.db.glassMap.get(cr.glassId);
          cr.glassId = scaled.glass.id;
          showScaleNotice(`Powiększono szkło: ${oldG ? oldG.name : ''} → ${scaled.glass.name} (${scaled.glass.capacity} ml)`);
        }
      } else {
        const g = state.db.glassMap.get(cr.glassId);
        const disp = P.getIceDisplacementMl(cr.ice, g.capacity);
        if (totalNext + disp > g.capacity) {
          cr.undoStack.pop();
          showToast('Przekroczono pojemność wybranej szklanki.', 'warn');
          return;
        }
      }
      item.ml = nextMl;
    }

    renderCreatorVisualStatic();
    renderCreatorMetaAndLists();
  }

  function toggleCreatorGarnish(gid) {
    const cr = state.creator;
    snapshotCreator();
    const idx = cr.garnishes.indexOf(gid);
    if (idx >= 0) cr.garnishes.splice(idx, 1);
    else cr.garnishes.push(gid);

    renderCreatorVisualStatic();
    renderCreatorMetaAndLists();
    if (cr.rightTab === 'garnishes') renderCreatorPicker();
  }

  function undoCreator() {
    const cr = state.creator;
    if (!cr.undoStack.length) return;
    const prev = cr.undoStack.pop();
    cr.glassId = prev.glassId;
    cr.ice = prev.ice;
    cr.mode = prev.mode;
    cr.ingredients = prev.ingredients;
    cr.garnishes = prev.garnishes;
    showScaleNotice('');
    renderCreatorAll();
  }

  function clearCreator() {
    const cr = state.creator;
    if (!cr.ingredients.length && !cr.garnishes.length) return;
    snapshotCreator();
    cr.ingredients = [];
    cr.garnishes = [];
    showScaleNotice('');
    renderCreatorAll();
    showToast('Szklanka została opróżniona.');
  }

  function loadDrinkIntoCreator(drink) {
    if (!drink || !state.db) return;
    snapshotCreator();
    state.creator.glassId = state.db.glassMap.has(drink.glassId) ? drink.glassId : state.db.glasses[0].id;
    state.creator.ice = drink.ice || 'cubes';
    state.creator.mode = ['mixed', 'layered', 'gradient'].includes(drink.mode) ? drink.mode : 'mixed';
    state.creator.ingredients = drink.ingredients.map((i) => ({ id: i.id, ml: i.ml }));
    state.creator.garnishes = (drink.garnishes || []).slice();
    closeAllModals();
    switchView('creator');
    showToast(`Załadowano „${drink.name}” do Kreatora.`, 'ok');
  }

  function renderCreatorVisualStatic() {
    const mount = $('#creatorGlassMount');
    if (!mount || !state.db) return;
    window.BarVisualizer.renderInto(mount, getCreatorSpec(), state.db, { recalc: true });
  }

  function renderCreatorMetaAndLists() {
    const db = state.db;
    if (!db) return;

    const cr = state.creator;
    const spec = getCreatorSpec();
    const m = window.BarParser.calculateMetrics(spec, db);
    const glass = db.glassMap.get(cr.glassId) || db.glasses[0];
    const diffLvl = estimateCreatorDifficulty(m);
    const diffMeta = window.BarParser.DIFF_META[diffLvl];

    const hasAny = cr.ingredients.length > 0;

    if ($('#crStatGlass')) $('#crStatGlass').textContent = `${glass.name} · ${glass.capacity} ml`;
    if ($('#crStatVol')) {
      const iceNote = m.iceDisplacementMl > 0 ? ' (+lód)' : '';
      $('#crStatVol').textContent = `${m.liquidMl} / ${glass.capacity} ml${iceNote}`;
    }
    const fillPct = Math.min(100, Math.round(m.fillRatio * 100));
    const fillEl = $('#crVolFill');
    if (fillEl) {
      fillEl.style.width = `${fillPct}%`;
      fillEl.classList.toggle('is-full', fillPct >= 92 || m.overflow);
    }

    const abvEl = $('#crStatAbv');
    if (abvEl) {
      abvEl.textContent = m.isZero ? '0.0% ABV' : `${m.abv.toFixed(1)}% ABV`;
      abvEl.style.color = m.isZero ? 'var(--c-zero)' : 'var(--c-alkohol)';
    }
    if ($('#crStatCount')) $('#crStatCount').textContent = String(cr.ingredients.length);
    const diffEl = $('#crStatDiff');
    if (diffEl) {
      diffEl.textContent = diffMeta.label;
      diffEl.style.color = diffMeta.color;
    }

    if ($('#btnCrUndo')) $('#btnCrUndo').disabled = cr.undoStack.length === 0;
    if ($('#btnCrClear')) $('#btnCrClear').disabled = (!hasAny && cr.garnishes.length === 0);
    if ($('#btnCrSave')) $('#btnCrSave').disabled = !hasAny;
    if ($('#btnCrGenTxt')) $('#btnCrGenTxt').disabled = !hasAny;
    if ($('#btnCrReplay')) $('#btnCrReplay').disabled = !hasAny;

    $$('#crModeSeg [data-cr-mode]').forEach((b) => b.classList.toggle('active', b.dataset.crMode === cr.mode));
    $$('#crIceSeg [data-cr-ice]').forEach((b) => b.classList.toggle('active', b.dataset.crIce === cr.ice));
    if ($('#crAutoScale')) $('#crAutoScale').checked = cr.autoScale;

    const matchHint = $('#crRecipeMatchHint');
    if (matchHint) {
      const match = findClosestCatalogMatch();
      matchHint.textContent = match ? `Przypomina: ${match.drink.name} (${match.pct}%)` : '';
    }

    const pouredBox = $('#crPouredList');
    if (pouredBox) {
      if (!cr.ingredients.length) {
        pouredBox.innerHTML = '<div class="mb-empty-sm">Wybierz składniki po prawej stronie, aby zacząć nalewanie.</div>';
      } else {
        pouredBox.innerHTML = cr.ingredients.map((item, idx) => {
          const d = db.ingredientMap.get(item.id);
          const name = d ? d.name : item.id;
          const col = d ? d.color : '#38bdf8';
          const abvTxt = d && d.abv > 0 ? ` · ${d.abv}%` : '';
          return `
            <div class="mb-poured-item">
              <div class="mb-poured-left">
                <span class="mb-color-swatch" style="background:${esc(col)};"></span>
                <span style="font-weight:700;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${esc(name)}</span>
                <span class="mb-muted-sm">${Math.round(item.ml)} ml${abvTxt}</span>
              </div>
              <div class="mb-poured-ctrl">
                <button type="button" class="mb-mini-btn" data-cr-adj="${idx}" data-delta="-10" title="Odejmij 10 ml">−</button>
                <button type="button" class="mb-mini-btn" data-cr-adj="${idx}" data-delta="10" title="Dolej 10 ml">+</button>
                <button type="button" class="mb-mini-btn is-del" data-cr-adj="${idx}" data-delta="-9999" title="Usuń składnik">×</button>
              </div>
            </div>
          `;
        }).join('');
      }
    }

    const gBox = $('#crActiveGarnishes');
    if (gBox) {
      gBox.innerHTML = cr.garnishes.map((gid) => {
        const g = db.garnishMap.get(gid);
        const name = g ? g.name : gid;
        return `<button type="button" class="mb-chip active" style="--chip-col:var(--c-dodatek);" data-cr-rm-garn="${esc(gid)}" title="Kliknij, aby zdjąć dodatek">${esc(name)} ×</button>`;
      }).join('');
    }

    const noticeHost = (gBox && gBox.parentElement) || (pouredBox && pouredBox.parentElement);
    renderInlineJokeNotice(noticeHost, 'crJokeNote', getVisibleDrinkNotice(spec, db));
  }

  function renderCreatorPicker() {
    const db = state.db;
    if (!db) return;

    const cr = state.creator;
    const tab = cr.rightTab;

    $$('#crRightTabs [data-cr-tab]').forEach((b) => b.classList.toggle('active', b.dataset.crTab === tab));
    if ($('#crDoseWrap')) $('#crDoseWrap').style.display = tab === 'ingredients' ? 'flex' : 'none';
    if ($('#crFilterWrap')) $('#crFilterWrap').style.display = (tab === 'ingredients' || tab === 'garnishes') ? 'flex' : 'none';
    if ($('#crPickerGrid')) $('#crPickerGrid').style.display = tab === 'saved' ? 'none' : 'grid';
    if ($('#crSavedPane')) $('#crSavedPane').style.display = tab === 'saved' ? 'flex' : 'none';

    $$('#crDoseSeg [data-dose]').forEach((b) => b.classList.toggle('active', b.dataset.dose === String(cr.dose)));

    if (tab === 'saved') {
      renderSavedCustomList();
      return;
    }

    const grid = $('#crPickerGrid');
    const chips = $('#crCatChips');
    const q = window.BarParser.normalizeText(cr.pickerSearch);

    // 1. ZAKŁADKA SKŁADNIKI
    if (tab === 'ingredients') {
      if (chips) {
        const cats = Object.values(window.BarParser.CATEGORY_META).sort((a, b) => a.order - b.order);
        const ch = ['<button type="button" class="mb-chip ' + (cr.pickerCat === 'all' ? 'active' : '') + '" data-cr-cat="all">Wszystkie</button>'];
        cats.forEach((c) => {
          ch.push(`
            <button type="button" class="mb-chip ${cr.pickerCat === c.id ? 'active' : ''}" data-cr-cat="${c.id}" style="--chip-col:${c.color};">
              <span class="mb-chip-dot"></span><span>${esc(c.label)}</span>
            </button>
          `);
        });
        chips.innerHTML = ch.join('');
      }

      const items = db.ingredients.filter((ing) => {
        if (state.jokeMode === 'hidden' && classifyIngredient(ing)) return false;
        if (state.zeroMode && ing.abv > 0) return false;
        if (cr.pickerCat !== 'all' && ing.category !== cr.pickerCat) return false;
        if (q && !ing.nameNorm.includes(q) && !ing.id.includes(q)) return false;
        return true;
      });

      if (!items.length) {
        grid.innerHTML = `<div class="mb-empty" style="grid-column:1/-1;">Brak pasujących składników${state.zeroMode ? ' (aktywny filtr 0%)' : ''}.</div>`;
        return;
      }

      grid.innerHTML = items.map((ing) => {
        const col = ing.catMeta ? ing.catMeta.color : '#38bdf8';
        const poured = cr.ingredients.reduce((s, x) => s + (x.id === ing.id ? x.ml : 0), 0);
        const cls = state.jokeMode === 'marked' ? classifyIngredient(ing) : null;
        const rightMeta = cls === 'danger'
          ? '<span class="mb-tile-flag is-danger" title="Pozycja w formie żartu — niezdatna do picia">NIE DO PICIA</span>'
          : (cls === 'joke'
            ? '<span class="mb-tile-flag is-joke" title="Pozycja w formie żartu">ŻART</span>'
            : `<span>${ing.flags.includes('gaz') ? 'GAZ' : ''}</span>`);

        return `
          <button type="button" class="mb-pick-tile ${poured > 0 ? 'is-selected' : ''}" data-cr-pour="${esc(ing.id)}" style="--cat-col:${col};">
            <div class="mb-pick-head">
              <span class="mb-color-swatch" style="background:${esc(ing.color)};"></span>
              <span style="font-size:0.68rem;font-weight:800;color:${ing.abv > 0 ? 'var(--c-alkohol)' : 'var(--c-zero)'};">
                ${ing.abv > 0 ? `${ing.abv}% ABV` : '0%'}
              </span>
            </div>
            <div class="mb-pick-name">${esc(ing.name)}</div>
            <div class="mb-pick-desc">${esc(ing.desc || (ing.catMeta ? ing.catMeta.label : ''))}</div>
            <div class="mb-pick-meta">
              <span>${poured > 0 ? `Wlano: ${Math.round(poured)} ml` : (cr.dose === 'fill' ? 'Dopełnij' : `+${cr.dose} ml`)}</span>
              ${rightMeta}
            </div>
          </button>
        `;
      }).join('');
      return;
    }

    // 2. ZAKŁADKA DODATKI
    if (tab === 'garnishes') {
      const visibleGarnishes = db.garnishes.filter((g) => !(state.jokeMode === 'hidden' && classifyGarnish(g)));
      const subgroups = Array.from(new Set(visibleGarnishes.map((g) => g.subgroup)));
      if (chips) {
        const ch = ['<button type="button" class="mb-chip ' + (cr.pickerCat === 'all' ? 'active' : '') + '" data-cr-cat="all">Wszystkie</button>'];
        subgroups.forEach((sg) => {
          ch.push(`<button type="button" class="mb-chip ${cr.pickerCat === sg ? 'active' : ''}" data-cr-cat="${esc(sg)}" style="--chip-col:var(--c-dodatek);">${esc(sg)}</button>`);
        });
        chips.innerHTML = ch.join('');
      }

      const list = visibleGarnishes.filter((g) => {
        if (cr.pickerCat !== 'all' && g.subgroup !== cr.pickerCat) return false;
        if (q && !g.nameNorm.includes(q) && !g.id.includes(q)) return false;
        return true;
      });

      if (!list.length) {
        grid.innerHTML = '<div class="mb-empty" style="grid-column:1/-1;">Brak pasujących dodatków.</div>';
        return;
      }

      grid.innerHTML = list.map((g) => {
        const on = cr.garnishes.includes(g.id);
        const cls = state.jokeMode === 'marked' ? classifyGarnish(g) : null;
        const flagRow = cls === 'danger'
          ? '<div class="mb-pick-meta"><span class="mb-tile-flag is-danger">ŻART · NIE DO PICIA</span><span></span></div>'
          : (cls === 'joke' ? '<div class="mb-pick-meta"><span class="mb-tile-flag is-joke">W FORMIE ŻARTU</span><span></span></div>' : '');

        return `
          <button type="button" class="mb-pick-tile ${on ? 'is-selected' : ''}" data-cr-garn="${esc(g.id)}" style="--cat-col:var(--c-dodatek);">
            <div class="mb-pick-head">
              <div style="width:32px;height:32px;">${window.BarArt.renderGarnishMini(g)}</div>
              <span class="mb-tag" style="color:${on ? 'var(--mb-ok)' : 'var(--mb-text-muted)'};">${on ? 'Dodano' : 'Dodaj'}</span>
            </div>
            <div class="mb-pick-name">${esc(g.name)}</div>
            <div class="mb-pick-desc">${esc(g.desc)}</div>
            ${flagRow}
          </button>
        `;
      }).join('');
      return;
    }

    // 3. ZAKŁADKA SZKLANKA
    if (tab === 'glass') {
      const glasses = db.glasses.filter((g) => !(state.jokeMode === 'hidden' && classifyGlass(g)));
      grid.innerHTML = glasses.map((g) => {
        const active = g.id === cr.glassId;
        const cls = state.jokeMode === 'marked' ? classifyGlass(g) : null;
        const leftLabel = cls === 'danger'
          ? '<span class="mb-tile-flag is-danger">ŻART · NIE DO PICIA</span>'
          : (cls === 'joke'
            ? '<span class="mb-tile-flag is-joke">W FORMIE ŻARTU</span>'
            : `<span>${g.autoScale ? 'Auto-skala: TAK' : 'Specjalne'}</span>`);

        return `
          <button type="button" class="mb-pick-tile ${active ? 'is-selected' : ''}" data-cr-glass="${esc(g.id)}" style="--cat-col:${esc(g.accent)};">
            <div class="mb-pick-head">
              <div style="width:42px;height:52px;">${window.BarArt.renderGlassMini(g)}</div>
              <span class="mb-tag" style="color:${esc(g.accent)};">${g.capacity} ml</span>
            </div>
            <div class="mb-pick-name">${esc(g.name)}</div>
            <div class="mb-pick-desc">${esc(g.desc)}</div>
            <div class="mb-pick-meta">
              ${leftLabel}
              <span>${active ? 'AKTYWNE' : ''}</span>
            </div>
          </button>
        `;
      }).join('');
    }
  }

  function renderSavedCustomList() {
    const listEl = $('#crSavedList');
    const expBtn = $('#btnExportAllCustom');
    if (expBtn) expBtn.disabled = state.customDrinks.length === 0;
    if (!listEl) return;

    if (!state.customDrinks.length) {
      listEl.innerHTML = '<div class="mb-empty-sm">Nie masz jeszcze zapisanych własnych przepisów. Zbuduj drink w Kreatorze i kliknij „Zapisz przepis”.</div>';
      return;
    }

    listEl.innerHTML = state.customDrinks.map((entry, idx) => {
      const g = state.db && state.db.glassMap.get(entry.glassId);
      const totalMl = (entry.ingredients || []).reduce((s, i) => s + (Number(i.ml) || 0), 0);
      return `
        <div class="mb-saved-item">
          <div style="min-width:0;">
            <strong style="font-size:0.86rem;display:block;">${esc(entry.name)}</strong>
            <span class="mb-muted-sm">${esc(g ? g.name : entry.glassId)} · ${Math.round(totalMl)} ml · ${entry.ingredients.length} skł.</span>
          </div>
          <div class="mb-btn-row">
            <button type="button" class="mb-btn mb-btn-secondary mb-btn-sm" data-cr-load-saved="${idx}">Wczytaj</button>
            <button type="button" class="mb-btn mb-btn-danger mb-btn-sm" data-cr-del-saved="${idx}">Usuń</button>
          </div>
        </div>
      `;
    }).join('');
  }

  function saveCurrentCreatorDrink() {
    if (!state.creator.ingredients.length || !state.db) return;
    const rawName = window.prompt('Podaj nazwę dla swojego autorskiego drinka:', `Mój Miks #${state.customDrinks.length + 1}`);
    if (rawName === null) return;
    const name = rawName.trim() || `Mój Miks #${state.customDrinks.length + 1}`;
    const spec = getCreatorSpec();
    const m = window.BarParser.calculateMetrics(spec, state.db);
    const diff = estimateCreatorDifficulty(m);
    const jInfo = analyzeDrinkNotice(spec, state.db);

    const tags = m.isZero ? ['0%', 'autorski'] : ['autorski'];
    if (jInfo) tags.push('beka');

    const record = {
      name,
      country: 'Polska',
      difficulty: diff,
      glassId: spec.glassId,
      method: spec.method,
      ice: spec.ice,
      mode: spec.mode,
      ingredients: spec.ingredients,
      garnishes: spec.garnishes,
      tags,
      instructions: 'Przygotuj składniki w podanych proporcjach w wybranej szklance.',
      savedAt: Date.now()
    };

    state.customDrinks.unshift(record);
    saveStorage('custom');
    updateGlobalCounters();
    if (state.creator.rightTab === 'saved') renderSavedCustomList();
    showToast(`Zapisano autorski przepis „${name}”.`, 'ok');
  }

  function renderCreatorAll() {
    renderCreatorVisualStatic();
    renderCreatorMetaAndLists();
    renderCreatorPicker();
  }

  // =========================================================================
  // SEGMENT 3: MÓJ BAREK (DOPASOWANIE + ASYSTENT ZAKUPÓW)
  // =========================================================================
  function hasIngredientInBar(ingId) {
    if (state.barOwned.has(ingId)) return true;
    if (!state.bar.useSubs || !state.db) return false;

    const def = state.db.ingredientMap.get(ingId);
    if (def && Array.isArray(def.substitutes)) {
      for (let i = 0; i < def.substitutes.length; i++) {
        if (state.barOwned.has(def.substitutes[i])) return true;
      }
    }
    for (const ownedId of state.barOwned) {
      const od = state.db.ingredientMap.get(ownedId);
      if (od && Array.isArray(od.substitutes) && od.substitutes.includes(ingId)) {
        return true;
      }
    }
    return false;
  }

  function evaluateBarMatches() {
    const db = state.db;
    const out = { ready: [], miss1: [], miss2: [] };
    if (!db) return out;

    getVisibleDrinksList().forEach((drink) => {
      if (state.zeroMode && !drink.isZero) return;

      const missing = [];
      const seenMiss = new Set();

      drink.ingredients.forEach((row) => {
        if (!hasIngredientInBar(row.id) && !seenMiss.has(row.id)) {
          seenMiss.add(row.id);
          const def = db.ingredientMap.get(row.id);
          missing.push({ id: row.id, name: def ? def.name : row.id, isGarnish: false });
        }
      });

      if (!state.bar.ignoreGarnish && Array.isArray(drink.garnishes)) {
        drink.garnishes.forEach((gid) => {
          if (!state.barGarnishes.has(gid) && !seenMiss.has('g:' + gid)) {
            seenMiss.add('g:' + gid);
            const gDef = db.garnishMap.get(gid);
            missing.push({ id: gid, name: gDef ? gDef.name : gid, isGarnish: true });
          }
        });
      }

      if (missing.length === 0) out.ready.push({ drink, missing });
      else if (missing.length === 1) out.miss1.push({ drink, missing });
      else if (missing.length === 2) out.miss2.push({ drink, missing });
    });

    const sorter = (a, b) => {
      const da = a.drink;
      const dbk = b.drink;
      switch (state.bar.sort) {
        case 'abv_asc':   return da.abv - dbk.abv || da.name.localeCompare(dbk.name, 'pl');
        case 'abv_desc':  return dbk.abv - da.abv || da.name.localeCompare(dbk.name, 'pl');
        case 'alpha_asc': return da.name.localeCompare(dbk.name, 'pl');
        case 'diff_asc':
        default:          return da.difficulty - dbk.difficulty || da.ingredients.length - dbk.ingredients.length || da.name.localeCompare(dbk.name, 'pl');
      }
    };

    out.ready.sort(sorter);
    out.miss1.sort(sorter);
    out.miss2.sort(sorter);
    return out;
  }

  function renderBarPicker() {
    const db = state.db;
    if (!db) return;

    const tabsWrap = $('#barCatTabs');
    const grid = $('#barIngGrid');
    const cats = Object.values(window.BarParser.CATEGORY_META).sort((a, b) => a.order - b.order);
    const visGarnishes = db.garnishes.filter((g) => !(state.jokeMode === 'hidden' && classifyGarnish(g)));

    if (tabsWrap) {
      const ch = [
        `<button type="button" class="mb-chip ${state.bar.cat === 'all' ? 'active' : ''}" data-bar-cat="all">Wszystkie składniki</button>`
      ];
      cats.forEach((c) => {
        ch.push(`
          <button type="button" class="mb-chip ${state.bar.cat === c.id ? 'active' : ''}" data-bar-cat="${c.id}" style="--chip-col:${c.color};">
            <span class="mb-chip-dot"></span><span>${esc(c.label)}</span>
          </button>
        `);
      });
      ch.push(`
        <button type="button" class="mb-chip ${state.bar.cat === 'garnishes' ? 'active' : ''}" data-bar-cat="garnishes" style="--chip-col:var(--c-dodatek);">
          <span class="mb-chip-dot"></span><span>Dekoracje (${state.barGarnishes.size})</span>
        </button>
      `);
      tabsWrap.innerHTML = ch.join('');
    }

    const q = window.BarParser.normalizeText(state.bar.search);

    if (state.bar.cat === 'garnishes') {
      const list = visGarnishes.filter((g) => !q || g.nameNorm.includes(q) || g.id.includes(q));
      grid.innerHTML = list.map((g) => {
        const has = state.barGarnishes.has(g.id);
        const cls = state.jokeMode === 'marked' ? classifyGarnish(g) : null;
        const note = cls === 'danger'
          ? '<span class="mb-tile-flag is-danger">Żart · nie do picia</span>'
          : (cls === 'joke' ? '<span class="mb-tile-flag is-joke">W formie żartu</span>' : '');
        return `
          <button type="button" class="mb-pick-tile ${has ? 'is-selected' : ''}" data-bar-toggle-garn="${esc(g.id)}" style="--cat-col:var(--c-dodatek);">
            <div class="mb-pick-head">
              <div style="width:26px;height:26px;">${window.BarArt.renderGarnishMini(g)}</div>
              <span style="font-size:0.72rem;font-weight:800;color:${has ? 'var(--mb-ok)' : 'var(--mb-text-muted)'};">${has ? 'MAM' : '+'}</span>
            </div>
            <div class="mb-pick-name">${esc(g.name)}</div>
            ${note}
          </button>
        `;
      }).join('') || '<div class="mb-empty-sm" style="grid-column:1/-1;">Brak dekoracji pasujących do wyszukiwania.</div>';
      return;
    }

    const list = db.ingredients.filter((ing) => {
      if (state.jokeMode === 'hidden' && classifyIngredient(ing)) return false;
      if (state.zeroMode && ing.abv > 0) return false;
      if (state.bar.cat !== 'all' && ing.category !== state.bar.cat) return false;
      if (q && !ing.nameNorm.includes(q) && !ing.id.includes(q)) return false;
      return true;
    });

    if (!list.length) {
      grid.innerHTML = '<div class="mb-empty-sm" style="grid-column:1/-1;">Brak składników pasujących do filtra.</div>';
      return;
    }

    grid.innerHTML = list.map((ing) => {
      const has = state.barOwned.has(ing.id);
      const col = ing.catMeta ? ing.catMeta.color : '#38bdf8';
      const cls = state.jokeMode === 'marked' ? classifyIngredient(ing) : null;
      const note = cls === 'danger'
        ? '<span class="mb-tile-flag is-danger">Żart · nie do picia</span>'
        : (cls === 'joke' ? '<span class="mb-tile-flag is-joke">W formie żartu</span>' : '');
      return `
        <button type="button" class="mb-pick-tile ${has ? 'is-selected' : ''}" data-bar-toggle="${esc(ing.id)}" style="--cat-col:${col};">
          <div class="mb-pick-head">
            <span class="mb-color-swatch" style="background:${esc(ing.color)};"></span>
            <span style="font-size:0.7rem;font-weight:800;color:${has ? 'var(--mb-ok)' : 'var(--mb-text-muted)'};">${has ? 'MAM' : (ing.abv > 0 ? `${ing.abv}%` : '0%')}</span>
          </div>
          <div class="mb-pick-name">${esc(ing.name)}</div>
          ${note}
        </button>
      `;
    }).join('');
  }

  function renderBarResultsAndShopping() {
    const db = state.db;
    if (!db) return;

    const matches = evaluateBarMatches();

    if ($('#barCntReady')) $('#barCntReady').textContent = String(matches.ready.length);
    if ($('#barCntMiss1')) $('#barCntMiss1').textContent = String(matches.miss1.length);
    if ($('#barCntMiss2')) $('#barCntMiss2').textContent = String(matches.miss2.length);
    if ($('#btnBarRandomReady')) $('#btnBarRandomReady').disabled = matches.ready.length === 0;

    $$('#barResTabs [data-bar-res]').forEach((b) => b.classList.toggle('active', b.dataset.barRes === state.bar.resTab));
    if ($('#barIgnoreGarnish')) $('#barIgnoreGarnish').checked = state.bar.ignoreGarnish;
    if ($('#barUseSubs')) $('#barUseSubs').checked = state.bar.useSubs;

    const shopList = $('#barShoppingList');
    if (shopList) {
      const counts = new Map();
      matches.miss1.forEach(({ missing }) => {
        const m = missing[0];
        if (!m || m.isGarnish) return;
        const def = db.ingredientMap.get(m.id);
        if (classifyIngredient(def) === 'danger') return;
        counts.set(m.id, (counts.get(m.id) || 0) + 1);
      });

      let ranked = Array.from(counts.entries())
        .map(([id, cnt]) => ({ id, cnt, ing: db.ingredientMap.get(id), isDirectUnlock: true }))
        .filter((x) => x.ing)
        .sort((a, b) => b.cnt - a.cnt);

      if (!ranked.length) {
        const freq = new Map();
        getVisibleDrinksList().forEach((d) => {
          if (state.zeroMode && !d.isZero) return;
          d.ingredients.forEach((row) => {
            if (!state.barOwned.has(row.id)) {
              const def = db.ingredientMap.get(row.id);
              if (classifyIngredient(def) === 'danger') return;
              freq.set(row.id, (freq.get(row.id) || 0) + 1);
            }
          });
        });
        ranked = Array.from(freq.entries())
          .map(([id, cnt]) => ({ id, cnt, ing: db.ingredientMap.get(id), isDirectUnlock: false }))
          .filter((x) => x.ing)
          .sort((a, b) => b.cnt - a.cnt);
      }

      const top = ranked.slice(0, 6);
      if (!top.length) {
        shopList.innerHTML = '<span class="mb-muted-sm">Masz już niemal pełny barek — większość drinków jest gotowa!</span>';
      } else {
        shopList.innerHTML = top.map((item) => {
          const badge = item.isDirectUnlock ? `+${item.cnt} gotowych` : `w ${item.cnt} drinkach`;
          return `
            <button type="button" class="mb-shop-chip" data-shop-add="${esc(item.id)}">
              <span class="mb-color-swatch" style="background:${esc(item.ing.color)};width:10px;height:10px;"></span>
              <span>${esc(item.ing.name)}</span>
              <span class="mb-shop-badge">${badge}</span>
            </button>
          `;
        }).join('');
      }
    }

    const grid = $('#barResultsGrid');
    if (!grid) return;
    const activeList = matches[state.bar.resTab] || [];

    if (!activeList.length) {
      const hint = state.barOwned.size === 0
        ? 'Zaznacz powyżej składniki, które masz w kuchni lub kliknij jeden z szybkich zestawów (np. „+ Podstawy z kuchni”).'
        : 'Brak drinków w tej zakładce. Sprawdź „Brakuje 1 składnika” lub dodaj produkt z Asystenta zakupów.';
      grid.innerHTML = `<div class="mb-empty" style="grid-column:1/-1;">${hint}</div>`;
      return;
    }

    grid.innerHTML = activeList.slice(0, 80).map((entry) => renderDrinkCard(entry.drink, entry)).join('');
  }

  function renderBarAll() {
    renderBarPicker();
    renderBarResultsAndShopping();
  }

  // =========================================================================
  // MODALE: KARTA SZCZEGÓŁÓW DRINKA, GENERATOR .TXT I FALLBACK OFFLINE
  // =========================================================================
  function getPortionMultiplier(drink) {
    const p = state.modal.portion;
    if (p === 'pitcher') {
      const baseMl = Math.max(40, drink.liquidMl || 180);
      return Math.max(1, Math.round((900 / baseMl) * 10) / 10);
    }
    return Math.max(1, Number(p) || 1);
  }

  function openDrinkModal(drinkId) {
    const db = state.db;
    if (!db) return;
    const drink = db.drinkMap.get(drinkId);
    if (!drink) return;

    state.modal.drink = drink;
    state.modal.showLayers = false;
    state.modal.portion = '1';

    renderDrinkModal();
    const m = $('#drinkModal');
    if (m) m.classList.add('open');
  }

  function renderDrinkModal() {
    const drink = state.modal.drink;
    const db = state.db;
    if (!drink || !db) return;

    const mult = getPortionMultiplier(drink);
    const isFav = state.favorites.has(drink.id);
    const diffCol = drink.diffMeta ? drink.diffMeta.color : '#38bdf8';

    if ($('#dmTitle')) $('#dmTitle').textContent = drink.name;
    if ($('#dmBadges')) {
      $('#dmBadges').innerHTML = `
        <span class="mb-tag">${esc(drink.country)}</span>
        <span class="mb-tag" style="color:${diffCol};border-color:${diffCol}55;">Trudność ${drink.difficulty} · ${esc(drink.diffMeta ? drink.diffMeta.label : '')}</span>
        ${drink.isZero ? '<span class="mb-tag mb-tag-zero">Bezalkoholowy 0%</span>' : `<span class="mb-tag" style="color:var(--c-alkohol);">${esc(drink.baseLabel)}</span>`}
        <span class="mb-tag">${esc(drink.methodLabel)}</span>
      `;
    }

    const visSpec = state.modal.portion === 'pitcher'
      ? Object.assign({}, drink, { glassId: db.glassMap.has('pitcher') ? 'pitcher' : drink.glassId })
      : drink;

    const mount = $('#dmVisualMount');
    window.BarVisualizer.renderInto(mount, visSpec, db, {
      recalc: state.modal.portion === 'pitcher',
      modeOverride: state.modal.showLayers ? 'layered' : null
    });

    const toggleBtn = $('#btnDmToggleLayers');
    if (toggleBtn) {
      toggleBtn.textContent = state.modal.showLayers ? 'Pokaż wymieszany' : 'Rozbij na warstwy';
      toggleBtn.classList.toggle('is-active', state.modal.showLayers);
    }

    const legendEl = $('#dmLayerLegend');
    if (legendEl) {
      const rows = window.BarVisualizer.buildLayerBreakdown(drink, db, mult);
      legendEl.innerHTML = rows.map((r) => `
        <div class="mb-legend-row">
          <span style="display:inline-flex;align-items:center;gap:7px;">
            <span class="mb-color-swatch" style="background:${esc(r.color)};width:10px;height:10px;"></span>
            <span>${esc(r.name)}</span>
          </span>
          <strong style="font-variant-numeric:tabular-nums;">${r.ml} ml (${r.pct}%)</strong>
        </div>
      `).join('');
    }

    const metricsEl = $('#dmMetrics');
    if (metricsEl) {
      const scaledMl = Math.round(drink.liquidMl * mult);
      metricsEl.innerHTML = `
        <div class="mb-metric-tile">
          <span>Moc drinka</span>
          <strong style="color:${drink.isZero ? 'var(--c-zero)' : 'var(--c-alkohol)'};">${drink.abv.toFixed(1)}% ABV</strong>
        </div>
        <div class="mb-metric-tile">
          <span>Objętość</span>
          <strong>${scaledMl} ml</strong>
        </div>
        <div class="mb-metric-tile">
          <span>Szkło i lód</span>
          <strong style="font-size:0.78rem;">${esc(state.modal.portion === 'pitcher' ? 'Dzbanek 1 L' : drink.glassName)}</strong>
        </div>
      `;
    }

    $$('#dmPortionSeg [data-portion]').forEach((b) => b.classList.toggle('active', b.dataset.portion === state.modal.portion));

    const ingList = $('#dmIngList');
    if (ingList) {
      ingList.innerHTML = drink.ingredients.map((row) => {
        const def = db.ingredientMap.get(row.id);
        const name = def ? def.name : row.id;
        const col = def ? def.color : '#38bdf8';
        const have = hasIngredientInBar(row.id);
        const ml = Math.round(row.ml * mult);
        return `
          <div class="mb-dm-ing-row ${have ? 'is-have' : 'is-miss'}">
            <span style="display:inline-flex;align-items:center;gap:8px;min-width:0;">
              <span class="mb-color-swatch" style="background:${esc(col)};width:11px;height:11px;"></span>
              <span style="font-weight:700;">${esc(name)}</span>
              ${def && def.abv > 0 ? `<span class="mb-muted-sm">(${def.abv}%)</span>` : ''}
            </span>
            <span style="display:inline-flex;align-items:center;gap:8px;flex-shrink:0;">
              <strong style="font-variant-numeric:tabular-nums;">${ml} ml</strong>
              <span style="width:15px;height:15px;color:${have ? 'var(--mb-ok)' : 'var(--mb-danger)'};" title="${have ? 'Masz w Moim Barku' : 'Brak w Moim Barku'}">
                ${window.BarArt.renderIcon(have ? 'check' : 'cross')}
              </span>
            </span>
          </div>
        `;
      }).join('');
    }

    const garnRow = $('#dmGarnishList');
    if (garnRow) {
      const tags = [`<span class="mb-tag">Lód: ${esc(drink.iceLabel)}</span>`];
      (drink.garnishes || []).forEach((gid) => {
        const g = db.garnishMap.get(gid);
        tags.push(`<span class="mb-tag" style="color:var(--c-dodatek);border-color:rgba(52,211,153,0.35);">+ ${esc(g ? g.name : gid)}</span>`);
      });
      garnRow.innerHTML = tags.join('');
    }

    const instrEl = $('#dmInstructions');
    if (instrEl) instrEl.textContent = drink.instructions;
    renderInlineJokeNotice(instrEl ? instrEl.parentElement : null, 'dmJokeNote', getVisibleDrinkNotice(drink, db));

    const favBtn = $('#btnDmFav');
    if (favBtn) {
      favBtn.textContent = isFav ? 'Usuń z ulubionych' : 'Dodaj do ulubionych';
      favBtn.classList.toggle('mb-btn-danger', isFav);
      favBtn.classList.toggle('mb-btn-accent', !isFav);
    }
  }

  function openTxtGeneratorModal() {
    if (!state.creator.ingredients.length || !state.db) return;
    const spec = getCreatorSpec();
    const m = window.BarParser.calculateMetrics(spec, state.db);
    const diff = estimateCreatorDifficulty(m);
    const jInfo = analyzeDrinkNotice(spec, state.db);

    if ($('#tgName') && !$('#tgName').value.trim()) $('#tgName').value = 'Mój Autorski Drink';
    if ($('#tgDiff')) $('#tgDiff').value = String(diff);
    if ($('#tgMethod')) $('#tgMethod').value = spec.method;
    if ($('#tgTags')) {
      const baseTags = m.isZero ? ['0%', 'autorski', 'orzezwiajacy'] : ['autorski'];
      if (jInfo) baseTags.push('beka');
      $('#tgTags').value = baseTags.join(', ');
    }
    if ($('#tgInstructions') && !$('#tgInstructions').value.trim()) {
      $('#tgInstructions').value = 'Połącz składniki w schłodzonym szkle i udekoruj przed podaniem.';
    }

    refreshTxtGeneratorOutput();
    const modal = $('#txtGenModal');
    if (modal) modal.classList.add('open');
  }

  function refreshTxtGeneratorOutput() {
    const spec = getCreatorSpec();
    const tagsRaw = ($('#tgTags') ? $('#tgTags').value : '').split(',').map((s) => s.trim()).filter(Boolean);
    const line = window.BarParser.formatDrinkLine({
      name: $('#tgName') ? $('#tgName').value : 'Mój Drink',
      country: $('#tgCountry') ? $('#tgCountry').value : 'Polska',
      difficulty: $('#tgDiff') ? $('#tgDiff').value : 2,
      glassId: spec.glassId,
      method: $('#tgMethod') ? $('#tgMethod').value : spec.method,
      ice: spec.ice,
      mode: spec.mode,
      ingredients: spec.ingredients,
      garnishes: spec.garnishes,
      tags: tagsRaw,
      instructions: $('#tgInstructions') ? $('#tgInstructions').value : ''
    });
    if ($('#tgOutput')) $('#tgOutput').value = line;
  }

  function openOfflineModal(customMsg = '') {
    if (customMsg && $('#offlineMsg')) $('#offlineMsg').textContent = customMsg;
    const m = $('#offlineModal');
    if (m) m.classList.add('open');
  }

  function closeAllModals() {
    if ($('#dmVisualMount')) window.BarVisualizer.stopPlayback($('#dmVisualMount'));
    $$('.mb-modal-backdrop.open').forEach((m) => m.classList.remove('open'));
  }

  // --- ŁADOWANIE BIBLIOTEKI I START ---
  function applyLoadedDatabase(db, sourceLabel = 'biblioteka.txt') {
    state.db = db;

    if (!db.glassMap.has(state.creator.glassId) && db.glasses.length) {
      state.creator.glassId = db.glassMap.has('rocks') ? 'rocks' : db.glasses[0].id;
    }

    for (const id of Array.from(state.barOwned)) {
      if (!db.ingredientMap.has(id)) state.barOwned.delete(id);
    }

    applyJokeModeToApp();

    if (db.warnings && db.warnings.length) {
      console.warn('[MECEPY BAR] Ostrzeżenia z parsera biblioteka.txt:', db.warnings);
    }
    showToast(`Załadowano ${sourceLabel}: ${db.stats.drinks} drinków i ${db.stats.ingredients} składników.`, 'ok');
  }

  async function bootLibrary() {
    try {
      const db = await window.BarParser.loadFromUrl('biblioteka.txt');
      applyLoadedDatabase(db, 'biblioteka.txt');
    } catch (err) {
      if ($('#hudLibraryStatus')) $('#hudLibraryStatus').textContent = 'Wymagany plik biblioteka.txt';
      openOfflineModal(err.message);
    }
  }

  // --- OBSŁUGA ZDARZEŃ ---
  function bindEvents() {
    document.addEventListener('click', (e) => {
      if (e.target.closest('#btnOpenRulesSettings')) {
        openRulesModal(2);
        return;
      }

      const navBtn = e.target.closest('[data-view]');
      if (navBtn && (navBtn.classList.contains('mb-nav-btn') || navBtn.classList.contains('mb-bnav-btn') || navBtn.id === 'btnHudBar')) {
        switchView(navBtn.dataset.view);
        return;
      }

      const favMini = e.target.closest('[data-fav-toggle]');
      if (favMini) {
        e.stopPropagation();
        const id = favMini.dataset.favToggle;
        if (state.favorites.has(id)) state.favorites.delete(id);
        else state.favorites.add(id);
        saveStorage('favs');
        updateGlobalCounters();
        favMini.classList.toggle('is-fav', state.favorites.has(id));
        if (state.catalog.onlyFavs && state.view === 'catalog') renderCatalogGrid();
        return;
      }

      const card = e.target.closest('[data-open-drink]');
      if (card) {
        openDrinkModal(card.dataset.openDrink);
        return;
      }

      if (e.target.closest('#btnCatLoadMore')) {
        state.catalog.limit += CATALOG_PAGE_SIZE;
        renderCatalogGrid();
      }
    });

    if ($('#btnZeroMode')) {
      $('#btnZeroMode').addEventListener('click', () => {
        state.zeroMode = !state.zeroMode;
        state.catalog.limit = CATALOG_PAGE_SIZE;
        saveStorage('prefs');
        updateGlobalCounters();
        renderCatalogGrid();
        if (state.view === 'creator') renderCreatorPicker();
        if (state.view === 'bar') renderBarAll();
        showToast(state.zeroMode ? 'Włączono tryb: Tylko bezalkoholowe 0%.' : 'Wyłączono filtr 0% — pokazano pełną bazę.');
      });
    }

    if ($('#btnThemeSync')) {
      $('#btnThemeSync').addEventListener('click', () => {
        state.themeSync = !state.themeSync;
        saveStorage('prefs');
        applyThemeSync();
        showToast(state.themeSync ? 'Włączono synchronizację z motywem strony głównej.' : 'Wyłączono motyw strony — przywrócono wygląd bazowy.');
      });
    }

    if ($('#btnHudFavs')) {
      $('#btnHudFavs').addEventListener('click', () => {
        state.catalog.onlyFavs = !state.catalog.onlyFavs;
        state.catalog.limit = CATALOG_PAGE_SIZE;
        switchView('catalog');
        updateGlobalCounters();
        renderCatalogGrid();
      });
    }

    if ($('#btnReloadTxt')) {
      $('#btnReloadTxt').addEventListener('click', () => openOfflineModal());
    }

    // --- ZDARZENIA SEGMENTU 1: KATALOG ---
    if ($('#catSearch')) {
      $('#catSearch').addEventListener('input', (e) => {
        state.catalog.search = e.target.value;
        state.catalog.limit = CATALOG_PAGE_SIZE;
        clearTimeout(catSearchTimer);
        catSearchTimer = setTimeout(renderCatalogGrid, 140);
      });
    }
    if ($('#catSort')) {
      $('#catSort').addEventListener('change', (e) => {
        state.catalog.sort = e.target.value;
        renderCatalogGrid();
      });
    }
    if ($('#btnCatResetFilters')) {
      $('#btnCatResetFilters').addEventListener('click', resetCatalogFilters);
    }
    if ($('#btnToggleFavFilter')) {
      $('#btnToggleFavFilter').addEventListener('click', () => {
        state.catalog.onlyFavs = !state.catalog.onlyFavs;
        state.catalog.limit = CATALOG_PAGE_SIZE;
        updateGlobalCounters();
        renderCatalogGrid();
      });
    }
    if ($('#btnRandomCatalog')) {
      $('#btnRandomCatalog').addEventListener('click', () => {
        const list = getFilteredCatalogDrinks();
        if (!list.length) {
          showToast('Brak drinków do wylosowania przy obecnych filtrach.', 'warn');
          return;
        }
        const pick = list[Math.floor(Math.random() * list.length)];
        openDrinkModal(pick.id);
      });
    }
    if ($('#catDiffChips')) {
      $('#catDiffChips').addEventListener('click', (e) => {
        const b = e.target.closest('[data-diff]');
        if (!b) return;
        state.catalog.diff = b.dataset.diff;
        state.catalog.limit = CATALOG_PAGE_SIZE;
        $$('#catDiffChips .mb-chip').forEach((el) => el.classList.toggle('active', el.dataset.diff === state.catalog.diff));
        renderCatalogGrid();
      });
    }
    if ($('#catBaseChips')) {
      $('#catBaseChips').addEventListener('click', (e) => {
        const b = e.target.closest('[data-base]');
        if (!b) return;
        state.catalog.base = b.dataset.base;
        state.catalog.limit = CATALOG_PAGE_SIZE;
        $$('#catBaseChips .mb-chip').forEach((el) => el.classList.toggle('active', el.dataset.base === state.catalog.base));
        renderCatalogGrid();
      });
    }
    ['#catCountryFilter', '#catMethodFilter', '#catGlassFilter', '#catTasteFilter'].forEach((sel) => {
      const el = $(sel);
      if (!el) return;
      el.addEventListener('change', () => {
        if (sel === '#catCountryFilter') state.catalog.country = el.value;
        else if (sel === '#catMethodFilter') state.catalog.method = el.value;
        else if (sel === '#catGlassFilter') state.catalog.glass = el.value;
        else if (sel === '#catTasteFilter') state.catalog.taste = el.value;
        state.catalog.limit = CATALOG_PAGE_SIZE;
        renderCatalogGrid();
      });
    });

    // --- ZDARZENIA SEGMENTU 2: KREATOR ---
    if ($('#btnCrUndo')) $('#btnCrUndo').addEventListener('click', undoCreator);
    if ($('#btnCrClear')) $('#btnCrClear').addEventListener('click', clearCreator);
    if ($('#btnCrSave')) $('#btnCrSave').addEventListener('click', saveCurrentCreatorDrink);
    if ($('#btnCrGenTxt')) $('#btnCrGenTxt').addEventListener('click', openTxtGeneratorModal);
    if ($('#btnCrReplay')) {
      $('#btnCrReplay').addEventListener('click', () => {
        if (!state.creator.ingredients.length || !state.db) return;
        window.BarVisualizer.playStepByStep($('#creatorGlassMount'), getCreatorSpec(), state.db);
      });
    }

    if ($('#crModeSeg')) {
      $('#crModeSeg').addEventListener('click', (e) => {
        const b = e.target.closest('[data-cr-mode]');
        if (!b) return;
        state.creator.mode = b.dataset.crMode;
        renderCreatorVisualStatic();
        renderCreatorMetaAndLists();
      });
    }

    if ($('#crIceSeg')) {
      $('#crIceSeg').addEventListener('click', (e) => {
        const b = e.target.closest('[data-cr-ice]');
        if (!b || !state.db) return;
        snapshotCreator();
        state.creator.ice = b.dataset.crIce;

        if (state.creator.autoScale && state.creator.ingredients.length) {
          const totalMl = state.creator.ingredients.reduce((s, i) => s + i.ml, 0);
          const scaled = window.BarParser.findAutoScaledGlass(state.db, state.creator.glassId, totalMl, state.creator.ice);
          if (scaled.glass && scaled.changed) {
            const oldG = state.db.glassMap.get(state.creator.glassId);
            state.creator.glassId = scaled.glass.id;
            showScaleNotice(`Lód powiększył objętość: ${oldG ? oldG.name : ''} → ${scaled.glass.name} (${scaled.glass.capacity} ml)`);
          }
        }
        renderCreatorVisualStatic();
        renderCreatorMetaAndLists();
      });
    }

    if ($('#crAutoScale')) {
      $('#crAutoScale').addEventListener('change', (e) => {
        state.creator.autoScale = e.target.checked;
        saveStorage('prefs');
      });
    }

    if ($('#crRightTabs')) {
      $('#crRightTabs').addEventListener('click', (e) => {
        const b = e.target.closest('[data-cr-tab]');
        if (!b) return;
        state.creator.rightTab = b.dataset.crTab;
        state.creator.pickerCat = 'all';
        state.creator.pickerSearch = '';
        if ($('#crPickerSearch')) $('#crPickerSearch').value = '';
        renderCreatorPicker();
      });
    }

    if ($('#crDoseSeg')) {
      $('#crDoseSeg').addEventListener('click', (e) => {
        const b = e.target.closest('[data-dose]');
        if (!b) return;
        state.creator.dose = b.dataset.dose;
        renderCreatorPicker();
      });
    }

    if ($('#crPickerSearch')) {
      $('#crPickerSearch').addEventListener('input', (e) => {
        state.creator.pickerSearch = e.target.value;
        clearTimeout(crSearchTimer);
        crSearchTimer = setTimeout(renderCreatorPicker, 110);
      });
    }

    if ($('#crCatChips')) {
      $('#crCatChips').addEventListener('click', (e) => {
        const b = e.target.closest('[data-cr-cat]');
        if (!b) return;
        state.creator.pickerCat = b.dataset.crCat;
        renderCreatorPicker();
      });
    }

    if ($('#crPickerGrid')) {
      $('#crPickerGrid').addEventListener('click', (e) => {
        const pourBtn = e.target.closest('[data-cr-pour]');
        if (pourBtn) {
          pourIngredientInCreator(pourBtn.dataset.crPour);
          return;
        }
        const garnBtn = e.target.closest('[data-cr-garn]');
        if (garnBtn) {
          toggleCreatorGarnish(garnBtn.dataset.crGarn);
          return;
        }
        const glassBtn = e.target.closest('[data-cr-glass]');
        if (glassBtn) {
          snapshotCreator();
          state.creator.glassId = glassBtn.dataset.crGlass;
          showScaleNotice('');
          renderCreatorVisualStatic();
          renderCreatorMetaAndLists();
          renderCreatorPicker();
        }
      });
    }

    if ($('#crPouredList')) {
      $('#crPouredList').addEventListener('click', (e) => {
        const b = e.target.closest('[data-cr-adj]');
        if (!b) return;
        adjustCreatorIngredient(Number(b.dataset.crAdj), Number(b.dataset.delta));
      });
    }

    if ($('#crActiveGarnishes')) {
      $('#crActiveGarnishes').addEventListener('click', (e) => {
        const b = e.target.closest('[data-cr-rm-garn]');
        if (b) toggleCreatorGarnish(b.dataset.crRmGarn);
      });
    }

    if ($('#crSavedList')) {
      $('#crSavedList').addEventListener('click', (e) => {
        const loadBtn = e.target.closest('[data-cr-load-saved]');
        if (loadBtn) {
          const item = state.customDrinks[Number(loadBtn.dataset.crLoadSaved)];
          if (item) loadDrinkIntoCreator(item);
          return;
        }
        const delBtn = e.target.closest('[data-cr-del-saved]');
        if (delBtn) {
          state.customDrinks.splice(Number(delBtn.dataset.crDelSaved), 1);
          saveStorage('custom');
          updateGlobalCounters();
          renderSavedCustomList();
        }
      });
    }

    if ($('#btnExportAllCustom')) {
      $('#btnExportAllCustom').addEventListener('click', () => {
        if (!state.customDrinks.length) return;
        const lines = ['# === MOJE AUTORSKIE DRINKI (wklej do sekcji [DRINKI] w biblioteka.txt) ==='];
        state.customDrinks.forEach((d) => lines.push(window.BarParser.formatDrinkLine(d)));
        downloadTextFile('moje-drinki.txt', lines.join('\n') + '\n');
        showToast('Pobrano plik moje-drinki.txt.', 'ok');
      });
    }

    // --- ZDARZENIA SEGMENTU 3: MÓJ BAREK ---
    if ($('#barPresets')) {
      $('#barPresets').addEventListener('click', (e) => {
        const b = e.target.closest('[data-bar-preset]');
        if (!b || !state.db) return;
        const ids = BAR_PRESETS[b.dataset.barPreset] || [];
        let added = 0;
        ids.forEach((id) => {
          if (state.db.ingredientMap.has(id) && !state.barOwned.has(id)) {
            state.barOwned.add(id);
            added++;
          }
        });
        saveStorage('bar');
        updateGlobalCounters();
        renderBarAll();
        showToast(added > 0 ? `Dodano ${added} składników do Mojego Barku.` : 'Wszystkie składniki z tego zestawu są już zaznaczone.', 'ok');
      });
    }

    if ($('#btnBarClear')) {
      $('#btnBarClear').addEventListener('click', () => {
        state.barOwned.clear();
        state.barGarnishes.clear();
        saveStorage('bar');
        updateGlobalCounters();
        renderBarAll();
        showToast('Wyczyszczono zawartość Mojego Barku.');
      });
    }

    if ($('#btnBarRandomReady')) {
      $('#btnBarRandomReady').addEventListener('click', () => {
        const ready = evaluateBarMatches().ready;
        if (!ready.length) return;
        const pick = ready[Math.floor(Math.random() * ready.length)];
        openDrinkModal(pick.drink.id);
      });
    }

    if ($('#barSearch')) {
      $('#barSearch').addEventListener('input', (e) => {
        state.bar.search = e.target.value;
        clearTimeout(barSearchTimer);
        barSearchTimer = setTimeout(renderBarPicker, 110);
      });
    }

    if ($('#barCatTabs')) {
      $('#barCatTabs').addEventListener('click', (e) => {
        const b = e.target.closest('[data-bar-cat]');
        if (!b) return;
        state.bar.cat = b.dataset.barCat;
        renderBarPicker();
      });
    }

    if ($('#barIngGrid')) {
      $('#barIngGrid').addEventListener('click', (e) => {
        const ingBtn = e.target.closest('[data-bar-toggle]');
        if (ingBtn) {
          const id = ingBtn.dataset.barToggle;
          if (state.barOwned.has(id)) state.barOwned.delete(id);
          else state.barOwned.add(id);
          saveStorage('bar');
          updateGlobalCounters();
          renderBarAll();
          return;
        }
        const garnBtn = e.target.closest('[data-bar-toggle-garn]');
        if (garnBtn) {
          const gid = garnBtn.dataset.barToggleGarn;
          if (state.barGarnishes.has(gid)) state.barGarnishes.delete(gid);
          else state.barGarnishes.add(gid);
          saveStorage('bar');
          updateGlobalCounters();
          renderBarAll();
        }
      });
    }

    if ($('#barShoppingList')) {
      $('#barShoppingList').addEventListener('click', (e) => {
        const b = e.target.closest('[data-shop-add]');
        if (!b || !state.db) return;
        const id = b.dataset.shopAdd;
        state.barOwned.add(id);
        saveStorage('bar');
        updateGlobalCounters();
        renderBarAll();
        const def = state.db.ingredientMap.get(id);
        showToast(`Dodano „${def ? def.name : id}” do Mojego Barku.`, 'ok');
      });
    }

    if ($('#barIgnoreGarnish')) {
      $('#barIgnoreGarnish').addEventListener('change', (e) => {
        state.bar.ignoreGarnish = e.target.checked;
        saveStorage('prefs');
        renderBarResultsAndShopping();
      });
    }
    if ($('#barUseSubs')) {
      $('#barUseSubs').addEventListener('change', (e) => {
        state.bar.useSubs = e.target.checked;
        saveStorage('prefs');
        renderBarResultsAndShopping();
      });
    }

    if ($('#barResTabs')) {
      $('#barResTabs').addEventListener('click', (e) => {
        const b = e.target.closest('[data-bar-res]');
        if (!b) return;
        state.bar.resTab = b.dataset.barRes;
        renderBarResultsAndShopping();
      });
    }
    if ($('#barResultSort')) {
      $('#barResultSort').addEventListener('change', (e) => {
        state.bar.sort = e.target.value;
        renderBarResultsAndShopping();
      });
    }

    // --- ZDARZENIA MODALI ---
    if ($('#btnCloseDrinkModal')) $('#btnCloseDrinkModal').addEventListener('click', closeAllModals);
    if ($('#btnCloseTxtModal')) $('#btnCloseTxtModal').addEventListener('click', closeAllModals);
    if ($('#btnCloseOfflineModal')) $('#btnCloseOfflineModal').addEventListener('click', closeAllModals);

    $$('.mb-modal-backdrop').forEach((bd) => {
      bd.addEventListener('click', (e) => {
        if (e.target === bd) closeAllModals();
      });
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        const rulesBd = document.getElementById('mbRulesBackdrop');
        if (rulesBd && rulesBd.classList.contains('open') && state.rulesAccepted) {
          rulesBd.classList.remove('open');
          return;
        }
        closeAllModals();
      }
    });

    if ($('#btnDmToggleLayers')) {
      $('#btnDmToggleLayers').addEventListener('click', () => {
        state.modal.showLayers = !state.modal.showLayers;
        renderDrinkModal();
      });
    }

    if ($('#btnDmPourAnim')) {
      $('#btnDmPourAnim').addEventListener('click', () => {
        const drink = state.modal.drink;
        if (!drink || !state.db) return;
        const visSpec = state.modal.portion === 'pitcher'
          ? Object.assign({}, drink, { glassId: state.db.glassMap.has('pitcher') ? 'pitcher' : drink.glassId })
          : drink;
        window.BarVisualizer.playStepByStep($('#dmVisualMount'), visSpec, state.db, {
          finalModeOverride: state.modal.showLayers ? 'layered' : null
        });
      });
    }

    if ($('#dmPortionSeg')) {
      $('#dmPortionSeg').addEventListener('click', (e) => {
        const b = e.target.closest('[data-portion]');
        if (!b) return;
        state.modal.portion = b.dataset.portion;
        renderDrinkModal();
      });
    }

    if ($('#btnDmFav')) {
      $('#btnDmFav').addEventListener('click', () => {
        const d = state.modal.drink;
        if (!d) return;
        if (state.favorites.has(d.id)) state.favorites.delete(d.id);
        else state.favorites.add(d.id);
        saveStorage('favs');
        updateGlobalCounters();
        renderDrinkModal();
        if (state.view === 'catalog') renderCatalogGrid();
      });
    }

    if ($('#btnDmLoadCreator')) {
      $('#btnDmLoadCreator').addEventListener('click', () => {
        if (state.modal.drink) loadDrinkIntoCreator(state.modal.drink);
      });
    }

    if ($('#btnDmCopyMissing')) {
      $('#btnDmCopyMissing').addEventListener('click', () => {
        const d = state.modal.drink;
        if (!d || !state.db) return;
        const mult = getPortionMultiplier(d);
        const missing = d.ingredients
          .filter((r) => !hasIngredientInBar(r.id))
          .map((r) => {
            const def = state.db.ingredientMap.get(r.id);
            return `- ${def ? def.name : r.id} (${Math.round(r.ml * mult)} ml)`;
          });
        if (!missing.length) {
          showToast('Masz już wszystkie składniki tego drinka w Moim Barku!', 'ok');
          return;
        }
        copyToClipboard(`Lista zakupów na ${d.name}:\n${missing.join('\n')}`, 'Skopiowano listę brakujących składników.');
      });
    }

    // Generator .TXT
    ['#tgName', '#tgCountry', '#tgDiff', '#tgMethod', '#tgTags', '#tgInstructions'].forEach((sel) => {
      const el = $(sel);
      if (el) el.addEventListener('input', refreshTxtGeneratorOutput);
      if (el) el.addEventListener('change', refreshTxtGeneratorOutput);
    });

    if ($('#btnTgCopy')) {
      $('#btnTgCopy').addEventListener('click', () => {
        const val = $('#tgOutput') ? $('#tgOutput').value : '';
        copyToClipboard(val, 'Skopiowano gotową linijkę do biblioteka.txt.');
      });
    }

    if ($('#btnTgAddSession')) {
      $('#btnTgAddSession').addEventListener('click', () => {
        const line = $('#tgOutput') ? $('#tgOutput').value : '';
        if (!line || !state.db) return;
        const parsed = window.BarParser.parseSingleDrinkLine(line, state.db);
        if (!parsed) {
          showToast('Nie udało się odczytać wygenerowanego wpisu.', 'error');
          return;
        }
        parsed.id = `${parsed.id}_sesja_${Date.now().toString(36)}`;
        state.db.drinks.unshift(parsed);
        state.db.drinkMap.set(parsed.id, parsed);
        state.db.stats.drinks = state.db.drinks.length;
        applyJokeModeToApp();
        closeAllModals();
        switchView('catalog');
        showToast(`Dodano „${parsed.name}” do Katalogu w tej sesji.`, 'ok');
      });
    }

    // Wczytywanie biblioteka.txt z dysku (offline fallback)
    if ($('#btnOfflinePick') && $('#offlineFileInput')) {
      $('#btnOfflinePick').addEventListener('click', () => $('#offlineFileInput').click());
      $('#offlineFileInput').addEventListener('change', (e) => {
        const file = e.target.files && e.target.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = () => {
          try {
            const db = window.BarParser.parseLibraryText(String(reader.result || ''));
            if (!db.drinks.length && !db.ingredients.length) {
              showToast('Wybrany plik nie zawiera rozpoznawalnych sekcji [SKLADNIKI] ani [DRINKI].', 'error');
              return;
            }
            closeAllModals();
            applyLoadedDatabase(db, file.name);
          } catch (err) {
            showToast(`Błąd parsowania pliku: ${err.message}`, 'error');
          }
        };
        reader.readAsText(file, 'utf-8');
        e.target.value = '';
      });
    }
  }

  // --- INICJALIZACJA ---
  function init() {
    injectDynamicStyles();
    loadStorage();
    ensureFooterControls();
    applyThemeSync();
    initThemeObserver();
    bindEvents();
    updateGlobalCounters();
    bootLibrary();

    if (!state.rulesAccepted) {
      openRulesModal(1);
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init, { once: true });
  } else {
    init();
  }

  window.MecepyBar = Object.freeze({
    getState: () => state,
    switchView,
    openDrinkModal,
    openRulesModal,
    setJokeMode: (mode) => {
      if (['plain', 'marked', 'hidden'].includes(mode)) {
        state.jokeMode = mode;
        saveStorage('prefs');
        ensureFooterControls();
        applyJokeModeToApp();
      }
    },
    reloadLibrary: bootLibrary
  });
})();
