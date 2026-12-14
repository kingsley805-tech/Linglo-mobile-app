import { useRouter } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { T } from '@/components/T';
import { OptionRow, Screen } from '@/components/ui';
import { getCourse, getDialogue, pickL10n } from '@/data';
import { scenarios } from '@/features/tutor/context';
import { useProgress } from '@/stores/progress';
import { useSettings } from '@/stores/settings';

/** Every conversation in one place: the course's own, then open role-play with the tutor. */
export default function Dialogues() {
  const { t } = useTranslation();
  const router = useRouter();
  const { targetLang, nativeLang } = useSettings();
  const lessons = useProgress((s) => s.lessons);
  const talks = getCourse(targetLang).units.flatMap((u) => u.lessons.flatMap((l) => {
    const d = l.dialogue ? getDialogue(l.dialogue) : undefined;
    return d ? [{ d, l, day: u.day }] : [];
  }));
  return (
    <Screen>
      <T v="title" accessibilityRole="header">{t('Dialogues')}</T>
      <T v="h3" color="primaryText">{t('In your course')}</T>
      {talks.map(({ d, l, day }) => <OptionRow key={l.id} icon={lessons[l.id] ? '✅' : '💬'} title={pickL10n(d.title, nativeLang)} subtitle={t('Day {{n}}', { n: day })} onPress={() => router.push(`/lesson/${l.id}`)} />)}
      <T v="h3" color="primaryText">{t('Open role-play')}</T>
      {scenarios.map((s) => <OptionRow key={s.id} icon={s.icon} title={t(s.title)} subtitle={t(s.goal)} onPress={() => router.push(`/conversation/${s.id}`)} />)}
    </Screen>
  );
}
