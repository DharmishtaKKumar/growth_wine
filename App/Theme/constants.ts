/*
 *   File : constants.tsx
 *   Author URI : https://evoqins.com
 *   Description : constants file
 *   Integrations : null
 *   Version : v1.1
 */

import { Dimensions } from 'react-native';

const { height, width } = Dimensions.get('window');

export default {
  // basic dimension
  Width: width,
  Height: height,

  forceInset: { top: 'always', bottom: 'never' },
  lowHitSlop: { left: 5, right: 5, top: 5, bottom: 5 },
  normalHitSlop: { left: 10, right: 10, top: 10, bottom: 10 },
  Width328: width * (328 / 360),
  Width318: width * (318 / 360),
  Fonts: {
    regular: 'Poppins-Regular',
    medium: 'Poppins-Medium',
    semiBold: 'Poppins-SemiBold',
    bold: 'Poppins-Bold',
  },
};
