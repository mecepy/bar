/* ==========================================================================
   MECEPY BAR 2.0 — Silnik Ocen, Profilu Smaku, Doradcy Kreatora i Diagnostyki
   Analizuje harmonię smaku, synergie, moc, pijalność, podanie oraz profil
   domowego barku. Deterministyczny z buforowaniem (cache).
   Eksport globalny: window.BarRating
   ========================================================================== */
(function () {
  'use strict';

  const CACHE = new Map();

  // --- SŁOWNIKI PROFILI SMAKOWYCH, SYNERGII I CHEMICZNYCH ---
  const NON_POTABLE_ING_RE = /(benzyn|paliw|ropa\b|diesel[_\s]?on|1\.9\s*tdi|olej[_\s]?(silnik|naped|przekladn|hamulc|maszyn)|5w30|10w40|naft\w*|rozpuszczaln|rozcienczaln|terpentyn|aceton|denaturat|metanol|borygo|glikol|chlodnic|spryskiwacz|hamulcow|towot|smar\b|piana[_\s]?aktywn|wybielacz|domestos|chlor\w*|detergent|kret do rur|odkamieniacz|zmywacz|plyn do (naczyn|mycia|prania|plukania|podlog|szyb)|kwas (siark|soln|akumulator|azot)|farb[aey]|lakier|klej\b|cement|zapraw|gips|tynk|wd[\s-]?40|odrdzew|silikon|szampon|mydl|zel pod prysznic|pasta do zeb|perfum|dezodorant|antyperspirant|spirytus salicylow|woda utlenion|jodyn|woda[_\s]?basen|kaluz|sciek|trucizn|toksyczn|niezdatn|nie do picia|nie do spozycia|wylacznie wirtualn|myjni)/i;
  const NON_POTABLE_VESSEL_RE = /(wydech|tlumik|kalosz|gumiak|trampek|kapec|kask|kanist|kubik|\bibc\b|basen|wiadr|konewk|butelk[ai]?[_\s]?pet|opon|felg|toalet|kibel|klozet|wann|betoniark|taczk|akwarium|doniczk|popielniczk|miska dla psa|kuwet|nocnik|cystern|szamb|rynn|beczk[ai]?\s*200|zbiornik\s*1000)/i;
  const NON_POTABLE_GARNISH_RE = /(cygar|kiep|papieros|niedopal|popiol|klucz[_\s]?10|klucz plask|srub|nakretk|gwozdz|zapalk|rekawiczk|kaczuszk|kolo[_\s]?ratunk|smar[_\s]?rim|ze smaru|rdza|rdzy|bateri|skarpet|szmat|gabk|szczotk|papier toalet|kabel|drut|blach|pilnik|mlotek)/i;
  const JOKE_VESSEL_RE = /(musztardowk|sloik[_\s]?(ogork|po[_\s]?ogork|musztard|po[_\s]?musztard)|termos[_\s]?budowlan|plastik[_\s]?kubek)/i;
  const WEIRD_FOOD_RE = /(rosol|woda[_\s]?po[_\s]?ogork|woda[_\s]?po[_\s]?parow|woda[_\s]?z[_\s]?kapust|kapust|maggi|majonez|keczup|ketchup|musztard|veget|kefir|maslank|zurek|bigos|sledz|parowk|kabanos|cebula|kostka[_\s]?rosol|krople[_\s]?zoladk|taniewino|amarena|jabol)/i;
  const SAVORY_OK_RE = /(pomidor|clamato|worcester|tabasco|sriracha|sos[_\s]?sojow|sol\b|pieprz|zalewa[_\s]?oliwk|seler|oliwk|barszcz|burak|chrzan|krewetk|boczek)/i;
  const DAIRY_RE = /(mleko|smietan|baileys|advocaat|kefir|jogurt|krowka|krem[_\s]?kokos|kremow|likier[_\s]?kremow|jajk|bialko|yakult|owsian)/i;
  const PURE_DAIRY_CURDLE_RE = /(mleko(?!_kokos)|smietan|baileys|advocaat|kefir|jogurt|krowka|likier[_\s]?kremow)/i;
  const CITRUS_ACID_RE = /(cytryn|limonk|yuzu|grejpfrut|rokitnik|kwasn|lemoniad|radler|marakuj|zurawin|porzeczk|rabarbar|hibiskus|kordial|ocet)/i;
  const SWEET_RE = /(syrop|grenadyn|miod|cukier|slodzik|karmel|wanili|czekolad|kakao|malibu|likier|amaretto|frangelico|licor43|kahlua|baileys|advocaat|krowka|oran[z]?ad|sprite|7up|cola|fanta|mirinda|somersby|karmi|kompot|guma[_\s]?balon|landrynk|marshmallow|zelki|sweet)/i;
  const BITTER_HERBAL_RE = /(aperol|campari|fernet|jager|unicum|balsam[_\s]?ryski|malort|absynt|angostura|peychaud|bitter|tonik|wermut|vermouth|lillet|dubonnet|punt[_\s]?e[_\s]?mes|chartreuse|benedictine|amaro|averna|montenegro|suze|cynar|jarzebiak|zio[l]?|pio[l]?un|becherovka|pimms)/i;
  const COFFEE_CHOCO_RE = /(kawa|espresso|cold[_\s]?brew|kahlua|tia[_\s]?maria|kakao|czekolad|guinness|stout|porter|karmi|mocha|tiramisu|cacao)/i;
  const TROPICAL_RE = /(ananas|kokos|malibu|mango|marakuj|passoa|banan|papaj|liczi|guawa|midori|melon|arbuz|blue[_\s]?curacao|falernum|orgeat|rum)/i;
  const BERRY_FRUIT_RE = /(truskawk|malin|jagod|jezyn|mure|wisni|heering|maraschino|porzeczk|cassis|zurawin|granat|brzoskwini|peach|morel|jablk|gruszk|sliwk|pigw|aroni|winogron|pomarancz|mandarynk|kaktus|kompot)/i;
  const BEER_RE = /(piwo|lager|pils|weizen|witbier|heineken|tyskie|zubr[_\s]?piwo|harnas|perla|guinness|somersby|desperados|captain[_\s]?jack|hero[_\s]?zabka|hardmade|garage|radler|karmi|cydr|stout|ipa|apa|porter)/i;
  const SPARKLING_RE = /(prosecco|szampan|cava|sowieckoje|wino[_\s]?mus|tonik|cola|sprite|7up|woda[_\s]?gaz|woda[_\s]?mineraln|ginger[_\s]?beer|ginger[_\s]?ale|oranzad|oran[z]?|energetyk|citrus[_\s]?dew|citrus[_\s]?neon|lonkero|soda|kombucha|club[_\s]?mate|zbyszko|lemoniada|gaz)/i;
  const HOT_BASE_RE = /(herbata|kawa[_\s]?czarna|kakao[_\s]?gorace|rosol|barszcz|kompot[_\s]?susz|woda[_\s]?po[_\s]?parow|grzan)/i;
  const MINT_HERB_RE = /(miet|bazyli|rozmaryn|tymian|lawend|szalwi|sosn|ogorek|imbir|cynamon|anyz|kardamon|gozdzik|galka|chili|jalapeno|fireball|allspice)/i;
  const SPIRIT_WHISKY_RE = /(whisky|whiskey|bourbon|scotch|rye|starka|brandy|koniak|winiak|calvados|armagnac)/i;
  const SPIRIT_CLEAR_RE = /(wodka|vodka|gin\b|rum[_\s]?bial|rum[_\s]?agricole|tequila|mezcal|pisco|cachaca|soju|sake|baijiu|chacha|arak|brennivin|aquavit|ouzo|samogon|bimber|spirytus|slivovitz|zubrowka|rakija|grappa)/i;
  const AGED_RUM_RE = /(rum[_\s]?(ciemny|zloty|spiced|overproof)|stroh)/i;

  const BESPOKE_GLASS_RE = /^szklo_(fiolka|krysztal|zarowka|klepsydra|muszla|latarnia|diament|fajka|kaktus|czaszka|rog|puszka|kielich|kula|ananas|zlewka|chmura|bombka|choinka|gwiazda|serce|kociol|pisanka)/i;

  const NO_ICE_OK_GLASSES = new Set([
    'martini', 'coupe', 'flute', 'snifter', 'glencairn', 'grappa_glass', 'wine_glass',
    'nick_nora', 'szklo_nick_nora', 'szklo_fajka_barowa', 'szklo_gwiazda_sylwester',
    'szklo_serce_walentynki', 'szklo_rog_wikinga', 'pint', 'pilsner', 'weizen_glass',
    'beer_stein', 'szklo_craft_pils', 'szklo_puszka_craft', 'tulip', 'szklo_spritz_tulip',
    'moscow_boot', 'cordial', 'decanter'
  ]);

  const SPIRIT_FORWARD_GLASSES = new Set([
    'rocks', 'double_rocks', 'szklo_double_rocks', 'martini', 'coupe', 'nick_nora',
    'szklo_nick_nora', 'snifter', 'glencairn', 'grappa_glass', 'szklo_diament_skos',
    'szklo_fajka_barowa', 'decanter', 'szklo_krysztal_lodu'
  ]);

  function norm(str) {
    if (window.BarParser && typeof window.BarParser.normalizeText === 'function') {
      return window.BarParser.normalizeText(str);
    }
    return String(str || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/ł/g, 'l');
  }

  function clamp(v, min, max) {
    return Math.max(min, Math.min(max, v));
  }

  function round1(v) {
    return Math.round(v * 10) / 10;
  }

  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
  }

  function scoreColor(val) {
    if (val >= 4.4) return '#34d399';
    if (val >= 3.7) return '#38bdf8';
    if (val >= 3.0) return '#a3e635';
    if (val >= 2.2) return '#fbbf24';
    if (val >= 1.3) return '#fb923c';
    return '#f87171';
  }

  function getVerdict(overall, flags) {
    if (flags.nonPotableIng) return { label: 'Niezdatne do picia', color: '#f87171' };
    if (flags.nonPotableGarnish && overall < 2.2) return { label: 'Niejadalne dodatki', color: '#f87171' };
    if (overall >= 4.6) return { label: 'Wybitny miks', color: '#34d399' };
    if (overall >= 4.1) return { label: 'Bardzo dobry', color: '#38bdf8' };
    if (overall >= 3.5) return { label: 'Dobry i pijalny', color: '#a3e635' };
    if (overall >= 2.7) return { label: 'Średni / specyficzny', color: '#fbbf24' };
    if (overall >= 1.8) return { label: 'Słaby / ryzykowny', color: '#fb923c' };
    return { label: 'Tragiczny w smaku', color: '#f87171' };
  }

  function inspectIngredient(ing) {
    const id = String(ing.id || '');
    const blob = norm(`${id} ${ing.name || ''} ${ing.desc || ''} ${(ing.flags || []).join(' ')}`);
    const f = Array.isArray(ing.flags) ? ing.flags : [];

    return {
      nonPotable: NON_POTABLE_ING_RE.test(blob),
      weirdFood: WEIRD_FOOD_RE.test(blob),
      savory: SAVORY_OK_RE.test(blob) || WEIRD_FOOD_RE.test(blob),
      dairy: DAIRY_RE.test(blob) || f.includes('krem'),
      curdleDairy: PURE_DAIRY_CURDLE_RE.test(blob),
      citrus: CITRUS_ACID_RE.test(blob) || f.includes('sour'),
      sweet: SWEET_RE.test(blob) || f.includes('sweet') || ing.category === 'syrop',
      bitter: BITTER_HERBAL_RE.test(blob) || f.includes('bitter'),
      coffeeChoco: COFFEE_CHOCO_RE.test(blob) || f.includes('kawa'),
      tropical: TROPICAL_RE.test(blob),
      fruit: BERRY_FRUIT_RE.test(blob) || ing.category === 'sok',
      beer: BEER_RE.test(blob),
      sparkling: SPARKLING_RE.test(blob) || f.includes('gaz') || ing.category === 'gazowane',
      hotBase: HOT_BASE_RE.test(blob) || f.includes('hot'),
      mintHerb: MINT_HERB_RE.test(blob) || f.includes('spicy'),
      whiskyBrandy: SPIRIT_WHISKY_RE.test(blob),
      clearSpirit: SPIRIT_CLEAR_RE.test(blob),
      agedRum: AGED_RUM_RE.test(blob),
      plainWater: /^(woda|woda_gaz|woda_z_kranu|woda_mineralna_mocna|woda_gazowana_pl|woda_niegazowana_pl)$/.test(id),
      tapWater: id === 'woda_z_kranu',
      extremeSpirit: Number(ing.abv) >= 70,
      isSpirit: Number(ing.abv) >= 25,
      isAlcohol: Number(ing.abv) > 0,
      // Rodziny semantyczne do wykrywania synergii (w tym polskie zamienniki _pl)
      famRum: /\brum|cachaca|malibu|stroh/.test(blob),
      famGin: /\bgin|genever|lonkero/.test(blob),
      famVodka: /wodk|vodka|zubrowk|soplic|krupnik|zoladkow/.test(blob),
      famTequila: /tequil|mezcal/.test(blob),
      famSparklingWine: /prosecco|szampan|cava|sowieckoje|wino[_\s]?musujac/.test(blob),
      famAperitivo: /aperol|campari|aperitivo|wermut|vermouth|lillet|suze|cynar/.test(blob),
      famTonic: /tonik|tonic/.test(blob),
      famCola: /\bcola\b|cola_/.test(blob),
      famGinger: /ginger|imbir/.test(blob),
      famElderflower: /bez|elderflower|st_germain/.test(blob),
      famApple: /jablk|cydr|calvados/.test(blob),
      famZubrowka: /zubrowk/.test(blob),
      famOrangeLik: /triple_sec|curacao|grand_marnier|likier_pomarancz|mandaryn/.test(blob),
      famPineapple: /ananas/.test(blob),
      famCoconut: /kokos|malibu/.test(blob),
      famCranberry: /zurawin/.test(blob),
      famTomato: /pomidor|clamato|barszcz/.test(blob),
      blob
    };
  }

  function buildCacheKey(spec) {
    const ings = (spec.ingredients || []).map((i) => `${i.id}:${Math.round(Number(i.ml) || 0)}`).join(',');
    const garns = (spec.garnishes || []).slice().sort().join(',');
    const tags = (spec.tags || []).slice().sort().join(',');
    return `${spec.glassId || ''}|${spec.ice || ''}|${spec.mode || ''}|${spec.method || ''}|${ings}|${garns}|${tags}`;
  }

  // =========================================================================
  // PROFIL BALANSU SMAKU (FLAVOR BAR DLA KREATORA 2.0)
  // =========================================================================
  function computeFlavorProfile(spec, db) {
    if (!spec || !Array.isArray(spec.ingredients) || !spec.ingredients.length) {
      return { segments: [], summary: '' };
    }

    const buckets = {
      alkohol: { id: 'alkohol', label: 'Alkohol',  color: '#f59e0b', weight: 0 },
      slodki:  { id: 'slodki',  label: 'Słodki',   color: '#f472b6', weight: 0 },
      kwasny:  { id: 'kwasny',  label: 'Kwaśny',   color: '#a3e635', weight: 0 },
      gorzki:  { id: 'gorzki',  label: 'Gorzki',   color: '#fb923c', weight: 0 },
      krem:    { id: 'krem',    label: 'Krem/Kawa', color: '#d6b892', weight: 0 },
      gaz:     { id: 'gaz',     label: 'Gaz/Lekki', color: '#38bdf8', weight: 0 },
      ostry:   { id: 'ostry',   label: 'Wytrawny', color: '#ef4444', weight: 0 }
    };

    spec.ingredients.forEach((row) => {
      const ml = Math.max(0, Number(row.ml) || 0);
      if (ml <= 0) return;
      const def = (db && db.ingredientMap ? db.ingredientMap.get(row.id) : null) || { id: row.id, abv: 0, category: 'sok', flags: [] };
      const p = inspectIngredient(def);

      if (p.isAlcohol) buckets.alkohol.weight += ml * clamp((Number(def.abv) || 10) / 34, 0.35, 1.8);
      if (p.sweet) buckets.slodki.weight += ml * (def.category === 'syrop' ? 1.85 : 0.9);
      if (p.citrus) buckets.kwasny.weight += ml * (def.category === 'sok' ? 1.35 : 0.85);
      if (p.bitter) buckets.gorzki.weight += ml * 1.15;
      if (p.dairy || p.coffeeChoco) buckets.krem.weight += ml * 1.1;
      if (p.sparkling || p.plainWater) buckets.gaz.weight += ml * 0.72;
      if (p.savory || p.mintHerb) buckets.ostry.weight += ml * 0.9;
    });

    const totalW = Object.values(buckets).reduce((s, b) => s + b.weight, 0);
    if (totalW <= 0) return { segments: [], summary: '' };

    const segments = Object.values(buckets)
      .filter((b) => b.weight / totalW >= 0.05)
      .map((b) => ({
        id: b.id,
        label: b.label,
        color: b.color,
        pct: Math.round((b.weight / totalW) * 100)
      }))
      .sort((a, b) => b.pct - a.pct);

    const sumPct = segments.reduce((s, x) => s + x.pct, 0);
    if (segments.length && sumPct !== 100) {
      segments[0].pct = Math.max(5, segments[0].pct + (100 - sumPct));
    }

    const summary = segments.slice(0, 3).map((s) => `${s.label} ${s.pct}%`).join(' · ');
    return { segments, summary };
  }

  // =========================================================================
  // GŁÓWNA FUNKCJA OCENIAJĄCA (5 KATEGORII + GWIAZDKI + WERDYKT)
  // =========================================================================
  function evaluate(spec, db) {
    if (!spec || !Array.isArray(spec.ingredients) || spec.ingredients.length === 0) {
      return {
        empty: true,
        isDanger: false,
        overall: 0,
        verdict: 'Pusta szklanka',
        color: '#64748b',
        summary: 'Wlej składniki w Kreatorze, aby silnik automatycznie wyliczył ocenę w 5 kategoriach.',
        rows: [],
        flavorProfile: { segments: [], summary: '' }
      };
    }

    const metrics = (typeof spec.abv === 'number' && typeof spec.liquidMl === 'number' && typeof spec.fillRatio === 'number')
      ? { abv: spec.abv, liquidMl: spec.liquidMl, fillRatio: spec.fillRatio, isZero: spec.isZero, overflow: spec.overflow }
      : (db && window.BarParser ? window.BarParser.calculateMetrics(spec, db) : { abv: 0, liquidMl: 100, fillRatio: 0.6, isZero: true, overflow: false });

    const glassDef = db && db.glassMap ? db.glassMap.get(spec.glassId) : null;
    const glassBlob = norm(`${spec.glassId || ''} ${glassDef ? `${glassDef.svgType || ''} ${glassDef.name || ''} ${glassDef.desc || ''}` : ''}`);
    const glassCap = glassDef ? Number(glassDef.capacity) || 260 : 260;

    const nonPotableVessel = NON_POTABLE_VESSEL_RE.test(glassBlob);
    const jokeVessel = nonPotableVessel || glassCap > 2000 || JOKE_VESSEL_RE.test(glassBlob);
    const isBespokeGlass = BESPOKE_GLASS_RE.test(String(spec.glassId || ''));

    const garnishDefs = (spec.garnishes || []).map((gid) => (db && db.garnishMap ? db.garnishMap.get(gid) : null) || { id: gid, name: gid });
    let nonPotableGarnishCount = 0;
    let jokeGarnishCount = 0;
    let goodGarnishCount = 0;

    garnishDefs.forEach((g) => {
      const gb = norm(`${g.id || ''} ${g.name || ''} ${g.subgroup || ''} ${g.desc || ''}`);
      if (NON_POTABLE_GARNISH_RE.test(gb) || NON_POTABLE_ING_RE.test(gb)) {
        nonPotableGarnishCount++;
      } else if (norm(g.subgroup || '') === 'beka' || WEIRD_FOOD_RE.test(gb)) {
        jokeGarnishCount++;
      } else {
        goodGarnishCount++;
      }
    });

    const totalMl = Math.max(1, metrics.liquidMl || spec.ingredients.reduce((s, i) => s + (Number(i.ml) || 0), 0));
    const shares = {
      nonPotable: 0, weirdFood: 0, savory: 0, dairy: 0, curdleDairy: 0,
      citrus: 0, sweet: 0, bitter: 0, coffeeChoco: 0, tropical: 0,
      fruit: 0, beer: 0, sparkling: 0, hotBase: 0, mintHerb: 0,
      whiskyBrandy: 0, clearSpirit: 0, agedRum: 0, plainWater: 0,
      tapWater: 0, extremeSpirit: 0, spirit: 0, syrup: 0
    };

    const fams = {
      rum: false, gin: false, vodka: false, tequila: false,
      sparklingWine: false, aperitivo: false, tonic: false, cola: false,
      ginger: false, elderflower: false, apple: false, zubrowka: false,
      orangeLik: false, pineapple: false, coconut: false, cranberry: false,
      tomato: false, guinness: false, citrus: false, honey: false
    };

    const spiritFamilies = new Set();
    let distinctAlcohols = 0;
    let distinctIngredients = 0;
    let hasNonPotableIng = false;
    let hasWeirdFood = false;

    const seenIds = new Set();
    spec.ingredients.forEach((row) => {
      const ml = Math.max(0, Number(row.ml) || 0);
      const frac = ml / totalMl;
      const def = (db && db.ingredientMap ? db.ingredientMap.get(row.id) : null) || { id: row.id, name: row.id, abv: 0, category: 'sok', flags: [] };
      const p = inspectIngredient(def);

      if (!seenIds.has(def.id)) {
        seenIds.add(def.id);
        distinctIngredients++;
        if (p.isAlcohol) distinctAlcohols++;
      }

      if (p.nonPotable) { shares.nonPotable += frac; hasNonPotableIng = true; }
      if (p.weirdFood) { shares.weirdFood += frac; hasWeirdFood = true; }
      if (p.savory) shares.savory += frac;
      if (p.dairy) shares.dairy += frac;
      if (p.curdleDairy) shares.curdleDairy += frac;
      if (p.citrus) { shares.citrus += frac; fams.citrus = true; }
      if (p.sweet) shares.sweet += frac;
      if (p.bitter) shares.bitter += frac;
      if (p.coffeeChoco) shares.coffeeChoco += frac;
      if (p.tropical) shares.tropical += frac;
      if (p.fruit) shares.fruit += frac;
      if (p.beer) shares.beer += frac;
      if (p.sparkling) shares.sparkling += frac;
      if (p.hotBase) shares.hotBase += frac;
      if (p.mintHerb) shares.mintHerb += frac;
      if (p.whiskyBrandy) { shares.whiskyBrandy += frac; spiritFamilies.add('aged'); }
      if (p.clearSpirit) { shares.clearSpirit += frac; spiritFamilies.add('clear'); }
      if (p.agedRum) { shares.agedRum += frac; spiritFamilies.add('rum'); }
      if (p.plainWater) shares.plainWater += frac;
      if (p.tapWater) shares.tapWater += frac;
      if (p.extremeSpirit) shares.extremeSpirit += frac;
      if (p.isSpirit) shares.spirit += frac;
      if (def.category === 'syrop') shares.syrup += frac;

      if (p.famRum) fams.rum = true;
      if (p.famGin) fams.gin = true;
      if (p.famVodka) fams.vodka = true;
      if (p.famTequila) fams.tequila = true;
      if (p.famSparklingWine) fams.sparklingWine = true;
      if (p.famAperitivo) fams.aperitivo = true;
      if (p.famTonic) fams.tonic = true;
      if (p.famCola) fams.cola = true;
      if (p.famGinger) fams.ginger = true;
      if (p.famElderflower) fams.elderflower = true;
      if (p.famApple) fams.apple = true;
      if (p.famZubrowka) fams.zubrowka = true;
      if (p.famOrangeLik) fams.orangeLik = true;
      if (p.famPineapple) fams.pineapple = true;
      if (p.famCoconut) fams.coconut = true;
      if (p.famCranberry) fams.cranberry = true;
      if (p.famTomato) fams.tomato = true;
      if (def.id === 'guinness' || /stout|porter/.test(p.blob)) fams.guinness = true;
      if (/miod|klon|agawa/.test(p.blob)) fams.honey = true;
    });

    const opts = spec.options || {};
    if (opts.nie_do_picia || opts.toxic || opts.niedopicia) hasNonPotableIng = true;

    const tags = Array.isArray(spec.tags) ? spec.tags.map(norm) : [];
    const isClassicTagged = tags.includes('klasyk') || tags.includes('iba');
    const isBekaTagged = tags.includes('beka') || tags.includes('absurd');
    const isHotDrink = spec.method === 'na_cieplo' || spec.mode === 'hot' || shares.hotBase > 0.35;
    const isShot = spec.glassId === 'shot' || spec.glassId === 'shooter' || spec.glassId === 'cordial' || spec.glassId === 'szklo_szot_warstwa' || glassCap <= 95;
    const isBloodyMaryLike = fams.tomato && shares.sweet < 0.08 && shares.dairy === 0 && shares.coffeeChoco === 0;
    const isLongIslandLike = fams.cola && shares.citrus > 0.04 && distinctAlcohols >= 4;

    // =====================================================================
    // KATEGORIA 1: HARMONIA SMAKU (0.0 – 5.0)
    // =====================================================================
    let taste = 3.6;
    let tasteNote = 'Zrównoważony profil smakowy.';

    if (hasNonPotableIng) {
      taste = Math.max(0.1, 0.4 - shares.nonPotable * 0.3);
      tasteNote = 'Składniki techniczne/chemiczne — absolutnie nie do picia.';
    } else {
      if (shares.sweet >= 0.06 && shares.citrus >= 0.06) {
        taste += 0.68;
        tasteNote = 'Świetny balans słodyczy i kwasowości.';
      } else if (shares.bitter >= 0.08 && (shares.sweet >= 0.09 || shares.sparkling >= 0.25)) {
        taste += 0.58;
        tasteNote = 'Przyjemna goryczka dobrze przełamana słodyczą lub bąbelkami.';
      } else if (shares.coffeeChoco >= 0.14 && (shares.dairy >= 0.09 || shares.sweet >= 0.12)) {
        taste += 0.62;
        tasteNote = 'Aksamitny, deserowy profil kawowo-kremowy.';
      } else if (isBloodyMaryLike) {
        taste += 0.52;
        tasteNote = 'Wyrazisty, dobrze przyprawiony profil wytrawny.';
      } else if (shares.tropical >= 0.24 && (shares.fruit >= 0.18 || shares.citrus >= 0.05)) {
        taste += 0.52;
        tasteNote = 'Soczysty, egzotyczny profil owocowy.';
      } else if (shares.sparkling >= 0.34 && (shares.citrus >= 0.04 || shares.fruit >= 0.14 || shares.bitter >= 0.06)) {
        taste += 0.46;
        tasteNote = 'Lekki, rześki i orzeźwiający smak.';
      } else if (distinctIngredients === 1) {
        if (shares.plainWater > 0.9) { taste = 2.4; tasteNote = 'Sama woda — bezpieczna, ale bez smaku koktajlu.'; }
        else if (shares.syrup > 0.9) { taste = 1.6; tasteNote = 'Sam gęsty syrop — zdecydowanie za słodkie.'; }
        else if (shares.citrus > 0.9) { taste = 1.8; tasteNote = 'Sam kwaśny sok — wykrzywia twarz bez słodzika.'; }
        else if (shares.whiskyBrandy > 0.9 || shares.agedRum > 0.9) { taste = 4.0; tasteNote = 'Czysta degustacja szlachetnego destylatu.'; }
        else if (shares.beer > 0.9) { taste = 3.7; tasteNote = 'Klasyczne pojedyncze piwo bez dodatków.'; }
        else if (shares.extremeSpirit > 0.9) { taste = 1.2; tasteNote = 'Czysty ekstremalny alkohol — pali w gardło.'; }
        else { taste = 3.2; tasteNote = 'Pojedynczy składnik bez dodatkowego balansu.'; }
      }

      if (shares.curdleDairy > 0.08 && shares.citrus > 0.08) {
        taste -= 1.65;
        tasteNote = 'Kolizja: nabiał z kwaśnymi cytrusami lub sokiem się zwarzy.';
      }
      if (shares.curdleDairy > 0.08 && (shares.beer > 0.15 || fams.cola || shares.sparkling > 0.35)) {
        taste -= 1.15;
        tasteNote = 'Nabiał w połączeniu z gazowanym napojem lub piwem daje ciężki posmak.';
      }
      if (hasWeirdFood) {
        const weirdPenalty = isBloodyMaryLike ? 0.55 : (1.55 + Math.min(1.2, shares.weirdFood * 1.4));
        taste -= weirdPenalty;
        tasteNote = isBloodyMaryLike
          ? 'Wytrawny, mocno kuchenny twist — nie dla każdego.'
          : 'Kuchenny absurd smakowy — w praktyce bardzo trudne do przełknięcia.';
      }
      if (shares.savory > 0.1 && (shares.sweet > 0.15 || shares.coffeeChoco > 0.1 || shares.dairy > 0.1)) {
        taste -= 1.45;
        tasteNote = 'Zderzenie wytrawnych/słonych nut ze słodyczą, kawą lub mlekiem.';
      }
      if (shares.coffeeChoco > 0.15 && shares.citrus > 0.18 && !fams.tonic) {
        taste -= 0.95;
        tasteNote = 'Kawa lub kakao gryzą się z dużą ilością kwaśnych soków.';
      }
      if (shares.syrup > 0.45 && distinctIngredients > 1) {
        taste -= 1.15;
        tasteNote = 'Zdecydowanie za dużo syropu — ulepnie słodkie.';
      }
      if (shares.tapWater > 0.25) {
        taste -= 0.8;
        tasteNote = 'Rozwodnione wodą z kranu.';
      }
      if (nonPotableGarnishCount > 0) {
        taste -= 1.35 * Math.min(2, nonPotableGarnishCount);
        tasteNote = 'Niejadalny dodatek całkowicie psuje smak i aromat napoju.';
      }
      if (isClassicTagged && !isBekaTagged && !hasWeirdFood) {
        taste += 0.25;
      }
    }
    taste = clamp(taste, 0.1, 5.0);

    // =====================================================================
    // KATEGORIA 2: BALANS MOCY I ALKOHOLU (0.0 – 5.0)
    // =====================================================================
    let alcohol = 4.0;
    let alcoholNote = 'Dobrze wyważona moc alkoholu.';
    const abv = Number(metrics.abv) || 0;

    if (hasNonPotableIng) {
      alcohol = 0.2;
      alcoholNote = 'Niebezpieczna lub techniczna zawartość — nie nadaje się do spożycia.';
    } else if (abv <= 0.1) {
      if (shares.plainWater > 0.85) {
        alcohol = 3.0;
        alcoholNote = 'Bezalkoholowe 0% — bardzo lekkie, praktycznie sama woda.';
      } else if (distinctIngredients >= 2) {
        alcohol = 4.65;
        alcoholNote = 'Świetna propozycja 0% — zero procentów, pełny smak.';
      } else {
        alcohol = 3.8;
        alcoholNote = 'Napój bezalkoholowy 0%.';
      }
    } else if (isShot) {
      if (abv >= 14 && abv <= 42) { alcohol = 4.55; alcoholNote = `Klasyczna moc shota (${abv.toFixed(1)}% ABV).`; }
      else if (abv > 42 && abv <= 55) { alcohol = 3.6; alcoholNote = `Bardzo mocny shot (${abv.toFixed(1)}% ABV) — mocno grzeje.`; }
      else if (abv > 55) { alcohol = 1.9; alcoholNote = `Ekstremalna moc (${abv.toFixed(1)}% ABV) — pali przełyk.`; }
      else { alcohol = 3.95; alcoholNote = `Łagodny, deserowy shot (${abv.toFixed(1)}% ABV).`; }
    } else {
      const isSpiritForward = SPIRIT_FORWARD_GLASSES.has(spec.glassId);
      if (abv >= 5 && abv <= 22) {
        alcohol = 4.65;
        alcoholNote = `Idealnie zbalansowana moc (${abv.toFixed(1)}% ABV) do spokojnego picia.`;
      } else if (abv > 22 && abv <= 34) {
        alcohol = isSpiritForward ? 4.45 : 3.55;
        alcoholNote = isSpiritForward
          ? `Mocny, degustacyjny koktajl (${abv.toFixed(1)}% ABV).`
          : `Wyraźnie czuć alkohol (${abv.toFixed(1)}% ABV) w dużej porcji.`;
      } else if (abv > 34 && abv <= 46) {
        alcohol = (isSpiritForward && totalMl <= 125) ? 3.85 : 2.35;
        alcoholNote = `Bardzo wysoka moc (${abv.toFixed(1)}% ABV) — dominuje smak alkoholu.`;
      } else if (abv > 46) {
        alcohol = Math.max(0.5, 1.5 - (abv - 46) * 0.03);
        alcoholNote = `Ekstremalne stężenie (${abv.toFixed(1)}% ABV) w dużej objętości.`;
      } else {
        alcohol = 4.25;
        alcoholNote = `Lekki, sesyjny napój (${abv.toFixed(1)}% ABV).`;
      }
      if (shares.extremeSpirit > 0.25) {
        alcohol -= 1.0;
        alcoholNote = 'Wysokoprocentowy spirytus/overproof zaburza delikatność.';
      }
    }
    alcohol = clamp(alcohol, 0.1, 5.0);

    // =====================================================================
    // KATEGORIA 3: DOPASOWANIE POŁĄCZEŃ / SYNERGIA (0.0 – 5.0)
    // =====================================================================
    let synergy = 3.7;
    let synergyNote = 'Składniki dobrze ze sobą współpracują.';

    if (hasNonPotableIng) {
      synergy = 0.4;
      synergyNote = 'Brak kulinarnego sensu — mieszanka garażowo-warsztatowa.';
    } else {
      let bonusPairs = 0;
      if (fams.rum && (fams.citrus || fams.cola || fams.pineapple || fams.coconut || fams.ginger)) bonusPairs++;
      if (fams.gin && (fams.tonic || fams.citrus || fams.aperitivo || fams.elderflower)) bonusPairs++;
      if (fams.vodka && (fams.cranberry || fams.citrus || fams.ginger || shares.coffeeChoco > 0.08 || fams.tomato || fams.apple || fams.tonic)) bonusPairs++;
      if (fams.tequila && (fams.citrus || fams.orangeLik || fams.honey || fams.ginger)) bonusPairs++;
      if (shares.whiskyBrandy > 0.14 && (shares.bitter > 0.02 || fams.citrus || fams.cola || fams.ginger || fams.honey || fams.apple)) bonusPairs++;
      if (fams.sparklingWine && (fams.aperitivo || fams.elderflower || shares.fruit > 0.1 || fams.citrus)) bonusPairs++;
      if (fams.zubrowka && fams.apple) bonusPairs++;
      if (shares.coffeeChoco > 0.12 && (shares.dairy > 0.08 || fams.vodka || fams.rum || fams.tonic)) bonusPairs++;
      if (shares.beer > 0.22 && (shares.fruit > 0.06 || fams.ginger || fams.citrus || fams.apple || fams.aperitivo)) bonusPairs++;
      if (abv <= 0.1 && (fams.elderflower || fams.ginger || fams.tonic || fams.pineapple) && (fams.citrus || shares.fruit > 0.2)) bonusPairs++;

      if (bonusPairs >= 2) {
        synergy += 0.95;
        synergyNote = 'Klasyczna, sprawdzona harmonia składników najwyższej próby.';
      } else if (bonusPairs === 1) {
        synergy += 0.62;
        synergyNote = 'Bardzo udane, sprawdzone połączenie składników.';
      }

      if (distinctAlcohols >= 4 && !isLongIslandLike) {
        synergy -= 1.05;
        synergyNote = 'Zbyt wiele różnych alkoholi naraz — smaki zaczynają się gryźć.';
      } else if (distinctAlcohols === 3 && spiritFamilies.size >= 3 && !isLongIslandLike) {
        synergy -= 0.55;
        synergyNote = 'Mieszanie różnych baz alkoholowych bywa ryzykowne.';
      }

      if (shares.beer > 0.2 && shares.dairy > 0.08 && !fams.guinness) {
        synergy -= 1.25;
        synergyNote = 'Jasne piwo słabo łączy się z nabiałem i ciężkimi kremami.';
      }
      if (shares.beer > 0.25 && fams.vodka && shares.spirit > 0.18) {
        synergy -= 0.65;
        synergyNote = 'Połączenie piwa z mocnym destylatem jest brutalne (styl Jorsz/U-Boot).';
      }
      if (distinctIngredients >= 8 && !isClassicTagged) {
        synergy -= 0.65;
        synergyNote = 'Przeładowany skład — poszczególne aromaty się zacierają.';
      }
      if (hasWeirdFood) {
        synergy -= isBloodyMaryLike ? 0.35 : 1.45;
        synergyNote = isBloodyMaryLike
          ? 'Odważne, kuchenno-wytrawne połączenie.'
          : 'Składniki z zupełnie różnych światów (kuchnia + bar).';
      }
      if (nonPotableGarnishCount > 0) {
        synergy -= 1.1;
        synergyNote = 'Obce przedmioty w szklance nie pasują do żadnego koktajlu.';
      } else if (goodGarnishCount > 0) {
        synergy += 0.25;
      }
    }
    synergy = clamp(synergy, 0.1, 5.0);

    // =====================================================================
    // KATEGORIA 4: PIJALNOŚĆ I TEKSTURA (0.0 – 5.0)
    // =====================================================================
    let drinkability = 4.1;
    let drinkabilityNote = 'Gładka konsystencja i wygodne picie.';

    if (hasNonPotableIng) {
      drinkability = 0.1;
      drinkabilityNote = 'Niezdatne do spożycia — wyłącznie wirtualny eksperyment.';
    } else {
      if (metrics.overflow) {
        drinkability -= 0.7;
        drinkabilityNote = 'Przepełnione naczynie — trudno pić bez rozlewania.';
      } else if (metrics.fillRatio < 0.18 && !isShot) {
        drinkability -= 0.45;
        drinkabilityNote = 'Bardzo mało płynu na dnie dużego naczynia.';
      }

      if (isHotDrink && spec.ice && spec.ice !== 'none') {
        drinkability -= 1.25;
        drinkabilityNote = 'Lód wrzucony do gorącego napoju psuje temperaturę i teksturę.';
      }
      if (!isHotDrink && !isShot && shares.beer < 0.4 && (!spec.ice || spec.ice === 'none') && !NO_ICE_OK_GLASSES.has(spec.glassId)) {
        drinkability -= 0.3;
        drinkabilityNote = 'Brak lodu obniża orzeźwienie w tym typie naczynia.';
      }

      if (nonPotableVessel) {
        drinkability -= 1.85;
        drinkabilityNote = 'Picie z takiego naczynia to czysta abstrakcja (i kwestia higieny).';
      } else if (jokeVessel) {
        drinkability -= 0.55;
        drinkabilityNote = 'Nietypowe, żartobliwe naczynie utrudnia normalne picie.';
      }

      if (shares.curdleDairy > 0.08 && shares.citrus > 0.08) {
        drinkability -= 1.45;
        drinkabilityNote = 'Zważona, grudkowata tekstura.';
      }
      if (shares.syrup > 0.45) {
        drinkability -= 1.1;
        drinkabilityNote = 'Zbyt gęste i klejące się w ustach.';
      }
      if (nonPotableGarnishCount > 0) {
        drinkability -= 1.4;
        drinkabilityNote = 'Niejadalne dodatki uniemożliwiają normalne picie.';
      }
      if (shares.sparkling >= 0.3 && shares.curdleDairy === 0 && !nonPotableVessel && !hasWeirdFood) {
        drinkability += 0.35;
      }
      if (hasWeirdFood && !isBloodyMaryLike) {
        drinkability -= 1.1;
        drinkabilityNote = 'Ciężkie, męczące przy dłuższym piciu.';
      }
    }
    drinkability = clamp(drinkability, 0.1, 5.0);

    // =====================================================================
    // KATEGORIA 5: WRAŻENIE I PODANIE (0.0 – 5.0)
    // =====================================================================
    let presentation = 3.7;
    let presentationNote = 'Schludne, barowe podanie.';

    if (nonPotableVessel) {
      presentation = hasNonPotableIng ? 0.8 : 2.1;
      presentationNote = 'Podanie memiczne — robi szok wizualny, ale to nie jest szkło barowe.';
    } else if (hasNonPotableIng) {
      presentation = 1.0;
      presentationNote = 'Kolor może przyciągać wzrok, ale zawartość dyskwalifikuje podanie.';
    } else {
      if (isBespokeGlass) {
        presentation += 0.35;
        presentationNote = 'Unikalne, kolekcjonerskie szkło robi świetne wrażenie.';
      }

      if (goodGarnishCount >= 2) {
        presentation += 0.78;
        presentationNote = 'Bogata, efektowna dekoracja jak z profesjonalnego cocktail baru.';
      } else if (goodGarnishCount === 1) {
        presentation += 0.45;
        presentationNote = isBespokeGlass
          ? 'Efektowne autorskie szkło i dopasowana dekoracja.'
          : 'Estetyczna dekoracja dobrze domyka wygląd szkła.';
      } else if (!isBespokeGlass) {
        presentation -= 0.2;
        presentationNote = 'Minimalistyczne podanie bez dekoracji.';
      }

      if (spec.mode === 'layered' && distinctIngredients >= 2) {
        presentation += 0.45;
        presentationNote = 'Efektowne, wyraźne warstwy robią świetne pierwsze wrażenie.';
      } else if (spec.mode === 'gradient' && distinctIngredients >= 2) {
        presentation += 0.35;
        presentationNote = 'Ładne przejście kolorystyczne (gradient) w szkle.';
      }

      if (nonPotableGarnishCount > 0) {
        presentation -= 1.6;
        presentationNote = 'Warsztatowe lub śmieciowe dodatki burzą estetykę drinka.';
      } else if (jokeGarnishCount > 0) {
        presentation -= 0.35;
        presentationNote = 'Komiczny dodatek z przymrużeniem oka.';
      }
      if (jokeVessel) {
        presentation -= 0.45;
      }
    }
    presentation = clamp(presentation, 0.1, 5.0);

    // =====================================================================
    // ŚREDNIA WAŻONA I PODSUMOWANIE
    // =====================================================================
    let overall = (
      taste * 0.34 +
      alcohol * 0.18 +
      synergy * 0.22 +
      drinkability * 0.16 +
      presentation * 0.10
    );

    if (hasNonPotableIng) {
      overall = Math.min(overall, 0.6);
    } else if (nonPotableGarnishCount > 0) {
      overall = Math.min(overall, 2.2);
    } else if (isBekaTagged && hasWeirdFood && !isBloodyMaryLike) {
      overall = Math.min(overall, 2.5);
    }

    overall = round1(clamp(overall, 0.1, 5.0));
    taste = round1(taste);
    alcohol = round1(alcohol);
    synergy = round1(synergy);
    drinkability = round1(drinkability);
    presentation = round1(presentation);

    const verdictObj = getVerdict(overall, {
      nonPotableIng: hasNonPotableIng,
      nonPotableGarnish: nonPotableGarnishCount > 0,
      nonPotableVessel
    });

    const rows = [
      { id: 'taste',        label: 'Harmonia smaku',       score: taste,        color: scoreColor(taste),        note: tasteNote },
      { id: 'synergy',      label: 'Dopasowanie połączeń', score: synergy,      color: scoreColor(synergy),      note: synergyNote },
      { id: 'alcohol',      label: 'Balans mocy',          score: alcohol,      color: scoreColor(alcohol),      note: alcoholNote },
      { id: 'drinkability', label: 'Pijalność i tekstura', score: drinkability, color: scoreColor(drinkability), note: drinkabilityNote },
      { id: 'presentation', label: 'Wrażenie i podanie',   score: presentation, color: scoreColor(presentation), note: presentationNote }
    ];

    const weakest = rows.slice().sort((a, b) => a.score - b.score)[0];
    const strongest = rows.slice().sort((a, b) => b.score - a.score)[0];

    let summary = '';
    if (hasNonPotableIng) {
      summary = 'Silnik wykrył składniki niezdatne do picia — ocena została automatycznie zablokowana u dołu skali.';
    } else if (overall >= 4.2) {
      summary = `Mocna strona: ${strongest.label.toLowerCase()} (${strongest.score.toFixed(1)}/5). ${strongest.note}`;
    } else if (overall >= 3.2) {
      summary = `Solidna kompozycja. Najlepiej wypada ${strongest.label.toLowerCase()} (${strongest.score.toFixed(1)}/5), słabiej: ${weakest.label.toLowerCase()} (${weakest.score.toFixed(1)}/5).`;
    } else {
      summary = `Główny problem: ${weakest.label.toLowerCase()} (${weakest.score.toFixed(1)}/5) — ${weakest.note}`;
    }

    return {
      empty: false,
      isDanger: hasNonPotableIng || nonPotableGarnishCount > 0 || nonPotableVessel,
      overall,
      verdict: verdictObj.label,
      color: verdictObj.color,
      summary,
      rows,
      flavorProfile: computeFlavorProfile(spec, db)
    };
  }

  function evaluateDrinkCached(spec, db) {
    if (!spec) return evaluate(spec, db);
    const key = spec.id && typeof spec.abv === 'number' ? `d:${spec.id}` : buildCacheKey(spec);
    if (CACHE.has(key)) return CACHE.get(key);
    const res = evaluate(spec, db);
    if (CACHE.size > 3000) CACHE.clear();
    CACHE.set(key, res);
    return res;
  }

  function clearCache() {
    CACHE.clear();
  }

  // =========================================================================
  // INTELIGENTNY DORADCA KREATORA ("CO TU PASUJE?")
  // =========================================================================
  function suggestIngredientsForCreator(spec, db, opts = {}) {
    if (!db || !Array.isArray(db.ingredients)) return { best: [], avoid: [] };
    const zeroMode = Boolean(opts.zeroMode);
    const currentIngs = Array.isArray(spec && spec.ingredients) ? spec.ingredients : [];

    // Pusta szklanka — proponujemy świetne bazy startowe
    if (!currentIngs.length) {
      const starterIds = zeroMode
        ? ['sok_ananas', 'tonik', 'lemoniada', 'ginger_beer', 'sok_limonka', 'wino_musujace_zero', 'syrop_bez', 'sok_mango']
        : ['rum_bialy', 'gin', 'wodka', 'bourbon', 'tequila_srebrna', 'prosecco', 'zubrowka', 'aperol'];
      const best = starterIds
        .map((id) => db.ingredientMap.get(id))
        .filter((ing) => ing && !(zeroMode && ing.abv > 0))
        .slice(0, 6)
        .map((ing) => ({
          id: ing.id,
          name: ing.name,
          color: ing.color,
          category: ing.category,
          projectedScore: 4.2,
          delta: 0,
          doseMl: ing.category === 'alkohol' ? 45 : 80,
          reason: 'Świetna baza na start'
        }));
      return { best, avoid: [] };
    }

    const curEval = evaluate(spec, db);
    const existingIds = new Set(currentIngs.map((i) => i.id));

    // Wybieramy reprezentatywną, zróżnicowaną pulę kandydatów (bez duplikatów _pl i chemii)
    const candidates = db.ingredients.filter((ing) => {
      if (existingIds.has(ing.id)) return false;
      if (zeroMode && ing.abv > 0) return false;
      if (/_pl$/.test(ing.id) && ing.substitutes && ing.substitutes.some((s) => db.ingredientMap.has(s))) return false;
      const p = inspectIngredient(ing);
      if (p.nonPotable || p.weirdFood || p.tapWater || p.extremeSpirit) return false;
      return true;
    }).slice(0, 120);

    const scored = [];
    for (let i = 0; i < candidates.length; i++) {
      const cand = candidates[i];
      const doseMl = cand.category === 'syrop' ? 15
        : (cand.category === 'dodatek' ? 10
          : (cand.category === 'alkohol' ? 40
            : (cand.category === 'likier' ? 25
              : (cand.category === 'gazowane' ? 90 : 30))));

      const simSpec = {
        glassId: spec.glassId,
        ice: spec.ice,
        mode: spec.mode,
        method: spec.method,
        ingredients: currentIngs.concat([{ id: cand.id, ml: doseMl }]),
        garnishes: spec.garnishes || [],
        tags: [],
        options: {}
      };

      const simEval = evaluate(simSpec, db);
      const delta = round1(simEval.overall - curEval.overall);
      const tasteDelta = (simEval.rows[0].score - curEval.rows[0].score);
      const synDelta = (simEval.rows[1].score - curEval.rows[1].score);

      let reason = 'Poprawia ogólny balans';
      if (synDelta >= 0.4) reason = 'Klasyczna synergia smaku';
      else if (tasteDelta >= 0.4) reason = 'Równoważy smak (kwas/słodycz)';
      else if (simEval.rows[2].score - curEval.rows[2].score >= 0.35) reason = 'Łagodzi i balansuje moc';
      else if (simEval.rows[3].score - curEval.rows[3].score >= 0.3) reason = 'Dodaje rześkości i pijalności';

      scored.push({
        id: cand.id,
        name: cand.name,
        color: cand.color,
        category: cand.category,
        projectedScore: simEval.overall,
        delta,
        doseMl,
        reason,
        weakNote: simEval.rows[0].score < 2.6 ? simEval.rows[0].note : ''
      });
    }

    // Wybierz max 6 najlepszych (z różnorodnością kategorii, żeby nie sugerować samych cytrusów)
    const sortedBest = scored
      .filter((x) => x.projectedScore >= Math.max(3.6, curEval.overall - 0.1))
      .sort((a, b) => (b.delta - a.delta) || (b.projectedScore - a.projectedScore));

    const best = [];
    const catCount = Object.create(null);
    for (let i = 0; i < sortedBest.length && best.length < 6; i++) {
      const item = sortedBest[i];
      if ((catCount[item.category] || 0) >= 2 && best.length < 4) continue;
      catCount[item.category] = (catCount[item.category] || 0) + 1;
      best.push(item);
    }

    // Składniki kolizyjne (mocno zaniżające ocenę)
    const avoid = scored
      .filter((x) => x.delta <= -0.6 && x.projectedScore < 3.0)
      .sort((a, b) => a.delta - b.delta)
      .slice(0, 3)
      .map((x) => ({
        id: x.id,
        name: x.name,
        color: x.color,
        reason: x.weakNote || 'Wywołuje kolizję smaku'
      }));

    return { best, avoid };
  }

  // =========================================================================
  // MÓJ BAREK 2.0 — STRUKTURA, DIAGNOSTYKA I RANKING ZAKUPÓW
  // =========================================================================
  function computeBarStructure(ownedSet, db) {
    if (!db || !window.BarParser) return { total: 0, categories: [] };
    const meta = window.BarParser.CATEGORY_META;
    const counts = Object.create(null);
    let total = 0;

    ownedSet.forEach((id) => {
      const def = db.ingredientMap.get(id);
      if (!def) return;
      counts[def.category] = (counts[def.category] || 0) + 1;
      total++;
    });

    const categories = Object.values(meta)
      .sort((a, b) => a.order - b.order)
      .map((c) => ({
        id: c.id,
        label: c.label,
        color: c.color,
        count: counts[c.id] || 0,
        pct: total > 0 ? Math.round(((counts[c.id] || 0) / total) * 100) : 0
      }));

    return { total, categories };
  }

  function rankShoppingRecommendations(matches, ownedSet, visibleDrinks, db, opts = {}) {
    if (!db) return [];
    const zeroMode = Boolean(opts.zeroMode);
    const filterMode = opts.filterMode || 'all'; // 'all' | 'zero' | 'alc'

    const acceptIng = (def) => {
      if (!def) return false;
      if (zeroMode && def.abv > 0) return false;
      if (filterMode === 'zero' && def.abv > 0) return false;
      if (filterMode === 'alc' && def.abv <= 0) return false;
      const p = inspectIngredient(def);
      if (p.nonPotable || p.weirdFood || p.tapWater) return false;
      return true;
    };

    const stats = new Map();
    const miss1 = (matches && matches.miss1) || [];
    miss1.forEach(({ drink, missing }) => {
      const m = missing[0];
      if (!m || m.isGarnish) return;
      const def = db.ingredientMap.get(m.id);
      if (!acceptIng(def)) return;
      const r = evaluateDrinkCached(drink, db);
      const cur = stats.get(m.id) || { id: m.id, ing: def, cnt: 0, scoreSum: 0, isDirectUnlock: true };
      cur.cnt += 1;
      cur.scoreSum += (r && !r.empty ? r.overall : 3.5);
      stats.set(m.id, cur);
    });

    let ranked = Array.from(stats.values())
      .map((x) => ({
        id: x.id,
        ing: x.ing,
        cnt: x.cnt,
        avgScore: round1(x.scoreSum / Math.max(1, x.cnt)),
        isDirectUnlock: true
      }))
      .sort((a, b) => (b.cnt - a.cnt) || (b.avgScore - a.avgScore));

    // Gdy brak miss1 (np. pusty barek), liczymy najpopularniejsze składniki w katalogu
    if (!ranked.length) {
      const freq = new Map();
      (visibleDrinks || []).forEach((d) => {
        if (zeroMode && !d.isZero) return;
        const r = evaluateDrinkCached(d, db);
        d.ingredients.forEach((row) => {
          if (ownedSet.has(row.id)) return;
          const def = db.ingredientMap.get(row.id);
          if (!acceptIng(def)) return;
          const cur = freq.get(row.id) || { id: row.id, ing: def, cnt: 0, scoreSum: 0 };
          cur.cnt += 1;
          cur.scoreSum += (r && !r.empty ? r.overall : 3.5);
          freq.set(row.id, cur);
        });
      });
      ranked = Array.from(freq.values())
        .map((x) => ({
          id: x.id,
          ing: x.ing,
          cnt: x.cnt,
          avgScore: round1(x.scoreSum / Math.max(1, x.cnt)),
          isDirectUnlock: false
        }))
        .sort((a, b) => (b.cnt - a.cnt) || (b.avgScore - a.avgScore));
    }

    const top = ranked.slice(0, 8);
    const maxCnt = top.length ? top[0].cnt : 1;
    return top.map((item) => Object.assign(item, {
      roiPct: Math.max(18, Math.round((item.cnt / maxCnt) * 100))
    }));
  }

  function diagnoseBar(ownedSet, matches, visibleDrinks, db, opts = {}) {
    if (!db) return { avgReadyScore: 0, coveragePct: 0, cards: [] };
    const zeroMode = Boolean(opts.zeroMode);
    const ready = (matches && matches.ready) || [];
    const miss1 = (matches && matches.miss1) || [];
    const totalPool = Math.max(1, (visibleDrinks || []).filter((d) => !(zeroMode && !d.isZero)).length);
    const coveragePct = Math.round((ready.length / totalPool) * 100);

    let scoreSum = 0;
    let bestDrink = null;
    let bestScore = -1;
    ready.forEach(({ drink }) => {
      const r = evaluateDrinkCached(drink, db);
      const sc = r && !r.empty ? r.overall : 0;
      scoreSum += sc;
      if (sc > bestScore) { bestScore = sc; bestDrink = drink; }
    });
    const avgReadyScore = ready.length ? round1(scoreSum / ready.length) : 0;

    const cards = [];

    if (ownedSet.size === 0) {
      cards.push({
        color: '#38bdf8',
        title: 'Zacznij od szybkiego zestawu',
        text: 'Kliknij „+ Kuchnia” albo „+ Polski Sklep” poniżej, aby jednym ruchem zapełnić półkę i zobaczyć dziesiątki gotowych przepisów.'
      });
      cards.push({
        color: '#34d399',
        title: 'Zasada 3 filarów domowego baru',
        text: 'Jedna baza alkoholowa (np. wódka, gin lub rum) + kwaśny cytrus (cytryna/limonka) + słodzik lub napój gazowany odblokowują ponad 30 klasyków.'
      });
      return { avgReadyScore, coveragePct, cards };
    }

    // Zbieranie profili z półki użytkownika
    let cntSpirit = 0, cntCitrus = 0, cntSweet = 0, cntFizz = 0, cntDairy = 0;
    const ownedNames = { dairy: [], citrus: [], rum: false, gin: false, vodka: false, bourbon: false, zubrowka: false, prosecco: false, aperol: false, tonic: false, cola: false, apple: false, coffee: false };

    ownedSet.forEach((id) => {
      const def = db.ingredientMap.get(id);
      if (!def) return;
      const p = inspectIngredient(def);
      if (p.isSpirit) cntSpirit++;
      if (p.citrus) { cntCitrus++; if (ownedNames.citrus.length < 2) ownedNames.citrus.push(def.name); }
      if (p.sweet) cntSweet++;
      if (p.sparkling) cntFizz++;
      if (p.curdleDairy) { cntDairy++; if (ownedNames.dairy.length < 2) ownedNames.dairy.push(def.name); }

      if (p.famRum) ownedNames.rum = true;
      if (p.famGin) ownedNames.gin = true;
      if (p.famVodka) ownedNames.vodka = true;
      if (p.whiskyBrandy) ownedNames.bourbon = true;
      if (p.famZubrowka) ownedNames.zubrowka = true;
      if (p.famSparklingWine) ownedNames.prosecco = true;
      if (p.famAperitivo) ownedNames.aperol = true;
      if (p.famTonic) ownedNames.tonic = true;
      if (p.famCola) ownedNames.cola = true;
      if (p.famApple) ownedNames.apple = true;
      if (p.coffeeChoco) ownedNames.coffee = true;
    });

    // KARTA 1: Najwyżej oceniany gotowy drink / status
    if (bestDrink) {
      cards.push({
        color: '#34d399',
        title: `Twój hit na teraz: ${bestDrink.name} (${bestScore.toFixed(1)}★)`,
        text: `Masz składniki na ${ready.length} gotowych drinków (śr. ocena ${avgReadyScore.toFixed(1)}★) i kolejne ${miss1.length} o jeden krok od zrobienia.`
      });
    } else {
      cards.push({
        color: '#fbbf24',
        title: 'Brakuje jeszcze 1–2 składników do pełnych przepisów',
        text: `Masz na półce ${ownedSet.size} pozycji, ale żaden pełny przepis nie jest jeszcze domknięty. Zerknij na Asystenta zakupów poniżej.`
      });
    }

    // KARTA 2: Brakujące ogniwo (bottleneck)
    const topShop = rankShoppingRecommendations(matches, ownedSet, visibleDrinks, db, { zeroMode, filterMode: 'all' })[0];
    if (cntSpirit > 0 && cntCitrus === 0) {
      cards.push({
        color: '#a3e635',
        title: 'Brakujące ogniwo: kwaśny balans (cytrusy)',
        text: `Masz ${cntSpirit} baz alkoholowych, ale zero cytrusów. Dokupienie soku z limonki lub cytryny natychmiast podbije smak i liczbę gotowych koktajli.`
      });
    } else if (cntSpirit > 0 && cntFizz === 0 && cntSweet === 0) {
      cards.push({
        color: '#38bdf8',
        title: 'Brakuje mikserów i słodzika',
        text: 'Dodaj tonik, colę, wodę gazowaną albo zwykły syrop cukrowy — zamienisz czyste alkohole w pełne long drinki.'
      });
    } else if (topShop && topShop.isDirectUnlock) {
      cards.push({
        color: '#38bdf8',
        title: `Najlepszy pojedynczy zakup: ${topShop.ing.name}`,
        text: `Dokupienie tego jednego składnika odblokuje od razu +${topShop.cnt} gotowych drinków ze średnią oceną ${topShop.avgScore.toFixed(1)}★.`
      });
    }

    // KARTA 3: Aktywne złote pary w barku
    const pairs = [];
    if (ownedNames.gin && ownedNames.tonic) pairs.push('Gin + Tonik');
    if (ownedNames.rum && (ownedNames.cola || cntCitrus > 0)) pairs.push('Rum + Limonka/Cola');
    if (ownedNames.zubrowka && ownedNames.apple) pairs.push('Żubrówka + Jabłko (Szarlotka)');
    if (ownedNames.prosecco && ownedNames.aperol) pairs.push('Prosecco + Aperitivo (Spritz)');
    if (ownedNames.bourbon && cntCitrus > 0) pairs.push('Whisky/Bourbon + Cytrusy (Sour)');
    if (ownedNames.coffee && cntDairy > 0) pairs.push('Kawa + Nabiał (White Russian / Latte)');

    if (pairs.length) {
      cards.push({
        color: '#a78bfa',
        title: 'Najmocniejsze pary na Twojej półce',
        text: `Świetnie ze sobą zagrają: ${pairs.slice(0, 3).join(' · ')}.`
      });
    }

    // KARTA 4: Ostrzeżenie przed kolizją (czego nie mieszać z obecnych zapasów)
    if (cntDairy > 0 && cntCitrus > 0) {
      cards.push({
        color: '#f87171',
        title: 'Uwaga na kolizję: nabiał + kwas',
        text: `Masz jednocześnie ${ownedNames.dairy[0]} i ${ownedNames.citrus[0]} — nie łącz ich w jednej szklance w Kreatorze, bo nabiał natychmiast się zwarzy.`
      });
    }

    return { avgReadyScore, coveragePct, cards: cards.slice(0, 3) };
  }

  // =========================================================================
  // RENDERERY GWIAZDEK I PANELI OCEN
  // =========================================================================
  function renderStarsSvg(score, size = 13, accentColor = '#fbbf24') {
    const val = clamp(Number(score) || 0, 0, 5);
    const fullStarPath = 'M12 2.4l2.92 5.92 6.53.95-4.72 4.6 1.11 6.5L12 17.3l-5.84 3.07 1.11-6.5-4.72-4.6 6.53-.95L12 2.4z';
    const halfStarPath = 'M12 2.4v14.9l-5.84 3.07 1.11-6.5-4.72-4.6 6.53-.95L12 2.4z';
    const stars = [];

    for (let i = 1; i <= 5; i++) {
      const diff = val - (i - 1);
      if (diff >= 0.75) {
        stars.push(`<svg width="${size}" height="${size}" viewBox="0 0 24 24" aria-hidden="true"><path d="${fullStarPath}" fill="${accentColor}" stroke="${accentColor}" stroke-width="1.4" stroke-linejoin="round"/></svg>`);
      } else if (diff >= 0.25) {
        stars.push(`<svg width="${size}" height="${size}" viewBox="0 0 24 24" aria-hidden="true"><path d="${fullStarPath}" fill="rgba(148,163,184,0.18)" stroke="rgba(148,163,184,0.45)" stroke-width="1.4" stroke-linejoin="round"/><path d="${halfStarPath}" fill="${accentColor}"/><path d="${fullStarPath}" fill="none" stroke="${accentColor}" stroke-width="1.2" stroke-linejoin="round" opacity="0.85"/></svg>`);
      } else {
        stars.push(`<svg width="${size}" height="${size}" viewBox="0 0 24 24" aria-hidden="true"><path d="${fullStarPath}" fill="rgba(148,163,184,0.14)" stroke="rgba(148,163,184,0.38)" stroke-width="1.4" stroke-linejoin="round"/></svg>`);
      }
    }
    return `<span class="mb-stars" aria-label="Ocena ${val.toFixed(1)} na 5">${stars.join('')}</span>`;
  }

  function renderCardBadge(rating) {
    if (!rating || rating.empty) return '';
    return `
      <div class="mb-card-rating" title="Ocena silnika: ${rating.overall.toFixed(1)} / 5 · ${esc(rating.verdict)}">
        ${renderStarsSvg(rating.overall, 11, rating.color)}
        <strong style="color:${rating.color};">${rating.overall.toFixed(1)}</strong>
        <span class="mb-card-rating-v">${esc(rating.verdict)}</span>
      </div>
    `;
  }

  function renderRatingPanel(rating, compact = false) {
    if (!rating || rating.empty) {
      return `
        <div class="mb-rating-box is-empty">
          <div class="mb-rating-head">
            <span class="mb-box-label">Ocena silnika</span>
            <span class="mb-muted-sm">— / 5.0</span>
          </div>
          <div class="mb-muted-sm">${esc(rating ? rating.summary : 'Wlej składniki, aby zobaczyć ocenę.')}</div>
        </div>
      `;
    }

    const rowsHtml = rating.rows.map((r) => {
      const pct = Math.round((r.score / 5) * 100);
      return `
        <div class="mb-rating-row" title="${esc(r.note)}">
          <div class="mb-rating-row-top">
            <span class="mb-rating-row-lbl">${esc(r.label)}</span>
            <span class="mb-rating-row-val" style="color:${r.color};">${r.score.toFixed(1)} / 5</span>
          </div>
          <div class="mb-rating-bar">
            <div class="mb-rating-bar-fill" style="width:${pct}%;background:${r.color};"></div>
          </div>
          ${compact ? '' : `<div class="mb-rating-row-note">${esc(r.note)}</div>`}
        </div>
      `;
    }).join('');

    return `
      <div class="mb-rating-box">
        <div class="mb-rating-head">
          <div class="mb-rating-head-left">
            <span class="mb-box-label">Ocena silnika</span>
            <span class="mb-rating-verdict" style="color:${rating.color};border-color:${rating.color}55;background:${rating.color}16;">${esc(rating.verdict)}</span>
          </div>
          <div class="mb-rating-score-wrap">
            ${renderStarsSvg(rating.overall, compact ? 13 : 15, rating.color)}
            <strong class="mb-rating-num" style="color:${rating.color};">${rating.overall.toFixed(1)}</strong>
            <span class="mb-rating-max">/ 5</span>
          </div>
        </div>
        <div class="mb-rating-rows">${rowsHtml}</div>
        <div class="mb-rating-summary">${esc(rating.summary)}</div>
      </div>
    `;
  }

  window.BarRating = Object.freeze({
    evaluate,
    evaluateDrinkCached,
    clearCache,
    computeFlavorProfile,
    suggestIngredientsForCreator,
    computeBarStructure,
    rankShoppingRecommendations,
    diagnoseBar,
    renderStarsSvg,
    renderCardBadge,
    renderRatingPanel
  });
})();
