# Wirtualna Wróżka

Serwis z tarotem, kryształową kulą i dziennym horoskopem, po polsku i angielsku. Projekt hobbystyczny i portfolio: wróżby mają charakter rozrywkowy.

## Co jest w środku

- **Dwa wyglądy do porównania**: *Złota Noc* (granat, złote linie, klasyczna szeryfowa typografia) i *Atrament i Papier* (redakcyjny minimalizm, duża typografia, karty rysowane cienką kreską). Przełącznik w nagłówku, wybór zapisuje się w ciasteczku.
- **Bez logowania**: strona główna i encyklopedia 78 kart (znaczenie proste, odwrócone, symbolika).
- **Z kontem**: karta dnia, rozkład trzech kart z odkrywaniem, kryształowa kula, horoskop dla 12 znaków, dziennik wróżb z notatkami, ulubione karty, ustawienia konta i usuwanie konta.
- **Dzienny limit** wróżb na konto (`DAILY_READING_LIMIT`, domyślnie 10). Karta dnia i horoskop się nie wliczają.
- **Gotowe pod AI**: interpretacje przechodzą przez interfejs `Interpreter` (`src/lib/divination/interpretation.ts`). Dziś działa `TemplateInterpreter` z ręcznie napisanymi tekstami; interpretację AI dodaje się jedną klasą, bez zmian w bazie (kolumna `interpretation_source`).

Wszystkie teksty kart, odpowiedzi kuli i horoskopów są napisane dla tego projektu (`src/content`). Rysunki kart to własne SVG (`src/components/card-art.tsx`).

## Stack

Next.js 16 (App Router, Server Actions) · TypeScript · SQLite (better-sqlite3) + Drizzle ORM · Auth.js (e-mail i hasło, opcjonalnie Google) · next-intl (`/pl`, `/en`) · własny CSS z tokenami motywów · Vitest + Playwright · systemd (Raspberry Pi) lub opcjonalnie Docker.

## Uruchomienie lokalne

```bash
cp .env.example .env.local      # uzupełnij AUTH_SECRET (openssl rand -base64 32)
npm install
npm run dev                     # http://localhost:3000/ezosmezo, baza powstaje sama w ./data/wrozka.db
```

Aplikacja działa pod ścieżką z `BASE_PATH` (domyślnie `/ezosmezo`; paczka na Pi budowana jest bez ścieżki, pod subdomenę `ezosmezo.fuck-it.pl`). Pusta wartość oznacza katalog główny domeny. To ustawienie czasu budowania.

## Skrypty

| Polecenie | Co robi |
| --- | --- |
| `npm run dev` | serwer deweloperski |
| `npm run build` | build produkcyjny (`output: standalone`) |
| `npm test` | testy jednostkowe (talia, losowanie, zodiak, horoskop, tłumaczenia) |
| `npm run e2e` | testy w przeglądarce na buildzie produkcyjnym |
| `npm run lint` / `npm run typecheck` | ESLint i TypeScript |
| `npm run db:generate` | nowa migracja po zmianie `src/db/schema.ts` |
| `npm run db:migrate` | zastosowanie migracji (serwer robi to też sam przy starcie) |
| `scripts/package.sh` | samodzielna paczka do wgrania na serwer (`dist/*.tar.gz`) |

## Wdrożenie

Na Raspberry Pi aplikacja działa bez Dockera, jako usługa systemd z prywatnym Node i plikiem SQLite. Instrukcja krok po kroku: [docs/deploy-raspberry-pi.md](docs/deploy-raspberry-pi.md).

## Struktura

```
src/
  app/[locale]/        strony (home, cards, tarot, crystal-ball, horoscope, journal, readings, account, login, register)
  components/          nagłówek, karty SVG, kula, formularze
  content/             78 kart, kula, zodiak, pule zdań horoskopu, regulamin (PL/EN)
  lib/divination/      losowanie (CSPRNG), interpretacje, horoskop
  lib/actions/         Server Actions: logowanie, wróżby, konto, ulubione
  db/                  schemat Drizzle, połączenie SQLite, migrator
deploy/pi/              usługa systemd, kopia zapasowa, skrypty instalacji i wdrożenia
messages/              teksty interfejsu PL/EN
drizzle/               migracje SQL
```
