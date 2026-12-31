import type { LocaleStrings } from './types';

export const es: LocaleStrings = {
  layout: {
    skipToMain: 'Ir al contenido principal',
    menuLabel: 'Menú',
    mainNavLabel: 'Navegación principal',
    breadcrumbLabel: 'Ruta',
    languagesLabel: 'Idiomas',
    footerAbout:
      'Guía gratuita de colorimetría para elegir colores que favorezcan tu rostro. Todo se calcula en tu navegador y la foto nunca sale de tu dispositivo.',
    footerDisclaimer:
      'Este sitio ofrece únicamente sugerencias de estilo. No sustituye una asesoría profesional ni constituye una evaluación médica.',
    nav: [
      { href: '#test', label: 'Test gratis' },
      { href: '#como-funciona', label: 'Cómo funciona' },
      { href: '#estaciones', label: 'Las 4 estaciones' },
      { href: '#subtono', label: 'Subtono' },
      { href: '#faq', label: 'Preguntas frecuentes' },
    ],
    footerLinksHeading: 'En esta página',
    footerLinks: [
      { href: '#test', label: 'Hacer el test de colorimetría' },
      { href: '#como-funciona', label: 'Cómo funciona el test' },
      { href: '#estaciones', label: 'Tabla de las 4 estaciones' },
      { href: '#foto', label: 'Cómo tomar la foto' },
      { href: '#subtono', label: 'Identificar tu subtono' },
      { href: '#faq', label: 'Preguntas frecuentes' },
    ],
  },
  tabs: {
    ariaLabel: 'Elige cómo hacer el test',
    photoTab: 'Con una foto',
    quizTab: 'Test de 7 preguntas',
  },
  analyzer: {
    stages: [
      'Abriendo tu foto en este dispositivo',
      'Detectando piel, cabello y ojos',
      'Midiendo subtono, profundidad y contraste',
      'Comparando la lectura con las cuatro estaciones',
      'Armando tu paleta',
    ],
    samples: {
      '/samples/light-warm.jpg': 'Piel clara, tono cálido',
      '/samples/light-cool.jpg': 'Piel clara, tono frío',
      '/samples/golden-warm.jpg': 'Piel dorada, tono cálido',
      '/samples/deep-cool.jpg': 'Piel oscura, tono frío',
    },
    chosenPhotoLabel: 'La foto que elegiste',
    genericError: 'Ocurrió un problema al leer la foto. Inténtalo de nuevo.',
    analysisFailure: {
      decode:
        'Tu navegador no pudo abrir esta foto. Suele ocurrir con archivos HEIC de iPhone en navegadores que no los leen: enviarte la foto o hacer una captura de pantalla la convierte al instante.',
      canvas: 'Tu navegador no permitió leer la foto. Prueba con otro navegador o usa el cuestionario.',
      'no-face':
        'No encontramos suficiente piel visible en esa foto. Prueba con una foto de tu rostro con luz natural, ocupando la mayor parte del encuadre, sin gafas de sol ni filtros fuertes.',
    },
    fileProblem: {
      empty: 'Elige primero una foto.',
      type: 'Ese archivo no es una imagen. Elige una foto en cualquier formato de tu teléfono o cámara.',
    },
    resultAriaLabel: 'Tu resultado de colorimetría',
    restartLabel: 'Probar con otra foto',
    uploadButton: 'Subir una foto',
    samplesTitle: '¿No tienes una foto a mano? Prueba con una de estas:',
    preferQuizPrefix: '¿Prefieres no usar una foto?',
    preferQuizLink: 'Responde siete preguntas rápidas.',
    openSavedReport: 'Abrir tu informe completo',
  },
  photoTips: {
    triggerButton: '¿Cómo tomar una buena foto?',
    heading: 'Cómo tomar una buena foto',
    intro:
      'Cualquier archivo sirve: lo que cambia el resultado es la luz. Estos seis detalles marcan la mayor diferencia.',
    gotIt: 'Entendido',
    tips: [
      {
        title: 'Luz natural, no lámparas',
        detail:
          'Ponte cerca de una ventana durante el día. Una bombilla añade su propio tono amarillo a la piel y altera justo lo que mide el test.',
      },
      {
        title: 'Lo que hace una luz cálida',
        detail:
          'El mismo rostro bajo una lámpara interior se vuelve dorado y hace que un subtono frío parezca cálido. Si tu foto se ve así, toma otra junto a una ventana.',
        caption: 'Así no',
      },
      {
        title: 'Una pared lisa detrás',
        detail: 'Una pared blanca, gris o de un solo color. Un fondo muy cargado refleja colores sobre tu piel.',
      },
      {
        title: 'El rostro bien encuadrado',
        detail:
          'Cabeza y hombros, lo bastante cerca para que tu cara ocupe casi toda la imagen. Una foto de cuerpo entero deja muy pocos píxeles de piel.',
      },
      {
        title: 'Ojos y nacimiento del cabello visibles',
        detail: 'Sin gafas de sol ni gorra, con el cabello despejado del rostro. Tus ojos y cabello aportan la mitad del contraste.',
      },
      {
        title: 'Sin filtros y con poco maquillaje',
        detail:
          'Los filtros de belleza y la base cubriente reemplazan justo el tono real que se mide. Lo mejor es una foto directa y con la piel limpia.',
      },
    ],
  },
  quiz: {
    stages: [
      'Sumando tus respuestas',
      'Evaluando subtono cálido frente a frío',
      'Calculando profundidad y contraste',
      'Eligiendo la estación que mejor encaja',
      'Armando tu paleta',
    ],
    chooseOneWarning: 'Elige una respuesta antes de continuar.',
    resultAriaLabel: 'Tu resultado de colorimetría',
    restartLabel: 'Repetir el test',
    questionProgress: (current, total) => `Pregunta ${current} de ${total}`,
    showColors: 'Ver mis colores',
    nextQuestion: 'Siguiente pregunta',
    goBack: 'Atrás',
    startOver: 'Empezar de nuevo',
    questions: {
      veins: {
        question: 'Mira las venas de la parte interna de tu muñeca con luz natural. ¿De qué color se ven?',
        help: 'La luz del día junto a una ventana funciona mejor que una lámpara.',
        options: {
          green: 'Sobre todo verdes u oliva',
          blue: 'Sobre todo azules o moradas',
          mixed: 'Una mezcla de ambas, o cuesta distinguirlo',
        },
      },
      jewellery: {
        question: '¿Qué metal favorece más a tu piel?',
        options: {
          gold: 'Oro',
          silver: 'Plata',
          both: 'Ambos se ven parecidos',
        },
      },
      shirt: {
        question: 'Si acercas una prenda blanco puro y otra color crema a tu rostro, ¿cuál te favorece más?',
        options: {
          cream: 'La color crema',
          white: 'La blanco puro',
          either: 'No noto diferencia',
        },
      },
      sun: {
        question: '¿Cómo reacciona tu piel al sol?',
        options: {
          tans: 'Se broncea fácil y rara vez se quema',
          'burns-then-tans': 'Primero se enrojece y luego se broncea',
          burns: 'Se quema con facilidad y casi no se broncea',
        },
      },
      hair: {
        question: '¿Cuál es tu color natural de cabello? Si ya tiene canas, piensa en el tono que tenías antes.',
        options: {
          light: 'Rubio claro o castaño claro',
          medium: 'Castaño medio, pelirrojo o cobrizo',
          dark: 'Castaño oscuro o negro',
          grey: 'Ahora es gris o blanco y prefiero usar ese tono',
        },
      },
      eyes: {
        question: '¿De qué color son tus ojos?',
        options: {
          'light-cool': 'Azul claro, gris o verde suave',
          warm: 'Avellana, ámbar o café claro',
          bright: 'Azul intenso o verde brillante',
          dark: 'Café oscuro o casi negro',
        },
      },
      contrast: {
        question: 'Frente a un espejo, ¿qué tanta diferencia de claridad hay entre tu cabello y tu piel?',
        options: {
          strong: 'Mucha diferencia: cabello oscuro y piel clara, o al revés',
          medium: 'Una diferencia moderada',
          soft: 'Poca diferencia: se funden entre sí',
        },
      },
    },
  },
  result: {
    defaultRestartLabel: 'Empezar de nuevo',
    sourceBarPhoto: 'leído de tu foto',
    sourceBarQuiz: 'según tus respuestas',
    factUndertone: 'Subtono probable',
    factBasedOn: 'Basado en',
    basedOnPhoto: 'La foto que elegiste',
    basedOnQuiz: 'Tus respuestas del test',
    factConfidence: 'Qué tan claro es el resultado',
    confidence: {
      photoHigh: 'La luz y el tono de piel en la foto coinciden claramente en una dirección.',
      photoMid: 'La foto se inclina hacia esta estación, aunque no con total contundencia.',
      photoLow:
        'Resultado ajustado: la luz y el tono en la foto no lo definen por completo, así que conviene probar también las estaciones vecinas.',
      quizHigh: 'Tus respuestas apuntan con claridad en una sola dirección.',
      quizMid: 'Tus respuestas se inclinan hacia esta estación, pero sin un margen amplio.',
      quizLow: 'Resultado muy reñido: conviene mirar también las estaciones vecinas.',
    },
    swatchesTitle: (count, seasonName) => `Tus ${count} mejores colores: ${seasonName}`,
    swatchesDescription:
      'Son los tonos que suelen funcionar mejor cerca del rostro: blusas, camisas, bufandas, gafas y labial.',
    tipsHeading: 'Dos pruebas sencillas para esta semana',
    lockedAriaLabel: 'El resto de tu paleta en el informe completo',
    lockedHeading: 'El resto de tu paleta',
    lockedMore: (count) => `${count} colores más para usar`,
    lockedNeutrals: (count) => `${count} mejores neutros`,
    lockedAvoid: (count) => `${count} colores con los que tener cuidado`,
    compareAllSeasons: 'Comparar las cuatro estaciones',
    compareAllHref: '#estaciones',
    disclaimer:
      'Esta es una guía práctica para elegir ropa, no una medición exacta. Las pantallas, la iluminación y el maquillaje cambian cómo se ve el color, y no es ninguna evaluación médica. Si un color te hace sentir bien, úsalo.',
  },
  swatches: {
    copyAria: (hex) => `Copiar ${hex}`,
    copied: 'Copiado',
    wearSr: 'Buen color para ti',
    avoidSr: 'Color para usar con cuidado',
  },
  freeCard: {
    canvasKicker: 'MI ESTACIÓN',
    canvasFooter: 'Test de colorimetría gratis desde una foto',
    previewAria: (seasonName) => `Vista previa de tu tarjeta de colores ${seasonName}`,
    heading: (count) => `Guarda tus ${count} colores como imagen`,
    description: 'Una imagen vertical para tu teléfono con tu estación y tus seis mejores tonos, útil al ir de compras.',
    making: 'Creando la imagen…',
    downloadPng: 'Descargar PNG',
    error: 'No se pudo guardar la imagen en este momento. Inténtalo de nuevo.',
    note: 'Gratis. El informe completo incluye una tarjeta HD con toda tu paleta.',
  },
  teaser: {
    subtypeKicker: 'Tu subtipo',
    subtypeHeading: (seasonName) => `Eres ${seasonName}. Descubre cuál de los 3 subtipos de ${seasonName} encaja contigo.`,
    subtypeLede:
      'El sistema de 12 estaciones divide cada estación en tres. Tu lectura ya apunta a uno de ellos: el informe completo lo identifica y te da sus diez tonos.',
    subtypeListAria: (seasonName) => `Los tres subtipos de ${seasonName}`,
    lockedSr: 'Bloqueado',
    lookbookKicker: 'Lookbook con IA',
    lookbookHeading: 'Mírate con tus colores antes de comprar',
    lookbookDescription:
      'Envía una foto y recibe cuatro imágenes usando prendas de tu paleta: una prenda de punto, una camisa, un abrigo y una bufanda.',
    lookbookBeforeAlt: 'Ejemplo: una mujer con camiseta mostaza, antes',
    lookbookBeforeCaption: 'Tu foto',
    lookbookLooks: [
      { label: 'Prenda de punto', color: 'Rosa empolvado', alt: 'La misma persona con una prenda de punto rosa empolvado' },
      { label: 'Camisa de trabajo', color: 'Azul pizarra', alt: 'La misma persona con una camisa azul pizarra' },
      { label: 'Abrigo', color: 'Azul grisáceo', alt: 'La misma persona con un abrigo azul grisáceo' },
      { label: 'Bufanda', color: 'Lavanda', alt: 'La misma persona con una bufanda lavanda' },
    ],
    lookbookNote: 'Ejemplo generado para un perfil Verano Suave. El tuyo se crea con tu foto y tu paleta.',
    extrasHeading: 'Todo lo que incluye el informe completo',
    extras: [
      {
        title: 'Un lookbook con IA de ti',
        detail: 'Cuatro imágenes con prendas en tus colores, hechas a partir de una foto que tú elijas.',
      },
      {
        title: 'Tu subtipo entre los doce',
        detail: 'Qué variante de tu estación te corresponde, con sus diez tonos propios.',
      },
      {
        title: 'Tu paleta completa',
        detail: 'Cuatro colores más, cuatro neutros y cinco para evitar, con nombre y código.',
      },
      {
        title: 'Guía de compras',
        detail: 'Metales, blancos, mezclilla, labiales, estampados y tono de cabello explicados con claridad.',
      },
      {
        title: 'Tus tres mediciones',
        detail: 'Cálido/frío, claro/profundo y contraste con puntuación y ranking de las cuatro estaciones.',
      },
      {
        title: 'Tarjeta de paleta en HD',
        detail: 'Todos tus colores en una sola imagen vertical u horizontal, más versión imprimible.',
      },
    ],
    openingCheckout: 'Abriendo el pago…',
    unlockCta: (price) => `Desbloquear mi informe completo — ${price}`,
    priceNote: (price) => `Pago único de ${price}. Sin suscripción ni cuenta.`,
    englishReportNote: 'Nota: el informe completo, el lookbook y los correos del recibo están en inglés.',
  },
  upgradeButton: {
    continueCheckout: 'Continuar al pago',
    getColorsFirst: 'Obtén tus colores primero',
    freeFirstNote: 'El informe se genera a partir de tu resultado gratuito. Toma alrededor de un minuto.',
    openingCheckout: 'Abriendo el pago…',
    getFullReport: 'Obtener el informe completo',
    checkoutError: 'No pudimos abrir el pago ahora mismo. Inténtalo de nuevo en un momento.',
    onePaymentNote: 'Pago único. El enlace a tu informe llega por correo y funciona en cualquier dispositivo.',
    checking: 'Comprobando…',
    notOpenYet: 'Aún no disponible',
    errorNote: 'No pudimos comprobar el plan ahora. El test gratuito sigue funcionando con normalidad.',
    checkingNote: 'Comprobando si el plan de pago está disponible.',
    closedNote: 'El plan de pago aún no está abierto. Todo lo gratuito sigue siendo gratis.',
    tryAgain: 'Intentar de nuevo',
  },
  undertones: {
    warm: 'Cálido (dorado)',
    cool: 'Frío (rosado o azulado)',
    neutral: 'Neutro (equilibrado)',
  },
  seasons: {
    spring: {
      name: 'Primavera',
      tagline: 'Cálida y luminosa',
      description:
        'Los colores Primavera son cálidos, frescos y luminosos, con matiz dorado o durazno y sin aspecto apagado. Cerca de estos tonos la piel suele verse descansada y uniforme.',
      tips: [
        'Elige blanco cálido o marfil en lugar de blanco óptico.',
        'Para prendas oscuras, prueba azul marino suave o marrón cálido en vez de negro.',
      ],
      wearNames: [
        'Coral',
        'Durazno',
        'Amarillo dorado',
        'Verde manzana',
        'Turquesa cálido',
        'Azul agua',
        'Rosa salmón',
        'Bígaro',
        'Rojo amapola',
        'Musgo claro',
      ],
    },
    summer: {
      name: 'Verano',
      tagline: 'Fría y suave',
      description:
        'Los colores Verano son fríos y delicados, ligeramente empolvados y nunca estridentes. Se mantienen en intensidades claras o medias y armonizan el rostro con suavidad.',
      tips: [
        'Elige blanco suave en lugar de blanco óptico muy intenso.',
        'El azul marino y el gris carbón funcionan mejor que el negro puro cerca del rostro.',
      ],
      wearNames: [
        'Azul empolvado',
        'Rosa suave',
        'Lavanda',
        'Rosa empolvado',
        'Verde salvia',
        'Azul pizarra',
        'Malva',
        'Verde espuma',
        'Ciruela suave',
        'Azul bígaro',
      ],
    },
    autumn: {
      name: 'Otoño',
      tagline: 'Cálida y profunda',
      description:
        'Los colores Otoño son cálidos, ricos y terrosos, como hojas y especias. Tienen base dorada, pero más profundidad y menos brillo que la Primavera.',
      tips: [
        'El crema y el hueso favorecen mucho más tu rostro que el blanco puro.',
        'El marrón chocolate o el verde oliva oscuro sustituyen muy bien al negro.',
      ],
      wearNames: [
        'Terracota',
        'Óxido',
        'Mostaza',
        'Verde oliva',
        'Verde bosque',
        'Verde azulado oscuro',
        'Calabaza',
        'Musgo',
        'Rojo ladrillo',
        'Berenjena cálido',
      ],
    },
    winter: {
      name: 'Invierno',
      tagline: 'Fría y nítida',
      description:
        'Los colores Invierno son fríos, limpios y de alto contraste: muy profundos o muy gélidos, siempre puros y nunca apagados.',
      tips: [
        'El blanco puro y el negro intenso funcionan muy bien justo junto al rostro.',
        'Un solo color vibrante con un neutro suele bastar para un conjunto equilibrado.',
      ],
      wearNames: [
        'Rojo puro',
        'Azul rey',
        'Esmeralda',
        'Fucsia',
        'Zafiro',
        'Rosa hielo',
        'Azul hielo',
        'Violeta profundo',
        'Verde pino',
        'Magenta',
      ],
    },
  },
  subtypes: {
    'light-spring': 'Primavera Clara',
    'warm-spring': 'Primavera Cálida',
    'bright-spring': 'Primavera Brillante',
    'light-summer': 'Verano Claro',
    'cool-summer': 'Verano Frío',
    'soft-summer': 'Verano Suave',
    'soft-autumn': 'Otoño Suave',
    'warm-autumn': 'Otoño Cálido',
    'deep-autumn': 'Otoño Profundo',
    'deep-winter': 'Invierno Profundo',
    'cool-winter': 'Invierno Frío',
    'bright-winter': 'Invierno Brillante',
  },
};
