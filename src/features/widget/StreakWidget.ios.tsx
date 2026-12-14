import { Spacer, Text, VStack } from '@expo/ui/swift-ui';
import { containerBackground, font, foregroundStyle, frame, widgetURL } from '@expo/ui/swift-ui/modifiers';
import { createWidget } from 'expo-widgets';
import type { StreakProps } from './StreakWidget';

// Runs outside the app: it can use only its props and Expo UI, so the colours are written inside.
const StreakWidget = (props: StreakProps) => {
  'widget';
  return (
    <VStack alignment="leading" modifiers={[frame({ maxWidth: Infinity, maxHeight: Infinity, alignment: 'leading' }), containerBackground('#6C5CE7', 'widget'), widgetURL('linglo://')]}>
      <Text modifiers={[font({ size: 34 })]}>{props.done ? '🔥' : '🦉'}</Text>
      <Spacer />
      <Text modifiers={[font({ weight: 'bold', size: 22 }), foregroundStyle('#FFFFFF')]}>{props.streak}</Text>
      <Text modifiers={[font({ size: 13 }), foregroundStyle('#E6E2FF')]}>{props.note}</Text>
    </VStack>
  );
};
export default createWidget('StreakWidget', StreakWidget, { streak: 'Linglo', note: '', done: false });
