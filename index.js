/**
 * @format
 */
/* eslint-disable spellcheck/spell-checker */

import 'react-native-reanimated';
import { enableScreens } from 'react-native-screens';
import { AppRegistry, Text, TextInput, LogBox } from 'react-native';
import SplashScreen from './App/Src/Container/SplashScreen/splash-screen';
import { name as appName } from './app.json';

enableScreens();

// Force disable font scaling app-wide (React 19 + RN 0.81: Text/TextInput are plain
// function components, so defaultProps and Text.render patches no longer work.
// Instead, intercept the JSX runtime and React.createElement to inject props.)
const ENFORCE = { allowFontScaling: false, maxFontSizeMultiplier: 1 };
const TARGETS = new Set([Text, TextInput]);

function patchJsxRuntime(mod, names) {
  for (const name of names) {
    const orig = mod[name];
    if (typeof orig !== 'function') {
      continue;
    }
    mod[name] = function (type, props, ...rest) {
      if (TARGETS.has(type)) {
        props = { ...ENFORCE, ...props };
      }
      return orig.call(this, type, props, ...rest);
    };
  }
}

// eslint-disable-next-line @typescript-eslint/no-require-imports
patchJsxRuntime(require('react/jsx-runtime'), ['jsx', 'jsxs']);
try {
  // eslint-disable-next-line @typescript-eslint/no-require-imports
  patchJsxRuntime(require('react/jsx-dev-runtime'), ['jsxDEV']);
} catch {
  // jsx-dev-runtime may not be present in release builds
}

// eslint-disable-next-line @typescript-eslint/no-require-imports
const React = require('react');
const _createElement = React.createElement;
React.createElement = function (type, props, ...children) {
  if (TARGETS.has(type)) {
    props = { ...ENFORCE, ...props };
  }
  return _createElement.call(this, type, props, ...children);
};

LogBox.ignoreAllLogs();

AppRegistry.registerComponent(appName, () => SplashScreen);
