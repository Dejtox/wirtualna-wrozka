# Wdrożenie na Raspberry Pi (bez Dockera)

Aplikacja działa jako zwykły proces Node pod systemd, a dane trzyma w jednym pliku SQLite. Na Pi nic się nie kompiluje: paczkę buduje się na komputerze albo w CI i kopiuje gotową. Zużycie po rozgrzaniu: ok. 150 MB RAM, ok. 100 MB na karcie (plus prywatny Node ok. 180 MB).

Docelowy adres: `https://ezosmezo.fuck-it.pl` (subdomena). Ścieżka `fuck-it.pl/ezosmezo` też jest możliwa (`BASE_PATH=/ezosmezo`), ale wymagałaby przekierowania ruchu w aplikacji, która dziś obsługuje `fuck-it.pl`.

## Co trafia na Pi

| Miejsce | Co to |
| --- | --- |
| `/opt/ezosmezo/node` | prywatny Node.js 22 (systemowy Node 20 i boty zostają bez zmian) |
| `/opt/ezosmezo/releases/*`, `/opt/ezosmezo/current` | trzy ostatnie wersje aplikacji i dowiązanie do bieżącej |
| `/opt/ezosmezo/data/wrozka.db` | baza SQLite |
| `/opt/ezosmezo/backups` | codzienne kopie bazy z 14 dni |
| `/etc/ezosmezo/ezosmezo.env` | ustawienia i sekret logowania |
| `ezosmezo.service`, `ezosmezo-backup.timer` | usługa i kopia o 3:30 |

Usługa słucha tylko lokalnie (`localhost:3010`), działa jako osobny użytkownik `ezosmezo` bez powłoki, ma niższy priorytet niż boty (`Nice=10`, maks. 1 rdzeń) i limit sterty V8 192 MB. Limity pamięci systemd na tym Pi nie działają (`cgroup_disable=memory`), dlatego pamięć ogranicza Node.

## 1. Przygotowanie (raz)

Przed pierwszą instalacją warto zrobić kopię karty SD.

Z komputera, w katalogu repozytorium:

```bash
ssh decode@192.168.0.47 'mkdir -p /tmp/ezosmezo-setup'
scp deploy/pi/install.sh deploy/pi/*.service deploy/pi/*.timer deploy/pi/Caddyfile decode@192.168.0.47:/tmp/ezosmezo-setup/
ssh decode@192.168.0.47 'sudo /tmp/ezosmezo-setup/install.sh'
```

Skrypt sprawdza wolne miejsce (min. 800 MB), pobiera Node z nodejs.org ze sprawdzeniem sumy SHA-256, tworzy katalogi i plik ustawień z losowym `AUTH_SECRET`, instaluje usługę. Niczego nie wystawia do internetu i jeszcze nie uruchamia aplikacji. Inny adres publiczny: `PUBLIC_URL=https://... ./install.sh`.

## 2. Wdrożenie (za każdym razem)

```bash
PI=decode@192.168.0.47 deploy/pi/deploy.sh
```

Skrypt buduje paczkę (`scripts/package.sh`), kopiuje ją na Pi, przełącza `current`, restartuje usługę i czeka, aż strona odpowie 200. Jeśli nie odpowie, wypisuje logi. Migracje bazy uruchamiają się same przy starcie. Powrót do poprzedniej wersji:

```bash
PI=decode@192.168.0.47 deploy/pi/deploy.sh --rollback
```

Gotową paczkę buduje też CI (artefakt `ezosmezo-release` w każdym przebiegu na GitHubie), na wypadek gdyby budowanie lokalne było niewygodne.

Sprawdzenie na Pi:

```bash
systemctl status ezosmezo
journalctl -u ezosmezo -f
curl -I http://localhost:3010/pl
```

## 3. Wystawienie do internetu

### Wariant A: Cloudflare Tunnel

Nie otwiera żadnych portów w routerze i nie zależy od publicznego IP.

1. Załóż darmowe konto Cloudflare i dodaj domenę `fuck-it.pl`. Cloudflare zaimportuje rekordy DNS z home.pl. **Porównaj je z panelem home.pl przed przełączeniem**, zwłaszcza `A` dla `fuck-it.pl` (79.96.171.254) i `MX` dla poczty, plus ewentualne `TXT` (SPF, DKIM, DMARC). Rekordy poczty muszą być „DNS only” (szara chmurka).
2. W home.pl zmień serwery nazw domeny na dwa podane przez Cloudflare. Propagacja trwa zwykle od kilku minut do kilku godzin, poczta i obecna strona działają dalej, jeśli rekordy zgadzają się z krokiem 1.
3. Zero Trust → Networks → Tunnels → *Create a tunnel* (cloudflared). Wybierz Debian, arm64 i wykonaj na Pi dwa polecenia z ekranu (instalacja pakietu `cloudflared` i `sudo cloudflared service install <token>`).
4. W tunelu dodaj *Public hostname*: `ezosmezo.fuck-it.pl` → `http://localhost:3010`.

Zużycie cloudflared: ok. 30–40 MB RAM.

### Wariant B: przekierowanie portu w routerze + Caddy (wybrany)

Wymaga stałego publicznego IP w domu (albo dynamicznego, które rzadko się zmienia, plus aktualizacja rekordu przy zmianie) i braku CGNAT u operatora.

1. **Sprawdź IP.** Adres WAN w panelu routera musi być taki sam jak ten z `curl -4 ifconfig.me`. Jeśli router pokazuje 100.64.x.x–100.127.x.x albo 10.x/172.16–31.x/192.168.x, operator stosuje CGNAT i przekierowanie nie zadziała.
2. **Router.** Stały adres DHCP dla Pi (192.168.0.47) i przekierowanie TCP 80 i 443 na ten adres. Port 80 jest potrzebny do wystawienia certyfikatu i przekierowania na HTTPS.
3. **home.pl.** Rekord `A` dla `ezosmezo` (czyli `ezosmezo.fuck-it.pl`) wskazujący na publiczne IP domu, TTL 300–3600. Reszta domeny i poczta bez zmian.
4. **Caddy na Pi** (ok. 30–40 MB RAM):

   ```bash
   sudo apt install -y caddy
   sudo install -m 644 /tmp/ezosmezo-setup/Caddyfile /etc/caddy/Caddyfile
   sudo systemctl reload caddy
   ```

   Caddy sam pobierze certyfikat Let's Encrypt, gdy DNS i porty będą gotowe (`journalctl -u caddy -f`).

Otwarte z internetu są wtedy tylko 80 i 443 do Caddy; aplikacja dalej słucha wyłącznie na `localhost:3010`. Przy okazji warto wyłączyć logowanie hasłem po SSH i sprawdzić, czy panel na porcie 8787 nie jest dostępny z zewnątrz.

### Wariant C: tylko IPv6 + Caddy (wybrany)

Łącze Play działa w trybie DS-Lite: router ma WAN `192.0.0.2`, czyli nie ma własnego publicznego IPv4 i przekierowanie portów IPv4 nie zadziała. Pi ma za to publiczny adres IPv6, więc strona może być dostępna pod rekordem `AAAA`. **Ograniczenie:** otworzy się tylko u osób, które mają IPv6 (w Polsce mniej więcej co trzecia–druga osoba, zależnie od operatora); reszta zobaczy błąd połączenia.

1. **Stały adres IPv6 Pi.** Odczyt: `ip -6 addr show scope global`. Adres tymczasowy (privacy) się zmienia, dlatego używamy stałego (bez `temporary`). Jeśli Play zmienia prefiks, rekord trzeba zaktualizować.
2. **Router (Play Box).** W ustawieniach zapory IPv6 reguła przepuszczająca TCP 80 i 443 tylko do adresu IPv6 Pi. Nie włączać DMZ ani otwierania wszystkich portów: na Pi słuchają też SSH (22), rpcbind (111) i panel (8787).
3. **home.pl.** Rekord `AAAA` dla `ezosmezo` wskazujący na adres IPv6 Pi. Bez rekordu `A`.
4. **Caddy na Pi** jak w wariancie B (`apt install caddy`, plik `deploy/pi/Caddyfile`). Let's Encrypt sprawdza domenę także po IPv6, więc certyfikat wystawi się sam.

Przejście później na Cloudflare Tunnel (wariant A) albo publiczne IPv4 nie wymaga zmian w aplikacji.

## Kopie zapasowe

`ezosmezo-backup.timer` codziennie robi spójną kopię bazy (także w trakcie działania aplikacji) i trzyma 14 ostatnich. Kopie leżą na tej samej karcie, więc warto je dodatkowo ściągać na inny komputer, np.:

```bash
rsync -a decode@192.168.0.47:/opt/ezosmezo/backups/ ./ezosmezo-backups/
```

Ręczna kopia: `sudo systemctl start ezosmezo-backup`. Przywrócenie: zatrzymać usługę, skopiować wybrany plik na `/opt/ezosmezo/data/wrozka.db` (właściciel `ezosmezo`), usunąć `wrozka.db-wal` i `wrozka.db-shm`, uruchomić usługę.

## Odinstalowanie

```bash
sudo systemctl disable --now ezosmezo ezosmezo-backup.timer
sudo rm /etc/systemd/system/ezosmezo*.{service,timer} && sudo systemctl daemon-reload
sudo rm -rf /opt/ezosmezo /etc/ezosmezo && sudo userdel ezosmezo
```

Z tunelem dodatkowo: `sudo cloudflared service uninstall`.
