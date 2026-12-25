/** Where a reading sits on each axis, −100 to 100. */
export interface ResultMetrics {
  /** Negative is cool, positive is warm. */
  warm: number;
  /** Negative is deep, positive is light. */
  light: number;
  /** Negative is soft, positive is clear. */
  clear: number;
  /** Photo readings, in the units the analysis uses. */
  hueAngle?: number;
  ita?: number;
  contrast?: number;
  coverage?: number;
  /** Quiz points, before they are turned into the axes above. */
  points?: { warm: number; light: number; clear: number };
}

const clamp = (value: number, min = -100, max = 100) => Math.min(max, Math.max(min, value));
const round = (value: number) => Math.round(value);

/**
 * A reading that lands exactly on a boundary has to fall the same way here as
 * it did when the season was decided, or the report would argue with its own
 * headline. `side` is the direction that boundary belongs to.
 */
const nudge = (value: number, side: 1 | -1) => (value === 0 ? side : value);

/**
 * Quiz points are small integers, so each axis is divided by the score a
 * decisive set of answers reaches rather than by the theoretical maximum — a
 * visitor who answers every warm question warm should read as fully warm, not
 * as four fifths of the way there.
 */
export function metricsFromQuiz(points: { warm: number; light: number; clear: number }): ResultMetrics {
  return {
    warm: round(clamp((points.warm / 8) * 100)),
    // An even split on depth counts as light and on clarity as soft, which is
    // how the quiz itself reads those two answers.
    light: nudge(round(clamp((points.light / 4) * 100)), 1),
    clear: nudge(round(clamp((points.clear / 4) * 100)), -1),
    points,
  };
}

/**
 * The photo axes are the same thresholds the analysis already uses, expressed
 * as a distance from the middle of each band instead of a yes/no: 55° is the
 * midpoint of the undertone bands, 28 the light/deep boundary of the typology
 * angle, 45 the clear/soft contrast boundary.
 */
export function metricsFromPhoto(reading: {
  hueAngle: number;
  ita: number;
  contrast: number;
  coverage?: number;
}): ResultMetrics {
  return {
    warm: round(clamp(((reading.hueAngle - 55) / 15) * 100)),
    // Both photo boundaries are inclusive: 28 counts as light, 45 as clear.
    light: nudge(round(clamp(((reading.ita - 28) / 25) * 100)), 1),
    clear: nudge(round(clamp(((reading.contrast - 45) / 25) * 100)), 1),
    hueAngle: Math.round(reading.hueAngle * 10) / 10,
    ita: Math.round(reading.ita * 10) / 10,
    contrast: Math.round(reading.contrast * 10) / 10,
    coverage: reading.coverage,
  };
}
