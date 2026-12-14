// Adds to app.json what depends on settings in .env, so no client ID is written into the repository.
// Google sign-in on Android needs nothing here: Google recognises the app by its package name and signing key.
// iPhones need the iOS client's reversed ID as a URL scheme, so the plugin is added only once that client exists.
module.exports = ({ config }) => {
  const ios = process.env.EXPO_PUBLIC_GOOGLE_IOS_CLIENT_ID;
  if (!ios) return config;
  const iosUrlScheme = `com.googleusercontent.apps.${ios.replace(/\.apps\.googleusercontent\.com$/, '')}`;
  return { ...config, plugins: [...(config.plugins ?? []), ['@react-native-google-signin/google-signin', { iosUrlScheme }]] };
};
