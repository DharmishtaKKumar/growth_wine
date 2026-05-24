/*
 *   File : navbar.tsx
 *   Author URI : https://evoqins.com
 *   Description : navbar component
 *   Integrations : null
 *   Version : v1.1
 */

import React, { useRef } from 'react';
import { View, TouchableOpacity } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import Icon from '../../../Assets/icon';

//manual import
import { COLORS, Styles } from '../../../Theme';
import { scaleWidth } from '../../../Helper/responsive';
import { Text } from 'react-native';

// Define custom tab data object
type CustomNavProp = {
  type: number;
  title: string;
  navigationEnabled?: boolean;
  paddingBottom: boolean;
  onPress: () => void;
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

  // useRef variable
  const backButtonRef = useRef(false);

  // handing go back
  const _goBack = () => {
    if (props.navigationEnabled == true) {
      if (props?.onPress) {
        props.onPress();
      } else {
        navigation.goBack();
      }
    }
  };
  return (
    <View style={[Styles.rowCenter, !props.paddingBottom && Styles.paddingBottom16]}>
      {props.navigationEnabled == true && (
        <View style={[Styles.marginRight16]}>
          <TouchableOpacity
            activeOpacity={0.8}
            onPress={_goBack}
            hitSlop={{ top: 10, left: 10, right: 10, bottom: 10 }}
            disabled={backButtonRef.current}
            style={[]}
          >
            <Icon
              name={'back-arrow'}
              size={scaleWidth(20)}
              color={props.type != 1 ? COLORS.WHITE : COLORS.PURE_BLACK}
            />
          </TouchableOpacity>
        </View>
      )}

      {props.title && (
        <Text
          style={[
            Styles.poppinsMedium,
            Styles.fontSize16,
            Styles.lineHeight24,
            props.type != 1 ? Styles.colorWhite : Styles.colorPureBlack,
            //   Styles.textAlignCenter,
          ]}
          numberOfLines={1}
        >
          {props.title}
        </Text>
      )}
    </View>
  );
};
export default CustomNavBar;
