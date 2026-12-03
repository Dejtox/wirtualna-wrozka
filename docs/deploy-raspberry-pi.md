# Wdrożenie na Raspberry Pi

Cel: aplikacja działa na Raspberry Pi w Dockerze, a z internetu jest dostępna pod `https://fuck-it.pl/ezosmezo` przez Cloudflare Tunnel (bez otwierania portów w routerze).

## Wymagania

- Raspberry Pi 4 lub 5, najlepiej 4 GB RAM lub więcej, system 64-bitowy (Raspberry Pi OS Lite 64-bit).
- Docker z pluginem compose: `curl -fsSL https://get.docker.com | sh`, potem `sudo usermod -aG docker $USER` i ponowne zalogowanie.
- Domena `fuck-it.pl` w Cloudflare (darmowy plan), jeśli ścieżka `/ezosmezo` ma działać na głównej domenie.

## 1. Kod i konfiguracja

```bash
git clone https://github.com/Dejtox/wirtualna-wrozka.git
cd wirtualna-wrozka
cp .env.example .env
```

W `.env` ustaw co najmniej:

```
AUTH_SECRET=<wynik: openssl rand -base64 32>
POSTGRES_PASSWORD=<długie losowe hasło>
BASE_PATH=/ezosmezo
AUTH_URL=https://fuck-it.pl/ezosmezo/api/auth
CLOUDFLARE_TUNNEL_TOKEN=<token z kroku 3>
```

## 2. Start

```bash
docker compose up -d --build          # sama aplikacja + baza, na http://127.0.0.1:3000/ezosmezo
docker compose --profile tunnel up -d --build   # to samo + Cloudflare Tunnel
```

Pierwszy build na Pi trwa kilka do kilkunastu minut. Migracje bazy uruchamiają się same przy każdym starcie. Dane bazy są w wolumenie `pgdata`.

## 3. Cloudflare Tunnel

1. Dodaj domenę `fuck-it.pl` do Cloudflare i zmień serwery DNS w panelu home.pl na te, które poda Cloudflare. Istniejące rekordy (strona, poczta) Cloudflare skopiuje; sprawdź je przed przełączeniem.
2. Cloudflare Zero Trust → Networks → Tunnels → *Create tunnel* (typ cloudflared). Skopiuj token do `CLOUDFLARE_TUNNEL_TOKEN`.
3. W tunelu dodaj *Public hostname*: domena `fuck-it.pl`, ścieżka `ezosmezo/*` (i drugi wpis z samą ścieżką `ezosmezo`), usługa `http://app:3000`.

Reszta domeny działa jak dotąd, a tylko `/ezosmezo` trafia na Pi.

Prostsza alternatywa bez przenoszenia DNS: subdomena, np. `ezosmezo.fuck-it.pl`, jako rekord CNAME w home.pl wskazujący na tunel. Wtedy ustaw `BASE_PATH=` (puste) i `AUTH_URL=https://ezosmezo.fuck-it.pl/api/auth`.

## Aktualizacja

```bash
git pull
docker compose --profile tunnel up -d --build
```

## Kopia zapasowa bazy

```bash
docker compose exec db pg_dump -U wrozka wrozka | gzip > backup-$(date +%F).sql.gz
```
