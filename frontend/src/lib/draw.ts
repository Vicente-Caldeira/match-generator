// Pitch dimensions in meters
export const PITCH_WIDTH = 105;
export const PITCH_HEIGHT = 68;
export const PITCH_HALF_WIDTH = PITCH_WIDTH / 2;
export const PITCH_HALF_HEIGHT = PITCH_HEIGHT / 2;

// SVG viewport dimensions
export const SVG_WIDTH = 1050;
export const SVG_HEIGHT = 680;

/**
 * Convert pitch coordinates (meters, origin at center) to SVG coordinates
 * Pitch: x ∈ [-52.5, 52.5], y ∈ [-34, 34]
 * SVG: x ∈ [0, 1050], y ∈ [0, 680]
 */
export function metersToSVG(x: number, y: number): { x: number; y: number } {
  return {
    x: (x + PITCH_HALF_WIDTH) * (SVG_WIDTH / PITCH_WIDTH),
    y: (PITCH_HALF_HEIGHT - y) * (SVG_HEIGHT / PITCH_HEIGHT), // Flip y-axis
  };
}

/**
 * Convert SVG coordinates back to pitch meters
 */
export function svgToMeters(svgX: number, svgY: number): { x: number; y: number } {
  return {
    x: (svgX / SVG_WIDTH) * PITCH_WIDTH - PITCH_HALF_WIDTH,
    y: PITCH_HALF_HEIGHT - (svgY / SVG_HEIGHT) * PITCH_HEIGHT,
  };
}

/**
 * Scale velocity vector from m/s to SVG units for visualization
 */
export function scaleVelocity(vx: number, vy: number, scaleFactor = 20): { vx: number; vy: number } {
  return {
    vx: vx * scaleFactor * (SVG_WIDTH / PITCH_WIDTH),
    vy: -vy * scaleFactor * (SVG_HEIGHT / PITCH_HEIGHT), // Flip y for SVG
  };
}

/**
 * Convert orientation angle (degrees, 0 = facing +x) to SVG rotation
 */
export function orientationToSVG(degrees: number): number {
  // In SVG, 0 degrees is right (+x), and rotation is clockwise
  // In our system, 0 degrees is also right (+x), so we just need to handle the flip
  return -degrees; // Negative because SVG y-axis is flipped
}
