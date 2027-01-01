import type { AnalysisFailure } from '../analysis-error';
import type { FileProblem } from '../image-input';
import type { SeasonId, Undertone } from '../seasons-data';

export type Locale = 'en' | 'de' | 'it' | 'fr' | 'es' | 'pl' | 'pt' | 'nl' | 'sv';

export interface LocaleMeta {
  locale: Locale;
  path: string;
  ogLocale: string;
  nativeName: string;
}

export interface LocalizedSeason {
  name: string;
  tagline: string;
  description: string;
  tips: [string, string];
  /** Matches `SEASONS[id].wear` by index (10 shades). */
  wearNames: string[];
}

export interface LocaleStrings {
  layout: {
    skipToMain: string;
    menuLabel: string;
    mainNavLabel: string;
    breadcrumbLabel: string;
    languagesLabel: string;
    footerAbout: string;
    footerDisclaimer: string;
    nav?: { href: string; label: string }[];
    footerLinksHeading?: string;
    footerLinks?: { href: string; label: string }[];
  };
  tabs: {
    ariaLabel: string;
    photoTab: string;
    quizTab: string;
  };
  analyzer: {
    stages: string[];
    samples: Record<string, string>;
    chosenPhotoLabel: string;
    genericError: string;
    analysisFailure: Record<AnalysisFailure, string>;
    fileProblem: Record<FileProblem, string>;
    resultAriaLabel: string;
    restartLabel: string;
    uploadButton: string;
    samplesTitle: string;
    preferQuizPrefix: string;
    preferQuizLink: string;
    /** Shown only in a browser where a full report was bought. */
    openSavedReport: string;
  };
  photoTips: {
    triggerButton: string;
    heading: string;
    intro: string;
    gotIt: string;
    tips: { title: string; detail: string; caption?: string }[];
  };
  quiz: {
    stages: string[];
    chooseOneWarning: string;
    resultAriaLabel: string;
    restartLabel: string;
    questionProgress: (current: number, total: number) => string;
    showColors: string;
    nextQuestion: string;
    goBack: string;
    startOver: string;
    questions: Record<string, { question: string; help?: string; options: Record<string, string> }>;
  };
  result: {
    defaultRestartLabel: string;
    sourceBarPhoto: string;
    sourceBarQuiz: string;
    factUndertone: string;
    factBasedOn: string;
    basedOnPhoto: string;
    basedOnQuiz: string;
    factConfidence: string;
    confidence: {
      photoHigh: string;
      photoMid: string;
      photoLow: string;
      quizHigh: string;
      quizMid: string;
      quizLow: string;
    };
    swatchesTitle: (count: number, seasonName: string) => string;
    swatchesDescription: string;
    tipsHeading: string;
    lockedAriaLabel: string;
    lockedHeading: string;
    lockedMore: (count: number) => string;
    lockedNeutrals: (count: number) => string;
    lockedAvoid: (count: number) => string;
    compareAllSeasons: string;
    compareAllHref: string;
    disclaimer: string;
  };
  swatches: {
    copyAria: (hex: string) => string;
    copied: string;
    wearSr: string;
    avoidSr: string;
  };
  freeCard: {
    canvasKicker: string;
    canvasFooter: string;
    previewAria: (seasonName: string) => string;
    heading: (count: number) => string;
    description: string;
    making: string;
    downloadPng: string;
    error: string;
    note: string;
  };
  teaser: {
    subtypeKicker: string;
    subtypeHeading: (seasonName: string) => string;
    subtypeLede: string;
    subtypeListAria: (seasonName: string) => string;
    lockedSr: string;
    lookbookKicker: string;
    lookbookHeading: string;
    lookbookDescription: string;
    lookbookBeforeAlt: string;
    lookbookBeforeCaption: string;
    lookbookLooks: { label: string; color: string; alt: string }[];
    lookbookNote: string;
    extrasHeading: string;
    extras: { title: string; detail: string }[];
    openingCheckout: string;
    unlockCta: (price: string) => string;
    priceNote: (price: string) => string;
    englishReportNote: string | null;
  };
  upgradeButton: {
    continueCheckout: string;
    getColorsFirst: string;
    freeFirstNote: string;
    openingCheckout: string;
    getFullReport: string;
    checkoutError: string;
    onePaymentNote: string;
    checking: string;
    notOpenYet: string;
    errorNote: string;
    checkingNote: string;
    closedNote: string;
    tryAgain: string;
  };
  undertones: Record<Undertone, string>;
  seasons: Record<SeasonId, LocalizedSeason>;
  subtypes: Record<string, string>;
}
