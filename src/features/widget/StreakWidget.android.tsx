import { Column, Text } from '@expo/ui/jetpack-compose';
import { background, cornerRadius, fillMaxSize, paddingAll } from '@expo/ui/jetpack-compose/modifiers';
import { createWidget } from 'expo-widgets';
import type { StreakProps } from './StreakWidget';

// Runs outside the app: it can use only its props and Expo UI, so the colours are written inside.
const StreakWidget = (props: StreakProps) => {
  'widget';
  return (
    <Column verticalArrangement="center" modifiers={[fillMaxSize(), background('#6C5CE7'), cornerRadius(24), paddingAll(16)]}>
      <Text color="#FFFFFF" style={{ fontSize: 28 }}>{props.done ? '🔥' : '🦉'}</Text>
      <Text color="#FFFFFF" style={{ fontSize: 22, fontWeight: 'bold' }}>{props.streak}</Text>
      <Text color="#E6E2FF" style={{ fontSize: 13 }}>{props.note}</Text>
    </Column>
  );
};
export default createWidget('StreakWidget', StreakWidget, { streak: 'Linglo', note: '', done: false });
