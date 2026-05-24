/*
 *   File : about-basket.jsx
 *   Author URI : https://evoqins.com
 *   Description : about basket
 *   Integrations : NA
 *   Version : v1.1
 */
import React from 'react';
import { View, Text, Image, ImageBackground } from 'react-native';

// manual import
import { Styles } from '../../../Theme';
import Images from '../../../Assets/Images';

type AboutBasketProps = {
  risk: string;
  riskImage: any;
  riskDec: string;
  about: string;
};

const AboutBasket: React.FC<AboutBasketProps> = (props: AboutBasketProps) => {
  return (
    <View style={[Styles.margin16, Styles.marginBottom42]}>
      <Text
        style={[Styles.poppinsSemiBold, Styles.fontSize12, Styles.lineHeight20, Styles.colorBlack]}
      >
        At a glance
      </Text>
      <View style={[Styles.marginVertical16, Styles.rowSpaceCenter]}>
        <View
          style={[
            Styles.Width156,
            Styles.Height112,
            Styles.paddingVertical12,
            Styles.paddingHorizontal6,
            Styles.paddingLeft12,
            Styles.backgroundColorWhitishBlue,
            Styles.borderRadius16,
            // Styles.marginRight4,
          ]}
        >
          <Text
            style={[
              Styles.poppinsMedium,
              Styles.fontSize12,
              Styles.lineHeight16,
              Styles.colorBlack,
              Styles.marginBottom8,
            ]}
          >
            Risk appetite
          </Text>
          <View style={[Styles.rowCenter]}>
            <Image
              source={{ uri: props.riskImage }}
              style={[Styles.Height15, Styles.Width37, Styles.marginRight4]}
            />
            <Text
              style={[
                Styles.poppinsSemiBold,
                Styles.fontSize12,
                Styles.lineHeight16,
                Styles.colorBlack,
                Styles.paddingTop6,
              ]}
            >
              {props?.risk}
            </Text>
          </View>
          <Text
            style={[
              Styles.poppinsRegular,
              Styles.fontSize12,
              Styles.lineHeight16,
              Styles.colorTextBlack,
              Styles.marginTop4,
              Styles.paddingTop2,
            ]}
          >
            {props.riskDec}
          </Text>
        </View>
        <View
          style={[
            Styles.Width156,
            Styles.Height112,
            Styles.paddingVertical12,
            Styles.paddingHorizontal6,
            Styles.paddingLeft12,
            Styles.backgroundColorWhitishBlue,
            Styles.borderRadius16,
            // Styles.marginLeft4,
          ]}
        >
          <Text
            style={[
              Styles.poppinsMedium,
              Styles.fontSize12,
              Styles.lineHeight16,
              Styles.colorBlack,
            ]}
          >
            Suitability
          </Text>

          {/* <Image
            source={Images.logo_text_2}
            style={[
              Styles.Width90,
              Styles.Height23,
              Styles.resizeModeContain,
              Styles.marginVertical8,
            ]}
          /> */}

          <Text
            style={[
              Styles.poppinsRegular,
              Styles.fontSize12,
              Styles.lineHeight18,
              Styles.colorTextBlack,
              Styles.marginTop8,
              Styles.Width142,
            ]}
          >
            6 months or less
          </Text>
        </View>
      </View>
      <ImageBackground
        source={Images.finger_print_light}
        style={[
          Styles.Width328,
          Styles.Height94,
          Styles.backgroundColorWhitishBlue,
          Styles.padding12,
          Styles.borderRadius16,
          Styles.marginBottom16,
        ]}
        resizeMode="cover"
      >
        <Text
          style={[
            Styles.poppinsMedium,
            Styles.fontSize12,
            Styles.lineHeight16,
            Styles.colorBlack,
            Styles.paddingHorizontal2,
            Styles.marginBottom4,
          ]}
        >
          Managed by
        </Text>

        <Image
          source={Images.logo_text_2}
          style={[
            Styles.Width100,
            Styles.Height28,
            Styles.resizeModeContain,
            Styles.marginVertical8,
            Styles.paddingHorizontal2,
            Styles.alignSelfCenter,
          ]}
        />
      </ImageBackground>

      <Text
        style={[
          Styles.poppinsSemiBold,
          Styles.fontSize12,
          Styles.lineHeight20,
          Styles.colorBlack,
          Styles.marginBottom8,
        ]}
      >
        About Basket
      </Text>
      <View>
        <Text
          style={[Styles.poppinsRegular, Styles.fontSize12, Styles.lineHeight20, Styles.colorBlack]}
        >
          {props.about}
        </Text>
      </View>
    </View>
  );
};

export default AboutBasket;
