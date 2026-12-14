import type { Href, useRouter } from 'expo-router';

/** Goes back, or to a sensible home when the screen was opened directly (deep link, web reload). */
export const leave = (router: ReturnType<typeof useRouter>, to: Href) => (router.canGoBack() ? router.back() : router.replace(to));
