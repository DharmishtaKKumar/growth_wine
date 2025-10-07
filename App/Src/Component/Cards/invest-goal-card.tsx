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
            Styles.center,
            Styles.Height180,
            Styles.borderRadius16,
            Styles.backgroundColoLightishLavendar,
            Styles.Width156,
            Styles.borderWidth1,
            Styles.marginBottom16,
            Styles.marginRight12,
            Styles.borderColorLavender,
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
              // Styles.marginRight16,
              Styles.Width156,
              // Styles.Height180,
              // Styles.borderColorLavender,
              // Styles.borderWidth1,
            ]}
          >
            <Text
              style={[
                Styles.fontSize12,
                Styles.lineHeight20,
                Styles.poppinsMedium,
                Styles.colorWhite,
                Styles.marginBottom4,
                Styles.paddingHorizontal12,
                Styles.marginTop12,
              ]}
            >
              {props.name}
            </Text>

            <View
              style={[
                Styles.marginHorizontal12,
                Styles.backgroundColorMagnolia,
                Styles.paddingVertical4,
                Styles.paddingHorizontal8,
                Styles.borderRadius24,
              ]}
            >
              <Text
                style={[
                  Styles.fontSize9,
                  Styles.lineHeight10,
                  Styles.poppinsMedium,
                  Styles.colorPrimary,
                ]}
                numberOfLines={1}
              >
                {/* {props.invested_number}{' '} */}
                2M{' '}
                <Text
                  style={[
                    Styles.fontSize9,
                    Styles.lineHeight10,
                    Styles.poppinsRegular,
                    Styles.colorPrimary,
                  ]}
                >
                  {/* {props.content} */}
                  people invested here
                </Text>
              </Text>
            </View>
            <Image
              source={{ uri: props.icon }}
              style={[
                // Styles.alignSelfFlexEnd,
                Styles.Height86,
                Styles.Width156,
                Styles.positionAbsoluteBottom,
                // props.recommended == true ? Styles.marginTop26 : Styles.marginTop48,
                Styles.borderBottomRightRadius16,
                Styles.borderBottomLeftRadius16,
                Styles.resizeModeContain,
              ]}
            />
          </LinearGradient>
          {/* {props.recommended == true && (
            <View
              style={[
                // { height: 30 },
                Styles.row,
                Styles.center,
                // Styles.paddingVertical4,
                // Styles.backgroundColorLavender,
                Styles.borderBottomLeftRadius16,
                Styles.borderBottomRightRadius16,
              ]}
            >
             
            </View>
          )} */}
          {props.recommended == true && (
            <View
              style={[
                Styles.row,
                Styles.center,
                Styles.paddingVertical4,
                // Styles.backgroundColorLavender,
                Styles.borderBottomLeftRadius16,
                Styles.borderBottomRightRadius16,
              ]}
            >
              <Image source={Images.fire} style={[Styles.Height12, Styles.Width12]} />
              <Text
                style={[
                  Styles.fontSize8,
                  Styles.lineHeight10,
                  Styles.poppinsMedium,
                  Styles.colorBlack,
                  Styles.marginLeft2,
                ]}
              >
                Highly recommended
              </Text>
            </View>
          )}
        </TouchableOpacity>
      ) : (
        <View
          style={[
            Styles.flexOne,
            // Styles.center,
            Styles.Height202,
            Styles.borderRadius16,
            Styles.backgroundColorMacaroni,
            Styles.Width156,
            Styles.marginBottom16,
            Styles.marginRight12,
          ]}
        >
          <View
            style={[
              Styles.flexOne,
              Styles.backgroundColorUnbleachedSilk,
              Styles.borderRadius16,
              Styles.Width156,
            ]}
          >
            <TouchableOpacity
              activeOpacity={0.8}
              style={[
                Styles.marginTop16,
                Styles.marginLeft16,
                Styles.marginRight12,
                Styles.rowSpace,
              ]}
            >
              <Text
                style={[
                  Styles.fontSize12,
                  Styles.lineHeight16,
                  Styles.poppinsSemiBold,
                  Styles.colorBlack,
                  Styles.marginBottom4,
                ]}
              >
                {`Invest for your \n${props.name}`}
              </Text>

              <Icon name="right-arrow" size={scaleWidth(14)} color={COLORS.PRIMARY} />
            </TouchableOpacity>

            <View
              style={[
                Styles.marginHorizontal12,
                Styles.marginTop8,
                Styles.backgroundColorWhite,
                Styles.paddingVertical4,
                Styles.paddingHorizontal8,
                Styles.borderRadius24,
              ]}
            >
              <Text
                style={[
                  Styles.fontSize9,
                  Styles.lineHeight10,
                  Styles.poppinsMedium,
                  Styles.colorOrange,
                ]}
                numberOfLines={1}
              >
                {props.invested_number}{' '}
                <Text
                  style={[
                    Styles.fontSize9,
                    Styles.lineHeight10,
                    Styles.poppinsRegular,
                    Styles.colorOrange,
                  ]}
                >
                  {/* {props.content} */}
                  {props.invested_number == '1' ? 'person invested here' : 'people invested here'}
                </Text>
              </Text>
            </View>

            <Image
              source={{ uri: props.icon }}
              style={[
                // Styles.alignSelfFlexEnd,
                Styles.Height86,
                Styles.Width156,
                Styles.positionAbsoluteBottom,
                // props.recommended == true ? Styles.marginTop26 : Styles.marginTop48,
                Styles.borderBottomRightRadius16,
                Styles.borderBottomLeftRadius16,
                Styles.resizeModeContain,
              ]}
            />
          </View>

          {/* {props.recommended == true && (
            <View
              style={[
                Styles.Height30,
                Styles.row,
                Styles.center,
                Styles.paddingVertical4,
                Styles.backgroundColorMacaroni,
                Styles.borderBottomLeftRadius16,
                Styles.borderBottomRightRadius16,
              ]}
            >
              
            </View>
          )} */}
          {props.recommended == true && (
            <View
              style={[
                Styles.row,
                Styles.center,
                Styles.paddingVertical4,
                Styles.marginVertical4,
                Styles.backgroundColorMacaroni,
                Styles.borderBottomLeftRadius16,
                Styles.borderBottomRightRadius16,
              ]}
            >
              <Image source={Images.flame} style={[Styles.Height12, Styles.Width12]} />
              <Text
                style={[
                  Styles.fontSize8,
                  Styles.lineHeight10,
                  Styles.poppinsRegular,
                  Styles.colorBlack,
                  Styles.marginLeft2,
                ]}
              >
                Highly recommended
              </Text>
            </View>
          )}
        </View>
      )}
    </>
  );
};
export default InvestGoalCard;
