/*
 *   File : basket-card.tsx
 *   Author URI : https://evoqins.com
 *   Description : component for list of basket card
 *   Integrations : null
 *   Version : v1.1
 */

import React, { useContext } from 'react';
import { View, Text, Image, TouchableOpacity } from 'react-native';

//manual import
import { COLORS, Styles } from '../../../Theme';
import Images from '../../../Assets/Images';
import { BasketChip } from '../Chips';
import Icon from '../../../Assets/icon';
import { AuthContext } from '../../../Navigator/router';
import { scaleWidth } from '../../../Helper/responsive';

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
      <View
        style={[
          Styles.paddingRight4,
          Styles.paddingVertical12,
          Styles.marginVertical16,
          Styles.backgroundColorLightishLavender,
          Styles.borderColorLightLavender,
          Styles.borderRadius16,
          Styles.borderWidth1,
        ]}
      >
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
          <Image source={Images.basket_icon} style={[Styles.Height46, Styles.Width65]} />
          <View>
            <Text
              style={[
                Styles.poppinsSemiBold,
                Styles.fontSize14,
                Styles.lineHeight18,
                Styles.colorBlack,
              ]}
            >
              Tax Buster
            </Text>

            <View style={[Styles.paddingTop8]}>
              <BasketChip data={CHIP_DATA} />
            </View>
          </View>
        </View>

        <Text
          style={[
            Styles.poppinsRegular,
            Styles.fontSize10,
            Styles.lineHeight16,
            Styles.colorBlack,
            Styles.paddingHorizontal16,
          ]}
        >
          Designed for risk-takers aiming for higher returns with a long-term horizon.
        </Text>

        <View
          style={[
            Styles.row,
            Styles.spaceBetween,
            Styles.paddingHorizontal16,
            Styles.paddingTop16,
            Styles.paddingBottom16,
          ]}
        >
          <View>
            <Text
              style={[
                Styles.poppinsSemiBold,
                Styles.fontSize16,
                Styles.lineHeight20,
                Styles.colorSuccessGreen,
              ]}
            >
              33.71%
            </Text>
            <Text
              style={[
                Styles.poppinsMedium,
                Styles.fontSize10,
                Styles.lineHeight12,
                Styles.colorPureBlack,
              ]}
            >
              3Y returns
            </Text>
          </View>
          <TouchableOpacity
            activeOpacity={0.6}
            style={[Styles.row, Styles.rowSpaceCenter]}
            onPress={() => _handleViewBasket()}
          >
            <Text
              style={[
                Styles.poppinsMedium,
                Styles.fontSize12,
                Styles.lineHeight24,
                Styles.colorPrimary,
              ]}
            >
              View basket
            </Text>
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
