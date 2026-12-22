/* ==========================================================================
   MECEPY BAR 2.5 — Dekoder pliku biblioteka.txt (2-przebiegowy, Aliasy,
   Deduplikacja, Poprawione Bazy, Czarna Lista Alergenów i Diagnostyka)
   Eksport globalny: window.BarParser
   ========================================================================== */
(function () {
  'use strict';

  const DIFF_META = Object.freeze({
    1: { level: 1, label: 'Banalny',   color: '#34d399' },
    2: { level: 2, label: 'Łatwy',     color: '#38bdf8' },
    3: { level: 3, label: 'Średni',    color: '#fbbf24' },
    4: { level: 4, label: 'Barmański', color: '#f43f5e' }
  });

  const CATEGORY_META = Object.freeze({
    alkohol:  { id: 'alkohol',  label: 'Alkohole bazowe',        color: '#f59e0b', order: 1 },
    likier:   { id: 'likier',   label: 'Likiery i bittery',      color: '#a78bfa', order: 2 },
    sok:      { id: 'sok',      label: 'Soki, kawa i nabiał',    color: '#fb923c', order: 3 },
    gazowane: { id: 'gazowane', label: 'Gazowane i miksery',     color: '#38bdf8', order: 4 },
    syrop:    { id: 'syrop',    label: 'Syropy i słodziki',      color: '#f43f5e', order: 5 },
    dodatek:  { id: 'dodatek',  label: 'Dodatki i przyprawy',    color: '#34d399', order: 6 }
  });

  const METHOD_LABELS = Object.freeze({
    budowany:  'Budowany w szklance',
    mieszany:  'Mieszany łyżką',
    shaker:    'Wstrząsany (Shaker)',
    warstwowy: 'Warstwowy',
    blender:   'Blendowany (Frozen)',
    na_cieplo: 'Na ciepło'
  });

  const ICE_LABELS = Object.freeze({
    none:     'Bez lodu',
    cubes:    'Kostki lodu',
    big_cube: 'Duża bryła lodu',
    crushed:  'Lód kruszony',
    frozen:   'Lód blendowany'
  });

  const MODE_LABELS = Object.freeze({
    mixed:    'Wymieszany',
    layered:  'Warstwowy',
    gradient: 'Gradient',
    float:    'Warstwa na wierzchu',
    hot:      'Gorący (z parą)'
  });

  const DILUTION_BY_METHOD = Object.freeze({
    warstwowy: 1.00,
    na_cieplo: 1.00,
    budowany:  1.10,
    mieszany:  1.18,
    shaker:    1.24,
    blender:   1.32
  });

  // Aliasy naprawiające skrócone ID i literówki w biblioteka.txt (składniki + zamienniki)
  const ID_ALIASES = Object.freeze({
    jager:               'jagermeister',
    whisky:              'whisky_szkocka',
    whiskey:             'bourbon',
    koniak:              'brandy',
    wermut_slodki:       'wermut_czerwony',
    wermut_bialy:        'wermut_bianco',
    mleko_owsiany_pl:    'napoj_owsiany_pl',
    somersby:            'somersby_jablko',
    hardmade:            'hardmade_brzoskwinia',
    perla:               'perla_export',
    puree_brzoskwinia:   'sok_brzoskwinia',
    vodka:               'wodka',
    syrop_cukrowy:       'syrop_cukr'
  });

  // 8 grup wykluczeń dla Czarnej listy (alergeny i silnie polaryzujące smaki)
  const EXCLUDE_GROUPS = Object.freeze([
    { id: 'dairy',   label: 'Nabiał / Mleko',       color: '#fde68a', re: /(mleko(?!_kokos)|smietan|baileys|advocaat|kefir|jogurt|krowka|likier[_\s]?kremow|yakult|maslank|whipped_cream)/i },
    { id: 'egg',     label: 'Białko / Jajka',       color: '#f8fafc', re: /(bialko|advocaat|jajk)/i },
    { id: 'coconut', label: 'Kokos',                color: '#d6d3d1', re: /(kokos|malibu|coconut)/i },
    { id: 'coffee',  label: 'Kawa / Kofeina',       color: '#b45309', re: /(kawa|espresso|cold[_\s]?brew|kahlua|energetyk|club[_\s]?mate|karmi|cola)/i },
    { id: 'anise',   label: 'Anyż / Gorzkie zioła', color: '#a78bfa', re: /(absynt|sambuca|ouzo|arak|salmiakki|jager|fernet|unicum|balsam[_\s]?ryski|malort|becherovka|chartreuse|star_anise|anyz|piolun)/i },
    { id: 'spicy',   label: 'Ostre / Chili / Imbir', color: '#ef4444', re: /(tabasco|sriracha|chili|jalapeno|pieprz|ginger|imbir|fireball)/i },
    { id: 'beer',    label: 'Piwo / Cydr',          color: '#eab308', re: /(piwo|lager|pils|weizen|witbier|stout|porter|ipa|apa|radler|tyskie|zubr[_\s]?piwo|heineken|harnas|perla|guinness|somersby|desperados|captain[_\s]?jack|hero[_\s]?zabka|hardmade|garage|cydr|karmi)/i },
    { id: 'nuts',    label: 'Orzechy / Migdały',    color: '#d97706', re: /(amaretto|frangelico|orgeat|orzech|pistacj|walnut|migdal)/i },
    { id: 'savory',  label: 'Pomidor / Warzywne',   color: '#dc2626', re: /(pomidor|clamato|burak|barszcz|marchew|ogork|kapust|rosol|maggi|worcestershire|seler|celery|oliwk|cebula|boczek|kabanos|parowk|sledz|majonez)/i }
  ]);

  // --- NARZĘDZIA TEKSTOWE I KOLORYSTYCZNE ---
  function normalizeText(str) {
    return String(str || '')
      .toLowerCase()
      .replace(/ł/g, 'l')
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .trim();
  }

  function slugify(str) {
    return normalizeText(str)
      .replace(/[^a-z0-9]+/g, '_')
      .replace(/^_+|_+$/g, '') || 'drink';
  }

  function cleanHex(hex, fallback = '#38bdf8') {
    const raw = String(hex || '').trim();
    if (/^#[0-9a-fA-F]{6}$/.test(raw)) return raw.toLowerCase();
    if (/^#[0-9a-fA-F]{3}$/.test(raw)) {
      return ('#' + raw[1] + raw[1] + raw[2] + raw[2] + raw[3] + raw[3]).toLowerCase();
    }
    return fallback;
  }

  function hexToRgb(hex) {
    const h = cleanHex(hex, '#38bdf8').slice(1);
    return {
      r: parseInt(h.slice(0, 2), 16),
      g: parseInt(h.slice(2, 4), 16),
      b: parseInt(h.slice(4, 6), 16)
    };
  }

  function rgbToHex(r, g, b) {
    const c = (n) => Math.max(0, Math.min(255, Math.round(n))).toString(16).padStart(2, '0');
    return '#' + c(r) + c(g) + c(b);
  }

  function parseList(raw) {
    const txt = String(raw || '').trim();
    if (!txt || txt === '-' || txt === 'brak') return [];
    return txt.split(',').map((s) => s.trim()).filter(Boolean);
  }

  function parseOptions(raw) {
    const out = {};
    const parts = parseList(raw);
    parts.forEach((p) => {
      const idx = p.indexOf('=');
      if (idx <= 0) return;
      const k = p.slice(0, idx).trim().toLowerCase();
      const v = p.slice(idx + 1).trim();
      if (k) out[k] = v;
    });
    return out;
  }

  function normalizeCategory(raw) {
    const n = normalizeText(raw);
    if (n.startsWith('alk')) return 'alkohol';
    if (n.startsWith('lik') || n.startsWith('werm') || n.startsWith('bit')) return 'likier';
    if (n.startsWith('sok') || n.startsWith('kaw') || n.startsWith('nab') || n.startsWith('mle')) return 'sok';
    if (n.startsWith('gaz') || n.startsWith('mik') || n.startsWith('nap')) return 'gazowane';
    if (n.startsWith('syr') || n.startsWith('slo') || n.startsWith('cuk')) return 'syrop';
    return 'dodatek';
  }

  function resolveIngredientId(rawId, ingredientMap) {
    const clean = String(rawId || '').trim().toLowerCase();
    if (!clean) return '';
    if (ingredientMap && ingredientMap.has(clean)) return clean;
    const mapped = ID_ALIASES[clean];
    if (mapped && (!ingredientMap || ingredientMap.has(mapped))) return mapped;
    return mapped || clean;
  }

  // Wykrywanie wykluczeń (Czarna lista alergenów/smaków) dla pojedynczego składnika lub drinka
  function detectIngredientExclusions(ing) {
    if (!ing) return [];
    const blob = normalizeText(`${ing.id || ''} ${ing.name || ''} ${(ing.flags || []).join(' ')}`);
    const out = [];
    for (let i = 0; i < EXCLUDE_GROUPS.length; i++) {
      if (EXCLUDE_GROUPS[i].re.test(blob)) out.push(EXCLUDE_GROUPS[i].id);
    }
    return out;
  }

  function detectDrinkExclusions(spec, db) {
    const set = new Set();
    const ings = Array.isArray(spec.ingredients) ? spec.ingredients : [];
    for (let i = 0; i < ings.length; i++) {
      const def = (db && db.ingredientMap ? db.ingredientMap.get(ings[i].id) : null) || { id: ings[i].id };
      const list = Array.isArray(def.exclusions) ? def.exclusions : detectIngredientExclusions(def);
      for (let j = 0; j < list.length; j++) set.add(list[j]);
    }
    const garns = Array.isArray(spec.garnishes) ? spec.garnishes : [];
    for (let i = 0; i < garns.length; i++) {
      const gDef = (db && db.garnishMap ? db.garnishMap.get(garns[i]) : null) || { id: garns[i] };
      const gBlob = normalizeText(`${gDef.id || ''} ${gDef.name || ''}`);
      for (let j = 0; j < EXCLUDE_GROUPS.length; j++) {
        if (EXCLUDE_GROUPS[j].re.test(gBlob)) set.add(EXCLUDE_GROUPS[j].id);
      }
    }
    return Array.from(set);
  }

  // Poprawiona klasyfikacja głównej bazy alkoholowej (w tym polskie piwa i nalewki)
  function detectSpiritBase(ingredients, ingredientMap, isZero) {
    if (isZero) return { id: 'zero', label: 'Bezalkoholowe 0%' };

    let topSpirit = null;
    let topWeight = -1;

    for (let i = 0; i < ingredients.length; i++) {
      const row = ingredients[i];
      const ing = ingredientMap.get(row.id);
      if (!ing || ing.abv <= 0) continue;
      // Piwa i wina mają duże objętości i niższy ABV — dajemy im uczciwą wagę bazową
      const catBoost = ing.category === 'alkohol' ? 1.85 : 1.0;
      const abvFactor = Math.max(0.28, ing.abv / 38);
      const weight = row.ml * catBoost * abvFactor;
      if (weight > topWeight) {
        topWeight = weight;
        topSpirit = ing;
      }
    }

    if (!topSpirit) return { id: 'zero', label: 'Bezalkoholowe 0%' };

    const key = normalizeText(`${topSpirit.id} ${topSpirit.name}`);

    if (/(piwo|lager|pils|weizen|witbier|stout|porter|ipa|apa|radler|tyskie|zubr_piwo|heineken|harnas|perla|guinness|somersby|desperados|captain_jack|hero_zabka|hardmade|garage|cydr|sake|soju)/.test(key)) {
      return { id: 'piwo_azja', label: 'Piwo / Cydr / Azja' };
    }
    if (/(wodk|vodka|zubrowk|soplic|krupnik|zoladkow|wisniowk|cytrynowk|pigwowk|orzechowk|samogon|bimber|spirytus|starka|jarzebiak|slivovitz|brennivin|aquavit|baijiu)/.test(key)) {
      return { id: 'wodka', label: 'Wódka / Nalewki' };
    }
    if (/(^|\b|_)(gin|genever|lonkero)/.test(key)) {
      return { id: 'gin', label: 'Gin' };
    }
    if (/(rum|cachac|malibu|stroh|batavia_arrack)/.test(key)) {
      return { id: 'rum', label: 'Rum / Cachaça' };
    }
    if (/(tequil|mezcal)/.test(key)) {
      return { id: 'tequila', label: 'Tequila / Mezcal' };
    }
    if (/(whisk|bourbon|scotch|zytnia|fireball)/.test(key)) {
      return { id: 'whisky', label: 'Whisky / Bourbon' };
    }
    if (/(brandy|koniak|cognac|winiak|pisco|calvados|grappa|chacha|rakija)/.test(key)) {
      return { id: 'brandy', label: 'Brandy / Koniak' };
    }
    if (/(prosecco|szampan|wino|cava|sowieckoje|port_|sherry_|miod_pitny|taniewino)/.test(key)) {
      return { id: 'wino', label: 'Wino / Prosecco' };
    }
    return { id: 'likiery', label: 'Likiery / Aperitivo' };
  }

  // --- OBLICZENIA FIZYCZNE, KOLORU I MOCY ---
  function getIceDisplacementMl(iceType, glassCapacity) {
    const cap = Math.max(50, Number(glassCapacity) || 260);
    if (iceType === 'none') return 0;
    if (iceType === 'big_cube') return Math.min(75, Math.round(cap * 0.24));
    if (iceType === 'cubes') return Math.min(115, Math.round(cap * 0.28));
    if (iceType === 'crushed') return Math.min(145, Math.round(cap * 0.36));
    if (iceType === 'frozen') return Math.min(130, Math.round(cap * 0.30));
    return 0;
  }

  function calculateMetrics(spec, db) {
    const ingredientMap = db && db.ingredientMap ? db.ingredientMap : new Map();
    const glassMap = db && db.glassMap ? db.glassMap : new Map();
    const items = Array.isArray(spec.ingredients) ? spec.ingredients : [];
    const options = spec.options || {};
    const method = spec.method || 'budowany';
    const ice = spec.ice || 'cubes';
    const glass = glassMap.get(spec.glassId) || (db && db.glasses && db.glasses[0]) || {
      id: 'rocks', name: 'Szklanka Rocks', capacity: 260, svgType: 'rocks', accent: '#38bdf8', autoScale: true
    };

    let liquidMl = 0;
    let pureAlcoholMl = 0;
    let sumR = 0;
    let sumG = 0;
    let sumB = 0;
    let colorWeight = 0;
    let opacityWeighted = 0;

    let hasFizz = false;
    let hasFoam = false;
    let isCreamy = false;
    let isHot = spec.mode === 'hot' || method === 'na_cieplo';

    const layers = [];

    items.forEach((entry) => {
      const ml = Math.max(0, Number(entry.ml) || 0);
      if (ml <= 0) return;
      const resolvedId = resolveIngredientId(entry.id, ingredientMap);
      const ing = ingredientMap.get(resolvedId) || {
        id: resolvedId,
        name: resolvedId.replace(/_/g, ' '),
        category: 'dodatek',
        color: '#94a3b8',
        opacity: 0.55,
        abv: 0,
        density: 1.0,
        flags: []
      };

      liquidMl += ml;
      pureAlcoholMl += ml * (ing.abv / 100);

      const rgb = hexToRgb(ing.color);
      const w = ml * Math.pow(Math.max(0.08, ing.opacity), 1.35);
      sumR += rgb.r * w;
      sumG += rgb.g * w;
      sumB += rgb.b * w;
      colorWeight += w;
      opacityWeighted += ing.opacity * ml;

      if (ing.flags.includes('gaz')) hasFizz = true;
      if (ing.flags.includes('piana') || ing.flags.includes('kawa')) hasFoam = true;
      if (ing.flags.includes('krem')) isCreamy = true;
      if (ing.flags.includes('hot')) isHot = true;

      layers.push({
        id: ing.id,
        name: ing.name,
        category: ing.category,
        ml,
        color: ing.color,
        opacity: ing.opacity,
        abv: ing.abv,
        density: ing.density
      });
    });

    const totalSafe = Math.max(1, liquidMl);
    layers.forEach((l) => {
      l.ratio = l.ml / totalSafe;
    });

    const dilution = ice === 'none' && method === 'budowany'
      ? 1.0
      : (DILUTION_BY_METHOD[method] || 1.12);

    let abv = liquidMl > 0 ? (pureAlcoholMl / (liquidMl * dilution)) * 100 : 0;
    if (options.abv !== undefined && Number.isFinite(Number(options.abv))) {
      abv = Math.max(0, Math.min(95, Number(options.abv)));
    }
    abv = Math.round(abv * 10) / 10;

    let mixedHex = '#38bdf8';
    if (options.kolor) {
      mixedHex = cleanHex(options.kolor, '#38bdf8');
    } else if (colorWeight > 0) {
      mixedHex = rgbToHex(sumR / colorWeight, sumG / colorWeight, sumB / colorWeight);
    }

    const avgOpacity = liquidMl > 0
      ? Math.max(0.28, Math.min(0.96, opacityWeighted / liquidMl + (isCreamy ? 0.16 : 0.12)))
      : 0.45;

    const tagsArr = Array.isArray(spec.tags) ? spec.tags : [];
    const isZero = abv === 0 || tagsArr.includes('0%');
    const resolvedItems = items.map((i) => ({ id: resolveIngredientId(i.id, ingredientMap), ml: i.ml }));
    const base = detectSpiritBase(resolvedItems, ingredientMap, isZero);

    const iceDisp = liquidMl > 0 ? getIceDisplacementMl(ice, glass.capacity) : 0;
    const effectiveMl = liquidMl + iceDisp;
    const fillRatio = glass.capacity > 0 ? Math.min(1, effectiveMl / glass.capacity) : 0;

    return {
      liquidMl: Math.round(liquidMl),
      iceDisplacementMl: iceDisp,
      effectiveMl: Math.round(effectiveMl),
      capacityMl: glass.capacity,
      fillRatio,
      overflow: effectiveMl > glass.capacity,
      abv,
      isZero,
      baseId: base.id,
      baseLabel: base.label,
      mixedColor: mixedHex,
      mixedOpacity: avgOpacity,
      hasFizz,
      hasFoam,
      isCreamy,
      isHot,
      layers
    };
  }

  // --- AUTOMATYCZNE POWIĘKSZANIE SZKŁA W KREATORZE ---
  function findAutoScaledGlass(db, currentGlassId, totalLiquidMl, iceType) {
    if (!db || !Array.isArray(db.glasses) || !db.glasses.length) {
      return { changed: false, overflow: false, glass: null };
    }

    const current = db.glassMap.get(currentGlassId) || db.glasses[0];
    const currentDisp = totalLiquidMl > 0 ? getIceDisplacementMl(iceType, current.capacity) : 0;
    const currentEffective = totalLiquidMl + currentDisp;

    if (currentEffective <= current.capacity) {
      return { changed: false, overflow: false, glass: current };
    }

    const ladder = db.glasses
      .filter((g) => g.autoScale)
      .sort((a, b) => a.capacity - b.capacity);

    if (!ladder.length) {
      return { changed: false, overflow: true, glass: current };
    }

    for (let i = 0; i < ladder.length; i++) {
      const candidate = ladder[i];
      if (candidate.capacity <= current.capacity) continue;
      const candDisp = getIceDisplacementMl(iceType, candidate.capacity);
      if (totalLiquidMl + candDisp <= candidate.capacity) {
        return { changed: candidate.id !== current.id, overflow: false, glass: candidate };
      }
    }

    const maxGlass = ladder[ladder.length - 1];
    const maxDisp = getIceDisplacementMl(iceType, maxGlass.capacity);
    const stillOverflow = (totalLiquidMl + maxDisp) > maxGlass.capacity;
    return {
      changed: maxGlass.id !== current.id,
      overflow: stillOverflow,
      glass: maxGlass
    };
  }

  // --- PARSOWANIE POJEDYNCZEJ LINII [DRINKI] ---
  function parseDrinkParts(parts, db, warnings, lineNo) {
    const name = parts[0];
    const country = parts[1] || 'Świat';
    const diffRaw = Math.max(1, Math.min(4, parseInt(parts[2], 10) || 2));
    const glassId = (parts[3] || 'rocks').trim().toLowerCase();
    const method = (parts[4] || 'budowany').trim().toLowerCase();
    const ice = (parts[5] || 'cubes').trim().toLowerCase();
    const mode = (parts[6] || 'mixed').trim().toLowerCase();

    const ingRaw = parseList(parts[7]);
    const ingredients = [];

    ingRaw.forEach((token) => {
      const sep = token.indexOf(':');
      let rawId = token;
      let ml = 30;
      if (sep > 0) {
        rawId = token.slice(0, sep).trim().toLowerCase();
        const parsedMl = Number(token.slice(sep + 1).trim().replace(',', '.'));
        ml = Number.isFinite(parsedMl) && parsedMl > 0 ? parsedMl : 15;
      } else {
        rawId = token.trim().toLowerCase();
      }
      if (!rawId) return;

      const id = resolveIngredientId(rawId, db.ingredientMap);
      if (id !== rawId && db.diagnostics) {
        db.diagnostics.aliasesResolved.push({ lineNo, from: rawId, to: id, context: name });
      }

      if (!db.ingredientMap.has(id)) {
        const fallback = {
          id,
          name: id.replace(/_/g, ' ').replace(/^\w/, (c) => c.toUpperCase()),
          nameNorm: normalizeText(id.replace(/_/g, ' ')),
          category: 'dodatek',
          catMeta: CATEGORY_META.dodatek,
          color: '#94a3b8',
          opacity: 0.65,
          abv: 0,
          density: 1.0,
          flags: [],
          substitutes: [],
          desc: 'Składnik dodany automatycznie z przepisu.',
          isFallback: true
        };
        fallback.exclusions = detectIngredientExclusions(fallback);
        db.ingredients.push(fallback);
        db.ingredientMap.set(id, fallback);
        if (db.diagnostics) db.diagnostics.fallbackIngredients.push({ lineNo, id, drinkName: name });
        if (warnings) warnings.push(`Linia ${lineNo}: brak składnika "${id}" w [SKLADNIKI] — użyto domyślnego.`);
      }

      ingredients.push({ id, ml });
    });

    const garnishes = parseList(parts[8]).map((g) => g.toLowerCase());
    garnishes.forEach((gid) => {
      if (!db.garnishMap.has(gid)) {
        const fg = {
          id: gid,
          name: gid.replace(/_/g, ' '),
          nameNorm: normalizeText(gid.replace(/_/g, ' ')),
          subgroup: 'akcesoria',
          svgType: gid,
          color: '#34d399',
          color2: '#ffffff',
          desc: 'Dodatek dekoracyjny.'
        };
        db.garnishes.push(fg);
        db.garnishMap.set(gid, fg);
      }
    });

    const tags = parseList(parts[9]).map((t) => normalizeText(t));
    const instructions = (parts[10] || 'Połącz wszystkie składniki według metody przygotowania i podaj w schłodzonym szkle.').trim();
    const options = parseOptions(parts[11] || '');

    const glassDef = db.glassMap.get(glassId) || db.glasses[0] || {
      id: 'rocks', name: 'Rocks', capacity: 260, svgType: 'rocks', accent: '#38bdf8', autoScale: true
    };

    const baseObj = {
      id: slugify(name),
      name,
      country,
      countryNorm: normalizeText(country),
      difficulty: diffRaw,
      diffMeta: DIFF_META[diffRaw],
      glassId: glassDef.id,
      glassName: glassDef.name,
      method,
      methodLabel: METHOD_LABELS[method] || method,
      ice,
      iceLabel: ICE_LABELS[ice] || ice,
      mode,
      modeLabel: MODE_LABELS[mode] || mode,
      ingredients,
      garnishes,
      tags,
      instructions,
      options
    };

    const metrics = calculateMetrics(baseObj, db);
    const fullDrink = Object.assign(baseObj, metrics);
    fullDrink.exclusions = detectDrinkExclusions(fullDrink, db);

    const ingNames = ingredients
      .map((i) => {
        const d = db.ingredientMap.get(i.id);
        return d ? `${d.name} ${d.desc || ''}` : i.id;
      })
      .join(' ');
    const garnNames = garnishes
      .map((g) => {
        const d = db.garnishMap.get(g);
        return d ? d.name : g;
      })
      .join(' ');

    fullDrink.searchBlob = normalizeText([
      fullDrink.name,
      fullDrink.country,
      fullDrink.glassName,
      fullDrink.baseLabel,
      fullDrink.methodLabel,
      ingNames,
      garnNames,
      fullDrink.tags.join(' ')
    ].join(' '));

    return fullDrink;
  }

  // --- DWUPRZEBIEGOWY DEKODER CAŁEGO PLIKU biblioteka.txt ---
  function parseLibraryText(rawText) {
    const db = {
      glasses: [],
      glassMap: new Map(),
      ingredients: [],
      ingredientMap: new Map(),
      garnishes: [],
      garnishMap: new Map(),
      drinks: [],
      drinkMap: new Map(),
      countries: [],
      bases: [],
      warnings: [],
      diagnostics: {
        aliasesResolved: [],
        mergedIngredients: [],
        mergedGlasses: [],
        skippedDuplicateDrinks: [],
        fallbackIngredients: []
      }
    };

    const buckets = { SZKLO: [], SKLADNIKI: [], DODATKI: [], DRINKI: [] };
    const lines = String(rawText || '').replace(/\r\n?/g, '\n').split('\n');
    let section = null;

    // PRZEBIEG 1: Zbieranie surowych linii po sekcjach (kolejność w pliku nie ma już znaczenia)
    for (let idx = 0; idx < lines.length; idx++) {
      const lineNo = idx + 1;
      const line = lines[idx].trim();
      if (!line || line.startsWith('#') || line.startsWith('//')) continue;

      if (line.startsWith('[') && line.endsWith(']')) {
        const secName = normalizeText(line.slice(1, -1));
        if (secName.includes('szkl')) section = 'SZKLO';
        else if (secName.includes('sklad')) section = 'SKLADNIKI';
        else if (secName.includes('dodat')) section = 'DODATKI';
        else if (secName.includes('drink') || secName.includes('koktajl')) section = 'DRINKI';
        else section = null;
        continue;
      }

      if (!section) continue;
      buckets[section].push({ lineNo, parts: line.split('|').map((p) => p.trim()) });
    }

    // PRZEBIEG 2A: [SZKLO] — deduplikacja ID + rozróżnienie kolizyjnych nazw
    const usedGlassNames = new Map();
    buckets.SZKLO.forEach(({ parts }) => {
      if (parts.length < 4) return;
      const id = parts[0].toLowerCase();
      let name = parts[1] || id;
      const isCustom = id.startsWith('szklo_');

      if (!db.glassMap.has(id)) {
        const nameNorm = normalizeText(name);
        if (usedGlassNames.has(nameNorm) && isCustom) {
          name = `${name} (Custom)`;
        }
        usedGlassNames.set(normalizeText(name), id);

        const gObj = {
          id,
          name,
          capacity: Math.max(30, parseInt(parts[2], 10) || 260),
          svgType: (parts[3] || id).toLowerCase(),
          accent: cleanHex(parts[4], '#38bdf8'),
          autoScale: normalizeText(parts[5] || 'tak') !== 'nie',
          isCustom,
          desc: parts[6] || ''
        };
        db.glasses.push(gObj);
        db.glassMap.set(id, gObj);
      } else {
        const prev = db.glassMap.get(id);
        prev.capacity = Math.max(30, parseInt(parts[2], 10) || prev.capacity);
        prev.svgType = (parts[3] || prev.svgType).toLowerCase();
        if (parts[6] && parts[6].length > prev.desc.length) prev.desc = parts[6];
        db.diagnostics.mergedGlasses.push(id);
      }
    });

    // PRZEBIEG 2B: [SKLADNIKI] — deduplikacja ID + scalanie flag, zamienników i opisów
    buckets.SKLADNIKI.forEach(({ parts }) => {
      if (parts.length < 6) return;
      const id = parts[0].toLowerCase();
      const cat = normalizeCategory(parts[2]);
      const flags = parseList(parts[7]).map((f) => normalizeText(f));
      const subs = parseList(parts[8]).map((s) => s.toLowerCase());
      const desc = parts[9] || '';

      if (db.ingredientMap.has(id)) {
        const prev = db.ingredientMap.get(id);
        prev.flags = Array.from(new Set(prev.flags.concat(flags)));
        prev.substitutes = Array.from(new Set(prev.substitutes.concat(subs)));
        if (desc.length > prev.desc.length) prev.desc = desc;
        prev.exclusions = detectIngredientExclusions(prev);
        db.diagnostics.mergedIngredients.push(id);
        return;
      }

      const ingObj = {
        id,
        name: parts[1] || id,
        nameNorm: normalizeText(parts[1] || id),
        category: cat,
        catMeta: CATEGORY_META[cat] || CATEGORY_META.dodatek,
        color: cleanHex(parts[3], '#94a3b8'),
        opacity: Math.max(0.08, Math.min(1, Number(String(parts[4] || '0.6').replace(',', '.')) || 0.6)),
        abv: Math.max(0, Math.min(96, Number(String(parts[5] || '0').replace(',', '.')) || 0)),
        density: Math.max(0.8, Math.min(1.5, Number(String(parts[6] || '1.0').replace(',', '.')) || 1.0)),
        flags,
        substitutes: subs,
        desc
      };
      ingObj.exclusions = detectIngredientExclusions(ingObj);
      db.ingredients.push(ingObj);
      db.ingredientMap.set(id, ingObj);
    });

    // Normalizacja i aliasowanie kolumny Zamienniki we wszystkich składnikach
    db.ingredients.forEach((ing) => {
      const cleaned = new Set();
      (ing.substitutes || []).forEach((s) => {
        const resolved = resolveIngredientId(s, db.ingredientMap);
        if (resolved && resolved !== ing.id && db.ingredientMap.has(resolved)) {
          cleaned.add(resolved);
        }
      });
      ing.substitutes = Array.from(cleaned);
    });

    // PRZEBIEG 2C: [DODATKI]
    buckets.DODATKI.forEach(({ parts }) => {
      if (parts.length < 4) return;
      const id = parts[0].toLowerCase();
      const gObj = {
        id,
        name: parts[1] || id,
        nameNorm: normalizeText(parts[1] || id),
        subgroup: normalizeText(parts[2] || 'akcesoria'),
        svgType: (parts[3] || id).toLowerCase(),
        color: cleanHex(parts[4], '#34d399'),
        color2: cleanHex(parts[5], '#ffffff'),
        desc: parts[6] || ''
      };
      if (db.garnishMap.has(id)) {
        Object.assign(db.garnishMap.get(id), gObj);
      } else {
        db.garnishes.push(gObj);
        db.garnishMap.set(id, gObj);
      }
    });

    // PRZEBIEG 2D: [DRINKI] — deduplikacja dokładnych powtórek nazw
    const seenDrinkNames = new Set();
    const usedIds = new Map();

    buckets.DRINKI.forEach(({ lineNo, parts }) => {
      if (parts.length < 8) {
        db.warnings.push(`Linia ${lineNo}: pominięto niepełny wpis drinka.`);
        return;
      }
      const nameNorm = normalizeText(parts[0]);
      if (seenDrinkNames.has(nameNorm)) {
        db.diagnostics.skippedDuplicateDrinks.push({ lineNo, name: parts[0] });
        return;
      }
      seenDrinkNames.add(nameNorm);

      const drink = parseDrinkParts(parts, db, db.warnings, lineNo);
      const slugBase = slugify(drink.name);
      const count = usedIds.get(slugBase) || 0;
      if (count > 0) {
        drink.id = `${drink.id}_${count + 1}`;
      }
      usedIds.set(slugBase, count + 1);
      db.drinks.push(drink);
      db.drinkMap.set(drink.id, drink);
    });

    // Zestawienie unikalnych krajów i baz alkoholowych (z licznikami)
    const countrySet = new Map();
    const baseSet = new Map();
    db.drinks.forEach((d) => {
      countrySet.set(d.country, (countrySet.get(d.country) || 0) + 1);
      if (!baseSet.has(d.baseId)) {
        baseSet.set(d.baseId, { id: d.baseId, label: d.baseLabel, count: 0 });
      }
      baseSet.get(d.baseId).count += 1;
    });

    db.countries = Array.from(countrySet.entries())
      .map(([name, count]) => ({ name, count }))
      .sort((a, b) => a.name.localeCompare(b.name, 'pl'));

    db.bases = Array.from(baseSet.values())
      .sort((a, b) => (a.id === 'zero' ? 1 : b.id === 'zero' ? -1 : b.count - a.count));

    db.stats = {
      drinks: db.drinks.length,
      ingredients: db.ingredients.length,
      glasses: db.glasses.length,
      garnishes: db.garnishes.length,
      zeroDrinks: db.drinks.filter((d) => d.isZero).length
    };

    return db;
  }

  function parseSingleDrinkLine(line, db) {
    const clean = String(line || '').trim();
    if (!clean || clean.startsWith('#')) return null;
    const parts = clean.split('|').map((p) => p.trim());
    if (parts.length < 8) return null;
    return parseDrinkParts(parts, db, null, 0);
  }

  // Serializacja drinka z Kreatora do 1 linijki formatu biblioteka.txt
  function formatDrinkLine(spec) {
    const name = String(spec.name || 'Mój Drink').replace(/\|/g, '/').trim();
    const country = String(spec.country || 'Polska').replace(/\|/g, '/').trim();
    const diff = Math.max(1, Math.min(4, parseInt(spec.difficulty, 10) || 2));
    const glassId = spec.glassId || 'rocks';
    const method = spec.method || 'budowany';
    const ice = spec.ice || 'cubes';
    const mode = spec.mode || 'mixed';

    const ingStr = (spec.ingredients || [])
      .filter((i) => i && i.id && Number(i.ml) > 0)
      .map((i) => `${i.id}:${Math.round(Number(i.ml))}`)
      .join(', ');

    const garnStr = (spec.garnishes && spec.garnishes.length)
      ? spec.garnishes.join(', ')
      : '-';

    const tagStr = (spec.tags && spec.tags.length)
      ? spec.tags.join(', ')
      : 'autorski';

    const instr = String(spec.instructions || 'Połącz wszystkie składniki w szklance i podawaj schłodzone.')
      .replace(/\|/g, '/')
      .replace(/\s+/g, ' ')
      .trim();

    return `${name} | ${country} | ${diff} | ${glassId} | ${method} | ${ice} | ${mode} | ${ingStr} | ${garnStr} | ${tagStr} | ${instr}`;
  }

  async function loadFromUrl(url = 'biblioteka.txt') {
    const sep = url.includes('?') ? '&' : '?';
    const bustUrl = `${url}${sep}v=${Date.now()}`;
    try {
      const resp = await fetch(bustUrl, { cache: 'no-store' });
      if (!resp.ok) {
        throw new Error(`HTTP ${resp.status}`);
      }
      const text = await resp.text();
      return parseLibraryText(text);
    } catch (err) {
      const isLocal = window.location && window.location.protocol === 'file:';
      const wrapped = new Error(isLocal
        ? 'Przeglądarka blokuje automatyczne wczytanie pliku biblioteka.txt przy otwarciu lokalnym (file://). Wskaż plik ręcznie.'
        : `Nie udało się pobrać pliku ${url} (${err.message}).`);
      wrapped.isLocalFileError = isLocal;
      throw wrapped;
    }
  }

  window.BarParser = Object.freeze({
    DIFF_META,
    CATEGORY_META,
    METHOD_LABELS,
    ICE_LABELS,
    MODE_LABELS,
    ID_ALIASES,
    EXCLUDE_GROUPS,
    normalizeText,
    slugify,
    cleanHex,
    hexToRgb,
    rgbToHex,
    resolveIngredientId,
    detectIngredientExclusions,
    detectDrinkExclusions,
    getIceDisplacementMl,
    calculateMetrics,
    findAutoScaledGlass,
    parseLibraryText,
    parseSingleDrinkLine,
    formatDrinkLine,
    loadFromUrl
  });
})();
