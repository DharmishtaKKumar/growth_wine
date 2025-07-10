/*
 *   File : goal-investment-detail.jsx
 *   Author URI : https://evoqins.com
 *   Description : goal investment detail screen
 *   Integrations : react-native-toast-message
 *   Version : v1.1
 */

import React, { useEffect, useState } from 'react';
import { View, Text, ScrollView, StatusBar, Image, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { RouteProp, useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';

// manual imports
import { COLORS, CONSTANTS, Styles } from '../../../Theme';
import { CustomNavBar } from '../../Component/Header';
import Images from '../../../Assets/Images';
import { _formatToRupees } from '../../../Helper/converter';
import Icon from '../../../Assets/icon';
import { scaleHeight, scaleWidth } from '../../../Helper/responsive';
import { PrimaryButton } from '../../Component/Button';
import { BasketInfoModal, EditSipModal } from '../../Component/Modal';

// define types
type RootStackParamList = Record<string, undefined>;

// define navigation type
type NavigationType = StackNavigationProp<RootStackParamList>;

// Define the parameter types for each screen in the stack
type GoalInvestmentParamList = RouteProp<any, any>;

// Define the type for component props
type GoalInvestmentProps = {
  route: GoalInvestmentParamList;
};

const GoalInvestmentDetail: React.FC<GoalInvestmentProps> = (props: GoalInvestmentProps) => {
  // navigation declaration
  const navigation = useNavigation<NavigationType>();

  const [goalData, setGoalData] = useState<any>(props.route.params?.goal_data);
  const [isHighGrowthSelected, setHighGrowthSelected] = useState<boolean>(false);
  const [isBalancedEdgeSelected, setBalancedEdgeSelected] = useState<boolean>(false);
  const [editSipModalStatus, setEditSipModalStatus] = useState<boolean>(false);
  const [basketInfoModalStatus, setBasketInfoModalStatus] = useState<boolean>(false);

  useEffect(() => {
    setGoalData(props.route.params?.goal_data);
    console.log('goal_data', props.route.params?.goal_data);
  }, [props.route.params?.goal_data]);

  //Function to handle continue
  const _handleContinue = () => {
    console.log('button:::', props.route.params?.goal_data);
    navigation.navigate('goal-invest', {
      goal_detail: goalData,
    });
  };

  //Function to handle the edit button
  const _handleLumpsumEdit = () => {
    setEditSipModalStatus(true);
  };

  //Function to handle the sip edit
  const _handleSipEdit = () => {
    setEditSipModalStatus(true);
  };

  //Function to handle the high growth detail
  const _handleHighGrowthDetail = () => {
    navigation.navigate('goal-basket-detail');
  };

  //Function to handle the balance edges detail
  const _handleBalanceEdgeDetail = () => {
    navigation.navigate('goal-basket-detail');
  };

  //Function to handle the select cards
  const _handleSelectCard = (type: number, status: boolean) => {
    if (status == true) {
      if (type == 1) {
        setHighGrowthSelected(true);
      } else {
        setBalancedEdgeSelected(true);
      }
    } else {
      setHighGrowthSelected(false);
      setBalancedEdgeSelected(false);
    }

    console.log('select card');
  };

  //Function to handle edit sip modal close
  const _handleCloseModal = () => {
    setEditSipModalStatus(false);
  };

  //Function to handle basket info modal close
  const _handleCloseBasketInfoModal = () => {
    setBasketInfoModalStatus(false);
  };

  //Function to open the basket info modal
  const _handleBasketInfo = () => {
    setBasketInfoModalStatus(true);
  };

  //IN-LINE Component
  const InlineComponent: React.FC<{
    title: string;
    value: string;
    icon: boolean;
    type: number;
  }> = ({ title, value, icon, type }) => {
    return (
      <View>
        <Text
          style={[Styles.fontSize10, Styles.lineHeight12, Styles.colorBlack, Styles.poppinsMedium]}
        >
          {title}
        </Text>
        <View style={[Styles.row, Styles.alignItemsCenter]}>
          {icon == true && <Icon name={'rupee'} size={scaleHeight(11)} color={COLORS.BLACK} />}
          <Text
            style={[
              Styles.fontSize14,
              Styles.lineHeight20,
              type == 1 ? Styles.colorSuccessGreen : Styles.colorBlack,
              Styles.poppinsSemiBold,
            ]}
          >
            {value}
          </Text>
        </View>
      </View>
    );
  };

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
                  {goalData.name}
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
                <Image source={goalData.icon} style={[Styles.Height74, Styles.Width110]} />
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

            <View style={[Styles.paddingHorizontal12]}>
              <View style={[Styles.row, Styles.spaceBetween, Styles.alignItemsCenter]}>
                <Image source={Images.upgrade_icon} style={[Styles.Height40, Styles.Width40]} />
                <TouchableOpacity activeOpacity={0.7} onPress={() => _handleSelectCard(1, true)}>
                  <Icon
                    name={isHighGrowthSelected == true ? 'selected-circle' : 'unselected-radio'}
                    size={scaleWidth(16)}
                    color={isHighGrowthSelected == true ? COLORS.PRIMARY_COLOR : COLORS.BROWN}
                  />
                </TouchableOpacity>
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
              <TouchableOpacity
                activeOpacity={0.7}
                style={[Styles.row, Styles.alignItemsCenter, Styles.marginTop4]}
                onPress={() => _handleBasketInfo()}
              >
                {/* <Icon
                  name={'note'}
                  size={scaleWidth(16)}
                  color={COLORS.PRIMARY}
                  style={[Styles.marginRight4]}
                /> */}
                <Image
                  source={Images.note_icon}
                  size={scaleWidth(16)}
                  color={COLORS.PRIMARY}
                  style={[Styles.marginRight4, Styles.Height12, Styles.Width12]}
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
              </TouchableOpacity>

              <View style={[Styles.paddingTop20, Styles.row, Styles.flexThree]}>
                <View style={[Styles.flexTwo, Styles.row]}>
                  <View style={[Styles.flexOne]}>
                    <InlineComponent title="5Y returns" value="47.80%" type={1} />
                  </View>
                  <View style={[Styles.flexOne]}>
                    <InlineComponent title="Min. investment" icon={true} value="10,000" type={2} />
                  </View>
                </View>

                <TouchableOpacity
                  activeOpacity={0.7}
                  style={[
                    Styles.justifyFlexEnd,
                    Styles.row,
                    Styles.flexOne,
                    Styles.alignItemsCenter,
                  ]}
                  onPress={() => _handleHighGrowthDetail()}
                >
                  <Text
                    style={[
                      Styles.fontSize12,
                      Styles.lineHeight24,
                      Styles.poppinsMedium,
                      Styles.colorPrimary,
                    ]}
                  >
                    View details
                  </Text>
                  <Icon
                    name={'right-arrow'}
                    size={scaleHeight(12)}
                    color={COLORS.PRIMARY}
                    style={[Styles.paddingLeft4]}
                  />
                </TouchableOpacity>
              </View>
            </View>
          </View>

          {/* Balanced edges */}
          <View
            style={[
              Styles.paddingRight4,
              Styles.paddingVertical12,
              Styles.marginBottom12,
              Styles.backgroundColorAliceBlue,
              Styles.borderColorSoap,
              Styles.borderRadius16,
              Styles.borderWidth1,
            ]}
          >
            <View style={[Styles.paddingHorizontal12]}>
              <View style={[Styles.row, Styles.spaceBetween, Styles.alignItemsCenter]}>
                <Image source={Images.balanced_edges} style={[Styles.Height40, Styles.Width40]} />
                <TouchableOpacity activeOpacity={0.7} onPress={() => _handleSelectCard(2, true)}>
                  <Icon
                    name={isBalancedEdgeSelected == true ? 'selected-circle' : 'unselected-radio'}
                    size={scaleWidth(16)}
                    color={isHighGrowthSelected == true ? COLORS.PRIMARY_COLOR : COLORS.BROWN}
                  />
                </TouchableOpacity>
              </View>
              <Text
                style={[
                  Styles.fontSize14,
                  Styles.lineHeight18,
                  Styles.poppinsSemiBold,
                  Styles.colorBlack,
                ]}
              >
                Balanced Edge
              </Text>
              <TouchableOpacity activeOpacity={0.7} onPress={() => _handleBasketInfo()}>
                <View style={[Styles.row, Styles.alignItemsCenter, Styles.marginTop4]}>
                  {/* <Icon
                  name={'note'}
                  size={scaleWidth(16)}
                  color={COLORS.PRIMARY}
                  style={[Styles.marginRight4]}
                /> */}

                  <Image
                    source={Images.note_icon}
                    // size={scaleWidth(16)}
                    color={COLORS.PRIMARY}
                    style={[Styles.marginRight4, Styles.Height12, Styles.Width12]}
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

              <View style={[Styles.paddingTop20, Styles.row, Styles.flexThree]}>
                <View style={[Styles.flexTwo, Styles.row]}>
                  <View style={[Styles.flexOne]}>
                    <InlineComponent title="5Y returns" value="47.80%" type={1} />
                  </View>
                  <View style={[Styles.flexOne]}>
                    <InlineComponent title="Min. investment" icon={true} value="10,000" type={2} />
                  </View>
                </View>

                <TouchableOpacity
                  activeOpacity={0.7}
                  style={[
                    Styles.justifyFlexEnd,
                    Styles.row,
                    Styles.flexOne,
                    Styles.alignItemsCenter,
                  ]}
                  onPress={() => _handleBalanceEdgeDetail()}
                >
                  <Text
                    style={[
                      Styles.fontSize12,
                      Styles.lineHeight24,
                      Styles.poppinsMedium,
                      Styles.colorPrimary,
                    ]}
                  >
                    View details
                  </Text>
                  <Icon
                    name={'right-arrow'}
                    size={scaleHeight(12)}
                    color={COLORS.PRIMARY}
                    style={[Styles.paddingLeft4]}
                  />
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </View>
      </ScrollView>

      <View style={[Styles.paddingHorizontal16, Styles.backgroundColorWhite]}>
        <PrimaryButton
          label="Continue"
          type={1}
          isDisabled={false}
          loading={false}
          card={false}
          onPress={_handleContinue}
        />
      </View>

      {/* set edit sip modal */}
      {editSipModalStatus && <EditSipModal show={editSipModalStatus} onClose={_handleCloseModal} />}

      {/* set basket info modal */}
      {basketInfoModalStatus && (
        <BasketInfoModal show={basketInfoModalStatus} onClose={_handleCloseBasketInfoModal} />
      )}
    </SafeAreaView>
  );
};

export default GoalInvestmentDetail;
