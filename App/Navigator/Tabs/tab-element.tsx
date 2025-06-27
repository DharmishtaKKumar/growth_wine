/*
 *   File : tab-element.tsx
 *   Author URI : https://evoqins.com
 *   Description : bottom tab bar element
 *   Integrations : Null
 *   Version : v1.1
 */

import React from 'react';
import { View, Text } from 'react-native';
import { scaleWidth } from '../../Helper/responsive';

// Define tab element props data object
type TabElementProps = {
  index: number;
  isFocused: boolean;
};

const title = ['Baskets', 'Goals', 'Home', 'Blogs', 'Portfolio'];

export default function TabElement(props: TabElementProps): React.JSX.Element {
  return (
    <View
      style={{
        flex: 1,
        height: scaleWidth(46),
        width: scaleWidth(72),
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <Text>{title[props.index]}</Text>
    </View>
  );
}
