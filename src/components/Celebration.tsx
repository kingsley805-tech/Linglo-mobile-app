import LottieView from 'lottie-react-native';
import { useReducedMotion } from 'react-native-reanimated';

/** Star-burst shown behind the lesson summary. */
export function Celebration({ size = 180 }: { size?: number }) {
  const reduced = useReducedMotion();
  return <LottieView source={require('@assets/lottie/burst.json')} autoPlay={!reduced} loop={false} progress={reduced ? 0.5 : undefined} style={{ width: size, height: size }} />;
}
