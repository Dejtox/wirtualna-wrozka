import type { TarotCard } from "../types";

type Major = Omit<TarotCard, "arcana" | "suit">;

const major: Major[] = [
  {
    id: "the-fool",
    number: 0,
    name: { pl: "Głupiec", en: "The Fool" },
    keywords: { pl: ["początek", "ryzyko", "ciekawość"], en: ["beginnings", "risk", "curiosity"] },
    upright: {
      pl: "Stoisz na progu czegoś nowego i nie musisz znać całej drogi, żeby zrobić pierwszy krok. Ta karta zachęca do lekkości, spontaniczności i zaufania, że po drodze nauczysz się reszty.",
      en: "You are standing at the edge of something new, and you do not need to see the whole road to take the first step. The card asks for lightness, spontaneity and trust that you will learn the rest on the way.",
    },
    reversed: {
      pl: "Entuzjazm wyprzedza rozsądek. Zanim skoczysz, sprawdź, czy nie uciekasz przed czymś, co trzeba najpierw domknąć.",
      en: "Enthusiasm is running ahead of judgement. Before you leap, check whether you are running away from something that needs closing first.",
    },
    symbolism: {
      pl: "Wędrowiec z tobołkiem na krawędzi urwiska, przy nim pies. Biała róża mówi o niewinności, słońce za plecami o tym, że świat mu sprzyja.",
      en: "A wanderer with a small bundle at the edge of a cliff, a dog at his heels. The white rose speaks of innocence; the sun behind him says the world is on his side.",
    },
  },
  {
    id: "the-magician",
    number: 1,
    name: { pl: "Mag", en: "The Magician" },
    keywords: { pl: ["wola", "sprawczość", "umiejętności"], en: ["will", "agency", "skill"] },
    upright: {
      pl: "Masz pod ręką wszystko, czego potrzebujesz. Mag mówi, że teraz liczy się skupienie i decyzja: połącz to, co umiesz, z tym, czego chcesz, a rzeczy zaczną się dziać.",
      en: "Everything you need is already on the table. The Magician says focus and decision matter now: join what you can do with what you want, and things will start to move.",
    },
    reversed: {
      pl: "Energia się rozprasza albo ktoś gra pozorami. Zadaj sobie pytanie, czy talent służy celowi, czy tylko efektowi.",
      en: "Energy is scattering, or someone is playing with appearances. Ask whether talent is serving a purpose or only an effect.",
    },
    symbolism: {
      pl: "Jedna ręka wskazuje niebo, druga ziemię: co na górze, to na dole. Na stole leżą znaki czterech kolorów, czyli narzędzia całego świata.",
      en: "One hand points to the sky, the other to the earth: as above, so below. On the table lie the emblems of the four suits, the tools of the whole world.",
    },
  },
  {
    id: "the-high-priestess",
    number: 2,
    name: { pl: "Kapłanka", en: "The High Priestess" },
    keywords: { pl: ["intuicja", "tajemnica", "cisza"], en: ["intuition", "mystery", "silence"] },
    upright: {
      pl: "Odpowiedź nie przyjdzie z zewnątrz. Kapłanka prosi o ciszę i cierpliwość, bo to, co wiesz w środku, jest teraz pewniejsze niż każda rada.",
      en: "The answer will not come from outside. The High Priestess asks for quiet and patience, because what you know inside is now more reliable than any advice.",
    },
    reversed: {
      pl: "Zagłuszasz przeczucia hałasem cudzych opinii. Coś ukrytego może wkrótce wyjść na jaw.",
      en: "You are drowning your instincts in the noise of other people's opinions. Something hidden may soon come to light.",
    },
    symbolism: {
      pl: "Siedzi między jasną i ciemną kolumną, za nią zasłona z granatami. Zwój Tory na kolanach jest na wpół ukryty: wiedza jest, ale nie dla każdego.",
      en: "She sits between a light and a dark pillar, a veil of pomegranates behind her. The scroll in her lap is half hidden: the knowledge exists, but not for everyone.",
    },
  },
  {
    id: "the-empress",
    number: 3,
    name: { pl: "Cesarzowa", en: "The Empress" },
    keywords: { pl: ["obfitość", "troska", "twórczość"], en: ["abundance", "nurture", "creativity"] },
    upright: {
      pl: "To czas wzrostu. Coś, o co dbasz, zaczyna owocować, a ty możesz pozwolić sobie na przyjemność, wygodę i bliskość bez poczucia winy.",
      en: "This is a season of growth. Something you have tended is beginning to bear fruit, and you can allow yourself pleasure, comfort and closeness without guilt.",
    },
    reversed: {
      pl: "Dajesz innym więcej, niż sobie. Twórczy zastój mija, gdy wracasz do ciała, natury i odpoczynku.",
      en: "You are giving others more than you give yourself. A creative block lifts when you return to your body, to nature and to rest.",
    },
    symbolism: {
      pl: "Kobieta na miękkich poduszkach wśród dojrzałego zboża, przy niej znak Wenus. Strumień i las mówią o życiu, które płynie bez wysiłku.",
      en: "A woman on soft cushions among ripe wheat, the sign of Venus beside her. The stream and the forest speak of life that flows without strain.",
    },
  },
  {
    id: "the-emperor",
    number: 4,
    name: { pl: "Cesarz", en: "The Emperor" },
    keywords: { pl: ["struktura", "autorytet", "granice"], en: ["structure", "authority", "boundaries"] },
    upright: {
      pl: "Potrzebny jest porządek i plan. Cesarz przypomina, że stabilność buduje się z decyzji i konsekwencji, a granice chronią to, co ważne.",
      en: "Order and a plan are needed. The Emperor reminds you that stability is built from decisions and follow-through, and that boundaries protect what matters.",
    },
    reversed: {
      pl: "Kontrola zamienia się w sztywność albo ktoś narzuca ci swoje zasady. Sprawdź, czyje reguły naprawdę obowiązują.",
      en: "Control is turning into rigidity, or someone is imposing their rules on you. Check whose rules are really in force.",
    },
    symbolism: {
      pl: "Władca na kamiennym tronie z głowami barana, za nim nagie góry. Pod szatą zbroja: autorytet zdobyty doświadczeniem.",
      en: "A ruler on a stone throne carved with rams' heads, bare mountains behind him. Armour under the robe: authority earned through experience.",
    },
  },
  {
    id: "the-hierophant",
    number: 5,
    name: { pl: "Kapłan", en: "The Hierophant" },
    keywords: { pl: ["tradycja", "nauka", "wspólnota"], en: ["tradition", "learning", "community"] },
    upright: {
      pl: "Warto oprzeć się na sprawdzonej wiedzy, nauczycielu albo wspólnocie. Nie wszystko trzeba wymyślać od nowa.",
      en: "It is worth leaning on proven knowledge, a teacher or a community. Not everything has to be invented from scratch.",
    },
    reversed: {
      pl: "Zasady, które kiedyś pomagały, dziś ciążą. Masz prawo zapytać, czy tradycja wciąż ci służy.",
      en: "Rules that once helped now weigh you down. You are allowed to ask whether tradition still serves you.",
    },
    symbolism: {
      pl: "Duchowny unosi dłoń w błogosławieństwie, u jego stóp dwóch uczniów i skrzyżowane klucze. To most między niebem a codziennością.",
      en: "A priest raises his hand in blessing, two followers and crossed keys at his feet. He is the bridge between heaven and the everyday.",
    },
  },
  {
    id: "the-lovers",
    number: 6,
    name: { pl: "Kochankowie", en: "The Lovers" },
    keywords: { pl: ["wybór", "więź", "wartości"], en: ["choice", "bond", "values"] },
    upright: {
      pl: "Chodzi o więź i o wybór, który z niej wynika. Kochankowie pytają, co jest dla ciebie naprawdę ważne, i proszą, żeby decyzja była z tym zgodna.",
      en: "This is about connection and the choice that comes from it. The Lovers ask what truly matters to you and want your decision to match it.",
    },
    reversed: {
      pl: "Rozdźwięk między sercem a rozsądkiem albo między tobą a bliską osobą. Uczciwa rozmowa zrobi więcej niż odkładanie wyboru.",
      en: "A gap between heart and head, or between you and someone close. An honest conversation will do more than putting off the choice.",
    },
    symbolism: {
      pl: "Para pod skrzydłami anioła, za nimi drzewo życia i drzewo poznania z wężem. Miłość tu jest także odpowiedzialnością.",
      en: "A couple beneath an angel's wings, behind them the tree of life and the tree of knowledge with its serpent. Love here is also responsibility.",
    },
  },
  {
    id: "the-chariot",
    number: 7,
    name: { pl: "Rydwan", en: "The Chariot" },
    keywords: { pl: ["determinacja", "ruch", "zwycięstwo"], en: ["drive", "momentum", "victory"] },
    upright: {
      pl: "Ruszasz do przodu siłą woli. Rydwan mówi, że sprzeczne siły da się poprowadzić w jednym kierunku, jeśli trzymasz cel przed oczami.",
      en: "You are moving forward by force of will. The Chariot says opposing forces can be steered in one direction if you keep the goal in sight.",
    },
    reversed: {
      pl: "Pędzisz, ale nie wiadomo dokąd. Zatrzymaj się, zanim konie pociągną w dwie różne strony.",
      en: "You are racing, but it is unclear where to. Pause before the horses pull in two different directions.",
    },
    symbolism: {
      pl: "Woźnica bez lejców, przed nim czarny i biały sfinks. Prowadzi je nie siłą rąk, ale skupieniem.",
      en: "A charioteer without reins, a black and a white sphinx before him. He steers them not with his hands but with focus.",
    },
  },
  {
    id: "strength",
    number: 8,
    name: { pl: "Moc", en: "Strength" },
    keywords: { pl: ["odwaga", "łagodność", "cierpliwość"], en: ["courage", "gentleness", "patience"] },
    upright: {
      pl: "Prawdziwa siła jest spokojna. Ta karta mówi, że trudne emocje i trudnych ludzi da się oswoić cierpliwością, a nie walką.",
      en: "Real strength is calm. This card says difficult feelings and difficult people can be tamed with patience rather than a fight.",
    },
    reversed: {
      pl: "Brakuje ci wiary w siebie albo tłumisz to, co w środku głośne. Łagodność wobec siebie to pierwszy krok.",
      en: "Self-belief is low, or you are holding down something loud inside. Gentleness towards yourself is the first step.",
    },
    symbolism: {
      pl: "Kobieta spokojnie zamyka paszczę lwa. Nad jej głową znak nieskończoności, wokół bioder wieniec kwiatów.",
      en: "A woman calmly closes a lion's jaws. Above her head the sign of infinity, a garland of flowers around her waist.",
    },
  },
  {
    id: "the-hermit",
    number: 9,
    name: { pl: "Pustelnik", en: "The Hermit" },
    keywords: { pl: ["samotność", "refleksja", "mądrość"], en: ["solitude", "reflection", "wisdom"] },
    upright: {
      pl: "Czas się wycofać i posłuchać siebie. Pustelnik nie ucieka od świata: odchodzi na chwilę, żeby wrócić z jaśniejszym spojrzeniem.",
      en: "Time to step back and listen to yourself. The Hermit is not running from the world: he leaves for a while to return with clearer sight.",
    },
    reversed: {
      pl: "Samotność przestała pomagać i zaczyna izolować. Albo przeciwnie: boisz się zostać w ciszy z własnymi myślami.",
      en: "Solitude has stopped helping and started isolating. Or the opposite: you are afraid to be alone with your thoughts.",
    },
    symbolism: {
      pl: "Starzec na ośnieżonym szczycie z latarnią, w której świeci gwiazda. Oświetla tylko jeden krok naprzód, i to wystarcza.",
      en: "An old man on a snowy peak with a lantern holding a star. It lights only the next step, and that is enough.",
    },
  },
  {
    id: "wheel-of-fortune",
    number: 10,
    name: { pl: "Koło Fortuny", en: "Wheel of Fortune" },
    keywords: { pl: ["zmiana", "cykle", "szansa"], en: ["change", "cycles", "chance"] },
    upright: {
      pl: "Koło się obraca i tym razem na twoją korzyść. To, co wygląda na zbieg okoliczności, może być otwierającymi się drzwiami.",
      en: "The wheel is turning, and this time in your favour. What looks like coincidence may be a door opening.",
    },
    reversed: {
      pl: "Okres pod górkę, na który nie masz pełnego wpływu. Pamiętaj, że koło nie zatrzymuje się na dole na zawsze.",
      en: "An uphill stretch you cannot fully control. Remember that the wheel never stays at the bottom for good.",
    },
    symbolism: {
      pl: "Wielkie koło z literami i znakami alchemicznymi, na nim sfinks, wąż i postać Anubisa. W rogach cztery skrzydlate istoty czytają księgi.",
      en: "A great wheel with letters and alchemical signs, a sphinx, a serpent and Anubis upon it. Four winged creatures read books in the corners.",
    },
  },
  {
    id: "justice",
    number: 11,
    name: { pl: "Sprawiedliwość", en: "Justice" },
    keywords: { pl: ["prawda", "równowaga", "konsekwencje"], en: ["truth", "balance", "consequence"] },
    upright: {
      pl: "Sprawy zostaną zważone uczciwie. Sprawiedliwość prosi o jasność i odpowiedzialność: to, co dajesz, wraca.",
      en: "Matters will be weighed fairly. Justice asks for clarity and accountability: what you give comes back.",
    },
    reversed: {
      pl: "Coś jest nie w porządku, a ty o tym wiesz. Unikanie odpowiedzialności tylko odsuwa rozliczenie w czasie.",
      en: "Something is off, and you know it. Avoiding responsibility only postpones the reckoning.",
    },
    symbolism: {
      pl: "Postać na tronie z mieczem i wagą. Miecz tnie do prawdy, waga pilnuje, żeby żadna strona nie przeważyła.",
      en: "A seated figure with a sword and scales. The sword cuts to the truth; the scales keep either side from tipping.",
    },
  },
  {
    id: "the-hanged-man",
    number: 12,
    name: { pl: "Wisielec", en: "The Hanged Man" },
    keywords: { pl: ["pauza", "nowa perspektywa", "poddanie się"], en: ["pause", "new perspective", "surrender"] },
    upright: {
      pl: "Nic się teraz nie przyspieszy, i dobrze. Wisielec zachęca, żeby spojrzeć na sprawę z zupełnie innej strony, zanim zrobisz następny ruch.",
      en: "Nothing will speed up right now, and that is fine. The Hanged Man invites you to look at things from a completely different angle before your next move.",
    },
    reversed: {
      pl: "Czekanie zamienia się w zawieszenie. Jeśli od dawna nic się nie zmienia, może to ty musisz coś puścić.",
      en: "Waiting has turned into limbo. If nothing has changed for a long time, perhaps you are the one who needs to let go.",
    },
    symbolism: {
      pl: "Mężczyzna wisi głową w dół, przywiązany za stopę, z aureolą wokół głowy. Jego twarz jest spokojna: to wybór, nie kara.",
      en: "A man hangs upside down by one foot, a halo around his head. His face is calm: this is a choice, not a punishment.",
    },
  },
  {
    id: "death",
    number: 13,
    name: { pl: "Śmierć", en: "Death" },
    keywords: { pl: ["koniec", "przemiana", "oczyszczenie"], en: ["ending", "transformation", "release"] },
    upright: {
      pl: "Ta karta rzadko mówi o dosłownej śmierci. Coś się kończy, żeby zrobić miejsce na nowe, i im mniej się tego trzymasz, tym łagodniej przebiega zmiana.",
      en: "This card rarely means a literal death. Something is ending to make room for what comes next, and the less you cling, the gentler the change.",
    },
    reversed: {
      pl: "Opierasz się zmianie, która i tak nadejdzie. Trzymanie się starego zabiera siły potrzebne na nowe.",
      en: "You are resisting a change that will come anyway. Holding on to the old drains the strength you need for the new.",
    },
    symbolism: {
      pl: "Kościotrup w zbroi na białym koniu, przed nim ludzie każdego stanu. Na horyzoncie między dwiema wieżami wschodzi słońce.",
      en: "A skeleton in armour on a white horse, people of every rank before him. On the horizon, between two towers, the sun is rising.",
    },
  },
  {
    id: "temperance",
    number: 14,
    name: { pl: "Umiarkowanie", en: "Temperance" },
    keywords: { pl: ["równowaga", "umiar", "uzdrowienie"], en: ["balance", "moderation", "healing"] },
    upright: {
      pl: "Złoty środek jest w zasięgu ręki. Umiarkowanie radzi mieszać, a nie wybierać skrajności, i dać sprawom czas, żeby się ułożyły.",
      en: "The middle way is within reach. Temperance advises blending rather than choosing extremes, and giving things time to settle.",
    },
    reversed: {
      pl: "Za dużo albo za mało: pracy, emocji, bodźców. Zauważ, gdzie przechyla się waga, i delikatnie ją wyrównaj.",
      en: "Too much or too little: work, feeling, stimulation. Notice where the scale tips and gently even it out.",
    },
    symbolism: {
      pl: "Anioł przelewa wodę między dwoma kielichami, jedną stopą na lądzie, drugą w wodzie. Ścieżka za nim prowadzi ku koronie światła.",
      en: "An angel pours water between two cups, one foot on land and one in the water. The path behind leads towards a crown of light.",
    },
  },
  {
    id: "the-devil",
    number: 15,
    name: { pl: "Diabeł", en: "The Devil" },
    keywords: { pl: ["przywiązanie", "pokusa", "cień"], en: ["attachment", "temptation", "shadow"] },
    upright: {
      pl: "Coś trzyma cię mocniej, niż chcesz przyznać: nawyk, relacja, lęk. Łańcuchy na tej karcie są luźne, więc wyjście istnieje.",
      en: "Something holds you tighter than you care to admit: a habit, a relationship, a fear. The chains on this card are loose, so there is a way out.",
    },
    reversed: {
      pl: "Zaczynasz widzieć, co cię wiązało, i odzyskujesz wolność. To dobry moment, by zerwać z tym, co szkodzi.",
      en: "You are beginning to see what bound you, and freedom is returning. A good moment to break with what does you harm.",
    },
    symbolism: {
      pl: "Rogata postać na cokole, u jej stóp para w łańcuchach. Pętle na ich szyjach są tak luźne, że mogliby je zdjąć.",
      en: "A horned figure on a pedestal, a chained couple at its feet. The loops around their necks are loose enough to lift off.",
    },
  },
  {
    id: "the-tower",
    number: 16,
    name: { pl: "Wieża", en: "The Tower" },
    keywords: { pl: ["wstrząs", "przebudzenie", "prawda"], en: ["upheaval", "awakening", "truth"] },
    upright: {
      pl: "Coś zbudowanego na złym fundamencie się sypie. To bywa nagłe i nieprzyjemne, ale po Wieży widać wreszcie, co jest prawdziwe.",
      en: "Something built on a weak foundation is coming down. It can be sudden and unpleasant, but after the Tower you can finally see what is real.",
    },
    reversed: {
      pl: "Odkładasz nieuniknioną zmianę albo wstrząs przechodzi łagodniej, niż się obawiasz. Lepiej rozebrać mur własnymi rękami, niż czekać na piorun.",
      en: "You are postponing an inevitable change, or the shake-up is milder than feared. Better to take the wall down yourself than wait for lightning.",
    },
    symbolism: {
      pl: "Piorun trafia w wieżę, z której spada korona i dwie postaci. Iskry wokół mają kształt hebrajskiej litery jod, znaku boskiej iskry.",
      en: "Lightning strikes a tower, a crown and two figures fall. The sparks around them are shaped like the Hebrew letter yod, the divine spark.",
    },
  },
  {
    id: "the-star",
    number: 17,
    name: { pl: "Gwiazda", en: "The Star" },
    keywords: { pl: ["nadzieja", "odnowa", "spokój"], en: ["hope", "renewal", "serenity"] },
    upright: {
      pl: "Nadzieja wraca po trudnym okresie. Gwiazda mówi, że możesz już odpocząć i zaufać, że rzeczy idą w dobrą stronę.",
      en: "Hope returns after a hard stretch. The Star says you can rest now and trust that things are heading the right way.",
    },
    reversed: {
      pl: "Zniechęcenie przesłania widok. Wiara w siebie nie zniknęła, tylko trzeba jej poszukać w małych, codziennych rzeczach.",
      en: "Discouragement is blocking the view. Your faith in yourself has not vanished; look for it in small, everyday things.",
    },
    symbolism: {
      pl: "Naga postać wylewa wodę na ziemię i do stawu pod ośmioma gwiazdami. Nie ma nic do ukrycia: to czystość i odnowa.",
      en: "A naked figure pours water onto the land and into a pool beneath eight stars. There is nothing to hide: this is purity and renewal.",
    },
  },
  {
    id: "the-moon",
    number: 18,
    name: { pl: "Księżyc", en: "The Moon" },
    keywords: { pl: ["niepewność", "sny", "intuicja"], en: ["uncertainty", "dreams", "intuition"] },
    upright: {
      pl: "Nie wszystko jest takie, jak wygląda. Księżyc prosi o ostrożność wobec lęków i złudzeń i o zaufanie przeczuciom tam, gdzie brakuje faktów.",
      en: "Not everything is as it seems. The Moon asks you to be careful with fears and illusions and to trust your instincts where facts run out.",
    },
    reversed: {
      pl: "Mgła się rozwiewa, a niepokój traci siłę. To, co było niejasne, zaczyna nabierać konturów.",
      en: "The fog is lifting and anxiety is losing its grip. What was unclear is starting to take shape.",
    },
    symbolism: {
      pl: "Pies i wilk wyją do księżyca, z wody wypełza rak. Ścieżka między dwiema wieżami prowadzi w nieznane.",
      en: "A dog and a wolf howl at the moon, a crayfish crawls from the water. A path between two towers leads into the unknown.",
    },
  },
  {
    id: "the-sun",
    number: 19,
    name: { pl: "Słońce", en: "The Sun" },
    keywords: { pl: ["radość", "jasność", "sukces"], en: ["joy", "clarity", "success"] },
    upright: {
      pl: "Jedna z najjaśniejszych kart talii. Słońce przynosi radość, ciepło i poczucie, że możesz być sobą bez udawania.",
      en: "One of the brightest cards in the deck. The Sun brings joy, warmth and the sense that you can be yourself without pretending.",
    },
    reversed: {
      pl: "Radość jest, ale przygaszona. Czasem wystarczy zwolnić i zauważyć to, co już się udało.",
      en: "The joy is there, but dimmed. Sometimes it is enough to slow down and notice what has already worked out.",
    },
    symbolism: {
      pl: "Dziecko na białym koniu pod wielkim słońcem, za murem słoneczniki. Prostota i otwartość bez lęku.",
      en: "A child on a white horse beneath a great sun, sunflowers behind a wall. Simplicity and openness without fear.",
    },
  },
  {
    id: "judgement",
    number: 20,
    name: { pl: "Sąd Ostateczny", en: "Judgement" },
    keywords: { pl: ["przebudzenie", "rozliczenie", "powołanie"], en: ["awakening", "reckoning", "calling"] },
    upright: {
      pl: "Czas spojrzeć na swoją historię i wyciągnąć z niej wnioski. Ta karta to wezwanie do nowego rozdziału, w którym jesteś bardziej sobą.",
      en: "Time to look back at your story and learn from it. This card is a call to a new chapter in which you are more yourself.",
    },
    reversed: {
      pl: "Zbyt surowo się oceniasz albo nie słyszysz wezwania, bo boisz się zmiany. Przebaczenie sobie otwiera drogę.",
      en: "You are judging yourself too harshly, or you cannot hear the call because change frightens you. Forgiving yourself opens the way.",
    },
    symbolism: {
      pl: "Anioł dmie w trąbę, a ludzie podnoszą się z grobów z rozłożonymi ramionami. To odpowiedź na wezwanie, nie wyrok.",
      en: "An angel blows a trumpet and people rise from their graves with open arms. It is an answer to a call, not a sentence.",
    },
  },
  {
    id: "the-world",
    number: 21,
    name: { pl: "Świat", en: "The World" },
    keywords: { pl: ["spełnienie", "całość", "podróż"], en: ["completion", "wholeness", "journey"] },
    upright: {
      pl: "Pewien cykl się domyka i to domknięcie jest dobre. Świat mówi o spełnieniu, integracji i gotowości na kolejną, szerszą podróż.",
      en: "A cycle is closing, and the close is a good one. The World speaks of fulfilment, integration and readiness for a wider journey.",
    },
    reversed: {
      pl: "Brakuje ostatniego kroku do zamknięcia sprawy. Nie zostawiaj jej w połowie, bo wróci.",
      en: "One last step is missing to close the matter. Do not leave it halfway, or it will come back.",
    },
    symbolism: {
      pl: "Tańcząca postać w wieńcu laurowym, w rogach te same cztery istoty co na Kole Fortuny. Teraz wszystko jest na swoim miejscu.",
      en: "A dancing figure inside a laurel wreath, the same four creatures as on the Wheel of Fortune in the corners. Now everything is in its place.",
    },
  },
];

export const majorArcana: TarotCard[] = major.map((c) => ({ ...c, arcana: "major" }));
