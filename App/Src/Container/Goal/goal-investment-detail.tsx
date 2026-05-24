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
import Toast from 'react-native-toast-message';

// manual imports
import { COLORS, CONSTANTS, Styles } from '../../../Theme';
import { CustomNavBar } from '../../Component/Header';
import Images from '../../../Assets/Images';
import { _formatAmount, _formatToRupees } from '../../../Helper/converter';
import Icon from '../../../Assets/icon';
import { scaleHeight, scaleWidth } from '../../../Helper/responsive';
import { PrimaryButton } from '../../Component/Button';
import { BasketInfoModal, EditSipModal } from '../../Component/Modal';
import { Statusbar } from '../../Component/Statusbar';
import { _calculateGoalSip, _calculateLumpsumReturn } from '../../../Helper/functions';
import { Service } from '../../../Service';
import { ScreenLoader } from '../../Component/Others';

// const BASKET_COLOURS = [
//   {
//     color: '#EEFFFA',
//     border: '#D1EBE1',
//   },
//   {
//     color: '#F0F6FF',
//     border: '#CFD2ED',
//   },
// ];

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
  const [editSipModalStatus, setEditSipModalStatus] = useState<boolean>(false);
  const [basketInfoModalStatus, setBasketInfoModalStatus] = useState<boolean>(false);
  const [baskets, setBaskets] = useState<any>([]);
  const [recommendedBaskets, setRecommendedBaskets] = useState<any>([]);
  const [showBaskets, setShowBaskets] = useState<boolean>(false);
  const [targetGoalAmount, setTargetGoalAmount] = useState<number>(
    props.route.params?.goal_data?.target_amount,
  );
  const [tenure, setTenure] = useState<number>(props.route.params?.goal_data?.target_year);
  const [sip, setSip] = useState<number>(0);
  const [lumpsum, setLumpsum] = useState<number>(0);
  const [corpus, setCorpus] = useState<number>(0);
  const [returnRate, setReturnrate] = useState<any>(0);
  const [screenLoader, setScreenLoader] = useState<boolean>(true);
  const [description, setDescription] = useState<string>('');
  const [features, setFeatures] = useState<any>([]);

  useEffect(() => {
    _getGoalBasketsList(props.route.params?.goal_id, props.route.params?.goal_data?.target_year);
    setGoalData(props.route.params?.goal_data);
    // setBaskets(props.route.params?.goal_data?.baskets);
    setTenure(props.route.params?.goal_data?.target_year);
    setTargetGoalAmount(props.route.params?.goal_data?.target_amount);

    console.log('goal_data', props.route.params?.goal_data);
    // _calculateSipLumpsum();
  }, [props.route.params?.goal_data]);

  useEffect(() => {
    if (
      (recommendedBaskets && recommendedBaskets?.length > 0) ||
      (baskets && baskets?.length > 0)
    ) {
      _calculateSipLumpsum();
    }
  }, [baskets, recommendedBaskets]);

  const _calculateSipLumpsum = () => {
    const corpus_amount = props.route.params?.goal_data?.target_amount;
    const target_year = props.route.params?.goal_data?.target_year;
    const return_rate =
      recommendedBaskets?.length > 0
        ? recommendedBaskets[0]?.return_percentage
        : baskets[0]?.return_percentage;
    setReturnrate(return_rate);
    const lumpsum_amount = props.route.params?.goal_data?.one_time_investment;
    const calculate_lumpsum = _calculateLumpsumReturn(lumpsum_amount, target_year, return_rate);
    console.log(' calculate_lumpsum', calculate_lumpsum);
    setLumpsum(Number(calculate_lumpsum));
    const sip_ =
      corpus_amount - lumpsum_amount > 0
        ? _calculateGoalSip(corpus_amount - lumpsum_amount, target_year, return_rate)
        : 0;
    console.log('corpus1:::', corpus, 'year 1::::', target_year, 'returns1:::', return_rate);
    console.log('SIP :::: ', sip_);

    // setting values
    setSip(Number(sip_));
    setCorpus(corpus_amount - lumpsum_amount);
  };

  //Function to handle continue
  const _handleContinue = () => {
    console.log('button:::', props.route.params?.goal_data);
    const valid = _validation();
    const allBaskets = [...(recommendedBaskets || []), ...(baskets || [])];
    if (valid == true) {
      const selectedBasket = allBaskets.find((b: any) => b.basket_style_id === selectedBasketId);
      navigation.navigate('goal-invest', {
        goal_detail: goalData,
        selected_basket: {
          id: selectedBasket?.basket_style_id,
          name: selectedBasket?.name,
          image: selectedBasket?.image,
        },
        type: 1,
        min_sip: goalData?.min_sip,
        min_lumpsum: goalData?.min_lumpsum,
      });
    }
    // navigation.navigate('goal-invest', {
    //   goal_detail: goalData,
    // });
  };

  // Function - validation
  const _validation = () => {
    if (selectedBasketId == null) {
      Toast.show({ type: 'failure', text1: 'Please select a basket to continue.' });
      return false;
    }
    return true;
  };

  //Function to handle the edit button
  const _handleLumpsumEdit = () => {
    setEditSipModalStatus(true);
  };

  //Function to handle the sip edit
  const _handleSipEdit = () => {
    setEditSipModalStatus(true);
  };

  const _handleGoalUpdate = (
    goalAmount: number,
    targetYear: number,
    sip_amount: number,
    lumpsum_amount: number,
  ) => {
    setTargetGoalAmount(goalAmount);
    setTenure(targetYear);
    setSip(sip_amount);
    setLumpsum(lumpsum_amount);
  };

  //Function to handle the high growth detail
  const _handleViewBasketDetails = (id: number) => {
    navigation.navigate('goal-basket-detail', { basket_id: id });
  };

  //Function to handle the select cards
  const _handleSelectCard = (id: number, returns: number) => {
    setSelectedBasketId(id);
    // setSelectedBasketIndex(index);
    setReturnrate(returns);
    setTargetGoalAmount(props.route.params?.goal_data?.target_amount);

    // calculate SIP values based on basket
    const target_year = tenure;
    const return_rate = returns;
    const sip_ = corpus > 0 ? _calculateGoalSip(corpus, target_year, return_rate) : 0;
    console.log('corpus2:::', corpus, 'year 2::::', target_year, 'returns2:::', return_rate);
    const calculate_lumpsum = _calculateLumpsumReturn(lumpsum, target_year, return_rate);
    console.log('SIP :::: ', sip_);
    setReturnrate(return_rate);
    setSip(Number(sip_));
    setLumpsum(Number(calculate_lumpsum));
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
  const _handleBasketInfo = (item: any) => {
    setBasketInfoModalStatus(true);
    setDescription(item?.description);
    setFeatures(item?.features);
  };

  // Function - handle show more
  const _handleShowMore = () => {
    setShowBaskets(!showBaskets);
  };

  // API Function - get baskets list
  async function _getGoalBasketsList(id: number, tenure_year: number) {
    const get = false;
    const api = 'goal/list-goal-basket';
    const token = null;
    const params = {
      investment_style: id,
      tenure: tenure_year,
    };
    try {
      const response = await Service(get, api, params, token);
      console.log(api, '==>', JSON.stringify(response), 'params ==>', JSON.stringify(params));
      if (response.status_code == 200) {
        setBaskets(response?.data?.baskets);
        setRecommendedBaskets(response?.data?.recommended_basket);
        if (response?.data?.recommended_basket?.length >= 1) {
          setSelectedBasketId(response?.data?.recommended_basket[0]?.basket_style_id);
        } else {
          setSelectedBasketId(response?.data?.baskets[0]?.basket_style_id);
        }
      } else {
        setBaskets([]);
      }
      setScreenLoader(false);
    } catch (err) {
      console.log('Something went wrong', err);
      setScreenLoader(false);
    }
  }

  //IN-LINE Component
  const InlineComponent: React.FC<{
    title: string;
    value: string;
    icon: boolean;
    type: number;
    color: any;
  }> = ({ title, value, icon, type, color }) => {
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
              type == 1 ? color : Styles.colorBlack,
              Styles.poppinsSemiBold,
            ]}
          >
            {value}
          </Text>
        </View>
      </View>
    );
  };

  // INLINE- Component
  const BasketCard: React.FC<{ item: any }> = ({ item }) => {
    return (
      <View>
        {item.is_recommended && (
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
            item.is_recommended ? Styles.marginVertical16 : Styles.marginBottom16,
            Styles.borderRadius16,
            Styles.borderWidth1,
            { backgroundColor: item?.bg_color, borderColor: item?.border },
          ]}
        >
          {item?.is_recommended && (
            <View
              style={[Styles.alignItemsFlexEnd, Styles.marginTopMinus23, Styles.marginRightMinus5]}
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
                  Recommended
                </Text>
              </View>
            </View>
          )}
          <TouchableOpacity
            activeOpacity={0.8}
            style={[Styles.paddingHorizontal12]}
            onPress={() => _handleSelectCard(item?.basket_style_id, item?.return_percentage)}
          >
            <View style={[Styles.row, Styles.spaceBetween, Styles.alignItemsCenter]}>
              <Image
                source={{ uri: item?.image }}
                style={[Styles.Height40, Styles.Width40, Styles.borderRadius106]}
              />
              <View>
                <Icon
                  name={
                    selectedBasketId === item?.basket_style_id
                      ? 'selected-circle'
                      : 'unselected-radio'
                  }
                  size={scaleWidth(16)}
                  color={
                    selectedBasketId === item?.basket_style_id
                      ? COLORS.PRIMARY_COLOR
                      : COLORS.LIGHT_GREYISH
                  }
                />
              </View>
            </View>
            <Text
              style={[
                Styles.fontSize14,
                Styles.lineHeight18,
                Styles.poppinsSemiBold,
                Styles.colorBlack,
              ]}
            >
              {item?.name}
            </Text>
            <TouchableOpacity
              activeOpacity={0.7}
              style={[Styles.row, Styles.alignItemsCenter, Styles.marginTop4]}
              onPress={() => _handleBasketInfo(item?.why_choose)}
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
                    title={`${item.return_year} returns`}
                    value={`${item.return_percentage}%`}
                    color={
                      item.return_percentage > 0
                        ? Styles.colorSuccessGreen
                        : item.return_percentage < 0
                        ? Styles.colorErrorRed
                        : Styles.colorBlack
                    }
                    type={1}
                  />
                </View>
                <View style={[Styles.flexOne]}>
                  <InlineComponent
                    title="Min. investment"
                    icon={true}
                    value={_formatToRupees(item.min_investment)}
                    type={2}
                  />
                </View>
              </View>

              <TouchableOpacity
                activeOpacity={0.7}
                style={[Styles.justifyFlexEnd, Styles.row, Styles.flexOne, Styles.alignItemsCenter]}
                onPress={() => _handleViewBasketDetails(item?.basket_style_id)}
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
          </TouchableOpacity>
        </View>
      </View>
    );
  };

  return (
    <SafeAreaView
      style={[Styles.flexOne, Styles.backgroundColorWhite]}
      forceInset={CONSTANTS.forceInset}
    >
      {/* status bar */}
      <Statusbar type={1} />

      {/* navigation bar */}
      <View style={[Styles.paddingTop12, Styles.paddingHorizontal16]}>
        <CustomNavBar navigationEnabled={true} type={1} />
      </View>

      {screenLoader == true ? (
        <View style={[Styles.flexOne, Styles.center]}>
          <ScreenLoader type={2} />
        </View>
      ) : (
        <View style={[Styles.paddingHorizontal16, Styles.flexOne]}>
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
                  {goalData?.goal_name}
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
                    ₹{_formatAmount(targetGoalAmount)}{' '}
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
                        {tenure} years
                      </Text>
                    </Text>
                  </Text>
                </Text>
              </View>
              <View style={[Styles.paddingBottom16]}>
                <Image
                  source={{ uri: goalData?.goal_image }}
                  style={[Styles.Height74, Styles.Width110, Styles.resizeModeContain]}
                />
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
                    ₹{_formatToRupees(lumpsum)}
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
                    ₹{_formatToRupees(sip)}/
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
          {/* </View> */}
          <ScrollView
            keyboardShouldPersistTaps={'always'}
            bounces={false}
            overScrollMode="never"
            style={[Styles.backgroundColorWhite]}
            showsVerticalScrollIndicator={false}
          >
            <Text
              style={[
                Styles.fontSize16,
                Styles.lineHeight20,
                Styles.poppinsSemiBold,
                Styles.colorBlack,
                Styles.marginBottom16,
              ]}
            >
              Recommended Baskets
            </Text>
            <View style={[]}>
              {recommendedBaskets?.map((item: any, index: number) => {
                // const { color, border } = BASKET_COLOURS[index % BASKET_COLOURS.length];
                return (
                  <>
                    <BasketCard item={item} index={index} />
                  </>
                );
              })}
            </View>
            {recommendedBaskets?.length >= 1 && (
              <TouchableOpacity
                style={[Styles.center, Styles.marginBottom16]}
                activeOpacity={0.7}
                onPress={_handleShowMore}
              >
                <Text
                  style={[
                    Styles.fontSize14,
                    Styles.lineHeight16,
                    Styles.poppinsRegular,
                    Styles.colorPrimary,
                    Styles.textAlignCenter,
                  ]}
                >
                  {showBaskets == true ? 'Show less' : 'Show more'}
                </Text>
              </TouchableOpacity>
            )}
            {(showBaskets || recommendedBaskets?.length < 1) && (
              <View style={[]}>
                {baskets?.map((item: any, index: number) => {
                  // const { color, border } = BASKET_COLOURS[index % BASKET_COLOURS.length];
                  return (
                    <>
                      <BasketCard item={item} index={index} />
                    </>
                  );
                })}
              </View>
            )}
          </ScrollView>
        </View>
      )}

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
      {editSipModalStatus && (
        <EditSipModal
          goalName={goalData?.goal_name}
          targetAmount={targetGoalAmount}
          targetYear={tenure}
          lumpsum={goalData?.one_time_investment}
          sip={sip}
          image={goalData?.goal_image}
          show={editSipModalStatus}
          returnRate={returnRate}
          onClose={_handleCloseModal}
          onUpdateGoal={_handleGoalUpdate}
        />
      )}

      {/* set basket info modal */}
      {basketInfoModalStatus && (
        <BasketInfoModal
          show={basketInfoModalStatus}
          onClose={_handleCloseBasketInfoModal}
          description={description}
          features={features}
        />
      )}
    </SafeAreaView>
  );
};

export default GoalInvestmentDetail;
