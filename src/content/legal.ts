import type { Locale } from "./types";

type Doc = { title: string; sections: { h: string; p: string[] }[] };

export const terms: Record<Locale, Doc> = {
  pl: {
    title: "Regulamin",
    sections: [
      { h: "Czym jest serwis", p: ["Wirtualna Wróżka to projekt hobbystyczny i portfolio. Losowania kart, odpowiedzi kuli i horoskopy służą wyłącznie rozrywce."] },
      { h: "Czego nie obiecujemy", p: ["Wróżby nie są poradą medyczną, prawną, psychologiczną ani finansową. Nie podejmuj ważnych decyzji wyłącznie na ich podstawie."] },
      { h: "Konto", p: ["Do wróżb potrzebne jest konto. Każde konto ma dzienny limit wróżb, żeby serwis działał sprawnie dla wszystkich.", "Konto możesz w każdej chwili usunąć w ustawieniach. Usuwamy wtedy wszystkie twoje dane."] },
      { h: "Treści", p: ["Opisy kart i horoskopy są pisane dla tego serwisu. Rysunki kart są własne, inspirowane klasyczną symboliką tarota."] },
    ],
  },
  en: {
    title: "Terms",
    sections: [
      { h: "What this is", p: ["Virtual Fortune Teller is a hobby and portfolio project. Card draws, crystal ball answers and horoscopes are for entertainment only."] },
      { h: "What we do not promise", p: ["Readings are not medical, legal, psychological or financial advice. Do not make important decisions based on them alone."] },
      { h: "Your account", p: ["Readings require an account. Each account has a daily reading limit so the service stays fast for everyone.", "You can delete your account at any time in settings. All your data is removed with it."] },
      { h: "Content", p: ["Card descriptions and horoscopes are written for this site. The card drawings are original, inspired by classic tarot symbolism."] },
    ],
  },
};

export const privacy: Record<Locale, Doc> = {
  pl: {
    title: "Prywatność",
    sections: [
      { h: "Jakie dane zbieramy", p: ["Adres e-mail i hasło (przechowywane wyłącznie jako skrót bcrypt), opcjonalnie imię, datę urodzenia i znak zodiaku.", "Historię twoich wróżb, notatki i ulubione karty."] },
      { h: "Po co", p: ["Tylko po to, żeby działało konto, dziennik i horoskop. Nie sprzedajemy danych, nie wysyłamy reklam i nie używamy zewnętrznych narzędzi śledzących."] },
      { h: "Ciasteczka", p: ["Używamy ciasteczka sesji (logowanie) i ciasteczka z wybranym wyglądem strony. Oba są niezbędne do działania serwisu."] },
      { h: "Twoje prawa", p: ["Możesz poprawić swoje dane w ustawieniach konta albo usunąć konto wraz z całą historią jednym przyciskiem."] },
    ],
  },
  en: {
    title: "Privacy",
    sections: [
      { h: "What we collect", p: ["Your email and password (stored only as a bcrypt hash), and optionally a name, date of birth and zodiac sign.", "Your reading history, notes and favourite cards."] },
      { h: "Why", p: ["Only to run your account, journal and horoscope. We do not sell data, send marketing or use third-party trackers."] },
      { h: "Cookies", p: ["We use a session cookie (sign-in) and a cookie that remembers the look you chose. Both are needed for the site to work."] },
      { h: "Your rights", p: ["You can correct your details in account settings or delete your account and its whole history with one button."] },
    ],
  },
};
