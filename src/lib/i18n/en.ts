import { ANALYSIS_FAILURE_MESSAGE } from '../analysis-error';
import { FILE_PROBLEM_MESSAGE } from '../image-input';
import { QUIZ_QUESTIONS } from '../quiz';
import { REPORT_EXTRAS } from '../report-extras';
import { SEASONS, UNDERTONE_LABEL } from '../seasons-data';
import { SUBTYPES } from '../subtypes';
import type { LocaleStrings } from './types';

const quizQuestionsEn: LocaleStrings['quiz']['questions'] = Object.fromEntries(
  QUIZ_QUESTIONS.map((q) => [
    q.id,
    {
      question: q.question,
      help: q.help,
      options: Object.fromEntries(q.options.map((o) => [o.id, o.label])),
    },
  ]),
);

const subtypesEn: Record<string, string> = Object.fromEntries(SUBTYPES.map((s) => [s.id, s.name]));

export const en: LocaleStrings = {
  layout: {
    skipToMain: 'Skip to the main content',
    menuLabel: 'Menu',
    mainNavLabel: 'Main',
    breadcrumbLabel: 'Breadcrumb',
    languagesLabel: 'Languages',
    footerAbout:
      'A free color guide for choosing clothes you feel good in. Everything runs in your browser and the reading never uploads your photo.',
    footerDisclaimer:
      'This site gives style suggestions only. It is not a professional consultation and not a health or medical assessment.',
  },
  tabs: {
    ariaLabel: 'Choose how to take the test',
    photoTab: 'From a photo',
    quizTab: '7-question quiz',
  },
  analyzer: {
    stages: [
      'Opening your photo on this device',
      'Finding the skin, hair and eyes',
      'Measuring undertone, depth and contrast',
      'Comparing the reading with the four seasons',
      'Building your palette',
    ],
    samples: {
      '/samples/light-warm.jpg': 'Light skin, warm tone',
      '/samples/light-cool.jpg': 'Light skin, cool tone',
      '/samples/golden-warm.jpg': 'Golden skin, warm tone',
      '/samples/deep-cool.jpg': 'Deep skin, cool tone',
    },
    chosenPhotoLabel: 'The photo you chose',
    genericError: 'Something went wrong while reading the photo. Please try again.',
    analysisFailure: ANALYSIS_FAILURE_MESSAGE,
    fileProblem: FILE_PROBLEM_MESSAGE,
    resultAriaLabel: 'Your color result',
    restartLabel: 'Try another photo',
    uploadButton: 'Upload a photo',
    samplesTitle: 'No photo to hand? Try one of these photos:',
    preferQuizPrefix: 'Prefer not to use a photo?',
    preferQuizLink: 'Answer seven short questions instead.',
    openSavedReport: 'Open your full report',
  },
  photoTips: {
    triggerButton: 'What makes a good photo?',
    heading: 'What makes a good photo',
    intro:
      'Any file works — the reading is what changes. These six things move the result more than anything else you can do.',
    gotIt: 'Got it',
    tips: [
      {
        title: 'Daylight, not a lamp',
        detail:
          'Stand near a window in the middle of the day. A bulb adds its own color to your skin, and that is exactly what the reading measures.',
      },
      {
        title: 'What a warm bulb does',
        detail:
          'The same face under an indoor bulb. Everything shifts golden, so a cool coloring reads as warm. If the photo looks like this, take another by a window.',
        caption: 'Not this',
      },
      {
        title: 'A plain wall behind you',
        detail: 'A bare wall in white, gray or any single color. A busy room bounces color back onto your skin.',
      },
      {
        title: 'Face filling the frame',
        detail:
          'Head and shoulders, close enough that your face takes up most of the picture. A full-length shot gives too few pixels of skin.',
      },
      {
        title: 'Eyes and hairline visible',
        detail: 'No sunglasses, no hat, hair off your face. Your eyes and hair carry the contrast half of the reading.',
      },
      {
        title: 'No filters, light make-up',
        detail:
          'Beauty filters and heavy foundation replace the very thing being measured. A plain camera photo, bare face if you can.',
      },
    ],
  },
  quiz: {
    stages: [
      'Adding up your answers',
      'Reading warm against cool',
      'Placing depth and contrast',
      'Choosing the season those three point to',
      'Building your palette',
    ],
    chooseOneWarning: 'Please choose one answer before you continue.',
    resultAriaLabel: 'Your color result',
    restartLabel: 'Take the quiz again',
    questionProgress: (current, total) => `Question ${current} of ${total}`,
    showColors: 'Show my colors',
    nextQuestion: 'Next question',
    goBack: 'Go back',
    startOver: 'Start over',
    questions: quizQuestionsEn,
  },
  result: {
    defaultRestartLabel: 'Start over',
    sourceBarPhoto: 'read from your photo',
    sourceBarQuiz: 'from your quiz answers',
    factUndertone: 'Possible undertone',
    factBasedOn: 'Based on',
    basedOnPhoto: 'The photo you chose',
    basedOnQuiz: 'Your quiz answers',
    factConfidence: 'How sure is this',
    confidence: {
      photoHigh: 'The light and the skin tone in the photo agreed: one direction.',
      photoMid: 'The light and the skin tone in the photo leaned one way, but not strongly.',
      photoLow:
        'This was a close call — the light and skin tone in the photo did not settle it, so the seasons next door are worth trying too.',
      quizHigh: 'The answers pointed clearly in one direction.',
      quizMid: 'The answers leaned one way, but not strongly.',
      quizLow: 'This was a close call — the other seasons next door are worth trying too.',
    },
    swatchesTitle: (count, seasonName) => `Your ${count} best colors: ${seasonName}`,
    swatchesDescription:
      'These are the colors that usually work best near your face — tops, scarves, glasses and lipstick.',
    tipsHeading: 'Two things to try this week',
    lockedAriaLabel: 'The rest of your palette, in the full report',
    lockedHeading: 'The rest of your palette',
    lockedMore: (count) => `${count} more colors to wear`,
    lockedNeutrals: (count) => `${count} best neutrals`,
    lockedAvoid: (count) => `${count} colors to be careful with`,
    compareAllSeasons: 'Compare all four seasons',
    compareAllHref: '/color-seasons/',
    disclaimer:
      'This is a guide for choosing clothes, not a measurement. Screens, lighting and make-up all change how color looks, and it is not any kind of health or medical assessment. If a color makes you feel good, wear it.',
  },
  swatches: {
    copyAria: (hex) => `Copy ${hex}`,
    copied: 'Copied',
    wearSr: 'Good color for you',
    avoidSr: 'Color to use carefully',
  },
  freeCard: {
    canvasKicker: 'MY COLOR SEASON',
    canvasFooter: 'Free color analysis from one photo',
    previewAria: (seasonName) => `Preview of your ${seasonName} color picture`,
    heading: (count) => `Save your ${count} colors as a picture`,
    description: 'A tall picture for your phone with your season and your six best colors, to keep for shopping.',
    making: 'Making the picture…',
    downloadPng: 'Download PNG',
    error: 'The picture could not be saved just now. Please try again.',
    note: 'Free. The full report adds an HD card with your whole palette.',
  },
  teaser: {
    subtypeKicker: 'Your subtype',
    subtypeHeading: (seasonName) => `You're a ${seasonName}. Unlock which of the 3 ${seasonName} subtypes fits you.`,
    subtypeLede:
      'Twelve-season analysis splits every season in three. Your reading already points to one of them — the full report names it and gives it its own ten shades.',
    subtypeListAria: (seasonName) => `The three kinds of ${seasonName.toLowerCase()}`,
    lockedSr: 'Locked',
    lookbookKicker: 'AI lookbook',
    lookbookHeading: 'See yourself in your colors before you buy anything',
    lookbookDescription:
      'Send one photo and get four pictures of you wearing shades from your own palette — a knit, a work shirt, a coat and a scarf.',
    lookbookBeforeAlt: 'Example: a woman in a mustard t-shirt, before',
    lookbookBeforeCaption: 'Your photo',
    lookbookLooks: [
      { label: 'Everyday knit', color: 'Dusty rose', alt: 'The same woman in a dusty rose everyday knit' },
      { label: 'Shirt for work', color: 'Slate blue', alt: 'The same woman in a slate blue shirt for work' },
      { label: 'Coat over a top', color: 'Gray navy', alt: 'The same woman in a gray navy coat over a top' },
      { label: 'Scarf at the neck', color: 'Lavender', alt: 'The same woman in a lavender scarf at the neck' },
    ],
    lookbookNote: 'Example with generated pictures of a soft summer. Yours are made from your own photo and palette.',
    extrasHeading: 'Everything in the full report',
    extras: REPORT_EXTRAS.map(({ title, detail }) => ({ title, detail })),
    openingCheckout: 'Opening checkout…',
    unlockCta: (price) => `Unlock my full report — ${price}`,
    priceNote: (price) => `One payment of ${price}. No subscription, no account.`,
    englishReportNote: null,
  },
  upgradeButton: {
    continueCheckout: 'Continue to checkout',
    getColorsFirst: 'Get your colors first',
    freeFirstNote:
      'The report is made from your own result, so the free one comes first. It takes about a minute.',
    openingCheckout: 'Opening checkout…',
    getFullReport: 'Get the full report',
    checkoutError: 'We could not open checkout just now. Please try again in a moment.',
    onePaymentNote: 'One payment. Your report arrives by email, and the link in it works on any device.',
    checking: 'Checking…',
    notOpenYet: 'Not open yet',
    errorNote: 'We could not check the plan just now. The free color report works as usual.',
    checkingNote: 'Checking whether the paid plan is open.',
    closedNote: 'The paid plan is not open yet. Everything on the free plan stays free.',
    tryAgain: 'Try again',
  },
  undertones: UNDERTONE_LABEL,
  seasons: {
    spring: {
      name: SEASONS.spring.name,
      tagline: SEASONS.spring.tagline,
      description: SEASONS.spring.description,
      tips: [SEASONS.spring.tips[0]!, SEASONS.spring.tips[1]!],
      wearNames: SEASONS.spring.wear.map((s) => s.name),
    },
    summer: {
      name: SEASONS.summer.name,
      tagline: SEASONS.summer.tagline,
      description: SEASONS.summer.description,
      tips: [SEASONS.summer.tips[0]!, SEASONS.summer.tips[1]!],
      wearNames: SEASONS.summer.wear.map((s) => s.name),
    },
    autumn: {
      name: SEASONS.autumn.name,
      tagline: SEASONS.autumn.tagline,
      description: SEASONS.autumn.description,
      tips: [SEASONS.autumn.tips[0]!, SEASONS.autumn.tips[1]!],
      wearNames: SEASONS.autumn.wear.map((s) => s.name),
    },
    winter: {
      name: SEASONS.winter.name,
      tagline: SEASONS.winter.tagline,
      description: SEASONS.winter.description,
      tips: [SEASONS.winter.tips[0]!, SEASONS.winter.tips[1]!],
      wearNames: SEASONS.winter.wear.map((s) => s.name),
    },
  },
  subtypes: subtypesEn,
};
