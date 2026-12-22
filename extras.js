/* ==========================================================================
   MECEPY BAR 2.5 — Moduł Funkcji Zaawansowanych (extras.js)
   - Ukryty selektor 200+ motywów (5× klik w chip motywu lub wpisanie "motyw")
   - Udostępnianie drinków i miksów z Kreatora przez URL (#drink= / #mix=)
   - Kalkulator Imprezowy + Koszyk Zakupowy z przeliczaniem na butelki/kartony
   - Porównywarka 2 Drinków (Tryb VS) z lustrzanymi paskami 5 ocen
   - Pełnoekranowa Karta Menu na domówkę (TV / Monitor)
   - Inspektor jakości biblioteka.txt + Backup/Import JSON (PC ↔ Telefon)
   Eksport globalny: window.BarExtras
   ========================================================================== */
(function () {
  'use strict';

  const CART_STORAGE_KEY = 'mecepy_bar_cart_v1';
  const SECRET_CLICKS_NEEDED = 5;

  const xState = {
    host: null,
    themeUnlocked: false,
    secretClickCount: 0,
    secretClickTimer: null,
    typedBuffer: '',
    vsIds: [null, null],
    cart: [], // [{ drinkId, qty }]
    cartSubtractBar: true,
    mcCategory: 'all',
    hashHandledOnce: false
  };

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  function sfx() {
    return window.BarSound || null;
  }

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

  function toast(msg, type = 'info') {
    if (xState.host && typeof xState.host.showToast === 'function') {
      xState.host.showToast(msg, type);
    }
  }

  // --- PAMIĘĆ KOSZYKA IMPREZOWEGO ---
  function loadCart() {
    try {
      const raw = JSON.parse(localStorage.getItem(CART_STORAGE_KEY) || '[]');
      if (Array.isArray(raw)) {
        xState.cart = raw
          .filter((r) => r && r.drinkId && Number(r.qty) > 0)
          .map((r) => ({ drinkId: String(r.drinkId), qty: Math.max(1, Math.min(30, Math.round(Number(r.qty)))) }));
      }
    } catch (e) {
      xState.cart = [];
    }
  }

  function saveCart() {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(xState.cart));
    } catch (e) {}
  }

  // =========================================================================
  // 1. UKRYTY WYBÓR MOTYWÓW (DOMYŚLNIE NIEWIDOCZNY DLA GOŚCI)
  // =========================================================================
  function syncHiddenThemeControls() {
    const unlocked = xState.themeUnlocked;
    const search = $('#popThemeSearch');
    const list = $('#popThemeList');
    const miniActions = $('.mb-pop-mini-actions');
    const titleEl = $('.mb-pop-sec .mb-pop-title');

    if (search) search.style.display = unlocked ? 'block' : 'none';
    if (list) list.style.display = unlocked ? 'flex' : 'none';
    if (miniActions) miniActions.style.display = unlocked ? 'inline-flex' : 'none';
    if (titleEl) titleEl.textContent = unlocked ? 'Ukryty wybór motywów' : 'Aktywny motyw';

    const chip = $('#sidebarThemeChip');
    if (chip) {
      chip.style.cursor = 'pointer';
      chip.title = unlocked ? 'Tryb wyboru motywów odblokowany' : '';
    }
  }

  function unlockSecretThemePicker(openPopover = false) {
    if (!xState.themeUnlocked) {
      xState.themeUnlocked = true;
      syncHiddenThemeControls();
      renderSecretThemeList('');
      if (sfx()) sfx().playSuccess();
      toast('Odblokowano ukryty wybór motywów w Ustawieniach.', 'ok');
    }

    if (openPopover) {
      const pop = $('#hudSettingsPopover');
      const btn = $('#btnHudSettings');
      if (pop && !pop.classList.contains('open')) {
        pop.classList.add('open');
        if (btn) {
          btn.classList.add('is-active');
          btn.setAttribute('aria-expanded', 'true');
        }
      }
      const search = $('#popThemeSearch');
      if (search) {
        search.value = '';
        renderSecretThemeList('');
        setTimeout(() => search.focus(), 40);
      }
    }
  }

  function renderSecretThemeList(query = '') {
    if (!xState.themeUnlocked) return;
    const listEl = $('#popThemeList');
    if (!listEl) return;

    const api = window.MECEPY_THEMES;
    if (!api || !api.THEMES) {
      listEl.innerHTML = '<div class="mb-muted-sm" style="padding:6px;">Moduł motywy.js nie został załadowany.</div>';
      return;
    }

    const q = norm(query);
    const activeSeason = String(document.documentElement.getAttribute('data-season') || '');
    const entries = Object.entries(api.THEMES);
    const rows = [];

    for (let i = 0; i < entries.length; i++) {
      const [key, cfg] = entries[i];
      const name = cfg.menuPL || (cfg.pl ? cfg.pl.split(' • ')[0] : key);
      const hay = norm(`${name} ${key} ${cfg.dateLabel || ''} ${cfg.badge || ''}`);
      if (q && !hay.includes(q)) continue;
      const col = cfg.color || '#38bdf8';
      const isActive = activeSeason === key;
      rows.push(`
        <button type="button" class="mb-pop-theme-item ${isActive ? 'active' : ''}" data-pick-theme="${esc(key)}" style="--th-col:${esc(col)};">
          <span class="mb-pop-theme-left">
            <span class="mb-pop-theme-dot"></span>
            <span class="mb-pop-theme-name">${esc(name)}</span>
          </span>
          <span class="mb-pop-theme-tag">${esc(cfg.dateLabel || cfg.badge || '')}</span>
        </button>
      `);
    }

    listEl.innerHTML = rows.length
      ? rows.slice(0, 80).join('')
      : '<div class="mb-muted-sm" style="padding:6px;">Brak pasującego motywu.</div>';
  }

  function applySecretThemeChoice(mode, key = null) {
    const api = window.MECEPY_THEMES;
    if (!api) {
      toast('Brak załadowanego skryptu motywy.js.', 'warn');
      return;
    }

    if (mode === 'auto') {
      if (typeof api.resetAuto === 'function') api.resetAuto();
      if (xState.host && xState.host.syncThemeFromExternal) xState.host.syncThemeFromExternal(true);
      if (sfx()) sfx().playClick();
      toast('Przywrócono automatyczny motyw na bieżący dzień.', 'ok');
    } else if (mode === 'random') {
      const keys = Object.keys(api.THEMES || {});
      if (!keys.length) return;
      const rndKey = keys[Math.floor(Math.random() * keys.length)];
      if (typeof api.previewSpecial === 'function') api.previewSpecial(rndKey);
      if (xState.host && xState.host.syncThemeFromExternal) xState.host.syncThemeFromExternal(true);
      if (sfx()) sfx().playTabSwitch();
      const cfg = api.THEMES[rndKey];
      toast(`Wylosowano motyw: ${(cfg && cfg.menuPL) || rndKey}`, 'ok');
    } else if (mode === 'pick' && key && api.THEMES && api.THEMES[key]) {
      if (typeof api.previewSpecial === 'function') api.previewSpecial(key);
      if (xState.host && xState.host.syncThemeFromExternal) xState.host.syncThemeFromExternal(true);
      if (sfx()) sfx().playClick();
      const cfg = api.THEMES[key];
      toast(`Aktywowano motyw: ${(cfg && cfg.menuPL) || key}`, 'ok');
    }

    renderSecretThemeList($('#popThemeSearch') ? $('#popThemeSearch').value : '');
  }

  // =========================================================================
  // 2. UDOSTĘPNIANIE LINKIEM (#drink= ORAZ #mix= UTF-8 BASE64URL)
  // =========================================================================
  function encodeBase64Url(obj) {
    const json = JSON.stringify(obj);
    const bytes = new TextEncoder().encode(json);
    let bin = '';
    for (let i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
    return btoa(bin).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/g, '');
  }

  function decodeBase64Url(str) {
    let b64 = String(str || '').replace(/-/g, '+').replace(/_/g, '/');
    while (b64.length % 4) b64 += '=';
    const bin = atob(b64);
    const bytes = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
    const json = new TextDecoder().decode(bytes);
    return JSON.parse(json);
  }

  function buildBasePageUrl() {
    return `${window.location.origin}${window.location.pathname}`;
  }

  function packMixPayload(spec, customName = '') {
    return {
      v: 2,
      n: String(customName || spec.name || '').slice(0, 60),
      g: spec.glassId || 'rocks',
      i: spec.ice || 'cubes',
      m: spec.mode || 'mixed',
      l: (spec.ingredients || []).slice(0, 14).map((row) => [row.id, Math.round(Number(row.ml) || 0)]),
      d: (spec.garnishes || []).slice(0, 8)
    };
  }

  function shareDrink(drink) {
    if (!drink || !xState.host) return;
    let url = '';
    if (drink.isCustomUser) {
      const token = encodeBase64Url(packMixPayload(drink, drink.name));
      url = `${buildBasePageUrl()}#mix=${token}`;
    } else {
      url = `${buildBasePageUrl()}#drink=${encodeURIComponent(drink.id)}`;
    }
    xState.host.copyToClipboard(url, `Skopiowano link do „${drink.name}”!`);
  }

  function shareCreatorMix(spec, customName = '') {
    if (!spec || !spec.ingredients || !spec.ingredients.length || !xState.host) {
      if (sfx()) sfx().playWarn();
      toast('Wlej najpierw składniki do szklanki, aby wygenerować link.', 'warn');
      return;
    }
    const token = encodeBase64Url(packMixPayload(spec, customName));
    const url = `${buildBasePageUrl()}#mix=${token}`;
    xState.host.copyToClipboard(url, 'Skopiowano link do Twojego miksu z Kreatora!');
  }

  function handleIncomingHash() {
    if (!xState.host) return;
    const db = xState.host.getDb();
    if (!db) return;

    const rawHash = String(window.location.hash || '').replace(/^#/, '').trim();
    if (!rawHash) return;

    if (rawHash.startsWith('drink=')) {
      const id = decodeURIComponent(rawHash.slice(6)).trim();
      const drink = xState.host.findDrinkById(id);
      if (drink) {
        xState.host.openDrinkModal(drink.id);
        toast(`Otwarto udostępniony drink: ${drink.name}`, 'ok');
      } else {
        toast('Nie znaleziono drinka z linku w obecnej bibliotece.', 'warn');
      }
      return;
    }

    if (rawHash.startsWith('mix=')) {
      try {
        const payload = decodeBase64Url(rawHash.slice(4));
        if (!payload || !Array.isArray(payload.l) || !payload.l.length) return;
        const ings = payload.l
          .map((pair) => {
            const rawId = Array.isArray(pair) ? pair[0] : pair.id;
            const ml = Array.isArray(pair) ? pair[1] : pair.ml;
            const resolved = window.BarParser ? window.BarParser.resolveIngredientId(rawId, db.ingredientMap) : rawId;
            return { id: resolved, ml: Math.max(5, Math.min(5000, Number(ml) || 30)) };
          })
          .filter((row) => row.id && db.ingredientMap.has(row.id));

        if (!ings.length) {
          toast('Link nie zawiera rozpoznawalnych składników.', 'warn');
          return;
        }

        const spec = {
          name: payload.n || 'Udostępniony miks',
          glassId: db.glassMap.has(payload.g) ? payload.g : 'rocks',
          ice: ['none', 'cubes', 'big_cube', 'crushed', 'frozen'].includes(payload.i) ? payload.i : 'cubes',
          mode: ['mixed', 'layered', 'gradient'].includes(payload.m) ? payload.m : 'mixed',
          ingredients: ings,
          garnishes: Array.isArray(payload.d) ? payload.d.filter((gid) => db.garnishMap.has(gid)) : []
        };

        xState.host.loadSharedMixInCreator(spec);
      } catch (err) {
        toast('Nieprawidłowy lub uszkodzony link udostępnionego miksu.', 'error');
      }
    }
  }

  // =========================================================================
  // 3. KALKULATOR IMPREZOWY I KOSZYK ZAKUPOWY (PRZELICZNIK NA OPAKOWANIA)
  // =========================================================================
  function formatRealPackage(ing, totalMl) {
    const ml = Math.ceil(Number(totalMl) || 0);
    if (ml <= 0) return '0 ml';

    const id = String(ing.id || '').toLowerCase();
    const cat = ing.category || 'sok';
    const blob = norm(`${id} ${ing.name || ''}`);

    // Świeże soki cytrusowe — podajemy też liczbę owoców
    if (/sok_limonk/.test(id) && !id.includes('butelka')) {
      const fruits = Math.max(1, Math.ceil(ml / 28));
      return `~${fruits} ${fruits === 1 ? 'limonka' : (fruits < 5 ? 'limonki' : 'limonek')}`;
    }
    if (/sok_cytryn/.test(id) && !id.includes('butelka')) {
      const fruits = Math.max(1, Math.ceil(ml / 42));
      return `~${fruits} ${fruits === 1 ? 'cytryna' : (fruits < 5 ? 'cytryny' : 'cytryn')}`;
    }
    if (/espresso/.test(id)) {
      const shots = Math.max(1, Math.ceil(ml / 35));
      return `${shots}× espresso`;
    }

    // Piwa i cydry (0.5 L)
    if (/(piwo|tyskie|heineken|zubr_piwo|harnas|perla|guinness|somersby|desperados|captain_jack|hero_zabka|hardmade|garage|radler|cydr|karmi)/.test(blob)) {
      const cans = Math.max(1, Math.ceil(ml / 500));
      return `${cans}× 0.5 L`;
    }

    // Wina, Prosecco, szampan (0.75 L)
    if (/(wino|prosecco|szampan|cava|sowieckoje|port_|sherry_|wermut|lillet)/.test(blob)) {
      const bots = Math.max(1, Math.ceil(ml / 750));
      return `${bots}× but. 0.75 L`;
    }

    // Alkohole mocne i likiery (0.5 L / 0.7 L)
    if (cat === 'alkohol' || cat === 'likier') {
      if (ml <= 200) return '1× małpka 0.2 L';
      if (ml <= 500) return '1× but. 0.5 L';
      if (ml <= 700) return '1× but. 0.7 L';
      const b700 = Math.ceil(ml / 700);
      return `${b700}× but. 0.7 L`;
    }

    // Syropy (0.25 L / 0.5 L / 0.7 L)
    if (cat === 'syrop') {
      if (ml <= 250) return '1× but. 0.25 L';
      if (ml <= 500) return '1× but. 0.5 L';
      return `${Math.ceil(ml / 700)}× but. 0.7 L`;
    }

    // Napoje gazowane i energetyki
    if (cat === 'gazowane') {
      if (/energetyk|yakult|club_mate/.test(blob)) {
        const step = /energetyk/.test(blob) ? 250 : 330;
        return `${Math.max(1, Math.ceil(ml / step))}× puszka`;
      }
      if (ml <= 500) return '1× but. 0.5 L';
      if (ml <= 1000) return '1× but. 1 L';
      return `${Math.ceil(ml / 1500)}× but. 1.5 L`;
    }

    // Soki, mleko, nabiał (kartony 1 L lub mniejsze opakowania dla kremów)
    if (cat === 'sok') {
      if (/smietanka|krem_kokos|skondensow/.test(blob)) {
        const packs = Math.max(1, Math.ceil(ml / 200));
        return `${packs}× op. 200 ml`;
      }
      if (ml <= 330) return '1× mały karton 0.33 L';
      const cartons = Math.max(1, Math.ceil(ml / 1000));
      return `${cartons}× karton 1 L`;
    }

    return `${ml} ml`;
  }

  function updateCartBadge() {
    const totalServings = xState.cart.reduce((s, r) => s + r.qty, 0);
    const numEl = $('#hudCartCount');
    const btn = $('#btnHudCart');
    if (numEl) numEl.textContent = String(totalServings);
    if (btn) btn.classList.toggle('has-items', totalServings > 0);
  }

  function addToCart(drinkId, qty = 2) {
    if (!drinkId || !xState.host) return;
    const drink = xState.host.findDrinkById(drinkId);
    if (!drink) return;

    const existing = xState.cart.find((r) => r.drinkId === drinkId);
    if (existing) {
      existing.qty = Math.min(30, existing.qty + qty);
    } else {
      xState.cart.push({ drinkId, qty: Math.max(1, Math.min(30, qty)) });
    }
    saveCart();
    updateCartBadge();
    if (sfx()) sfx().playBottlePlace(true);
    toast(`Dodano „${drink.name}” (${existing ? existing.qty : qty} porcje) do listy imprezowej.`, 'ok');
    if ($('#partyCartModal') && $('#partyCartModal').classList.contains('open')) {
      renderCartModal();
    }
  }

  function adjustCartQty(drinkId, delta) {
    const idx = xState.cart.findIndex((r) => r.drinkId === drinkId);
    if (idx < 0) return;
    const next = xState.cart[idx].qty + delta;
    if (next <= 0) {
      xState.cart.splice(idx, 1);
      if (sfx()) sfx().playBottlePlace(false);
    } else {
      xState.cart[idx].qty = Math.min(30, next);
      if (sfx()) sfx().playClick();
    }
    saveCart();
    updateCartBadge();
    renderCartModal();
  }

  function clearCart() {
    if (!xState.cart.length) return;
    xState.cart = [];
    saveCart();
    updateCartBadge();
    if (sfx()) sfx().playClear();
    renderCartModal();
    toast('Wyczyszczono Kalkulator Imprezowy.');
  }

  function computeCartShoppingData() {
    if (!xState.host) return { drinks: [], items: [], totalServings: 0, totalLiters: 0 };
    const db = xState.host.getDb();
    if (!db) return { drinks: [], items: [], totalServings: 0, totalLiters: 0 };

    const ingTotals = new Map();
    const resolvedDrinks = [];
    let totalServings = 0;
    let totalMlAll = 0;

    xState.cart.forEach((entry) => {
      const drink = xState.host.findDrinkById(entry.drinkId);
      if (!drink) return;
      resolvedDrinks.push({ drink, qty: entry.qty });
      totalServings += entry.qty;
      totalMlAll += (drink.liquidMl || 0) * entry.qty;

      (drink.ingredients || []).forEach((row) => {
        const ml = Math.max(0, (Number(row.ml) || 0) * entry.qty);
        if (ml <= 0) return;
        const cur = ingTotals.get(row.id) || 0;
        ingTotals.set(row.id, cur + ml);
      });
    });

    const items = [];
    ingTotals.forEach((ml, id) => {
      const def = db.ingredientMap.get(id) || { id, name: id, category: 'dodatek', color: '#94a3b8', abv: 0 };
      const inBar = xState.host.hasIngredientInBar(id);
      if (xState.cartSubtractBar && inBar) return;
      items.push({
        id,
        ing: def,
        ml: Math.round(ml),
        pkg: formatRealPackage(def, ml),
        inBar
      });
    });

    items.sort((a, b) => {
      const oa = (a.ing.catMeta && a.ing.catMeta.order) || 9;
      const ob = (b.ing.catMeta && b.ing.catMeta.order) || 9;
      return (oa - ob) || (b.ml - a.ml);
    });

    return {
      drinks: resolvedDrinks,
      items,
      totalServings,
      totalLiters: Math.round((totalMlAll / 1000) * 10) / 10
    };
  }

  function renderCartModal() {
    const db = xState.host ? xState.host.getDb() : null;
    if (!db) return;

    const data = computeCartShoppingData();
    if ($('#cartSubtractBar')) $('#cartSubtractBar').checked = xState.cartSubtractBar;
    if ($('#btnCartClear')) $('#btnCartClear').disabled = data.drinks.length === 0;
    if ($('#btnCartCopy')) $('#btnCartCopy').disabled = data.items.length === 0;

    if ($('#cartSummaryStats')) {
      $('#cartSummaryStats').textContent = data.drinks.length
        ? `Łącznie ${data.totalServings} porcji (${data.drinks.length} rodzajów drinków) · ~${data.totalLiters.toFixed(1)} L płynu · ${data.items.length} pozycji na liście zakupów`
        : 'Dodaj drinki przyciskiem „+ Na imprezę” w szczegółach dowolnego przepisu, aby zsumować zakupy.';
    }

    const dList = $('#cartDrinksList');
    if (dList) {
      dList.innerHTML = data.drinks.length
        ? data.drinks.map(({ drink, qty }) => `
            <div class="mb-cart-row">
              <div class="mb-cart-row-left">
                <div class="mb-cart-mini-svg">${window.BarVisualizer.renderDrinkSvg(drink, db, { compact: true })}</div>
                <div style="min-width:0;">
                  <strong style="font-size:0.84rem;display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${esc(drink.name)}</strong>
                  <span class="mb-muted-sm">${Math.round(drink.liquidMl * qty)} ml łącznie · ${drink.isZero ? '0%' : `${drink.abv.toFixed(1)}% ABV`}</span>
                </div>
              </div>
              <div class="mb-cart-qty">
                <button type="button" class="mb-mini-btn" data-cart-adj="${esc(drink.id)}" data-delta="-1" title="Mniej porcji">−</button>
                <span class="mb-cart-qty-num">${qty}×</span>
                <button type="button" class="mb-mini-btn" data-cart-adj="${esc(drink.id)}" data-delta="1" title="Więcej porcji">+</button>
                <button type="button" class="mb-mini-btn is-del" data-cart-adj="${esc(drink.id)}" data-delta="-999" title="Usuń z listy">×</button>
              </div>
            </div>
          `).join('')
        : '<div class="mb-empty-sm">Koszyk imprezowy jest pusty. Otwórz dowolny drink w Katalogu i kliknij „+ Na imprezę”.</div>';
    }

    const sList = $('#cartShoppingList');
    if (sList) {
      sList.innerHTML = data.items.length
        ? data.items.map((item) => `
            <div class="mb-cart-shop-row">
              <span style="display:inline-flex;align-items:center;gap:8px;min-width:0;">
                <span class="mb-color-swatch" style="background:${esc(item.ing.color)};width:11px;height:11px;"></span>
                <span style="font-weight:700;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${esc(item.ing.name)}</span>
                <span class="mb-muted-sm">(${item.ml} ml)</span>
              </span>
              <span class="mb-cart-pkg">${esc(item.pkg)}</span>
            </div>
          `).join('')
        : (data.drinks.length
            ? '<div class="mb-empty-sm">Masz już wszystkie składniki w Moim Barku! Odznacz „Pomiń to, co mam w Barku”, aby zobaczyć pełne zapotrzebowanie.</div>'
            : '<div class="mb-empty-sm">Lista zakupów pojawi się tutaj automatycznie po dodaniu drinków.</div>');
    }
  }

  function openCartModal() {
    if (xState.host) xState.host.closeSettingsPopover();
    renderCartModal();
    const m = $('#partyCartModal');
    if (m) m.classList.add('open');
    if (sfx()) sfx().playClick();
  }

  function copyCartShoppingText() {
    const data = computeCartShoppingData();
    if (!data.items.length || !xState.host) return;

    const lines = [
      `=== LISTA ZAKUPÓW NA IMPREZĘ (${data.totalServings} porcji · ~${data.totalLiters.toFixed(1)} L) ===`,
      'Wybrane drinki: ' + data.drinks.map((d) => `${d.drink.name} (${d.qty}×)`).join(', '),
      ''
    ];

    let lastCat = '';
    data.items.forEach((item) => {
      const catLbl = (item.ing.catMeta && item.ing.catMeta.label) || 'Inne';
      if (catLbl !== lastCat) {
        lines.push(`[${catLbl.toUpperCase()}]`);
        lastCat = catLbl;
      }
      lines.push(`- ${item.ing.name}: ${item.pkg} (potrzeba ${item.ml} ml)`);
    });

    xState.host.copyToClipboard(lines.join('\n'), 'Skopiowano pełną listę zakupów na imprezę!');
  }

  // =========================================================================
  // 4. PORÓWNYWARKA 2 DRINKÓW (TRYB VS)
  // =========================================================================
  function isInCompare(drinkId) {
    return xState.vsIds[0] === drinkId || xState.vsIds[1] === drinkId;
  }

  function renderVsDock() {
    const dock = $('#vsFloatingBar');
    if (!dock || !xState.host) return;
    const dA = xState.vsIds[0] ? xState.host.findDrinkById(xState.vsIds[0]) : null;
    const dB = xState.vsIds[1] ? xState.host.findDrinkById(xState.vsIds[1]) : null;

    if (!dA && xState.vsIds[0]) xState.vsIds[0] = null;
    if (!dB && xState.vsIds[1]) xState.vsIds[1] = null;

    const hasAny = Boolean(dA || dB);
    dock.classList.toggle('open', hasAny);

    const slotA = $('#vsSlotA');
    const slotB = $('#vsSlotB');
    if (slotA) {
      slotA.textContent = dA ? dA.name : 'Wybierz drink A';
      slotA.classList.toggle('is-filled', Boolean(dA));
    }
    if (slotB) {
      slotB.textContent = dB ? dB.name : 'Wybierz drink B';
      slotB.classList.toggle('is-filled', Boolean(dB));
    }
    if ($('#btnVsOpen')) $('#btnVsOpen').disabled = !(dA && dB);

    // Synchronizacja mini-przycisków VS na kartach
    $$('[data-vs-toggle]').forEach((btn) => {
      btn.classList.toggle('is-vs', isInCompare(btn.dataset.vsToggle));
    });
  }

  function toggleCompare(drinkId) {
    if (!drinkId || !xState.host) return;
    const drink = xState.host.findDrinkById(drinkId);
    if (!drink) return;

    if (xState.vsIds[0] === drinkId) {
      xState.vsIds[0] = xState.vsIds[1];
      xState.vsIds[1] = null;
      if (sfx()) sfx().playClick();
      renderVsDock();
      return;
    }
    if (xState.vsIds[1] === drinkId) {
      xState.vsIds[1] = null;
      if (sfx()) sfx().playClick();
      renderVsDock();
      return;
    }

    if (!xState.vsIds[0]) {
      xState.vsIds[0] = drinkId;
      if (sfx()) sfx().playClick();
      renderVsDock();
      toast(`Dodano „${drink.name}” do porównania — wybierz drugi drink.`, 'ok');
    } else if (!xState.vsIds[1]) {
      xState.vsIds[1] = drinkId;
      if (sfx()) sfx().playSuccess();
      renderVsDock();
      openCompareModal();
    } else {
      xState.vsIds[1] = drinkId;
      if (sfx()) sfx().playSuccess();
      renderVsDock();
      openCompareModal();
    }
  }

  function clearCompare() {
    xState.vsIds = [null, null];
    if (sfx()) sfx().playClick();
    renderVsDock();
  }

  function swapCompare() {
    xState.vsIds = [xState.vsIds[1], xState.vsIds[0]];
    if (sfx()) sfx().playTabSwitch();
    renderVsDock();
    renderCompareModal();
  }

  function renderCompareModal() {
    const mount = $('#vsContent');
    if (!mount || !xState.host) return;
    const db = xState.host.getDb();
    const dA = xState.vsIds[0] ? xState.host.findDrinkById(xState.vsIds[0]) : null;
    const dB = xState.vsIds[1] ? xState.host.findDrinkById(xState.vsIds[1]) : null;

    if (!db || !dA || !dB) {
      mount.innerHTML = '<div class="mb-empty">Wybierz 2 drinki, aby zobaczyć szczegółowe porównanie.</div>';
      return;
    }

    const rA = xState.host.getDrinkRating(dA);
    const rB = xState.host.getDrinkRating(dB);
    const scoreA = rA && !rA.empty ? rA.overall : 0;
    const scoreB = rB && !rB.empty ? rB.overall : 0;
    const winA = scoreA > scoreB + 0.04;
    const winB = scoreB > scoreA + 0.04;

    const svgA = window.BarVisualizer.renderDrinkSvg(dA, db, { compact: false });
    const svgB = window.BarVisualizer.renderDrinkSvg(dB, db, { compact: false });

    const renderDualRow = (label, valA, valB, maxVal, fmtFn, colA, colB) => {
      const pA = Math.min(100, Math.max(4, Math.round((valA / Math.max(1, maxVal)) * 100)));
      const pB = Math.min(100, Math.max(4, Math.round((valB / Math.max(1, maxVal)) * 100)));
      const hiA = valA > valB ? 'font-weight:900;' : 'opacity:0.8;';
      const hiB = valB > valA ? 'font-weight:900;' : 'opacity:0.8;';
      return `
        <div class="mb-vs-row">
          <div class="mb-vs-bar-wrap is-left">
            <span class="mb-vs-bar-val" style="color:${colA};${hiA}">${esc(fmtFn(valA))}</span>
            <div class="mb-vs-bar-track"><div class="mb-vs-bar-fill" style="width:${pA}%;background:${colA};"></div></div>
          </div>
          <div class="mb-vs-row-lbl">${esc(label)}</div>
          <div class="mb-vs-bar-wrap">
            <span class="mb-vs-bar-val" style="color:${colB};${hiB}">${esc(fmtFn(valB))}</span>
            <div class="mb-vs-bar-track"><div class="mb-vs-bar-fill" style="width:${pB}%;background:${colB};"></div></div>
          </div>
        </div>
      `;
    };

    const scoreRows = [];
    scoreRows.push(renderDualRow('Ocena ogólna', scoreA, scoreB, 5, (v) => `${v.toFixed(1)}★`, rA ? rA.color : '#38bdf8', rB ? rB.color : '#38bdf8'));

    if (rA && rB && rA.rows && rB.rows) {
      for (let i = 0; i < rA.rows.length; i++) {
        const ra = rA.rows[i];
        const rb = rB.rows[i];
        if (!ra || !rb) continue;
        scoreRows.push(renderDualRow(ra.label, ra.score, rb.score, 5, (v) => v.toFixed(1), ra.color, rb.color));
      }
    }

    const maxAbv = Math.max(40, dA.abv, dB.abv);
    const maxVol = Math.max(300, dA.liquidMl, dB.liquidMl);
    scoreRows.push(renderDualRow('Moc alkoholu', dA.abv, dB.abv, maxAbv, (v) => `${v.toFixed(1)}%`, '#f59e0b', '#f59e0b'));
    scoreRows.push(renderDualRow('Objętość', dA.liquidMl, dB.liquidMl, maxVol, (v) => `${v} ml`, '#38bdf8', '#38bdf8'));

    // Analiza składników wspólnych i różniących
    const setA = new Set(dA.ingredients.map((i) => i.id));
    const setB = new Set(dB.ingredients.map((i) => i.id));
    const common = [];
    const onlyA = [];
    const onlyB = [];

    setA.forEach((id) => {
      const def = db.ingredientMap.get(id) || { id, name: id, color: '#94a3b8' };
      if (setB.has(id)) common.push(def);
      else onlyA.push(def);
    });
    setB.forEach((id) => {
      if (setA.has(id)) return;
      const def = db.ingredientMap.get(id) || { id, name: id, color: '#94a3b8' };
      onlyB.push(def);
    });

    const renderIngPills = (arr, emptyTxt) => arr.length
      ? arr.map((ing) => `<span class="mb-tag"><span class="mb-color-swatch" style="background:${esc(ing.color)};width:8px;height:8px;"></span>${esc(ing.name)}</span>`).join('')
      : `<span class="mb-muted-sm">${esc(emptyTxt)}</span>`;

    mount.innerHTML = `
      <div class="mb-vs-arena">
        <div class="mb-vs-card ${winA ? 'is-winner' : ''}">
          ${winA ? '<span class="mb-vs-winner-tag">Wyższa ocena</span>' : (!winB ? '<span class="mb-tag">Remis</span>' : '')}
          <div class="mb-vs-glass">${svgA}</div>
          <strong style="font-size:1.02rem;">${esc(dA.name)}</strong>
          <div class="mb-muted-sm">${esc(dA.country)} · ${esc(dA.glassName)} · ${dA.ingredients.length} skł.</div>
          <div>${window.BarRating && rA ? window.BarRating.renderStarsSvg(scoreA, 14, rA.color) : ''}</div>
          <button type="button" class="mb-btn mb-btn-secondary mb-btn-sm" data-vs-open-drink="${esc(dA.id)}">Otwórz przepis</button>
        </div>

        <div class="mb-vs-center">
          <div class="mb-vs-emblem">VS</div>
          <span class="mb-muted-sm" style="font-weight:700;">${Math.abs(scoreA - scoreB) < 0.05 ? 'Remis' : `Δ ${Math.abs(scoreA - scoreB).toFixed(1)}★`}</span>
        </div>

        <div class="mb-vs-card ${winB ? 'is-winner' : ''}">
          ${winB ? '<span class="mb-vs-winner-tag">Wyższa ocena</span>' : (!winA ? '<span class="mb-tag">Remis</span>' : '')}
          <div class="mb-vs-glass">${svgB}</div>
          <strong style="font-size:1.02rem;">${esc(dB.name)}</strong>
          <div class="mb-muted-sm">${esc(dB.country)} · ${esc(dB.glassName)} · ${dB.ingredients.length} skł.</div>
          <div>${window.BarRating && rB ? window.BarRating.renderStarsSvg(scoreB, 14, rB.color) : ''}</div>
          <button type="button" class="mb-btn mb-btn-secondary mb-btn-sm" data-vs-open-drink="${esc(dB.id)}">Otwórz przepis</button>
        </div>
      </div>

      <div class="mb-vs-scores">${scoreRows.join('')}</div>

      <div class="mb-vs-ings-grid">
        <div class="mb-box" style="padding:11px;">
          <span class="mb-box-label">Tylko w: ${esc(dA.name)}</span>
          <div class="mb-chips">${renderIngPills(onlyA, 'Brak unikalnych')}</div>
        </div>
        <div class="mb-box" style="padding:11px;border-color:color-mix(in srgb,var(--mb-accent) 42%,transparent);">
          <span class="mb-box-label" style="color:var(--mb-accent);">Wspólne składniki (${common.length})</span>
          <div class="mb-chips">${renderIngPills(common, 'Brak wspólnych')}</div>
        </div>
        <div class="mb-box" style="padding:11px;">
          <span class="mb-box-label">Tylko w: ${esc(dB.name)}</span>
          <div class="mb-chips">${renderIngPills(onlyB, 'Brak unikalnych')}</div>
        </div>
      </div>
    `;
  }

  function openCompareModal() {
    if (!xState.vsIds[0] || !xState.vsIds[1]) {
      toast('Wybierz najpierw 2 drinki do porównania.', 'warn');
      return;
    }
    if (xState.host) xState.host.closeAllModals();
    renderCompareModal();
    const m = $('#vsModal');
    if (m) m.classList.add('open');
  }

  // =========================================================================
  // 5. INSPEKTOR JAKOŚCI biblioteka.txt
  // =========================================================================
  function updateDiagnosticsBadge(db) {
    const pill = $('#diagQuickBadge');
    if (!pill || !db) return;
    const d = db.diagnostics || {};
    const fallbacks = (d.fallbackIngredients || []).length;
    const warns = (db.warnings || []).length;
    const fixes = (d.aliasesResolved || []).length + (d.mergedIngredients || []).length + (d.skippedDuplicateDrinks || []).length;

    if (fallbacks > 0 || warns > 0) {
      pill.textContent = `${fallbacks + warns} uwag`;
      pill.classList.add('is-warn');
    } else if (fixes > 0) {
      pill.textContent = `OK · ${fixes} auto-fix`;
      pill.classList.remove('is-warn');
    } else {
      pill.textContent = '100% OK';
      pill.classList.remove('is-warn');
    }
  }

  function openDiagnosticsModal() {
    if (!xState.host) return;
    xState.host.closeSettingsPopover();
    const db = xState.host.getDb();
    if (!db) return;

    const d = db.diagnostics || {};
    const aliases = d.aliasesResolved || [];
    const mergedIng = d.mergedIngredients || [];
    const mergedGl = d.mergedGlasses || [];
    const dupDrinks = d.skippedDuplicateDrinks || [];
    const fallbacks = d.fallbackIngredients || [];
    const warns = db.warnings || [];

    const summary = $('#diagSummaryGrid');
    if (summary) {
      summary.innerHTML = `
        <div class="mb-kpi-tile"><span>Drinki (unikalne)</span><strong style="color:var(--mb-ok);">${db.stats.drinks}</strong></div>
        <div class="mb-kpi-tile"><span>Naprawione aliasy</span><strong style="color:var(--mb-accent);">${aliases.length}</strong></div>
        <div class="mb-kpi-tile"><span>Scalone duplikaty</span><strong style="color:#fbbf24;">${mergedIng.length + mergedGl.length + dupDrinks.length}</strong></div>
        <div class="mb-kpi-tile"><span>Brakujące ID</span><strong style="color:${fallbacks.length ? '#f87171' : 'var(--mb-ok)'};">${fallbacks.length}</strong></div>
      `;
    }

    const details = $('#diagDetailsMount');
    if (details) {
      const blocks = [];

      if (fallbacks.length || warns.length) {
        blocks.push(`
          <div class="mb-diag-sec" style="border-color:rgba(248,113,113,0.45);">
            <span class="mb-box-label" style="color:#fca5a5;">Nierozpoznane składniki / ostrzeżenia (${fallbacks.length + warns.length})</span>
            <ul class="mb-diag-log">
              ${fallbacks.map((f) => `<li>Linia ${f.lineNo}: brak ID <strong>${esc(f.id)}</strong> w przepisie „${esc(f.drinkName)}”</li>`).join('')}
              ${warns.slice(0, 20).map((w) => `<li>${esc(w)}</li>`).join('')}
            </ul>
          </div>
        `);
      } else {
        blocks.push(`
          <div class="mb-diag-sec" style="border-color:rgba(52,211,153,0.45);">
            <span class="mb-box-label" style="color:var(--mb-ok);">Brak krytycznych błędów w biblioteka.txt</span>
            <div class="mb-muted-sm">Wszystkie przepisy, szkła i składniki zostały poprawnie rozpoznane przez dwuprzebiegowy parser.</div>
          </div>
        `);
      }

      if (aliases.length) {
        blocks.push(`
          <div class="mb-diag-sec">
            <span class="mb-box-label" style="color:var(--mb-accent);">Automatycznie naprawione skróty/literówki ID (${aliases.length})</span>
            <ul class="mb-diag-log">
              ${aliases.slice(0, 30).map((a) => `<li>Linia ${a.lineNo}: <code>${esc(a.from)}</code> → <code>${esc(a.to)}</code> (${esc(a.context)})</li>`).join('')}
            </ul>
          </div>
        `);
      }

      if (mergedIng.length || dupDrinks.length || mergedGl.length) {
        blocks.push(`
          <div class="mb-diag-sec">
            <span class="mb-box-label" style="color:#fbbf24;">Scalone / pominięte duplikaty</span>
            <ul class="mb-diag-log">
              ${mergedIng.length ? `<li>Scalone składniki (${mergedIng.length}): ${esc(mergedIng.join(', '))}</li>` : ''}
              ${mergedGl.length ? `<li>Scalone szklanki (${mergedGl.length}): ${esc(mergedGl.join(', '))}</li>` : ''}
              ${dupDrinks.length ? `<li>Pominięte powtórki drinków (${dupDrinks.length}): ${esc(dupDrinks.map((x) => `${x.name} (l.${x.lineNo})`).join(', '))}</li>` : ''}
            </ul>
          </div>
        `);
      }

      details.innerHTML = blocks.join('');
    }

    const m = $('#diagnosticsModal');
    if (m) m.classList.add('open');
    if (sfx()) sfx().playClick();
  }

  // =========================================================================
  // 6. PEŁNOEKRANOWA KARTA MENU NA DOMÓWKĘ (MONITOR / TV)
  // =========================================================================
  function classifyMenuCategory(drink) {
    const tags = drink.tags || [];
    if (drink.isZero) return 'zero';
    if (tags.includes('deserowy') || tags.includes('kremowy') || tags.includes('kawowy') || tags.includes('slodki')) return 'sweet';
    if (drink.abv >= 22 || tags.includes('mocny')) return 'strong';
    return 'refresh';
  }

  function renderFullscreenMenuCard() {
    const content = $('#mcContent');
    if (!content || !xState.host) return;
    const db = xState.host.getDb();
    if (!db) return;

    const ready = xState.host.evaluateBarMatches().ready
      .map((e) => e.drink)
      .sort((a, b) => {
        const rA = xState.host.getDrinkRating(a);
        const rB = xState.host.getDrinkRating(b);
        return ((rB ? rB.overall : 0) - (rA ? rA.overall : 0)) || a.name.localeCompare(b.name, 'pl');
      });

    $$('#mcFilterRow [data-mc-cat]').forEach((b) => b.classList.toggle('active', b.dataset.mcCat === xState.mcCategory));

    const filtered = xState.mcCategory === 'all'
      ? ready
      : ready.filter((d) => classifyMenuCategory(d) === xState.mcCategory);

    if ($('#mcSubtitle')) {
      $('#mcSubtitle').textContent = `Dostępnych pozycji w menu: ${filtered.length} · Kliknij dowolny koktajl, aby podejrzeć proporcje i instrukcję`;
    }

    if (!filtered.length) {
      content.innerHTML = '<div class="mb-empty">Brak gotowych pozycji w tej kategorii. Zmień filtr powyżej lub dodaj składniki w Moim Barku.</div>';
      return;
    }

    const sectionsDef = [
      { id: 'refresh', title: 'Orzeźwiające i Lekkie' },
      { id: 'strong',  title: 'Mocne i Klasyki Degustacyjne' },
      { id: 'sweet',   title: 'Słodkie, Deserowe i Kawowe' },
      { id: 'zero',    title: 'Bezalkoholowe 0%' }
    ];

    const renderCard = (drink) => {
      const r = xState.host.getDrinkRating(drink);
      const ings = drink.ingredients.map((row) => (db.ingredientMap.get(row.id) || { name: row.id }).name).join(' · ');
      const svg = window.BarVisualizer.renderDrinkSvg(drink, db, { compact: true });
      return `
        <article class="mb-mc-card" data-mc-open="${esc(drink.id)}">
          <div class="mb-mc-glass">${svg}</div>
          <div class="mb-mc-info">
            <div class="mb-mc-top">
              <span class="mb-mc-name">${esc(drink.name)}</span>
              <span class="mb-tag" style="color:${drink.isZero ? 'var(--c-zero)' : '#f59e0b'};">${drink.isZero ? '0% ABV' : `${drink.abv.toFixed(1)}% ABV`}</span>
            </div>
            <div class="mb-mc-ing">${esc(ings)}</div>
            <div class="mb-mc-meta">
              ${r && !r.empty ? `${window.BarRating.renderStarsSvg(r.overall, 11, r.color)} <span style="color:${r.color};">${r.overall.toFixed(1)}</span>` : ''}
              <span class="mb-muted-sm">${esc(drink.glassName)} · ${drink.liquidMl} ml</span>
            </div>
          </div>
        </article>
      `;
    };

    if (xState.mcCategory !== 'all') {
      content.innerHTML = `<div class="mb-mc-grid">${filtered.slice(0, 60).map(renderCard).join('')}</div>`;
      return;
    }

    const htmlSections = sectionsDef.map((sec) => {
      const list = filtered.filter((d) => classifyMenuCategory(d) === sec.id);
      if (!list.length) return '';
      return `
        <section class="mb-mc-section">
          <h3 class="mb-mc-sec-title">${esc(sec.title)} (${list.length})</h3>
          <div class="mb-mc-grid">${list.slice(0, 24).map(renderCard).join('')}</div>
        </section>
      `;
    }).filter(Boolean).join('');

    content.innerHTML = htmlSections;
  }

  function openFullscreenMenuCard() {
    if (!xState.host) return;
    xState.host.closeAllModals();
    xState.mcCategory = 'all';
    renderFullscreenMenuCard();
    const ov = $('#menuCardFullscreen');
    if (ov) ov.classList.add('open');
    if (sfx()) sfx().playSuccess();
    try {
      if (document.documentElement.requestFullscreen && !document.fullscreenElement) {
        document.documentElement.requestFullscreen().catch(() => {});
      }
    } catch (e) {}
  }

  function closeFullscreenMenuCard() {
    const ov = $('#menuCardFullscreen');
    const wasOpen = ov && ov.classList.contains('open');
    if (ov) ov.classList.remove('open');
    try {
      if (document.fullscreenElement && document.exitFullscreen) {
        document.exitFullscreen().catch(() => {});
      }
    } catch (e) {}
    if (wasOpen && sfx()) sfx().playClick();
  }

  function isOverlayOpen() {
    const ov = $('#menuCardFullscreen');
    return Boolean(ov && ov.classList.contains('open'));
  }

  // =========================================================================
  // 7. EKSPORT / IMPORT KOPII ZAPASOWEJ JSON (SYNCHRONIZACJA PC ↔ TELEFON)
  // =========================================================================
  function exportBackupJson() {
    if (!xState.host) return;
    const st = xState.host.getState();
    const payload = {
      app: 'MECEPY_BAR',
      version: 2.5,
      exportedAt: new Date().toISOString(),
      barOwned: Array.from(st.barOwned || []),
      barGarnishes: Array.from(st.barGarnishes || []),
      favorites: Array.from(st.favorites || []),
      customDrinks: st.customDrinks || [],
      excludes: Array.from((st.catalog && st.catalog.excludes) || []),
      cart: xState.cart,
      prefs: {
        zeroMode: st.zeroMode,
        reduceMotion: st.reduceMotion,
        density: st.catalog.density,
        jokeMode: st.jokeMode,
        ignoreGarnish: st.bar.ignoreGarnish,
        useSubs: st.bar.useSubs,
        autoScale: st.creator.autoScale
      }
    };

    const stamp = new Date().toISOString().slice(0, 10);
    xState.host.downloadTextFile(`mecepy-bar-backup-${stamp}.json`, JSON.stringify(payload, null, 2));
    if (sfx()) sfx().playSuccess();
    toast('Pobrano kopię zapasową (.json) — możesz wgrać ją na telefonie lub innym PC.', 'ok');
  }

  function importBackupFile(file) {
    if (!file || !xState.host) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const data = JSON.parse(String(reader.result || '{}'));
        if (!data || data.app !== 'MECEPY_BAR') {
          toast('Ten plik nie jest poprawną kopią zapasową MECEPY BAR.', 'error');
          return;
        }
        const st = xState.host.getState();
        const db = xState.host.getDb();

        if (Array.isArray(data.barOwned)) {
          st.barOwned = new Set(data.barOwned.map(String).filter((id) => !db || db.ingredientMap.has(id)));
        }
        if (Array.isArray(data.barGarnishes)) {
          st.barGarnishes = new Set(data.barGarnishes.map(String));
        }
        if (Array.isArray(data.favorites)) {
          st.favorites = new Set(data.favorites.map(String));
        }
        if (Array.isArray(data.customDrinks)) {
          st.customDrinks = data.customDrinks;
        }
        if (Array.isArray(data.excludes) && st.catalog && st.catalog.excludes) {
          st.catalog.excludes = new Set(data.excludes.map(String));
        }
        if (Array.isArray(data.cart)) {
          xState.cart = data.cart.filter((r) => r && r.drinkId && Number(r.qty) > 0);
          saveCart();
          updateCartBadge();
        }
        if (data.prefs && typeof data.prefs === 'object') {
          if (typeof data.prefs.zeroMode === 'boolean') st.zeroMode = data.prefs.zeroMode;
          if (typeof data.prefs.reduceMotion === 'boolean') st.reduceMotion = data.prefs.reduceMotion;
          if (['standard', 'compact'].includes(data.prefs.density)) st.catalog.density = data.prefs.density;
          if (['plain', 'marked', 'hidden'].includes(data.prefs.jokeMode)) st.jokeMode = data.prefs.jokeMode;
          if (typeof data.prefs.ignoreGarnish === 'boolean') st.bar.ignoreGarnish = data.prefs.ignoreGarnish;
          if (typeof data.prefs.useSubs === 'boolean') st.bar.useSubs = data.prefs.useSubs;
          if (typeof data.prefs.autoScale === 'boolean') st.creator.autoScale = data.prefs.autoScale;
        }

        xState.host.refreshAfterBackupImport();
        if (sfx()) sfx().playSuccess();
        toast(`Przywrócono kopię: ${st.barOwned.size} w barku, ${st.favorites.size} ulubionych, ${st.customDrinks.length} autorskich.`, 'ok');
      } catch (err) {
        toast(`Błąd odczytu kopii zapasowej: ${err.message}`, 'error');
      }
    };
    reader.readAsText(file, 'utf-8');
  }

  // =========================================================================
  // 8. PODPIĘCIE ZDARZEŃ I INICJALIZACJA
  // =========================================================================
  function bindEvents() {
    // 1. Ukryte odblokowanie motywów: 5× szybkie kliknięcie w chip aktywnego motywu
    const themeChip = $('#sidebarThemeChip');
    if (themeChip) {
      themeChip.addEventListener('click', (e) => {
        e.stopPropagation();
        if (xState.themeUnlocked) return;
        xState.secretClickCount += 1;
        clearTimeout(xState.secretClickTimer);
        xState.secretClickTimer = setTimeout(() => { xState.secretClickCount = 0; }, 1600);
        if (xState.secretClickCount >= SECRET_CLICKS_NEEDED) {
          xState.secretClickCount = 0;
          unlockSecretThemePicker(false);
        }
      });
    }

    // 2. Ukryte odblokowanie motywów na PC: wpisanie słowa "motyw"
    document.addEventListener('keydown', (e) => {
      if (e.ctrlKey || e.altKey || e.metaKey) return;
      const tag = e.target && e.target.tagName ? e.target.tagName.toLowerCase() : '';
      if (tag === 'input' || tag === 'textarea' || tag === 'select' || (e.target && e.target.isContentEditable)) return;
      if (e.key && e.key.length === 1 && /[a-z]/i.test(e.key)) {
        xState.typedBuffer = (xState.typedBuffer + e.key.toLowerCase()).slice(-10);
        if (xState.typedBuffer.endsWith('motyw')) {
          xState.typedBuffer = '';
          unlockSecretThemePicker(true);
        }
      }
    });

    if ($('#popThemeSearch')) {
      $('#popThemeSearch').addEventListener('input', (e) => renderSecretThemeList(e.target.value));
    }
    if ($('#popThemeList')) {
      $('#popThemeList').addEventListener('click', (e) => {
        const b = e.target.closest('[data-pick-theme]');
        if (b) applySecretThemeChoice('pick', b.dataset.pickTheme);
      });
    }
    if ($('#btnPopThemeAuto')) $('#btnPopThemeAuto').addEventListener('click', () => applySecretThemeChoice('auto'));
    if ($('#btnPopThemeRandom')) $('#btnPopThemeRandom').addEventListener('click', () => applySecretThemeChoice('random'));

    // Backup / Import JSON
    if ($('#btnExportBackup')) $('#btnExportBackup').addEventListener('click', exportBackupJson);
    if ($('#btnImportBackup') && $('#backupFileInput')) {
      $('#btnImportBackup').addEventListener('click', () => $('#backupFileInput').click());
      $('#backupFileInput').addEventListener('change', (e) => {
        const f = e.target.files && e.target.files[0];
        if (f) importBackupFile(f);
        e.target.value = '';
      });
    }

    // Inspektor bazy
    if ($('#btnOpenDiagnostics')) $('#btnOpenDiagnostics').addEventListener('click', openDiagnosticsModal);
    if ($('#btnCloseDiagModal')) $('#btnCloseDiagModal').addEventListener('click', () => { const m = $('#diagnosticsModal'); if (m) m.classList.remove('open'); });

    // Koszyk imprezowy
    if ($('#btnHudCart')) $('#btnHudCart').addEventListener('click', openCartModal);
    if ($('#btnCloseCartModal')) $('#btnCloseCartModal').addEventListener('click', () => { const m = $('#partyCartModal'); if (m) m.classList.remove('open'); });
    if ($('#btnCartClear')) $('#btnCartClear').addEventListener('click', clearCart);
    if ($('#btnCartCopy')) $('#btnCartCopy').addEventListener('click', copyCartShoppingText);
    if ($('#cartSubtractBar')) {
      $('#cartSubtractBar').addEventListener('change', (e) => {
        xState.cartSubtractBar = e.target.checked;
        if (sfx()) sfx().playToggle(xState.cartSubtractBar);
        renderCartModal();
      });
    }
    if ($('#cartDrinksList')) {
      $('#cartDrinksList').addEventListener('click', (e) => {
        const b = e.target.closest('[data-cart-adj]');
        if (b) adjustCartQty(b.dataset.cartAdj, Number(b.dataset.delta));
      });
    }

    // Porównywarka VS
    if ($('#btnVsOpen')) $('#btnVsOpen').addEventListener('click', openCompareModal);
    if ($('#btnVsClear')) $('#btnVsClear').addEventListener('click', clearCompare);
    if ($('#btnVsSwap')) $('#btnVsSwap').addEventListener('click', swapCompare);
    if ($('#btnCloseVsModal')) $('#btnCloseVsModal').addEventListener('click', () => { const m = $('#vsModal'); if (m) m.classList.remove('open'); });
    if ($('#vsContent')) {
      $('#vsContent').addEventListener('click', (e) => {
        const btn = e.target.closest('[data-vs-open-drink]');
        if (btn && xState.host) {
          const m = $('#vsModal');
          if (m) m.classList.remove('open');
          xState.host.openDrinkModal(btn.dataset.vsOpenDrink);
        }
      });
    }

    // Pełnoekranowa Karta Menu
    if ($('#btnPmFullscreen')) $('#btnPmFullscreen').addEventListener('click', openFullscreenMenuCard);
    if ($('#btnCloseMenuCard')) $('#btnCloseMenuCard').addEventListener('click', closeFullscreenMenuCard);
    if ($('#mcFilterRow')) {
      $('#mcFilterRow').addEventListener('click', (e) => {
        const b = e.target.closest('[data-mc-cat]');
        if (!b) return;
        xState.mcCategory = b.dataset.mcCat;
        if (sfx()) sfx().playTabSwitch();
        renderFullscreenMenuCard();
      });
    }
    if ($('#mcContent')) {
      $('#mcContent').addEventListener('click', (e) => {
        const card = e.target.closest('[data-mc-open]');
        if (card && xState.host) {
          xState.host.openDrinkModal(card.dataset.mcOpen);
        }
      });
    }

    // Reakcja na zmianę hasha URL w locie
    window.addEventListener('hashchange', () => handleIncomingHash());
  }

  function init(hostApi) {
    xState.host = hostApi;
    loadCart();
    syncHiddenThemeControls();
    updateCartBadge();
    renderVsDock();
    bindEvents();
  }

  function onDatabaseLoaded(db) {
    updateDiagnosticsBadge(db);
    // Oczyszczenie koszyka z nieistniejących ID (zostawiamy autorskie)
    if (xState.host) {
      xState.cart = xState.cart.filter((r) => Boolean(xState.host.findDrinkById(r.drinkId)));
      saveCart();
      updateCartBadge();
      renderVsDock();
    }
    if (!xState.hashHandledOnce) {
      xState.hashHandledOnce = true;
      setTimeout(() => handleIncomingHash(), 120);
    }
  }

  function onThemeChanged() {
    if (xState.themeUnlocked) {
      renderSecretThemeList($('#popThemeSearch') ? $('#popThemeSearch').value : '');
    }
  }

  window.BarExtras = Object.freeze({
    init,
    onDatabaseLoaded,
    onThemeChanged,
    toggleCompare,
    isInCompare,
    openCompareModal,
    clearCompare,
    addToCart,
    openCartModal,
    updateCartBadge,
    shareDrink,
    shareCreatorMix,
    openDiagnosticsModal,
    openFullscreenMenuCard,
    closeFullscreenMenuCard,
    isOverlayOpen,
    exportBackupJson,
    importBackupFile
  });
})();
