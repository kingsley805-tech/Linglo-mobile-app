import { useState, type ReactNode } from 'react';
import { useTranslation } from 'react-i18next';
import { TextInput, View } from 'react-native';
import { fonts, useTheme } from '@/theme';
import { IconButton } from './Button';

/** Message box used by the tutor and role-play. */
export function Composer({ onSend, busy, placeholder, left }: { onSend: (t: string) => void; busy?: boolean; placeholder: string; left?: ReactNode }) {
  const { c } = useTheme();
  const { t } = useTranslation();
  const [text, setText] = useState('');
  const send = () => { const v = text.trim(); if (!v || busy) return; setText(''); onSend(v); };
  return (
    <View style={{ flexDirection: 'row', alignItems: 'flex-end', gap: 4, padding: 10, backgroundColor: c.surface, borderTopWidth: 1, borderColor: c.line }}>
      {left}
      <TextInput value={text} onChangeText={setText} multiline maxLength={1000} placeholder={placeholder} accessibilityLabel={placeholder} placeholderTextColor={c.inkFaint} onSubmitEditing={send} submitBehavior="submit"
        style={{ flex: 1, minHeight: 46, maxHeight: 120, borderRadius: 23, backgroundColor: c.background, color: c.ink, paddingHorizontal: 18, paddingVertical: 12, fontSize: 16, fontFamily: fonts.medium }} />
      <IconButton icon="send" label={t('Send')} onPress={send} color={text.trim() && !busy ? c.primary : c.inkFaint} />
    </View>
  );
}
