/*
 *   File : tab-element.tsx
 *   Author URI : https://evoqins.com
 *   Description : bottom tab bar element
 *   Integrations : Null
 *   Version : v1.1
 */

import React from 'react';
import { View, Text } from 'react-native';

// Define tab element props data object
type TabElementProps = {
  index: number;
  isFocused: boolean;
};

export default function TabElement(props: TabElementProps): React.JSX.Element {
  console.log('Props', props);
  return (
    <View>
      <Text>test</Text>
    </View>
  );
}
