import type { L10n } from "./types";
import type { Element } from "./zodiac";

/**
 * Hand-written building blocks for the daily horoscope. Each day and sign
 * picks one sentence from every pool with a seeded generator, so the same
 * sign gets the same text all day, in both languages.
 * Polish sentences avoid past tense and gendered adjectives on purpose.
 */

export const openings: L10n[] = [
  { pl: "Dzień zaczyna się spokojniej, niż się spodziewasz.", en: "The day starts more calmly than you expect." },
  { pl: "Od rana coś ciągnie cię w nową stronę.", en: "From the morning something pulls you in a new direction." },
  { pl: "Dziś łatwiej usłyszeć własne myśli.", en: "Today it is easier to hear your own thoughts." },
  { pl: "Energia dnia sprzyja porządkom, i to nie tylko w szufladach.", en: "The day's energy favours tidying up, and not only in drawers." },
  { pl: "Ktoś z twojego otoczenia potrzebuje dziś odrobiny uwagi.", en: "Someone around you needs a little attention today." },
  { pl: "Księżyc podkręca emocje, więc warto liczyć do dziesięciu.", en: "The Moon turns up the emotions, so counting to ten is wise." },
  { pl: "Drobne przypadki układają się dziś w czytelny wzór.", en: "Small coincidences form a clear pattern today." },
  { pl: "To dobry dzień, żeby zacząć coś, co odkładasz od tygodni.", en: "A good day to start something you have been putting off for weeks." },
  { pl: "Masz dziś więcej cierpliwości niż zwykle i warto to wykorzystać.", en: "You have more patience than usual today, and it is worth using." },
  { pl: "W powietrzu wisi lekka zmiana planów.", en: "A slight change of plans is in the air." },
  { pl: "Dzień ma w sobie coś z niedzielnego poranka, nawet jeśli to środek tygodnia.", en: "The day has a Sunday-morning feel, even if it is mid-week." },
  { pl: "Gwiazdy podpowiadają: mniej mów, więcej obserwuj.", en: "The stars suggest: talk less, observe more." },
  { pl: "Dziś łatwo o dobre wrażenie, nawet bez starań.", en: "Making a good impression comes easily today, even without trying." },
  { pl: "Coś, co wczoraj wydawało się problemem, dziś wygląda na zadanie do zrobienia.", en: "What looked like a problem yesterday looks like a task today." },
  { pl: "Ciało daje znać, czego potrzebuje. Posłuchaj go.", en: "Your body is telling you what it needs. Listen." },
  { pl: "Dzień sprzyja szczerym rozmowom, także z samym sobą.", en: "The day favours honest conversations, including with yourself." },
];

export const elementLines: Record<Element, L10n[]> = {
  fire: [
    { pl: "Ognisty temperament dodaje ci odwagi, ale pilnuj, żeby nie parzyła innych.", en: "Your fiery temperament gives you courage; just make sure it does not burn others." },
    { pl: "Twój zapał może dziś porwać cały zespół.", en: "Your enthusiasm could carry a whole team today." },
    { pl: "Iskra pomysłu pojawi się w najmniej oczekiwanym momencie.", en: "A spark of an idea will appear at the least expected moment." },
    { pl: "Ruch dobrze ci zrobi: spacer, taniec, cokolwiek, co rozgrzeje.", en: "Movement will do you good: a walk, a dance, anything that warms you up." },
  ],
  earth: [
    { pl: "Twoja rzetelność zostanie dziś zauważona.", en: "Your reliability will be noticed today." },
    { pl: "Dobry dzień na sprawy praktyczne: rachunki, plany, porządki.", en: "A good day for practical matters: bills, plans, tidying." },
    { pl: "Stabilny grunt pod nogami pozwala ci pomóc komuś, kto go nie ma.", en: "Solid ground under your feet lets you help someone who lacks it." },
    { pl: "Przyjemności zmysłowe, jak dobre jedzenie czy ciepła kąpiel, mają dziś podwójną moc.", en: "Simple pleasures, good food or a warm bath, are twice as powerful today." },
  ],
  air: [
    { pl: "Myśli biegną szybko, zapisuj je, zanim uciekną.", en: "Thoughts run fast; write them down before they escape." },
    { pl: "Rozmowa z kimś spoza twojej bańki otworzy ci oczy.", en: "A conversation with someone outside your bubble will open your eyes." },
    { pl: "Lekkość, z jaką dziś podchodzisz do spraw, jest twoim atutem.", en: "The lightness you bring to things today is your strength." },
    { pl: "Ciekawość prowadzi cię we właściwe miejsce.", en: "Curiosity leads you to the right place." },
  ],
  water: [
    { pl: "Intuicja działa dziś jak kompas, warto jej zaufać.", en: "Your intuition works like a compass today; trust it." },
    { pl: "Emocje płyną szerzej niż zwykle, i nie ma w tym nic złego.", en: "Feelings run wider than usual, and there is nothing wrong with that." },
    { pl: "Ktoś bliski odczyta twoje intencje bez słów.", en: "Someone close will read your intentions without words." },
    { pl: "Woda cię uspokaja: herbata, deszcz za oknem, długi prysznic.", en: "Water calms you: tea, rain on the window, a long shower." },
  ],
};

export const love: L10n[] = [
  { pl: "W uczuciach liczy się dziś drobny gest, nie wielkie słowa.", en: "In love, a small gesture counts more than big words today." },
  { pl: "Ktoś myśli o tobie częściej, niż daje to po sobie poznać.", en: "Someone thinks of you more often than they let on." },
  { pl: "Dobry dzień, żeby wyjaśnić nieporozumienie sprzed kilku dni.", en: "A good day to clear up a misunderstanding from a few days ago." },
  { pl: "Bliskość wymaga dziś cierpliwości. Daj drugiej osobie czas.", en: "Closeness needs patience today. Give the other person time." },
  { pl: "Spontaniczne zaproszenie może zakończyć się czymś miłym.", en: "A spontaneous invitation may end in something lovely." },
  { pl: "Pozwól sobie być w relacji sobą, bez grania roli.", en: "Allow yourself to be yourself in a relationship, without playing a part." },
  { pl: "Stare wspomnienie wraca, ale nie musisz za nim iść.", en: "An old memory returns, but you do not have to follow it." },
  { pl: "Szczera rozmowa wieczorem zbliży was bardziej niż cały tydzień.", en: "An honest evening talk will bring you closer than a whole week." },
  { pl: "Serce chce przygody, rozum chce spokoju. Oba mają trochę racji.", en: "The heart wants adventure, the head wants peace. Both are a little right." },
  { pl: "Czułość wobec siebie to też miłość, i dziś jest jej potrzeba.", en: "Tenderness towards yourself is love too, and today it is needed." },
  { pl: "Uśmiech kogoś nieznajomego może poprawić ci cały dzień.", en: "A stranger's smile might make your whole day." },
  { pl: "Niedopowiedzenie w relacji prosi się o jedno proste pytanie.", en: "Something unsaid in a relationship is asking for one simple question." },
  { pl: "Wspólny posiłek zrobi dziś więcej niż długie rozmowy.", en: "A shared meal will do more than long talks today." },
  { pl: "Jeśli ktoś cię zaskoczy, daj mu kredyt zaufania.", en: "If someone surprises you, give them the benefit of the doubt." },
];

export const work: L10n[] = [
  { pl: "W pracy liczy się dziś jedna rzecz zrobiona dobrze, a nie pięć zaczętych.", en: "At work, one thing done well beats five things started." },
  { pl: "Dobry moment, żeby poprosić o to, na co zasługujesz.", en: "A good moment to ask for what you deserve." },
  { pl: "Ktoś doceni twoje zdanie, jeśli je wypowiesz.", en: "Someone will value your opinion if you voice it." },
  { pl: "Uważaj na pochopne obietnice. Lepiej obiecać mniej i dowieźć więcej.", en: "Watch out for hasty promises. Better to promise less and deliver more." },
  { pl: "Rutynowe zadanie okaże się ciekawsze, niż wygląda.", en: "A routine task will turn out more interesting than it looks." },
  { pl: "Pieniądze lubią dziś spokojne decyzje, nie impulsy.", en: "Money likes calm decisions today, not impulses." },
  { pl: "Współpraca przyniesie więcej niż samotna walka.", en: "Working together will bring more than fighting alone." },
  { pl: "Nowy pomysł warto zapisać i wrócić do niego za tydzień.", en: "Write the new idea down and come back to it in a week." },
  { pl: "Dzień sprzyja nauce: kurs, książka, rozmowa z kimś bardziej doświadczonym.", en: "The day favours learning: a course, a book, a talk with someone more experienced." },
  { pl: "Zrób przerwę, zanim zmęczenie zacznie podejmować decyzje za ciebie.", en: "Take a break before tiredness starts making decisions for you." },
  { pl: "Drobna zmiana w planie dnia zwiększy twoją skuteczność.", en: "A small change to your schedule will boost your effectiveness." },
  { pl: "Ktoś potrzebuje twojej pomocy, ale nie poprosi o nią wprost.", en: "Someone needs your help but will not ask directly." },
  { pl: "Domknij jedną zaległą sprawę, a reszta pójdzie lżej.", en: "Close one overdue matter and the rest will feel lighter." },
  { pl: "Odwaga w wyrażaniu pomysłów zostanie dziś nagrodzona.", en: "Courage in sharing ideas will be rewarded today." },
];

export const advice: L10n[] = [
  { pl: "Zrób dziś jedną rzecz wyłącznie dla siebie.", en: "Do one thing today purely for yourself." },
  { pl: "Wyjdź na zewnątrz, zanim zrobi się ciemno.", en: "Get outside before it gets dark." },
  { pl: "Zanim odpowiesz, weź oddech.", en: "Take a breath before you answer." },
  { pl: "Napisz do kogoś, o kim dawno nie myślisz.", en: "Message someone you have not thought about in a while." },
  { pl: "Odłóż telefon na godzinę przed snem.", en: "Put the phone down an hour before bed." },
  { pl: "Powiedz komuś, za co go cenisz.", en: "Tell someone what you appreciate about them." },
  { pl: "Wyrzuć jedną rzecz, której nie potrzebujesz.", en: "Throw away one thing you do not need." },
  { pl: "Zapisz trzy rzeczy, za które jesteś dziś wdzięczny lub wdzięczna.", en: "Write down three things you are grateful for today." },
  { pl: "Nie bierz wszystkiego do siebie.", en: "Do not take everything personally." },
  { pl: "Ugotuj coś prostego i zjedz to bez pośpiechu.", en: "Cook something simple and eat it slowly." },
  { pl: "Zaufaj pierwszemu przeczuciu.", en: "Trust your first instinct." },
  { pl: "Pozwól, żeby coś poszło nie po twojej myśli.", en: "Let something not go your way." },
  { pl: "Posłuchaj muzyki, której nie słuchasz od lat.", en: "Listen to music you have not heard in years." },
  { pl: "Idź spać wcześniej niż zwykle.", en: "Go to bed earlier than usual." },
  { pl: "Zapytaj o radę, zamiast zgadywać.", en: "Ask for advice instead of guessing." },
  { pl: "Zwolnij krok, dosłownie.", en: "Slow your pace, literally." },
];

export const luckyColors: L10n[] = [
  { pl: "granat", en: "navy" },
  { pl: "złoto", en: "gold" },
  { pl: "butelkowa zieleń", en: "bottle green" },
  { pl: "kość słoniowa", en: "ivory" },
  { pl: "bordo", en: "burgundy" },
  { pl: "srebro", en: "silver" },
  { pl: "rdza", en: "rust" },
  { pl: "błękit", en: "sky blue" },
  { pl: "śliwka", en: "plum" },
  { pl: "grafit", en: "graphite" },
  { pl: "miód", en: "honey" },
  { pl: "biel", en: "white" },
];
