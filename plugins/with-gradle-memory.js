// Keeps the Android release build inside the memory of an EAS build machine (15.6 GB).
// EAS gives Gradle 4 GB. By default the Kotlin compiler starts a second process of the same size, and the
// C++ compiles of the native libraries (Skia above all) run on every core at once; together that is more than
// the machine has, and the build is killed. So Kotlin compiles inside Gradle, and Gradle runs one task at a time.
// Native code is built only for ARM, which every Android phone uses; x86 is only for emulators and a few Intel Chromebooks.
const { withGradleProperties } = require('expo/config-plugins');

const SETTINGS = {
  'kotlin.compiler.execution.strategy': 'in-process',
  'org.gradle.workers.max': '1',
  reactNativeArchitectures: 'armeabi-v7a,arm64-v8a',
};

module.exports = function withGradleMemory(config) {
  return withGradleProperties(config, (c) => {
    for (const [key, value] of Object.entries(SETTINGS)) {
      c.modResults = c.modResults.filter((item) => !(item.type === 'property' && item.key === key));
      c.modResults.push({ type: 'property', key, value });
    }
    return c;
  });
};
