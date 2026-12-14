/** Where the session is kept: the device keychain on phones, browser storage on web (token.web.ts). */
import * as SecureStore from 'expo-secure-store';

// The app's first name: renaming this would lose everyone's saved data.
const KEY = 'langify.session';
export const readToken = () => SecureStore.getItemAsync(KEY).catch(() => null);
export const writeToken = (value: string | null) => (value ? SecureStore.setItemAsync(KEY, value) : SecureStore.deleteItemAsync(KEY)).catch(() => {});
