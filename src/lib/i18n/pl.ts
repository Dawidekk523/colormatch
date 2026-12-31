import type { LocaleStrings } from './types';

export const pl: LocaleStrings = {
  layout: {
    skipToMain: 'Przejdź do głównej treści',
    menuLabel: 'Menu',
    mainNavLabel: 'Nawigacja główna',
    breadcrumbLabel: 'Ścieżka',
    languagesLabel: 'Języki',
    footerAbout:
      'Darmowa analiza kolorystyczna online do dobierania ubrań i odcieni blisko twarzy. Odczyt zdjęcia działa lokalnie w przeglądarce i nigdy nie wysyła pliku na serwer.',
    footerDisclaimer:
      'Strona podaje wyłącznie wskazówki stylistyczne. Nie zastępuje konsultacji ze stylistką ani nie jest oceną medyczną.',
    nav: [
      { href: '#test', label: 'Darmowy test' },
      { href: '#jak-dziala', label: 'Jak działa' },
      { href: '#typy-urody', label: '4 typy urody' },
      { href: '#tonacja', label: 'Tonacja skóry' },
      { href: '#faq', label: 'FAQ' },
    ],
    footerLinksHeading: 'Na tej stronie',
    footerLinks: [
      { href: '#test', label: 'Zrób test kolorystyczny' },
      { href: '#jak-dziala', label: 'Jak działa test' },
      { href: '#typy-urody', label: 'Tabela 4 typów urody' },
      { href: '#zdjecie', label: 'Jak zrobić zdjęcie' },
      { href: '#tonacja', label: 'Jak sprawdzić tonację' },
      { href: '#faq', label: 'Najczęstsze pytania' },
    ],
  },
  tabs: {
    ariaLabel: 'Wybierz sposób wykonania testu',
    photoTab: 'Ze zdjęcia',
    quizTab: 'Quiz (7 pytań)',
  },
  analyzer: {
    stages: [
      'Otwieranie zdjęcia na Twoim urządzeniu',
      'Wykrywanie skóry, włosów i oczu',
      'Pomiar tonacji, jasności i kontrastu',
      'Porównanie odczytu z czterema typami urody',
      'Układanie Twojej palety',
    ],
    samples: {
      '/samples/light-warm.jpg': 'Jasna cera, ciepła tonacja',
      '/samples/light-cool.jpg': 'Jasna cera, chłodna tonacja',
      '/samples/golden-warm.jpg': 'Złocista cera, ciepła tonacja',
      '/samples/deep-cool.jpg': 'Ciemna cera, chłodna tonacja',
    },
    chosenPhotoLabel: 'Wybrane zdjęcie',
    genericError: 'Nie udało się odczytać zdjęcia. Spróbuj ponownie.',
    analysisFailure: {
      decode:
        'Przeglądarka nie potrafi otworzyć tego pliku. Zwykle dotyczy to zdjęć HEIC z iPhone’a — zrób zrzut ekranu zdjęcia lub wyślij je do siebie, aby zapisać je jako JPG.',
      canvas: 'Przeglądarka zablokowała odczyt zdjęcia. Spróbuj w innej przeglądarce albo przejdź do quizu.',
      'no-face':
        'Na tym zdjęciu widać zbyt mało skóry. Wybierz wyraźne zdjęcie twarzy w świetle dziennym, wypełniające większość kadru, bez okularów przeciwsłonecznych i filtrów.',
    },
    fileProblem: {
      empty: 'Najpierw wybierz zdjęcie.',
      type: 'Ten plik nie jest obrazem. Wybierz zdjęcie z telefonu lub aparatu.',
    },
    resultAriaLabel: 'Twój wynik analizy kolorystycznej',
    restartLabel: 'Sprawdź inne zdjęcie',
    uploadButton: 'Dodaj zdjęcie',
    samplesTitle: 'Nie masz zdjęcia pod ręką? Przetestuj na jednym z przykładów:',
    preferQuizPrefix: 'Wolisz bez zdjęcia?',
    preferQuizLink: 'Odpowiedz na siedem krótkich pytań.',
    openSavedReport: 'Otwórz swój pełny raport',
  },
  photoTips: {
    triggerButton: 'Jakie zdjęcie da najlepszy wynik?',
    heading: 'Jakie zdjęcie da najlepszy wynik',
    intro:
      'Format pliku nie ma znaczenia — o wyniku decyduje światło. Te sześć rzeczy wpływa na odczyt najbardziej.',
    gotIt: 'Rozumiem',
    tips: [
      {
        title: 'Światło dzienne, nie żarówka',
        detail:
          'Stań przodem do okna w ciągu dnia. Sztuczne oświetlenie dodaje skórze żółtej poświaty i zniekształca właśnie to, co mierzy analiza.',
      },
      {
        title: 'Co robi ciepła żarówka',
        detail:
          'Ta sama twarz w ciepłym świetle lampy nabiera złotego zafarbu, przez co chłodna tonacja wychodzi jako ciepła. Jeśli zdjęcie wygląda tak, zrób nowe przy oknie.',
        caption: 'Tak nie rób',
      },
      {
        title: 'Gładkie tło za plecami',
        detail: 'Biała, szara lub jednolita ściana. Kolorowe wnętrze odbija barwy z powrotem na skórę.',
      },
      {
        title: 'Twarz w centrum kadru',
        detail:
          'Głowa i ramiona z bliska, tak aby twarz zajmowała większość zdjęcia. Zdjęcie całej sylwetki daje zbyt mało pikseli skóry.',
      },
      {
        title: 'Widoczne oczy i linia włosów',
        detail: 'Bez okularów przeciwsłonecznych i nakrycia głowy, włosy odsunięte od twarzy. Oczy i włosy budują drugą połowę pomiaru — kontrast.',
      },
      {
        title: 'Bez filtrów i mocnego makijażu',
        detail:
          'Filtry upiększające i kryjący podkład przykrywają naturalny odcień cery. Najlepiej sprawdza się zwykłe zdjęcie bez makijażu.',
      },
    ],
  },
  quiz: {
    stages: [
      'Podliczanie Twoich odpowiedzi',
      'Sprawdzanie tonacji ciepłej i chłodnej',
      'Ocena jasności i kontrastu',
      'Dopasowywanie typu urody',
      'Układanie Twojej palety',
    ],
    chooseOneWarning: 'Wybierz jedną odpowiedź, aby przejść dalej.',
    resultAriaLabel: 'Twój wynik analizy kolorystycznej',
    restartLabel: 'Rozwiąż quiz ponownie',
    questionProgress: (current, total) => `Pytanie ${current} z ${total}`,
    showColors: 'Pokaż moje kolory',
    nextQuestion: 'Następne pytanie',
    goBack: 'Wstecz',
    startOver: 'Zacznij od nowa',
    questions: {
      veins: {
        question: 'Spójrz na żyły po wewnętrznej stronie nadgarstka w świetle dziennym. Jaki mają kolor?',
        help: 'Światło dzienne przy oknie sprawdza się znacznie lepiej niż lampa.',
        options: {
          green: 'Głównie zielonkawe lub oliwkowe',
          blue: 'Głównie niebieskie lub fioletowe',
          mixed: 'Mieszanka obu albo trudno ocenić',
        },
      },
      jewellery: {
        question: 'Który metal wygląda lepiej przy Twojej skórze?',
        options: {
          gold: 'Złoto',
          silver: 'Srebro',
          both: 'Oba wyglądają podobnie',
        },
      },
      shirt: {
        question: 'Przyłóż do twarzy śnieżnobiałą i kremową bluzkę. Która lepiej rozświetla cerę?',
        options: {
          cream: 'Kremowa',
          white: 'Śnieżnobiała',
          either: 'Nie widzę wyraźnej różnicy',
        },
      },
      sun: {
        question: 'Jak Twoja skóra reaguje na słońce?',
        options: {
          tans: 'Łatwo się opala i rzadko ulega poparzeniom',
          'burns-then-tans': 'Najpierw lekko się czerwieni, potem opala',
          burns: 'Szybko się czerwieni i słabo się opala',
        },
      },
      hair: {
        question: 'Jaki jest Twój naturalny kolor włosów? Jeśli posiwiały, pomyśl o kolorze sprzed siwienia.',
        options: {
          light: 'Jasny blond lub jasny brąz',
          medium: 'Średni brąz, rudy lub kasztanowy',
          dark: 'Ciemny brąz lub czerń',
          grey: 'Obecnie siwe lub białe i chcę dobrać kolory do nich',
        },
      },
      eyes: {
        question: 'Jaki kolor mają Twoje oczy?',
        options: {
          'light-cool': 'Jasnoniebieskie, szare lub delikatnie zielone',
          warm: 'Orzechowe, bursztynowe lub jasnobrązowe',
          bright: 'Wyraźnie niebieskie lub intensywnie zielone',
          dark: 'Ciemnobrązowe lub niemal czarne',
        },
      },
      contrast: {
        question: 'Przed lustrem: jak duża jest różnica jasności między Twoimi włosami a skórą?',
        options: {
          strong: 'Bardzo wyraźna — ciemne włosy i jasna skóra lub odwrotnie',
          medium: 'Umiarkowana',
          soft: 'Niewielka — włosy i cera płynnie się ze sobą łączą',
        },
      },
    },
  },
  result: {
    defaultRestartLabel: 'Zacznij od nowa',
    sourceBarPhoto: 'odczyt ze zdjęcia',
    sourceBarQuiz: 'na podstawie quizu',
    factUndertone: 'Prawdopodobna tonacja',
    factBasedOn: 'Podstawa wyniku',
    basedOnPhoto: 'Wybrane zdjęcie',
    basedOnQuiz: 'Twoje odpowiedzi w quizie',
    factConfidence: 'Pewność dopasowania',
    confidence: {
      photoHigh: 'Światło i odcień skóry na zdjęciu zgodnie wskazują jeden kierunek.',
      photoMid: 'Zdjęcie wskazuje ten kierunek, ale niezbyt mocno.',
      photoLow:
        'Wynik na granicy — światło i cera na zdjęciu nie rozstrzygają tego jednoznacznie, więc warto sprawdzić też sąsiednie typy urody.',
      quizHigh: 'Odpowiedzi wyraźnie wskazują jeden kierunek.',
      quizMid: 'Odpowiedzi wskazują ten typ, ale bez dużej przewagi.',
      quizLow: 'Wynik na granicy — warto porównać także sąsiednie typy urody.',
    },
    swatchesTitle: (count, seasonName) => `Twoje ${count} najlepszych kolorów: ${seasonName}`,
    swatchesDescription:
      'To odcienie, które zazwyczaj najlepiej działają blisko twarzy — bluzki, szaliki, oprawki okularów i pomadki.',
    tipsHeading: 'Dwie rzeczy do wypróbowania w tym tygodniu',
    lockedAriaLabel: 'Reszta Twojej palety w pełnym raporcie',
    lockedHeading: 'Reszta Twojej palety',
    lockedMore: (count) => `Jeszcze ${count} kolory do noszenia`,
    lockedNeutrals: (count) => `${count} najlepsze kolory bazowe`,
    lockedAvoid: (count) => `${count} kolorów, na które warto uważać`,
    compareAllSeasons: 'Porównaj wszystkie cztery typy urody',
    compareAllHref: '#typy-urody',
    disclaimer:
      'To praktyczna wskazówka przy wyborze ubrań, nie sztywna reguła. Ekran, oświetlenie i makijaż zmieniają odbiór barw, a test nie jest oceną medyczną. Jeśli w jakimś kolorze czujesz się świetnie — noś go.',
  },
  swatches: {
    copyAria: (hex) => `Skopiuj ${hex}`,
    copied: 'Skopiowano',
    wearSr: 'Korzystny kolor',
    avoidSr: 'Kolor wymagający ostrożności',
  },
  freeCard: {
    canvasKicker: 'MÓJ TYP URODY',
    canvasFooter: 'Darmowa analiza kolorystyczna ze zdjęcia',
    previewAria: (seasonName) => `Podgląd karty kolorów dla typu ${seasonName}`,
    heading: (count) => `Zapisz swoje ${count} kolorów jako obraz`,
    description: 'Pionowa grafika na telefon z Twoim typem urody i sześcioma najlepszymi kolorami — wygodna na zakupach.',
    making: 'Tworzenie grafiki…',
    downloadPng: 'Pobierz PNG',
    error: 'Nie udało się teraz zapisać obrazu. Spróbuj ponownie.',
    note: 'Za darmo. Pełny raport zawiera kartę HD z całą paletą.',
  },
  teaser: {
    subtypeKicker: 'Twój podtyp',
    subtypeHeading: (seasonName) => `Twój typ to ${seasonName}. Sprawdź, który z 3 podtypów pasuje najlepiej.`,
    subtypeLede:
      'Analiza 12 typów urody dzieli każdą porę roku na trzy podtypy. Twój odczyt już wskazuje jeden z nich — pełny raport nazywa go i daje własny zestaw dziesięciu odcieni.',
    subtypeListAria: (seasonName) => `Trzy podtypy dla typu ${seasonName}`,
    lockedSr: 'Zablokowane',
    lookbookKicker: 'Lookbook AI',
    lookbookHeading: 'Zobacz siebie w swoich kolorach przed zakupami',
    lookbookDescription:
      'Wyślij jedno zdjęcie i odbierz cztery obrazy w odcieniach z Twojej palety: sweter, koszulę do pracy, płaszcz i szalik.',
    lookbookBeforeAlt: 'Przykład: kobieta w musztardowej koszulce, przed',
    lookbookBeforeCaption: 'Twoje zdjęcie',
    lookbookLooks: [
      { label: 'Sweter na co dzień', color: 'Brudny róż', alt: 'Ta sama osoba w swetrze w kolorze brudnego różu' },
      { label: 'Koszula do pracy', color: 'Błękit łupkowy', alt: 'Ta sama osoba w koszuli w kolorze błękitu łupkowego' },
      { label: 'Płaszcz', color: 'Szarogranatowy', alt: 'Ta sama osoba w szarogranatowym płaszczu' },
      { label: 'Szalik', color: 'Lawendowy', alt: 'Ta sama osoba w lawendowym szaliku' },
    ],
    lookbookNote: 'Przykład wygenerowany dla Zgaszonego Lata. Twój lookbook powstaje z Twojego zdjęcia i palety.',
    extrasHeading: 'Wszystko w pełnym raporcie',
    extras: [
      {
        title: 'Lookbook AI z Twoim zdjęciem',
        detail: 'Cztery zdjęcia w odcieniach z Twojej palety, wygenerowane z jednego wybranego ujęcia.',
      },
      {
        title: 'Twój podtyp z dwunastu',
        detail: 'Dokładna odmiana Twojego typu urody wraz z dedykowaną dziesiątką kolorów.',
      },
      {
        title: 'Cała paleta kolorów',
        detail: 'Cztery kolejne kolory, cztery bazy i pięć barw do unikania — z nazwami i kodami.',
      },
      {
        title: 'Przewodnik zakupowy',
        detail: 'Metale, odcienie bieli, denim, pomadki, wzory i kolor włosów w jednym miejscu.',
      },
      {
        title: 'Trzy pomiary z liczbami',
        detail: 'Temperatura, jasność i kontrast z punktacją oraz dopasowaniem do wszystkich czterech pór roku.',
      },
      {
        title: 'Karta palety w jakości HD',
        detail: 'Wszystkie kolory na jednym obrazie (pionowym lub poziomym) i wersja do druku.',
      },
    ],
    openingCheckout: 'Otwieranie płatności…',
    unlockCta: (price) => `Odblokuj pełny raport — ${price}`,
    priceNote: (price) => `Jednorazowa płatność ${price}. Bez subskrypcji i bez zakładania konta.`,
    englishReportNote: 'Uwaga: pełny raport, lookbook i e-mail z potwierdzeniem są w języku angielskim.',
  },
  upgradeButton: {
    continueCheckout: 'Przejdź do płatności',
    getColorsFirst: 'Najpierw poznaj swoje kolory',
    freeFirstNote: 'Raport powstaje na bazie darmowego wyniku, więc najpierw wykonaj test. Zajmuje to około minuty.',
    openingCheckout: 'Otwieranie płatności…',
    getFullReport: 'Kup pełny raport',
    checkoutError: 'Nie udało się teraz otworzyć płatności. Spróbuj za chwilę.',
    onePaymentNote: 'Jednorazowa płatność. Link do raportu przychodzi na e-mail i działa na każdym urządzeniu.',
    checking: 'Sprawdzanie…',
    notOpenYet: 'Jeszcze niedostępne',
    errorNote: 'Nie udało się teraz sprawdzić planu. Darmowy test działa bez zmian.',
    checkingNote: 'Sprawdzanie dostępności płatnego raportu.',
    closedNote: 'Płatny plan nie jest jeszcze aktywny. Wszystko z wersji darmowej pozostaje bezpłatne.',
    tryAgain: 'Spróbuj ponownie',
  },
  undertones: {
    warm: 'Ciepła (złocista)',
    cool: 'Chłodna (różowa lub niebieskawa)',
    neutral: 'Neutralna (zrównoważona)',
  },
  seasons: {
    spring: {
      name: 'Wiosna',
      tagline: 'Ciepła i jasna',
      description:
        'Kolory Wiosny są ciepłe, świeże i pełne światła — mają złocisty lub brzoskwiniowy podton i pozostają czyste, nie przygaszone. Przy tych barwach twarz zwykle wygląda na wypoczętą.',
      tips: [
        'Wybieraj ciepłą biel lub kość słoniową zamiast śnieżnej bieli.',
        'Zamiast czerni blisko twarzy lepiej sprawdza się miękki granat lub ciepły brąz.',
      ],
      wearNames: [
        'Koral',
        'Brzoskwinia',
        'Złoty żółty',
        'Zieleń jabłkowa',
        'Ciepły turkus',
        'Wodny błękit',
        'Łososiowy róż',
        'Barwinek',
        'Żywa czerwień makowa',
        'Jasny mech',
      ],
    },
    summer: {
      name: 'Lato',
      tagline: 'Chłodna i stonowana',
      description:
        'Kolory Lata są chłodne i delikatne, lekko przydymione, bez ostrych neonów. Trzymają się jasnych i średnich tonów, które miękko podkreślają rysy twarzy.',
      tips: [
        'Wybieraj złamaną, miękką biel zamiast ostrej bieli optycznej.',
        'Granat i grafit działają przy twarzy łagodniej niż głęboka czerń.',
      ],
      wearNames: [
        'Pudrowy błękit',
        'Delikatny róż',
        'Lawenda',
        'Brudny róż',
        'Zieleń szałwiowa',
        'Błękit łupkowy',
        'Zgaszony fiolet',
        'Morska mięta',
        'Miękka śliwka',
        'Niebieski barwinek',
      ],
    },
    autumn: {
      name: 'Jesień',
      tagline: 'Ciepła i głęboka',
      description:
        'Kolory Jesieni są ciepłe, bogate i ziemiste — jak październikowe liście i przyprawy. Mają złocistą temperaturę, ale są głębsze i spokojniejsze niż barwy Wiosny.',
      tips: [
        'Krem i ecru są dla cery znacznie łaskawsze niż śnieżna biel.',
        'Czekoladowy brąz lub głęboka oliwka świetnie zastępują czerń.',
      ],
      wearNames: [
        'Terakota',
        'Rdza',
        'Musztarda',
        'Zieleń oliwkowa',
        'Zieleń leśna',
        'Głęboki morski',
        'Dynia',
        'Mech',
        'Ceglasta czerwień',
        'Ciepły bakłażan',
      ],
    },
    winter: {
      name: 'Zima',
      tagline: 'Chłodna i czysta',
      description:
        'Kolory Zimy są chłodne, czyste i wyraziste, o wysokim kontraście — albo bardzo głębokie, albo lodowo jasne, nigdy przygaszone.',
      tips: [
        'Śnieżna biel i czysta czerń dobrze wyglądają bezpośrednio przy twarzy.',
        'Zwykle wystarczy jeden mocny kolor zestawiony z bazowym neutralnym.',
      ],
      wearNames: [
        'Czysta czerwień',
        'Królewski błękit',
        'Szmaragd',
        'Fuksja',
        'Szafir',
        'Lodowy róż',
        'Lodowy błękit',
        'Głęboki fiolet',
        'Zieleń sosnowa',
        'Magenta',
      ],
    },
  },
  subtypes: {
    'light-spring': 'Jasna Wiosna',
    'warm-spring': 'Ciepła Wiosna',
    'bright-spring': 'Czysta Wiosna',
    'light-summer': 'Jasne Lato',
    'cool-summer': 'Chłodne Lato',
    'soft-summer': 'Zgaszone Lato',
    'soft-autumn': 'Zgaszona Jesień',
    'warm-autumn': 'Ciepła Jesień',
    'deep-autumn': 'Ciemna Jesień',
    'deep-winter': 'Ciemna Zima',
    'cool-winter': 'Chłodna Zima',
    'bright-winter': 'Czysta Zima',
  },
};
