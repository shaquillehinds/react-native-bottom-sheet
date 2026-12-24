import { useLayoutEffect, useRef } from 'react';
import { BackHandler, Platform } from 'react-native';

type UseAndroidBackButtonProps = {
  /**
   * Whether to listen at all. When false the press goes to the app.
   */
  enabled: boolean;
  onBackPress: () => void;
};

/**
 * Takes the Android back press while the calling component is mounted, so it
 * doesn't navigate or close the app.
 *
 * Android calls the newest listener first. That closes stacked sheets one at a
 * time, from the top. Subscribing in a layout effect puts this listener before
 * any that the sheet's content adds in `useEffect`, so the content can still
 * handle the press itself.
 */
export function useAndroidBackButton(props: UseAndroidBackButtonProps) {
  const { enabled, onBackPress } = props;
  const onBackPressRef = useRef(onBackPress);

  useLayoutEffect(() => {
    onBackPressRef.current = onBackPress;
  });

  useLayoutEffect(() => {
    if (Platform.OS !== 'android' || !enabled) return;
    const subscription = BackHandler.addEventListener(
      'hardwareBackPress',
      () => {
        onBackPressRef.current();
        return true;
      }
    );
    return () => subscription.remove();
  }, [enabled]);
}
