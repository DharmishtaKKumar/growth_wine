/**
 * @format
 */

import 'react-native-reanimated';
import { AppRegistry } from 'react-native';
import SplashScreen from './App/Src/Container/SplashScreen/splash-screen';
import { name as appName } from './app.json';

AppRegistry.registerComponent(appName, () => SplashScreen);
