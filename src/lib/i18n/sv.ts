import type { LocaleStrings } from './types';

export const sv: LocaleStrings = {
  layout: {
    skipToMain: 'Hoppa till huvudinnehåll',
    menuLabel: 'Meny',
    mainNavLabel: 'Huvudnavigering',
    breadcrumbLabel: 'Brödsmulor',
    languagesLabel: 'Språk',
    footerAbout:
      'Gratis färganalys i webbläsaren för att hitta färger som får ditt ansikte att lysa. Fotoanalysen körs lokalt på din enhet — din bild laddas aldrig upp.',
    footerDisclaimer:
      'Denna webbplats ger endast stilrekommendationer. Den ersätter inte en personlig färganalys i studio och utgör inte medicinsk rådgivning.',
    nav: [
      { href: '/sv/farganalys-test/', label: 'Färganalys-test' },
      { href: '#arstider', label: '12 färgsäsonger' },
      { href: '#foto', label: 'Fototips' },
      { href: '#underton', label: 'Underton' },
      { href: '#faq', label: 'Vanliga frågor' },
    ],
    footerLinksHeading: 'På svenska',
    footerLinks: [
      { href: '/sv/farganalys-test/', label: 'Gratis färganalys-test online' },
      { href: '/sv/farganalys-test/#arstider', label: 'De 12 färgsäsongerna jämförda' },
      { href: '/sv/farganalys-test/#foto', label: 'Så tar du ett bra dagsljusfoto' },
      { href: '/sv/farganalys-test/#underton', label: 'Testa din underton hemma' },
      { href: '/sv/farganalys-test/#faq', label: 'Vanliga frågor' },
    ],
  },
  tabs: {
    ariaLabel: 'Välj testmetod',
    photoTab: 'Med ett foto',
    quizTab: 'Quiz med 7 frågor',
  },
  analyzer: {
    stages: [
      'Öppnar fotot lokalt på din enhet',
      'Identifierar hud, hår och ögon',
      'Mäter underton, ljushet och kontrast',
      'Jämför med de fyra årstiderna',
      'Skapar din färgpalett',
    ],
    samples: {
      '/samples/light-warm.jpg': 'Ljus hud, varm ton',
      '/samples/light-cool.jpg': 'Ljus hud, kall ton',
      '/samples/golden-warm.jpg': 'Gyllene hud, varm ton',
      '/samples/deep-cool.jpg': 'Mörk hud, kall ton',
    },
    chosenPhotoLabel: 'Ditt foto',
    genericError: 'Något gick fel när fotot lästes in. Försök igen.',
    analysisFailure: {
      decode:
        'Din webbläsare kunde inte öppna fotot. Det är vanligt med iPhone HEIC-filer: ta en skärmdump av fotot så blir det direkt läsbart.',
      canvas: 'Din webbläsare blockerade läsningen av fotot. Prova en annan webbläsare eller gör quizet istället.',
      'no-face':
        'Det syns inte tillräckligt mycket hud på bilden. Använd ett porträtt i dagsljus med ansiktet väl i bild, utan solglasögon och utan filter.',
    },
    fileProblem: {
      empty: 'Välj ett foto först.',
      type: 'Filen är inte en bild. Välj ett foto från din mobil eller kamera.',
    },
    resultAriaLabel: 'Ditt färganalysresultat',
    restartLabel: 'Testa ett annat foto',
    uploadButton: 'Välj foto',
    samplesTitle: 'Inget foto till hands? Prova ett av dessa exempelporträtt:',
    preferQuizPrefix: 'Föredrar du att testa utan foto?',
    preferQuizLink: 'Svara på sju korta frågor istället.',
    openSavedReport: 'Öppna din fullständiga rapport',
  },
  photoTips: {
    triggerButton: 'Hur tar jag ett bra foto?',
    heading: 'Hur tar jag ett bra foto',
    intro:
      'Kamerans upplösning är mindre viktig än ljuset. Dessa sex punkter gör hela skillnaden.',
    gotIt: 'Jag förstår',
    tips: [
      {
        title: 'Dagsljus i stället för lampa',
        detail:
          'Ställ dig vänd mot ett fönster på dagen med inomhuslampor släckta. Varmt lampljus ger huden ett gult stick och förvränger exakt det som testet mäter.',
      },
      {
        title: 'Effekten av en varm lampa',
        detail:
          'Samma ansikte ser gyllene ut under varm inomhusbelysning — så pass att en kall underton kan se varm ut. Ser din bild ut så här, ta en ny vid fönstret.',
        caption: 'Undvik',
      },
      {
        title: 'Neutral bakgrund',
        detail: 'En vit, grå eller enkel vägg bakom dig. Starka väggfärger reflekteras på huden.',
      },
      {
        title: 'Ansiktet tydligt i bild',
        detail:
          'Fota huvud och axlar nära så att ansiktet fyller större delen av bilden. Helkroppsbilder ger för få hudpixlar.',
      },
      {
        title: 'Ögon och hårfäste synliga',
        detail: 'Utan solglasögon och hatt, med håret borta från ansiktet. Ögon och hårfärg används för kontrastmätningen.',
      },
      {
        title: 'Inget filter, lite smink',
        detail:
          'Skönhetsfilter och täckande foundation döljer din verkliga hudton. Ett enkelt, osminkat foto ger det mest rättvisa resultatet.',
      },
    ],
  },
  quiz: {
    stages: [
      'Utvärderar dina svar',
      'Bedömer varm eller kall underton',
      'Beräknar ljushet och kontrast',
      'Väljer närmaste färgsäsong',
      'Skapar din färgpalett',
    ],
    chooseOneWarning: 'Välj ett svar innan du går vidare.',
    resultAriaLabel: 'Ditt färganalysresultat',
    restartLabel: 'Gör om quizet',
    questionProgress: (current, total) => `Fråga ${current} av ${total}`,
    showColors: 'Visa mina färger',
    nextQuestion: 'Nästa fråga',
    goBack: 'Tillbaka',
    startOver: 'Börja om',
    questions: {
      veins: {
        question: 'Titta på blodådrorna på insidan av handleden i dagsljus. Vilken färg har de?',
        help: 'Naturligt ljus vid ett fönster är mycket mer tillförlitligt än en lampa.',
        options: {
          green: 'Mer grönaktiga eller olivfärgade',
          blue: 'Mer blåaktiga eller lila',
          mixed: 'En blandning av båda eller svårt att säga',
        },
      },
      jewellery: {
        question: 'Vilken metall får din hud att se piggare ut?',
        options: {
          gold: 'Guld',
          silver: 'Silver',
          both: 'Båda passar mig lika bra',
        },
      },
      shirt: {
        question: 'Håll upp ett kritvitt och ett gräddvitt plagg mot ansiktet. Vilket ser mer harmoniskt ut?',
        options: {
          cream: 'Gräddvitt / naturvitt',
          white: 'Kritvitt',
          either: 'Jag ser ingen tydlig skillnad',
        },
      },
      sun: {
        question: 'Hur reagerar din hud på solen?',
        options: {
          tans: 'Blir lätt brun och bränner sig sällan',
          'burns-then-tans': 'Blir lätt röd först och sedan brun',
          burns: 'Blir snabbt röd och knappt brun',
        },
      },
      hair: {
        question: 'Vilken är din naturliga hårfärg? Om håret har blivit grått, tänk på din ursprungliga färg.',
        options: {
          light: 'Ljusblont eller ljusbrunt',
          medium: 'Mellanbrunt, rött eller koppar',
          dark: 'Mörkbrunt eller svart',
          grey: 'Grått eller vitt idag — och jag vill utgå från det',
        },
      },
      eyes: {
        question: 'Vilken ögonfärg har du?',
        options: {
          'light-cool': 'Ljusblå, grå eller mjukt grön',
          warm: 'Hasselnötsbrun, bärnsten eller ljusbrun',
          bright: 'Klarblå eller intensivt grön',
          dark: 'Mörkbrun eller nästan svart',
        },
      },
      contrast: {
        question: 'Hur stark är kontrasten mellan ditt hår och din hud i spegeln?',
        options: {
          strong: 'Mycket tydlig: mörkt hår och ljus hud, eller tvärtom',
          medium: 'Medel',
          soft: 'Låg: hud och hår smälter mjukt ihop',
        },
      },
    },
  },
  result: {
    defaultRestartLabel: 'Börja om',
    sourceBarPhoto: 'analyserat från ditt foto',
    sourceBarQuiz: 'baserat på dina quizsvar',
    factUndertone: 'Trolig underton',
    factBasedOn: 'Baserat på',
    basedOnPhoto: 'Ditt valda foto',
    basedOnQuiz: 'Dina quizsvar',
    factConfidence: 'Tydlighet',
    confidence: {
      photoHigh: 'Ljus och hudton på fotot pekar tydligt i en riktning.',
      photoMid: 'Fotot lutar åt denna säsong, med måttlig marginal.',
      photoLow:
        'Jämnt resultat: ljus och hudton lämnar utrymme — prova gärna även angränsande säsonger.',
      quizHigh: 'Dina svar pekar tydligt i en riktning.',
      quizMid: 'Dina svar lutar åt denna säsong, med liten marginal.',
      quizLow: 'Resultat nära gränsen: de närliggande säsongerna är också värda att testa.',
    },
    swatchesTitle: (count, seasonName) => `Dina ${count} bästa färger: ${seasonName}`,
    swatchesDescription:
      'Dessa nyanser harmonierar särskilt väl nära ansiktet — på toppar, halsdukar, glasögon och läppstift.',
    tipsHeading: 'Två enkla tester för den här veckan',
    lockedAriaLabel: 'Resten av din palett i den fullständiga rapporten',
    lockedHeading: 'Resten av din palett',
    lockedMore: (count) => `${count} fler bra färger`,
    lockedNeutrals: (count) => `${count} bästa basfärger`,
    lockedAvoid: (count) => `${count} färger att undvika`,
    compareAllSeasons: 'Jämför alla fyra årstider',
    compareAllHref: '#arstider',
    disclaimer:
      'Resultatet är en praktisk vägledning för din garderob, ingen exakt mätning. Skärmar, ljus och smink påverkar färger, och detta är inte medicinsk rådgivning. Om du älskar en färg, bär den.',
  },
  swatches: {
    copyAria: (hex) => `Kopiera ${hex}`,
    copied: 'Kopierad',
    wearSr: 'Bra färg för dig',
    avoidSr: 'Använd med försiktighet',
  },
  freeCard: {
    canvasKicker: 'MIN FÄRGSÄSONG',
    canvasFooter: 'Gratis färganalys-test från ett foto',
    previewAria: (seasonName) => `Förhandsvisning av ditt färgkort ${seasonName}`,
    heading: (count) => `Spara dina ${count} färger som bild`,
    description: 'Ett smidigt mobilkort med din färgsäsong och dina sex bästa nyanser — praktiskt när du handlar.',
    making: 'Skapar bild…',
    downloadPng: 'Ladda ner som PNG',
    error: 'Bilden kunde inte sparas just nu. Försök igen.',
    note: 'Gratis. Den fullständiga rapporten innehåller dessutom ett HD-kort med hela din palett.',
  },
  teaser: {
    subtypeKicker: 'Din undertyp',
    subtypeHeading: (seasonName) => `Du är ${seasonName}. Ta reda på vilken av de 3 ${seasonName}-undertyperna som passar dig.`,
    subtypeLede:
      '12-säsongssystemet delar upp varje årstid i tre varianter. Din analys pekar redan mot en av dem — den fullständiga rapporten namnger den och ger dig dess tio kärnfärger.',
    subtypeListAria: (seasonName) => `De tre varianterna av ${seasonName}`,
    lockedSr: 'Låst',
    lookbookKicker: 'AI-lookbook',
    lookbookHeading: 'Se dina färger på dig själv innan du köper',
    lookbookDescription:
      'Ladda upp ett foto och få fyra bilder i dina palettfärger: en stickad tröja, en skjorta, en kappa och en halsduk.',
    lookbookBeforeAlt: 'Exempel: kvinna i senapsgul t-shirt, före',
    lookbookBeforeCaption: 'Ditt foto',
    lookbookLooks: [
      { label: 'Stickad tröja', color: 'Gammelrosa', alt: 'Samma person i en gammelrosa stickad tröja' },
      { label: 'Skjorta', color: 'Skifferblå', alt: 'Samma person i en skifferblå skjorta' },
      { label: 'Kappa', color: 'Gråblå', alt: 'Samma person i en gråblå kappa' },
      { label: 'Halsduk', color: 'Lavendel', alt: 'Samma person med en lavendelfärgad halsduk' },
    ],
    lookbookNote: 'Exempel för Mjuk Sommar. Din lookbook skapas från ditt eget foto och din palett.',
    extrasHeading: 'Allt som ingår i den fullständiga rapporten',
    extras: [
      {
        title: 'Personlig AI-lookbook',
        detail: 'Fyra bilder i dina färger, skapade från ett foto du väljer.',
      },
      {
        title: 'Din undertyp av tolv',
        detail: 'Den exakta varianten av din årstid med tio utvalda nyanser.',
      },
      {
        title: 'Din kompletta palett',
        detail: 'Fyra extra färger, fyra basfärger och fem färger att undvika — med namn och hex-koder.',
      },
      {
        title: 'Shoppingguide',
        detail: 'Metaller, vita nyanser, denim, läppfärger, mönster och hårfärger samlat på ett ställe.',
      },
      {
        title: 'Dina tre mätvärden',
        detail: 'Varm/kall, ljus/djup och kontrast i siffror samt poäng för alla fyra årstider.',
      },
      {
        title: 'HD-färgkort',
        detail: 'Alla färger på ett stående eller liggande kort plus en utskriftsvänlig version.',
      },
    ],
    openingCheckout: 'Öppnar kassan…',
    unlockCta: (price) => `Lås upp fullständig rapport — ${price}`,
    priceNote: (price) => `Engångsbetalning på ${price}. Ingen prenumeration, inget konto.`,
    englishReportNote: 'Obs: den fullständiga rapporten, lookbooken och kvittomejlen är på engelska.',
  },
  upgradeButton: {
    continueCheckout: 'Gå till kassan',
    getColorsFirst: 'Ta reda på mina färger först',
    freeFirstNote: 'Rapporten bygger på ditt kostnadsfria resultat. Det tar ungefär en minut.',
    openingCheckout: 'Öppnar kassan…',
    getFullReport: 'Hämta fullständig rapport',
    checkoutError: 'Kassan kunde inte öppnas just nu. Försök igen om en stund.',
    onePaymentNote: 'Engångsbetalning. Länken till rapporten skickas via e-post och fungerar på alla enheter.',
    checking: 'Kontrollerar…',
    notOpenYet: 'Inte tillgänglig ännu',
    errorNote: 'Erbjudandet kunde inte kontrolleras just nu. Gratistestet fungerar som vanligt.',
    checkingNote: 'Kontrollerar om erbjudandet är tillgängligt.',
    closedNote: 'Det betalda erbjudandet är inte öppet ännu. Alla gratisfunktioner förblir gratis.',
    tryAgain: 'Försök igen',
  },
  undertones: {
    warm: 'Varm (gyllene)',
    cool: 'Kall (rosig eller blåaktig)',
    neutral: 'Neutral (balanserad)',
  },
  seasons: {
    spring: {
      name: 'Vår',
      tagline: 'Varm och klar',
      description:
        'Vårfärger är varma, fräscha och klara, med gyllene eller persikofärgad underton utan grå slöja. Nära ansiktet ger de huden direkt lyster.',
      tips: [
        'Välj varmvitt eller elfenben i stället för hårt kritvitt.',
        'Som mörk bas fungerar mjuk marinblå eller varmbrun bättre än svart.',
      ],
      wearNames: [
        'Korall',
        'Persika',
        'Guldgul',
        'Äppelgrön',
        'Varm turkos',
        'Aquablå',
        'Laxrosa',
        'Vintergrön blå',
        'Vallmoröd',
        'Ljus mossgrön',
      ],
    },
    summer: {
      name: 'Sommar',
      tagline: 'Kall och mjuk',
      description:
        'Sommarfärger är kalla och dämpade, som lätt nedtonade med grått. De är ljusa till medelmörka och aldrig skarpa eller hårda.',
      tips: [
        'Välj mjukt naturvitt i stället för skarpt optiskt vitt.',
        'Marinblå och antracitgrå ramar in ansiktet mjukare än djupsvart.',
      ],
      wearNames: [
        'Puderblå',
        'Mjuk rosa',
        'Lavendel',
        'Gammelrosa',
        'Salviagrön',
        'Skifferblå',
        'Mauve',
        'Havsgrön',
        'Mjuk plommon',
        'Rökblå',
      ],
    },
    autumn: {
      name: 'Höst',
      tagline: 'Varm och djup',
      description:
        'Höstfärger är varma, mustiga och jordiga — som oktoberlöv och kryddor. De bär samma gyllene värme som Våren, men med mer djup och lugnare intensitet.',
      tips: [
        'Gräddvitt och naturvitt klär ditt ansikte betydligt bättre än kritvitt.',
        'Chokladbrun eller djup olivgrön ersätter svart med lätthet.',
      ],
      wearNames: [
        'Terrakotta',
        'Roströd',
        'Senapsgul',
        'Olivgrön',
        'Skogsgrön',
        'Djup petrol',
        'Pumpa',
        'Mossgrön',
        'Tegelröd',
        'Varm aubergine',
      ],
    },
    winter: {
      name: 'Vinter',
      tagline: 'Kall och kontrastrik',
      description:
        'Vinterfärger är kalla, klara och kontrastrika: antingen djupa eller isiga, alltid rena och aldrig urtvättade.',
      tips: [
        'Kritvitt och djupsvart fungerar utmärkt direkt under ansiktet.',
        'En enda klar accentfärg tillsammans med en neutral bas räcker oftast.',
      ],
      wearNames: [
        'Klarröd',
        'Kungsblå',
        'Smaragdgrön',
        'Fuchsia',
        'Safirblå',
        'Isrosa',
        'Isblå',
        'Djuplila',
        'Grangrön',
        'Magenta',
      ],
    },
  },
  subtypes: {
    'light-spring': 'Ljus Vår',
    'warm-spring': 'Varm Vår',
    'bright-spring': 'Klar Vår',
    'light-summer': 'Ljus Sommar',
    'cool-summer': 'Kall Sommar',
    'soft-summer': 'Mjuk Sommar',
    'soft-autumn': 'Mjuk Höst',
    'warm-autumn': 'Varm Höst',
    'deep-autumn': 'Djup Höst',
    'deep-winter': 'Djup Vinter',
    'cool-winter': 'Kall Vinter',
    'bright-winter': 'Klar Vinter',
  },
};
