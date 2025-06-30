/*
 *   File : tab-element.tsx
 *   Author URI : https://evoqins.com
 *   Description : bottom tab bar element
 *   Integrations : Null
 *   Version : v1.1
 */

import React from 'react';
import { View, Text, Image } from 'react-native';
import { scaleWidth } from '../../Helper/responsive';
import Icon from '../../Assets/icon';
import { COLORS, Styles } from '../../Theme';
import Images from '../../Assets/Images';

// Define tab element props data object
type TabElementProps = {
  index: number;
  isFocused: boolean;
};

const title = ['Baskets', 'Goals', 'Home', 'Blogs', 'Portfolio'];
const icons = ['basket', 'goals', 'home', 'blogs', 'portfolio-graph'];

export default function TabElement(props: TabElementProps): React.JSX.Element {
  console.log('DATA :: ', icons[props.index]);
  return (
    <View
      style={{
        height: scaleWidth(60),
        width: scaleWidth(72),
        alignItems: 'center',
        justifyContent: 'center',
        marginTop: scaleWidth(26),
      }}
    >
      {props.index == 0 ? (
        <Image
          source={Images.basket}
          resizeMode={'contain'}
          style={{
            width: scaleWidth(20),
            height: scaleWidth(20),
            tintColor: props.isFocused ? COLORS.PRIMARY_COLOR : COLORS.WHITE,
          }}
        />
      ) : (
        <Icon
          name={icons[props.index]}
          size={scaleWidth(20)}
          color={props.isFocused ? COLORS.PRIMARY_COLOR : COLORS.WHITE}
        />
      )}
      <Text
        style={[
          Styles.poppinsRegular,
          Styles.fontSize12,
          { marginTop: 4 },
          props.isFocused ? Styles.colorPrimary : Styles.colorWhite,
        ]}
      >
        {title[props.index]}
      </Text>
    </View>
  );
}
