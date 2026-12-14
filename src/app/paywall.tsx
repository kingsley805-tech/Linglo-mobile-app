import { Redirect, useRouter } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { View } from 'react-native';
import { IconButton } from '@/components/Button';
import { Paywall } from '@/components/Paywall';
import { Screen } from '@/components/ui';
import { PURCHASES_ENABLED } from '@/services/purchases';
import { leave } from '@/lib/nav';

export default function PaywallScreen() {
  const router = useRouter();
  const { t } = useTranslation();
  if (!PURCHASES_ENABLED) return <Redirect href="/" />;
  const close = () => leave(router, '/');
  return <Screen edges={['top', 'bottom']}><View style={{ alignItems: 'flex-end', marginBottom: -8 }}><IconButton icon="close" label={t('Close')} onPress={close} /></View><Paywall onClose={close} /></Screen>;
}
