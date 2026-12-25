/** Apart from analyze-image, so the page can name a failure without loading the analysis. */
export type AnalysisFailure = 'decode' | 'canvas' | 'no-face';

export class AnalysisError extends Error {
  constructor(readonly kind: AnalysisFailure) {
    super(kind);
    this.name = 'AnalysisError';
  }
}

export const ANALYSIS_FAILURE_MESSAGE: Record<AnalysisFailure, string> = {
  decode:
    'This browser could not open that photo. Most files work; the usual exception is an iPhone HEIC opened on a browser that cannot read it. Sending the photo to yourself, or taking a screenshot of it, converts it.',
  canvas: 'Your browser would not let us read the photo. Please try another browser or use the quiz instead.',
  'no-face':
    'We could not find enough skin in that photo. Try a photo of your face in daylight, filling most of the picture, without sunglasses or a strong filter.',
};
