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
scp deploy/pi/install.sh deploy/pi/*.service deploy/pi/*.timer decode@192.168.0.47:/tmp/ezosmezo-setup/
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

### Wariant A: Cloudflare Tunnel (zalecany)

Nie otwiera żadnych portów w routerze i nie zależy od publicznego IP.

1. Załóż darmowe konto Cloudflare i dodaj domenę `fuck-it.pl`. Cloudflare zaimportuje rekordy DNS z home.pl. **Porównaj je z panelem home.pl przed przełączeniem**, zwłaszcza `A` dla `fuck-it.pl` (79.96.171.254) i `MX` dla poczty, plus ewentualne `TXT` (SPF, DKIM, DMARC). Rekordy poczty muszą być „DNS only” (szara chmurka).
2. W home.pl zmień serwery nazw domeny na dwa podane przez Cloudflare. Propagacja trwa zwykle od kilku minut do kilku godzin, poczta i obecna strona działają dalej, jeśli rekordy zgadzają się z krokiem 1.
3. Zero Trust → Networks → Tunnels → *Create a tunnel* (cloudflared). Wybierz Debian, arm64 i wykonaj na Pi dwa polecenia z ekranu (instalacja pakietu `cloudflared` i `sudo cloudflared service install <token>`).
4. W tunelu dodaj *Public hostname*: `ezosmezo.fuck-it.pl` → `http://localhost:3010`.

Zużycie cloudflared: ok. 30–40 MB RAM.

### Wariant B: przekierowanie portu w routerze

Wymaga stałego publicznego IP w domu. W home.pl rekord `A` `ezosmezo` → IP domu, w routerze przekierowanie 80 i 443 na Pi, na Pi serwer Caddy z automatycznym certyfikatem Let's Encrypt jako proxy do `localhost:3010`. Prostsze w DNS, ale otwiera domową sieć na ruch z internetu.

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
