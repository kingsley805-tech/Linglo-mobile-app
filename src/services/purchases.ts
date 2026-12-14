/** Linglo Plus. Uses RevenueCat when a key and the native module are present, otherwise a local mock for development. */
import { NativeModules, Platform } from 'react-native';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import { kvStorage } from './kv';

/**
 * The app is currently free for everyone: no store is contacted, nothing can be bought, and every feature is open.
 * Set this to true to bring subscriptions back; everything below and the paywall screen still work.
 */
export const PURCHASES_ENABLED: boolean = false;

export type Plan = 'monthly' | 'yearly';
const ENTITLEMENT = 'plus';
const key = Platform.select({ ios: process.env.EXPO_PUBLIC_REVENUECAT_IOS_KEY, android: process.env.EXPO_PUBLIC_REVENUECAT_ANDROID_KEY });
export const mockPurchases = !key || !NativeModules.RNPurchases;

const sdk = () => (require('react-native-purchases') as typeof import('react-native-purchases')).default;

interface PlusState { isPlus: boolean; prices: Record<Plan, string>; perMonth: string | null }
export const usePlus = create<PlusState>()(
  persist((): PlusState => ({ isPlus: false, prices: { monthly: '$9.99', yearly: '$59.99' }, perMonth: '$5.00' }), {
    name: 'plus',
    storage: createJSONStorage(() => kvStorage),
    partialize: (s) => ({ isPlus: s.isPlus }) as PlusState,
  }),
);

/** Whether the learner may use everything. Screens ask this rather than looking at the subscription. */
export const useFullAccess = () => { const { isPlus } = usePlus(); return !PURCHASES_ENABLED || isPlus; };

const apply = (info: { entitlements: { active: Record<string, unknown> } }) => {
  const isPlus = ENTITLEMENT in info.entitlements.active;
  usePlus.setState({ isPlus });
  return isPlus;
};

export async function initPurchases() {
  if (!PURCHASES_ENABLED || mockPurchases) return;
  const P = sdk();
  P.configure({ apiKey: key! });
  P.addCustomerInfoUpdateListener(apply);
  try {
    const { current } = await P.getOfferings();
    if (current?.monthly && current.annual) {
      usePlus.setState({
        prices: { monthly: current.monthly.product.priceString, yearly: current.annual.product.priceString },
        perMonth: current.annual.product.pricePerMonthString ?? null,
      });
    }
    apply(await P.getCustomerInfo());
  } catch {
    // Offline at launch: keep the last known entitlement.
  }
}

export type PurchaseResult = 'ok' | 'cancelled' | 'error';
export async function buyPlus(plan: Plan): Promise<PurchaseResult> {
  if (!PURCHASES_ENABLED) return 'error';
  if (mockPurchases) {
    usePlus.setState({ isPlus: true });
    return 'ok';
  }
  try {
    const { current } = await sdk().getOfferings();
    const pkg = plan === 'yearly' ? current?.annual : current?.monthly;
    if (!pkg) return 'error';
    return apply((await sdk().purchasePackage(pkg)).customerInfo) ? 'ok' : 'error';
  } catch (e) {
    return (e as { userCancelled?: boolean }).userCancelled ? 'cancelled' : 'error';
  }
}

/** True when an active subscription was found. */
export async function restorePlus(): Promise<boolean> {
  if (!PURCHASES_ENABLED) return false;
  if (mockPurchases) return usePlus.getState().isPlus;
  try {
    return apply(await sdk().restorePurchases());
  } catch {
    return false;
  }
}

export const manageUrl = Platform.select({ ios: 'https://apps.apple.com/account/subscriptions', default: 'https://play.google.com/store/account/subscriptions' });
