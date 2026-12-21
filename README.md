# MECEPY BAR

Interaktywny katalog koktajli, kreator własnych drinków z animacją nalewania oraz wyszukiwarka przepisów po posiadanych składnikach — działający w 100% po stronie przeglądarki (HTML/CSS/JS + proceduralne SVG, bez zewnętrznego backendu).

**Wersja online:** [https://mecepy.github.io/bar/](https://mecepy.github.io/bar/)

---

## Główne funkcje

### 1. Katalog drinków (330 przepisów ze świata)
* Przepisy z różnych regionów (Polska, USA, Kanada, Kuba, Karaiby, Ameryka Południowa, Meksyk, Włochy, Francja, Hiszpania, Wielka Brytania, Irlandia, Skandynawia, Azja, Australia), shoty warstwowe oraz dedykowana sekcja bezalkoholowa (**0%**).
* Wyszukiwarka na żywo odporna na polskie znaki (szuka po nazwie, składnikach, kraju, szkle i tagach smakowych).
* 8 trybów sortowania (alfabetycznie, po trudności wykonania 1–4, po mocy `% ABV`, liczbie składników i objętości w `ml`).
* Filtry wielokrotne: trudność, baza alkoholowa, kraj, metoda przygotowania (w tym *Bez shakera*), szkło, profil smakowy, ulubione oraz globalny przełącznik **Tylko 0%** w górnym HUD.
* Interaktywna karta przepisu z przelicznikiem porcji (**1× / 2× / 4× / Dzbanek 1 L**), przełącznikiem **Rozbij na warstwy ↔ Wymieszaj**, animacją **Nalej krok po kroku**, oznaczaniem braków względem Mojego Barku i kopiowaniem listy zakupów.

### 2. Kreator własnego drinka
* Animacja nalewania płynu na żywo (struga w kolorze składnika, rozbryzg na powierzchni i płynny wzrost poziomu w `ml`).
* **Auto-rozmiar szkła:** przy przekroczeniu pojemności obecnego naczynia Kreator automatycznie zmienia szklankę na kolejny większy poziom (aż do dzbanka `1000 ml`), z możliwością cofania (`Cofnij`) lub ręcznego zablokowania szkła.
* Podgląd parametrów w czasie rzeczywistym: objętość z uwzględnieniem lodu, szacowane `% ABV`, trudność oraz dopasowanie do znanych przepisów z katalogu.
* Zapisywanie własnych receptur w `localStorage`, eksport całej listy do pliku `.txt` oraz wbudowany **Generator linijki .TXT** gotowej do wklejenia do `biblioteka.txt`.

### 3. Mój Barek (co mam w kuchni / lodówce)
* Wybór posiadanych składników i dekoracji w 6 kolorowych kategoriach + 4 gotowe zestawy startowe jednym kliknięciem (*Podstawy z kuchni*, *Klasyczna domówka*, *Zestaw tropikalny*, *Zestaw 0%*).
* Podział wyników na 3 grupy: **Zrobisz teraz (100%)**, **Brakuje 1 składnika** i **Brakuje 2 składników**.
* Przełączniki: *Ignoruj brakujące dekoracje* oraz *Akceptuj bliskie zamienniki* (np. cytryna zamiast limonki).
* **Asystent zakupów:** automatycznie wylicza TOP 6 składników, których dokupienie odblokuje największą liczbę nowych drinków.

### 4. Proceduralna grafika SVG i motywy
* Zero emotek — wszystkie ikony, **15 kształtów naczyń**, **5 rodzajów lodu** oraz **34 dodatki dekoracyjne** są generowane wektorowo w SVG.
* Synchronizacja akcentu z plikiem `../motywy.js` strony głównej z przełącznikiem **Motyw: WŁ / WYŁ** w górnym pasku.

---

## Struktura plików

```text
bar/
├── index.html       # Szkielet 3 segmentów, górny HUD, dolna nawigacja mobilna i modale
├── style.css        # Ciemny styl spójny z mecepy.github.io, kolory kategorii, animacje CSS, RWD
├── parser.js        # Dekoder pliku biblioteka.txt, wyliczanie % ABV, kolorów i auto-skalowania szkła
├── art-svg.js       # 15 kształtów szklanek SVG, 5 rodzajów lodu, 34 dekoracje i ikony UI
├── visualizer.js    # Silnik renderowania płynów (mixed/layered/gradient/float/hot) i animacji nalewania
├── app.js           # Logika Katalogu, Kreatora, Mojego Barku, localStorage i mostka motywy.js
├── biblioteka.txt   # Jedno źródło prawdy: [SZKLO], [SKLADNIKI], [DODATKI], [DRINKI]
└── README.md        # Dokumentacja projektu
```

---

## Jak rozbudować plik `biblioteka.txt`

Cała zawartość aplikacji pochodzi z jednego pliku tekstowego `biblioteka.txt` (separator pól `|`, komentarze zaczynają się od `#`).

* **`[SZKLO]`** — `id | Nazwa | Pojemność_ml | Typ_SVG | Kolor_akcentu | AutoSkala | Opis`
* **`[SKLADNIKI]`** — `id | Nazwa | Kategoria | KolorHEX | Krycie | ABV% | Gęstość | Flagi | Zamienniki | Opis`
* **`[DODATKI]`** — `id | Nazwa | Podgrupa | Typ_SVG | KolorHEX | Kolor2HEX | Opis`
* **`[DRINKI]`** — `Nazwa | Kraj | Trudność(1-4) | Szkło | Metoda | Lód | Tryb | Składniki(id:ml) | Dodatki | Tagi | Instrukcja | Opcje`

Najszybszy sposób na dodanie nowego przepisu to ułożenie go w zakładce **Kreator drinka**, kliknięcie **Generuj .TXT** i wklejenie gotowej linijki na końcu sekcji `[DRINKI]`.

---

## Uruchamianie lokalne

Na GitHub Pages lub lokalnym serwerze HTTP (np. Live Server / `python -m http.server`) plik `biblioteka.txt` wczytuje się automatycznie. Przy otwarciu `index.html` bezpośrednio z dysku (`file://`), gdzie przeglądarki blokują `fetch()`, aplikacja wyświetla awaryjne okno pozwalające ręcznie wskazać `biblioteka.txt`.
