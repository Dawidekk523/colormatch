import type { LocaleStrings } from './types';

export const de: LocaleStrings = {
  layout: {
    skipToMain: 'Zum Hauptinhalt springen',
    menuLabel: 'Menü',
    mainNavLabel: 'Hauptnavigation',
    breadcrumbLabel: 'Brotkrumennavigation',
    languagesLabel: 'Sprachen',
    footerAbout:
      'Kostenlose Farbtyp-Analyse im Browser für Farben, die dein Gesicht zum Strahlen bringen. Die Fotoanalyse läuft lokal auf deinem Gerät — dein Bild wird nie hochgeladen.',
    footerDisclaimer:
      'Diese Website bietet ausschließlich Stil-Empfehlungen. Sie ersetzt keine professionelle Farbberatung vor Ort und ist kein medizinischer Rat.',
    nav: [
      { href: '/de/farbtyp-test/', label: 'Farbtyp-Test' },
      { href: '/de/farbberatung-online/', label: 'Farbberatung online' },
      { href: '#jahreszeiten', label: '12 Farbtypen' },
      { href: '#unterton', label: 'Unterton' },
      { href: '#faq', label: 'Häufige Fragen' },
    ],
    footerLinksHeading: 'Auf Deutsch',
    footerLinks: [
      { href: '/de/farbtyp-test/', label: 'Kostenloser Farbtyp-Test' },
      { href: '/de/farbberatung-online/', label: 'Farbberatung online vs. Studio' },
      { href: '/de/farbtyp-test/#jahreszeiten', label: 'Die 12 Farbtypen im Vergleich' },
      { href: '/de/farbtyp-test/#foto', label: 'Gutes Tageslicht-Foto aufnehmen' },
      { href: '/de/farbtyp-test/#unterton', label: 'Unterton zu Hause prüfen' },
      { href: '/de/farbtyp-test/#faq', label: 'Häufige Fragen' },
    ],
  },
  tabs: {
    ariaLabel: 'Testmethode wählen',
    photoTab: 'Mit einem Foto',
    quizTab: 'Quiz mit 7 Fragen',
  },
  analyzer: {
    stages: [
      'Foto lokal auf diesem Gerät öffnen',
      'Haut, Haare und Augen erkennen',
      'Unterton, Helligkeit und Kontrast messen',
      'Mit den vier Jahreszeiten abgleichen',
      'Deine Farbpalette erstellen',
    ],
    samples: {
      '/samples/light-warm.jpg': 'Helle Haut, warmer Ton',
      '/samples/light-cool.jpg': 'Helle Haut, kühler Ton',
      '/samples/golden-warm.jpg': 'Goldene Haut, warmer Ton',
      '/samples/deep-cool.jpg': 'Dunkle Haut, kühler Ton',
    },
    chosenPhotoLabel: 'Dein Foto',
    genericError: 'Beim Lesen des Fotos ist ein Fehler aufgetreten. Bitte versuche es erneut.',
    analysisFailure: {
      decode:
        'Dein Browser konnte dieses Foto nicht öffnen. Das passiert häufig bei iPhone-HEIC-Dateien: Ein Screenshot des Fotos wandelt es sofort in ein lesbares Format um.',
      canvas: 'Dein Browser hat das Auslesen des Fotos blockiert. Probiere einen anderen Browser oder wechsle zum Quiz.',
      'no-face':
        'Auf diesem Foto ist nicht genug Haut erkennbar. Nutze ein Porträt bei Tageslicht, Gesicht gut im Bild, ohne Sonnenbrille und ohne Filter.',
    },
    fileProblem: {
      empty: 'Bitte wähle zuerst ein Foto aus.',
      type: 'Diese Datei ist kein Bild. Wähle ein Foto im Format deines Smartphones oder deiner Kamera.',
    },
    resultAriaLabel: 'Dein Farbtyp-Ergebnis',
    restartLabel: 'Anderes Foto testen',
    uploadButton: 'Foto auswählen',
    samplesTitle: 'Kein Foto zur Hand? Teste eines dieser Beispielporträts:',
    preferQuizPrefix: 'Lieber ohne Foto testen?',
    preferQuizLink: 'Beantworte stattdessen sieben kurze Fragen.',
    openSavedReport: 'Deinen vollständigen Report öffnen',
  },
  photoTips: {
    triggerButton: 'Wie nehme ich ein gutes Foto auf?',
    heading: 'Wie nehme ich ein gutes Foto auf',
    intro:
      'Die Kameraauflösung ist zweitrangig — entscheidend ist das Licht. Diese sechs Punkte machen den Unterschied.',
    gotIt: 'Verstanden',
    tips: [
      {
        title: 'Tageslicht statt Lampe',
        detail:
          'Stell dich tagsüber mit dem Gesicht zu einem Fenster. Warmes Lampenlicht legt einen Gelbstich über die Haut und verfälscht genau das, was der Test misst.',
      },
      {
        title: 'Der Effekt einer warmen Lampe',
        detail:
          'Dasselbe Gesicht wirkt unter warmem Innenlicht golden — so stark, dass ein kühler Unterton warm erscheint. Wenn dein Foto so aussieht, mach ein neues am Fenster.',
        caption: 'Vermeiden',
      },
      {
        title: 'Neutraler Hintergrund',
        detail: 'Eine weiße, graue oder schlichte Wand hinter dir. Kräftige Wandfarben reflektieren auf deine Haut.',
      },
      {
        title: 'Gesicht gut im Bild',
        detail:
          'Kopf und Schultern nah genug aufnehmen, damit das Gesicht den größten Teil des Bildes füllt. Bei Ganzkörperfotos bleiben zu wenige Hautpixel.',
      },
      {
        title: 'Augen und Haaransatz sichtbar',
        detail: 'Ohne Sonnenbrille und Hut, Haare aus dem Gesicht. Augen und Haarfarbe werden für die Kontrastmessung genutzt.',
      },
      {
        title: 'Ohne Filter, wenig Make-up',
        detail:
          'Beauty-Filter und stark deckende Foundation überdecken deinen echten Hautton. Ein schlichtes, ungeschminktes Foto liefert das ehrlichste Ergebnis.',
      },
    ],
  },
  quiz: {
    stages: [
      'Antworten auswerten',
      'Warmen oder kühlen Unterton bestimmen',
      'Helligkeit und Kontrast einordnen',
      'Passende Jahreszeit auswählen',
      'Deine Farbpalette erstellen',
    ],
    chooseOneWarning: 'Bitte wähle eine Antwort aus, bevor du weitergehst.',
    resultAriaLabel: 'Dein Farbtyp-Ergebnis',
    restartLabel: 'Quiz wiederholen',
    questionProgress: (current, total) => `Frage ${current} von ${total}`,
    showColors: 'Meine Farben anzeigen',
    nextQuestion: 'Nächste Frage',
    goBack: 'Zurück',
    startOver: 'Neu starten',
    questions: {
      veins: {
        question: 'Schau dir die Adern an der Innenseite deines Handgelenks bei Tageslicht an. Welche Farbe haben sie?',
        help: 'Natürliches Licht am Fenster ist deutlich zuverlässiger als eine Lampe.',
        options: {
          green: 'Eher grünlich oder oliv',
          blue: 'Eher bläulich oder violett',
          mixed: 'Eine Mischung aus beidem oder schwer zu sagen',
        },
      },
      jewellery: {
        question: 'Welches Metall lässt deine Haut frischer wirken?',
        options: {
          gold: 'Gold',
          silver: 'Silber',
          both: 'Beides steht mir gleich gut',
        },
      },
      shirt: {
        question: 'Du hältst ein reinweißes und ein cremefarbenes Oberteil ans Gesicht. Welches wirkt harmonischer?',
        options: {
          cream: 'Creme / Wollweiß',
          white: 'Reines Weiß',
          either: 'Ich sehe keinen klaren Unterschied',
        },
      },
      sun: {
        question: 'Wie reagiert deine Haut auf Sonne?',
        options: {
          tans: 'Sie bräunt leicht und bekommt selten Sonnenbrand',
          'burns-then-tans': 'Erst leicht gerötet, dann bräunt sie',
          burns: 'Sie rötet sich schnell und bräunt kaum',
        },
      },
      hair: {
        question: 'Welche Naturhaarfarbe hast du? Wenn deine Haare grau geworden sind, denk an deine ursprüngliche Farbe.',
        options: {
          light: 'Hellblond oder Hellbraun',
          medium: 'Mittelbraun, Rot oder Kupfer',
          dark: 'Dunkelbraun oder Schwarz',
          grey: 'Heute grau oder weiß — und ich möchte diese Basis nutzen',
        },
      },
      eyes: {
        question: 'Welche Augenfarbe hast du?',
        options: {
          'light-cool': 'Hellblau, Grau oder sanftes Grün',
          warm: 'Haselnuss, Bernstein oder Hellbraun',
          bright: 'Klares Blau oder leuchtendes Grün',
          dark: 'Dunkelbraun oder fast Schwarz',
        },
      },
      contrast: {
        question: 'Wie stark ist der Helligkeitsunterschied zwischen deinen Haaren und deiner Haut im Spiegel?',
        options: {
          strong: 'Sehr deutlich: dunkle Haare und helle Haut oder umgekehrt',
          medium: 'Mittel',
          soft: 'Gering: Haut und Haare gehen weich ineinander über',
        },
      },
    },
  },
  result: {
    defaultRestartLabel: 'Neu starten',
    sourceBarPhoto: 'aus deinem Foto ausgewertet',
    sourceBarQuiz: 'aus deinen Quiz-Antworten',
    factUndertone: 'Wahrscheinlicher Unterton',
    factBasedOn: 'Grundlage',
    basedOnPhoto: 'Dein gewähltes Foto',
    basedOnQuiz: 'Deine Quiz-Antworten',
    factConfidence: 'Eindeutigkeit',
    confidence: {
      photoHigh: 'Licht und Hautton auf dem Foto zeigen klar in eine Richtung.',
      photoMid: 'Das Foto tendiert zu dieser Jahreszeit, allerdings ohne sehr großen Abstand.',
      photoLow:
        'Knappes Ergebnis: Licht und Hautton lassen Spielraum — probiere auch die benachbarten Jahreszeiten aus.',
      quizHigh: 'Deine Antworten weisen eindeutig in eine Richtung.',
      quizMid: 'Deine Antworten tendieren zu dieser Jahreszeit, mit leichtem Abstand.',
      quizLow: 'Ergebnis nahe der Grenze: Die Nachbar-Jahreszeiten lohnen ebenfalls einen Blick.',
    },
    swatchesTitle: (count, seasonName) => `Deine ${count} besten Farben: ${seasonName}`,
    swatchesDescription:
      'Diese Töne harmonieren besonders gut direkt am Gesicht — bei Oberteilen, Schals, Brillen und Lippenstift.',
    tipsHeading: 'Zwei einfache Tests für diese Woche',
    lockedAriaLabel: 'Der Rest deiner Palette im vollständigen Report',
    lockedHeading: 'Der Rest deiner Palette',
    lockedMore: (count) => `${count} weitere gute Farben`,
    lockedNeutrals: (count) => `${count} beste Basisfarben`,
    lockedAvoid: (count) => `${count} Farben, die du meiden solltest`,
    compareAllSeasons: 'Alle vier Jahreszeiten vergleichen',
    compareAllHref: '#jahreszeiten',
    disclaimer:
      'Dieses Ergebnis ist eine praktische Orientierung für deinen Kleiderschrank, keine exakte Messung. Bildschirme, Licht und Make-up verändern Farben, und dies ist kein medizinischer Rat. Wenn dir eine Farbe Freude macht, trag sie.',
  },
  swatches: {
    copyAria: (hex) => `${hex} kopieren`,
    copied: 'Kopiert',
    wearSr: 'Gute Farbe für dich',
    avoidSr: 'Farbe mit Vorsicht nutzen',
  },
  freeCard: {
    canvasKicker: 'MEIN FARBTYP',
    canvasFooter: 'Kostenloser Farbtyp-Test aus einem Foto',
    previewAria: (seasonName) => `Vorschau deiner Farbkarte ${seasonName}`,
    heading: (count) => `Speichere deine ${count} Farben als Bild`,
    description: 'Eine kompakte Smartphone-Karte mit deinem Farbtyp und deinen sechs besten Tönen — praktisch beim Einkaufen.',
    making: 'Bild wird erstellt…',
    downloadPng: 'Als PNG herunterladen',
    error: 'Das Bild konnte gerade nicht gespeichert werden. Bitte versuche es erneut.',
    note: 'Kostenlos. Der vollständige Report enthält zusätzlich eine HD-Karte mit deiner gesamten Palette.',
  },
  teaser: {
    subtypeKicker: 'Dein Untertyp',
    subtypeHeading: (seasonName) => `Du bist ${seasonName}. Finde heraus, welcher der 3 ${seasonName}-Untertypen zu dir passt.`,
    subtypeLede:
      'Das 12-Jahreszeiten-System unterteilt jede Jahreszeit in drei Varianten. Deine Auswertung zeigt bereits auf eine davon — der vollständige Report nennt sie beim Namen und liefert ihre zehn Kernfarben.',
    subtypeListAria: (seasonName) => `Die drei Varianten von ${seasonName}`,
    lockedSr: 'Gesperrt',
    lookbookKicker: 'KI-Lookbook',
    lookbookHeading: 'Sieh deine Farben an dir selbst, bevor du kaufst',
    lookbookDescription:
      'Lade ein Foto hoch und erhalte vier Bilder in deinen Palettenfarben: einen Strickpullover, ein Hemd, einen Mantel und einen Schal.',
    lookbookBeforeAlt: 'Beispiel: Frau im senfgelben T-Shirt, vorher',
    lookbookBeforeCaption: 'Dein Foto',
    lookbookLooks: [
      { label: 'Alltagsstrick', color: 'Altrosa', alt: 'Dieselbe Person in einem altrosa Strickpullover' },
      { label: 'Büro-Hemd', color: 'Schieferblau', alt: 'Dieselbe Person in einem schieferblauen Hemd' },
      { label: 'Mantel', color: 'Graublau', alt: 'Dieselbe Person in einem graublauen Mantel' },
      { label: 'Schal', color: 'Lavendel', alt: 'Dieselbe Person mit einem lavendelfarbenen Schal' },
    ],
    lookbookNote: 'Beispiel für den Typ Soft Summer. Dein Lookbook entsteht aus deinem eigenen Foto und deiner Palette.',
    extrasHeading: 'Alles im vollständigen Report',
    extras: [
      {
        title: 'Persönliches KI-Lookbook',
        detail: 'Vier Bilder in deinen Farben, erstellt aus einem Foto deiner Wahl.',
      },
      {
        title: 'Dein Untertyp aus zwölf',
        detail: 'Die genaue Variante deiner Jahreszeit mit zehn abgestimmten Nuancen.',
      },
      {
        title: 'Deine komplette Palette',
        detail: 'Vier weitere Farben, vier Basistöne und fünf Farben zum Meiden — mit Namen und Hex-Codes.',
      },
      {
        title: 'Shopping-Leitfaden',
        detail: 'Metalle, Weißtöne, Denim, Lippenfarben, Muster und Haarfarben auf einen Blick.',
      },
      {
        title: 'Deine drei Messwerte',
        detail: 'Warm/Kühl, Hell/Tief und Kontrast in Zahlen sowie die Rangfolge aller vier Jahreszeiten.',
      },
      {
        title: 'HD-Farbkarte',
        detail: 'Alle Farben auf einer Karte im Hoch- oder Querformat plus Druckversion.',
      },
    ],
    openingCheckout: 'Checkout wird geöffnet…',
    unlockCta: (price) => `Vollständigen Report freischalten — ${price}`,
    priceNote: (price) => `Einmalzahlung von ${price}. Kein Abo, kein Konto.`,
    englishReportNote: 'Hinweis: Der vollständige Report, das Lookbook und die Beleg-E-Mails sind auf Englisch.',
  },
  upgradeButton: {
    continueCheckout: 'Zur Kasse',
    getColorsFirst: 'Zuerst meine Farben ermitteln',
    freeFirstNote: 'Der Report baut auf deinem kostenlosen Ergebnis auf. Das dauert etwa eine Minute.',
    openingCheckout: 'Checkout wird geöffnet…',
    getFullReport: 'Vollständigen Report holen',
    checkoutError: 'Der Checkout konnte gerade nicht geöffnet werden. Bitte versuche es gleich noch einmal.',
    onePaymentNote: 'Einmalzahlung. Der Link zu deinem Report kommt per E-Mail und funktioniert auf allen Geräten.',
    checking: 'Wird geprüft…',
    notOpenYet: 'Noch nicht verfügbar',
    errorNote: 'Das Angebot konnte gerade nicht geprüft werden. Der kostenlose Test funktioniert wie gewohnt.',
    checkingNote: 'Verfügbarkeit des Angebots wird geprüft.',
    closedNote: 'Das kostenpflichtige Angebot ist noch nicht geöffnet. Alle kostenlosen Funktionen bleiben kostenlos.',
    tryAgain: 'Erneut versuchen',
  },
  undertones: {
    warm: 'Warm (golden)',
    cool: 'Kühl (rosig oder bläulich)',
    neutral: 'Neutral (ausgeglichen)',
  },
  seasons: {
    spring: {
      name: 'Frühling',
      tagline: 'Warm und klar',
      description:
        'Frühlingsfarben sind warm, frisch und leuchtend, mit einem goldenen oder pfirsichfarbenen Unterton ohne Grauschleier. Direkt am Gesicht wirkt der Teint sofort wacher und ebenmäßiger.',
      tips: [
        'Greife zu warmem Weiß oder Elfenbein statt zu hartem Reinweiß.',
        'Als dunkle Basis funktionieren weiches Marineblau oder warmes Braun besser als Schwarz.',
      ],
      wearNames: [
        'Koralle',
        'Pfirsich',
        'Goldgelb',
        'Apfelgrün',
        'Warmes Türkis',
        'Aquablau',
        'Lachsrosa',
        'Immergrün-Blau',
        'Mohnrot',
        'Helles Moosgrün',
      ],
    },
    summer: {
      name: 'Sommer',
      tagline: 'Kühl und sanft',
      description:
        'Sommerfarben sind kühl und gedämpft, wie leicht mit Grau abgetönt. Sie bleiben hell bis mittel und wirken nie grell oder hart.',
      tips: [
        'Wähle weiches Naturweiß statt grellem Optikweiß.',
        'Marineblau und Anthrazit wirken am Gesicht harmonischer als tiefes Schwarz.',
      ],
      wearNames: [
        'Puderblau',
        'Sanftes Rosa',
        'Lavendel',
        'Altrosa',
        'Salbeigrün',
        'Schieferblau',
        'Mauve',
        'Meeresgrün',
        'Sanfte Pflaume',
        'Rauchblau',
      ],
    },
    autumn: {
      name: 'Herbst',
      tagline: 'Warm und tief',
      description:
        'Herbstfarben sind warm, satt und erdig — wie Oktoberlaub und Gewürze. Sie tragen dieselbe goldene Wärme wie der Frühling, aber mit mehr Tiefe und ruhigerer Leuchtkraft.',
      tips: [
        'Creme und Wollweiß schmeicheln deinem Gesicht deutlich mehr als Reinweiß.',
        'Schokoladenbraun oder tiefes Olivgrün ersetzen Schwarz mühelos.',
      ],
      wearNames: [
        'Terrakotta',
        'Rostrot',
        'Senfgelb',
        'Olivgrün',
        'Waldgrün',
        'Tiefes Petrol',
        'Kürbis',
        'Moosgrün',
        'Ziegelrot',
        'Warmes Aubergine',
      ],
    },
    winter: {
      name: 'Winter',
      tagline: 'Kühl und kontrastreich',
      description:
        'Winterfarben sind kühl, klar und kontrastreich: entweder tief oder eisig, immer rein und niemals verwaschen.',
      tips: [
        'Reines Weiß und tiefes Schwarz funktionieren direkt unter dem Gesicht hervorragend.',
        'Eine einzelne klare Farbe zu einem neutralen Ton reicht meist völlig aus.',
      ],
      wearNames: [
        'Klares Rot',
        'Königsblau',
        'Smaragdgrün',
        'Fuchsia',
        'Saphirblau',
        'Eisrosa',
        'Eisblau',
        'Tiefes Violett',
        'Tannengrün',
        'Magenta',
      ],
    },
  },
  subtypes: {
    'light-spring': 'Heller Frühling',
    'warm-spring': 'Warmer Frühling',
    'bright-spring': 'Klarer Frühling',
    'light-summer': 'Heller Sommer',
    'cool-summer': 'Kühler Sommer',
    'soft-summer': 'Gedeckter Sommer',
    'soft-autumn': 'Gedeckter Herbst',
    'warm-autumn': 'Warmer Herbst',
    'deep-autumn': 'Tiefer Herbst',
    'deep-winter': 'Tiefer Winter',
    'cool-winter': 'Kühler Winter',
    'bright-winter': 'Klarer Winter',
  },
};
