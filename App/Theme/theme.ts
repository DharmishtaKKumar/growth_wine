/*
 *   File : theme.tsx
 *   Author URI : https://evoqins.com
 *   Description : common file for styles
 *   Integrations : null
 *   Version : v1.1
 */

import { StyleSheet } from 'react-native';

// manual imports
//import CONSTANTS from './constants';
import BASE from './base';

export default StyleSheet.create({
  container: {
    ...BASE.flexOne,
  },
  flexOne: {
    ...BASE.flexOne,
  },
});
