/* File : activity-indicator.tsx
 * Description : screen loader file
 * Author URI : https://evoqins.com
 * Integrations : NA
 * Version : v1.1
 */

import React from 'react';
import { View, ActivityIndicator } from 'react-native';

import { COLORS, Styles } from '../../../Theme';

type ActivityIndicatorProps = {
  type: number;
};

const ScreenLoader: React.FC<ActivityIndicatorProps> = (props: ActivityIndicatorProps) => {
  return (
    <View style={[Styles.flexOne, Styles.center]}>
      <ActivityIndicator size={'small'} color={props.type == 1 ? COLORS.WHITE : COLORS.PRIMARY} />
    </View>
  );
};

export default ScreenLoader;
