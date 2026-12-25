/**
 * Pure parallax math helpers mirroring the smooth frame-relative travel curve
 * used across architectural scroll showcases.
 */

export function clamp01(value: number): number {
  if (!Number.isFinite(value)) return 0;
  return Math.max(0, Math.min(1, value));
}

/**
 * Computes normalized 0 -> 1 visibility progress as an element crosses the viewport:
 * 0 when its top enters from the bottom edge, 1 when its bottom leaves the top edge.
 */
export function computeViewportProgress(
  rectTop: number,
  rectHeight: number,
  viewportHeight: number
): number {
  const span = viewportHeight + Math.max(0, rectHeight);
  if (span <= 0) return 0;
  return clamp01((viewportHeight - rectTop) / span);
}

/**
 * Maps normalized progress [0..1] to a centered vertical parallax offset in pixels.
 * When reducedMotion is true, returns 0 so frames stay statically centered.
 */
export function computeParallaxOffset(
  progress: number,
  travelPx: number,
  reducedMotion = false
): number {
  if (reducedMotion || !Number.isFinite(travelPx) || travelPx === 0) {
    return 0;
  }
  const p = clamp01(progress);
  return (0.5 - p) * travelPx;
}

/**
 * Computes the extra percent overscan needed inside an overflow-hidden frame
 * so a parallax image never reveals empty edges at maximum travel.
 */
export function computeOverscanScale(shiftPercent: number, baseScale = 1.02): number {
  const safeShift = Math.max(0, Math.abs(shiftPercent));
  const required = 1 + (safeShift * 2) / 100;
  return Math.max(baseScale, Number(required.toFixed(3)));
}
