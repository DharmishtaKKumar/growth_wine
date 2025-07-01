/*
 *   File : goal-investment-detail.jsx
 *   Author URI : https://evoqins.com
 *   Description : goal investment detail screen
 *   Integrations : react-native-toast-message
 *   Version : v1.1
 */

import React from 'react';
import { View, Text, ScrollView, StatusBar, Image, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

// manual imports
import { COLORS, CONSTANTS, Styles } from '../../../Theme';
import { CustomNavBar } from '../../Component/Header';
import Images from '../../../Assets/Images';
import { _formatToRupees } from '../../../Helper/converter';
import Icon from '../../../Assets/icon';
import { scaleWidth } from '../../../Helper/responsive';
import { PrimaryButton } from '../../Component/Button';
const GoalInvestmentDetail: React.FC = () => {
  //Function to handle continue
  const _handleContinue = () => {
    console.log('button');
  };

  //Function to handle the edit button
  const _handleLumpsumEdit = () => {
    console.log('edit');
  };

  //Function to handle the sip edit
  const _handleSipEdit = () => {};

  return (
    <SafeAreaView
      style={[Styles.flexOne, Styles.backgroundColorWhite]}
      forceInset={CONSTANTS.forceInset}
    >
      <ScrollView
        keyboardShouldPersistTaps={'always'}
        bounces={false}
        style={[Styles.backgroundColorWhite]}
        showsVerticalScrollIndicator={false}
      >
        {/* status bar */}
        <StatusBar barStyle={'dark-content'} backgroundColor={COLORS.PRIMARY_COLOR} />

        {/* navigation bar */}
        <View style={[Styles.paddingTop12, Styles.paddingBottom4, Styles.paddingHorizontal16]}>
          <CustomNavBar navigationEnabled={true} type={1} />
        </View>
        <View style={[Styles.paddingHorizontal16]}>
          <Text
            style={[
              Styles.fontSize16,
              Styles.lineHeight20,
              Styles.poppinsSemiBold,
              Styles.colorBlack,
            ]}
          >
            Choose a Basket that fits your plan
          </Text>

          <View
            style={[
              Styles.marginTop24,
              Styles.borderWidth1,
              Styles.borderColorLightLavender,
              Styles.borderRadius16,
              Styles.marginBottom24,
              // Styles.backgroundColorLeafGreen
            ]}
          >
            <View style={[Styles.row, Styles.spaceBetween, Styles.center]}>
              <View style={[Styles.flexOne, Styles.paddingLeft16, Styles.paddingVertical16]}>
                <Text
                  style={[
                    Styles.fontSize14,
                    Styles.lineHeight16,
                    Styles.poppinsMedium,
                    Styles.colorBlack,
                  ]}
                >
                  Dream home
                </Text>
                <Text
                  style={[
                    Styles.fontSize12,
                    Styles.lineHeight20,
                    Styles.poppinsRegular,
                    Styles.colorBlack,
                  ]}
                >
                  Your goal{' '}
                  <Text
                    style={[
                      Styles.fontSize14,
                      Styles.lineHeight20,
                      Styles.interSemiBold,
                      Styles.colorBlack,
                    ]}
                  >
                    ₹1.75 Cr.{' '}
                    <Text
                      style={[
                        Styles.fontSize12,
                        Styles.lineHeight20,
                        Styles.poppinsRegular,
                        Styles.colorBlack,
                      ]}
                    >
                      in{' '}
                      <Text
                        style={[
                          Styles.fontSize14,
                          Styles.lineHeight20,
                          Styles.poppinsSemiBold,
                          Styles.colorBlack,
                        ]}
                      >
                        15 years
                      </Text>
                    </Text>
                  </Text>
                </Text>
              </View>
              <View style={[Styles.paddingBottom16]}>
                <Image source={Images.house} style={[Styles.Height74, Styles.Width110]} />
              </View>
            </View>

            <View
              style={[
                Styles.backgroundColorLightPurple,
                Styles.padding16,
                Styles.borderBottomLeftRadius16,
                Styles.borderBottomRightRadius16,
              ]}
            >
              <View style={[Styles.row, Styles.rowCenter, Styles.spaceBetween]}>
                <>
                  <Text
                    style={[
                      Styles.fontSize14,
                      Styles.lineHeight16,
                      Styles.poppinsRegular,
                      Styles.colorBlack,
                    ]}
                  >
                    Lumpsum{' '}
                  </Text>
                </>
                <View style={[Styles.row]}>
                  <Text
                    style={[
                      Styles.fontSize14,
                      Styles.lineHeight16,
                      Styles.interMedium,
                      Styles.colorBlack,
                    ]}
                  >
                    ₹1,00,000
                  </Text>
                  <TouchableOpacity
                    activeOpacity={0.7}
                    style={[Styles.paddingLeft8]}
                    onPress={_handleLumpsumEdit}
                  >
                    <Text
                      style={[
                        Styles.fontSize12,
                        Styles.lineHeight16,
                        Styles.poppinsMedium,
                        Styles.colorPrimary,
                      ]}
                    >
                      Edit
                    </Text>
                  </TouchableOpacity>
                </View>
              </View>
              <View style={[Styles.row, Styles.rowCenter, Styles.spaceBetween, Styles.marginTop12]}>
                <>
                  <Text
                    style={[
                      Styles.fontSize14,
                      Styles.lineHeight16,
                      Styles.poppinsRegular,
                      Styles.colorBlack,
                    ]}
                  >
                    Required SIP{' '}
                  </Text>
                </>
                <View style={[Styles.row]}>
                  <Text
                    style={[
                      Styles.fontSize14,
                      Styles.lineHeight16,
                      Styles.interMedium,
                      Styles.colorBlack,
                    ]}
                  >
                    ₹10,000/
                    <Text
                      style={[
                        Styles.fontSize14,
                        Styles.lineHeight16,
                        Styles.poppinsRegular,
                        Styles.colorBlack,
                      ]}
                    >
                      monthly
                    </Text>
                  </Text>
                  <TouchableOpacity
                    activeOpacity={0.7}
                    style={[Styles.paddingLeft8]}
                    onPress={_handleSipEdit}
                  >
                    <Text
                      style={[
                        Styles.fontSize12,
                        Styles.lineHeight16,
                        Styles.poppinsMedium,
                        Styles.colorPrimary,
                      ]}
                    >
                      Edit
                    </Text>
                  </TouchableOpacity>
                </View>
              </View>
            </View>
          </View>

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
              Styles.backgroundColorAzure,
              Styles.borderColorChineseWhite,
              Styles.borderRadius16,
              Styles.borderWidth1,
            ]}
          >
            <View style={[Styles.alignItemsFlexEnd, Styles.marginTopMinus23, { marginRight: -6 }]}>
              {/* {!props.isHideFireTag && ( */}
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
              {/* )} */}
              {/* </View> */}
            </View>

            <TouchableOpacity activeOpacity={0.7} style={[Styles.paddingHorizontal6]}>
              <View style={[Styles.row, Styles.spaceBetween, Styles.alignItemsCenter]}>
                <Image source={Images.upgrade_icon} style={[Styles.Height40, Styles.Width40]} />
                <Icon name={'selected-circle'} size={scaleWidth(16)} color={COLORS.PRIMARY_COLOR} />
              </View>
              <Text
                style={[
                  Styles.fontSize14,
                  Styles.lineHeight18,
                  Styles.poppinsSemiBold,
                  Styles.colorBlack,
                ]}
              >
                High Growth Edge
              </Text>
              <View style={[Styles.row, Styles.alignItemsCenter, Styles.marginTop4]}>
                <Icon
                  name={'note'}
                  size={scaleWidth(16)}
                  color={COLORS.PRIMARY}
                  style={[Styles.marginRight4]}
                />
                <Text
                  style={[
                    Styles.fontSize10,
                    Styles.lineHeight12,
                    Styles.poppinsRegular,
                    Styles.colorPrimary,
                  ]}
                >
                  Why choose this basket?
                </Text>
              </View>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>

      <View style={[Styles.paddingHorizontal16, Styles.backgroundColorWhite]}>
        <PrimaryButton
          label="See my investment plan"
          type={1}
          isDisabled={false}
          loading={false}
          card={false}
          onPress={_handleContinue}
        />
      </View>
    </SafeAreaView>
  );
};

export default GoalInvestmentDetail;
