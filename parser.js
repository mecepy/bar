/* ==========================================================================
   MECEPY BAR — Dekoder pliku biblioteka.txt (4 sekcje, ABV, kolory, auto-szkło)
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

  function detectSpiritBase(ingredients, ingredientMap, isZero) {
    if (isZero) return { id: 'zero', label: 'Bezalkoholowe 0%' };

    let topSpirit = null;
    let topMl = -1;

    for (let i = 0; i < ingredients.length; i++) {
      const row = ingredients[i];
      const ing = ingredientMap.get(row.id);
      if (!ing || ing.abv <= 0) continue;
      const weight = row.ml * (ing.category === 'alkohol' ? 1.8 : 1.0) * (ing.abv / 40);
      if (weight > topMl) {
        topMl = weight;
        topSpirit = ing;
      }
    }

    if (!topSpirit) return { id: 'zero', label: 'Bezalkoholowe 0%' };

    const key = normalizeText(topSpirit.id + ' ' + topSpirit.name);
    if (key.includes('wodk') || key.includes('zubrowk') || key.includes('soplic') || key.includes('krupnik')) {
      return { id: 'wodka', label: 'Wódka' };
    }
    if (key.includes('gin')) return { id: 'gin', label: 'Gin' };
    if (key.includes('rum') || key.includes('cachac') || key.includes('malibu')) return { id: 'rum', label: 'Rum / Cachaça' };
    if (key.includes('tequil') || key.includes('mezcal')) return { id: 'tequila', label: 'Tequila / Mezcal' };
    if (key.includes('whisk') || key.includes('bourbon') || key.includes('scotch') || key.includes('zytnia')) {
      return { id: 'whisky', label: 'Whisky / Bourbon' };
    }
    if (key.includes('brandy') || key.includes('koniak') || key.includes('cognac') || key.includes('pisco') || key.includes('calvados')) {
      return { id: 'brandy', label: 'Brandy / Koniak' };
    }
    if (key.includes('prosecco') || key.includes('szampan') || key.includes('wino') || key.includes('cava')) {
      return { id: 'wino', label: 'Wino / Prosecco' };
    }
    if (key.includes('piwo') || key.includes('stout') || key.includes('sake') || key.includes('soju') || key.includes('cydr')) {
      return { id: 'piwo_azja', label: 'Piwo / Sake / Soju' };
    }
    return { id: 'likiery', label: 'Likiery / Aperitivo' };
  }

  // --- OBLICZENIA FIZYCZNE, KOLORU I MOCY (WSPÓLNE DLA KATALOGU I KREATORA) ---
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
    const glass = glassMap.get(spec.glassId) || (db && db.glasses && db.glasses[0]) || { id: 'rocks', name: 'Szklanka Rocks', capacity: 260, svgType: 'rocks', accent: '#38bdf8', autoScale: true };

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
      const ing = ingredientMap.get(entry.id) || {
        id: entry.id,
        name: entry.id.replace(/_/g, ' '),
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
      // Składniki o wyższym kryciu silniej barwią mieszaninę niż krystaliczna wódka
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
    const base = detectSpiritBase(items, ingredientMap, isZero);

    // Wyliczenie poziomu wypełnienia szkła (0..1)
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

    // Mieści się w obecnej szklance
    if (currentEffective <= current.capacity) {
      return { changed: false, overflow: false, glass: current };
    }

    // Zbieramy szkła z drabinki AutoSkala posortowane rosnąco po pojemności
    const ladder = db.glasses
      .filter((g) => g.autoScale)
      .sort((a, b) => a.capacity - b.capacity);

    if (!ladder.length) {
      return { changed: false, overflow: true, glass: current };
    }

    // Szukamy najmniejszego większego naczynia, które pomieści płyn + lód
    for (let i = 0; i < ladder.length; i++) {
      const candidate = ladder[i];
      if (candidate.capacity <= current.capacity) continue;
      const candDisp = getIceDisplacementMl(iceType, candidate.capacity);
      if (totalLiquidMl + candDisp <= candidate.capacity) {
        return { changed: candidate.id !== current.id, overflow: false, glass: candidate };
      }
    }

    // Jeśli nawet największe naczynie (np. Dzbanek 1000 ml) jest pełne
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
      let id = token;
      let ml = 30;
      if (sep > 0) {
        id = token.slice(0, sep).trim().toLowerCase();
        const parsedMl = Number(token.slice(sep + 1).trim().replace(',', '.'));
        ml = Number.isFinite(parsedMl) && parsedMl > 0 ? parsedMl : 15;
      } else {
        id = token.trim().toLowerCase();
      }
      if (!id) return;

      if (!db.ingredientMap.has(id)) {
        const fallback = {
          id,
          name: id.replace(/_/g, ' ').replace(/^\w/, (c) => c.toUpperCase()),
          category: 'dodatek',
          color: '#94a3b8',
          opacity: 0.65,
          abv: 0,
          density: 1.0,
          flags: [],
          substitutes: [],
          desc: 'Składnik dodany automatycznie z przepisu.',
          isFallback: true
        };
        db.ingredients.push(fallback);
        db.ingredientMap.set(id, fallback);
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

    const glassDef = db.glassMap.get(glassId) || db.glasses[0] || { id: 'rocks', name: 'Rocks', capacity: 260, svgType: 'rocks', accent: '#38bdf8', autoScale: true };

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

    // Indeks wyszukiwania (odporny na polskie znaki)
    const ingNames = ingredients
      .map((i) => {
        const d = db.ingredientMap.get(i.id);
        return d ? d.name : i.id;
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

  // --- GŁÓWNY DEKODER CAŁEGO PLIKU biblioteka.txt ---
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
      warnings: []
    };

    const lines = String(rawText || '').replace(/\r\n?/g, '\n').split('\n');
    let section = null;
    const usedIds = new Map();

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
      const parts = line.split('|').map((p) => p.trim());

      if (section === 'SZKLO') {
        if (parts.length < 4) continue;
        const id = parts[0].toLowerCase();
        const gObj = {
          id,
          name: parts[1] || id,
          capacity: Math.max(30, parseInt(parts[2], 10) || 260),
          svgType: (parts[3] || id).toLowerCase(),
          accent: cleanHex(parts[4], '#38bdf8'),
          autoScale: normalizeText(parts[5] || 'tak') !== 'nie',
          desc: parts[6] || ''
        };
        db.glasses.push(gObj);
        db.glassMap.set(id, gObj);
      } else if (section === 'SKLADNIKI') {
        if (parts.length < 6) continue;
        const id = parts[0].toLowerCase();
        const cat = normalizeCategory(parts[2]);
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
          flags: parseList(parts[7]).map((f) => normalizeText(f)),
          substitutes: parseList(parts[8]).map((s) => s.toLowerCase()),
          desc: parts[9] || ''
        };
        db.ingredients.push(ingObj);
        db.ingredientMap.set(id, ingObj);
      } else if (section === 'DODATKI') {
        if (parts.length < 4) continue;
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
        db.garnishes.push(gObj);
        db.garnishMap.set(id, gObj);
      } else if (section === 'DRINKI') {
        if (parts.length < 8) {
          db.warnings.push(`Linia ${lineNo}: pominięto niepełny wpis drinka.`);
          continue;
        }
        const drink = parseDrinkParts(parts, db, db.warnings, lineNo);
        const count = usedIds.get(drink.id) || 0;
        if (count > 0) {
          drink.id = `${drink.id}_${count + 1}`;
        }
        usedIds.set(slugify(drink.name), count + 1);
        db.drinks.push(drink);
        db.drinkMap.set(drink.id, drink);
      }
    }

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
    normalizeText,
    slugify,
    cleanHex,
    hexToRgb,
    rgbToHex,
    getIceDisplacementMl,
    calculateMetrics,
    findAutoScaledGlass,
    parseLibraryText,
    parseSingleDrinkLine,
    formatDrinkLine,
    loadFromUrl
  });
})();
