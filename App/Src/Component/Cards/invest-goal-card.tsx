/*
 *   File :invest goal-card.tsx
 *   Author URI : https://evoqins.com
 *   Description : component for list of goal card
 *   Integrations : null
 *   Version : v1.1
 */

import React from 'react';
import { View, Text, TouchableOpacity, Image } from 'react-native';

//manual import
import { COLORS, Styles } from '../../../Theme';
import Images from '../../../Assets/Images';
import LinearGradient from 'react-native-linear-gradient';
import Icon from '../../../Assets/icon';
import { scaleWidth } from '../../../Helper/responsive';

// Define Primary button props data object
type InvestGoalData = {
  id: number;
  icon?: string;
  name?: string;
  invested_number?: string;
  content: string;
  recommended: boolean;
  type: number;
  onPress: () => void;
};

const InvestGoalCard: React.FC<InvestGoalData> = (props: InvestGoalData) => {
  //Function to move forward
  const _handleGoalDetail = (id: number) => {
    console.log('goal id :::', id);
    props.onPress(id);
  };

  return (
    <>
      {props.type == 1 ? (
        <TouchableOpacity
          activeOpacity={0.8}
          style={[
            Styles.flexOne,
            // Styles.Height202,
            Styles.borderRadius16,
            Styles.backgroundColorLavender,
            Styles.borderRadius16,
            Styles.Width156,
            Styles.borderWidth1,
            Styles.borderColorLavender,
            Styles.marginBottom16,
            Styles.marginRight16,
          ]}
          onPress={() => _handleGoalDetail(props.id)}
        >
          <LinearGradient
            colors={['#0F0F0F', '#572FA4']}
            start={{ x: 0.5, y: 0 }}
            end={{ x: 0.5, y: 1 }}
            style={[
              Styles.flexOne,
              Styles.borderRadius16,
              // Styles.marginBottom16,
              Styles.marginRight16,
              Styles.Width156,
            ]}
            // style={[Styles.flexOne, Styles.borderRadius16, Styles.marginRight16, Styles.Width156]}
          >
            <View style={[Styles.borderRadius16]}>
              <View style={[Styles.borderColorLavender, Styles.borderRadius16]}>
                <View
                  style={[
                    Styles.row,
                    Styles.paddingHorizontal16,
                    Styles.paddingTop16,
                    Styles.rowSpaceCenter,
                  ]}
                >
                  <Text
                    style={[
                      Styles.fontSize12,
                      Styles.lineHeight20,
                      Styles.poppinsMedium,
                      Styles.lineHeight16,
                      Styles.poppinsSemiBold,
                      Styles.colorWhite,
                      Styles.Width116,
                    ]}
                  >
                    {props.name}
                  </Text>
                </View>

                <View style={[Styles.paddingTop8, Styles.paddingHorizontal16]}>
                  <Text
                    style={[
                      Styles.fontSize9,
                      Styles.fontSize8,
                      Styles.lineHeight10,
                      Styles.poppinsMedium,
                      Styles.colorPrimary,
                      Styles.paddingVertical4,
                      Styles.paddingHorizontal8,
                      Styles.backgroundColorMagnolia,
                      Styles.borderRadius24,
                    ]}
                    numberOfLines={1}
                  >
                    {props.invested_number}{' '}
                    <Text
                      style={[
                        Styles.fontSize9,
                        Styles.fontSize8,
                        Styles.lineHeight10,
                        Styles.poppinsRegular,
                        Styles.colorPrimary,
                        Styles.paddingVertical4,
                        Styles.paddingHorizontal8,
                        Styles.backgroundColorMagnolia,
                        Styles.borderRadius24,
                      ]}
                    >
                      {props.content}
                      {/* 2M people invested here */}
                    </Text>
                  </Text>
                </View>
                <Image
                  source={props.icon}
                  style={[
                    Styles.alignSelfFlexEnd,
                    Styles.Height86,
                    Styles.Width156,
                    props.recommended == true ? Styles.marginTop26 : Styles.marginTop48,
                    Styles.borderBottomRightRadius16,
                  ]}
                />
              </View>
            </View>
          </LinearGradient>
          {props.recommended == true && (
            <View
              style={[
                { height: 30 },
                Styles.row,
                Styles.center,
                Styles.paddingVertical4,
                Styles.backgroundColorLavender,
                Styles.borderBottomLeftRadius16,
                Styles.borderBottomRightRadius16,
              ]}
            >
              {props.recommended == true && (
                <View
                  style={[
                    Styles.row,
                    Styles.center,
                    Styles.paddingVertical4,
                    Styles.backgroundColorLavender,
                    Styles.borderBottomLeftRadius16,
                    Styles.borderBottomRightRadius16,
                  ]}
                >
                  <Image source={Images.fire} style={[Styles.HeightWidth16]} />
                  <Text
                    style={[
                      Styles.fontSize8,
                      Styles.lineHeight10,
                      Styles.poppinsRegular,
                      Styles.colorBlack,
                    ]}
                  >
                    Highly recommended
                  </Text>
                </View>
              )}
            </View>
          )}
        </TouchableOpacity>
      ) : (
        <View
          style={[
            Styles.flexOne,
            Styles.borderRadius16,
            Styles.backgroundColorMacaroni,
            Styles.Width156,
            Styles.borderColorLavender,
          ]}
        >
          <View
            style={[
              Styles.flexOne,
              Styles.borderRadius16,
              Styles.marginRight16,
              Styles.Width156,
              Styles.backgroundColorUnbleachedSilk,
            ]}
          >
            <View style={[Styles.borderRadius16]}>
              <View style={[Styles.borderColorLavender, Styles.borderRadius16]}>
                <View
                  style={[
                    Styles.row,
                    Styles.paddingHorizontal16,
                    Styles.paddingTop16,
                    Styles.rowSpalceCenter,
                  ]}
                >
                  <Text
                    style={[
                      Styles.fontSize12,
                      Styles.lineHeight20,
                      Styles.poppinsMedium,
                      Styles.lineHeight16,
                      Styles.poppinsSemiBold,
                      Styles.colorBlack,
                      Styles.Width116,
                    ]}
                  >
                    {props.name}
                  </Text>

                  <TouchableOpacity activeOpacity={0.8} onPress={() => _handleGoalDetail(props.id)}>
                    <Icon name={'right-arrow'} size={scaleWidth(12)} color={COLORS.PRIMARY} />
                  </TouchableOpacity>
                </View>

                <View style={[Styles.paddingTop8, Styles.paddingHorizontal16]}>
                  <Text
                    style={[
                      Styles.fontSize8,
                      Styles.lineHeight10,
                      Styles.poppinsMedium,
                      Styles.colorOrange,
                      Styles.paddingVertical4,
                      Styles.paddingHorizontal8,
                      Styles.backgroundColorWhite,
                      Styles.borderRadius24,
                    ]}
                    numberOfLines={1}
                  >
                    {props.invested_number}{' '}
                    <Text
                      style={[
                        Styles.fontSize8,
                        Styles.lineHeight10,
                        Styles.poppinsRegular,
                        Styles.colorOrange,
                        Styles.paddingVertical4,
                        Styles.paddingHorizontal8,
                        Styles.backgroundColorWhite,
                        Styles.borderRadius24,
                      ]}
                    >
                      {props.content}
                      {/* 2M people invested here */}
                    </Text>
                  </Text>
                </View>
                <Image
                  source={props.icon}
                  style={[
                    Styles.alignSelfFlexEnd,
                    Styles.Height86,
                    Styles.Width156,
                    props.recommended == true ? Styles.marginTop26 : Styles.marginTop48,
                    Styles.borderBottomRightRadius16,
                  ]}
                />
              </View>
            </View>
          </View>
          {props.recommended == true && (
            <View
              style={[
                { height: 30 },
                Styles.row,
                Styles.center,
                Styles.paddingVertical4,
                Styles.backgroundColorMacaroni,
                Styles.borderBottomLeftRadius16,
                Styles.borderBottomRightRadius16,
              ]}
            >
              {props.recommended == true && (
                <View
                  style={[
                    Styles.row,
                    Styles.center,
                    Styles.paddingVertical4,
                    Styles.backgroundColorMacaroni,
                    Styles.borderBottomLeftRadius16,
                    Styles.borderBottomRightRadius16,
                  ]}
                >
                  <Image source={Images.fire} style={[Styles.HeightWidth16]} />
                  <Text
                    style={[
                      Styles.fontSize8,
                      Styles.lineHeight10,
                      Styles.poppinsRegular,
                      Styles.colorBlack,
                    ]}
                  >
                    Highly recommended
                  </Text>
                </View>
              )}
            </View>
          )}
        </View>
      )}
    </>
  );
};
export default InvestGoalCard;
