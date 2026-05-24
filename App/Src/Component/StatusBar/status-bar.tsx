/* File : status-bar.tsx
 * Description : Status bar component
 * Author URI : https://evoqins.com
 * Integrations : NA
 * Version : v1.1
 */
import React, { FC } from 'react';
import { StatusBar, Platform } from 'react-native';
import { COLORS } from '../../../Theme';
import { useIsFocused } from '@react-navigation/native';
import { View } from 'react-native';

type StatusBarProps = {
  type?: number; // 1 = light bg, 2 = primary, else dark
};

const Statusbar: FC<StatusBarProps> = ({ type = 3 }) => {
  const isFocused = useIsFocused();

  if (!isFocused) return null;

  const barStyle = type === 1 ? 'dark-content' : 'light-content';
  const backgroundColor =
    type === 1 ? COLORS.WHITE : type === 2 ? COLORS.PRIMARY : COLORS.DARK_PURPLE;

  return (
    <>
      <StatusBar translucent backgroundColor="transparent" barStyle={barStyle} />

      {Platform.OS === 'android' && (
        <View
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            height: StatusBar.currentHeight,
            backgroundColor,
            zIndex: 1000,
          }}
        />
      )}
    </>
  );
};

export default Statusbar;
