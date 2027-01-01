import type { LocaleStrings } from './types';

export const nl: LocaleStrings = {
  layout: {
    skipToMain: 'Ga naar hoofdinhoud',
    menuLabel: 'Menu',
    mainNavLabel: 'Hoofdnavigatie',
    breadcrumbLabel: 'Kruimelpad',
    languagesLabel: 'Talen',
    footerAbout:
      'Gratis kleurentest in je browser voor kleuren die je gezicht laten stralen. De fotoanalyse draait lokaal op je apparaat — je foto wordt nooit geüpload.',
    footerDisclaimer:
      'Deze website biedt uitsluitend stijladvies. Het vervangt geen persoonlijk kleuradvies in een studio en is geen medisch advies.',
    nav: [
      { href: '/nl/kleurentest-online/', label: 'Kleurentest' },
      { href: '#seizoenen', label: '12 kleurtypes' },
      { href: '#foto', label: 'Fototips' },
      { href: '#ondertoon', label: 'Ondertoon' },
      { href: '#faq', label: 'Veelgestelde vragen' },
    ],
    footerLinksHeading: 'In het Nederlands',
    footerLinks: [
      { href: '/nl/kleurentest-online/', label: 'Gratis kleurentest online' },
      { href: '/nl/kleurentest-online/#seizoenen', label: 'De 12 kleurtypes vergeleken' },
      { href: '/nl/kleurentest-online/#foto', label: 'Een goede daglichtfoto maken' },
      { href: '/nl/kleurentest-online/#ondertoon', label: 'Je ondertoon thuis testen' },
      { href: '/nl/kleurentest-online/#faq', label: 'Veelgestelde vragen' },
    ],
  },
  tabs: {
    ariaLabel: 'Kies testmethode',
    photoTab: 'Met een foto',
    quizTab: 'Quiz met 7 vragen',
  },
  analyzer: {
    stages: [
      'Foto lokaal op dit apparaat openen',
      'Huid, haar en ogen herkennen',
      'Ondertoon, lichtheid en contrast meten',
      'Vergelijken met de vier seizoenen',
      'Je kleurenpalet samenstellen',
    ],
    samples: {
      '/samples/light-warm.jpg': 'Lichte huid, warme toon',
      '/samples/light-cool.jpg': 'Lichte huid, koele toon',
      '/samples/golden-warm.jpg': 'Gouden huid, warme toon',
      '/samples/deep-cool.jpg': 'Donkere huid, koele toon',
    },
    chosenPhotoLabel: 'Jouw foto',
    genericError: 'Er ging iets mis bij het lezen van de foto. Probeer het opnieuw.',
    analysisFailure: {
      decode:
        'Je browser kon deze foto niet openen. Dit gebeurt vaak bij iPhone HEIC-bestanden: maak een screenshot van de foto om hem direct leesbaar te maken.',
      canvas: 'Je browser blokkeerde het uitlezen van de foto. Probeer een andere browser of gebruik de quiz.',
      'no-face':
        'Er is niet genoeg huid zichtbaar op deze foto. Gebruik een portret bij daglicht, gezicht goed in beeld, zonder zonnebril en zonder filter.',
    },
    fileProblem: {
      empty: 'Kies eerst een foto.',
      type: 'Dit bestand is geen afbeelding. Kies een foto van je telefoon of camera.',
    },
    resultAriaLabel: 'Jouw kleurtype-resultaat',
    restartLabel: 'Andere foto testen',
    uploadButton: 'Foto kiezen',
    samplesTitle: 'Geen foto bij de hand? Test een van deze voorbeeldportretten:',
    preferQuizPrefix: 'Liever zonder foto testen?',
    preferQuizLink: 'Beantwoord in plaats daarvan zeven korte vragen.',
    openSavedReport: 'Je volledige rapport openen',
  },
  photoTips: {
    triggerButton: 'Hoe maak ik een goede foto?',
    heading: 'Hoe maak ik een goede foto',
    intro:
      'De camerakwaliteit is minder belangrijk dan het licht. Deze zes punten maken het verschil.',
    gotIt: 'Begrepen',
    tips: [
      {
        title: 'Daglicht in plaats van een lamp',
        detail:
          'Ga overdag met je gezicht naar een raam staan en zet binnenlampen uit. Warm lamplicht legt een gele gloed over je huid en vertekent precies wat de test meet.',
      },
      {
        title: 'Het effect van een warme lamp',
        detail:
          'Hetzelfde gezicht oogt goudkleurig onder warm binnenlicht — zo sterk dat een koele ondertoon warm lijkt. Ziet je foto er zo uit, maak dan een nieuwe bij het raam.',
        caption: 'Vermijden',
      },
      {
        title: 'Neutrale achtergrond',
        detail: 'Een witte, grijze of rustige muur achter je. Felle muurkleuren weerkaatsen op je huid.',
      },
      {
        title: 'Gezicht goed in beeld',
        detail:
          'Zet hoofd en schouders dichtbij op de foto zodat je gezicht het grootste deel vult. Bij foto’s van top tot teen blijven er te weinig huidpixels over.',
      },
      {
        title: 'Ogen en haargrens zichtbaar',
        detail: 'Zonder zonnebril en hoed, haar uit je gezicht. Ogen en haarkleur worden gebruikt voor het contrast.',
      },
      {
        title: 'Geen filter, weinig make-up',
        detail:
          'Beautyfilters en dekkende foundation verbergen je echte huidtint. Een eenvoudige foto zonder zware make-up geeft het eerlijkste resultaat.',
      },
    ],
  },
  quiz: {
    stages: [
      'Antwoorden verwerken',
      'Warme of koele ondertoon bepalen',
      'Lichtheid en contrast inschatten',
      'Passend seizoen kiezen',
      'Je kleurenpalet samenstellen',
    ],
    chooseOneWarning: 'Kies eerst een antwoord voordat je verdergaat.',
    resultAriaLabel: 'Jouw kleurtype-resultaat',
    restartLabel: 'Quiz opnieuw doen',
    questionProgress: (current, total) => `Vraag ${current} van ${total}`,
    showColors: 'Toon mijn kleuren',
    nextQuestion: 'Volgende vraag',
    goBack: 'Terug',
    startOver: 'Opnieuw beginnen',
    questions: {
      veins: {
        question: 'Bekijk de aderen aan de binnenkant van je pols bij daglicht. Welke kleur hebben ze?',
        help: 'Natuurlijk licht bij een raam is veel betrouwbaarder dan een lamp.',
        options: {
          green: 'Eerder groenachtig of olijfkleurig',
          blue: 'Eerder blauwachtig of paars',
          mixed: 'Een mix van beide of lastig te zien',
        },
      },
      jewellery: {
        question: 'Welk metaal laat je huid frisser ogen?',
        options: {
          gold: 'Goud',
          silver: 'Zilver',
          both: 'Beide staan me even goed',
        },
      },
      shirt: {
        question: 'Houd een spierwit en een crèmekleurig shirt bij je gezicht. Welke oogt rustiger?',
        options: {
          cream: 'Crème / gebroken wit',
          white: 'Spierwit',
          either: 'Ik zie geen duidelijk verschil',
        },
      },
      sun: {
        question: 'Hoe reageert je huid op de zon?',
        options: {
          tans: 'Wordt makkelijk bruin en verbrandt zelden',
          'burns-then-tans': 'Eerst licht rood, daarna bruin',
          burns: 'Verbrandt snel en wordt nauwelijks bruin',
        },
      },
      hair: {
        question: 'Wat is je natuurlijke haarkleur? Als je haar grijs is geworden, denk dan aan je oorspronkelijke kleur.',
        options: {
          light: 'Lichtblond of lichtbruin',
          medium: 'Middenbruin, rood of koper',
          dark: 'Donkerbruin of zwart',
          grey: 'Nu grijs of wit — en ik wil die basis gebruiken',
        },
      },
      eyes: {
        question: 'Welke oogkleur heb je?',
        options: {
          'light-cool': 'Lichtblauw, grijs of zacht groen',
          warm: 'Hazelnoot, amber of lichtbruin',
          bright: 'Helder blauw of levendig groen',
          dark: 'Donkerbruin of bijna zwart',
        },
      },
      contrast: {
        question: 'Hoe groot is het licht-donkerverschil tussen je haar en je huid in de spiegel?',
        options: {
          strong: 'Zeer duidelijk: donker haar en lichte huid, of andersom',
          medium: 'Gemiddeld',
          soft: 'Klein: huid en haar lopen zacht in elkaar over',
        },
      },
    },
  },
  result: {
    defaultRestartLabel: 'Opnieuw beginnen',
    sourceBarPhoto: 'geanalyseerd op basis van je foto',
    sourceBarQuiz: 'op basis van je quizantwoorden',
    factUndertone: 'Waarschijnlijke ondertoon',
    factBasedOn: 'Gebaseerd op',
    basedOnPhoto: 'Je gekozen foto',
    basedOnQuiz: 'Je quizantwoorden',
    factConfidence: 'Duidelijkheid',
    confidence: {
      photoHigh: 'Licht en huidtint op de foto wijzen duidelijk in één richting.',
      photoMid: 'De foto neigt naar dit seizoen, met een gematigde marge.',
      photoLow:
        'Krappe uitslag: licht en huidtint laten ruimte over — bekijk ook de aangrenzende seizoenen.',
      quizHigh: 'Je antwoorden wijzen duidelijk in één richting.',
      quizMid: 'Je antwoorden neigen naar dit seizoen, met een kleine marge.',
      quizLow: 'Uitslag dicht bij de grens: de naburige seizoenen zijn ook het bekijken waard.',
    },
    swatchesTitle: (count, seasonName) => `Jouw ${count} beste kleuren: ${seasonName}`,
    swatchesDescription:
      'Deze tinten werken bijzonder goed vlak bij je gezicht — voor tops, sjaals, brillen en lippenstift.',
    tipsHeading: 'Twee snelle tests voor deze week',
    lockedAriaLabel: 'De rest van je palet in het volledige rapport',
    lockedHeading: 'De rest van je palet',
    lockedMore: (count) => `Nog ${count} goede kleuren`,
    lockedNeutrals: (count) => `${count} beste basiskleuren`,
    lockedAvoid: (count) => `${count} kleuren om te vermijden`,
    compareAllSeasons: 'Alle vier de seizoenen vergelijken',
    compareAllHref: '#seizoenen',
    disclaimer:
      'Dit resultaat is een praktische richtlijn voor je kledingkast, geen exacte meting. Schermen, licht en make-up veranderen kleuren, en dit is geen medisch advies. Als een kleur je blij maakt, draag hem gewoon.',
  },
  swatches: {
    copyAria: (hex) => `${hex} kopiëren`,
    copied: 'Gekopieerd',
    wearSr: 'Goede kleur voor jou',
    avoidSr: 'Met voorzichtigheid gebruiken',
  },
  freeCard: {
    canvasKicker: 'MIJN KLEURTYPE',
    canvasFooter: 'Gratis kleurentest op basis van een foto',
    previewAria: (seasonName) => `Voorbeeld van je kleurenkaart ${seasonName}`,
    heading: (count) => `Bewaar je ${count} kleuren als afbeelding`,
    description: 'Een compacte telefoonkaart met je kleurtype en zes beste tinten — handig tijdens het winkelen.',
    making: 'Afbeelding maken…',
    downloadPng: 'Downloaden als PNG',
    error: 'De afbeelding kon nu niet worden opgeslagen. Probeer het opnieuw.',
    note: 'Gratis. Het volledige rapport bevat daarnaast een HD-kaart met je hele palet.',
  },
  teaser: {
    subtypeKicker: 'Jouw subtype',
    subtypeHeading: (seasonName) => `Je bent een ${seasonName}. Ontdek welk van de 3 ${seasonName}-subtypes bij je past.`,
    subtypeLede:
      'Het 12-seizoenensysteem verdeelt elk seizoen in drie varianten. Je analyse wijst al naar een daarvan — het volledige rapport noemt het bij naam en geeft de tien kernkleuren.',
    subtypeListAria: (seasonName) => `De drie varianten van ${seasonName}`,
    lockedSr: 'Vergrendeld',
    lookbookKicker: 'AI-lookbook',
    lookbookHeading: 'Zie je kleuren bij jezelf voordat je koopt',
    lookbookDescription:
      'Upload één foto en ontvang vier beelden in kleuren uit jouw palet: een trui, een overhemd, een jas en een sjaal.',
    lookbookBeforeAlt: 'Voorbeeld: vrouw in mosterdgeel T-shirt, vooraf',
    lookbookBeforeCaption: 'Jouw foto',
    lookbookLooks: [
      { label: 'Gebreide trui', color: 'Oudroze', alt: 'Dezelfde persoon in een oudroze trui' },
      { label: 'Overhemd', color: 'Leiblauw', alt: 'Dezelfde persoon in een leiblauw overhemd' },
      { label: 'Jas', color: 'Grijsblauw', alt: 'Dezelfde persoon in een grijsblauwe jas' },
      { label: 'Sjaal', color: 'Lavendel', alt: 'Dezelfde persoon met een lavendelkleurige sjaal' },
    ],
    lookbookNote: 'Voorbeeld voor Zachte Zomer. Jouw lookbook wordt gemaakt met je eigen foto en palet.',
    extrasHeading: 'Alles in het volledige rapport',
    extras: [
      {
        title: 'Persoonlijk AI-lookbook',
        detail: 'Vier beelden in jouw kleuren, gemaakt op basis van een foto naar keuze.',
      },
      {
        title: 'Jouw subtype uit twaalf',
        detail: 'De exacte variant van jouw seizoen met tien afgestemde tinten.',
      },
      {
        title: 'Je complete palet',
        detail: 'Vier extra kleuren, vier basistinten en vijf kleuren om te mijden — met namen en hex-codes.',
      },
      {
        title: 'Winkelgids',
        detail: 'Metalen, wittinten, denim, lipkleuren, prints en haarkleuren in één overzicht.',
      },
      {
        title: 'Je drie metingen',
        detail: 'Warm/koel, licht/diep en contrast in cijfers, plus de score voor alle vier de seizoenen.',
      },
      {
        title: 'HD-kleurenkaart',
        detail: 'Alle kleuren op één staande of liggende kaart plus een printversie.',
      },
    ],
    openingCheckout: 'Afrekenen openen…',
    unlockCta: (price) => `Volledig rapport ontgrendelen — ${price}`,
    priceNote: (price) => `Eenmalige betaling van ${price}. Geen abonnement, geen account.`,
    englishReportNote: 'Let op: het volledige rapport, het lookbook en de betaalbevestiging zijn in het Engels.',
  },
  upgradeButton: {
    continueCheckout: 'Naar betalen',
    getColorsFirst: 'Eerst mijn kleuren bepalen',
    freeFirstNote: 'Het rapport bouwt voort op je gratis resultaat. Dat duurt ongeveer een minuut.',
    openingCheckout: 'Afrekenen openen…',
    getFullReport: 'Volledig rapport ophalen',
    checkoutError: 'Het afrekenen kon nu niet worden geopend. Probeer het zo nog eens.',
    onePaymentNote: 'Eenmalige betaling. De link naar je rapport komt per e-mail en werkt op elk apparaat.',
    checking: 'Controleren…',
    notOpenYet: 'Nog niet beschikbaar',
    errorNote: 'Het aanbod kon nu niet worden gecontroleerd. De gratis test werkt gewoon zoals altijd.',
    checkingNote: 'Beschikbaarheid van het aanbod wordt gecontroleerd.',
    closedNote: 'Het betaalde aanbod is nog niet geopend. Alle gratis functies blijven gratis.',
    tryAgain: 'Opnieuw proberen',
  },
  undertones: {
    warm: 'Warm (goudkleurig)',
    cool: 'Koel (rozig of blauwachtig)',
    neutral: 'Neutraal (in balans)',
  },
  seasons: {
    spring: {
      name: 'Lente',
      tagline: 'Warm en helder',
      description:
        'Lentekleuren zijn warm, fris en helder, met een gouden of perzikkleurige ondertoon zonder grijze waas. Vlak bij het gezicht oogt je huid meteen wakkerder.',
      tips: [
        'Kies warm wit of ivoor in plaats van hard spierwit.',
        'Als donkere basis werken zacht marineblauw of warm bruin beter dan zwart.',
      ],
      wearNames: [
        'Koraal',
        'Perzik',
        'Goudgeel',
        'Appelgroen',
        'Warm turkoois',
        'Aquablauw',
        'Zalmroze',
        'Maagdenpalmblauw',
        'Klaproosrood',
        'Licht mosgroen',
      ],
    },
    summer: {
      name: 'Zomer',
      tagline: 'Koel en zacht',
      description:
        'Zomerkleuren zijn koel en gedempt, alsof ze licht met grijs zijn verzacht. Ze blijven licht tot medium en ogen nooit fel of hard.',
      tips: [
        'Kies zacht gebroken wit in plaats van fel optisch wit.',
        'Marineblauw en antraciet staan rustiger bij je gezicht dan diepzwart.',
      ],
      wearNames: [
        'Poederblauw',
        'Zachtroze',
        'Lavendel',
        'Oudroze',
        'Saliegroen',
        'Leiblauw',
        'Mauve',
        'Zeegroen',
        'Zacht pruim',
        'Rookblauw',
      ],
    },
    autumn: {
      name: 'Herfst',
      tagline: 'Warm en diep',
      description:
        'Herfstkleuren zijn warm, rijk en aards — zoals oktoberbladeren en specerijen. Ze dragen dezelfde gouden warmte als de Lente, maar met meer diepte en rust.',
      tips: [
        'Crème en wolwit flatteren je gezicht veel meer dan spierwit.',
        'Chocoladebruin of diep olijfgroen vervangt zwart moeiteloos.',
      ],
      wearNames: [
        'Terracotta',
        'Roestrood',
        'Mosterdgeel',
        'Olijfgroen',
        'Bosgroen',
        'Diep petrol',
        'Pompoen',
        'Mosgroen',
        'Baksteenrood',
        'Warm aubergine',
      ],
    },
    winter: {
      name: 'Winter',
      tagline: 'Koel en contrastrijk',
      description:
        'Winterkleuren zijn koel, helder en contrastrijk: ofwel diep ofwel ijzig, altijd zuiver en nooit flets.',
      tips: [
        'Spierwit en diepzwart werken uitstekend vlak onder je gezicht.',
        'Eén enkele heldere kleur bij een neutrale basis is meestal al genoeg.',
      ],
      wearNames: [
        'Helder rood',
        'Koningsblauw',
        'Smaragdgroen',
        'Fuchsia',
        'Saffierblauw',
        'IJsroze',
        'IJsblauw',
        'Dieppaars',
        'Dennengroen',
        'Magenta',
      ],
    },
  },
  subtypes: {
    'light-spring': 'Lichte Lente',
    'warm-spring': 'Warme Lente',
    'bright-spring': 'Heldere Lente',
    'light-summer': 'Lichte Zomer',
    'cool-summer': 'Koele Zomer',
    'soft-summer': 'Zachte Zomer',
    'soft-autumn': 'Zachte Herfst',
    'warm-autumn': 'Warme Herfst',
    'deep-autumn': 'Diepe Herfst',
    'deep-winter': 'Diepe Winter',
    'cool-winter': 'Koele Winter',
    'bright-winter': 'Heldere Winter',
  },
};
