import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { View } from 'react-native';
import { dayKey } from '@/lib/streak';
import { useProgress } from '@/stores/progress';
import { useTheme } from '@/theme';
import { IconButton } from './Button';
import { T } from './T';
import { Row } from './ui';

/** Month view of active (filled) and frozen (snowflake) days. */
export function StreakCalendar() {
  const { t, i18n } = useTranslation();
  const { c } = useTheme();
  const days = useProgress((s) => s.days);
  const [offset, setOffset] = useState(0);
  const now = new Date();
  const first = new Date(now.getFullYear(), now.getMonth() + offset, 1);
  const count = new Date(first.getFullYear(), first.getMonth() + 1, 0).getDate();
  const lead = (first.getDay() + 6) % 7; // weeks start on Monday
  const cells = [...Array<null>(lead).fill(null), ...Array.from({ length: count }, (_, i) => i + 1)];
  const weekday = (i: number) => new Date(2024, 0, 1 + i).toLocaleDateString(i18n.language, { weekday: 'narrow' });
  return (
    <View style={{ gap: 6 }}>
      <Row style={{ justifyContent: 'space-between' }}>
        <IconButton icon="chevron-back" label={t('Previous month')} onPress={() => setOffset(offset - 1)} />
        <T v="h3">{first.toLocaleDateString(i18n.language, { month: 'long', year: 'numeric' })}</T>
        <IconButton icon="chevron-forward" label={t('Next month')} onPress={() => setOffset(Math.min(0, offset + 1))} />
      </Row>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap' }}>
        {Array.from({ length: 7 }, (_, i) => <View key={i} style={{ width: `${100 / 7}%`, alignItems: 'center' }}><T v="small" color="inkSoft">{weekday(i)}</T></View>)}
        {cells.map((n, i) => {
          if (n === null) return <View key={i} style={{ width: `${100 / 7}%` }} />;
          const key = dayKey(new Date(first.getFullYear(), first.getMonth(), n));
          const d = days[key];
          const on = !!d?.xp;
          return (
            <View key={i} style={{ width: `${100 / 7}%`, alignItems: 'center', paddingVertical: 3 }}>
              <View accessible accessibilityLabel={`${n}${on ? `, ${t('practised')}` : d?.frozen ? `, ${t('streak freeze')}` : ''}`} style={{ width: 34, height: 34, borderRadius: 17, alignItems: 'center', justifyContent: 'center', backgroundColor: on ? c.warning : d?.frozen ? c.primarySoft : 'transparent', borderWidth: key === dayKey() ? 2 : 0, borderColor: c.primary }}>
                <T v="label" maxFontSizeMultiplier={1} style={{ color: on ? '#3A2600' : c.ink }}>{d?.frozen ? '❄️' : n}</T>
              </View>
            </View>
          );
        })}
      </View>
    </View>
  );
}
