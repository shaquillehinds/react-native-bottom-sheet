import type { KeyboardMetrics } from 'react-native';

/**
 * How far the keyboard reaches up from the bottom edge of the screen, which is
 * where the sheet rests.
 *
 * On Android `height` leaves out the navigation bar, so a sheet moved by it stays
 * behind the keyboard by the height of that bar. `screenY` is the keyboard's real
 * top edge.
 */
export function getKeyboardOverlap(
  keyboard: Pick<KeyboardMetrics, 'height' | 'screenY'>,
  screenHeight: number,
  isAndroid?: boolean
) {
  // A floating keyboard reports no height because it doesn't cover the bottom.
  if (!isAndroid || keyboard.height <= 0) return keyboard.height;
  return Math.max(keyboard.height, screenHeight - keyboard.screenY);
}
