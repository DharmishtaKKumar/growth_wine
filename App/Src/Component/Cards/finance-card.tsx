/* File : finacne-card.tsx
 * Description : Finance card component for home
 * Author URI : https://evoqins.com
 * Integrations : NA
 * Version : v1.1
 */

import React from 'react';
import { View, Text, ImageBackground, Image } from 'react-native';
import { COLORS, Styles } from '../../../Theme';
import Images from '../../../Assets/Images';
import Icon from '../../../Assets/icon';
import { scaleWidth } from '../../../Helper/responsive';

type FinanceCardProps = {
  arn: string;
  aum: string;
};

const FinanceCard: React.FC<FinanceCardProps> = (props: FinanceCardProps) => {
  return (
    <View>
      <ImageBackground
        source={Images.finger_print_light}
        style={[
          Styles.FullWidth,
          Styles.Height144,
          Styles.backgroundColorPowderBlue,
          Styles.paddingHorizontal16,
          Styles.paddingTop12,
          Styles.center,
        ]}
      >
        <View style={[Styles.marginBottom8]}>
          <Image
            source={Images.logo_text_2}
            style={[Styles.Width100, Styles.Height28, Styles.resizeModeContain]}
          />
        </View>
        <Text
          style={[
            Styles.poppinsSemiBold,
            Styles.fontSize20,
            Styles.lineHeight28,
            Styles.colorLightLavender,
          ]}
        >
          Own your financial future
        </Text>
        <View
          style={[
            Styles.marginTop8,
            Styles.rowCenter,
            Styles.backgroundColorWhite,
            Styles.paddingHorizontal8,
            Styles.paddingVertical4,
            Styles.borderRadius56,
            Styles.marginBottom32,
          ]}
        >
          <View style={[Styles.rowCenter, Styles.marginRight12]}>
            <Icon name="verified" size={scaleWidth(16)} color={COLORS.GREEN} />
            <Text
              style={[
                Styles.poppinsRegular,
                Styles.fontSize12,
                Styles.lineHeight16,
                Styles.colorBlack,
                Styles.marginLeft2,
              ]}
            >
              {props.arn}
            </Text>
          </View>
          <View style={[Styles.rowCenter]}>
            <Icon name="rupee-icon" size={scaleWidth(16)} color={COLORS.PRIMARY} />
            <Text
              style={[
                Styles.poppinsRegular,
                Styles.fontSize12,
                Styles.lineHeight16,
                Styles.colorBlack,
                Styles.marginLeft2,
              ]}
            >
              AUM: {props.aum}
            </Text>
          </View>
        </View>
      </ImageBackground>
    </View>
  );
};

export default FinanceCard;
