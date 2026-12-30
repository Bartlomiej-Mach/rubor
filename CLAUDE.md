# RUBOR

Sklep fikcyjnej marki szminek, projekt do portfolio. Rozmowa po polsku, teksty na stronie po angielsku.

## Stack

Astro (statyczny), React, TypeScript strictest, SCSS Modules, GSAP + ScrollTrigger, Lenis, React Three Fiber + drei, nanostores, Prettier. Inne biblioteki tylko po zgodzie. Bibliotekę instaluj wtedy, gdy pierwszy kod jej używa.

## Komendy

- `npm run dev`: podgląd
- `npm run build`: sprawdzenie typów i build
- `npm run format`: Prettier

## Kod

- Małe komponenty, jedna odpowiedzialność, nazwy mówią same za siebie.
- Zero komentarzy, zero kodu na zapas, zero nieużywanych propsów, wariantów i plików.
- Zero fallbacków: propsy są wymagane, treść i pliki zawsze są. Gdy brakuje pliku, zapytaj.
- Bez `any`, stylów inline (wyjątek: zmienne CSS) i bloków `<style>`.
- Element użyty drugi raz trafia do `components/ui`.
- `client:*` tylko tam, gdzie komponent reaguje na użytkownika.
- Kolory, fonty i odstępy tylko przez tokeny z `styles/base/_tokens.scss`. Kolory odcieni są w `content/shades/*.json` i trafiają do CSS jako `--shade-*`.

## Struktura

- `components/{layout,home,product,three,ui}/Nazwa/Nazwa.tsx` + `Nazwa.module.scss`, w razie potrzeby `Nazwa.data.ts` i `Nazwa.motion.ts`.
- Rozmiary tekstu: klasy `text-*` z `styles/base/_typography.scss`, nazwane jak style w Figmie. Skala płynna od 390 do 1920 px.
- `pages` zawiera tylko importy, pobranie danych i kolejność sekcji.
- Alias `~/` to `src/`.
- Wzór konwencji: https://github.com/Bartlomiej-Mach/casa-lumen (układ i styl kodu, nie wygląd ani komentarze).

## Model 3D

- Węzły: `Rubor_Lipstick` > `Bullet`, `Sleeve`, `Case` > `Logo`. Przód to +Z.
- Odcień zmienia tylko materiał `Rubor Shade`, wykończenie jego `roughness` i `clearcoat`.
- Klipu `Open` nie używaj, częściami steruje GSAP.
- `Environment` z `Lightformer`: dwa wysokie, wąskie światła po bokach, jedno miękkie z góry. Światła nie przecinają logo.
- Jeden canvas na stronę, `frameloop="demand"`, Three.js ładowany dynamicznie.

## Wymagania

- Telefon od początku (390 x 844), bez przewijania w bok i skakania strony.
- `prefers-reduced-motion`: bez przypinania, kolor po prostu się zmienia, cała treść dostępna.
- Klawiatura, widoczny focus, WCAG AA, Lighthouse 90+.

## Praca

- Jedna sekcja na raz: ekran z `../graphics/figma`, układ na desktop i telefon, porównanie, potem animacja, podgląd i czekanie na akceptację.
- Commit tylko na prośbę.
- Gdy Figma i opis się różnią, zapytaj.
