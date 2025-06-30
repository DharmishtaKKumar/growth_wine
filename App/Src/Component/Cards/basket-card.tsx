/*
 *   File : basket-card.tsx
 *   Author URI : https://evoqins.com
 *   Description : component for list of basket card
 *   Integrations : null
 *   Version : v1.1
 */

import React, { useContext } from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity } from 'react-native';

//manual import
import { COLORS, CONSTANTS, Styles } from '../../../Theme';
import { scaleHeight, scaleWidth } from '../../../Helper/responsive';
import Images from '../../../Assets/Images';
import { BasketChip } from '../Chips';
import Icon from '../../../Assets/icon';
import { AuthContext } from '../../../Navigator/router';

interface AuthContextProps {
  logIn: () => void;
  signIn: () => void;
}

const CHIP_DATA = [
  {
    id: 1,
    name: 'Tax saver',
  },
  {
    id: 2,
    name: 'Steady Returns',
  },
  {
    id: 3,
    name: 'Long Term',
  },
];

const BasketCard: React.FC = (props) => {
  const { signIn } = useContext<AuthContextProps>(AuthContext);

  const _handleViewBasket = () => {
    signIn();
  };
  return (
    <>
      <View
        style={[
          { alignSelf: 'flex-end' },
          Styles.marginRight80,
          Styles.Width25,
          Styles.borderTopLeftRadius14,
          Styles.Height23,
          Styles.backgroundColorYellowRed,
          Styles.marginBottomMinus29,
        ]}
      />
      <View style={styles.container}>
        <View style={[Styles.alignItemsFlexEnd, Styles.marginTopMinus23, { marginRight: -6 }]}>
          {!props.isHideFireTag && (
            <View
              style={[
                Styles.row,
                Styles.backgroundJasmineShade,
                Styles.paddingVertical4,
                Styles.borderBottomLeftRadius8,
                Styles.borderTopLeftRadius4,
              ]}
            >
              <Image
                source={Images.fire}
                style={[Styles.Height20, Styles.Width20, Styles.marginLeft8, Styles.marginRight2]}
              />
              <Text
                style={[
                  Styles.fontSize10,
                  Styles.lineHeight20,
                  Styles.poppinsMedium,
                  Styles.colorAlloyOrange,
                  Styles.marginRight8,
                ]}
              >
                Trending
              </Text>
            </View>
          )}
          {/* </View> */}
        </View>
        <View style={{ flexDirection: 'row' }}>
          <Image source={Images.basket_icon} style={styles.iconImage} />
          <View>
            <Text style={styles.iconName}>Tax Buster</Text>
            {/* <Text>chip</Text> */}
            <View style={[Styles.paddingTop8]}>
              <BasketChip data={CHIP_DATA} />
            </View>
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
          <TouchableOpacity
            activeOpacity={0.6}
            style={[Styles.row, Styles.rowSpaceCenter]}
            onPress={() => _handleViewBasket()}
          >
            <Text style={styles.viewBasket}>View basket</Text>
            <Icon
              name={'forward-move'}
              style={[Styles.marginLeft4]}
              size={scaleWidth(12)}
              color={COLORS.PRIMARY_COLOR}
            />
          </TouchableOpacity>
        </View>
      </View>
    </>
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
