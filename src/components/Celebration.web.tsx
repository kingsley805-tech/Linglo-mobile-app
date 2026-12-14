import { View } from 'react-native';

/** Lottie's web player is a separate dependency; on web the confetti carries the moment. */
export const Celebration = ({ size = 180 }: { size?: number }) => <View style={{ width: size, height: size }} />;
