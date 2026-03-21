export const SNAP_TOLERANCE_RATIO = 0.175;

/**
 * Checks if a puzzle piece is close enough to its target position to snap into place.
 */
export function canSnap(currentX: number, currentY: number, targetX: number, targetY: number, pieceWidth: number, pieceHeight: number): boolean {
  // Use the larger dimension for tolerance
  const maxTolerance = Math.max(pieceWidth, pieceHeight) * SNAP_TOLERANCE_RATIO;
  
  const dx = currentX - targetX;
  const dy = currentY - targetY;
  const distance = Math.sqrt(dx * dx + dy * dy);
  
  return distance <= maxTolerance;
}
