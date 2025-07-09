/* File : status-bar.tsx
 * Description : Status bar component
 * Author URI : https://evoqins.com
 * Integrations : NA
 * Version : v1.1
 */

import React, { FC } from 'react';
import { StatusBar } from 'react-native';
import { COLORS } from '../../../Theme';

type StatusBarProps = {
  type?: number;
};

const Statusbar: FC<StatusBarProps> = ({ type }) => {
  return (
    <StatusBar
      barStyle={type == 1 ? 'dark-content' : 'light-content'}
      translucent
      backgroundColor={type === 1 ? COLORS.WHITE : COLORS.PRIMARY}
    />
  );
};

export default Statusbar;
