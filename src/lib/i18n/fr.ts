import type { LocaleStrings } from './types';

export const fr: LocaleStrings = {
  layout: {
    skipToMain: 'Aller au contenu principal',
    menuLabel: 'Menu',
    mainNavLabel: 'Navigation principale',
    breadcrumbLabel: 'Fil d’Ariane',
    languagesLabel: 'Langues',
    footerAbout:
      'Guide gratuit de colorimétrie pour choisir les teintes qui éclairent votre visage. L’analyse s’exécute dans votre navigateur et votre photo ne quitte jamais votre appareil.',
    footerDisclaimer:
      'Ce site propose uniquement des conseils de style. Il ne remplace pas un bilan professionnel et ne constitue pas un avis médical.',
    nav: [
      { href: '#test', label: 'Test gratuit' },
      { href: '#fonctionnement', label: 'Fonctionnement' },
      { href: '#saisons', label: 'Les 4 saisons' },
      { href: '#sous-ton', label: 'Sous-ton' },
      { href: '#faq', label: 'Questions fréquentes' },
    ],
    footerLinksHeading: 'Sur cette page',
    footerLinks: [
      { href: '#test', label: 'Faire le test de colorimétrie' },
      { href: '#fonctionnement', label: 'Comment fonctionne le test' },
      { href: '#saisons', label: 'Tableau des 4 saisons' },
      { href: '#photo', label: 'Réussir sa photo' },
      { href: '#sous-ton', label: 'Reconnaître son sous-ton' },
      { href: '#faq', label: 'Questions fréquentes' },
    ],
  },
  tabs: {
    ariaLabel: 'Choisir le mode de test',
    photoTab: 'À partir d’une photo',
    quizTab: 'Quiz en 7 questions',
  },
  analyzer: {
    stages: [
      'Ouverture de votre photo sur cet appareil',
      'Repérage de la peau, des cheveux et des yeux',
      'Mesure du sous-ton, de la clarté et du contraste',
      'Comparaison avec les quatre saisons',
      'Création de votre palette',
    ],
    samples: {
      '/samples/light-warm.jpg': 'Peau claire, ton chaud',
      '/samples/light-cool.jpg': 'Peau claire, ton froid',
      '/samples/golden-warm.jpg': 'Peau dorée, ton chaud',
      '/samples/deep-cool.jpg': 'Peau foncée, ton froid',
    },
    chosenPhotoLabel: 'Votre photo',
    genericError: 'Une erreur est survenue lors de la lecture de la photo. Veuillez réessayer.',
    analysisFailure: {
      decode:
        'Votre navigateur n’a pas pu ouvrir cette photo. Cela arrive souvent avec les fichiers HEIC d’iPhone : faire une capture d’écran ou vous envoyer la photo la convertit aussitôt.',
      canvas: 'Votre navigateur a bloqué la lecture de la photo. Essayez un autre navigateur ou passez au quiz.',
      'no-face':
        'Nous ne détectons pas assez de peau sur cette photo. Essayez un portrait pris à la lumière du jour, visage bien cadré, sans lunettes de soleil ni filtre.',
    },
    fileProblem: {
      empty: 'Veuillez d’abord choisir une photo.',
      type: 'Ce fichier n’est pas une image. Choisissez une photo dans un format pris par votre téléphone ou votre appareil.',
    },
    resultAriaLabel: 'Votre résultat de colorimétrie',
    restartLabel: 'Essayer une autre photo',
    uploadButton: 'Importer une photo',
    samplesTitle: 'Pas de photo sous la main ? Essayez l’un de ces portraits :',
    preferQuizPrefix: 'Vous préférez ne pas utiliser de photo ?',
    preferQuizLink: 'Répondez plutôt à sept courtes questions.',
    openSavedReport: 'Ouvrir votre rapport complet',
  },
  photoTips: {
    triggerButton: 'Comment prendre une bonne photo ?',
    heading: 'Comment prendre une bonne photo',
    intro:
      'N’importe quel format convient : c’est la lumière qui change le résultat. Ces six repères font toute la différence.',
    gotIt: 'Compris',
    tips: [
      {
        title: 'Lumière du jour, pas une lampe',
        detail:
          'Placez-vous près d’une fenêtre en journée. Une ampoule ajoute sa propre teinte jaune sur la peau et fausse exactement ce que le test mesure.',
      },
      {
        title: 'L’effet d’une ampoule chaude',
        detail:
          'Le même visage sous une lumière intérieure chaude paraît doré, au point de faire passer un sous-ton froid pour chaud. Si votre photo ressemble à cela, reprenez-en une près d’une fenêtre.',
        caption: 'À éviter',
      },
      {
        title: 'Un mur neutre derrière vous',
        detail: 'Un mur blanc, gris ou uni. Une pièce très colorée renvoie des reflets sur votre peau.',
      },
      {
        title: 'Le visage bien au centre',
        detail:
          'Cadrez tête et épaules assez près pour que le visage occupe l’essentiel de l’image. En plan large, la peau occupe trop peu de pixels.',
      },
      {
        title: 'Yeux et racine des cheveux visibles',
        detail: 'Sans lunettes de soleil ni chapeau, cheveux dégagés du visage. Les yeux et les cheveux servent à mesurer le contraste.',
      },
      {
        title: 'Sans filtre, maquillage léger',
        detail:
          'Les filtres beauté et un fond de teint couvrant remplacent la couleur réelle de votre peau. Une photo simple au naturel donne un meilleur repère.',
      },
    ],
  },
  quiz: {
    stages: [
      'Calcul de vos réponses',
      'Évaluation du sous-ton chaud ou froid',
      'Analyse de la clarté et du contraste',
      'Sélection de la saison correspondante',
      'Création de votre palette',
    ],
    chooseOneWarning: 'Veuillez sélectionner une réponse avant de continuer.',
    resultAriaLabel: 'Votre résultat de colorimétrie',
    restartLabel: 'Refaire le quiz',
    questionProgress: (current, total) => `Question ${current} sur ${total}`,
    showColors: 'Voir mes couleurs',
    nextQuestion: 'Question suivante',
    goBack: 'Retour',
    startOver: 'Recommencer',
    questions: {
      veins: {
        question: 'Regardez les veines à l’intérieur de votre poignet à la lumière du jour. De quelle couleur paraissent-elles ?',
        help: 'La lumière naturelle près d’une fenêtre est plus fiable qu’une lampe.',
        options: {
          green: 'Plutôt vertes ou olive',
          blue: 'Plutôt bleues ou violettes',
          mixed: 'Un mélange des deux, ou difficile à dire',
        },
      },
      jewellery: {
        question: 'Quel métal met le mieux votre peau en valeur ?',
        options: {
          gold: 'L’or',
          silver: 'L’argent',
          both: 'Les deux se valent',
        },
      },
      shirt: {
        question: 'Vous tenez un haut blanc pur et un haut crème près du visage. Lequel vous va le mieux ?',
        options: {
          cream: 'Le crème',
          white: 'Le blanc pur',
          either: 'Je ne vois pas de différence nette',
        },
      },
      sun: {
        question: 'Comment réagit votre peau au soleil ?',
        options: {
          tans: 'Elle bronze facilement et rougit rarement',
          'burns-then-tans': 'Elle rougit d’abord, puis bronze',
          burns: 'Elle rougit vite et bronze peu',
        },
      },
      hair: {
        question: 'Quelle est la couleur naturelle de vos cheveux ? S’ils ont blanchi, pensez à votre couleur d’origine.',
        options: {
          light: 'Blond clair ou châtain clair',
          medium: 'Châtain moyen, roux ou auburn',
          dark: 'Brun foncé ou noir',
          grey: 'Gris ou blancs aujourd’hui, et je souhaite garder cette base',
        },
      },
      eyes: {
        question: 'De quelle couleur sont vos yeux ?',
        options: {
          'light-cool': 'Bleu clair, gris ou vert doux',
          warm: 'Noisette, ambre ou marron clair',
          bright: 'Bleu vif ou vert franc',
          dark: 'Marron foncé ou presque noir',
        },
      },
      contrast: {
        question: 'Face au miroir, quel écart de clarté voyez-vous entre vos cheveux et votre peau ?',
        options: {
          strong: 'Très marqué : cheveux foncés et peau claire, ou l’inverse',
          medium: 'Modéré',
          soft: 'Peu marqué : les tons se fondent ensemble',
        },
      },
    },
  },
  result: {
    defaultRestartLabel: 'Recommencer',
    sourceBarPhoto: 'lu à partir de votre photo',
    sourceBarQuiz: 'd’après vos réponses au quiz',
    factUndertone: 'Sous-ton probable',
    factBasedOn: 'Basé sur',
    basedOnPhoto: 'La photo choisie',
    basedOnQuiz: 'Vos réponses au quiz',
    factConfidence: 'Degré de certitude',
    confidence: {
      photoHigh: 'La lumière et le teint sur la photo convergent clairement dans une seule direction.',
      photoMid: 'La photo penche vers cette saison, mais sans écart très marqué.',
      photoLow:
        'Résultat serré : la lumière et la peau sur la photo laissent un doute, les saisons voisines méritent aussi un essai.',
      quizHigh: 'Vos réponses indiquent clairement une seule direction.',
      quizMid: 'Vos réponses penchent vers cette saison, mais de façon modérée.',
      quizLow: 'Résultat proche de la frontière : les saisons voisines méritent aussi d’être testées.',
    },
    swatchesTitle: (count, seasonName) => `Vos ${count} meilleures couleurs : ${seasonName}`,
    swatchesDescription:
      'Ce sont les nuances qui flattent généralement le plus près du visage : hauts, foulards, lunettes et rouge à lèvres.',
    tipsHeading: 'Deux essais simples cette semaine',
    lockedAriaLabel: 'Le reste de votre palette dans le rapport complet',
    lockedHeading: 'Le reste de votre palette',
    lockedMore: (count) => `${count} autres couleurs à porter`,
    lockedNeutrals: (count) => `${count} meilleurs neutres`,
    lockedAvoid: (count) => `${count} couleurs à manier avec prudence`,
    compareAllSeasons: 'Comparer les quatre saisons',
    compareAllHref: '#saisons',
    disclaimer:
      'Ce résultat est un repère pour choisir vos vêtements, pas une mesure absolue. Les écrans, la lumière et le maquillage modifient la perception des couleurs, et cela ne constitue aucun avis médical. Si une couleur vous plaît, portez-la.',
  },
  swatches: {
    copyAria: (hex) => `Copier ${hex}`,
    copied: 'Copié',
    wearSr: 'Bonne couleur pour vous',
    avoidSr: 'Couleur à utiliser avec prudence',
  },
  freeCard: {
    canvasKicker: 'MA SAISON',
    canvasFooter: 'Test de colorimétrie gratuit à partir d’une photo',
    previewAria: (seasonName) => `Aperçu de votre fiche couleurs ${seasonName}`,
    heading: (count) => `Enregistrez vos ${count} couleurs en image`,
    description: 'Une image au format téléphone avec votre saison et vos six meilleures teintes, pratique en boutique.',
    making: 'Création de l’image…',
    downloadPng: 'Télécharger en PNG',
    error: 'L’image n’a pas pu être enregistrée pour le moment. Veuillez réessayer.',
    note: 'Gratuit. Le rapport complet ajoute une fiche HD avec toute votre palette.',
  },
  teaser: {
    subtypeKicker: 'Votre sous-saison',
    subtypeHeading: (seasonName) => `Vous êtes ${seasonName}. Découvrez laquelle des 3 sous-saisons ${seasonName} vous correspond.`,
    subtypeLede:
      'La méthode des 12 saisons divise chaque saison en trois variantes. Votre analyse pointe déjà vers l’une d’elles : le rapport complet la nomme et détaille ses dix nuances.',
    subtypeListAria: (seasonName) => `Les trois variantes de ${seasonName}`,
    lockedSr: 'Verrouillé',
    lookbookKicker: 'Lookbook IA',
    lookbookHeading: 'Visualisez vos couleurs sur vous avant d’acheter',
    lookbookDescription:
      'Envoyez une photo et recevez quatre images dans les teintes de votre palette : une maille, une chemise, un manteau et une écharpe.',
    lookbookBeforeAlt: 'Exemple : une femme en t-shirt moutarde, avant',
    lookbookBeforeCaption: 'Votre photo',
    lookbookLooks: [
      { label: 'Maille du quotidien', color: 'Vieux rose', alt: 'La même personne dans une maille vieux rose' },
      { label: 'Chemise de travail', color: 'Bleu ardoise', alt: 'La même personne dans une chemise bleu ardoise' },
      { label: 'Manteau', color: 'Bleu gris', alt: 'La même personne dans un manteau bleu gris' },
      { label: 'Écharpe', color: 'Lavande', alt: 'La même personne avec une écharpe lavande' },
    ],
    lookbookNote: 'Exemple généré pour un profil Été Doux. Le vôtre est créé à partir de votre photo et de votre palette.',
    extrasHeading: 'Tout ce qui figure dans le rapport complet',
    extras: [
      {
        title: 'Un lookbook IA personnalisé',
        detail: 'Quatre images dans vos couleurs, générées à partir d’une photo que vous choisissez.',
      },
      {
        title: 'Votre sous-saison parmi douze',
        detail: 'La variante exacte de votre saison, avec ses dix teintes dédiées.',
      },
      {
        title: 'Votre palette intégrale',
        detail: 'Quatre couleurs supplémentaires, quatre neutres et cinq teintes à éviter, nommées et codées.',
      },
      {
        title: 'Un guide shopping',
        detail: 'Métaux, blancs, denim, lèvres, imprimés et couleur de cheveux, résumés clairement.',
      },
      {
        title: 'Vos trois mesures',
        detail: 'Chaud/froid, clair/profond et contraste chiffrés, avec le classement des quatre saisons.',
      },
      {
        title: 'Une fiche palette HD',
        detail: 'Toutes vos couleurs sur une seule image, verticale ou horizontale, et une version imprimable.',
      },
    ],
    openingCheckout: 'Ouverture du paiement…',
    unlockCta: (price) => `Débloquer mon rapport complet — ${price}`,
    priceNote: (price) => `Paiement unique de ${price}. Sans abonnement, sans compte.`,
    englishReportNote: 'Remarque : le rapport complet, le lookbook et les e-mails de reçu sont en anglais.',
  },
  upgradeButton: {
    continueCheckout: 'Passer au paiement',
    getColorsFirst: 'Trouver d’abord mes couleurs',
    freeFirstNote: 'Le rapport est généré à partir de votre résultat gratuit. Cela prend environ une minute.',
    openingCheckout: 'Ouverture du paiement…',
    getFullReport: 'Obtenir le rapport complet',
    checkoutError: 'Impossible d’ouvrir le paiement pour le moment. Réessayez dans un instant.',
    onePaymentNote: 'Paiement unique. Le lien vers votre rapport arrive par e-mail et fonctionne sur tous vos appareils.',
    checking: 'Vérification…',
    notOpenYet: 'Pas encore ouvert',
    errorNote: 'Impossible de vérifier l’offre pour le moment. Le test gratuit fonctionne normalement.',
    checkingNote: 'Vérification de la disponibilité de l’offre.',
    closedNote: 'L’offre payante n’est pas encore ouverte. Tout ce qui est gratuit reste gratuit.',
    tryAgain: 'Réessayer',
  },
  undertones: {
    warm: 'Chaud (doré)',
    cool: 'Froid (rosé ou bleuté)',
    neutral: 'Neutre (équilibré)',
  },
  seasons: {
    spring: {
      name: 'Printemps',
      tagline: 'Chaud et lumineux',
      description:
        'Les couleurs Printemps sont chaudes, fraîches et lumineuses, avec une base dorée ou pêche sans effet poudré. Près du visage, le teint paraît plus reposé et uniforme.',
      tips: [
        'Privilégiez le blanc chaud ou l’ivoire plutôt que le blanc optique.',
        'Pour les pièces foncées, le bleu marine doux ou le brun chaud fonctionnent mieux que le noir.',
      ],
      wearNames: [
        'Corail',
        'Pêche',
        'Jaune doré',
        'Vert pomme',
        'Turquoise chaud',
        'Bleu aqua',
        'Rose saumon',
        'Pervenche',
        'Rouge coquelicot',
        'Vert mousse clair',
      ],
    },
    summer: {
      name: 'Été',
      tagline: 'Froid et doux',
      description:
        'Les couleurs Été sont froides et adoucies, comme légèrement voilées de gris. Elles restent claires à moyennes, sans jamais paraître dures ni fluo.',
      tips: [
        'Choisissez un blanc cassé doux plutôt qu’un blanc pur très tranché.',
        'Le bleu marine et le gris anthracite sont plus doux que le noir pur près du visage.',
      ],
      wearNames: [
        'Bleu poudré',
        'Rose doux',
        'Lavande',
        'Vieux rose',
        'Vert sauge',
        'Bleu ardoise',
        'Mauve',
        'Vert d’eau',
        'Prune doux',
        'Bleu pervenche',
      ],
    },
    autumn: {
      name: 'Automne',
      tagline: 'Chaud et profond',
      description:
        'Les couleurs Automne sont chaudes, riches et terreuses, comme les feuilles et les épices d’octobre. Elles possèdent une chaleur dorée, mais plus de profondeur et moins d’éclat que le Printemps.',
      tips: [
        'Les tons crème et écru flattent davantage votre visage que le blanc pur.',
        'Le brun chocolat ou le vert olive profond remplacent très bien le noir.',
      ],
      wearNames: [
        'Terre cuite',
        'Rouille',
        'Moutarde',
        'Vert olive',
        'Vert forêt',
        'Bleu canard profond',
        'Citrouille',
        'Mousse',
        'Rouge brique',
        'Aubergine chaud',
      ],
    },
    winter: {
      name: 'Hiver',
      tagline: 'Froid et franc',
      description:
        'Les couleurs Hiver sont froides, nettes et très contrastées : soit profondes, soit glacées, toujours pures et jamais poudrées.',
      tips: [
        'Le blanc pur et le noir franc fonctionnent très bien juste sous le visage.',
        'Une seule couleur franche avec un neutre suffit généralement.',
      ],
      wearNames: [
        'Rouge franc',
        'Bleu roi',
        'Émeraude',
        'Fuchsia',
        'Saphir',
        'Rose glacé',
        'Bleu glacé',
        'Violet profond',
        'Vert sapin',
        'Magenta',
      ],
    },
  },
  subtypes: {
    'light-spring': 'Printemps Clair',
    'warm-spring': 'Printemps Chaud',
    'bright-spring': 'Printemps Lumineux',
    'light-summer': 'Été Clair',
    'cool-summer': 'Été Froid',
    'soft-summer': 'Été Doux',
    'soft-autumn': 'Automne Doux',
    'warm-autumn': 'Automne Chaud',
    'deep-autumn': 'Automne Profond',
    'deep-winter': 'Hiver Profond',
    'cool-winter': 'Hiver Froid',
    'bright-winter': 'Hiver Lumineux',
  },
};
