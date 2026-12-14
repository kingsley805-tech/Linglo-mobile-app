import { Redirect, useRouter } from 'expo-router';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Button, IconButton } from '@/components/Button';
import { T } from '@/components/T';
import { Card, Notice, Row, Screen } from '@/components/ui';
import { leave } from '@/lib/nav';
import { serverEnabled, useUser, type User } from '@/services/api';
import { signOut } from '@/services/signin';
import { syncNow, useSync } from '@/services/sync';
import { useSettings } from '@/stores/settings';

/** See and manage the signed-in account. Anyone else goes to sign in. */
export default function Account() {
  const { t } = useTranslation();
  const router = useRouter();
  const user = useUser((s) => s.user);
  const back = () => leave(router, '/profile');
  return (
    <Screen edges={['top', 'bottom']}>
      <Row><IconButton icon="chevron-back" label={t('Back')} onPress={back} /><T v="title" accessibilityRole="header">{t('Account')}</T></Row>
      {!serverEnabled ? <Notice icon="📱" title={t('Saved on this device')} body={t('Accounts aren\'t connected in this build, so your progress stays on this device.')} action={t('Go back')} onAction={back} />
        : user ? <SignedIn user={user} /> : user === null && <Redirect href="/auth" />}
    </Screen>
  );
}

function SignedIn({ user }: { user: User }) {
  const { t, i18n } = useTranslation();
  const { state, lastAt } = useSync();
  const [leaving, setLeaving] = useState(false);
  return (
    <>
      <Card style={{ gap: 6 }}>
        <T v="h3">{user.name || user.email || t('Signed in with Apple')}</T>
        {!!user.name && !!user.email && <T color="inkSoft">{user.email}</T>}
        <T color="inkSoft" accessibilityLiveRegion="polite">{state === 'busy' ? t('Saving your progress…') : state === 'error' ? t('Couldn\'t reach the server. Your progress is safe on this device.') : lastAt ? t('Progress saved at {{time}}', { time: new Date(lastAt).toLocaleTimeString(i18n.language, { hour: 'numeric', minute: '2-digit' }) }) : t('Your progress is saved to your account.')}</T>
      </Card>
      <Button title={t('Save progress now')} icon="cloud-upload-outline" loading={state === 'busy' && !leaving} onPress={() => void syncNow()} />
      <Button title={t('Sign out')} kind="secondary" loading={leaving} onPress={() => { setLeaving(true); useSettings.getState().set({ guest: false }); void signOut().finally(() => setLeaving(false)); }} />
    </>
  );
}
