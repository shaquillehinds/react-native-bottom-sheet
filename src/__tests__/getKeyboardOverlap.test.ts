import { getKeyboardOverlap } from '../BottomSheet/controller/getKeyboardOverlap';

// Android values were logged on Android 16, edge-to-edge, on a 1080x2424 screen.
const screenHeight = 923.4285714285714;
const keyboardTop = 587.047607421875;
const fullKeyboard = screenHeight - keyboardTop;

describe('getKeyboardOverlap', () => {
  it.each([
    ['gesture navigation (24dp bar)', 312.3809509277344, 24],
    ['3-button navigation (48dp bar)', 288.3809509277344, 48],
  ])('adds the navigation bar on Android: %s', (_, height, bar) => {
    const overlap = getKeyboardOverlap(
      { height, screenY: keyboardTop },
      screenHeight,
      true
    );
    expect(overlap).toBeCloseTo(fullKeyboard, 3);
    expect(overlap - height).toBeCloseTo(bar, 1);
  });

  it('never moves the sheet less than the reported height', () => {
    expect(getKeyboardOverlap({ height: 300, screenY: 700 }, 900, true)).toBe(
      300
    );
  });

  it.each([0, -24])(
    'does not lift the sheet for a floating keyboard (height %s)',
    (height) => {
      expect(getKeyboardOverlap({ height, screenY: 899 }, 923, true)).toBe(
        height
      );
    }
  );

  it('uses the reported height on iOS', () => {
    expect(getKeyboardOverlap({ height: 336, screenY: 516 }, 852, false)).toBe(
      336
    );
    expect(getKeyboardOverlap({ height: 336, screenY: 400 }, 852, false)).toBe(
      336
    );
  });
});
