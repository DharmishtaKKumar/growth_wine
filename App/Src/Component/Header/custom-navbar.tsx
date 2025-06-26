/*
 *   File : navbar.tsx
 *   Author URI : https://evoqins.com
 *   Description : navbar component
 *   Integrations : null
 *   Version : v1.1
 */

import React from 'react';
import { View, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import Icon from '../../../Assets/icon';

//manual import
import { COLORS, Styles } from '../../../Theme';

// Define custom tab data object
type CustomNavProp = {
  type: number;
  title: string | null;
  rightIcon?: string | null;
  navigationEnabled?: boolean;
};

// Define the parameter types for each screen in the stack
type RootStackParamList = {
  list: undefined;
};

// Define the navigation prop type
type NavigationType = StackNavigationProp<RootStackParamList>;

const CustomNavBar: React.FC<CustomNavProp> = (props: CustomNavProp) => {
  // navigation declarations
  const navigation = useNavigation<NavigationType>();

  // handing go back
  const _goBack = () => {
    if (props.navigationEnabled == true) {
      navigation.goBack();
    }
  };
  return (
    <View style={[Styles.rowSpaceCenter, Styles.paddingVertical16]}>
      <View style={[Styles.row, Styles.alignItemsCenter]}>
        <TouchableOpacity
          activeOpacity={0.7}
          // hitSlop={}
          onPress={() => _goBack()}
        >
          <Icon
            name="back-arrow"
            size={20}
            color={props.type != 1 ? COLORS.WHITE : COLORS.lIGHT_BLACK}
          />
        </TouchableOpacity>
      </View>
    </View>
  );
};
export default CustomNavBar;
