import type { LocaleStrings } from './types';

export const pt: LocaleStrings = {
  layout: {
    skipToMain: 'Pular para o conteúdo principal',
    menuLabel: 'Menu',
    mainNavLabel: 'Navegação principal',
    breadcrumbLabel: 'Navegação estrutural',
    languagesLabel: 'Idiomas',
    footerAbout:
      'Teste gratuito de coloração pessoal no navegador para descobrir as cores que valorizam o seu rosto. A análise da foto acontece localmente no seu aparelho — sua imagem nunca é enviada.',
    footerDisclaimer:
      'Este site oferece apenas sugestões de estilo. Não substitui uma consultoria presencial de coloração pessoal nem constitui orientação médica.',
    nav: [
      { href: '/pt/teste-coloracao-pessoal/', label: 'Teste de coloração' },
      { href: '#estacoes', label: '12 cartelas' },
      { href: '#foto', label: 'Dicas de foto' },
      { href: '#subtom', label: 'Subtom' },
      { href: '#faq', label: 'Perguntas frequentes' },
    ],
    footerLinksHeading: 'Em português',
    footerLinks: [
      { href: '/pt/teste-coloracao-pessoal/', label: 'Teste de coloração pessoal grátis' },
      { href: '/pt/teste-coloracao-pessoal/#estacoes', label: 'As 12 cartelas de cores' },
      { href: '/pt/teste-coloracao-pessoal/#foto', label: 'Como tirar uma boa foto' },
      { href: '/pt/teste-coloracao-pessoal/#subtom', label: 'Como descobrir seu subtom em casa' },
      { href: '/pt/teste-coloracao-pessoal/#faq', label: 'Perguntas frequentes' },
    ],
  },
  tabs: {
    ariaLabel: 'Escolher método do teste',
    photoTab: 'Com uma foto',
    quizTab: 'Quiz de 7 perguntas',
  },
  analyzer: {
    stages: [
      'Abrindo a foto localmente neste aparelho',
      'Identificando pele, cabelo e olhos',
      'Medindo subtom, profundidade e contraste',
      'Comparando com as quatro estações',
      'Montando sua cartela de cores',
    ],
    samples: {
      '/samples/light-warm.jpg': 'Pele clara, tom quente',
      '/samples/light-cool.jpg': 'Pele clara, tom frio',
      '/samples/golden-warm.jpg': 'Pele dourada, tom quente',
      '/samples/deep-cool.jpg': 'Pele escura, tom frio',
    },
    chosenPhotoLabel: 'Sua foto',
    genericError: 'Ocorreu um erro ao ler a foto. Tente novamente.',
    analysisFailure: {
      decode:
        'Seu navegador não conseguiu abrir esta foto. Isso é comum com arquivos HEIC do iPhone: faça um print da foto para convertê-la imediatamente em um formato legível.',
      canvas: 'Seu navegador bloqueou a leitura da foto. Tente outro navegador ou faça o quiz de 7 perguntas.',
      'no-face':
        'Não foi possível detectar pele suficiente nesta foto. Use um retrato na luz do dia, com o rosto bem enquadrado, sem óculos escuros e sem filtros.',
    },
    fileProblem: {
      empty: 'Escolha uma foto primeiro.',
      type: 'Este arquivo não é uma imagem. Selecione uma foto tirada no celular ou na câmera.',
    },
    resultAriaLabel: 'Resultado da sua coloração pessoal',
    restartLabel: 'Testar outra foto',
    uploadButton: 'Escolher foto',
    samplesTitle: 'Sem foto agora? Teste um destes retratos de exemplo:',
    preferQuizPrefix: 'Prefere fazer sem foto?',
    preferQuizLink: 'Responda a sete perguntas rápidas.',
    openSavedReport: 'Abrir seu relatório completo',
  },
  photoTips: {
    triggerButton: 'Como tirar uma boa foto?',
    heading: 'Como tirar uma boa foto',
    intro:
      'A resolução da câmera importa menos do que a iluminação. Estes seis cuidados fazem toda a diferença.',
    gotIt: 'Entendi',
    tips: [
      {
        title: 'Luz natural em vez de lâmpada',
        detail:
          'Fique de frente para uma janela durante o dia, com as luzes internas apagadas. Lâmpadas amareladas tingem a pele de amarelo e distorcem justamente o que o teste mede.',
      },
      {
        title: 'O efeito de uma lâmpada quente',
        detail:
          'O mesmo rosto fica dourado sob luz artificial quente — a ponto de um subtom frio parecer quente. Se a sua foto estiver assim, tire outra perto da janela.',
        caption: 'Evite',
      },
      {
        title: 'Fundo neutro',
        detail: 'Use uma parede branca, cinza ou lisa atrás de você. Paredes de cores fortes refletem na pele.',
      },
      {
        title: 'Rosto bem enquadrado',
        detail:
          'Enquadre cabeça e ombros de perto para que o rosto ocupe a maior parte da foto. Fotos de corpo inteiro deixam poucos pixels de pele.',
      },
      {
        title: 'Olhos e raiz do cabelo visíveis',
        detail: 'Sem óculos escuros, sem chapéu e com o cabelo fora do rosto. Olhos e cabelo entram no cálculo de contraste.',
      },
      {
        title: 'Sem filtros e pouca maquiagem',
        detail:
          'Filtros de beleza e base de alta cobertura escondem o seu tom real. Uma foto natural, sem maquiagem pesada, traz o resultado mais fiel.',
      },
    ],
  },
  quiz: {
    stages: [
      'Avaliando suas respostas',
      'Identificando subtom quente ou frio',
      'Calculando profundidade e contraste',
      'Escolhendo a estação mais próxima',
      'Montando sua cartela de cores',
    ],
    chooseOneWarning: 'Escolha uma resposta antes de continuar.',
    resultAriaLabel: 'Resultado da sua coloração pessoal',
    restartLabel: 'Refazer o quiz',
    questionProgress: (current, total) => `Pergunta ${current} de ${total}`,
    showColors: 'Mostrar minhas cores',
    nextQuestion: 'Próxima pergunta',
    goBack: 'Voltar',
    startOver: 'Recomeçar',
    questions: {
      veins: {
        question: 'Olhe para as veias na parte interna do pulso sob luz natural. Que cor elas parecem ter?',
        help: 'Luz natural perto da janela é muito mais confiável do que luz artificial.',
        options: {
          green: 'Mais esverdeadas ou oliva',
          blue: 'Mais azuladas ou arroxeadas',
          mixed: 'Uma mistura das duas ou difícil de dizer',
        },
      },
      jewellery: {
        question: 'Qual metal deixa sua pele mais iluminada?',
        options: {
          gold: 'Dourado (ouro)',
          silver: 'Prateado (prata)',
          both: 'Os dois ficam igualmente bem',
        },
      },
      shirt: {
        question: 'Segure uma peça branco puro e outra creme perto do rosto. Qual harmoniza melhor?',
        options: {
          cream: 'Creme / off-white',
          white: 'Branco puro',
          either: 'Não noto diferença clara',
        },
      },
      sun: {
        question: 'Como sua pele reage ao sol?',
        options: {
          tans: 'Bronzeia com facilidade e raramente queima',
          'burns-then-tans': 'Fica levemente vermelha no início e depois bronzeia',
          burns: 'Fica vermelha rápido e quase não bronzeia',
        },
      },
      hair: {
        question: 'Qual é a cor natural do seu cabelo? Se ficou grisalho, pense na cor original.',
        options: {
          light: 'Loiro claro ou castanho claro',
          medium: 'Castanho médio, ruivo ou acobreado',
          dark: 'Castanho escuro ou preto',
          grey: 'Hoje está grisalho ou branco — e quero usar essa base',
        },
      },
      eyes: {
        question: 'Qual é a cor dos seus olhos?',
        options: {
          'light-cool': 'Azul claro, cinza ou verde suave',
          warm: 'Avelã, âmbar ou castanho claro',
          bright: 'Azul vivo ou verde intenso',
          dark: 'Castanho escuro ou quase preto',
        },
      },
      contrast: {
        question: 'Qual é a diferença de claro e escuro entre seu cabelo e sua pele no espelho?',
        options: {
          strong: 'Bem marcada: cabelo escuro com pele clara, ou o contrário',
          medium: 'Média',
          soft: 'Suave: pele e cabelo se misturam sem grande contraste',
        },
      },
    },
  },
  result: {
    defaultRestartLabel: 'Recomeçar',
    sourceBarPhoto: 'analisado a partir da sua foto',
    sourceBarQuiz: 'a partir das suas respostas no quiz',
    factUndertone: 'Subtom provável',
    factBasedOn: 'Baseado em',
    basedOnPhoto: 'Sua foto enviada',
    basedOnQuiz: 'Suas respostas do quiz',
    factConfidence: 'Clareza do resultado',
    confidence: {
      photoHigh: 'A luz e o tom da pele na foto apontam claramente para esta estação.',
      photoMid: 'A foto aponta para esta estação, mas com margem moderada.',
      photoLow:
        'Resultado próximo do limite: a luz e o tom deixam margem — vale testar também as estações vizinhas.',
      quizHigh: 'Suas respostas apontam com clareza para esta estação.',
      quizMid: 'Suas respostas tendem a esta estação, com pequena margem.',
      quizLow: 'Resultado próximo da fronteira: vale conferir também as estações vizinhas.',
    },
    swatchesTitle: (count, seasonName) => `Suas ${count} melhores cores: ${seasonName}`,
    swatchesDescription:
      'Estes tons funcionam especialmente bem perto do rosto — em blusas, camisas, lenços, óculos e batom.',
    tipsHeading: 'Dois testes simples para esta semana',
    lockedAriaLabel: 'Restante da sua cartela no relatório completo',
    lockedHeading: 'O restante da sua cartela',
    lockedMore: (count) => `Mais ${count} cores ideais`,
    lockedNeutrals: (count) => `${count} melhores neutros`,
    lockedAvoid: (count) => `${count} cores para evitar`,
    compareAllSeasons: 'Comparar as quatro estações',
    compareAllHref: '#estacoes',
    disclaimer:
      'Este resultado é um guia prático para o seu guarda-roupa, não uma medição exata. Telas, iluminação e maquiagem alteram as cores, e isso não é orientação médica. Se você ama usar uma cor, continue usando.',
  },
  swatches: {
    copyAria: (hex) => `Copiar ${hex}`,
    copied: 'Copiado',
    wearSr: 'Boa cor para você',
    avoidSr: 'Usar com cautela',
  },
  freeCard: {
    canvasKicker: 'MINHA CARTELA DE CORES',
    canvasFooter: 'Teste gratuito de coloração pessoal por foto',
    previewAria: (seasonName) => `Prévia do seu cartão de cores ${seasonName}`,
    heading: (count) => `Salve suas ${count} cores como imagem`,
    description: 'Um cartão compacto para o celular com sua estação e seus seis melhores tons — prático na hora das compras.',
    making: 'Gerando imagem…',
    downloadPng: 'Baixar em PNG',
    error: 'Não foi possível salvar a imagem agora. Tente novamente.',
    note: 'Grátis. O relatório completo inclui ainda um cartão em HD com toda a sua cartela.',
  },
  teaser: {
    subtypeKicker: 'Sua subestação',
    subtypeHeading: (seasonName) => `Você é ${seasonName}. Descubra qual das 3 variantes de ${seasonName} combina com você.`,
    subtypeLede:
      'O método das 12 estações divide cada estação em três cartelas. Sua análise já aponta para uma delas — o relatório completo revela o nome exato e suas dez cores principais.',
    subtypeListAria: (seasonName) => `As três variantes de ${seasonName}`,
    lockedSr: 'Bloqueado',
    lookbookKicker: 'Lookbook com IA',
    lookbookHeading: 'Veja suas cores em você antes de comprar',
    lookbookDescription:
      'Envie uma foto e receba quatro imagens vestindo cores da sua cartela: um tricô, uma camisa, um casaco e um lenço.',
    lookbookBeforeAlt: 'Exemplo: mulher com camiseta mostarda, antes',
    lookbookBeforeCaption: 'Sua foto',
    lookbookLooks: [
      { label: 'Tricô casual', color: 'Rosa queimado', alt: 'A mesma pessoa com um tricô rosa queimado' },
      { label: 'Camisa social', color: 'Azul ardósia', alt: 'A mesma pessoa com uma camisa azul ardósia' },
      { label: 'Casaco', color: 'Azul acinzentado', alt: 'A mesma pessoa com um casaco azul acinzentado' },
      { label: 'Lenço', color: 'Lavanda', alt: 'A mesma pessoa com um lenço lavanda' },
    ],
    lookbookNote: 'Exemplo para Verão Suave. Seu lookbook é gerado a partir da sua própria foto e da sua cartela.',
    extrasHeading: 'Tudo o que vem no relatório completo',
    extras: [
      {
        title: 'Lookbook pessoal com IA',
        detail: 'Quatro imagens com as suas cores, geradas a partir de uma foto escolhida por você.',
      },
      {
        title: 'Sua cartela entre as 12',
        detail: 'A subestação exata da sua família de cores com dez tons selecionados.',
      },
      {
        title: 'Cartela completa',
        detail: 'Mais quatro cores ideais, quatro neutros e cinco tons para evitar — com nomes e códigos hex.',
      },
      {
        title: 'Guia de compras',
        detail: 'Metais, tons de branco, jeans, batons, estampas e cores de cabelo em um só lugar.',
      },
      {
        title: 'Suas três medições',
        detail: 'Quente/frio, claro/profundo e contraste em números, além da pontuação nas quatro estações.',
      },
      {
        title: 'Cartão de cores em HD',
        detail: 'Todas as cores em um cartão vertical ou horizontal, mais versão pronta para imprimir.',
      },
    ],
    openingCheckout: 'Abrindo pagamento…',
    unlockCta: (price) => `Desbloquear relatório completo — ${price}`,
    priceNote: (price) => `Pagamento único de ${price}. Sem assinatura, sem conta.`,
    englishReportNote: 'Aviso: o relatório completo, o lookbook e os e-mails de recibo estão em inglês.',
  },
  upgradeButton: {
    continueCheckout: 'Ir para o pagamento',
    getColorsFirst: 'Descobrir minhas cores primeiro',
    freeFirstNote: 'O relatório usa o seu resultado gratuito como base. Leva cerca de um minuto.',
    openingCheckout: 'Abrindo pagamento…',
    getFullReport: 'Obter relatório completo',
    checkoutError: 'Não foi possível abrir o pagamento agora. Tente novamente em instantes.',
    onePaymentNote: 'Pagamento único. O link do relatório chega por e-mail e abre em qualquer aparelho.',
    checking: 'Verificando…',
    notOpenYet: 'Ainda não disponível',
    errorNote: 'Não foi possível verificar a oferta agora. O teste gratuito continua funcionando normalmente.',
    checkingNote: 'Verificando disponibilidade da oferta.',
    closedNote: 'A oferta paga ainda não está aberta. Todos os recursos gratuitos continuam gratuitos.',
    tryAgain: 'Tentar novamente',
  },
  undertones: {
    warm: 'Quente (dourado)',
    cool: 'Frio (rosado ou azulado)',
    neutral: 'Neutro (equilibrado)',
  },
  seasons: {
    spring: {
      name: 'Primavera',
      tagline: 'Quente e luminosa',
      description:
        'As cores de Primavera são quentes, frescas e vibrantes, com base dourada ou pêssego e sem peso acinzentado. Perto do rosto, iluminam a pele de imediato.',
      tips: [
        'Prefira branco quente ou marfim em vez de branco óptico muito frio.',
        'Como base escura, azul-marinho suave ou marrom quente harmonizam melhor que o preto puro.',
      ],
      wearNames: [
        'Coral',
        'Pêssego',
        'Amarelo dourado',
        'Verde maçã',
        'Turquesa quente',
        'Azul água',
        'Salmão',
        'Azul pervinca',
        'Vermelho papoula',
        'Verde musgo claro',
      ],
    },
    summer: {
      name: 'Verão',
      tagline: 'Frio e suave',
      description:
        'As cores de Verão são frias e suaves, como se tivessem um leve toque acinzentado. São claras a médias e nunca parecem pesadas ou gritantes.',
      tips: [
        'Escolha off-white suave em vez de branco brilhante muito duro.',
        'Azul-marinho e cinza chumbo ficam mais harmônicos perto do rosto do que o preto profundo.',
      ],
      wearNames: [
        'Azul pó',
        'Rosa suave',
        'Lavanda',
        'Rosa queimado',
        'Verde sálvia',
        'Azul ardósia',
        'Malva',
        'Verde água',
        'Ameixa suave',
        'Azul fumaça',
      ],
    },
    autumn: {
      name: 'Outono',
      tagline: 'Quente e profundo',
      description:
        'As cores de Outono são quentes, ricas e terrosas — como folhas secas e especiarias. Têm o mesmo calor dourado da Primavera, mas com mais profundidade e suavidade.',
      tips: [
        'Creme e off-white valorizam muito mais o seu rosto do que o branco puro.',
        'Marrom chocolate ou verde-oliva escuro substituem o preto com facilidade.',
      ],
      wearNames: [
        'Terracota',
        'Ferrugem',
        'Mostarda',
        'Verde-oliva',
        'Verde floresta',
        'Petróleo profundo',
        'Abóbora',
        'Verde musgo',
        'Vermelho tijolo',
        'Berinjela quente',
      ],
    },
    winter: {
      name: 'Inverno',
      tagline: 'Frio e contrastante',
      description:
        'As cores de Inverno são frias, puras e cheias de contraste: ou bem profundas ou bem gélidas, sempre limpas e nunca opacas.',
      tips: [
        'Branco puro e preto profundo funcionam muito bem logo abaixo do rosto.',
        'Uma única cor vibrante combinada com um neutro geralmente já basta.',
      ],
      wearNames: [
        'Vermelho puro',
        'Azul royal',
        'Verde esmeralda',
        'Fúcsia',
        'Azul safira',
        'Rosa gelo',
        'Azul gelo',
        'Roxo profundo',
        'Verde pinheiro',
        'Magenta',
      ],
    },
  },
  subtypes: {
    'light-spring': 'Primavera Clara',
    'warm-spring': 'Primavera Quente',
    'bright-spring': 'Primavera Brilhante',
    'light-summer': 'Verão Claro',
    'cool-summer': 'Verão Frio',
    'soft-summer': 'Verão Suave',
    'soft-autumn': 'Outono Suave',
    'warm-autumn': 'Outono Quente',
    'deep-autumn': 'Outono Escuro',
    'deep-winter': 'Inverno Escuro',
    'cool-winter': 'Inverno Frio',
    'bright-winter': 'Inverno Brilhante',
  },
};
