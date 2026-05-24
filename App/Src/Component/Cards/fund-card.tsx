/* File : fund-card.tsx
 * Description : Fund card component
 * Author URI : https://evoqins.com
 * Integrations : NA
 * Version : v1.1
 */

import React, { useEffect, useState } from 'react';
import { View, Text, Image, TouchableOpacity } from 'react-native';

// manual import
import { COLORS, Styles } from '../../../Theme';
import Images from '../../../Assets/Images';
import Icon from '../../../Assets/icon';
import { scaleWidth } from '../../../Helper/responsive';
import { _formatAmount, _formatToRupees } from '../../../Helper';

type FundCardProps = {
  data: any;
  returns: string;
  onPress: () => void;
};

const FundCard: React.FC<FundCardProps> = (props: FundCardProps) => {
  // useState variable
  const [data, setData] = useState<any>(props.data);

  useEffect(() => {
    setData(props.data);
  }, []);

  // Function - handle view detail
  const _handleViewDetail = () => {
    props.onPress();
  };

  return (
    <View>
      {data.recommended == true && (
        <View
          style={[
            Styles.alignSelfFlexEnd,
            Styles.marginRight60,
            Styles.Width116,
            Styles.borderTopLeftRadius4,
            Styles.Height20,
            Styles.backgroundColorLiteGreen,
            Styles.marginBottomMinus29,
          ]}
        />
      )}

      <View
        style={[
          Styles.paddingVertical16,
          data.recommended == true ? Styles.marginVertical16 : Styles.marginBottom16,
          Styles.borderColorLightishGrey,
          Styles.backgroundColorWhite,
          Styles.borderRadius16,
          Styles.borderWidth1,
        ]}
      >
        {data.recommended == true && (
          <View
            style={[Styles.alignSelfFlexEnd, Styles.marginRightMinus6, Styles.marginTopMinus24]}
          >
            <View
              style={[
                Styles.rowCenter,
                { backgroundColor: '#13C993' },
                Styles.paddingVertical4,
                Styles.paddingHorizontal8,
                Styles.borderBottomLeftRadius8,
                Styles.borderTopLeftRadius4,
                Styles.cardShadow,
              ]}
            >
              <Image
                source={Images.verify}
                style={[Styles.Height12, Styles.Width12, Styles.marginRight2]}
              />
              <Text
                style={[
                  Styles.fontSize10,
                  Styles.lineHeight16,
                  Styles.poppinsMedium,
                  { color: '#E9F0FF' },
                ]}
              >
                Growthwine Recommended
              </Text>
            </View>
          </View>
        )}
        <View style={[Styles.marginHorizontal16]}>
          <View style={[Styles.rowSpaceCenter]}>
            <View style={[Styles.rowCenter]}>
              <View
                style={[
                  Styles.center,
                  Styles.HeightWidth40,
                  Styles.backgroundColorWhite,
                  Styles.borderRadius8,
                  Styles.borderColorFundGrey,
                  Styles.borderWidth05,
                  Styles.marginRight8,
                ]}
              >
                <Image
                  source={{ uri: data.image }}
                  style={[Styles.HeightWidth28, Styles.resizeModeContain]}
                />
              </View>

              <Text
                style={[
                  Styles.poppinsMedium,
                  Styles.fontSize14,
                  Styles.lineHeight20,
                  Styles.colorBlack,
                  Styles.Width172,
                ]}
                numberOfLines={2}
              >
                {data.scheme_name}
              </Text>
            </View>
            <View style={[Styles.alignItemsFlexEnd]}>
              <Text
                style={[
                  Styles.poppinsMedium,
                  Styles.fontSize14,
                  Styles.lineHeight20,
                  data?.returns?.returns_percentage > 0
                    ? Styles.colorSuccessGreen
                    : data?.returns?.returns_percentage < 0
                    ? Styles.colorErrorRed
                    : Styles.colorBlack,
                ]}
              >
                {data?.returns?.returns_percentage}%
              </Text>
              <Text
                style={[
                  Styles.poppinsMedium,
                  Styles.fontSize10,
                  Styles.lineHeight12,
                  Styles.colorBlack,
                ]}
              >
                {props.returns} Past returns
              </Text>
            </View>
          </View>
          {data.properties.length > 0 && (
            <View style={[Styles.rowCenter, Styles.marginTop12]}>
              {data.properties.map((item: any, index: number) => (
                <View style={[Styles.rowCenter]} key={index}>
                  <View key={index} style={[Styles.rowCenter, Styles.marginRight12]}>
                    <View
                      style={[
                        Styles.HeightWidth4,
                        Styles.backgroundColorSmokeGrey,
                        Styles.borderRadius20,
                        Styles.marginRight4,
                      ]}
                    />
                    <Text
                      style={[
                        Styles.poppinsRegular,
                        Styles.fontSize12,
                        Styles.lineHeight16,
                        Styles.colorSmokeGrey,
                      ]}
                    >
                      {item.asset_category}
                    </Text>
                  </View>
                  <View key={index} style={[Styles.rowCenter, Styles.marginRight12]}>
                    <View
                      style={[
                        Styles.HeightWidth4,
                        Styles.backgroundColorSmokeGrey,
                        Styles.borderRadius20,
                        Styles.marginRight4,
                      ]}
                    />
                    <Text
                      style={[
                        Styles.poppinsRegular,
                        Styles.fontSize12,
                        Styles.lineHeight16,
                        Styles.colorSmokeGrey,
                      ]}
                    >
                      {item.asset_sub_category}
                    </Text>
                  </View>
                  <View key={index} style={[Styles.rowCenter, Styles.marginRight12]}>
                    <View
                      style={[
                        Styles.HeightWidth4,
                        Styles.backgroundColorSmokeGrey,
                        Styles.borderRadius20,
                        Styles.marginRight4,
                      ]}
                    />
                    <Text
                      style={[
                        Styles.poppinsRegular,
                        Styles.fontSize12,
                        Styles.lineHeight16,
                        Styles.colorSmokeGrey,
                      ]}
                    >
                      {item.investment_style}
                    </Text>
                  </View>
                </View>
              ))}
            </View>
          )}
          <View
            style={[
              Styles.backgroundColorGreyLight,
              Styles.Height1,
              Styles.Width294,
              Styles.marginVertical16,
            ]}
          />
          <View style={[Styles.rowSpaceCenter]}>
            <View style={[Styles.alignItemsFlexStart]}>
              <Text
                style={[
                  Styles.poppinsMedium,
                  Styles.fontSize14,
                  Styles.lineHeight20,
                  Styles.colorBlack,
                ]}
              >
                ₹{data.min_sip ? _formatToRupees(data.min_sip) : 0}
              </Text>
              <Text
                style={[
                  Styles.poppinsMedium,
                  Styles.fontSize10,
                  Styles.lineHeight12,
                  Styles.colorSmokeGrey,
                ]}
              >
                Min. SIP
              </Text>
            </View>
            {/* <View style={[Styles.alignItemsCenter]}>
              <View style={[Styles.rowCenter]}>
                <Text
                  style={[
                    Styles.poppinsMedium,
                    Styles.fontSize14,
                    Styles.lineHeight20,
                    Styles.colorBlack,
                    Styles.marginRight4,
                  ]}
                >
                  {data.rating}
                </Text>
                <Icon name="rating" size={scaleWidth(10)} color={COLORS.GOLD} />
              </View>
              <Text
                style={[
                  Styles.poppinsMedium,
                  Styles.fontSize10,
                  Styles.lineHeight12,
                  Styles.colorSmokeGrey,
                ]}
              >
                Rating
              </Text>
            </View> */}
            <View>
              <TouchableOpacity
                activeOpacity={0.8}
                style={[Styles.rowCenter]}
                onPress={_handleViewDetail}
              >
                <Text
                  style={[
                    Styles.poppinsMedium,
                    Styles.fontSize12,
                    Styles.lineHeight24,
                    Styles.colorPrimary,
                    Styles.marginRight4,
                    Styles.paddingVertical6,
                  ]}
                >
                  View details
                </Text>
                <Icon name="right-arrow" size={scaleWidth(12)} color={COLORS.PRIMARY} />
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </View>
    </View>
  );
};

export default FundCard;
