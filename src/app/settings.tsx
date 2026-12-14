import { useRouter } from 'expo-router';
import { useEffect, useState, type ReactNode } from 'react';
import { useTranslation } from 'react-i18next';
import { Linking, View } from 'react-native';
import { Button, IconButton } from '@/components/Button';
import { T } from '@/components/T';
import { Card, Chip, ProgressBar, Row, Screen, ToggleRow, Wrap } from '@/components/ui';
import { explainLanguages, languageById, languages, startLanguage } from '@/data';
import { uiLanguages } from '@/i18n';
import { voicesFor } from '@/lib/voices';
import { leave } from '@/lib/nav';
import { shareFile } from '@/lib/shareFile';
import { deleteAccount, exportData } from '@/services/account';
import { serverUrl, useUser } from '@/services/api';
import { audio } from '@/services/audio';
import { cloudVoices } from '@/services/cloudVoice';
import { enableNotifications, rescheduleReminders } from '@/services/notifications';
import { manageUrl, PURCHASES_ENABLED, restorePlus, useFullAccess } from '@/services/purchases';
import { tts } from '@/services/tts';
import { REMINDER_TIMES, useSettings, type TutorLevel } from '@/stores/settings';

const Section = ({ title, children }: { title: string; children: ReactNode }) => <View style={{ gap: 8 }}><T v="h3" color="primaryText">{title}</T><Card style={{ gap: 10 }}>{children}</Card></View>;
const Pick = ({ title, options, value, onPick }: { title: string; options: { id: string; label: string }[]; value: string; onPick: (id: string) => void }) => <View style={{ gap: 8 }}><T v="h3">{title}</T><Wrap>{options.map((o) => <Chip key={o.id} label={o.label} selected={o.id === value} onPress={() => onPick(o.id)} />)}</Wrap></View>;

export default function Settings() {
  const { t } = useTranslation();
  const router = useRouter();
  const s = useSettings();
  const isPlus = useFullAccess();
  const [voices, setVoices] = useState<{ id: string; label: string }[]>([]);
  const [pack, setPack] = useState<number | null>(null);
  const [note, setNote] = useState('');
  const [restored, setRestored] = useState('');
  const [confirm, setConfirm] = useState(false);
  const [failed, setFailed] = useState(false);
  const user = useUser((x) => x.user);
  const lang = languageById(s.targetLang);
  const { locale } = lang;
  const { targetLang } = s;
  useEffect(() => {
    let on = true;
    void Promise.all([cloudVoices(targetLang), tts.voices()]).then(([cloud, device]) => {
      if (!on) return;
      setVoices([
        ...cloud.map((v) => ({ id: v.id, label: `${v.gender === 'female' ? t('Female') : t('Male')} · ${v.locale.replace('cmn-', 'zh-').replace('ar-XA', 'ar')}` })),
        ...voicesFor(device, locale).slice(0, cloud.length ? 3 : 6).map((v) => ({ id: v.id, label: v.name })),
      ]);
    });
    return () => { on = false; };
  }, [targetLang, locale, t]);

  const notify = async (v: boolean) => {
    const ok = v && (await enableNotifications());
    s.set({ notifications: ok });
    setNote(v && !ok ? t('Notifications are turned off for Linglo in your device settings.') : '');
    void rescheduleReminders();
  };
  const download = async () => {
    if (!isPlus) { router.push('/paywall'); return; }
    setPack(0);
    const n = await audio.downloadPack(s.targetLang, (d, total) => setPack(d / total));
    setPack(null);
    setNote(n === null ? t('Audio can\'t be downloaded here. Offline, Linglo uses your device\'s voice.') : t('{{n}} clips saved for offline use.', { n }));
  };

  return (
    <Screen edges={['top', 'bottom']}>
      <Row><IconButton icon="chevron-back" label={t('Back')} onPress={() => leave(router, '/profile')} /><T v="title">{t('Settings')}</T></Row>
      {!!note && <Card><T accessibilityLiveRegion="polite">{note}</T></Card>}

      <Section title={t('Languages')}>
        <Pick title={t('I\'m learning')} value={s.targetLang} options={languages.map((l) => ({ id: l.id, label: `${l.flag} ${t(l.name)}` }))} onPick={(id) => s.set(startLanguage(id, s.nativeLang))} />
        <Pick title={t('Explain in')} value={s.nativeLang} options={explainLanguages(s.targetLang).map((l) => ({ id: l.id, label: `${l.flag} ${l.name}` }))} onPick={(nativeLang) => s.set({ nativeLang })} />
        <Pick title={t('Tutor level')} value={s.tutorLevel} options={[{ id: 'beginner', label: t('Beginner') }, { id: 'intermediate', label: t('Intermediate') }, { id: 'advanced', label: t('Advanced') }]} onPick={(v) => s.set({ tutorLevel: v as TutorLevel })} />
        <Pick title={t('App language')} value={s.uiLang} options={uiLanguages.map((l) => ({ id: l.id, label: l.name }))} onPick={(uiLang) => s.set({ uiLang })} />
        <ToggleRow title={t('I can read the alphabet')} subtitle={t('Starts you at Day 2')} value={s.knowsKana} onChange={(knowsKana) => s.set({ knowsKana })} />
      </Section>

      <Section title={t('Reading')}>
        {['ja', 'zh', 'ko', 'ar'].includes(s.targetLang) && <ToggleRow title={s.targetLang === 'ja' ? t('Show furigana') : t('Show pronunciation')} value={s.showReading} onChange={(showReading) => s.set({ showReading })} />}
        {s.targetLang === 'ja' && <ToggleRow title={t('Show romaji')} value={s.showRomaji} onChange={(showRomaji) => s.set({ showRomaji })} />}
        <ToggleRow title={t('Hide translations until tapped')} value={s.hideTranslations} onChange={(hideTranslations) => s.set({ hideTranslations })} />
      </Section>

      <Section title={t('Sound')}>
        <ToggleRow title={t('Autoplay audio')} value={s.autoplay} onChange={(autoplay) => s.set({ autoplay })} />
        <ToggleRow title={t('Always play slowly')} value={s.slowAudio} onChange={(slowAudio) => s.set({ slowAudio })} />
        <ToggleRow title={t('Play in silent mode')} value={s.playInSilentMode} onChange={(playInSilentMode) => s.set({ playInSilentMode })} />
        <ToggleRow title={t('Sound effects')} value={s.sfx} onChange={(sfx) => s.set({ sfx })} />
        <ToggleRow title={t('Haptics')} value={s.haptics} onChange={(haptics) => s.set({ haptics })} />
        <Pick title={t('Voice speed')} value={String(s.voiceRate)} options={['0.8', '1', '1.2'].map((id) => ({ id, label: `${id}×` }))} onPick={(v) => s.set({ voiceRate: Number(v) })} />
        {voices.length > 1 && <Pick title={t('Voice')} value={s.voiceIds?.[s.targetLang] ?? ''} options={[{ id: '', label: t('Default') }, ...voices]} onPick={(v) => { s.set({ voiceIds: { ...s.voiceIds, [s.targetLang]: v } }); void audio.play({ text: lang.nativeName, lang: s.targetLang }); }} />}
        {pack === null ? <Button small kind="secondary" icon="cloud-download-outline" title={t('Download audio for offline')} onPress={() => void download()} /> : <ProgressBar value={pack} label={t('Downloading')} />}
      </Section>

      <Section title={t('Goals and reminders')}>
        <Pick title={t('Daily goal')} value={String(s.goalMinutes)} options={['5', '10', '20'].map((id) => ({ id, label: t('{{n}} min', { n: id }) }))} onPick={(v) => s.set({ goalMinutes: Number(v) })} />
        <ToggleRow title={t('Reminders')} value={s.notifications} onChange={(v) => void notify(v)} />
        {s.notifications && <>
          <Pick title={t('Practice reminder')} value={s.reminderTime} options={REMINDER_TIMES.map((id) => ({ id, label: id }))} onPick={(reminderTime) => { s.set({ reminderTime }); void rescheduleReminders(); }} />
          <Pick title={t('Streak alert')} value={s.streakRiskTime} options={['20:00', '21:00', '22:00'].map((id) => ({ id, label: id }))} onPick={(streakRiskTime) => { s.set({ streakRiskTime }); void rescheduleReminders(); }} />
        </>}
      </Section>

      <Section title={t('Appearance')}>
        <Pick title={t('Theme')} value={s.theme} options={[{ id: 'system', label: t('System') }, { id: 'light', label: t('Light mode') }, { id: 'dark', label: t('Dark mode') }]} onPick={(v) => s.set({ theme: v as typeof s.theme })} />
      </Section>

      {PURCHASES_ENABLED && <Section title={t('Subscription')}>
        <T>{isPlus ? t('You have Linglo Plus') : t('You\'re on the free plan')}</T>
        {isPlus ? <Button small kind="secondary" title={t('Manage subscription')} onPress={() => void Linking.openURL(manageUrl)} /> : <Button small title={t('Get Linglo Plus')} onPress={() => router.push('/paywall')} />}
        <Button small kind="ghost" title={t('Restore purchases')} onPress={() => void restorePlus().then((ok) => setRestored(ok ? t('Subscription restored.') : t('No active subscription was found for this store account.')))} />
        {!!restored && <T color="inkSoft" center>{restored}</T>}
      </Section>}

      <Section title={t('Account')}>
        <T>{user ? user.email || t('Signed in with Apple') : t('Your progress is saved on this device.')}</T>
        <Button small kind="secondary" icon="person-outline" title={user ? t('Manage account') : t('Sign in')} onPress={() => router.push(user ? '/account' : '/auth')} />
      </Section>

      <Section title={t('Your data')}>
        {!!serverUrl && <Button small kind="secondary" icon="shield-checkmark-outline" title={t('Privacy policy')} onPress={() => void Linking.openURL(`${serverUrl}/privacy`)} />}
        <Button small kind="secondary" icon="download-outline" title={t('Export my data')} onPress={() => void shareFile('linglo-export.json', exportData())} />
        {!confirm ? <Button small kind="ghost" title={t('Delete account and data')} onPress={() => setConfirm(true)} /> : (
          <View style={{ gap: 10 }}>
            <T color="dangerText">{PURCHASES_ENABLED ? t('This erases your progress, words and chat for good. It does not cancel a store subscription.') : t('This erases your progress, words and chat for good.')}</T>
            <Button small kind="accent" title={t('Delete everything')} onPress={() => void deleteAccount().then(() => router.replace('/onboarding'), () => setFailed(true))} />
            {failed && <T color="dangerText">{t('Your account couldn\'t be deleted because the server can\'t be reached. Nothing was erased.')}</T>}
            <Button small kind="secondary" title={t('Keep my data')} onPress={() => setConfirm(false)} />
          </View>
        )}
      </Section>
      <T v="small" color="inkFaint" center>{t('Stroke data: KanjiVG © Ulrich Apel, CC BY-SA 3.0')}</T>
    </Screen>
  );
}
