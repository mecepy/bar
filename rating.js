/* ==========================================================================
   MECEPY BAR — Silnik Automatycznej Oceny Drinków (Gwiazdki + 5 Kategorii)
   Analizuje smak, balans mocy, synergie połączeń, pijalność i podanie.
   Eksport globalny: window.BarRating
   ========================================================================== */
(function () {
  'use strict';

  const CACHE = new Map();

  // --- SŁOWNIKI PROFILI SMAKOWYCH I CHEMICZNYCH ---
  const NON_POTABLE_ING_RE = /(benzyn|paliw|ropa\b|diesel[_\s]?on|1\.9\s*tdi|olej[_\s]?(silnik|naped|przekladn|hamulc|maszyn)|5w30|10w40|naft\w*|rozpuszczaln|rozcienczaln|terpentyn|aceton|denaturat|metanol|borygo|glikol|chlodnic|spryskiwacz|hamulcow|towot|smar\b|piana[_\s]?aktywn|wybielacz|domestos|chlor\w*|detergent|kret do rur|odkamieniacz|zmywacz|plyn do (naczyn|mycia|prania|plukania|podlog|szyb)|kwas (siark|soln|akumulator|azot)|farb[aey]|lakier|klej\b|cement|zapraw|gips|tynk|wd[\s-]?40|odrdzew|silikon|szampon|mydl|zel pod prysznic|pasta do zeb|perfum|dezodorant|antyperspirant|spirytus salicylow|woda utlenion|jodyn|woda[_\s]?basen|kaluz|sciek|trucizn|toksyczn|niezdatn|nie do picia|nie do spozycia|wylacznie wirtualn|myjni)/i;
  const NON_POTABLE_VESSEL_RE = /(wydech|tlumik|kalosz|gumiak|trampek|kapec|kask|kanist|kubik|\bibc\b|basen|wiadr|konewk|butelk[ai]?[_\s]?pet|opon|felg|toalet|kibel|klozet|wann|betoniark|taczk|akwarium|doniczk|popielniczk|miska dla psa|kuwet|nocnik|cystern|szamb|rynn|beczk[ai]?\s*200|zbiornik\s*1000)/i;
  const NON_POTABLE_GARNISH_RE = /(cygar|kiep|papieros|niedopal|popiol|klucz[_\s]?10|klucz plask|srub|nakretk|gwozdz|zapalk|rekawiczk|kaczuszk|kolo[_\s]?ratunk|smar[_\s]?rim|ze smaru|rdza|rdzy|bateri|skarpet|szmat|gabk|szczotk|papier toalet|kabel|drut|blach|pilnik|mlotek)/i;
  const WEIRD_FOOD_RE = /(rosol|woda[_\s]?po[_\s]?ogork|woda[_\s]?po[_\s]?parow|woda[_\s]?z[_\s]?kapust|kapust|maggi|majonez|keczup|ketchup|musztard|veget|kefir|maslank|zurek|bigos|sledz|parowk|kabanos|cebula|kostka[_\s]?rosol|krople[_\s]?zoladk|taniewino|amarena|jabol)/i;
  const SAVORY_OK_RE = /(pomidor|worcester|tabasco|sol\b|pieprz|ogorek|seler|oliwk|barszcz|burak|chrzan|krewetk|boczek)/i;
  const DAIRY_RE = /(mleko|smietan|baileys|advocaat|kefir|jogurt|krowka|krem[_\s]?kokos|kremow|jajk|bialko)/i;
  const PURE_DAIRY_CURDLE_RE = /(mleko|smietan|baileys|advocaat|kefir|jogurt|krowka)/i;
  const CITRUS_ACID_RE = /(cytryn|limonk|grejpfrut|rokitnik|kwasn|lemoniad|radler|marakuj|zurawin|porzeczk|rabarbar|ocet)/i;
  const SWEET_RE = /(syrop|grenadyn|miod|cukier|karmel|wanili|czekolad|kakao|malibu|likier|amaretto|kahlua|baileys|advocaat|krowka|oran[z]?ad|sprite|cola|fanta|somersby|karmi|kompot|guma[_\s]?balon|landrynk|marshmallow|zelki|sweet)/i;
  const BITTER_HERBAL_RE = /(aperol|campari|fernet|jager|unicum|balsam[_\s]?ryski|malort|absynt|angostura|bitter|tonik|wermut|vermouth|chartreuse|benedictine|amaro|suze|cynar|jarzebiak|zio[l]?|pio[l]?un)/i;
  const COFFEE_CHOCO_RE = /(kawa|espresso|kahlua|tia[_\s]?maria|kakao|czekolad|guinness|stout|karmi|mocha|tiramisu)/i;
  const TROPICAL_RE = /(ananas|kokos|malibu|mango|marakuj|banan|papaj|liczi|guawa|midori|melon|arbuz|blue[_\s]?curacao|passoa|falernum|orgeat|rum)/i;
  const BERRY_FRUIT_RE = /(truskawk|malin|jagod|jezyn|wisni|porzeczk|zurawin|granat|brzoskwini|morel|jablk|gruszk|sliwk|aroni|winogron|pomarancz|mandarynk|kompot)/i;
  const BEER_RE = /(piwo|lager|heineken|tyskie|zubr[_\s]?piwo|harnas|perla|guinness|somersby|desperados|captain[_\s]?jack|hero[_\s]?zabka|hardmade|garage|radler|karmi|cydr|stout|ipa|ale)/i;
  const SPARKLING_RE = /(prosecco|szampan|cava|sowieckoje|wino[_\s]?mus|tonik|cola|sprite|woda[_\s]?gaz|woda[_\s]?mineraln|ginger[_\s]?beer|ginger[_\s]?ale|oranzad|oran[_\s]?zielon|energetyk|citrus[_\s]?dew|lonkero|soda|gaz)/i;
  const HOT_BASE_RE = /(herbata|kawa[_\s]?czarna|kakao[_\s]?gorace|rosol|barszcz|kompot[_\s]?susz|woda[_\s]?po[_\s]?parow|grzan)/i;
  const MINT_HERB_RE = /(miet|bazyli|rozmaryn|tymian|lawend|szalwi|sosn|ogorek|imbir|cynamon|anyz|kardamon|gozdzik|galka)/i;
  const SPIRIT_WHISKY_RE = /(whisky|whiskey|bourbon|scotch|rye|starka|brandy|koniak|winiak|calvados|armagnac)/i;
  const SPIRIT_CLEAR_RE = /(wodka|vodka|gin\b|rum[_\s]?bial|tequila|mezcal|pisco|cachaca|soju|sake|baijiu|chacha|arak|brennivin|aquavit|ouzo|samogon|bimber|spirytus|slivovitz|zubrowka)/i;
  const AGED_RUM_RE = /(rum[_\s]?(ciemny|zloty|spiced|overproof)|stroh)/i;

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
      plainWater: id === 'woda' || id === 'woda_gaz' || id === 'woda_z_kranu' || id === 'woda_mineralna_mocna',
      tapWater: id === 'woda_z_kranu',
      extremeSpirit: Number(ing.abv) >= 70,
      isSpirit: Number(ing.abv) >= 25,
      isAlcohol: Number(ing.abv) > 0,
      blob
    };
  }

  function buildCacheKey(spec) {
    const ings = (spec.ingredients || []).map((i) => `${i.id}:${Math.round(Number(i.ml) || 0)}`).join(',');
    const garns = (spec.garnishes || []).slice().sort().join(',');
    const tags = (spec.tags || []).slice().sort().join(',');
    return `${spec.glassId || ''}|${spec.ice || ''}|${spec.mode || ''}|${spec.method || ''}|${ings}|${garns}|${tags}`;
  }

  // --- GŁÓWNA FUNKCJA OCENIAJĄCA ---
  function evaluate(spec, db) {
    if (!spec || !Array.isArray(spec.ingredients) || spec.ingredients.length === 0) {
      return {
        empty: true,
        overall: 0,
        verdict: 'Pusta szklanka',
        color: '#64748b',
        summary: 'Wlej składniki w Kreatorze, aby silnik automatycznie wyliczył ocenę w 5 kategoriach.',
        rows: []
      };
    }

    const metrics = (typeof spec.abv === 'number' && typeof spec.liquidMl === 'number' && typeof spec.fillRatio === 'number')
      ? { abv: spec.abv, liquidMl: spec.liquidMl, fillRatio: spec.fillRatio, isZero: spec.isZero, overflow: spec.overflow }
      : (db && window.BarParser ? window.BarParser.calculateMetrics(spec, db) : { abv: 0, liquidMl: 100, fillRatio: 0.6, isZero: true, overflow: false });

    const glassDef = db && db.glassMap ? db.glassMap.get(spec.glassId) : null;
    const glassBlob = norm(`${spec.glassId || ''} ${glassDef ? `${glassDef.svgType || ''} ${glassDef.name || ''} ${glassDef.desc || ''}` : ''}`);
    const glassCap = glassDef ? Number(glassDef.capacity) || 260 : 260;

    const nonPotableVessel = NON_POTABLE_VESSEL_RE.test(glassBlob);
    const jokeVessel = nonPotableVessel || glassCap > 2000 || /(musztardowk|sloik|termos[_\s]?budowlan)/i.test(glassBlob);

    const garnishDefs = (spec.garnishes || []).map((gid) => (db && db.garnishMap ? db.garnishMap.get(gid) : null) || { id: gid, name: gid });
    let nonPotableGarnishCount = 0;
    let jokeGarnishCount = 0;
    let savoryGarnishCount = 0;
    let goodGarnishCount = 0;

    garnishDefs.forEach((g) => {
      const gb = norm(`${g.id || ''} ${g.name || ''} ${g.subgroup || ''} ${g.desc || ''}`);
      if (NON_POTABLE_GARNISH_RE.test(gb) || NON_POTABLE_ING_RE.test(gb)) {
        nonPotableGarnishCount++;
      } else if (norm(g.subgroup || '') === 'beka' || WEIRD_FOOD_RE.test(gb)) {
        jokeGarnishCount++;
        if (SAVORY_OK_RE.test(gb) || WEIRD_FOOD_RE.test(gb)) savoryGarnishCount++;
      } else {
        goodGarnishCount++;
        if (SAVORY_OK_RE.test(gb)) savoryGarnishCount++;
      }
    });

    // Zbieranie udziałów profili smakowych
    const totalMl = Math.max(1, metrics.liquidMl || spec.ingredients.reduce((s, i) => s + (Number(i.ml) || 0), 0));
    const shares = {
      nonPotable: 0, weirdFood: 0, savory: 0, dairy: 0, curdleDairy: 0,
      citrus: 0, sweet: 0, bitter: 0, coffeeChoco: 0, tropical: 0,
      fruit: 0, beer: 0, sparkling: 0, hotBase: 0, mintHerb: 0,
      whiskyBrandy: 0, clearSpirit: 0, agedRum: 0, plainWater: 0,
      tapWater: 0, extremeSpirit: 0, spirit: 0, syrup: 0
    };

    const ingIds = new Set();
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

      ingIds.add(def.id);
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
      if (p.citrus) shares.citrus += frac;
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
    });

    const opts = spec.options || {};
    if (opts.nie_do_picia || opts.toxic || opts.niedopicia) hasNonPotableIng = true;

    const tags = Array.isArray(spec.tags) ? spec.tags.map(norm) : [];
    const isClassicTagged = tags.includes('klasyk');
    const isBekaTagged = tags.includes('beka') || tags.includes('absurd');
    const isHotDrink = spec.method === 'na_cieplo' || spec.mode === 'hot' || shares.hotBase > 0.35;
    const isShot = spec.glassId === 'shot' || spec.glassId === 'shooter' || glassCap <= 90;
    const isBloodyMaryLike = (ingIds.has('sok_pomidor') || ingIds.has('barszcz_czerwony')) && shares.sweet < 0.08 && shares.dairy === 0 && shares.coffeeChoco === 0;
    const isLongIslandLike = ingIds.has('cola') && shares.citrus > 0.04 && distinctAlcohols >= 4;

    // =====================================================================
    // KATEGORIA 1: HARMONIA SMAKU (0.0 – 5.0)
    // =====================================================================
    let taste = 3.6;
    let tasteNote = 'Zrównoważony profil smakowy.';

    if (hasNonPotableIng) {
      taste = Math.max(0.1, 0.4 - shares.nonPotable * 0.3);
      tasteNote = 'Składniki techniczne/chemiczne — absolutnie nie do picia.';
    } else {
      // Złoty balans słodko-kwaśny
      if (shares.sweet >= 0.07 && shares.citrus >= 0.07) {
        taste += 0.65;
        tasteNote = 'Świetny balans słodyczy i kwasowości.';
      } else if (shares.bitter >= 0.08 && (shares.sweet >= 0.1 || shares.sparkling >= 0.25)) {
        taste += 0.55;
        tasteNote = 'Przyjemna goryczka dobrze przełamana słodyczą lub bąbelkami.';
      } else if (shares.coffeeChoco >= 0.15 && (shares.dairy >= 0.1 || shares.sweet >= 0.12)) {
        taste += 0.6;
        tasteNote = 'Aksamitny, deserowy profil kawowo-kremowy.';
      } else if (isBloodyMaryLike) {
        taste += 0.5;
        tasteNote = 'Wyrazisty, dobrze przyprawiony profil wytrawny.';
      } else if (shares.tropical >= 0.25 && (shares.fruit >= 0.2 || shares.citrus >= 0.06)) {
        taste += 0.5;
        tasteNote = 'Soczysty, egzotyczny profil owocowy.';
      } else if (shares.sparkling >= 0.35 && (shares.citrus >= 0.04 || shares.fruit >= 0.15 || shares.bitter >= 0.06)) {
        taste += 0.45;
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

      // Kary za kolizje smakowe
      if (shares.curdleDairy > 0.08 && shares.citrus > 0.08) {
        taste -= 1.6;
        tasteNote = 'Kolizja: nabiał z kwaśnymi cytrusami lub sokiem się zwarzy.';
      }
      if (shares.curdleDairy > 0.08 && (shares.beer > 0.15 || ingIds.has('cola') || shares.sparkling > 0.35)) {
        taste -= 1.1;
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
        taste -= 1.4;
        tasteNote = 'Zderzenie wytrawnych/słonych nut ze słodyczą, kawą lub mlekiem.';
      }
      if (shares.coffeeChoco > 0.15 && shares.citrus > 0.18 && !ingIds.has('tonik')) {
        taste -= 0.9;
        tasteNote = 'Kawa lub kakao gryzą się z dużą ilością kwaśnych soków.';
      }
      if (shares.syrup > 0.45 && distinctIngredients > 1) {
        taste -= 1.1;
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
        alcohol = 4.6;
        alcoholNote = 'Świetna propozycja 0% — zero procentów, pełny smak.';
      } else {
        alcohol = 3.8;
        alcoholNote = 'Napój bezalkoholowy 0%.';
      }
    } else if (isShot) {
      if (abv >= 14 && abv <= 42) { alcohol = 4.5; alcoholNote = `Klasyczna moc shota (${abv.toFixed(1)}% ABV).`; }
      else if (abv > 42 && abv <= 55) { alcohol = 3.6; alcoholNote = `Bardzo mocny shot (${abv.toFixed(1)}% ABV) — mocno grzeje.`; }
      else if (abv > 55) { alcohol = 1.9; alcoholNote = `Ekstremalna moc (${abv.toFixed(1)}% ABV) — pali przełyk.`; }
      else { alcohol = 3.9; alcoholNote = `Łagodny, deserowy shot (${abv.toFixed(1)}% ABV).`; }
    } else {
      // Długie i średnie koktajle
      const isSpiritForward = (spec.glassId === 'rocks' || spec.glassId === 'martini' || spec.glassId === 'coupe' || spec.glassId === 'snifter' || spec.glassId === 'glencairn' || spec.glassId === 'grappa_glass');
      if (abv >= 5 && abv <= 22) {
        alcohol = 4.6;
        alcoholNote = `Idealnie zbalansowana moc (${abv.toFixed(1)}% ABV) do spokojnego picia.`;
      } else if (abv > 22 && abv <= 34) {
        alcohol = isSpiritForward ? 4.4 : 3.5;
        alcoholNote = isSpiritForward
          ? `Mocny, degustacyjny koktajl (${abv.toFixed(1)}% ABV).`
          : `Wyraźnie czuć alkohol (${abv.toFixed(1)}% ABV) w dużej porcji.`;
      } else if (abv > 34 && abv <= 46) {
        alcohol = (isSpiritForward && totalMl <= 110) ? 3.8 : 2.3;
        alcoholNote = `Bardzo wysoka moc (${abv.toFixed(1)}% ABV) — dominuje smak alkoholu.`;
      } else if (abv > 46) {
        alcohol = Math.max(0.5, 1.5 - (abv - 46) * 0.03);
        alcoholNote = `Ekstremalne stężenie (${abv.toFixed(1)}% ABV) w dużej objętości.`;
      } else {
        alcohol = 4.2;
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
      // Rozpoznane złote synergie barmańskie
      let bonusPairs = 0;
      if ((ingIds.has('rum_bialy') || ingIds.has('rum_ciemny') || ingIds.has('rum_zloty')) && (ingIds.has('sok_limonka') || ingIds.has('cola') || ingIds.has('sok_ananas') || ingIds.has('krem_kokos'))) bonusPairs++;
      if ((ingIds.has('gin') || ingIds.has('gin_rozowy')) && (ingIds.has('tonik') || ingIds.has('sok_cytryna') || ingIds.has('sok_limonka') || ingIds.has('campari') || ingIds.has('wermut_slodki') || ingIds.has('wermut_wytrawny'))) bonusPairs++;
      if ((ingIds.has('wodka') || ingIds.has('wodka_cytr') || ingIds.has('wodka_pieprz')) && (ingIds.has('sok_zurawina') || ingIds.has('sok_pom') || ingIds.has('ginger_beer') || ingIds.has('kahlua') || ingIds.has('sok_pomidor') || ingIds.has('napoj_jablko_mieta'))) bonusPairs++;
      if ((ingIds.has('tequila_srebrna') || ingIds.has('tequila_zlota') || ingIds.has('mezcal')) && (ingIds.has('sok_limonka') || ingIds.has('triple_sec') || ingIds.has('sok_grejpfrut') || ingIds.has('soda_grejpfrut') || ingIds.has('grenadyna'))) bonusPairs++;
      if (shares.whiskyBrandy > 0.15 && (ingIds.has('angostura') || ingIds.has('wermut_slodki') || ingIds.has('sok_cytryna') || ingIds.has('cola') || ingIds.has('ginger_ale') || ingIds.has('syrop_miod') || ingIds.has('syrop_klonowy') || ingIds.has('syrop_sosnowy'))) bonusPairs++;
      if ((ingIds.has('prosecco') || ingIds.has('szampan') || ingIds.has('sowieckoje')) && (ingIds.has('aperol') || ingIds.has('syrop_bez') || ingIds.has('sok_pom') || ingIds.has('sok_granat') || ingIds.has('puree_brzoskwinia'))) bonusPairs++;
      if (ingIds.has('zubrowka') && (ingIds.has('sok_jablko') || ingIds.has('napoj_jablko_mieta'))) bonusPairs++;
      if (shares.coffeeChoco > 0.12 && (ingIds.has('baileys') || ingIds.has('kahlua') || ingIds.has('wodka') || ingIds.has('rum_ciemny') || ingIds.has('smietanka') || ingIds.has('mleko'))) bonusPairs++;
      if (shares.beer > 0.25 && (ingIds.has('syrop_malina') || ingIds.has('syrop_imbir') || ingIds.has('sok_limonka') || ingIds.has('lemoniada') || ingIds.has('cydr'))) bonusPairs++;

      if (bonusPairs >= 2) {
        synergy += 0.95;
        synergyNote = 'Klasyczna, sprawdzona harmonia składników najwyższej próby.';
      } else if (bonusPairs === 1) {
        synergy += 0.6;
        synergyNote = 'Bardzo udane, sprawdzone połączenie składników.';
      }

      // Kociołek Panoramixa: mieszanie wielu przypadkowych alkoholi naraz
      if (distinctAlcohols >= 4 && !isLongIslandLike) {
        synergy -= 1.05;
        synergyNote = 'Zbyt wiele różnych alkoholi naraz — smaki zaczynają się gryźć.';
      } else if (distinctAlcohols === 3 && spiritFamilies.size >= 3 && !isLongIslandLike) {
        synergy -= 0.55;
        synergyNote = 'Mieszanie różnych baz alkoholowych bywa ryzykowne.';
      }

      // Piwo + mleko/kawa/wermut/wino (poza Black & Tan, Irish Car Bomb, Snakebite)
      if (shares.beer > 0.2 && shares.dairy > 0.08 && !ingIds.has('guinness')) {
        synergy -= 1.25;
        synergyNote = 'Jasne piwo słabo łączy się z nabiałem i ciężkimi kremami.';
      }
      if (shares.beer > 0.25 && (ingIds.has('wodka') || ingIds.has('bimber_dziadka') || ingIds.has('samogon'))) {
        synergy -= 0.65;
        synergyNote = 'Połączenie piwa z czystym mocnym destylatem jest brutalne (styl Jorsz/U-Boot).';
      }

      // Zbyt dużo składników w chaosie
      if (distinctIngredients >= 8 && !isClassicTagged) {
        synergy -= 0.7;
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
        drinkability -= 1.2;
        drinkabilityNote = 'Lód wrzucony do gorącego napoju psuje temperaturę i teksturę.';
      }
      if (!isHotDrink && !isShot && shares.beer < 0.4 && (!spec.ice || spec.ice === 'none') && spec.glassId !== 'martini' && spec.glassId !== 'coupe' && spec.glassId !== 'flute' && spec.glassId !== 'snifter' && spec.glassId !== 'glencairn' && spec.glassId !== 'grappa_glass' && spec.glassId !== 'wine_glass') {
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
        drinkability -= 1.4;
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
      if (goodGarnishCount >= 2) {
        presentation += 0.8;
        presentationNote = 'Bogata, efektowna dekoracja jak z profesjonalnego cocktail baru.';
      } else if (goodGarnishCount === 1) {
        presentation += 0.45;
        presentationNote = 'Estetyczna dekoracja dobrze domyka wygląd szkła.';
      } else {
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
      overall,
      verdict: verdictObj.label,
      color: verdictObj.color,
      summary,
      rows
    };
  }

  function evaluateDrinkCached(spec, db) {
    if (!spec) return evaluate(spec, db);
    const key = spec.id && typeof spec.abv === 'number' ? `d:${spec.id}` : buildCacheKey(spec);
    if (CACHE.has(key)) return CACHE.get(key);
    const res = evaluate(spec, db);
    if (CACHE.size > 2500) CACHE.clear();
    CACHE.set(key, res);
    return res;
  }

  function clearCache() {
    CACHE.clear();
  }

  // --- RENDEROWANIE GWIAZDEK SVG (ZERO EMOTEK, ZERO KOLIZJI ID) ---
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
    renderStarsSvg,
    renderCardBadge,
    renderRatingPanel
  });
})();
