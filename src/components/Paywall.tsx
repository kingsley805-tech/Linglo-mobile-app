import { Ionicons } from '@expo/vector-icons';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Linking, Pressable, View } from 'react-native';
import { buyPlus, manageUrl, mockPurchases, restorePlus, usePlus, type Plan } from '@/services/purchases';
import { sfx } from '@/services/audio';
import { haptic } from '@/services/haptics';
import { useTheme } from '@/theme';
import { Button } from './Button';
import { T } from './T';
import { Card, HeroCard, Row } from './ui';

export function Paywall({ onClose }: { onClose: () => void }) {
  const { t } = useTranslation();
  const { c } = useTheme();
  const { isPlus, prices, perMonth } = usePlus();
  const [plan, setPlan] = useState<Plan>('yearly');
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState('');
  const benefits = [['map', t('Every day of the course, plus new ones as they arrive')], ['chatbubble-ellipses', t('Unlimited messages with your AI tutor')], ['mic', t('Speaking practice with pronunciation scores')], ['cloud-download', t('Offline audio packs')]] as const;
  const plans: { id: Plan; title: string; price: string; note?: string; badge?: string }[] = [
    { id: 'yearly', title: t('Yearly'), price: t('{{price}} / year', { price: prices.yearly }), note: perMonth ? t('About {{price}} a month', { price: perMonth }) : undefined, badge: t('Best value') },
    { id: 'monthly', title: t('Monthly'), price: t('{{price}} / month', { price: prices.monthly }) },
  ];
  const buy = async () => {
    setBusy(true);
    setMessage('');
    const r = await buyPlus(plan);
    setBusy(false);
    if (r === 'ok') { haptic.success(); sfx('levelup'); onClose(); } else if (r === 'error') setMessage(t('The purchase didn\'t go through. You haven\'t been charged.'));
  };
  const restore = async () => {
    setBusy(true);
    const ok = await restorePlus();
    setBusy(false);
    if (ok) onClose(); else setMessage(t('No active subscription was found for this store account.'));
  };
  if (isPlus) return <Card style={{ gap: 12, alignItems: 'center' }}><T style={{ fontSize: 44, lineHeight: 56 }}>✨</T><T v="h2" center>{t('You have Linglo Plus')}</T><Button title={t('Manage subscription')} kind="secondary" onPress={() => void Linking.openURL(manageUrl)} /></Card>;
  return (
    <>
      <HeroCard style={{ gap: 8, alignItems: 'center', paddingVertical: 28 }}><T style={{ fontSize: 52, lineHeight: 66 }}>✨</T><T v="title" center style={{ color: '#fff' }}>Linglo Plus</T><T center style={{ color: '#fff' }}>{t('Go further, and say it out loud.')}</T></HeroCard>
      <Card style={{ gap: 14 }}>{benefits.map(([icon, label]) => <Row key={icon}><Ionicons name={icon} size={22} color={c.primaryText} /><T style={{ flex: 1 }}>{label}</T></Row>)}</Card>
      <View accessibilityRole="radiogroup" style={{ gap: 12 }}>
        {plans.map((p) => {
          const on = plan === p.id;
          return (
            <Pressable key={p.id} accessibilityRole="radio" accessibilityLabel={`${p.title}, ${p.price}`} accessibilityState={{ selected: on }} onPress={() => { haptic.select(); setPlan(p.id); }}
              style={{ borderRadius: 20, borderWidth: 2, borderColor: on ? c.primary : c.line, backgroundColor: on ? c.primarySoft : c.surface, padding: 18, flexDirection: 'row', alignItems: 'center', gap: 12 }}>
              <Ionicons name={on ? 'radio-button-on' : 'radio-button-off'} size={24} color={on ? c.primaryText : c.inkFaint} />
              <View style={{ flex: 1 }}><T v="h3">{p.title}</T>{!!p.note && <T v="small" color="inkSoft">{p.note}</T>}</View>
              <View style={{ alignItems: 'flex-end', gap: 4 }}>{!!p.badge && <View style={{ backgroundColor: c.warning, borderRadius: 99, paddingHorizontal: 10, paddingVertical: 2 }}><T v="label" style={{ color: '#3A2600' }}>{p.badge}</T></View>}<T v="h3">{p.price}</T></View>
            </Pressable>
          );
        })}
      </View>
      {!!message && <T color="dangerText" center accessibilityLiveRegion="polite">{message}</T>}
      <Button title={t('Start Linglo Plus')} loading={busy} onPress={() => void buy()} />
      <Button title={t('Not now')} kind="ghost" onPress={onClose} />
      <T v="small" color="inkSoft" center>{t('Renews automatically until cancelled. Cancel any time in your store account, at least 24 hours before renewal.')}</T>
      <Button small title={t('Restore purchases')} kind="ghost" onPress={() => void restore()} />
      {mockPurchases && <T v="small" color="inkFaint" center>{t('Test mode: no payment is taken.')}</T>}
    </>
  );
}
