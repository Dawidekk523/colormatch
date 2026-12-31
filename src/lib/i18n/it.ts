import type { LocaleStrings } from './types';

export const it: LocaleStrings = {
  layout: {
    skipToMain: 'Vai al contenuto principale',
    menuLabel: 'Menu',
    mainNavLabel: 'Navigazione principale',
    breadcrumbLabel: 'Percorso',
    languagesLabel: 'Lingue',
    footerAbout:
      'Guida gratuita di armocromia per scegliere i colori che valorizzano il viso. L’analisi avviene nel tuo browser e la foto non lascia mai il dispositivo.',
    footerDisclaimer:
      'Questo sito offre solo suggerimenti di stile. Non sostituisce una consulenza professionale né rappresenta una valutazione medica.',
    nav: [
      { href: '#test', label: 'Test gratuito' },
      { href: '#come-funziona', label: 'Come funziona' },
      { href: '#stagioni', label: 'Le 4 stagioni' },
      { href: '#sottotono', label: 'Sottotono' },
      { href: '#faq', label: 'Domande frequenti' },
    ],
    footerLinksHeading: 'In questa pagina',
    footerLinks: [
      { href: '#test', label: 'Fai il test di armocromia' },
      { href: '#come-funziona', label: 'Come funziona il test' },
      { href: '#stagioni', label: 'Tabella delle 4 stagioni' },
      { href: '#foto', label: 'Come scattare la foto' },
      { href: '#sottotono', label: 'Riconoscere il sottotono' },
      { href: '#faq', label: 'Domande frequenti' },
    ],
  },
  tabs: {
    ariaLabel: 'Scegli come fare il test',
    photoTab: 'Da una foto',
    quizTab: 'Quiz di 7 domande',
  },
  analyzer: {
    stages: [
      'Apertura della foto sul tuo dispositivo',
      'Individuazione di pelle, capelli e occhi',
      'Misurazione di sottotono, valore e contrasto',
      'Confronto con le quattro stagioni',
      'Creazione della tua palette',
    ],
    samples: {
      '/samples/light-warm.jpg': 'Pelle chiara, tono caldo',
      '/samples/light-cool.jpg': 'Pelle chiara, tono freddo',
      '/samples/golden-warm.jpg': 'Pelle dorata, tono caldo',
      '/samples/deep-cool.jpg': 'Pelle scura, tono freddo',
    },
    chosenPhotoLabel: 'La foto che hai scelto',
    genericError: 'Qualcosa non ha funzionato durante la lettura della foto. Riprova.',
    analysisFailure: {
      decode:
        'Il browser non riesce ad aprire questa foto. Di solito succede con i file HEIC di iPhone su browser che non li supportano: inviare la foto a te o farne uno screenshot la converte subito.',
      canvas: 'Il browser non ha permesso di leggere la foto. Prova con un altro browser oppure usa il quiz.',
      'no-face':
        'Non troviamo abbastanza pelle visibile in questa foto. Prova con un primo piano del viso alla luce naturale, senza occhiali da sole né filtri forti.',
    },
    fileProblem: {
      empty: 'Scegli prima una foto.',
      type: 'Questo file non è un’immagine. Scegli una foto in qualsiasi formato del telefono o della fotocamera.',
    },
    resultAriaLabel: 'Il risultato della tua armocromia',
    restartLabel: 'Prova un’altra foto',
    uploadButton: 'Carica una foto',
    samplesTitle: 'Non hai una foto a portata di mano? Prova con una di queste:',
    preferQuizPrefix: 'Preferisci non usare una foto?',
    preferQuizLink: 'Rispondi a sette brevi domande.',
    openSavedReport: 'Apri il tuo report completo',
  },
  photoTips: {
    triggerButton: 'Come scattare una buona foto?',
    heading: 'Come scattare una buona foto',
    intro:
      'Qualsiasi file va bene: ciò che cambia il risultato è la luce. Questi sei accorgimenti fanno la differenza più grande.',
    gotIt: 'Capito',
    tips: [
      {
        title: 'Luce naturale, non lampade',
        detail:
          'Mettiti vicino a una finestra durante il giorno. Le lampadine aggiungono una dominante gialla alla pelle e falsano proprio ciò che il test misura.',
      },
      {
        title: 'Cosa fa una lampada calda',
        detail:
          'Lo stesso viso sotto una luce artificiale calda appare dorato, facendo sembrare caldo anche un sottotono freddo. Se la foto ha questa luce, scattane un’altra vicino alla finestra.',
        caption: 'Così no',
      },
      {
        title: 'Uno sfondo neutro',
        detail: 'Una parete bianca, grigia o a tinta unita. Una stanza molto colorata riflette sfumature sul viso.',
      },
      {
        title: 'Il viso bene al centro',
        detail:
          'Inquadra testa e spalle abbastanza da vicino perché il viso occupi gran parte della foto. A figura intera ci sono troppo pochi pixel di pelle.',
      },
      {
        title: 'Occhi e attaccatura visibili',
        detail: 'Niente occhiali da sole né cappelli, capelli lontani dal viso. Occhi e capelli servono per valutare il contrasto.',
      },
      {
        title: 'Senza filtri, trucco leggero',
        detail:
          'Filtri bellezza e fondotinta coprente alterano proprio i colori naturali da leggere. Meglio una foto semplice a viso struccato.',
      },
    ],
  },
  quiz: {
    stages: [
      'Somma delle tue risposte',
      'Valutazione tra sottotono caldo e freddo',
      'Calcolo di valore e contrasto',
      'Scelta della stagione più vicina',
      'Creazione della tua palette',
    ],
    chooseOneWarning: 'Scegli una risposta prima di continuare.',
    resultAriaLabel: 'Il risultato della tua armocromia',
    restartLabel: 'Rifai il quiz',
    questionProgress: (current, total) => `Domanda ${current} di ${total}`,
    showColors: 'Mostra i miei colori',
    nextQuestion: 'Prossima domanda',
    goBack: 'Indietro',
    startOver: 'Ricomincia',
    questions: {
      veins: {
        question: 'Osserva le vene all’interno del polso alla luce del giorno. Di che colore sembrano?',
        help: 'La luce naturale vicino a una finestra è molto più affidabile di una lampada.',
        options: {
          green: 'Soprattutto verdi o olivastre',
          blue: 'Soprattutto blu o viola',
          mixed: 'Un mix di entrambi, oppure è difficile dirlo',
        },
      },
      jewellery: {
        question: 'Quale metallo valorizza di più la tua pelle?',
        options: {
          gold: 'Oro',
          silver: 'Argento',
          both: 'Stanno bene più o meno allo stesso modo',
        },
      },
      shirt: {
        question: 'Avvicina al viso una maglia bianco ottico e una color crema. Quale illumina di più?',
        options: {
          cream: 'Quella color crema',
          white: 'Quella bianco ottico',
          either: 'Non noto una vera differenza',
        },
      },
      sun: {
        question: 'Come reagisce la tua pelle al sole?',
        options: {
          tans: 'Si abbronza facilmente e si scotta di rado',
          'burns-then-tans': 'Prima si arrossa, poi si abbronza',
          burns: 'Si scotta facilmente e si abbronza poco',
        },
      },
      hair: {
        question: 'Qual è il colore naturale dei tuoi capelli? Se sono diventati grigi, pensa al colore che avevi prima.',
        options: {
          light: 'Biondo chiaro o castano chiaro',
          medium: 'Castano medio, rosso o ramato',
          dark: 'Castano scuro o nero',
          grey: 'Ora sono grigi o bianchi e voglio basarmi su quelli',
        },
      },
      eyes: {
        question: 'Di che colore sono i tuoi occhi?',
        options: {
          'light-cool': 'Azzurro chiaro, grigio o verde tenue',
          warm: 'Nocciola, ambra o marrone chiaro',
          bright: 'Blu brillante o verde intenso',
          dark: 'Marrone scuro o quasi nero',
        },
      },
      contrast: {
        question: 'Davanti allo specchio, quanto è forte la differenza di chiarezza tra capelli e pelle?',
        options: {
          strong: 'Molto marcata: capelli scuri e pelle chiara, o viceversa',
          medium: 'Moderata',
          soft: 'Poco marcata: pelle e capelli hanno un tono simile',
        },
      },
    },
  },
  result: {
    defaultRestartLabel: 'Ricomincia',
    sourceBarPhoto: 'letto dalla tua foto',
    sourceBarQuiz: 'dalle risposte del quiz',
    factUndertone: 'Probabile sottotono',
    factBasedOn: 'Basato su',
    basedOnPhoto: 'La foto che hai scelto',
    basedOnQuiz: 'Le tue risposte al quiz',
    factConfidence: 'Quanto è netto il risultato',
    confidence: {
      photoHigh: 'Luce e tono della pelle nella foto indicano con chiarezza una sola direzione.',
      photoMid: 'La foto pende verso questa stagione, ma non in modo nettissimo.',
      photoLow:
        'Risultato sul filo: luce e pelle nella foto non danno un verdetto netto, quindi vale la pena provare anche le stagioni vicine.',
      quizHigh: 'Le risposte puntano con chiarezza in una sola direzione.',
      quizMid: 'Le risposte tendono verso questa stagione, ma senza un distacco netto.',
      quizLow: 'Risultato vicino al confine: vale la pena confrontare anche le stagioni vicine.',
    },
    swatchesTitle: (count, seasonName) => `I tuoi ${count} colori migliori: ${seasonName}`,
    swatchesDescription:
      'Sono le tonalità che di solito funzionano meglio vicino al viso: maglie, sciarpe, occhiali e rossetto.',
    tipsHeading: 'Due prove semplici per questa settimana',
    lockedAriaLabel: 'Il resto della tua palette nel report completo',
    lockedHeading: 'Il resto della tua palette',
    lockedMore: (count) => `Altri ${count} colori da indossare`,
    lockedNeutrals: (count) => `${count} neutri migliori`,
    lockedAvoid: (count) => `${count} colori con cui fare attenzione`,
    compareAllSeasons: 'Confronta tutte e quattro le stagioni',
    compareAllHref: '#stagioni',
    disclaimer:
      'Questa è una guida pratica per scegliere i colori, non una misurazione esatta. Schermi, luce e trucco alterano la percezione del colore; non si tratta di una consulenza medica. Se un colore ti fa stare bene, indossalo.',
  },
  swatches: {
    copyAria: (hex) => `Copia ${hex}`,
    copied: 'Copiato',
    wearSr: 'Colore consigliato',
    avoidSr: 'Colore da usare con cautela',
  },
  freeCard: {
    canvasKicker: 'LA MIA STAGIONE',
    canvasFooter: 'Test di armocromia gratuito da una foto',
    previewAria: (seasonName) => `Anteprima della scheda colori ${seasonName}`,
    heading: (count) => `Salva i tuoi ${count} colori come immagine`,
    description: 'Un’immagine verticale per il telefono con la tua stagione e i sei colori migliori, comoda per fare shopping.',
    making: 'Creo l’immagine…',
    downloadPng: 'Scarica PNG',
    error: 'Al momento non è stato possibile salvare l’immagine. Riprova.',
    note: 'Gratis. Il report completo include una scheda HD con tutta la palette.',
  },
  teaser: {
    subtypeKicker: 'Il tuo sottogruppo',
    subtypeHeading: (seasonName) => `Sei ${seasonName}. Scopri quale dei 3 sottogruppi di ${seasonName} ti corrisponde.`,
    subtypeLede:
      'L’armocromia a 12 stagioni divide ogni stagione in tre sottogruppi. La tua lettura indica già uno di questi: il report completo lo identifica con le sue dieci tonalità.',
    subtypeListAria: (seasonName) => `I tre sottogruppi di ${seasonName}`,
    lockedSr: 'Bloccato',
    lookbookKicker: 'Lookbook AI',
    lookbookHeading: 'Guardati nei tuoi colori prima di acquistare',
    lookbookDescription:
      'Invia una foto e ricevi quattro immagini con capi della tua palette: una maglia, una camicia da lavoro, un cappotto e una sciarpa.',
    lookbookBeforeAlt: 'Esempio: una donna con una maglietta senape, prima',
    lookbookBeforeCaption: 'La tua foto',
    lookbookLooks: [
      { label: 'Maglia quotidiana', color: 'Rosa antico', alt: 'La stessa persona con una maglia rosa antico' },
      { label: 'Camicia da lavoro', color: 'Blu ardesia', alt: 'La stessa persona con una camicia blu ardesia' },
      { label: 'Cappotto', color: 'Blu grigio', alt: 'La stessa persona con un cappotto blu grigio' },
      { label: 'Sciarpa', color: 'Lavanda', alt: 'La stessa persona con una sciarpa lavanda' },
    ],
    lookbookNote: 'Esempio generato per una Estate Soft. Il tuo viene creato dalla tua foto e dalla tua palette.',
    extrasHeading: 'Cosa include il report completo',
    extras: [
      {
        title: 'Un lookbook AI su di te',
        detail: 'Quattro immagini con capi nei tuoi colori, generate da una foto scelta da te.',
      },
      {
        title: 'Il tuo sottogruppo su dodici',
        detail: 'Quale variante della tua stagione ti rispecchia, con le sue dieci tonalità.',
      },
      {
        title: 'Tutta la palette completa',
        detail: 'Altri quattro colori, quattro neutri e cinque da evitare, con nome e codice.',
      },
      {
        title: 'Guida allo shopping',
        detail: 'Metalli, bianchi, denim, rossetto, stampe e colore di capelli spiegati in chiaro.',
      },
      {
        title: 'Le tue tre misurazioni',
        detail: 'Caldo/freddo, chiaro/scuro e contrasto con punteggio e classifica delle 4 stagioni.',
      },
      {
        title: 'Scheda palette in HD',
        detail: 'Tutti i colori in un’unica immagine verticale o orizzontale, pronta da stampare.',
      },
    ],
    openingCheckout: 'Apro il checkout…',
    unlockCta: (price) => `Sblocca il report completo — ${price}`,
    priceNote: (price) => `Pagamento unico di ${price}. Nessun abbonamento, nessun account.`,
    englishReportNote: 'Nota: il report completo, il lookbook e le email di ricevuta sono in inglese.',
  },
  upgradeButton: {
    continueCheckout: 'Vai al pagamento',
    getColorsFirst: 'Trova prima i tuoi colori',
    freeFirstNote: 'Il report nasce dal tuo risultato, quindi si parte dal test gratuito. Richiede circa un minuto.',
    openingCheckout: 'Apro il checkout…',
    getFullReport: 'Ottieni il report completo',
    checkoutError: 'Al momento non è stato possibile aprire il checkout. Riprova tra un istante.',
    onePaymentNote: 'Pagamento unico. Il link al report arriva via email e funziona su qualsiasi dispositivo.',
    checking: 'Verifica in corso…',
    notOpenYet: 'Non ancora disponibile',
    errorNote: 'Impossibile verificare il piano in questo momento. Il test gratuito funziona normalmente.',
    checkingNote: 'Controllo della disponibilità del piano a pagamento.',
    closedNote: 'Il piano a pagamento non è ancora attivo. Tutto ciò che è gratuito resta gratuito.',
    tryAgain: 'Riprova',
  },
  undertones: {
    warm: 'Caldo (dorato)',
    cool: 'Freddo (rosato o bluastro)',
    neutral: 'Neutro (equilibrato)',
  },
  seasons: {
    spring: {
      name: 'Primavera',
      tagline: 'Calda e luminosa',
      description:
        'I colori Primavera sono caldi, freschi e brillanti, con una base dorata o pesca e senza polverosità. Vicino a queste tonalità il viso appare più disteso e luminoso.',
      tips: [
        'Scegli il bianco caldo o l’avorio invece del bianco ottico.',
        'Per i capi scuri, preferisci il blu navy morbido o il marrone caldo al nero.',
      ],
      wearNames: [
        'Corallo',
        'Pesca',
        'Giallo oro',
        'Verde mela',
        'Turchese caldo',
        'Azzurro acqua',
        'Rosa salmone',
        'Pervinca',
        'Rosso papavero',
        'Verde muschio chiaro',
      ],
    },
    summer: {
      name: 'Estate',
      tagline: 'Fredda e delicata',
      description:
        'I colori Estate sono freddi e morbidi, leggermente polverosi e mai aggressivi. Restano su intensità chiare o medie e accompagnano il viso con armonia.',
      tips: [
        'Preferisci il bianco morbido o latte al bianco ottico troppo netto.',
        'Blu navy e grigio antracite vicino al viso funzionano meglio del nero assoluto.',
      ],
      wearNames: [
        'Azzurro polvere',
        'Rosa tenue',
        'Lavanda',
        'Rosa antico',
        'Verde salvia',
        'Blu ardesia',
        'Malva',
        'Verde mare',
        'Prugna tenue',
        'Blu pervinca',
      ],
    },
    autumn: {
      name: 'Autunno',
      tagline: 'Calda e profonda',
      description:
        'I colori Autunno sono caldi, avvolgenti e terrosi, come le foglie e le spezie di ottobre. Hanno calore dorato ma più profondità e meno brillantezza rispetto alla Primavera.',
      tips: [
        'Panna e crema valorizzano il viso molto più del bianco ottico.',
        'Marrone cioccolato e verde oliva scuro sostituiscono benissimo il nero.',
      ],
      wearNames: [
        'Terracotta',
        'Ruggine',
        'Senape',
        'Verde oliva',
        'Verde bosco',
        'Ottanio scuro',
        'Zucca',
        'Muschio',
        'Rosso mattone',
        'Melanzana caldo',
      ],
    },
    winter: {
      name: 'Inverno',
      tagline: 'Fredda e brillante',
      description:
        'I colori Inverno sono freddi, puri e ad alto contrasto: o molto profondi oppure chiarissimi e glaciali, mai polverosi.',
      tips: [
        'Bianco ottico e nero puro funzionano bene direttamente vicino al viso.',
        'Basta un colore deciso abbinato a un neutro: non servono molte tonalità insieme.',
      ],
      wearNames: [
        'Rosso puro',
        'Blu reale',
        'Smeraldo',
        'Fucsia',
        'Zaffiro',
        'Rosa ghiaccio',
        'Azzurro ghiaccio',
        'Viola profondo',
        'Verde pino',
        'Magenta',
      ],
    },
  },
  subtypes: {
    'light-spring': 'Primavera Chiara',
    'warm-spring': 'Primavera Calda',
    'bright-spring': 'Primavera Brillante',
    'light-summer': 'Estate Chiara',
    'cool-summer': 'Estate Fredda',
    'soft-summer': 'Estate Soft',
    'soft-autumn': 'Autunno Soft',
    'warm-autumn': 'Autunno Caldo',
    'deep-autumn': 'Autunno Profondo',
    'deep-winter': 'Inverno Profondo',
    'cool-winter': 'Inverno Freddo',
    'bright-winter': 'Inverno Brillante',
  },
};
