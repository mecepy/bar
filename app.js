/* ==========================================================================
   MECEPY BAR 2.5 — Kompletny Kontroler Aplikacji (1:1)
   Katalog 2.5 (Kolekcje + Moje Autorskie + Szuflada z Suwakami + Czarna Lista
   + Ruletka), Kreator 2.5 (Flavor Bar, Doradca, Shaker/Stir, Udostępnianie),
   Mój Barek 2.5 (Półka SVG, Diagnostyka, Zakupy, Karta Menu TV),
   Modal 2.5 (Swipe ←/→, Volume Bar, VS, Koszyk Imprezowy), Audio i Motywy.
   Eksport globalny: window.MecepyBar
   Zależności: BarParser, BarArt, BarVisualizer, BarRating, opcj. BarSound, BarExtras
   ========================================================================== */
(function () {
  'use strict';

  const STORAGE_KEYS = Object.freeze({
    barOwned:   'mecepy_bar_owned_v1',
    barGarnish: 'mecepy_bar_garnish_v1',
    favorites:  'mecepy_bar_favs_v1',
    customList: 'mecepy_bar_custom_v1',
    prefs:      'mecepy_bar_prefs_v2'
  });

  const LEGACY_PREFS_KEY = 'mecepy_bar_prefs_v1';
  const THEME_DISABLED_KEY = 'mecepy_themes_disabled';
  const CATALOG_PAGE_SIZE = 48;

  const BAR_PRESETS = Object.freeze({
    kitchen:  ['woda_gaz', 'woda', 'cukier', 'syrop_cukr', 'sol', 'sok_cytryna', 'sok_limonka', 'herbata_czarna', 'kawa_espresso', 'mleko'],
    party:    ['wodka', 'rum_bialy', 'gin', 'cola', 'tonik', 'sprite', 'sok_pom', 'sok_zurawina', 'sok_jablko', 'sok_limonka', 'sok_cytryna', 'syrop_cukr'],
    polish:   ['wodka_czysta_pl', 'zubrowka', 'piwo_jasne_lager', 'sok_jablko_pl', 'sok_pomarancza_pl', 'napoj_jablko_mieta_pl', 'cola_pl', 'sprite', 'tonik_klasyk_pl', 'syrop_malina_pl', 'sok_cytryna_butelka', 'mleko_pl'],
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

  const TASTE_LABELS = Object.freeze({
    orzezwiajacy: 'Orzeźwiający',
    slodki:       'Słodki',
    kwasny:       'Kwaśny / Cytrus',
    gorzki:       'Gorzki / Wytrawny',
    kremowy:      'Kremowy / Deser',
    owocowy:      'Owocowy / Tropiki',
    kawowy:       'Kawowy',
    pikantny:     'Pikantny / Korzenny',
    shot:         'Shot / Warstwowy'
  });

  const STYLE_META = Object.freeze({
    all:      { label: 'Wszystkie',           color: '#38bdf8' },
    custom:   { label: 'Moje Autorskie',      color: '#a855f7' },
    top:      { label: 'Pewniaki 4.4★+',      color: '#34d399' },
    quick:    { label: 'Szybkie ≤ 3 skł.',    color: '#38bdf8' },
    classic:  { label: 'Klasyki Barowe',      color: '#fbbf24' },
    tropical: { label: 'Tropiki & Tiki',      color: '#fb923c' },
    dessert:  { label: 'Deser & Kawa',        color: '#d97706' },
    shots:    { label: 'Shoty & Warstwy',     color: '#c084fc' },
    festive:  { label: 'Świąteczne & Custom', color: '#f43f5e' },
    zero:     { label: 'Bezalkoholowe 0%',    color: '#2dd4bf' },
    risky:    { label: 'Strefa Ryzyka',       color: '#ef4444' }
  });

  const SEASON_ACCENTS = Object.freeze({
    winter:     { color: '#60a5fa', label: 'Motyw: Zima' },
    zima:       { color: '#60a5fa', label: 'Motyw: Zima' },
    christmas:  { color: '#f87171', label: 'Motyw: Święta' },
    swieta:     { color: '#f87171', label: 'Motyw: Święta' },
    halloween:  { color: '#fb923c', label: 'Motyw: Halloween' },
    easter:     { color: '#a3e635', label: 'Motyw: Wielkanoc' },
    wielkanoc:  { color: '#fde047', label: 'Motyw: Wielkanoc' },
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

  const WARN_SVG = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M10.3 3.6 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.6a2 2 0 0 0-3.4 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>';

  const NON_POTABLE_TAGS = new Set([
    'nie_do_picia', 'niedopicia', 'toxic', 'trucizna', 'chemia', 'warsztat', 'garaz'
  ]);

  const JOKE_TAGS = new Set([
    'beka', 'absurd', 'zart', 'mem', 'meme', 'troll', 'prank', 'satyra', 'bekowy'
  ]);

  const FESTIVE_TAGS = new Set([
    'swiateczny', 'sylwester', 'walentynki', 'halloween', 'wielkanoc', 'andrzejki'
  ]);

  const NON_POTABLE_ING_RE = /(benzyn|paliw|ropa\b|diesel[_\s]?on|1\.9\s*tdi|olej[_\s]?(silnik|naped|przekladn|hamulc|maszyn)|5w30|10w40|naft\w*|rozpuszczaln|rozcienczaln|terpentyn|aceton|denaturat|metanol|borygo|glikol|chlodnic|spryskiwacz|hamulcow|towot|smar\b|piana[_\s]?aktywn|wybielacz|domestos|chlor\w*|detergent|kret do rur|odkamieniacz|zmywacz|plyn do (naczyn|mycia|prania|plukania|podlog|szyb)|kwas (siark|soln|akumulator|azot)|farb[aey]|lakier|klej\b|cement|zapraw|gips|tynk|wd[\s-]?40|odrdzew|silikon|szampon|mydl|zel pod prysznic|pasta do zeb|perfum|dezodorant|antyperspirant|spirytus salicylow|woda utlenion|jodyn|woda[_\s]?basen|kaluz|sciek|trucizn|toksyczn|niezdatn|nie do picia|nie do spozycia|wylacznie wirtualn|myjni)/i;

  const NON_POTABLE_VESSEL_RE = /(wydech|tlumik|kalosz|gumiak|trampek|kapec|kask|kanist|kubik|\bibc\b|basen|wiadr|konewk|butelk[ai]?[_\s]?pet|opon|felg|toalet|kibel|klozet|wann|betoniark|taczk|akwarium|doniczk|popielniczk|miska dla psa|kuwet|nocnik|cystern|szamb|rynn|beczk[ai]?\s*200|zbiornik\s*1000)/i;

  const NON_POTABLE_GARNISH_RE = /(cygar|kiep|papieros|niedopal|popiol|klucz[_\s]?10|klucz plask|srub|nakretk|gwozdz|zapalk|rekawiczk|kaczuszk|kolo[_\s]?ratunk|smar[_\s]?rim|ze smaru|rdza|rdzy|bateri|skarpet|szmat|gabk|szczotk|papier toalet|kabel|drut|blach|pilnik|mlotek)/i;

  const JOKE_ITEM_RE = /(spirytus|bimber|taniewino|amarena|jabol|krople[_\s]?zoladk|woda[_\s]?po[_\s]?ogork|woda[_\s]?po[_\s]?parow|woda[_\s]?z[_\s]?kapust|sok z kiszonej kapust|kranowk|woda[_\s]?z[_\s]?kranu|rosol|kostka[_\s]?rosol|maggi|veget|majonez|keczup|ketchup|musztard|kefir|maslank|zurek|bigos|sledz|kabanos|parowk|boczek|kielbas|pasztet|guma[_\s]?balon|zelki|zbrodni|absurd|beka|zart|troll|prank|satyr|sloik[_\s]?po[_\s]?ogork|sloik[_\s]?po[_\s]?musztard|musztardowk|termos[_\s]?budowlan|studencki budzet|cebula[_\s]?plaster|surowej cebuli)/i;

  const state = {
    db: null,
    view: 'catalog',
    zeroMode: false,
    themeSync: true,
    reduceMotion: false,
    rulesAccepted: false,
    jokeMode: 'plain',
    favorites: new Set(),
    barOwned: new Set(),
    barGarnishes: new Set(),
    customDrinks: [],
    catalog: {
      search: '',
      sort: 'alpha_asc',
      style: 'all',
      density: 'standard',
      onlyFavs: false,
      onlyBar: false,
      abvMin: 0,
      abvMax: 70,
      ratMin: 0,
      ratMax: 5,
      maxIngs: 10,
      maxVol: 1000,
      diff: 'all',
      base: 'all',
      tastes: new Set(),
      excludes: new Set(),
      country: 'all',
      method: 'all',
      glass: 'all',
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
      showSuggestions: false,
      recommendedIds: new Set(),
      ingredients: [],
      garnishes: [],
      undoStack: [],
      scaleNoticeTimer: null
    },
    bar: {
      search: '',
      cat: 'all',
      collapsed: false,
      shopFilter: 'all',
      ignoreGarnish: true,
      useSubs: true,
      resTab: 'ready',
      sort: 'diff_asc'
    },
    modal: {
      drink: null,
      showLayers: false,
      portion: '1',
      navList: [],
      navIndex: -1
    }
  };

  let catSearchTimer = null;
  let crSearchTimer = null;
  let barSearchTimer = null;
  let rouletteTimer = null;
  let isApplyingTheme = false;
  let customDrinksCache = [];
  let customDrinksMap = new Map();

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  function sfx() { return window.BarSound || null; }
  function extras() { return window.BarExtras || null; }

  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  function norm(str) {
    if (window.BarParser && typeof window.BarParser.normalizeText === 'function') {
      return window.BarParser.normalizeText(str);
    }
    return String(str || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/ł/g, 'l');
  }

  function abvColor(abv) {
    const v = Number(abv) || 0;
    if (v <= 0.1) return '#2dd4bf';
    if (v <= 10) return '#34d399';
    if (v <= 22) return '#facc15';
    if (v <= 36) return '#fb923c';
    return '#f87171';
  }

  function showToast(msg, type = 'info') {
    const host = $('#mbToastHost');
    if (!host) return;
    const el = document.createElement('div');
    el.className = `mb-toast ${type === 'ok' ? 'is-ok' : (type === 'warn' ? 'is-warn' : (type === 'error' ? 'is-error' : ''))}`;
    el.textContent = msg;
    host.appendChild(el);
    setTimeout(() => { if (el.isConnected) el.remove(); }, 3400);
  }

  function copyToClipboard(text, okMsg = 'Skopiowano do schowka.') {
    if (!text) return;
    const onOk = () => {
      if (sfx()) sfx().playSuccess();
      showToast(okMsg, 'ok');
    };
    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      navigator.clipboard.writeText(text).then(onOk).catch(() => fallbackCopy(text, okMsg));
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
      if (sfx()) sfx().playSuccess();
      showToast(okMsg, 'ok');
    } catch (e) {
      showToast('Nie udało się skopiować automatycznie.', 'warn');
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

  function injectDynamicStyles() {
    if (document.getElementById('mbDynamicAppStyles')) return;
    const style = document.createElement('style');
    style.id = 'mbDynamicAppStyles';
    style.textContent = `
      .mb-footer-meta { display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:8px 14px;margin-top:6px;font-size:0.68rem;color:var(--mb-text-muted,#64748b); }
      .mb-footer-rules-btn { background:rgba(255,255,255,0.04);border:1px solid rgba(255,255,255,0.12);color:#cbd5e1;border-radius:999px;padding:3px 10px;font-family:inherit;font-size:0.67rem;font-weight:600;cursor:pointer; }
      .mb-footer-rules-btn:hover { border-color:var(--mb-accent,#38bdf8);color:#f8fafc; }
      .mb-rules-backdrop { position:fixed;inset:0;z-index:2600;background:rgba(5,7,12,0.86);backdrop-filter:blur(12px);display:none;align-items:center;justify-content:center;padding:16px; }
      .mb-rules-backdrop.open { display:flex; }
      .mb-rules-box { width:100%;max-width:510px;background:#0f1420;border:1px solid rgba(255,255,255,0.15);border-radius:18px;padding:22px;color:#f3f4f6;display:flex;flex-direction:column;gap:14px;box-shadow:0 30px 70px -18px rgba(0,0,0,0.95); }
      .mb-rules-head { display:flex;align-items:center;justify-content:space-between;gap:10px; }
      .mb-rules-badge { display:inline-flex;align-items:center;gap:6px;padding:3px 9px;border-radius:999px;font-size:0.68rem;font-weight:700;text-transform:uppercase;color:#fbbf24;background:rgba(251,191,36,0.1);border:1px solid rgba(251,191,36,0.34); }
      .mb-rules-step { font-size:0.7rem;color:#94a3b8;font-weight:600; }
      .mb-rules-title { font-size:1.15rem;font-weight:700;margin:0;color:#f8fafc; }
      .mb-rules-list { margin:0;padding-left:18px;display:flex;flex-direction:column;gap:8px;font-size:0.84rem;line-height:1.5;color:#cbd5e1; }
      .mb-rules-opts { display:flex;flex-direction:column;gap:9px; }
      .mb-rules-opt { width:100%;text-align:left;font-family:inherit;background:rgba(255,255,255,0.03);border:1px solid rgba(255,255,255,0.11);border-radius:12px;padding:12px 14px;cursor:pointer;color:#e2e8f0;display:flex;flex-direction:column;gap:3px;transition:all 0.16s ease; }
      .mb-rules-opt:hover { border-color:rgba(255,255,255,0.28); }
      .mb-rules-opt.is-picked { border-color:var(--mb-accent,#38bdf8);background:rgba(56,189,248,0.11); }
      .mb-rules-opt-top { display:flex;align-items:center;justify-content:space-between;gap:8px;font-size:0.88rem;font-weight:700;color:#f8fafc; }
      .mb-rules-opt-tag { font-size:0.65rem;font-weight:700;padding:2px 7px;border-radius:999px;background:rgba(255,255,255,0.08);color:#cbd5e1; }
      .mb-rules-opt.is-picked .mb-rules-opt-tag { background:var(--mb-accent,#38bdf8);color:#070b14; }
      .mb-rules-opt-desc { font-size:0.76rem;line-height:1.42;color:#94a3b8; }
      .mb-rules-actions { display:flex;align-items:center;justify-content:flex-end;gap:10px;margin-top:4px; }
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

  // --- HELPERY SILNIKA OCEN I AUTORSKICH DRINKÓW W KATALOGU ---
  function getDrinkRating(spec, db) {
    if (!window.BarRating || !spec) return null;
    return window.BarRating.evaluateDrinkCached(spec, db || state.db);
  }

  function getDrinkScore(drink) {
    const r = getDrinkRating(drink, state.db);
    return r && !r.empty ? r.overall : 0;
  }

  function rebuildCustomDrinksIndex() {
    customDrinksCache = [];
    customDrinksMap = new Map();
    const db = state.db;
    const P = window.BarParser;
    if (!db || !P) return;

    state.customDrinks.forEach((entry, idx) => {
      if (!entry || !Array.isArray(entry.ingredients) || !entry.ingredients.length) return;
      const cid = entry.id || `custom_${entry.savedAt || idx}_${P.slugify(entry.name || 'miks')}`;
      entry.id = cid;

      const diff = Math.max(1, Math.min(4, parseInt(entry.difficulty, 10) || 2));
      const glassDef = db.glassMap.get(entry.glassId) || db.glasses[0];
      const ings = entry.ingredients
        .map((r) => ({ id: P.resolveIngredientId(r.id, db.ingredientMap), ml: Math.max(1, Number(r.ml) || 20) }))
        .filter((r) => r.id);

      const baseObj = {
        id: cid,
        isCustomUser: true,
        customIndex: idx,
        name: entry.name || `Mój Miks #${idx + 1}`,
        country: entry.country || 'Autorski',
        countryNorm: P.normalizeText(entry.country || 'Autorski'),
        difficulty: diff,
        diffMeta: P.DIFF_META[diff],
        glassId: glassDef ? glassDef.id : (entry.glassId || 'rocks'),
        glassName: glassDef ? glassDef.name : (entry.glassId || 'Rocks'),
        method: entry.method || 'budowany',
        methodLabel: P.METHOD_LABELS[entry.method || 'budowany'] || (entry.method || 'budowany'),
        ice: entry.ice || 'cubes',
        iceLabel: P.ICE_LABELS[entry.ice || 'cubes'] || 'Kostki lodu',
        mode: entry.mode || 'mixed',
        modeLabel: P.MODE_LABELS[entry.mode || 'mixed'] || 'Wymieszany',
        ingredients: ings,
        garnishes: Array.isArray(entry.garnishes) ? entry.garnishes.slice() : [],
        tags: Array.isArray(entry.tags) ? entry.tags.map(P.normalizeText) : ['autorski'],
        instructions: entry.instructions || 'Przygotuj składniki w podanych proporcjach w wybranej szklance.',
        options: {}
      };

      const metrics = P.calculateMetrics(baseObj, db);
      const full = Object.assign(baseObj, metrics);
      full.exclusions = P.detectDrinkExclusions(full, db);

      const ingNames = ings.map((r) => { const d = db.ingredientMap.get(r.id); return d ? d.name : r.id; }).join(' ');
      full.searchBlob = P.normalizeText([full.name, full.country, full.glassName, full.baseLabel, ingNames, 'autorski moje', full.tags.join(' ')].join(' '));

      customDrinksCache.push(full);
      customDrinksMap.set(cid, full);
    });
  }

  function findDrinkById(id) {
    if (!id) return null;
    if (customDrinksMap.has(id)) return customDrinksMap.get(id);
    if (state.db && state.db.drinkMap && state.db.drinkMap.has(id)) return state.db.drinkMap.get(id);
    return null;
  }

  // --- DETEKTOR POZYCJI ŻARTOBLIWYCH I NIEZDATNYCH DO PICIA ---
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
    if (opts.nie_do_picia || opts.toxic || opts.niedopicia) { nonPotable = true; reasons.push('oznaczenie w pliku'); }
    if (opts.beka || opts.zart || opts.joke || opts.absurd) joke = true;

    const tags = Array.isArray(spec.tags) ? spec.tags : [];
    for (let i = 0; i < tags.length; i++) {
      const tg = norm(tags[i]);
      if (NON_POTABLE_TAGS.has(tg)) { nonPotable = true; reasons.push(`tag: ${tags[i]}`); }
      else if (JOKE_TAGS.has(tg)) joke = true;
    }

    if (spec.name || spec.instructions) {
      const drinkBlob = norm(`${spec.name || ''} ${spec.instructions || ''}`);
      if (NON_POTABLE_ING_RE.test(drinkBlob) || NON_POTABLE_VESSEL_RE.test(drinkBlob)) nonPotable = true;
      else if (JOKE_ITEM_RE.test(drinkBlob)) joke = true;
    }

    const glassDef = db && db.glassMap ? db.glassMap.get(spec.glassId) : { id: spec.glassId };
    const gLvl = classifyGlass(glassDef || { id: spec.glassId });
    if (gLvl === 'danger') { nonPotable = true; if (glassDef && glassDef.name) reasons.push(glassDef.name); }
    else if (gLvl === 'joke') joke = true;

    const ings = Array.isArray(spec.ingredients) ? spec.ingredients : [];
    for (let i = 0; i < ings.length; i++) {
      const def = (db && db.ingredientMap ? db.ingredientMap.get(ings[i].id) : null) || { id: ings[i].id };
      const lvl = classifyIngredient(def);
      if (lvl === 'danger') { nonPotable = true; if (def.name) reasons.push(def.name); }
      else if (lvl === 'joke') joke = true;
    }

    const garns = Array.isArray(spec.garnishes) ? spec.garnishes : [];
    for (let i = 0; i < garns.length; i++) {
      const def = (db && db.garnishMap ? db.garnishMap.get(garns[i]) : null) || { id: garns[i] };
      const lvl = classifyGarnish(def);
      if (lvl === 'danger') { nonPotable = true; if (def.name) reasons.push(def.name); }
      else if (lvl === 'joke') joke = true;
    }

    let abv = typeof spec.abv === 'number' ? spec.abv : null;
    let liquidMl = typeof spec.liquidMl === 'number' ? spec.liquidMl : null;
    if ((abv === null || liquidMl === null) && db && window.BarParser && ings.length) {
      const m = window.BarParser.calculateMetrics(spec, db);
      abv = m.abv; liquidMl = m.liquidMl;
    }
    if (liquidMl !== null && liquidMl > 2000) joke = true;
    if (abv !== null && abv >= 65 && liquidMl !== null && liquidMl >= 100) { nonPotable = true; reasons.push(`${abv.toFixed(0)}% ABV`); }

    if (!nonPotable && !joke) return null;
    const hint = reasons.length ? `Wykryto automatycznie: ${Array.from(new Set(reasons)).slice(0, 3).join(', ')}` : '';
    return nonPotable
      ? { nonPotable: true, short: 'Żart · niezdatne do picia', full: 'Uwaga (w formie żartu): ta pozycja istnieje wyłącznie dla zabawy w symulatorze — w rzeczywistości nie będzie dobra w smaku i jest całkowicie niezdatna do picia.', hint }
      : { nonPotable: false, short: 'W formie żartu · symulator', full: 'Informacja (w formie żartu): ta pozycja ma charakter humorystyczny — w rzeczywistości nie będzie dobra w smaku, a część podobnych miksów w barze nie nadaje się do picia.', hint };
  }

  function isDrinkHidden(drink, db) {
    return state.jokeMode === 'hidden' && Boolean(analyzeDrinkNotice(drink, db));
  }

  function isDrinkExcludedByBlacklist(drink) {
    if (!state.catalog.excludes.size) return false;
    const ex = Array.isArray(drink.exclusions)
      ? drink.exclusions
      : (window.BarParser ? window.BarParser.detectDrinkExclusions(drink, state.db) : []);
    for (let i = 0; i < ex.length; i++) {
      if (state.catalog.excludes.has(ex[i])) return true;
    }
    return false;
  }

  function getVisibleDrinkNotice(spec, db) {
    return state.jokeMode === 'marked' ? analyzeDrinkNotice(spec, db) : null;
  }

  function renderInlineJokeNotice(parentEl, elementId, info) {
    if (!parentEl) return;
    let el = document.getElementById(elementId);
    if (!info) { if (el) el.remove(); return; }
    if (!el) { el = document.createElement('div'); el.id = elementId; parentEl.appendChild(el); }
    el.className = `mb-joke-note${info.nonPotable ? ' is-danger' : ''}`;
    if (info.hint) el.title = info.hint; else el.removeAttribute('title');
    el.innerHTML = `${WARN_SVG}<span>${esc(info.full)}</span>`;
  }

  // --- DWUETAPOWY REGULAMIN 18+ I TRYB ŻARTÓW ---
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
            <div class="mb-rules-head"><span class="mb-rules-badge">18+ · Regulamin</span><span class="mb-rules-step">Krok 1 z 2</span></div>
            <h2 class="mb-rules-title">Zanim wejdziesz do MECEPY BAR</h2>
            <ul class="mb-rules-list">
              <li><strong>Treści 18+:</strong> katalog zawiera przepisy na drinki alkoholowe. Strona jest przeznaczona dla osób pełnoletnich (dostępny jest też szybki filtr bezalkoholowy <strong>0%</strong>).</li>
              <li><strong>Charakter symulatora:</strong> aplikacja służy wyłącznie do zabawy, nauki proporcji i eksperymentowania w Kreatorze.</li>
              <li><strong>Pozycje humorystyczne:</strong> część drinków, naczyń i składników powstała wyłącznie <strong>w formie żartu</strong> — nie będą dobre w smaku, a część jest niezdatna do picia.</li>
            </ul>
            <div class="mb-rules-actions">
              ${state.rulesAccepted ? '<button type="button" class="mb-btn mb-btn-secondary" id="btnRulesCancel">Zamknij</button>' : ''}
              <button type="button" class="mb-btn mb-btn-accent" id="btnRulesNext">Akceptuję — dalej →</button>
            </div>
          </div>
        `;
        const nextBtn = $('#btnRulesNext', bd);
        if (nextBtn) nextBtn.addEventListener('click', () => { if (sfx()) sfx().playClick(); step = 2; renderStep(); });
        const cancelBtn = $('#btnRulesCancel', bd);
        if (cancelBtn) cancelBtn.addEventListener('click', () => bd.classList.remove('open'));
        return;
      }

      bd.innerHTML = `
        <div class="mb-rules-box">
          <div class="mb-rules-head"><span class="mb-rules-badge">Tryb żartów</span><span class="mb-rules-step">Krok 2 z 2</span></div>
          <h2 class="mb-rules-title">Jak wyświetlać żartobliwe pozycje?</h2>
          <div class="mb-rules-opts">
            <button type="button" class="mb-rules-opt ${pickedMode === 'plain' ? 'is-picked' : ''}" data-pick-joke="plain">
              <div class="mb-rules-opt-top"><span>Normalnie (bez oznaczeń)</span><span class="mb-rules-opt-tag">Domyślne</span></div>
              <div class="mb-rules-opt-desc">Wszystkie śmieszne drinki, naczynia i składniki są widoczne normalnie, bez dodatkowych etykiet.</div>
            </button>
            <button type="button" class="mb-rules-opt ${pickedMode === 'marked' ? 'is-picked' : ''}" data-pick-joke="marked">
              <div class="mb-rules-opt-top"><span>Oznaczaj żarty</span><span class="mb-rules-opt-tag">Strażnik</span></div>
              <div class="mb-rules-opt-desc">Wszystko jest widoczne, ale przy żartobliwych i niezdatnych do picia pozycjach pojawiają się dyskretne ostrzeżenia.</div>
            </button>
            <button type="button" class="mb-rules-opt ${pickedMode === 'hidden' ? 'is-picked' : ''}" data-pick-joke="hidden">
              <div class="mb-rules-opt-top"><span>Wyłącz żarty całkowicie</span><span class="mb-rules-opt-tag">Tylko realne</span></div>
              <div class="mb-rules-opt-desc">Ukrywa wszystkie bekowe drinki, naczynia, dodatki i składniki ze strony.</div>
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
          if (sfx()) sfx().playClick();
          pickedMode = btn.dataset.pickJoke;
          $$('[data-pick-joke]', bd).forEach((el) => el.classList.toggle('is-picked', el.dataset.pickJoke === pickedMode));
        });
      });
      const backBtn = $('#btnRulesBack', bd);
      if (backBtn) backBtn.addEventListener('click', () => { if (sfx()) sfx().playClick(); step = 1; renderStep(); });
      const finishBtn = $('#btnRulesFinish', bd);
      if (finishBtn) finishBtn.addEventListener('click', () => {
        if (sfx()) sfx().playSuccess();
        state.rulesAccepted = true;
        state.jokeMode = pickedMode;
        saveStorage('prefs');
        bd.classList.remove('open');
        ensureFooterControls();
        applyJokeModeToApp();
      });
    };

    renderStep();
    bd.classList.add('open');
  }

  function applyJokeModeToApp() {
    const db = state.db;
    if (!db) return;
    rebuildCustomDrinksIndex();
    if (state.jokeMode === 'hidden') {
      const curG = db.glassMap.get(state.creator.glassId);
      if (classifyGlass(curG)) state.creator.glassId = db.glassMap.has('rocks') ? 'rocks' : db.glasses[0].id;
    }
    populateCatalogFilters();
    updateGlobalCounters();
    renderCatalogGrid();
    if (state.view === 'creator') renderCreatorAll();
    if (state.view === 'bar') renderBarAll();
    if (state.modal.drink && $('#drinkModal') && $('#drinkModal').classList.contains('open')) renderDrinkModal();
  }

  // --- PAMIĘĆ localStorage ---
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

      const rawPrefs = localStorage.getItem(STORAGE_KEYS.prefs) || localStorage.getItem(LEGACY_PREFS_KEY) || '{}';
      const prefs = JSON.parse(rawPrefs);
      if (prefs && typeof prefs === 'object') {
        if (typeof prefs.zeroMode === 'boolean') state.zeroMode = prefs.zeroMode;
        if (typeof prefs.reduceMotion === 'boolean') state.reduceMotion = prefs.reduceMotion;
        if (typeof prefs.autoScale === 'boolean') state.creator.autoScale = prefs.autoScale;
        if (typeof prefs.ignoreGarnish === 'boolean') state.bar.ignoreGarnish = prefs.ignoreGarnish;
        if (typeof prefs.useSubs === 'boolean') state.bar.useSubs = prefs.useSubs;
        if (typeof prefs.barCollapsed === 'boolean') state.bar.collapsed = prefs.barCollapsed;
        if (typeof prefs.rulesAccepted === 'boolean') state.rulesAccepted = prefs.rulesAccepted;
        if (['plain', 'marked', 'hidden'].includes(prefs.jokeMode)) state.jokeMode = prefs.jokeMode;
        if (['standard', 'compact'].includes(prefs.density)) state.catalog.density = prefs.density;
        if (Array.isArray(prefs.excludes)) state.catalog.excludes = new Set(prefs.excludes.map(String));
      }
      state.themeSync = localStorage.getItem(THEME_DISABLED_KEY) !== '1';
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
          reduceMotion: state.reduceMotion,
          density: state.catalog.density,
          excludes: Array.from(state.catalog.excludes),
          autoScale: state.creator.autoScale,
          ignoreGarnish: state.bar.ignoreGarnish,
          useSubs: state.bar.useSubs,
          barCollapsed: state.bar.collapsed,
          rulesAccepted: state.rulesAccepted,
          jokeMode: state.jokeMode
        }));
      }
    } catch (e) {}
  }

  // --- AUDIO, ANIMACJE I POPOVER USTAWIEŃ W HUD ---
  function syncSoundUI() {
    const sound = sfx();
    const on = sound ? sound.isEnabled() : false;
    const volPct = sound ? Math.round(sound.getVolume() * 100) : 65;

    const btn = $('#btnSoundToggle');
    if (btn) {
      btn.classList.toggle('is-active', on);
      btn.setAttribute('aria-pressed', on ? 'true' : 'false');
      const icoOn = $('.ico-sound-on', btn);
      const icoOff = $('.ico-sound-off', btn);
      if (icoOn) icoOn.style.display = on ? 'block' : 'none';
      if (icoOff) icoOff.style.display = on ? 'none' : 'block';
    }
    if ($('#soundToggleLabel')) $('#soundToggleLabel').textContent = on ? 'Dźwięk' : 'Cisza';
    if ($('#prefSoundVol')) $('#prefSoundVol').value = String(volPct);
    if ($('#prefSoundVolVal')) $('#prefSoundVolVal').textContent = `${volPct}%`;
  }

  function applyReduceMotion() {
    document.documentElement.dataset.reduceMotion = state.reduceMotion ? 'on' : 'off';
    if ($('#prefReduceMotion')) $('#prefReduceMotion').checked = state.reduceMotion;
  }

  function closeSettingsPopover() {
    const pop = $('#hudSettingsPopover');
    const btn = $('#btnHudSettings');
    if (pop) pop.classList.remove('open');
    if (btn) { btn.classList.remove('is-active'); btn.setAttribute('aria-expanded', 'false'); }
  }

  function toggleSettingsPopover() {
    const pop = $('#hudSettingsPopover');
    const btn = $('#btnHudSettings');
    if (!pop || !btn) return;
    const next = !pop.classList.contains('open');
    pop.classList.toggle('open', next);
    btn.classList.toggle('is-active', next);
    btn.setAttribute('aria-expanded', next ? 'true' : 'false');
    if (sfx()) sfx().playClick();
  }

  // --- DEEP THEME BRIDGE (ZGODNY Z ../motywy.js BEZ MODYFIKACJI motywy.js) ---
  function detectSiteTheme() {
    const root = document.documentElement;
    const season = String(root.getAttribute('data-season') || '').toLowerCase();
    if (window.MECEPY_THEMES && window.MECEPY_THEMES.THEMES && season && window.MECEPY_THEMES.THEMES[season]) {
      const cfg = window.MECEPY_THEMES.THEMES[season];
      return { color: cfg.color || '#38bdf8', label: `Motyw: ${cfg.menuPL || season}` };
    }
    const keys = Object.keys(SEASON_ACCENTS);
    for (let i = 0; i < keys.length; i++) {
      if (season.includes(keys[i])) return SEASON_ACCENTS[keys[i]];
    }
    return { color: null, label: 'Obsidian Bar (bazowy)' };
  }

  function syncBarThemeWithSite(enabled, userTriggered) {
    if (isApplyingTheme) return;
    isApplyingTheme = true;
    try {
      const api = window.MECEPY_THEMES;
      const MANUAL_KEY = 'mecepy_manual_season';

      if (!enabled) {
        let prevManual = null;
        try { prevManual = sessionStorage.getItem(MANUAL_KEY); } catch (e) {}
        if (api && typeof api.previewSpecial === 'function') api.previewSpecial('__none__');
        try {
          localStorage.setItem(THEME_DISABLED_KEY, '1');
          if (prevManual && prevManual !== '__none__') sessionStorage.setItem(MANUAL_KEY, prevManual);
          else sessionStorage.removeItem(MANUAL_KEY);
        } catch (e) {}

        const sc = document.getElementById('seasonCanvas');
        if (sc) sc.remove();
        document.querySelectorAll('.season-injected').forEach((el) => el.remove());
        document.documentElement.removeAttribute('data-season');
        document.documentElement.removeAttribute('data-season-dyn');
        document.documentElement.removeAttribute('data-season-fx');
      } else {
        try { localStorage.removeItem(THEME_DISABLED_KEY); } catch (e) {}
        if (userTriggered && api) {
          let savedManual = null;
          try { savedManual = sessionStorage.getItem(MANUAL_KEY); } catch (e) {}
          if (savedManual && savedManual !== '__none__' && api.THEMES && api.THEMES[savedManual] && typeof api.previewSpecial === 'function') {
            api.previewSpecial(savedManual);
          } else if (typeof api.resetAuto === 'function') {
            api.resetAuto();
          }
        }
      }
    } finally {
      isApplyingTheme = false;
    }
  }

  function applyBarThemeSync(userTriggered = false, skipSiteCall = false) {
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

    if (!skipSiteCall) syncBarThemeWithSite(state.themeSync, userTriggered);

    if (!state.themeSync) {
      root.style.removeProperty('--mb-accent');
      if (sideName) sideName.textContent = 'Obsidian Bar (Motyw WYŁ)';
    } else {
      const detected = detectSiteTheme();
      if (detected && detected.color) root.style.setProperty('--mb-accent', detected.color);
      else root.style.removeProperty('--mb-accent');
      if (sideName) sideName.textContent = detected ? detected.label : 'Obsidian Bar (bazowy)';
    }

    updateTopNavIndicator();
    if (extras() && typeof extras().onThemeChanged === 'function') extras().onThemeChanged();
  }

  // --- NAWIGACJA, PRZESUWANY WSKAŹNIK I LICZNIKI ---
  function updateTopNavIndicator() {
    const nav = $('#topNav');
    const ind = $('#topNavIndicator');
    if (!nav || !ind) return;
    const activeBtn = $('.mb-nav-btn.active', nav);
    if (!activeBtn || nav.offsetParent === null) {
      ind.style.opacity = '0';
      return;
    }
    ind.style.opacity = '1';
    ind.style.width = `${activeBtn.offsetWidth}px`;
    ind.style.transform = `translateX(${Math.max(0, activeBtn.offsetLeft - 4)}px)`;
  }

  function switchView(viewName, silent = false) {
    if (!['catalog', 'creator', 'bar'].includes(viewName)) return;
    const changed = state.view !== viewName;
    state.view = viewName;

    $$('.mb-view').forEach((sec) => sec.classList.toggle('active', sec.id === `view-${viewName}`));
    $$('.mb-nav-btn[data-view], .mb-bnav-btn[data-view]').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.view === viewName);
    });
    updateTopNavIndicator();

    if (changed && !silent && sfx()) sfx().playTabSwitch();

    if (viewName === 'creator') renderCreatorAll();
    else if (viewName === 'bar') renderBarAll();
    else renderCatalogGrid();

    window.scrollTo({ top: 0, behavior: state.reduceMotion ? 'auto' : 'smooth' });
  }

  function getVisibleDrinksList(includeCustom = true) {
    const db = state.db;
    if (!db) return [];
    const base = state.jokeMode !== 'hidden' ? db.drinks : db.drinks.filter((d) => !isDrinkHidden(d, db));
    if (!includeCustom || !customDrinksCache.length) return base;
    const visCustom = state.jokeMode !== 'hidden' ? customDrinksCache : customDrinksCache.filter((d) => !isDrinkHidden(d, db));
    return visCustom.concat(base);
  }

  function hasIngredientInBar(ingId) {
    if (state.barOwned.has(ingId)) return true;
    if (!state.bar.useSubs || !state.db) return false;
    const def = state.db.ingredientMap.get(ingId);
    if (def && Array.isArray(def.substitutes) && def.substitutes.some((s) => state.barOwned.has(s))) return true;
    for (const ownedId of state.barOwned) {
      const od = state.db.ingredientMap.get(ownedId);
      if (od && Array.isArray(od.substitutes) && od.substitutes.includes(ingId)) return true;
    }
    return false;
  }

  function getDrinkBarStatus(drink) {
    if (!state.db || state.barOwned.size === 0) return null;
    let missCount = 0;
    const seen = new Set();
    for (let i = 0; i < drink.ingredients.length; i++) {
      const id = drink.ingredients[i].id;
      if (seen.has(id)) continue;
      seen.add(id);
      if (!hasIngredientInBar(id)) missCount++;
    }
    if (!state.bar.ignoreGarnish && Array.isArray(drink.garnishes)) {
      for (let i = 0; i < drink.garnishes.length; i++) {
        if (!state.barGarnishes.has(drink.garnishes[i])) missCount++;
      }
    }
    return missCount;
  }

  function updateGlobalCounters() {
    const db = state.db;
    const visibleDrinks = getVisibleDrinksList(true);
    const totalDrinks = visibleDrinks.length;
    const barCnt = state.barOwned.size;
    const setText = (sel, val) => { const el = $(sel); if (el) el.textContent = String(val); };

    setText('#hudFavCount', state.favorites.size);
    setText('#navCatalogCount', totalDrinks);
    setText('#navCustomCount', state.customDrinks.length);
    setText('#navBarCount', barCnt);
    setText('#barSelectedCount', barCnt);
    setText('#crSavedTabCount', state.customDrinks.length);

    if (db) {
      const visibleIngs = state.jokeMode === 'hidden' ? db.ingredients.filter((i) => !classifyIngredient(i)).length : db.stats.ingredients;
      const visibleGlasses = state.jokeMode === 'hidden' ? db.glasses.filter((g) => !classifyGlass(g)).length : db.stats.glasses;
      const visibleGarnishes = state.jokeMode === 'hidden' ? db.garnishes.filter((g) => !classifyGarnish(g)).length : db.stats.garnishes;
      setText('#sideStatDrinks', db.stats.drinks);
      setText('#sideStatIngs', visibleIngs);
      setText('#sideStatGlasses', visibleGlasses);
      setText('#sideStatGarnishes', visibleGarnishes);
      setText('#hudLibraryStatus', `${totalDrinks} drinków · ${visibleIngs} składników`);
    }

    const btnZero = $('#btnZeroMode');
    if (btnZero) { btnZero.classList.toggle('is-active', state.zeroMode); btnZero.setAttribute('aria-pressed', state.zeroMode ? 'true' : 'false'); }
    const btnFavFilter = $('#btnToggleFavFilter');
    if (btnFavFilter) { btnFavFilter.classList.toggle('is-active', state.catalog.onlyFavs); btnFavFilter.setAttribute('aria-pressed', state.catalog.onlyFavs ? 'true' : 'false'); }
    const btnOnlyBar = $('#btnCatOnlyBar');
    if (btnOnlyBar) { btnOnlyBar.classList.toggle('is-active', state.catalog.onlyBar); btnOnlyBar.setAttribute('aria-pressed', state.catalog.onlyBar ? 'true' : 'false'); }
    const btnBarClr = $('#btnBarClear');
    if (btnBarClr) btnBarClr.disabled = (barCnt === 0 && state.barGarnishes.size === 0);

    requestAnimationFrame(updateTopNavIndicator);
  }

  // --- KARTA DRINKA 2.5 (Z MINI-PRZYCISKIEM VS, AUTORSKI, LINIĄ JAKOŚCI) ---
  function renderDrinkCard(drink, matchInfo = null, cardIndex = 0) {
    const db = state.db;
    const isFav = state.favorites.has(drink.id);
    const inVs = extras() && typeof extras().isInCompare === 'function' ? extras().isInCompare(drink.id) : false;
    const diffCol = (drink.diffMeta && drink.diffMeta.color) || '#38bdf8';
    const powerCol = abvColor(drink.abv);
    const cardAcc = drink.isCustomUser ? '#a855f7' : (drink.isZero ? 'var(--c-zero)' : diffCol);
    const jokeInfo = getVisibleDrinkNotice(drink, db);
    const rating = getDrinkRating(drink, db);
    const ratingCol = rating && !rating.empty ? rating.color : '#38bdf8';
    const ratingPct = rating && !rating.empty ? Math.round((rating.overall / 5) * 100) : 0;
    const ratingHtml = window.BarRating && rating ? window.BarRating.renderCardBadge(rating) : '';

    const svg = window.BarVisualizer.renderDrinkSvg(drink, db, { compact: true });
    const ingPreview = drink.ingredients.slice(0, 4).map((i) => {
      const d = db.ingredientMap.get(i.id);
      return d ? d.name : i.id;
    }).join(', ') + (drink.ingredients.length > 4 ? ` +${drink.ingredients.length - 4}` : '');

    let matchBadges = '';
    if (drink.isCustomUser) matchBadges += '<span class="mb-tag mb-tag-custom">Autorski</span>';
    if (matchInfo) {
      if (matchInfo.missing.length === 0) {
        matchBadges += '<span class="mb-tag mb-tag-ok">Zrobisz teraz</span>';
      } else {
        const missNames = matchInfo.missing.map((m) => m.name).join(', ');
        matchBadges += `<span class="mb-tag mb-tag-miss" title="Brakuje: ${esc(missNames)}">Brakuje: ${esc(missNames)}</span>`;
      }
    } else if (state.barOwned.size > 0) {
      const miss = getDrinkBarStatus(drink);
      if (miss === 0) matchBadges += '<span class="mb-tag mb-tag-ok">Zrobisz z barku</span>';
      else if (miss === 1) matchBadges += '<span class="mb-tag" style="color:var(--mb-accent);border-color:color-mix(in srgb,var(--mb-accent) 42%,transparent);">Brakuje 1 skł.</span>';
    }

    const jokeBadgeHtml = jokeInfo
      ? `<div class="mb-joke-pill ${jokeInfo.nonPotable ? 'is-danger' : ''}" title="${esc(jokeInfo.full)}">${WARN_SVG}<span>${esc(jokeInfo.short)}</span></div>`
      : '';

    const staggerMs = state.reduceMotion ? 0 : Math.min(340, (cardIndex % 16) * 20);

    return `
      <article class="mb-drink-card" data-open-drink="${esc(drink.id)}" style="--card-acc:${cardAcc};--rating-col:${ratingCol};--card-d:${staggerMs}ms;">
        <div class="mb-card-top">
          <div class="mb-card-badges">
            ${drink.isZero ? '<span class="mb-tag mb-tag-zero">0% ABV</span>' : `<span class="mb-tag" style="color:${powerCol};border-color:${powerCol}55;">${drink.abv.toFixed(1)}% ABV</span>`}
            <span class="mb-tag" style="color:${diffCol};">${esc(drink.diffMeta ? drink.diffMeta.label : '')}</span>
          </div>
          <div class="mb-card-actions-mini">
            <button type="button" class="mb-vs-mini ${inVs ? 'is-vs' : ''}" data-vs-toggle="${esc(drink.id)}" title="${inVs ? 'Usuń z porównania VS' : 'Dodaj do porównywarki VS'}" aria-label="Porównaj VS">VS</button>
            <button type="button" class="mb-fav-mini ${isFav ? 'is-fav' : ''}" data-fav-toggle="${esc(drink.id)}" title="${isFav ? 'Usuń z ulubionych' : 'Dodaj do ulubionych'}" aria-label="Ulubione">${window.BarArt.renderIcon('heart')}</button>
          </div>
        </div>
        <div class="mb-card-glass-box">${svg}</div>
        <div class="mb-card-meta-row"><span>${esc(drink.country)}</span><span>${esc(drink.glassName)}</span></div>
        <div class="mb-card-title" title="${esc(drink.name)}">${esc(drink.name)}</div>
        ${ratingHtml}
        <div class="mb-card-ing-preview">${esc(ingPreview)}</div>
        ${matchBadges ? `<div class="mb-card-badges">${matchBadges}</div>` : ''}
        ${jokeBadgeHtml}
        <div class="mb-card-foot">
          <span style="color:var(--mb-text-muted);">${drink.ingredients.length} skł. · ${drink.liquidMl} ml</span>
          <span style="color:${cardAcc};">${esc(drink.baseLabel)}</span>
        </div>
        <div class="mb-card-quality-bar" aria-hidden="true"><div class="mb-card-quality-fill" style="width:${ratingPct}%;"></div></div>
      </article>
    `;
  }

  // =========================================================================
  // SEGMENT 1: KATALOG 2.5 (KOLEKCJE, SZUFLADA Z SUWAKAMI, CZARNA LISTA, RULETKA)
  // =========================================================================
  function openFilterDrawer() {
    const dr = $('#catFilterDrawer');
    const bd = $('#catFilterBackdrop');
    if (dr) dr.classList.add('open');
    if (bd) bd.classList.add('open');
    if (sfx()) sfx().playDrawer(true);
  }

  function closeFilterDrawer(silent = false) {
    const dr = $('#catFilterDrawer');
    const bd = $('#catFilterBackdrop');
    const wasOpen = dr && dr.classList.contains('open');
    if (dr) dr.classList.remove('open');
    if (bd) bd.classList.remove('open');
    if (wasOpen && !silent && sfx()) sfx().playDrawer(false);
  }

  function syncRangeSlidersUI() {
    const c = state.catalog;

    if ($('#fltAbvMin')) $('#fltAbvMin').value = String(c.abvMin);
    if ($('#fltAbvMax')) $('#fltAbvMax').value = String(c.abvMax);
    if ($('#fltAbvLabel')) {
      $('#fltAbvLabel').textContent = (c.abvMin === 0 && c.abvMax >= 70)
        ? '0% – 70%+'
        : `${c.abvMin}% – ${c.abvMax >= 70 ? '70%+' : `${c.abvMax}%`}`;
    }
    const abvFill = $('#fltAbvFill');
    if (abvFill) {
      abvFill.style.left = `${(c.abvMin / 70) * 100}%`;
      abvFill.style.right = `${100 - (c.abvMax / 70) * 100}%`;
    }

    if ($('#fltRatMin')) $('#fltRatMin').value = String(c.ratMin);
    if ($('#fltRatMax')) $('#fltRatMax').value = String(c.ratMax);
    if ($('#fltRatLabel')) $('#fltRatLabel').textContent = `${c.ratMin.toFixed(1)} – ${c.ratMax.toFixed(1)} ★`;
    const ratFill = $('#fltRatFill');
    if (ratFill) {
      ratFill.style.left = `${(c.ratMin / 5) * 100}%`;
      ratFill.style.right = `${100 - (c.ratMax / 5) * 100}%`;
    }

    if ($('#fltMaxIngs')) $('#fltMaxIngs').value = String(c.maxIngs);
    if ($('#fltMaxIngsLabel')) $('#fltMaxIngsLabel').textContent = c.maxIngs >= 10 ? 'Dowolnie' : `≤ ${c.maxIngs} skł.`;

    if ($('#fltMaxVol')) $('#fltMaxVol').value = String(c.maxVol);
    if ($('#fltMaxVolLabel')) $('#fltMaxVolLabel').textContent = c.maxVol >= 1000 ? 'Dowolnie' : `≤ ${c.maxVol} ml`;

    $$('#catTasteMatrix [data-taste]').forEach((btn) => btn.classList.toggle('active', c.tastes.has(btn.dataset.taste)));
    $$('#catExcludeMatrix [data-exclude]').forEach((btn) => btn.classList.toggle('active', c.excludes.has(btn.dataset.exclude)));
    if ($('#catExcludeHint')) {
      $('#catExcludeHint').textContent = c.excludes.size > 0
        ? `Wykluczono grup: ${c.excludes.size}`
        : 'Działa w Katalogu i Barku';
    }
  }

  function populateCatalogFilters() {
    const db = state.db;
    if (!db) return;
    const visDrinks = getVisibleDrinksList(true);

    // Czarna lista wykluczeń (alergeny i smaki)
    const exWrap = $('#catExcludeMatrix');
    if (exWrap && window.BarParser && Array.isArray(window.BarParser.EXCLUDE_GROUPS)) {
      exWrap.innerHTML = window.BarParser.EXCLUDE_GROUPS.map((g) => `
        <button type="button" class="mb-chip mb-chip-exclude ${state.catalog.excludes.has(g.id) ? 'active' : ''}" data-exclude="${esc(g.id)}" style="--chip-col:${esc(g.color)};">
          <span class="mb-chip-dot"></span>
          <span>Bez: ${esc(g.label)}</span>
        </button>
      `).join('');
    }

    const baseWrap = $('#catBaseChips');
    if (baseWrap) {
      const baseCounts = new Map();
      visDrinks.forEach((d) => baseCounts.set(d.baseId, (baseCounts.get(d.baseId) || 0) + 1));
      const chips = [`<button type="button" class="mb-chip ${state.catalog.base === 'all' ? 'active' : ''}" data-base="all">Wszystkie (${visDrinks.length})</button>`];
      db.bases.forEach((b) => {
        const cnt = baseCounts.get(b.id) || 0;
        if (!cnt) return;
        const col = b.id === 'zero' ? 'var(--c-zero)' : (b.id === 'likiery' ? 'var(--c-likier)' : 'var(--c-alkohol)');
        chips.push(`<button type="button" class="mb-chip ${state.catalog.base === b.id ? 'active' : ''}" data-base="${esc(b.id)}" style="--chip-col:${col};"><span class="mb-chip-dot"></span><span>${esc(b.label)} (${cnt})</span></button>`);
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
    const gVis = $('#catGlassVisualWrap');
    const visGlasses = db.glasses.filter((g) => !(state.jokeMode === 'hidden' && classifyGlass(g)));

    if (gSel) {
      const opts = ['<option value="all">Szkło: Wszystkie</option>'];
      visGlasses.forEach((g) => opts.push(`<option value="${esc(g.id)}">${esc(g.name)} (${g.capacity} ml)</option>`));
      gSel.innerHTML = opts.join('');
      if (state.catalog.glass !== 'all' && !visGlasses.some((g) => g.id === state.catalog.glass)) {
        state.catalog.glass = 'all';
      }
      gSel.value = state.catalog.glass;
    }

    if (gVis) {
      gVis.innerHTML = [
        `<button type="button" class="mb-glass-mini-btn ${state.catalog.glass === 'all' ? 'active' : ''}" data-glass-pick="all"><div style="height:40px;display:grid;place-items:center;font-weight:800;font-size:0.75rem;">ALL</div><span>Wszystkie</span></button>`
      ].concat(visGlasses.map((g) => `
        <button type="button" class="mb-glass-mini-btn ${state.catalog.glass === g.id ? 'active' : ''}" data-glass-pick="${esc(g.id)}" title="${esc(g.name)} (${g.capacity} ml)">
          ${window.BarArt.renderGlassMini(g)}
          <span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;max-width:100%;">${esc(g.name)}</span>
        </button>
      `)).join('');
    }

    syncRangeSlidersUI();
  }

  function matchesStyleCollection(drink, styleId) {
    if (!styleId || styleId === 'all') return true;
    if (styleId === 'custom') return Boolean(drink.isCustomUser);
    const score = getDrinkScore(drink);
    const tags = drink.tags || [];

    switch (styleId) {
      case 'top':      return score >= 4.4;
      case 'quick':    return drink.ingredients.length <= 3 && drink.difficulty <= 2;
      case 'classic':  return tags.includes('klasyk') || tags.includes('iba');
      case 'tropical': return tags.includes('tropikalny') || tags.includes('tiki') || drink.glassId.includes('tiki') || drink.glassId === 'hurricane' || drink.glassId.includes('kokos') || drink.glassId.includes('ananas');
      case 'dessert':  return tags.includes('deserowy') || tags.includes('kremowy') || tags.includes('kawowy');
      case 'shots':    return tags.includes('shot') || tags.includes('warstwowy') || drink.method === 'warstwowy' || drink.glassId === 'shot' || drink.glassId === 'shooter' || drink.glassId === 'szklo_szot_warstwa';
      case 'festive':  return String(drink.glassId || '').startsWith('szklo_') || tags.some((t) => FESTIVE_TAGS.has(t));
      case 'zero':     return drink.isZero;
      case 'risky':    return score > 0 && score < 2.6;
      default:         return true;
    }
  }

  function countDrawerFilters() {
    const c = state.catalog;
    let n = 0;
    if (c.abvMin > 0 || c.abvMax < 70) n++;
    if (c.ratMin > 0 || c.ratMax < 5) n++;
    if (c.maxIngs < 10) n++;
    if (c.maxVol < 1000) n++;
    if (c.excludes.size > 0) n += c.excludes.size;
    if (c.diff !== 'all') n++;
    if (c.base !== 'all') n++;
    if (c.tastes.size > 0) n += c.tastes.size;
    if (c.country !== 'all') n++;
    if (c.method !== 'all') n++;
    if (c.glass !== 'all') n++;
    return n;
  }

  function renderActiveFilterPills() {
    const c = state.catalog;
    const wrap = $('#catActivePills');
    const badge = $('#catFilterBadge');
    const drawerCnt = countDrawerFilters();

    if (badge) {
      badge.textContent = String(drawerCnt);
      badge.style.display = drawerCnt > 0 ? 'inline-block' : 'none';
    }

    if (!wrap) return;
    const pills = [];
    const addPill = (key, val, label, isExclude = false) => {
      pills.push(`<button type="button" class="mb-active-pill ${isExclude ? 'is-exclude' : ''}" data-rm-filter="${esc(key)}" data-rm-val="${esc(val || '')}">${esc(label)} ×</button>`);
    };

    if (c.style !== 'all') addPill('style', '', `Styl: ${(STYLE_META[c.style] || { label: c.style }).label}`);
    if (c.onlyBar) addPill('onlyBar', '', 'Z mojego barku');
    if (c.onlyFavs) addPill('onlyFavs', '', 'Tylko ulubione');
    if (c.abvMin > 0 || c.abvMax < 70) addPill('abv', '', `Moc: ${c.abvMin}–${c.abvMax >= 70 ? '70%+' : `${c.abvMax}%`}`);
    if (c.ratMin > 0 || c.ratMax < 5) addPill('rat', '', `Ocena: ${c.ratMin.toFixed(1)}–${c.ratMax.toFixed(1)}★`);
    if (c.maxIngs < 10) addPill('maxIngs', '', `≤ ${c.maxIngs} składników`);
    if (c.maxVol < 1000) addPill('maxVol', '', `≤ ${c.maxVol} ml`);
    c.excludes.forEach((exId) => {
      const exDef = window.BarParser && window.BarParser.EXCLUDE_GROUPS.find((g) => g.id === exId);
      addPill('exclude', exId, `Bez: ${exDef ? exDef.label : exId}`, true);
    });
    if (c.diff !== 'all') {
      const dm = window.BarParser && window.BarParser.DIFF_META[c.diff];
      addPill('diff', '', `Trudność: ${dm ? dm.label : c.diff}`);
    }
    if (c.base !== 'all' && state.db) {
      const bObj = state.db.bases.find((b) => b.id === c.base);
      addPill('base', '', `Baza: ${bObj ? bObj.label : c.base}`);
    }
    c.tastes.forEach((t) => addPill('taste', t, `Smak: ${TASTE_LABELS[t] || t}`));
    if (c.country !== 'all') addPill('country', '', `Kraj: ${c.country}`);
    if (c.method !== 'all') {
      const ml = c.method === 'no_shaker' ? 'Bez shakera' : (window.BarParser.METHOD_LABELS[c.method] || c.method);
      addPill('method', '', `Metoda: ${ml}`);
    }
    if (c.glass !== 'all' && state.db) {
      const g = state.db.glassMap.get(c.glass);
      addPill('glass', '', `Szkło: ${g ? g.name : c.glass}`);
    }

    if (!pills.length) {
      wrap.style.display = 'none';
      wrap.innerHTML = '';
      return;
    }

    pills.push('<button type="button" class="mb-btn mb-btn-secondary mb-btn-sm" data-rm-filter="ALL">Wyczyść wszystko</button>');
    wrap.innerHTML = pills.join('');
    wrap.style.display = 'flex';
  }

  function getFilteredCatalogDrinks() {
    const db = state.db;
    if (!db) return [];
    const c = state.catalog;
    const q = window.BarParser.normalizeText(c.search);

    const list = getVisibleDrinksList(true).filter((d) => {
      if (state.zeroMode && !d.isZero) return false;
      if (isDrinkExcludedByBlacklist(d)) return false;
      if (c.onlyFavs && !state.favorites.has(d.id)) return false;
      if (c.onlyBar && getDrinkBarStatus(d) !== 0) return false;
      if (!matchesStyleCollection(d, c.style)) return false;

      if (c.abvMin > 0 && d.abv < c.abvMin) return false;
      if (c.abvMax < 70 && d.abv > c.abvMax) return false;

      if (c.ratMin > 0 || c.ratMax < 5) {
        const sc = getDrinkScore(d);
        if (sc < c.ratMin || sc > c.ratMax) return false;
      }

      if (c.maxIngs < 10 && d.ingredients.length > c.maxIngs) return false;
      if (c.maxVol < 1000 && d.liquidMl > c.maxVol) return false;

      if (c.diff !== 'all' && String(d.difficulty) !== String(c.diff)) return false;
      if (c.base !== 'all' && d.baseId !== c.base) return false;
      if (c.country !== 'all' && d.country !== c.country) return false;
      if (c.glass !== 'all' && d.glassId !== c.glass) return false;

      if (c.method !== 'all') {
        if (c.method === 'no_shaker' && (d.method === 'shaker' || d.method === 'blender')) return false;
        if (c.method !== 'no_shaker' && d.method !== c.method) return false;
      }

      if (c.tastes.size > 0) {
        for (const tKey of c.tastes) {
          const syns = TASTE_SYNONYMS[tKey] || [tKey];
          if (!syns.some((s) => d.tags.includes(s) || d.searchBlob.includes(s))) return false;
        }
      }

      if (q) {
        const terms = q.split(/\s+/).filter(Boolean);
        for (let i = 0; i < terms.length; i++) if (!d.searchBlob.includes(terms[i])) return false;
      }
      return true;
    });

    list.sort((a, b) => {
      switch (c.sort) {
        case 'alpha_desc':  return b.name.localeCompare(a.name, 'pl');
        case 'rating_desc': return getDrinkScore(b) - getDrinkScore(a) || a.name.localeCompare(b.name, 'pl');
        case 'rating_asc':  return getDrinkScore(a) - getDrinkScore(b) || a.name.localeCompare(b.name, 'pl');
        case 'diff_asc':    return a.difficulty - b.difficulty || a.name.localeCompare(b.name, 'pl');
        case 'diff_desc':   return b.difficulty - a.difficulty || a.name.localeCompare(b.name, 'pl');
        case 'abv_asc':     return a.abv - b.abv || a.name.localeCompare(b.name, 'pl');
        case 'abv_desc':    return b.abv - a.abv || a.name.localeCompare(b.name, 'pl');
        case 'ing_asc':     return a.ingredients.length - b.ingredients.length || a.name.localeCompare(b.name, 'pl');
        case 'vol_desc':    return b.liquidMl - a.liquidMl || a.name.localeCompare(b.name, 'pl');
        default:            return a.name.localeCompare(b.name, 'pl');
      }
    });
    return list;
  }

  function renderCatalogGrid() {
    const grid = $('#catGrid');
    const info = $('#catResultsInfo');
    if (!grid || !state.db) return;

    grid.classList.toggle('is-compact', state.catalog.density === 'compact');
    $$('#catDensitySeg [data-density]').forEach((b) => b.classList.toggle('active', b.dataset.density === state.catalog.density));
    $$('#catStyleRibbon [data-style]').forEach((b) => b.classList.toggle('active', b.dataset.style === state.catalog.style));

    const stMeta = STYLE_META[state.catalog.style];
    if (stMeta && state.catalog.style !== 'all') {
      document.documentElement.style.setProperty('--mb-accent-2', stMeta.color);
    } else {
      document.documentElement.style.removeProperty('--mb-accent-2');
    }

    renderActiveFilterPills();

    const filtered = getFilteredCatalogDrinks();
    state.modal.navList = filtered.map((d) => d.id);

    if ($('#catSearchBadge')) $('#catSearchBadge').textContent = String(filtered.length);
    if ($('#btnApplyFilters')) $('#btnApplyFilters').textContent = `Pokaż wyniki (${filtered.length})`;

    if (info) {
      const zeroTag = state.zeroMode ? ' · tryb 0%' : '';
      const favTag = state.catalog.onlyFavs ? ' · tylko ulubione' : '';
      const barTag = state.catalog.onlyBar ? ' · z mojego barku' : '';
      const exTag = state.catalog.excludes.size ? ` · czarna lista (${state.catalog.excludes.size})` : '';
      info.textContent = `Wyświetlono ${Math.min(filtered.length, state.catalog.limit)} z ${filtered.length} drinków${zeroTag}${favTag}${barTag}${exTag}`;
    }

    if (!filtered.length) {
      let extraHint = ' Spróbuj poluzować suwaki lub wyczyścić aktywne filtry.';
      if (state.catalog.style === 'custom' && !state.customDrinks.length) {
        extraHint = ' Zbuduj własny drink w zakładce Kreator i kliknij „Zapisz”, a pojawi się tutaj jako karta.';
      } else if (state.catalog.onlyBar && state.barOwned.size === 0) {
        extraHint = ' Nie masz jeszcze nic zaznaczonego w Moim Barku.';
      }
      grid.innerHTML = `<div class="mb-empty" style="grid-column:1/-1;">Brak drinków spełniających wybrane kryteria.${extraHint}</div>`;
      return;
    }

    const slice = filtered.slice(0, state.catalog.limit);
    let html = slice.map((d, idx) => renderDrinkCard(d, null, idx)).join('');
    if (filtered.length > slice.length) {
      html += `<div style="grid-column:1/-1;display:flex;justify-content:center;padding-top:8px;"><button type="button" class="mb-btn mb-btn-secondary" id="btnCatLoadMore">Pokaż więcej drinków (pozostało ${filtered.length - slice.length})</button></div>`;
    }
    grid.innerHTML = html;
  }

  function resetCatalogFilters() {
    state.catalog = {
      search: '',
      sort: state.catalog.sort,
      style: 'all',
      density: state.catalog.density,
      onlyFavs: false,
      onlyBar: false,
      abvMin: 0,
      abvMax: 70,
      ratMin: 0,
      ratMax: 5,
      maxIngs: 10,
      maxVol: 1000,
      diff: 'all',
      base: 'all',
      tastes: new Set(),
      excludes: new Set(),
      country: 'all',
      method: 'all',
      glass: 'all',
      limit: CATALOG_PAGE_SIZE
    };
    saveStorage('prefs');
    if ($('#catSearch')) $('#catSearch').value = '';
    if ($('#catCountryFilter')) $('#catCountryFilter').value = 'all';
    if ($('#catMethodFilter')) $('#catMethodFilter').value = 'all';
    if ($('#catGlassFilter')) $('#catGlassFilter').value = 'all';
    $$('#catDiffChips .mb-chip').forEach((b) => b.classList.toggle('active', b.dataset.diff === 'all'));
    $$('#catBaseChips .mb-chip').forEach((b) => b.classList.toggle('active', b.dataset.base === 'all'));
    $$('#catGlassVisualWrap [data-glass-pick]').forEach((b) => b.classList.toggle('active', b.dataset.glassPick === 'all'));
    syncRangeSlidersUI();
    updateGlobalCounters();
    renderCatalogGrid();
    if (state.view === 'bar') renderBarResultsAndShopping();
  }

  function runDrinkRoulette(pool) {
    if (!pool || !pool.length || !state.db) {
      if (sfx()) sfx().playWarn();
      showToast('Brak drinków do wylosowania przy obecnych filtrach.', 'warn');
      return;
    }

    const winner = pool[Math.floor(Math.random() * pool.length)];
    if (state.reduceMotion || pool.length === 1) {
      if (sfx()) sfx().playRouletteWin();
      openDrinkModal(winner.id);
      return;
    }

    const modal = $('#rouletteModal');
    const glassEl = $('#rouletteGlass');
    const nameEl = $('#rouletteName');
    const metaEl = $('#rouletteMeta');
    if (!modal || !glassEl || !nameEl) {
      openDrinkModal(winner.id);
      return;
    }

    clearTimeout(rouletteTimer);
    modal.classList.add('open');

    const totalSteps = 11;
    let step = 0;

    const tick = () => {
      step++;
      const isFinal = step >= totalSteps;
      const picked = isFinal ? winner : pool[Math.floor(Math.random() * pool.length)];
      const r = getDrinkRating(picked, state.db);

      glassEl.innerHTML = window.BarVisualizer.renderDrinkSvg(picked, state.db, { compact: true });
      nameEl.textContent = picked.name;
      if (metaEl) {
        const scoreTxt = r && !r.empty ? ` · ${r.overall.toFixed(1)}★` : '';
        metaEl.textContent = `${picked.country} · ${picked.isZero ? '0% ABV' : `${picked.abv.toFixed(1)}% ABV`}${scoreTxt}`;
      }

      if (!isFinal) {
        if (sfx()) sfx().playRouletteTick(step / totalSteps);
        const nextDelay = 52 + Math.pow(step, 1.55) * 9;
        rouletteTimer = setTimeout(tick, nextDelay);
      } else {
        if (sfx()) sfx().playRouletteWin();
        rouletteTimer = setTimeout(() => {
          modal.classList.remove('open');
          openDrinkModal(winner.id);
        }, 420);
      }
    };

    tick();
  }

  // =========================================================================
  // SEGMENT 2: KREATOR DRINKA 2.5 (FLAVOR BAR, DORADCA, SHAKER, STIR, SHARE)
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

  function estimateCreatorDifficulty() {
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
    if (!text) { el.style.display = 'none'; return; }
    el.textContent = text;
    el.style.display = 'block';
    state.creator.scaleNoticeTimer = setTimeout(() => { if (el.isConnected) el.style.display = 'none'; }, 4500);
  }

  function findClosestCatalogMatch() {
    const db = state.db;
    const ings = state.creator.ingredients;
    if (!db || ings.length < 2) return null;
    const mySet = new Set(ings.map((i) => i.id));
    let best = null;
    let bestScore = 0;
    const pool = getVisibleDrinksList(false);
    for (let i = 0; i < pool.length; i++) {
      const d = pool[i];
      if (d.ingredients.length < 2) continue;
      let shared = 0;
      for (let j = 0; j < d.ingredients.length; j++) if (mySet.has(d.ingredients[j].id)) shared++;
      if (shared < 2) continue;
      const score = shared / (mySet.size + d.ingredients.length - shared);
      if (score > bestScore && score >= 0.66) {
        bestScore = score;
        best = { drink: d, pct: Math.round(score * 100) };
      }
    }
    return best;
  }

  function pourIngredientInCreator(ingId, forcedMl = null) {
    const db = state.db;
    const P = window.BarParser;
    if (!db || !P) return;
    const ingDef = db.ingredientMap.get(ingId);
    if (!ingDef) return;
    const cr = state.creator;
    const curGlass = db.glassMap.get(cr.glassId) || db.glasses[0];
    const curLiquid = P.calculateMetrics(getCreatorSpec(), db).liquidMl;

    let addMl = 40;
    if (typeof forcedMl === 'number' && forcedMl >= 5) {
      addMl = Math.round(forcedMl);
    } else if (cr.dose === 'fill') {
      const rem = Math.max(0, curGlass.capacity - (curLiquid + P.getIceDisplacementMl(cr.ice, curGlass.capacity)));
      if (rem >= 10) addMl = Math.round(rem);
      else if (cr.autoScale) addMl = 60;
      else {
        if (sfx()) sfx().playWarn();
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
        const room = Math.max(0, nextGlass.capacity - (curLiquid + P.getIceDisplacementMl(cr.ice, nextGlass.capacity)));
        if (room < 5) {
          if (sfx()) sfx().playWarn();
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
          if (sfx()) sfx().playWarn();
          showToast(`Szklanka ${curGlass.name} (${curGlass.capacity} ml) jest pełna. Włącz „Auto-rozmiar szkła”.`, 'warn');
          return;
        }
        addMl = room;
        showToast(`Dopełniono do pełna (+${addMl} ml).`, 'warn');
      }
    }

    snapshotCreator();
    const lastEntry = cr.ingredients[cr.ingredients.length - 1];
    if (cr.mode === 'layered') {
      if (lastEntry && lastEntry.id === ingId) lastEntry.ml += addMl;
      else cr.ingredients.push({ id: ingId, ml: addMl });
    } else {
      const existing = cr.ingredients.find((i) => i.id === ingId);
      if (existing) existing.ml += addMl;
      else cr.ingredients.push({ id: ingId, ml: addMl });
    }
    cr.glassId = nextGlass.id;

    const prevDisp = curLiquid > 0 ? P.getIceDisplacementMl(cr.ice, nextGlass.capacity) : 0;
    const prevFill = nextGlass.capacity > 0 ? Math.min(1, (curLiquid + prevDisp) / nextGlass.capacity) : 0;
    if (scaleMsg) { showScaleNotice(scaleMsg); showToast(scaleMsg, 'ok'); }

    const specAfter = getCreatorSpec();
    const liveRating = getDrinkRating(specAfter, db);
    if (cr.showSuggestions) renderCreatorSuggestions();
    renderCreatorMetaAndLists();
    if (cr.rightTab === 'ingredients') renderCreatorPicker();

    window.BarVisualizer.animateSinglePour($('#creatorGlassMount'), specAfter, db, {
      prevFillRatio: prevFill,
      color: ingDef.color,
      opacity: ingDef.opacity,
      glassUpgraded,
      badgeLabel: `+${addMl} ml · ${ingDef.name}`,
      onDone: () => {
        if (sfx() && liveRating && !liveRating.empty && (liveRating.isDanger || liveRating.overall >= 4.5)) {
          sfx().playRating(liveRating.overall, liveRating.isDanger);
        }
      }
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
      if (sfx()) sfx().playBottlePlace(false);
    } else {
      const P = window.BarParser;
      const totalNext = cr.ingredients.reduce((s, it, i) => s + (i === idx ? nextMl : it.ml), 0);
      if (cr.autoScale) {
        const scaled = P.findAutoScaledGlass(state.db, cr.glassId, totalNext, cr.ice);
        if (scaled.overflow) {
          cr.undoStack.pop();
          if (sfx()) sfx().playWarn();
          showToast('Brak miejsca w największym naczyniu.', 'warn');
          return;
        }
        if (scaled.glass && scaled.changed) {
          const oldG = state.db.glassMap.get(cr.glassId);
          cr.glassId = scaled.glass.id;
          if (sfx()) sfx().playGlassUpgrade();
          showScaleNotice(`Powiększono szkło: ${oldG ? oldG.name : ''} → ${scaled.glass.name} (${scaled.glass.capacity} ml)`);
        }
      } else {
        const g = state.db.glassMap.get(cr.glassId);
        if (totalNext + P.getIceDisplacementMl(cr.ice, g.capacity) > g.capacity) {
          cr.undoStack.pop();
          if (sfx()) sfx().playWarn();
          showToast('Przekroczono pojemność wybranej szklanki.', 'warn');
          return;
        }
      }
      item.ml = nextMl;
      if (sfx()) sfx().playClick();
    }
    renderCreatorVisualStatic();
    renderCreatorMetaAndLists();
    if (cr.showSuggestions) renderCreatorSuggestions();
    if (cr.rightTab === 'ingredients') renderCreatorPicker();
  }

  function toggleCreatorGarnish(gid) {
    const cr = state.creator;
    snapshotCreator();
    const idx = cr.garnishes.indexOf(gid);
    const added = idx < 0;
    if (added) cr.garnishes.push(gid);
    else cr.garnishes.splice(idx, 1);

    if (sfx()) {
      if (added) {
        const gDef = state.db && state.db.garnishMap ? state.db.garnishMap.get(gid) : null;
        sfx().playGarnish((gDef && (gDef.subgroup || gDef.id)) || gid);
      } else {
        sfx().playClick();
      }
    }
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
    if (sfx()) sfx().playClick();
    renderCreatorAll();
  }

  function clearCreator() {
    const cr = state.creator;
    if (!cr.ingredients.length && !cr.garnishes.length) return;
    snapshotCreator();
    cr.ingredients = [];
    cr.garnishes = [];
    cr.recommendedIds.clear();
    showScaleNotice('');
    if (sfx()) sfx().playClear();
    renderCreatorAll();
    showToast('Szklanka została opróżniona.');
  }

  function shakeCreatorDrink() {
    if (!state.creator.ingredients.length || !state.db) return;
    snapshotCreator();
    state.creator.mode = 'mixed';
    renderCreatorMetaAndLists();
    window.BarVisualizer.animateShake($('#creatorGlassMount'), getCreatorSpec(), state.db, {
      modeOverride: 'mixed',
      badgeLabel: 'Wstrząśnięto w shakerze!'
    });
  }

  function stirCreatorDrink() {
    if (!state.creator.ingredients.length || !state.db) return;
    window.BarVisualizer.animateStir($('#creatorGlassMount'), getCreatorSpec(), state.db, {
      badgeLabel: 'Schłodzono i zamieszano łyżką'
    });
  }

  function loadDrinkIntoCreator(drink, playAnim = false) {
    if (!drink || !state.db) return;
    snapshotCreator();
    state.creator.glassId = state.db.glassMap.has(drink.glassId) ? drink.glassId : state.db.glasses[0].id;
    state.creator.ice = drink.ice || 'cubes';
    state.creator.mode = ['mixed', 'layered', 'gradient'].includes(drink.mode) ? drink.mode : 'mixed';
    state.creator.ingredients = drink.ingredients.map((i) => ({ id: i.id, ml: i.ml }));
    state.creator.garnishes = (drink.garnishes || []).slice();
    closeAllModals();
    switchView('creator', true);
    if (playAnim) {
      window.BarVisualizer.playStepByStep($('#creatorGlassMount'), getCreatorSpec(), state.db);
      showToast(`Odtwarzam udostępniony miks: „${drink.name}”`, 'ok');
    } else {
      if (sfx()) sfx().playGlassSelect();
      showToast(`Załadowano „${drink.name}” do Kreatora.`, 'ok');
    }
  }

  function renderCreatorVisualStatic() {
    const mount = $('#creatorGlassMount');
    if (!mount || !state.db) return;
    window.BarVisualizer.renderInto(mount, getCreatorSpec(), state.db, { recalc: true });
  }

  function renderCreatorSuggestions() {
    const tray = $('#crSuggestTray');
    const btn = $('#btnCrSuggest');
    const cr = state.creator;
    if (btn) btn.classList.toggle('is-active', cr.showSuggestions);
    if (!tray || !state.db || !window.BarRating) return;

    if (!cr.showSuggestions) {
      tray.style.display = 'none';
      cr.recommendedIds.clear();
      return;
    }

    const res = window.BarRating.suggestIngredientsForCreator(getCreatorSpec(), state.db, { zeroMode: state.zeroMode });
    cr.recommendedIds = new Set((res.best || []).map((x) => x.id));

    const bestHtml = (res.best || []).length
      ? res.best.map((item) => `
          <button type="button" class="mb-chip" data-cr-suggest-pour="${esc(item.id)}" data-cr-suggest-ml="${item.doseMl}"
            style="--chip-col:var(--mb-ok);border-color:rgba(52,211,153,0.45);background:rgba(52,211,153,0.1);color:#e2e8f0;"
            title="${esc(item.reason)} (+${item.doseMl} ml → ~${item.projectedScore.toFixed(1)}★)">
            <span class="mb-color-swatch" style="background:${esc(item.color)};width:9px;height:9px;"></span>
            <span>+${esc(item.name)}</span>
            <strong style="color:var(--mb-ok);">${item.projectedScore.toFixed(1)}★</strong>
          </button>
        `).join('')
      : '<span class="mb-muted-sm">Ten miks jest już bardzo dobrze zbalansowany — spróbuj dodać dekorację!</span>';

    const avoidHtml = (res.avoid || []).length
      ? `<div class="mb-muted-sm" style="color:#fda4af;">Unikaj tutaj: ${res.avoid.map((a) => `<strong>${esc(a.name)}</strong>`).join(', ')}</div>`
      : '';

    tray.innerHTML = `
      <div class="mb-box-head">
        <span class="mb-box-label" style="color:var(--mb-ok);">Podpowiedzi silnika — kliknij, aby dolać</span>
        <span class="mb-muted-sm">Prognozowana ocena</span>
      </div>
      <div class="mb-chips">${bestHtml}</div>
      ${avoidHtml}
    `;
    tray.style.display = 'flex';
  }

  function renderCreatorMetaAndLists() {
    const db = state.db;
    if (!db) return;
    const cr = state.creator;
    const spec = getCreatorSpec();
    const m = window.BarParser.calculateMetrics(spec, db);
    const glass = db.glassMap.get(cr.glassId) || db.glasses[0];
    const diffMeta = window.BarParser.DIFF_META[estimateCreatorDifficulty()];
    const hasAny = cr.ingredients.length > 0;

    if ($('#crStatGlass')) $('#crStatGlass').textContent = `${glass.name} · ${glass.capacity} ml`;
    if ($('#crStatVol')) $('#crStatVol').textContent = `${m.liquidMl} / ${glass.capacity} ml${m.iceDisplacementMl > 0 ? ' (+lód)' : ''}`;
    const fillPct = Math.min(100, Math.round(m.fillRatio * 100));
    const fillEl = $('#crVolFill');
    if (fillEl) {
      fillEl.style.width = `${fillPct}%`;
      fillEl.classList.toggle('is-full', fillPct >= 92 || m.overflow);
    }

    const abvEl = $('#crStatAbv');
    if (abvEl) {
      abvEl.textContent = m.isZero ? '0.0% ABV' : `${m.abv.toFixed(1)}% ABV`;
      abvEl.style.color = abvColor(m.abv);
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
    if ($('#btnCrShare')) $('#btnCrShare').disabled = !hasAny;
    if ($('#btnCrGenTxt')) $('#btnCrGenTxt').disabled = !hasAny;
    if ($('#btnCrReplay')) $('#btnCrReplay').disabled = !hasAny;
    if ($('#btnCrShake')) $('#btnCrShake').disabled = !hasAny;
    if ($('#btnCrStir')) $('#btnCrStir').disabled = !hasAny;

    $$('#crModeSeg [data-cr-mode]').forEach((b) => b.classList.toggle('active', b.dataset.crMode === cr.mode));
    $$('#crIceSeg [data-cr-ice]').forEach((b) => b.classList.toggle('active', b.dataset.crIce === cr.ice));
    if ($('#crAutoScale')) $('#crAutoScale').checked = cr.autoScale;

    const liveRating = getDrinkRating(spec, db);
    const flWrap = $('#crFlavorWrap');
    const flBar = $('#crFlavorBar');
    const flLeg = $('#crFlavorLegend');
    if (flWrap && flBar) {
      const fp = liveRating && liveRating.flavorProfile ? liveRating.flavorProfile : null;
      if (hasAny && fp && fp.segments && fp.segments.length) {
        flWrap.style.display = 'flex';
        if (flLeg) flLeg.textContent = fp.summary;
        flBar.innerHTML = fp.segments.map((seg) => `<div class="mb-stacked-seg" style="width:${seg.pct}%;background:${seg.color};" title="${esc(seg.label)}: ${seg.pct}%"></div>`).join('');
      } else {
        flWrap.style.display = 'none';
      }
    }

    const ratingMount = $('#crRatingMount');
    if (ratingMount && window.BarRating) {
      ratingMount.innerHTML = window.BarRating.renderRatingPanel(liveRating, false);
    }

    const matchHint = $('#crRecipeMatchHint');
    if (matchHint) {
      const match = findClosestCatalogMatch();
      matchHint.textContent = match ? `Przypomina: ${match.drink.name} (${match.pct}%)` : '';
    }

    const pouredBox = $('#crPouredList');
    if (pouredBox) {
      pouredBox.innerHTML = !cr.ingredients.length
        ? '<div class="mb-empty-sm">Wybierz składniki po prawej stronie, aby zacząć nalewanie.</div>'
        : cr.ingredients.map((item, idx) => {
            const d = db.ingredientMap.get(item.id);
            return `
              <div class="mb-poured-item">
                <div class="mb-poured-left">
                  <span class="mb-color-swatch" style="background:${esc(d ? d.color : '#38bdf8')};"></span>
                  <span style="font-weight:700;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${esc(d ? d.name : item.id)}</span>
                  <span class="mb-muted-sm">${Math.round(item.ml)} ml${d && d.abv > 0 ? ` · ${d.abv}%` : ''}</span>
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

    const gBox = $('#crActiveGarnishes');
    if (gBox) {
      gBox.innerHTML = cr.garnishes.map((gid) => {
        const g = db.garnishMap.get(gid);
        return `<button type="button" class="mb-chip active" style="--chip-col:var(--c-dodatek);" data-cr-rm-garn="${esc(gid)}" title="Kliknij, aby zdjąć dodatek">${esc(g ? g.name : gid)} ×</button>`;
      }).join('');
    }

    renderInlineJokeNotice((gBox && gBox.parentElement) || (pouredBox && pouredBox.parentElement), 'crJokeNote', getVisibleDrinkNotice(spec, db));
  }

  function renderCreatorPicker() {
    const db = state.db;
    if (!db) return;
    const cr = state.creator;
    const tab = cr.rightTab;

    $$('#crRightTabs [data-cr-tab]').forEach((b) => b.classList.toggle('active', b.dataset.crTab === tab));
    if ($('#crDoseWrap')) $('#crDoseWrap').style.display = tab === 'ingredients' ? 'flex' : 'none';
    if ($('#crSuggestTray')) $('#crSuggestTray').style.display = (tab === 'ingredients' && cr.showSuggestions) ? 'flex' : 'none';
    if ($('#crFilterWrap')) $('#crFilterWrap').style.display = tab === 'saved' ? 'none' : 'flex';
    if ($('#crPickerGrid')) $('#crPickerGrid').style.display = tab === 'saved' ? 'none' : 'grid';
    if ($('#crSavedPane')) $('#crSavedPane').style.display = tab === 'saved' ? 'flex' : 'none';
    $$('#crDoseSeg [data-dose]').forEach((b) => b.classList.toggle('active', b.dataset.dose === String(cr.dose)));

    if (tab === 'saved') { renderSavedCustomList(); return; }

    const grid = $('#crPickerGrid');
    const chips = $('#crCatChips');
    const q = window.BarParser.normalizeText(cr.pickerSearch);

    if (tab === 'ingredients') {
      if (chips) {
        const cats = Object.values(window.BarParser.CATEGORY_META).sort((a, b) => a.order - b.order);
        chips.innerHTML = ['<button type="button" class="mb-chip ' + (cr.pickerCat === 'all' ? 'active' : '') + '" data-cr-cat="all">Wszystkie</button>']
          .concat(cats.map((c) => `<button type="button" class="mb-chip ${cr.pickerCat === c.id ? 'active' : ''}" data-cr-cat="${c.id}" style="--chip-col:${c.color};"><span class="mb-chip-dot"></span><span>${esc(c.label)}</span></button>`)).join('');
      }
      const items = db.ingredients.filter((ing) => !(state.jokeMode === 'hidden' && classifyIngredient(ing)) && !(state.zeroMode && ing.abv > 0) && (cr.pickerCat === 'all' || ing.category === cr.pickerCat) && (!q || ing.nameNorm.includes(q) || ing.id.includes(q)));
      grid.innerHTML = items.length ? items.map((ing) => {
        const poured = cr.ingredients.reduce((s, x) => s + (x.id === ing.id ? x.ml : 0), 0);
        const isRec = cr.showSuggestions && cr.recommendedIds.has(ing.id);
        const cls = state.jokeMode === 'marked' ? classifyIngredient(ing) : null;
        const rightMeta = cls === 'danger'
          ? '<span class="mb-tile-flag is-danger">NIE DO PICIA</span>'
          : (cls === 'joke' ? '<span class="mb-tile-flag is-joke">ŻART</span>' : (isRec ? '<span style="color:var(--mb-ok);">PASUJE</span>' : `<span>${ing.flags.includes('gaz') ? 'GAZ' : ''}</span>`));
        return `<button type="button" class="mb-pick-tile ${poured > 0 ? 'is-selected' : ''} ${isRec ? 'is-recommended' : ''}" data-cr-pour="${esc(ing.id)}" style="--cat-col:${ing.catMeta ? ing.catMeta.color : '#38bdf8'};"><div class="mb-pick-head"><span class="mb-color-swatch" style="background:${esc(ing.color)};"></span><span style="font-size:0.68rem;font-weight:800;color:${ing.abv > 0 ? 'var(--c-alkohol)' : 'var(--c-zero)'};">${ing.abv > 0 ? `${ing.abv}% ABV` : '0%'}</span></div><div class="mb-pick-name">${esc(ing.name)}</div><div class="mb-pick-desc">${esc(ing.desc || (ing.catMeta ? ing.catMeta.label : ''))}</div><div class="mb-pick-meta"><span>${poured > 0 ? `Wlano: ${Math.round(poured)} ml` : (cr.dose === 'fill' ? 'Dopełnij' : `+${cr.dose} ml`)}</span>${rightMeta}</div></button>`;
      }).join('') : `<div class="mb-empty" style="grid-column:1/-1;">Brak pasujących składników${state.zeroMode ? ' (aktywny filtr 0%)' : ''}.</div>`;
      return;
    }

    if (tab === 'garnishes') {
      const visibleGarnishes = db.garnishes.filter((g) => !(state.jokeMode === 'hidden' && classifyGarnish(g)));
      if (chips) {
        const subgroups = Array.from(new Set(visibleGarnishes.map((g) => g.subgroup)));
        chips.innerHTML = ['<button type="button" class="mb-chip ' + (cr.pickerCat === 'all' ? 'active' : '') + '" data-cr-cat="all">Wszystkie</button>']
          .concat(subgroups.map((sg) => `<button type="button" class="mb-chip ${cr.pickerCat === sg ? 'active' : ''}" data-cr-cat="${esc(sg)}" style="--chip-col:var(--c-dodatek);">${esc(sg)}</button>`)).join('');
      }
      const list = visibleGarnishes.filter((g) => (cr.pickerCat === 'all' || g.subgroup === cr.pickerCat) && (!q || g.nameNorm.includes(q) || g.id.includes(q)));
      grid.innerHTML = list.length ? list.map((g) => {
        const on = cr.garnishes.includes(g.id);
        const cls = state.jokeMode === 'marked' ? classifyGarnish(g) : null;
        const flagRow = cls === 'danger'
          ? '<div class="mb-pick-meta"><span class="mb-tile-flag is-danger">ŻART · NIE DO PICIA</span><span></span></div>'
          : (cls === 'joke' ? '<div class="mb-pick-meta"><span class="mb-tile-flag is-joke">W FORMIE ŻARTU</span><span></span></div>' : '');
        return `<button type="button" class="mb-pick-tile ${on ? 'is-selected' : ''}" data-cr-garn="${esc(g.id)}" style="--cat-col:var(--c-dodatek);"><div class="mb-pick-head"><div style="width:32px;height:32px;">${window.BarArt.renderGarnishMini(g)}</div><span class="mb-tag" style="color:${on ? 'var(--mb-ok)' : 'var(--mb-text-muted)'};">${on ? 'Dodano' : 'Dodaj'}</span></div><div class="mb-pick-name">${esc(g.name)}</div><div class="mb-pick-desc">${esc(g.desc)}</div>${flagRow}</button>`;
      }).join('') : '<div class="mb-empty" style="grid-column:1/-1;">Brak pasujących dodatków.</div>';
      return;
    }

    if (tab === 'glass') {
      if (chips) {
        const glassGroups = [
          { id: 'all', label: 'Wszystkie' },
          { id: 'classic', label: 'Klasyczne barowe', col: '#38bdf8' },
          { id: 'custom', label: 'Custom & Świąteczne', col: '#f43f5e' },
          { id: 'joke', label: 'Bekowe / XL', col: '#fbbf24' }
        ];
        chips.innerHTML = glassGroups.map((gg) => `<button type="button" class="mb-chip ${cr.pickerCat === gg.id ? 'active' : ''}" data-cr-cat="${gg.id}" ${gg.col ? `style="--chip-col:${gg.col};"` : ''}>${gg.label}</button>`).join('');
      }

      const glasses = db.glasses.filter((g) => {
        if (state.jokeMode === 'hidden' && classifyGlass(g)) return false;
        const isJoke = Boolean(classifyGlass(g));
        const isCustom = String(g.id || '').startsWith('szklo_');
        if (cr.pickerCat === 'classic' && (isJoke || isCustom)) return false;
        if (cr.pickerCat === 'custom' && !isCustom) return false;
        if (cr.pickerCat === 'joke' && !isJoke) return false;
        if (q && !norm(`${g.name} ${g.id} ${g.desc}`).includes(q)) return false;
        return true;
      });

      grid.innerHTML = glasses.length ? glasses.map((g) => {
        const active = g.id === cr.glassId;
        const cls = state.jokeMode === 'marked' ? classifyGlass(g) : null;
        const leftLabel = cls === 'danger'
          ? '<span class="mb-tile-flag is-danger">ŻART · NIE DO PICIA</span>'
          : (cls === 'joke' ? '<span class="mb-tile-flag is-joke">W FORMIE ŻARTU</span>' : `<span>${g.autoScale ? 'Auto-skala: TAK' : 'Specjalne'}</span>`);
        return `<button type="button" class="mb-pick-tile ${active ? 'is-selected' : ''}" data-cr-glass="${esc(g.id)}" style="--cat-col:${esc(g.accent)};"><div class="mb-pick-head"><div style="width:42px;height:52px;">${window.BarArt.renderGlassMini(g)}</div><span class="mb-tag" style="color:${esc(g.accent)};">${g.capacity} ml</span></div><div class="mb-pick-name">${esc(g.name)}</div><div class="mb-pick-desc">${esc(g.desc)}</div><div class="mb-pick-meta">${leftLabel}<span>${active ? 'AKTYWNE' : ''}</span></div></button>`;
      }).join('') : '<div class="mb-empty" style="grid-column:1/-1;">Brak pasujących szklanek.</div>';
    }
  }

  function renderSavedCustomList() {
    const listEl = $('#crSavedList');
    const expBtn = $('#btnExportAllCustom');
    if (expBtn) expBtn.disabled = state.customDrinks.length === 0;
    if (!listEl) return;
    listEl.innerHTML = !state.customDrinks.length
      ? '<div class="mb-empty-sm">Nie masz jeszcze zapisanych własnych przepisów. Zbuduj drink w Kreatorze i kliknij „Zapisz”.</div>'
      : state.customDrinks.map((entry, idx) => {
          const g = state.db && state.db.glassMap.get(entry.glassId);
          const totalMl = (entry.ingredients || []).reduce((s, i) => s + (Number(i.ml) || 0), 0);
          const r = state.db ? getDrinkRating(entry, state.db) : null;
          const ratingTxt = r && !r.empty ? ` · <strong style="color:${r.color};">${r.overall.toFixed(1)}★</strong>` : '';
          return `<div class="mb-saved-item"><div style="min-width:0;"><strong style="font-size:0.86rem;display:block;">${esc(entry.name)}</strong><span class="mb-muted-sm">${esc(g ? g.name : entry.glassId)} · ${Math.round(totalMl)} ml · ${entry.ingredients.length} skł.${ratingTxt}</span></div><div class="mb-btn-row"><button type="button" class="mb-btn mb-btn-secondary mb-btn-sm" data-cr-share-saved="${idx}">Link</button><button type="button" class="mb-btn mb-btn-secondary mb-btn-sm" data-cr-load-saved="${idx}">Wczytaj</button><button type="button" class="mb-btn mb-btn-danger mb-btn-sm" data-cr-del-saved="${idx}">Usuń</button></div></div>`;
        }).join('');
  }

  function saveCurrentCreatorDrink() {
    if (!state.creator.ingredients.length || !state.db) return;
    const rawName = window.prompt('Podaj nazwę dla swojego autorskiego drinka:', `Mój Miks #${state.customDrinks.length + 1}`);
    if (rawName === null) return;
    const name = rawName.trim() || `Mój Miks #${state.customDrinks.length + 1}`;
    const spec = getCreatorSpec();
    const m = window.BarParser.calculateMetrics(spec, state.db);
    const tags = m.isZero ? ['0%', 'autorski'] : ['autorski'];
    if (analyzeDrinkNotice(spec, state.db)) tags.push('beka');

    const ts = Date.now();
    state.customDrinks.unshift({
      id: `custom_${ts}_${window.BarParser.slugify(name)}`,
      name,
      country: 'Autorski',
      difficulty: estimateCreatorDifficulty(),
      glassId: spec.glassId,
      method: spec.method,
      ice: spec.ice,
      mode: spec.mode,
      ingredients: spec.ingredients,
      garnishes: spec.garnishes,
      tags,
      instructions: 'Przygotuj składniki w podanych proporcjach w wybranej szklance.',
      savedAt: ts
    });
    saveStorage('custom');
    rebuildCustomDrinksIndex();
    updateGlobalCounters();
    if (state.creator.rightTab === 'saved') renderSavedCustomList();
    if (sfx()) sfx().playSuccess();
    showToast(`Zapisano „${name}” — dostępny też w Katalogu jako Moje Autorskie!`, 'ok');
  }

  function renderCreatorAll() {
    renderCreatorVisualStatic();
    renderCreatorMetaAndLists();
    renderCreatorSuggestions();
    renderCreatorPicker();
  }

  // =========================================================================
  // SEGMENT 3: MÓJ BAREK 2.5 (KOKPIT, PÓŁKA SVG, DIAGNOSTYKA, CZARNA LISTA)
  // =========================================================================
  function evaluateBarMatches() {
    const db = state.db;
    const out = { ready: [], miss1: [], miss2: [] };
    if (!db) return out;
    getVisibleDrinksList(true).forEach((drink) => {
      if (state.zeroMode && !drink.isZero) return;
      if (isDrinkExcludedByBlacklist(drink)) return;
      const missing = [];
      const seen = new Set();
      drink.ingredients.forEach((row) => {
        if (!hasIngredientInBar(row.id) && !seen.has(row.id)) {
          seen.add(row.id);
          const def = db.ingredientMap.get(row.id);
          missing.push({ id: row.id, name: def ? def.name : row.id, isGarnish: false });
        }
      });
      if (!state.bar.ignoreGarnish && Array.isArray(drink.garnishes)) {
        drink.garnishes.forEach((gid) => {
          if (!state.barGarnishes.has(gid) && !seen.has('g:' + gid)) {
            seen.add('g:' + gid);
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
        case 'rating_desc': return getDrinkScore(dbk) - getDrinkScore(da) || da.name.localeCompare(dbk.name, 'pl');
        case 'abv_asc':     return da.abv - dbk.abv || da.name.localeCompare(dbk.name, 'pl');
        case 'abv_desc':    return dbk.abv - da.abv || da.name.localeCompare(dbk.name, 'pl');
        case 'alpha_asc':   return da.name.localeCompare(dbk.name, 'pl');
        default:            return da.difficulty - dbk.difficulty || da.ingredients.length - dbk.ingredients.length || da.name.localeCompare(dbk.name, 'pl');
      }
    };
    out.ready.sort(sorter);
    out.miss1.sort(sorter);
    out.miss2.sort(sorter);
    return out;
  }

  function renderBarCockpit(matches) {
    const db = state.db;
    if (!db) return;

    const shelfMount = $('#barShelfMount');
    if (shelfMount && window.BarVisualizer && typeof window.BarVisualizer.renderBarShelfSvg === 'function') {
      const ownedObjs = Array.from(state.barOwned)
        .map((id) => db.ingredientMap.get(id))
        .filter(Boolean)
        .sort((a, b) => (a.catMeta ? a.catMeta.order : 9) - (b.catMeta ? b.catMeta.order : 9));
      shelfMount.innerHTML = window.BarVisualizer.renderBarShelfSvg(ownedObjs, 18);
    }

    const structBar = $('#barStructureBar');
    if (structBar && window.BarRating) {
      const st = window.BarRating.computeBarStructure(state.barOwned, db);
      structBar.innerHTML = st.total > 0
        ? st.categories.filter((c) => c.count > 0).map((c) => `<div class="mb-stacked-seg" style="width:${c.pct}%;background:${c.color};" title="${esc(c.label)}: ${c.count} (${c.pct}%)"></div>`).join('')
        : '<div class="mb-stacked-seg" style="width:100%;background:rgba(255,255,255,0.06);"></div>';
    }

    const visDrinks = getVisibleDrinksList(true).filter((d) => !isDrinkExcludedByBlacklist(d));
    const diag = window.BarRating
      ? window.BarRating.diagnoseBar(state.barOwned, matches, visDrinks, db, { zeroMode: state.zeroMode })
      : { avgReadyScore: 0, coveragePct: 0, cards: [] };

    if ($('#barCoverageLabel')) $('#barCoverageLabel').textContent = `${diag.coveragePct}% bazy gotowe`;
    if ($('#barKpiReady')) $('#barKpiReady').textContent = String(matches.ready.length);
    if ($('#barKpiAvg')) $('#barKpiAvg').textContent = diag.avgReadyScore > 0 ? `${diag.avgReadyScore.toFixed(1)}★` : '—';
    if ($('#barKpiMiss1')) $('#barKpiMiss1').textContent = String(matches.miss1.length);
    if ($('#barKpiOwned')) $('#barKpiOwned').textContent = String(state.barOwned.size);

    const diagEl = $('#barDiagnostics');
    if (diagEl) {
      diagEl.innerHTML = diag.cards.map((card) => `
        <div class="mb-diag-item" style="--diag-col:${esc(card.color)};">
          <div class="mb-diag-title">${esc(card.title)}</div>
          <div class="mb-diag-text">${esc(card.text)}</div>
        </div>
      `).join('');
    }
  }

  function renderBarInventoryCollapseState() {
    const box = $('#barInventoryBox');
    const btn = $('#btnBarToggleEditor');
    const sum = $('#barOwnedSummary');
    if (box) box.classList.toggle('is-collapsed', state.bar.collapsed);
    if (btn) {
      btn.textContent = state.bar.collapsed ? `Edytuj składniki (${state.barOwned.size})` : 'Zwiń półkę wyboru';
      btn.setAttribute('aria-expanded', state.bar.collapsed ? 'false' : 'true');
    }

    if (sum && state.db) {
      if (!state.bar.collapsed || state.barOwned.size === 0) {
        sum.style.display = 'none';
        sum.innerHTML = '';
      } else {
        const list = Array.from(state.barOwned).map((id) => state.db.ingredientMap.get(id)).filter(Boolean);
        sum.innerHTML = list.slice(0, 24).map((ing) => `
          <button type="button" class="mb-chip active" data-bar-toggle="${esc(ing.id)}" style="--chip-col:${ing.catMeta ? ing.catMeta.color : '#38bdf8'};" title="Kliknij, aby usunąć z barku">
            <span>${esc(ing.name)} ×</span>
          </button>
        `).join('') + (list.length > 24 ? `<span class="mb-tag">+${list.length - 24} więcej</span>` : '');
        sum.style.display = 'flex';
      }
    }
  }

  function renderBarPicker() {
    const db = state.db;
    if (!db) return;
    renderBarInventoryCollapseState();

    const tabsWrap = $('#barCatTabs');
    const grid = $('#barIngGrid');
    const cats = Object.values(window.BarParser.CATEGORY_META).sort((a, b) => a.order - b.order);
    const visGarnishes = db.garnishes.filter((g) => !(state.jokeMode === 'hidden' && classifyGarnish(g)));

    if (tabsWrap) {
      tabsWrap.innerHTML = ['<button type="button" class="mb-chip ' + (state.bar.cat === 'all' ? 'active' : '') + '" data-bar-cat="all">Wszystkie składniki</button>']
        .concat(cats.map((c) => `<button type="button" class="mb-chip ${state.bar.cat === c.id ? 'active' : ''}" data-bar-cat="${c.id}" style="--chip-col:${c.color};"><span class="mb-chip-dot"></span><span>${esc(c.label)}</span></button>`))
        .concat([`<button type="button" class="mb-chip ${state.bar.cat === 'garnishes' ? 'active' : ''}" data-bar-cat="garnishes" style="--chip-col:var(--c-dodatek);"><span class="mb-chip-dot"></span><span>Dekoracje (${state.barGarnishes.size})</span></button>`]).join('');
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
        return `<button type="button" class="mb-pick-tile ${has ? 'is-selected' : ''}" data-bar-toggle-garn="${esc(g.id)}" style="--cat-col:var(--c-dodatek);"><div class="mb-pick-head"><div style="width:26px;height:26px;">${window.BarArt.renderGarnishMini(g)}</div><span style="font-size:0.72rem;font-weight:800;color:${has ? 'var(--mb-ok)' : 'var(--mb-text-muted)'};">${has ? 'MAM' : '+'}</span></div><div class="mb-pick-name">${esc(g.name)}</div>${note}</button>`;
      }).join('') || '<div class="mb-empty-sm" style="grid-column:1/-1;">Brak dekoracji pasujących do wyszukiwania.</div>';
      return;
    }

    const list = db.ingredients.filter((ing) => !(state.jokeMode === 'hidden' && classifyIngredient(ing)) && !(state.zeroMode && ing.abv > 0) && (state.bar.cat === 'all' || ing.category === state.bar.cat) && (!q || ing.nameNorm.includes(q) || ing.id.includes(q)));
    grid.innerHTML = list.length ? list.map((ing) => {
      const has = state.barOwned.has(ing.id);
      const cls = state.jokeMode === 'marked' ? classifyIngredient(ing) : null;
      const note = cls === 'danger'
        ? '<span class="mb-tile-flag is-danger">Żart · nie do picia</span>'
        : (cls === 'joke' ? '<span class="mb-tile-flag is-joke">W formie żartu</span>' : '');
      return `<button type="button" class="mb-pick-tile ${has ? 'is-selected' : ''}" data-bar-toggle="${esc(ing.id)}" style="--cat-col:${ing.catMeta ? ing.catMeta.color : '#38bdf8'};"><div class="mb-pick-head"><span class="mb-color-swatch" style="background:${esc(ing.color)};"></span><span style="font-size:0.7rem;font-weight:800;color:${has ? 'var(--mb-ok)' : 'var(--mb-text-muted)'};">${has ? 'MAM' : (ing.abv > 0 ? `${ing.abv}%` : '0%')}</span></div><div class="mb-pick-name">${esc(ing.name)}</div>${note}</button>`;
    }).join('') : '<div class="mb-empty-sm" style="grid-column:1/-1;">Brak składników pasujących do filtra.</div>';
  }

  function renderBarResultsAndShopping() {
    const db = state.db;
    if (!db) return;
    const matches = evaluateBarMatches();
    renderBarCockpit(matches);

    if ($('#barCntReady')) $('#barCntReady').textContent = String(matches.ready.length);
    if ($('#barCntMiss1')) $('#barCntMiss1').textContent = String(matches.miss1.length);
    if ($('#barCntMiss2')) $('#barCntMiss2').textContent = String(matches.miss2.length);
    if ($('#btnBarRandomReady')) $('#btnBarRandomReady').disabled = matches.ready.length === 0;
    if ($('#btnBarPartyMenu')) $('#btnBarPartyMenu').disabled = matches.ready.length === 0;
    $$('#barResTabs [data-bar-res]').forEach((b) => b.classList.toggle('active', b.dataset.barRes === state.bar.resTab));
    $$('#barShopFilterSeg [data-shop-flt]').forEach((b) => b.classList.toggle('active', b.dataset.shopFlt === state.bar.shopFilter));
    if ($('#barIgnoreGarnish')) $('#barIgnoreGarnish').checked = state.bar.ignoreGarnish;
    if ($('#barUseSubs')) $('#barUseSubs').checked = state.bar.useSubs;

    const shopList = $('#barShoppingList');
    if (shopList && window.BarRating) {
      const top = window.BarRating.rankShoppingRecommendations(
        matches, state.barOwned, getVisibleDrinksList(true).filter((d) => !isDrinkExcludedByBlacklist(d)), db,
        { zeroMode: state.zeroMode, filterMode: state.bar.shopFilter }
      );
      shopList.innerHTML = top.length
        ? top.map((item) => `
            <button type="button" class="mb-shop-card" data-shop-add="${esc(item.id)}">
              <div class="mb-shop-top">
                <span class="mb-shop-name">
                  <span class="mb-color-swatch" style="background:${esc(item.ing.color)};width:10px;height:10px;"></span>
                  <span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${esc(item.ing.name)}</span>
                </span>
                <span class="mb-shop-badge">${item.isDirectUnlock ? `+${item.cnt} gotowych` : `w ${item.cnt} dr.`}</span>
              </div>
              <div class="mb-shop-bar"><div class="mb-shop-bar-fill" style="width:${item.roiPct}%;"></div></div>
              <div class="mb-vol-head" style="font-size:0.68rem;">
                <span>${item.ing.abv > 0 ? `${item.ing.abv}% ABV` : '0% bezalkoholowy'}</span>
                <strong style="color:#fbbf24;">śr. ${item.avgScore.toFixed(1)}★</strong>
              </div>
            </button>
          `).join('')
        : '<div class="mb-empty-sm" style="grid-column:1/-1;">Brak rekomendacji w tym filtrze — masz już świetne pokrycie bazy!</div>';
    }

    const grid = $('#barResultsGrid');
    if (!grid) return;
    const activeList = matches[state.bar.resTab] || [];
    state.modal.navList = activeList.map((e) => e.drink.id);

    if (!activeList.length) {
      const hint = state.barOwned.size === 0
        ? 'Zaznacz powyżej składniki, które masz w domu lub kliknij jeden z szybkich zestawów (np. „+ Polski Sklep” albo „+ Kuchnia”).'
        : 'Brak drinków w tej zakładce. Sprawdź „Brakuje 1 składnika”, czarną listę w filtrach lub kliknij produkt z Asystenta zakupów.';
      grid.innerHTML = `<div class="mb-empty" style="grid-column:1/-1;">${hint}</div>`;
      return;
    }
    grid.innerHTML = activeList.slice(0, 80).map((entry, idx) => renderDrinkCard(entry.drink, entry, idx)).join('');
  }

  function renderBarAll() {
    renderBarPicker();
    renderBarResultsAndShopping();
  }

  function openPartyMenuModal() {
    if (!state.db) return;
    const ready = evaluateBarMatches().ready
      .slice()
      .sort((a, b) => getDrinkScore(b.drink) - getDrinkScore(a.drink));

    if (!ready.length) {
      if (sfx()) sfx().playWarn();
      showToast('Dodaj najpierw składniki do Mojego Barku.', 'warn');
      return;
    }

    const topMenu = ready.slice(0, 30);
    if ($('#pmSubtitle')) {
      $('#pmSubtitle').textContent = `Gotowych drinków na teraz: ${ready.length} (pokazano top ${topMenu.length} wg oceny silnika)`;
    }
    const grid = $('#pmGrid');
    if (grid) {
      grid.innerHTML = topMenu.map(({ drink }) => {
        const r = getDrinkRating(drink, state.db);
        const ings = drink.ingredients.map((row) => {
          const d = state.db.ingredientMap.get(row.id);
          return d ? d.name : row.id;
        }).join(', ');
        return `
          <div class="mb-pm-item">
            <div class="mb-pm-top">
              <span class="mb-pm-name">${esc(drink.name)}</span>
              <span class="mb-tag" style="color:${r ? r.color : '#38bdf8'};">${r ? `${r.overall.toFixed(1)}★` : ''} · ${drink.isZero ? '0%' : `${drink.abv.toFixed(0)}%`}</span>
            </div>
            <div class="mb-pm-ing">${esc(ings)}</div>
          </div>
        `;
      }).join('');
    }

    const modal = $('#partyMenuModal');
    if (modal) modal.classList.add('open');
    if (sfx()) sfx().playSuccess();
  }

  function copyPartyMenuText() {
    if (!state.db) return;
    const ready = evaluateBarMatches().ready
      .slice()
      .sort((a, b) => getDrinkScore(b.drink) - getDrinkScore(a.drink))
      .slice(0, 25);
    if (!ready.length) return;

    const lines = ['=== MENU DOMOWEGO BARU (MECEPY BAR) ===', ''];
    ready.forEach(({ drink }, i) => {
      const r = getDrinkRating(drink, state.db);
      const ings = drink.ingredients.map((row) => (state.db.ingredientMap.get(row.id) || { name: row.id }).name).join(', ');
      lines.push(`${i + 1}. ${drink.name} [${drink.isZero ? '0%' : `${drink.abv.toFixed(1)}% ABV`}${r ? ` · ${r.overall.toFixed(1)}/5` : ''}]`);
      lines.push(`   Skład: ${ings}`);
    });
    copyToClipboard(lines.join('\n'), 'Skopiowano kartę Menu Imprezowego do schowka!');
  }

  // =========================================================================
  // MODALE 2.5: SZCZEGÓŁY DRINKA (SWIPE ←/→, VS, KOSZYK, SHARE, + MAM TO)
  // =========================================================================
  function getPortionMultiplier(drink) {
    const p = state.modal.portion;
    if (p === 'pitcher') return Math.max(1, Math.round((900 / Math.max(40, drink.liquidMl || 180)) * 10) / 10);
    return Math.max(1, Number(p) || 1);
  }

  function openDrinkModal(drinkId, silent = false, swipeDir = null) {
    const drink = findDrinkById(drinkId);
    if (!drink || !state.db) return;

    state.modal.drink = drink;
    state.modal.showLayers = false;
    state.modal.portion = '1';
    state.modal.navIndex = state.modal.navList.indexOf(drinkId);

    renderDrinkModal();
    const m = $('#drinkModal');
    const box = $('#dmSwipeBox');
    if (m) m.classList.add('open');

    if (box && swipeDir && !state.reduceMotion) {
      box.classList.remove('mb-swipe-in-next', 'mb-swipe-in-prev');
      void box.offsetWidth;
      box.classList.add(swipeDir === 'next' ? 'mb-swipe-in-next' : 'mb-swipe-in-prev');
    }

    if (!silent && sfx()) sfx().playGlassSelect();
  }

  function stepDrinkModal(delta) {
    const list = state.modal.navList || [];
    if (list.length < 2) return;
    let nextIdx = state.modal.navIndex + delta;
    if (nextIdx < 0) nextIdx = list.length - 1;
    if (nextIdx >= list.length) nextIdx = 0;
    const nextId = list[nextIdx];
    if (nextId) {
      if (sfx()) sfx().playTabSwitch();
      openDrinkModal(nextId, true, delta > 0 ? 'next' : 'prev');
    }
  }

  function bindModalSwipeGestures() {
    const box = $('#dmSwipeBox');
    if (!box) return;
    let startX = 0;
    let startY = 0;
    let startT = 0;

    box.addEventListener('touchstart', (e) => {
      if (!e.touches || e.touches.length !== 1) return;
      startX = e.touches[0].clientX;
      startY = e.touches[0].clientY;
      startT = Date.now();
    }, { passive: true });

    box.addEventListener('touchend', (e) => {
      if (!e.changedTouches || !e.changedTouches.length) return;
      const dx = e.changedTouches[0].clientX - startX;
      const dy = e.changedTouches[0].clientY - startY;
      const dt = Date.now() - startT;
      if (dt > 650) return;
      if (Math.abs(dx) > 58 && Math.abs(dx) > Math.abs(dy) * 1.45) {
        stepDrinkModal(dx < 0 ? 1 : -1);
      }
    }, { passive: true });
  }

  function renderDrinkModal() {
    const drink = state.modal.drink;
    const db = state.db;
    if (!drink || !db) return;
    const mult = getPortionMultiplier(drink);
    const isFav = state.favorites.has(drink.id);
    const inVs = extras() && typeof extras().isInCompare === 'function' ? extras().isInCompare(drink.id) : false;
    const diffCol = drink.diffMeta ? drink.diffMeta.color : '#38bdf8';

    const hasNav = (state.modal.navList || []).length > 1 && state.modal.navIndex >= 0;
    if ($('#btnDmPrev')) $('#btnDmPrev').style.display = hasNav ? 'grid' : 'none';
    if ($('#btnDmNext')) $('#btnDmNext').style.display = hasNav ? 'grid' : 'none';

    if ($('#dmTitle')) $('#dmTitle').textContent = drink.name;
    if ($('#dmBadges')) {
      $('#dmBadges').innerHTML = `
        ${drink.isCustomUser ? '<span class="mb-tag mb-tag-custom">Twój Autorski</span>' : ''}
        <span class="mb-tag">${esc(drink.country)}</span>
        <span class="mb-tag" style="color:${diffCol};border-color:${diffCol}55;">Trudność ${drink.difficulty} · ${esc(drink.diffMeta ? drink.diffMeta.label : '')}</span>
        ${drink.isZero ? '<span class="mb-tag mb-tag-zero">Bezalkoholowy 0%</span>' : `<span class="mb-tag" style="color:var(--c-alkohol);">${esc(drink.baseLabel)}</span>`}
        <span class="mb-tag">${esc(drink.methodLabel)}</span>
      `;
    }

    const visSpec = state.modal.portion === 'pitcher'
      ? Object.assign({}, drink, { glassId: db.glassMap.has('pitcher') ? 'pitcher' : drink.glassId })
      : drink;

    window.BarVisualizer.renderInto($('#dmVisualMount'), visSpec, db, {
      recalc: state.modal.portion === 'pitcher',
      modeOverride: state.modal.showLayers ? 'layered' : null
    });

    const toggleBtn = $('#btnDmToggleLayers');
    if (toggleBtn) {
      toggleBtn.textContent = state.modal.showLayers ? 'Pokaż wymieszany' : 'Rozbij na warstwy';
      toggleBtn.classList.toggle('is-active', state.modal.showLayers);
    }

    const vsBtn = $('#btnDmCompare');
    if (vsBtn) {
      vsBtn.classList.toggle('is-active', inVs);
      const span = $('span', vsBtn);
      if (span) span.textContent = inVs ? 'W porównaniu VS' : 'Porównaj VS';
    }

    const breakdown = window.BarVisualizer.buildLayerBreakdown(drink, db, mult);
    const volBar = $('#dmVolumeBar');
    if (volBar) {
      volBar.innerHTML = breakdown.map((r) => `<div class="mb-stacked-seg" style="width:${r.pct}%;background:${esc(r.color)};" title="${esc(r.name)}: ${r.ml} ml (${r.pct}%)"></div>`).join('');
    }

    if ($('#dmLayerLegend')) {
      $('#dmLayerLegend').innerHTML = breakdown.map((r) => `
        <div class="mb-legend-row">
          <span style="display:inline-flex;align-items:center;gap:7px;">
            <span class="mb-color-swatch" style="background:${esc(r.color)};width:10px;height:10px;"></span>
            <span>${esc(r.name)}</span>
          </span>
          <strong style="font-variant-numeric:tabular-nums;">${r.ml} ml (${r.pct}%)</strong>
        </div>
      `).join('');
    }

    if ($('#dmMetrics')) {
      $('#dmMetrics').innerHTML = `
        <div class="mb-metric-tile"><span>Moc drinka</span><strong style="color:${abvColor(drink.abv)};">${drink.abv.toFixed(1)}% ABV</strong></div>
        <div class="mb-metric-tile"><span>Objętość</span><strong>${Math.round(drink.liquidMl * mult)} ml</strong></div>
        <div class="mb-metric-tile"><span>Szkło i lód</span><strong style="font-size:0.78rem;">${esc(state.modal.portion === 'pitcher' ? 'Dzbanek 1 L' : drink.glassName)}</strong></div>
      `;
    }

    const dmRatingMount = $('#dmRatingMount');
    if (dmRatingMount && window.BarRating) {
      const rating = getDrinkRating(drink, db);
      dmRatingMount.innerHTML = window.BarRating.renderRatingPanel(rating, false);
    }

    $$('#dmPortionSeg [data-portion]').forEach((b) => b.classList.toggle('active', b.dataset.portion === state.modal.portion));

    if ($('#dmIngList')) {
      $('#dmIngList').innerHTML = drink.ingredients.map((row) => {
        const def = db.ingredientMap.get(row.id);
        const have = hasIngredientInBar(row.id);
        return `
          <div class="mb-dm-ing-row ${have ? 'is-have' : 'is-miss'}">
            <span style="display:inline-flex;align-items:center;gap:8px;min-width:0;">
              <span class="mb-color-swatch" style="background:${esc(def ? def.color : '#38bdf8')};width:11px;height:11px;"></span>
              <span style="font-weight:700;">${esc(def ? def.name : row.id)}</span>
              ${def && def.abv > 0 ? `<span class="mb-muted-sm">(${def.abv}%)</span>` : ''}
            </span>
            <span style="display:inline-flex;align-items:center;gap:7px;flex-shrink:0;">
              <strong style="font-variant-numeric:tabular-nums;">${Math.round(row.ml * mult)} ml</strong>
              ${have
                ? `<span style="width:15px;height:15px;color:var(--mb-ok);" title="Masz w Moim Barku">${window.BarArt.renderIcon('check')}</span>`
                : `<button type="button" class="mb-dm-quick-add" data-dm-add-bar="${esc(row.id)}" title="Dodaj ten składnik do Mojego Barku">+ Mam</button>`
              }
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
    const diff = estimateCreatorDifficulty();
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
    const mEl = $('#txtGenModal');
    if (mEl) mEl.classList.add('open');
    if (sfx()) sfx().playClick();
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
    closeSettingsPopover();
    if (customMsg && $('#offlineMsg')) $('#offlineMsg').textContent = customMsg;
    const m = $('#offlineModal');
    if (m) m.classList.add('open');
  }

  function closeAllModals() {
    clearTimeout(rouletteTimer);
    if ($('#dmVisualMount')) window.BarVisualizer.stopPlayback($('#dmVisualMount'));
    $$('.mb-modal-backdrop.open').forEach((m) => m.classList.remove('open'));
  }

  function applyLoadedDatabase(db, sourceLabel = 'biblioteka.txt') {
    if (window.BarRating && typeof window.BarRating.clearCache === 'function') {
      window.BarRating.clearCache();
    }
    state.db = db;
    if (!db.glassMap.has(state.creator.glassId) && db.glasses.length) {
      state.creator.glassId = db.glassMap.has('rocks') ? 'rocks' : db.glasses[0].id;
    }
    for (const id of Array.from(state.barOwned)) {
      if (!db.ingredientMap.has(id)) state.barOwned.delete(id);
    }
    applyJokeModeToApp();
    if (extras() && typeof extras().onDatabaseLoaded === 'function') {
      extras().onDatabaseLoaded(db);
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

  // =========================================================================
  // OBSŁUGA ZDARZEŃ I SKRÓTÓW KLAWISZOWYCH
  // =========================================================================
  function bindEvents() {
    bindModalSwipeGestures();

    document.addEventListener('click', (e) => {
      if (!e.target.closest('.mb-popover-wrap')) closeSettingsPopover();

      if (e.target.closest('#btnOpenRulesSettings') || e.target.closest('#btnPopRules')) {
        closeSettingsPopover();
        if (sfx()) sfx().playClick();
        openRulesModal(2);
        return;
      }

      const navBtn = e.target.closest('[data-view]');
      if (navBtn && (navBtn.classList.contains('mb-nav-btn') || navBtn.classList.contains('mb-bnav-btn'))) {
        switchView(navBtn.dataset.view);
        return;
      }

      const vsMini = e.target.closest('[data-vs-toggle]');
      if (vsMini) {
        e.stopPropagation();
        if (extras()) extras().toggleCompare(vsMini.dataset.vsToggle);
        return;
      }

      const favMini = e.target.closest('[data-fav-toggle]');
      if (favMini) {
        e.stopPropagation();
        const id = favMini.dataset.favToggle;
        const added = !state.favorites.has(id);
        if (added) state.favorites.add(id); else state.favorites.delete(id);
        if (sfx()) sfx().playFav(added);
        saveStorage('favs');
        updateGlobalCounters();
        favMini.classList.toggle('is-fav', added);
        if (state.catalog.onlyFavs && state.view === 'catalog') renderCatalogGrid();
        return;
      }

      const card = e.target.closest('[data-open-drink]');
      if (card) { openDrinkModal(card.dataset.openDrink); return; }

      if (e.target.closest('#btnCatLoadMore')) {
        if (sfx()) sfx().playClick();
        state.catalog.limit += CATALOG_PAGE_SIZE;
        renderCatalogGrid();
      }
    });

    // HUD: 0%, Dźwięk, Motyw, Ulubione, Ustawienia
    if ($('#btnZeroMode')) {
      $('#btnZeroMode').addEventListener('click', () => {
        state.zeroMode = !state.zeroMode;
        state.catalog.limit = CATALOG_PAGE_SIZE;
        if (sfx()) sfx().playToggle(state.zeroMode);
        saveStorage('prefs');
        updateGlobalCounters();
        renderCatalogGrid();
        if (state.view === 'creator') { renderCreatorSuggestions(); renderCreatorPicker(); }
        if (state.view === 'bar') renderBarAll();
        showToast(state.zeroMode ? 'Włączono tryb: Tylko bezalkoholowe 0%.' : 'Wyłączono filtr 0% — pokazano pełną bazę.');
      });
    }

    if ($('#btnSoundToggle')) {
      $('#btnSoundToggle').addEventListener('click', () => {
        const sound = sfx();
        if (!sound) return;
        const next = !sound.isEnabled();
        sound.setEnabled(next);
        syncSoundUI();
        showToast(next ? 'Dźwięki barowe włączone.' : 'Dźwięki barowe wyciszone.');
      });
    }

    if ($('#prefSoundVol')) {
      $('#prefSoundVol').addEventListener('input', (e) => {
        const pct = Math.max(0, Math.min(100, parseInt(e.target.value, 10) || 0));
        if ($('#prefSoundVolVal')) $('#prefSoundVolVal').textContent = `${pct}%`;
        if (sfx()) {
          sfx().setVolume(pct / 100);
          sfx().playSliderTick(pct / 100);
        }
      });
    }

    if ($('#prefReduceMotion')) {
      $('#prefReduceMotion').addEventListener('change', (e) => {
        state.reduceMotion = e.target.checked;
        applyReduceMotion();
        saveStorage('prefs');
        if (sfx()) sfx().playToggle(state.reduceMotion);
      });
    }

    if ($('#btnHudSettings')) $('#btnHudSettings').addEventListener('click', toggleSettingsPopover);

    if ($('#btnThemeSync')) {
      $('#btnThemeSync').addEventListener('click', () => {
        state.themeSync = !state.themeSync;
        if (sfx()) sfx().playToggle(state.themeSync);
        saveStorage('prefs');
        applyBarThemeSync(true);
        showToast(state.themeSync ? 'Włączono motyw ze strony głównej.' : 'Wyłączono motyw — aktywny styl Obsidian Bar.');
      });
    }

    if ($('#btnHudFavs')) {
      $('#btnHudFavs').addEventListener('click', () => {
        state.catalog.onlyFavs = !state.catalog.onlyFavs;
        state.catalog.limit = CATALOG_PAGE_SIZE;
        if (sfx()) sfx().playClick();
        switchView('catalog', true);
        updateGlobalCounters();
        renderCatalogGrid();
      });
    }

    if ($('#btnReloadTxt')) $('#btnReloadTxt').addEventListener('click', () => openOfflineModal());

    // Katalog 2.5: Wyszukiwarka, Sticky Bar, Kolekcje, Szuflada, Czarna Lista i Suwaki
    if ($('#catSearch')) {
      $('#catSearch').addEventListener('input', (e) => {
        state.catalog.search = e.target.value;
        state.catalog.limit = CATALOG_PAGE_SIZE;
        clearTimeout(catSearchTimer);
        catSearchTimer = setTimeout(renderCatalogGrid, 130);
      });
    }
    if ($('#catSort')) {
      $('#catSort').addEventListener('change', (e) => {
        state.catalog.sort = e.target.value;
        if (sfx()) sfx().playClick();
        renderCatalogGrid();
      });
    }
    if ($('#catDensitySeg')) {
      $('#catDensitySeg').addEventListener('click', (e) => {
        const b = e.target.closest('[data-density]');
        if (!b) return;
        state.catalog.density = b.dataset.density;
        if (sfx()) sfx().playClick();
        saveStorage('prefs');
        renderCatalogGrid();
      });
    }
    if ($('#catStyleRibbon')) {
      $('#catStyleRibbon').addEventListener('click', (e) => {
        const b = e.target.closest('[data-style]');
        if (!b) return;
        state.catalog.style = b.dataset.style;
        state.catalog.limit = CATALOG_PAGE_SIZE;
        if (sfx()) sfx().playTabSwitch();
        renderCatalogGrid();
      });
    }
    if ($('#btnCatOnlyBar')) {
      $('#btnCatOnlyBar').addEventListener('click', () => {
        state.catalog.onlyBar = !state.catalog.onlyBar;
        state.catalog.limit = CATALOG_PAGE_SIZE;
        if (sfx()) sfx().playToggle(state.catalog.onlyBar);
        updateGlobalCounters();
        renderCatalogGrid();
      });
    }
    if ($('#btnToggleFavFilter')) {
      $('#btnToggleFavFilter').addEventListener('click', () => {
        state.catalog.onlyFavs = !state.catalog.onlyFavs;
        state.catalog.limit = CATALOG_PAGE_SIZE;
        if (sfx()) sfx().playToggle(state.catalog.onlyFavs);
        updateGlobalCounters();
        renderCatalogGrid();
      });
    }
    if ($('#btnRandomCatalog')) {
      $('#btnRandomCatalog').addEventListener('click', () => runDrinkRoulette(getFilteredCatalogDrinks()));
    }

    if ($('#btnOpenFilters')) $('#btnOpenFilters').addEventListener('click', openFilterDrawer);
    if ($('#btnCloseFilters')) $('#btnCloseFilters').addEventListener('click', () => closeFilterDrawer());
    if ($('#btnApplyFilters')) $('#btnApplyFilters').addEventListener('click', () => closeFilterDrawer());
    if ($('#catFilterBackdrop')) $('#catFilterBackdrop').addEventListener('click', () => closeFilterDrawer());
    if ($('#btnCatResetFilters')) {
      $('#btnCatResetFilters').addEventListener('click', () => {
        if (sfx()) sfx().playClick();
        resetCatalogFilters();
      });
    }

    if ($('#catExcludeMatrix')) {
      $('#catExcludeMatrix').addEventListener('click', (e) => {
        const b = e.target.closest('[data-exclude]');
        if (!b) return;
        const id = b.dataset.exclude;
        if (state.catalog.excludes.has(id)) state.catalog.excludes.delete(id);
        else state.catalog.excludes.add(id);
        state.catalog.limit = CATALOG_PAGE_SIZE;
        saveStorage('prefs');
        if (sfx()) sfx().playClick();
        syncRangeSlidersUI();
        renderCatalogGrid();
        if (state.view === 'bar') renderBarResultsAndShopping();
      });
    }

    if ($('#catActivePills')) {
      $('#catActivePills').addEventListener('click', (e) => {
        const b = e.target.closest('[data-rm-filter]');
        if (!b) return;
        if (sfx()) sfx().playClick();
        const key = b.dataset.rmFilter;
        const val = b.dataset.rmVal;
        const c = state.catalog;
        if (key === 'ALL') { resetCatalogFilters(); return; }
        if (key === 'style') c.style = 'all';
        else if (key === 'onlyBar') c.onlyBar = false;
        else if (key === 'onlyFavs') c.onlyFavs = false;
        else if (key === 'abv') { c.abvMin = 0; c.abvMax = 70; }
        else if (key === 'rat') { c.ratMin = 0; c.ratMax = 5; }
        else if (key === 'maxIngs') c.maxIngs = 10;
        else if (key === 'maxVol') c.maxVol = 1000;
        else if (key === 'exclude') { c.excludes.delete(val); saveStorage('prefs'); }
        else if (key === 'diff') { c.diff = 'all'; $$('#catDiffChips .mb-chip').forEach((el) => el.classList.toggle('active', el.dataset.diff === 'all')); }
        else if (key === 'base') { c.base = 'all'; $$('#catBaseChips .mb-chip').forEach((el) => el.classList.toggle('active', el.dataset.base === 'all')); }
        else if (key === 'taste') c.tastes.delete(val);
        else if (key === 'country') { c.country = 'all'; if ($('#catCountryFilter')) $('#catCountryFilter').value = 'all'; }
        else if (key === 'method') { c.method = 'all'; if ($('#catMethodFilter')) $('#catMethodFilter').value = 'all'; }
        else if (key === 'glass') {
          c.glass = 'all';
          if ($('#catGlassFilter')) $('#catGlassFilter').value = 'all';
          $$('#catGlassVisualWrap [data-glass-pick]').forEach((el) => el.classList.toggle('active', el.dataset.glassPick === 'all'));
        }
        c.limit = CATALOG_PAGE_SIZE;
        syncRangeSlidersUI();
        updateGlobalCounters();
        renderCatalogGrid();
        if (key === 'exclude' && state.view === 'bar') renderBarResultsAndShopping();
      });
    }

    const onAbvSlide = (isMin) => (e) => {
      const v = parseInt(e.target.value, 10) || 0;
      if (isMin) state.catalog.abvMin = Math.min(v, state.catalog.abvMax);
      else state.catalog.abvMax = Math.max(v, state.catalog.abvMin);
      state.catalog.limit = CATALOG_PAGE_SIZE;
      if (sfx()) sfx().playSliderTick(v / 70);
      syncRangeSlidersUI();
      renderCatalogGrid();
    };
    if ($('#fltAbvMin')) $('#fltAbvMin').addEventListener('input', onAbvSlide(true));
    if ($('#fltAbvMax')) $('#fltAbvMax').addEventListener('input', onAbvSlide(false));

    const onRatSlide = (isMin) => (e) => {
      const v = Math.round((parseFloat(e.target.value) || 0) * 10) / 10;
      if (isMin) state.catalog.ratMin = Math.min(v, state.catalog.ratMax);
      else state.catalog.ratMax = Math.max(v, state.catalog.ratMin);
      state.catalog.limit = CATALOG_PAGE_SIZE;
      if (sfx()) sfx().playSliderTick(v / 5);
      syncRangeSlidersUI();
      renderCatalogGrid();
    };
    if ($('#fltRatMin')) $('#fltRatMin').addEventListener('input', onRatSlide(true));
    if ($('#fltRatMax')) $('#fltRatMax').addEventListener('input', onRatSlide(false));

    if ($('#fltMaxIngs')) {
      $('#fltMaxIngs').addEventListener('input', (e) => {
        state.catalog.maxIngs = parseInt(e.target.value, 10) || 10;
        state.catalog.limit = CATALOG_PAGE_SIZE;
        if (sfx()) sfx().playSliderTick(state.catalog.maxIngs / 10);
        syncRangeSlidersUI();
        renderCatalogGrid();
      });
    }
    if ($('#fltMaxVol')) {
      $('#fltMaxVol').addEventListener('input', (e) => {
        state.catalog.maxVol = parseInt(e.target.value, 10) || 1000;
        state.catalog.limit = CATALOG_PAGE_SIZE;
        if (sfx()) sfx().playSliderTick(state.catalog.maxVol / 1000);
        syncRangeSlidersUI();
        renderCatalogGrid();
      });
    }

    if ($('#catDiffChips')) {
      $('#catDiffChips').addEventListener('click', (e) => {
        const b = e.target.closest('[data-diff]');
        if (!b) return;
        state.catalog.diff = b.dataset.diff;
        state.catalog.limit = CATALOG_PAGE_SIZE;
        if (sfx()) sfx().playClick();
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
        if (sfx()) sfx().playClick();
        $$('#catBaseChips .mb-chip').forEach((el) => el.classList.toggle('active', el.dataset.base === state.catalog.base));
        renderCatalogGrid();
      });
    }
    if ($('#catTasteMatrix')) {
      $('#catTasteMatrix').addEventListener('click', (e) => {
        const b = e.target.closest('[data-taste]');
        if (!b) return;
        const key = b.dataset.taste;
        if (state.catalog.tastes.has(key)) state.catalog.tastes.delete(key);
        else state.catalog.tastes.add(key);
        state.catalog.limit = CATALOG_PAGE_SIZE;
        if (sfx()) sfx().playClick();
        syncRangeSlidersUI();
        renderCatalogGrid();
      });
    }
    if ($('#catGlassVisualWrap')) {
      $('#catGlassVisualWrap').addEventListener('click', (e) => {
        const b = e.target.closest('[data-glass-pick]');
        if (!b) return;
        state.catalog.glass = b.dataset.glassPick;
        state.catalog.limit = CATALOG_PAGE_SIZE;
        if ($('#catGlassFilter')) $('#catGlassFilter').value = state.catalog.glass;
        $$('#catGlassVisualWrap [data-glass-pick]').forEach((el) => el.classList.toggle('active', el.dataset.glassPick === state.catalog.glass));
        if (sfx()) sfx().playGlassSelect();
        renderCatalogGrid();
      });
    }
    ['#catCountryFilter', '#catMethodFilter', '#catGlassFilter'].forEach((sel) => {
      const el = $(sel);
      if (!el) return;
      el.addEventListener('change', () => {
        if (sel === '#catCountryFilter') state.catalog.country = el.value;
        else if (sel === '#catMethodFilter') state.catalog.method = el.value;
        else {
          state.catalog.glass = el.value;
          $$('#catGlassVisualWrap [data-glass-pick]').forEach((b) => b.classList.toggle('active', b.dataset.glassPick === state.catalog.glass));
        }
        state.catalog.limit = CATALOG_PAGE_SIZE;
        if (sfx()) sfx().playClick();
        renderCatalogGrid();
      });
    });

    // Kreator 2.5
    if ($('#btnCrUndo')) $('#btnCrUndo').addEventListener('click', undoCreator);
    if ($('#btnCrClear')) $('#btnCrClear').addEventListener('click', clearCreator);
    if ($('#btnCrShake')) $('#btnCrShake').addEventListener('click', shakeCreatorDrink);
    if ($('#btnCrStir')) $('#btnCrStir').addEventListener('click', stirCreatorDrink);
    if ($('#btnCrSave')) $('#btnCrSave').addEventListener('click', saveCurrentCreatorDrink);
    if ($('#btnCrShare')) {
      $('#btnCrShare').addEventListener('click', () => {
        if (extras()) extras().shareCreatorMix(getCreatorSpec(), '');
      });
    }
    if ($('#btnCrGenTxt')) $('#btnCrGenTxt').addEventListener('click', openTxtGeneratorModal);
    if ($('#btnCrReplay')) {
      $('#btnCrReplay').addEventListener('click', () => {
        if (state.creator.ingredients.length && state.db) window.BarVisualizer.playStepByStep($('#creatorGlassMount'), getCreatorSpec(), state.db);
      });
    }
    if ($('#btnCrSuggest')) {
      $('#btnCrSuggest').addEventListener('click', () => {
        state.creator.showSuggestions = !state.creator.showSuggestions;
        if (sfx()) sfx().playToggle(state.creator.showSuggestions);
        renderCreatorSuggestions();
        if (state.creator.rightTab === 'ingredients') renderCreatorPicker();
      });
    }
    if ($('#crSuggestTray')) {
      $('#crSuggestTray').addEventListener('click', (e) => {
        const b = e.target.closest('[data-cr-suggest-pour]');
        if (!b) return;
        const ml = parseInt(b.dataset.crSuggestMl, 10) || null;
        pourIngredientInCreator(b.dataset.crSuggestPour, ml);
      });
    }
    if ($('#crModeSeg')) {
      $('#crModeSeg').addEventListener('click', (e) => {
        const b = e.target.closest('[data-cr-mode]');
        if (!b) return;
        state.creator.mode = b.dataset.crMode;
        if (sfx()) sfx().playClick();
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
        if (sfx()) sfx().playIce(state.creator.ice);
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
        if (sfx()) sfx().playToggle(state.creator.autoScale);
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
        if (sfx()) sfx().playTabSwitch();
        renderCreatorPicker();
      });
    }
    if ($('#crDoseSeg')) {
      $('#crDoseSeg').addEventListener('click', (e) => {
        const b = e.target.closest('[data-dose]');
        if (!b) return;
        state.creator.dose = b.dataset.dose;
        if (sfx()) sfx().playClick();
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
        if (sfx()) sfx().playClick();
        renderCreatorPicker();
      });
    }
    if ($('#crPickerGrid')) {
      $('#crPickerGrid').addEventListener('click', (e) => {
        const p = e.target.closest('[data-cr-pour]');
        if (p) { pourIngredientInCreator(p.dataset.crPour); return; }
        const g = e.target.closest('[data-cr-garn]');
        if (g) { toggleCreatorGarnish(g.dataset.crGarn); return; }
        const gl = e.target.closest('[data-cr-glass]');
        if (gl) {
          snapshotCreator();
          state.creator.glassId = gl.dataset.crGlass;
          showScaleNotice('');
          if (sfx()) sfx().playGlassSelect();
          renderCreatorVisualStatic();
          renderCreatorMetaAndLists();
          renderCreatorPicker();
        }
      });
    }
    if ($('#crPouredList')) {
      $('#crPouredList').addEventListener('click', (e) => {
        const b = e.target.closest('[data-cr-adj]');
        if (b) adjustCreatorIngredient(Number(b.dataset.crAdj), Number(b.dataset.delta));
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
        const sh = e.target.closest('[data-cr-share-saved]');
        if (sh) {
          const it = state.customDrinks[Number(sh.dataset.crShareSaved)];
          if (it && extras()) extras().shareCreatorMix(it, it.name);
          return;
        }
        const l = e.target.closest('[data-cr-load-saved]');
        if (l) { const it = state.customDrinks[Number(l.dataset.crLoadSaved)]; if (it) loadDrinkIntoCreator(it); return; }
        const d = e.target.closest('[data-cr-del-saved]');
        if (d) {
          state.customDrinks.splice(Number(d.dataset.crDelSaved), 1);
          if (sfx()) sfx().playClick();
          saveStorage('custom');
          rebuildCustomDrinksIndex();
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
        if (sfx()) sfx().playSuccess();
        showToast('Pobrano plik moje-drinki.txt.', 'ok');
      });
    }

    // Mój Barek 2.5
    if ($('#btnBarToggleEditor')) {
      $('#btnBarToggleEditor').addEventListener('click', () => {
        state.bar.collapsed = !state.bar.collapsed;
        if (sfx()) sfx().playClick();
        saveStorage('prefs');
        renderBarInventoryCollapseState();
      });
    }
    if ($('#btnBarPartyMenu')) $('#btnBarPartyMenu').addEventListener('click', openPartyMenuModal);
    if ($('#btnClosePartyModal')) $('#btnClosePartyModal').addEventListener('click', closeAllModals);
    if ($('#btnPmCopy')) $('#btnPmCopy').addEventListener('click', copyPartyMenuText);

    if ($('#barOwnedSummary')) {
      $('#barOwnedSummary').addEventListener('click', (e) => {
        const b = e.target.closest('[data-bar-toggle]');
        if (!b) return;
        state.barOwned.delete(b.dataset.barToggle);
        if (sfx()) sfx().playBottlePlace(false);
        saveStorage('bar');
        updateGlobalCounters();
        renderBarAll();
      });
    }
    if ($('#barPresets')) {
      $('#barPresets').addEventListener('click', (e) => {
        const b = e.target.closest('[data-bar-preset]');
        if (!b || !state.db) return;
        let added = 0;
        (BAR_PRESETS[b.dataset.barPreset] || []).forEach((id) => {
          if (state.db.ingredientMap.has(id) && !state.barOwned.has(id)) { state.barOwned.add(id); added++; }
        });
        if (sfx()) added > 0 ? sfx().playSuccess() : sfx().playClick();
        saveStorage('bar');
        updateGlobalCounters();
        renderBarAll();
        showToast(added > 0 ? `Dodano ${added} składników na półkę.` : 'Wszystkie składniki z tego zestawu są już zaznaczone.', 'ok');
      });
    }
    if ($('#btnBarClear')) {
      $('#btnBarClear').addEventListener('click', () => {
        state.barOwned.clear();
        state.barGarnishes.clear();
        if (sfx()) sfx().playClear();
        saveStorage('bar');
        updateGlobalCounters();
        renderBarAll();
        showToast('Wyczyszczono półkę Mojego Barku.');
      });
    }
    if ($('#btnBarRandomReady')) {
      $('#btnBarRandomReady').addEventListener('click', () => {
        const ready = evaluateBarMatches().ready.map((e) => e.drink);
        runDrinkRoulette(ready);
      });
    }
    if ($('#barSearch')) {
      $('#barSearch').addEventListener('input', (e) => {
        state.bar.search = e.target.value;
        clearTimeout(barSearchTimer);
        barSearchTimer = setTimeout(renderBarPicker, 110);
      });
      $('#barSearch').addEventListener('keydown', (e) => {
        if (e.key !== 'Enter') return;
        const firstTile = $('#barIngGrid [data-bar-toggle], #barIngGrid [data-bar-toggle-garn]');
        if (firstTile) {
          e.preventDefault();
          firstTile.click();
          $('#barSearch').select();
        }
      });
    }
    if ($('#barCatTabs')) {
      $('#barCatTabs').addEventListener('click', (e) => {
        const b = e.target.closest('[data-bar-cat]');
        if (!b) return;
        state.bar.cat = b.dataset.barCat;
        if (sfx()) sfx().playClick();
        renderBarPicker();
      });
    }
    if ($('#barIngGrid')) {
      $('#barIngGrid').addEventListener('click', (e) => {
        const i = e.target.closest('[data-bar-toggle]');
        if (i) {
          const id = i.dataset.barToggle;
          const added = !state.barOwned.has(id);
          if (added) state.barOwned.add(id); else state.barOwned.delete(id);
          if (sfx()) sfx().playBottlePlace(added);
          saveStorage('bar');
          updateGlobalCounters();
          renderBarAll();
          return;
        }
        const g = e.target.closest('[data-bar-toggle-garn]');
        if (g) {
          const id = g.dataset.barToggleGarn;
          const added = !state.barGarnishes.has(id);
          if (added) state.barGarnishes.add(id); else state.barGarnishes.delete(id);
          if (sfx()) added ? sfx().playGarnish(id) : sfx().playClick();
          saveStorage('bar');
          updateGlobalCounters();
          renderBarAll();
        }
      });
    }
    if ($('#barShopFilterSeg')) {
      $('#barShopFilterSeg').addEventListener('click', (e) => {
        const b = e.target.closest('[data-shop-flt]');
        if (!b) return;
        state.bar.shopFilter = b.dataset.shopFlt;
        if (sfx()) sfx().playClick();
        renderBarResultsAndShopping();
      });
    }
    if ($('#barShoppingList')) {
      $('#barShoppingList').addEventListener('click', (e) => {
        const b = e.target.closest('[data-shop-add]');
        if (!b || !state.db) return;
        const id = b.dataset.shopAdd;
        state.barOwned.add(id);
        if (sfx()) sfx().playBottlePlace(true);
        saveStorage('bar');
        updateGlobalCounters();
        renderBarAll();
        const def = state.db.ingredientMap.get(id);
        showToast(`Dodano „${def ? def.name : id}” na półkę Mojego Barku.`, 'ok');
      });
    }
    if ($('#barIgnoreGarnish')) {
      $('#barIgnoreGarnish').addEventListener('change', (e) => {
        state.bar.ignoreGarnish = e.target.checked;
        if (sfx()) sfx().playToggle(state.bar.ignoreGarnish);
        saveStorage('prefs');
        renderBarResultsAndShopping();
      });
    }
    if ($('#barUseSubs')) {
      $('#barUseSubs').addEventListener('change', (e) => {
        state.bar.useSubs = e.target.checked;
        if (sfx()) sfx().playToggle(state.bar.useSubs);
        saveStorage('prefs');
        renderBarResultsAndShopping();
      });
    }
    if ($('#barResTabs')) {
      $('#barResTabs').addEventListener('click', (e) => {
        const b = e.target.closest('[data-bar-res]');
        if (!b) return;
        state.bar.resTab = b.dataset.barRes;
        if (sfx()) sfx().playTabSwitch();
        renderBarResultsAndShopping();
      });
    }
    if ($('#barResultSort')) {
      $('#barResultSort').addEventListener('change', (e) => {
        state.bar.sort = e.target.value;
        if (sfx()) sfx().playClick();
        renderBarResultsAndShopping();
      });
    }

    // Modale + Akcje 2.5 (Share, VS, Koszyk Imprezowy, + Mam)
    if ($('#btnCloseDrinkModal')) $('#btnCloseDrinkModal').addEventListener('click', closeAllModals);
    if ($('#btnCloseTxtModal')) $('#btnCloseTxtModal').addEventListener('click', closeAllModals);
    if ($('#btnCloseOfflineModal')) $('#btnCloseOfflineModal').addEventListener('click', closeAllModals);
    if ($('#btnDmPrev')) $('#btnDmPrev').addEventListener('click', () => stepDrinkModal(-1));
    if ($('#btnDmNext')) $('#btnDmNext').addEventListener('click', () => stepDrinkModal(1));
    $$('.mb-modal-backdrop').forEach((bd) => bd.addEventListener('click', (e) => { if (e.target === bd) closeAllModals(); }));

    if ($('#btnDmShare')) {
      $('#btnDmShare').addEventListener('click', () => {
        if (state.modal.drink && extras()) extras().shareDrink(state.modal.drink);
      });
    }
    if ($('#btnDmCompare')) {
      $('#btnDmCompare').addEventListener('click', () => {
        if (state.modal.drink && extras()) {
          extras().toggleCompare(state.modal.drink.id);
          renderDrinkModal();
        }
      });
    }
    if ($('#btnDmAddCart')) {
      $('#btnDmAddCart').addEventListener('click', () => {
        if (!state.modal.drink || !extras()) return;
        const qty = state.modal.portion === 'pitcher' ? 4 : Math.max(1, parseInt(state.modal.portion, 10) || 1);
        extras().addToCart(state.modal.drink.id, qty);
      });
    }

    if ($('#dmIngList')) {
      $('#dmIngList').addEventListener('click', (e) => {
        const btn = e.target.closest('[data-dm-add-bar]');
        if (!btn || !state.db) return;
        const id = btn.dataset.dmAddBar;
        state.barOwned.add(id);
        if (sfx()) sfx().playBottlePlace(true);
        saveStorage('bar');
        updateGlobalCounters();
        renderDrinkModal();
        if (state.view === 'bar') renderBarAll();
        else if (state.view === 'catalog') renderCatalogGrid();
        const def = state.db.ingredientMap.get(id);
        showToast(`Dodano „${def ? def.name : id}” do Mojego Barku.`, 'ok');
      });
    }

    if ($('#btnDmToggleLayers')) {
      $('#btnDmToggleLayers').addEventListener('click', () => {
        state.modal.showLayers = !state.modal.showLayers;
        if (sfx()) sfx().playClick();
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
        if (sfx()) sfx().playClick();
        renderDrinkModal();
      });
    }
    if ($('#btnDmFav')) {
      $('#btnDmFav').addEventListener('click', () => {
        const d = state.modal.drink;
        if (!d) return;
        const added = !state.favorites.has(d.id);
        if (added) state.favorites.add(d.id); else state.favorites.delete(d.id);
        if (sfx()) sfx().playFav(added);
        saveStorage('favs');
        updateGlobalCounters();
        renderDrinkModal();
        if (state.view === 'catalog') renderCatalogGrid();
      });
    }
    if ($('#btnDmLoadCreator')) $('#btnDmLoadCreator').addEventListener('click', () => { if (state.modal.drink) loadDrinkIntoCreator(state.modal.drink); });
    if ($('#btnDmCopyMissing')) {
      $('#btnDmCopyMissing').addEventListener('click', () => {
        const d = state.modal.drink;
        if (!d || !state.db) return;
        const mult = getPortionMultiplier(d);
        const missing = d.ingredients
          .filter((r) => !hasIngredientInBar(r.id))
          .map((r) => `- ${(state.db.ingredientMap.get(r.id) || { name: r.id }).name} (${Math.round(r.ml * mult)} ml)`);
        if (!missing.length) {
          if (sfx()) sfx().playSuccess();
          showToast('Masz już wszystkie składniki tego drinka w Moim Barku!', 'ok');
          return;
        }
        copyToClipboard(`Lista zakupów na ${d.name}:\n${missing.join('\n')}`, 'Skopiowano listę brakujących składników.');
      });
    }

    // Generator .TXT
    ['#tgName', '#tgCountry', '#tgDiff', '#tgMethod', '#tgTags', '#tgInstructions'].forEach((sel) => {
      const el = $(sel);
      if (el) { el.addEventListener('input', refreshTxtGeneratorOutput); el.addEventListener('change', refreshTxtGeneratorOutput); }
    });
    if ($('#btnTgCopy')) $('#btnTgCopy').addEventListener('click', () => copyToClipboard($('#tgOutput') ? $('#tgOutput').value : '', 'Skopiowano gotową linijkę do biblioteka.txt.'));
    if ($('#btnTgAddSession')) {
      $('#btnTgAddSession').addEventListener('click', () => {
        const line = $('#tgOutput') ? $('#tgOutput').value : '';
        if (!line || !state.db) return;
        const parsed = window.BarParser.parseSingleDrinkLine(line, state.db);
        if (!parsed) { showToast('Nie udało się odczytać wygenerowanego wpisu.', 'error'); return; }
        parsed.id = `${parsed.id}_sesja_${Date.now().toString(36)}`;
        state.db.drinks.unshift(parsed);
        state.db.drinkMap.set(parsed.id, parsed);
        state.db.stats.drinks = state.db.drinks.length;
        applyJokeModeToApp();
        closeAllModals();
        switchView('catalog');
        if (sfx()) sfx().playSuccess();
        showToast(`Dodano „${parsed.name}” do Katalogu w tej sesji.`, 'ok');
      });
    }

    // Wczytywanie pliku .TXT offline
    if ($('#btnOfflinePick') && $('#offlineFileInput')) {
      $('#btnOfflinePick').addEventListener('click', () => $('#offlineFileInput').click());
      $('#offlineFileInput').addEventListener('change', (e) => {
        const file = e.target.files && e.target.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = () => {
          try {
            const db = window.BarParser.parseLibraryText(String(reader.result || ''));
            if (!db.drinks.length && !db.ingredients.length) { showToast('Plik nie zawiera sekcji [SKLADNIKI] ani [DRINKI].', 'error'); return; }
            closeAllModals();
            if (sfx()) sfx().playSuccess();
            applyLoadedDatabase(db, file.name);
          } catch (err) { showToast(`Błąd parsowania pliku: ${err.message}`, 'error'); }
        };
        reader.readAsText(file, 'utf-8');
        e.target.value = '';
      });
    }

    // Skróty klawiszowe na PC (/, Ctrl+K, R, ←/→, Esc)
    document.addEventListener('keydown', (e) => {
      const tag = e.target && e.target.tagName ? e.target.tagName.toLowerCase() : '';
      const isTyping = tag === 'input' || tag === 'textarea' || tag === 'select' || (e.target && e.target.isContentEditable);

      if (e.key === 'Escape') {
        const rulesBd = document.getElementById('mbRulesBackdrop');
        if (rulesBd && rulesBd.classList.contains('open') && state.rulesAccepted) {
          rulesBd.classList.remove('open');
          return;
        }
        if ($('.mb-modal-backdrop.open')) {
          closeAllModals();
          return;
        }
        if (extras() && extras().isOverlayOpen()) {
          extras().closeFullscreenMenuCard();
          return;
        }
        closeSettingsPopover();
        closeFilterDrawer();
        return;
      }

      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        closeAllModals();
        closeFilterDrawer(true);
        switchView('catalog', true);
        if ($('#catSearch')) { $('#catSearch').focus(); $('#catSearch').select(); }
        return;
      }

      const drinkModalOpen = $('#drinkModal') && $('#drinkModal').classList.contains('open');
      if (drinkModalOpen && !isTyping) {
        if (e.key === 'ArrowLeft') { e.preventDefault(); stepDrinkModal(-1); return; }
        if (e.key === 'ArrowRight') { e.preventDefault(); stepDrinkModal(1); return; }
      }

      if (isTyping || e.ctrlKey || e.metaKey || e.altKey) return;

      if (e.key === '/' && !drinkModalOpen) {
        e.preventDefault();
        closeFilterDrawer(true);
        switchView('catalog', true);
        if ($('#catSearch')) { $('#catSearch').focus(); $('#catSearch').select(); }
        return;
      }

      if (e.key.toLowerCase() === 'r' && !drinkModalOpen && !$('#catFilterDrawer').classList.contains('open')) {
        if (state.view === 'catalog') {
          e.preventDefault();
          runDrinkRoulette(getFilteredCatalogDrinks());
        } else if (state.view === 'bar') {
          const ready = evaluateBarMatches().ready.map((x) => x.drink);
          if (ready.length) {
            e.preventDefault();
            runDrinkRoulette(ready);
          }
        }
      }
    });

    window.addEventListener('resize', () => {
      requestAnimationFrame(updateTopNavIndicator);
    }, { passive: true });
  }

  // --- MOSTEK HOST-API DLA MODUŁU extras.js ---
  function initExtrasBridge() {
    if (!extras() || typeof extras().init !== 'function') return;
    extras().init({
      showToast,
      copyToClipboard,
      downloadTextFile,
      getDb: () => state.db,
      getState: () => state,
      findDrinkById,
      openDrinkModal: (id) => openDrinkModal(id),
      loadSharedMixInCreator: (spec) => loadDrinkIntoCreator(spec, true),
      hasIngredientInBar,
      getDrinkRating: (drink) => getDrinkRating(drink, state.db),
      closeSettingsPopover,
      closeAllModals,
      evaluateBarMatches,
      syncThemeFromExternal: (enabled) => {
        state.themeSync = Boolean(enabled);
        saveStorage('prefs');
        applyBarThemeSync(false, true);
      },
      refreshAfterBackupImport: () => {
        saveStorage('all');
        applyReduceMotion();
        ensureFooterControls();
        rebuildCustomDrinksIndex();
        populateCatalogFilters();
        updateGlobalCounters();
        renderCatalogGrid();
        if (state.view === 'creator') renderCreatorAll();
        if (state.view === 'bar') renderBarAll();
        closeSettingsPopover();
      }
    });
  }

  // =========================================================================
  // INICJALIZACJA APLIKACJI 2.5
  // =========================================================================
  function init() {
    injectDynamicStyles();
    loadStorage();
    applyReduceMotion();
    syncSoundUI();
    ensureFooterControls();
    applyBarThemeSync(false);
    bindEvents();
    initExtrasBridge();
    updateGlobalCounters();
    syncRangeSlidersUI();
    bootLibrary();

    window.addEventListener('load', () => {
      setTimeout(() => {
        applyBarThemeSync(false, true);
        updateTopNavIndicator();
      }, 70);
    }, { once: true });

    if (!state.rulesAccepted) openRulesModal(1);
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, { once: true });
  else init();

  window.MecepyBar = Object.freeze({
    getState: () => state,
    switchView,
    openDrinkModal,
    openRulesModal,
    openFilterDrawer,
    closeFilterDrawer,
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
