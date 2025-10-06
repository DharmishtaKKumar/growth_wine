import React from 'react';
import { View, Text, Image } from 'react-native';

// manual import
import { Styles } from '../../../Theme';
import Images from '../../../Assets/Images';

const AboutBasket: React.FC = () => {
  return (
    <View style={[Styles.margin16, Styles.marginBottom42]}>
      <Text
        style={[Styles.poppinsSemiBold, Styles.fontSize12, Styles.lineHeight20, Styles.colorBlack]}
      >
        At a glance
      </Text>
      <View style={[Styles.marginVertical16]}>
        <View
          style={[
            // Styles.Width156,
            Styles.Height114,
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
              Styles.marginBottom10,
            ]}
          >
            Risk appetite
          </Text>
          <View style={[Styles.rowCenter]}>
            <Image
              source={Images.risk_meter_low}
              style={[Styles.Height15, Styles.Width37, Styles.marginTop2, Styles.marginRight4]}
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
              Low risk
            </Text>
          </View>
          <Text
            style={[
              Styles.poppinsRegular,
              Styles.fontSize12,
              Styles.lineHeight16,
              Styles.colorTextBlack,
              Styles.marginTop4,
              Styles.Width142,
              Styles.paddingTop2,
            ]}
          >
            Steady growth with lower risk
          </Text>
        </View>
        {/* <View
          style={[
            Styles.Width156,
            Styles.Height114,
            Styles.paddingVertical12,
            Styles.paddingHorizontal6,
            Styles.paddingLeft12,
            Styles.backgroundColorWhitishBlue,
            Styles.borderRadius16,
            Styles.marginLeft4,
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
            Managed by
          </Text>

          <Image
            source={Images.logo_text_2}
            style={[
              Styles.Width90,
              Styles.Height23,
              Styles.resizeModeContain,
              Styles.marginVertical8,
            ]}
          />

          <Text
            style={[
              Styles.poppinsRegular,
              Styles.fontSize12,
              Styles.lineHeight16,
              Styles.colorTextBlack,
              Styles.marginTop4,
              Styles.Width142,
            ]}
          >
            Growthvine inc.
          </Text>
        </View> */}
      </View>
      {/* <View
        style={[
          Styles.padding12,
          Styles.backgroundColorWhitishBlue,
          Styles.borderRadius16,
          Styles.marginBottom16,
        ]}
      >
        <Text
          style={[
            Styles.poppinsMedium,
            Styles.fontSize12,
            Styles.lineHeight16,
            Styles.colorBlack,
            Styles.paddingHorizontal2,
          ]}
        >
          Managed by
        </Text>

        <Image
          source={Images.logo_text_2}
          style={[
            Styles.Width90,
            Styles.Height23,
            Styles.resizeModeContain,
            Styles.marginVertical8,
            Styles.paddingHorizontal2,
          ]}
        />

        <Text
          style={[
            Styles.poppinsRegular,
            Styles.fontSize12,
            Styles.lineHeight16,
            Styles.colorTextBlack,
            Styles.marginTop4,
            Styles.Width142,
            Styles.paddingBottom10,
          ]}
        >
          Growthvine inc.
        </Text>
      </View> */}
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
          Lorem ipsum dolor sit amet consectetur. Sed faucibus proin quam faucibus volutpat egestas
          ut nibh amet. Tempus aliquet arcu id amet. Habitant donec ac iaculis proin massa. Semper
          sed risus in enim morbi ipsum tellus in. Lobortis dictum in id semper massa enim. Ut et
          sapien semper diam. Accumsan vel consectetur tortor egestas adipiscing sit sit eu eu. Nunc
          dolor nulla nisl in odio pellentesque eu. Luctus et posuere fermentum magnis pulvinar
          vehicula leo magna ornare.
        </Text>
      </View>
    </View>
  );
};

export default AboutBasket;
