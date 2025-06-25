/*
 *   File : risk-profile-card.tsx
 *   Author URI : https://evoqins.com
 *   Description : component for list of risk profile card
 *   Integrations : null
 *   Version : v1.1
 */

import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';

//manual import
import { COLORS, CONSTANTS, Styles } from '../../../Theme';
import { scaleHeight, scaleWidth } from '../../../Helper/responsive';
import COLOUR from '../../../Theme/colors';
import Images from '../../../Assets/Images';

type RiskProfileCardProps = {
  items: undefined;
};

const BasketCard: React.FC<RiskProfileCardProps> = (props: RiskProfileCardProps) => {
  return (
    <View style={styles.container}>
      <View style={{ flexDirection: 'row' }}>
        <Image source={Images.basket_icon} style={styles.iconImage} />
        <View>
          <Text style={styles.iconName}>Tax Buster</Text>
          <Text>chip</Text>
        </View>
      </View>
      <Text style={styles.contentText}>
        Designed for risk-takers aiming for higher returns with a long-term horizon.
      </Text>
      <View style={styles.belowContent}>
        <View>
          <Text style={styles.returnPercentage}>33.71%</Text>
          <Text style={styles.returnYear}>3Y returns</Text>
        </View>
        <View>
          <Text style={styles.viewBasket}>View basket</Text>
        </View>
      </View>
    </View>
  );
};
export default BasketCard;

const styles = StyleSheet.create({
  container: {
    paddingRight: scaleWidth(4),
    marginVertical: scaleWidth(16),
    paddingVertical: scaleWidth(12),
    backgroundColor: COLORS.LIGHTISH_LAVENDER,
    borderColor: COLORS.LIGHT_LAVENDER,
    borderRadius: scaleWidth(16),
    borderWidth: scaleWidth(1),
  },
  iconImage: {
    height: scaleHeight(46),
    width: scaleWidth(65),
  },
  iconName: {
    fontFamily: CONSTANTS.Fonts.semiBold,
    fontSize: scaleWidth(14),
    lineHeight: scaleWidth(18),
    color: COLORS.BLACK,
  },
  contentText: {
    fontFamily: CONSTANTS.Fonts.regular,
    fontSize: scaleWidth(10),
    lineHeight: scaleWidth(16),
    color: COLORS.BLACK,
    paddingHorizontal: scaleWidth(16),
  },
  belowContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: scaleWidth(16),
    paddingTop: scaleWidth(16),
    paddingBottom: scaleWidth(16),
  },
  returnPercentage: {
    fontFamily: CONSTANTS.Fonts.semiBold,
    fontSize: scaleWidth(16),
    lineHeight: scaleWidth(20),
    color: COLORS.SUCCESS_GREEN,
  },
  returnYear: {
    fontFamily: CONSTANTS.Fonts.medium,
    fontSize: scaleWidth(10),
    lineHeight: scaleWidth(12),
    color: COLORS.PURE_BLACK,
  },
  viewBasket: {
    fontFamily: CONSTANTS.Fonts.medium,
    fontSize: scaleWidth(12),
    lineHeight: scaleWidth(24),
    color: COLORS.PRIMARY,
  },
});
