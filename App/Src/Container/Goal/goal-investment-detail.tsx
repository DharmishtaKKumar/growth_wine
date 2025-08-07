/*
 *   File : goal-investment-detail.jsx
 *   Author URI : https://evoqins.com
 *   Description : goal investment detail screen
 *   Integrations : react-native-toast-message
 *   Version : v1.1
 */

import React, { useEffect, useState } from 'react';
import { View, Text, ScrollView, Image, TouchableOpacity } from 'react-native';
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
import { Statusbar } from '../../Component/StatusBar';

const BASKET_CARDS = [
  {
    id: 1,
    name: 'High Growth Edge',
    icon: Images.upgrade_icon,
    returns_year: '5',
    returns_percentage: '47.80%',
    min_investment: '10,000',
    color: '#EEFFFA',
    border: '#D1EBE1',
    recommended: true,
  },
  {
    id: 2,
    name: 'Balanced Edge',
    icon: Images.balanced_edges,
    returns_year: '5',
    returns_percentage: '47.80%',
    min_investment: '10,000',
    color: '#F0F6FF',
    border: '#CFD2ED',
  },
];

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
  const [selectedBasketId, setSelectedBasketId] = useState<number | null>(null);
  // const [basketIdError, setBasketIdError] = useState<string>('');
  const [editSipModalStatus, setEditSipModalStatus] = useState<boolean>(false);
  const [basketInfoModalStatus, setBasketInfoModalStatus] = useState<boolean>(false);

  // useEffect(() => {
  //   setBasketIdError('');
  // }, [selectedBasketId]);

  useEffect(() => {
    setGoalData(props.route.params?.goal_data);
    console.log('goal_data', props.route.params?.goal_data);
  }, [props.route.params?.goal_data]);

  //Function to handle continue
  const _handleContinue = () => {
    console.log('button:::', props.route.params?.goal_data);
    // const valid = _validation();
    // if (valid == true) {
    //   navigation.navigate('goal-invest', {
    //     goal_detail: goalData,
    //   });
    // }
    navigation.navigate('goal-invest', {
      goal_detail: goalData,
    });
  };

  // Function - validation
  // const _validation = () => {
  //   if (selectedBasketId == null) {
  //     setBasketIdError('Please select basket.');
  //     return false;
  //   }
  //   return true;
  // };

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

  //Function to handle the select cards
  const _handleSelectCard = (id: number) => {
    setSelectedBasketId(id);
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
        overScrollMode="never"
        style={[Styles.backgroundColorWhite]}
        showsVerticalScrollIndicator={false}
      >
        {/* status bar */}
        <Statusbar type={1} />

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

          {BASKET_CARDS.map((item) => {
            return (
              <>
                {item.recommended && (
                  <View
                    style={[
                      Styles.alignSelfFlexEnd,
                      Styles.marginRight180,
                      Styles.Width25,
                      Styles.borderTopLeftRadius14,
                      Styles.Height23,
                      Styles.backgroundColorYellowRed,
                      Styles.marginBottomMinus29,
                    ]}
                  />
                )}

                <View
                  style={[
                    Styles.paddingVertical12,
                    item.recommended ? Styles.marginVertical16 : Styles.marginBottom16,
                    Styles.borderRadius16,
                    Styles.borderWidth1,
                    { backgroundColor: item.color, borderColor: item.border },
                  ]}
                >
                  {item.recommended && (
                    <View
                      style={[
                        Styles.alignItemsFlexEnd,
                        Styles.marginTopMinus23,
                        Styles.marginRightMinus5,
                      ]}
                    >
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
                          style={[
                            Styles.Height20,
                            Styles.Width20,
                            Styles.marginLeft8,
                            Styles.marginRight2,
                          ]}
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
                          Recommended
                        </Text>
                      </View>
                    </View>
                  )}
                  <View style={[Styles.paddingHorizontal12]}>
                    <View style={[Styles.row, Styles.spaceBetween, Styles.alignItemsCenter]}>
                      <Image source={item.icon} style={[Styles.Height40, Styles.Width40]} />
                      <TouchableOpacity
                        activeOpacity={0.7}
                        onPress={() => _handleSelectCard(item.id)}
                      >
                        <Icon
                          name={
                            selectedBasketId === item.id ? 'selected-circle' : 'unselected-radio'
                          }
                          size={scaleWidth(16)}
                          color={
                            selectedBasketId === item.id
                              ? COLORS.PRIMARY_COLOR
                              : COLORS.LIGHT_GREYISH
                          }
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
                      {item.name}
                    </Text>
                    <TouchableOpacity
                      activeOpacity={0.7}
                      style={[Styles.row, Styles.alignItemsCenter, Styles.marginTop4]}
                      onPress={() => _handleBasketInfo()}
                    >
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
                          <InlineComponent
                            title={`${item.returns_year}Y returns`}
                            value={item.returns_percentage}
                            type={1}
                          />
                        </View>
                        <View style={[Styles.flexOne]}>
                          <InlineComponent
                            title="Min. investment"
                            icon={true}
                            value={item.min_investment}
                            type={2}
                          />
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
              </>
            );
          })}
          {/* <View>
            <Text
              style={[
                Styles.poppinsRegular,
                Styles.fontSize12,
                Styles.lineHeight16,
                Styles.colorErrorRed,
              ]}
            >
              {'* '}
              {basketIdError}
            </Text>
          </View> */}
        </View>
      </ScrollView>

      <View style={[Styles.backgroundColorWhite, Styles.margin16]}>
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
