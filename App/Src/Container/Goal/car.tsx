/* File : car.tsx
 * Description :car goal screen
 * Author URI : https://evoqins.com
 * Integrations :NIL
 * Version : v1.1
 */
import React, { useEffect, useRef, useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  ImageBackground,
  TouchableOpacity,
  Image,
  TextInput,
  TouchableWithoutFeedback,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

// manual import
import { Styles } from '../../../Theme';
import Images from '../../../Assets/Images';
import Icon from '../../../Assets/icon';
import { scaleWidth } from '../../../Helper/responsive';
import { RouteProp } from '@react-navigation/native';
import { PrimaryButton } from '../../Component/Button';
import { Statusbar } from '../../Component/StatusBar';
// import { StackNavigationProp } from '@react-navigation/stack';
import { CustomNavBar } from '../../Component/Header';
import { AmountInput, Slider } from '../../Component/FormElements';
import { Animated } from 'react-native';
import { _formatToRupees } from '../../../Helper/converter';
import { CalculateInvestmentModal } from '../../Component/Modal';
import { _getGoalDetail } from '../../../Helper';

// define types
// type RootStackParamList = Record<string, undefined>;

// define navigation type
// type NavigationType = StackNavigationProp<RootStackParamList>;

// Define the parameter types for each screen in the stack
type CarRouteProp = RouteProp<any, any>;

// Define the type for component props
type CarRouteProps = {
  route: CarRouteProp;
};

const Car: React.FC<CarRouteProps> = (props: CarRouteProps) => {
  // navigation declaration
  // const navigation = useNavigation<NavigationType>();

  //useRef variables
  const amountRef = useRef<TextInput>(null);
  const oneTimeAmountRef = useRef<TextInput>(null);

  //animated variables
  const translateX = useRef(new Animated.Value(0)).current;

  // useState variables
  const [goalId, setGoalId] = useState<number>(props.route.params?.goal_type_id);
  // const [goalData, setGoalData] = useState<any>(props.route.params?.data[0]);
  const [goalDetail, setGoalDetail] = useState<any>({});
  const [amount, setAmount] = useState<string>('');
  const [focusId, setFocusId] = useState<string>('');
  const [amountError, setAmountError] = useState<string>('');
  const [oneTimeAmount, setOneTimeAmount] = useState<string>('');
  const [oneTimeAmountError, setOneTimeAmountError] = useState<string>('');
  const [tenure, setTenure] = useState<number>(30);
  const [isToggleYes, isSetToggleYes] = useState<boolean>(true);
  const [isCheckBox, setIsCheckBox] = useState<boolean>(false);
  const [calculateModalStatus, setCalculateModalStatus] = useState<boolean>(false);

  useEffect(() => {
    setGoalId(props.route.params?.goal_type_id);
    console.log('goalData:::', goalId);
  }, [props.route.params?.goal_type_id]);

  useEffect(() => {
    _goalDetail(goalId);
    console.log(goalDetail);
  }, [goalId]);

  useEffect(() => {
    setAmountError('');
  }, [amount]);

  useEffect(() => {
    setOneTimeAmountError('');
  }, [oneTimeAmount]);

  // Function - focus
  const _onFocusAnimation = (val: string) => {
    setFocusId(val);
  };

  // Function - handle blur
  const _onBlurAnimation = () => {
    setFocusId('');
  };

  // handling tenure slider
  const _handleSipSlider = (value: number) => {
    setTenure(value);
  };

  //Function to handle toggle button
  const _handleToggle = () => {
    isSetToggleYes((prev) => !prev);
    Animated.timing(translateX, {
      toValue: isToggleYes ? scaleWidth(16) : scaleWidth(0.4), // Adjust according to width
      duration: 250,
      useNativeDriver: true,
    }).start();
  };

  const _handleCheckBox = () => {
    setIsCheckBox((prev) => !prev);
  };

  // Function - close biometric modal
  const _handleCloseModal = () => {
    setCalculateModalStatus(false);
  };

  //Function to validate
  const _validation = () => {
    console.log('isSetToggleYes:', isSetToggleYes);

    if (amount.length == 0) {
      setAmountError('Please enter the amount');
      amountRef.current?.focus();
      return false;
    }
    if (isToggleYes == false) {
      if (oneTimeAmount.length == 0) {
        setOneTimeAmountError('Please enter the amount');
        oneTimeAmountRef.current?.focus();
        return false;
      }
    }
    return true;
  };

  //Function to handle continue
  const _handleContinue = () => {
    const is_valid = _validation();
    if (is_valid == true) {
      setCalculateModalStatus(true);
      setTimeout(() => {
        setCalculateModalStatus(false);
        // navigation.navigate('goal-investment-detail', { goal_data: goalData });
      }, 2000);
    }
  };

  // API Function - get goal detail
  async function _goalDetail(goal_id: number) {
    try {
      const params = { goal_id: goal_id, is_invested: false };
      const response = await _getGoalDetail(params);
      console.log('response ::=>', JSON.stringify(response));
      if (response.status_code == 200) {
        setGoalDetail(response.data);
        // let meta_data = response.data.admin_configured.meta_data;
        // let user_configured = response.data.user_configured;

        // setGoalData(response.data.admin_configured);
        // setMetaData(response.data.admin_configured.meta_data);

        // if (response.data.is_configured == true) {
        //     setInflation(user_configured.inflation_rate);
        //     setAmount(user_configured.corpus_amount_without_inflation);
        //     setYear(user_configured.tenure);
        //     if (user_configured.lumpsum > 0) {
        //         setActiveLumpsum(true);
        //     }
        //     // safety check
        //     if (isNaN(user_configured.lumpsum) == false) {
        //         setLumpsum(user_configured.lumpsum);
        //     }
        //     setSip(user_configured.sip);
        //     setSelectedBasket(response.data.investment_style);
        // } else {
        //     setInflation(meta_data.inflation_rate);
        //     // setAmount(meta_data.expected_corpus.default);
        //     setAmount(meta_data?.expected_corpus?.min);
        //     setYear(meta_data.tenure.default);
        //     setLumpsum(0);
        // }
        // setScreenLoader(false);
      }
    } catch (err) {
      console.log('Something went wrong while fetching data. ', err);
      // setScreenLoader(false);
    }
  }
  return (
    <SafeAreaView style={[Styles.flexGrowOne, Styles.backgroundColorDark]} edges={['top']}>
      <View style={[Styles.flexOne]}>
        <Statusbar type={3} />
        <ImageBackground source={Images.basket_detail_bg} style={[Styles.Width360, Styles.flexOne]}>
          <ScrollView
            style={[Styles.flexOne]}
            keyboardShouldPersistTaps={'always'}
            bounces={false}
            overScrollMode="never"
            showsVerticalScrollIndicator={false}
            contentContainerStyle={[Styles.flexGrowOne, Styles.paddingTop12]}
          >
            <View style={[Styles.marginLeft16]}>
              <CustomNavBar type={2} navigationEnabled={true} paddingBottom={true} />
            </View>
            <View style={[Styles.rowSpace, Styles.paddingHorizontal16]}>
              <View style={[Styles.justifyCenter]}>
                <Text
                  style={[
                    Styles.poppinsMedium,
                    Styles.fontSize16,
                    Styles.lineHeight24,
                    Styles.colorWhite,
                  ]}
                >
                  Invest for your
                </Text>
                <Text
                  style={[
                    Styles.poppinsSemiBold,
                    Styles.fontSize18,
                    Styles.lineHeight24,
                    Styles.colorWhite,
                  ]}
                >
                  Dream Car
                </Text>
              </View>
              <Image
                source={Images.car}
                style={[
                  Styles.Height89,
                  Styles.Width133,
                  Styles.resizeModeContain,
                  { marginBottom: -9 },
                ]}
              />
            </View>
            <View
              style={[
                Styles.backgroundColorWhite,
                Styles.padding16,
                Styles.flexOne,
                Styles.borderTopLeftRadius16,
                Styles.borderTopRightRadius16,
              ]}
            >
              <Text
                style={[
                  Styles.fontSize12,
                  Styles.lineHeight20,
                  Styles.poppinsMedium,
                  Styles.colorBlack,
                ]}
              >
                Enter details
              </Text>
              <View style={[Styles.marginTop12]}>
                <AmountInput
                  id="amount"
                  type={3}
                  label={`Got a dream car in mind? What’s the price tag?`}
                  value={amount.length > 0 ? _formatToRupees(amount) : amount}
                  placeHolder="70,00,000"
                  autoCapitalize="none"
                  focusId={focusId}
                  isMandatory={true}
                  editable={true}
                  inputRef={amountRef}
                  returnKeyType="done"
                  secureTextEntry={false}
                  autoFocus={false}
                  maxLength={14}
                  error={amountError}
                  onFocus={() => _onFocusAnimation('phone')}
                  onBlur={() => _onBlurAnimation()}
                  onSubmitEditing={() => amountRef.current?.focus()}
                  onChangeText={(val: string) => setAmount(val)}
                  autoCompleteType="off"
                />
              </View>
              <View style={[Styles.marginTop20]}>
                <Slider
                  min={1}
                  max={50}
                  values={[tenure]}
                  title={'By when do you want to achieve this?'}
                  step={1}
                  valueType={'year'}
                  type={1}
                  isMandatory={true}
                  sliderLength={scaleWidth(328)}
                  onValuesChange={(value: number) => _handleSipSlider(value)}
                />
              </View>
              <View style={[Styles.marginTop20, Styles.rowSpaceCenter]}>
                <Text
                  style={[
                    Styles.poppinsRegular,
                    Styles.fontSize12,
                    Styles.lineHeight16,
                    Styles.colorBlack,
                  ]}
                >
                  Have funds ready for a one-time investment?
                </Text>
                <TouchableWithoutFeedback onPress={_handleToggle} style={[Styles.flexOne]}>
                  <View
                    style={[
                      Styles.Width32,
                      Styles.Height16,
                      Styles.borderRadius20,
                      Styles.padding1,
                      isToggleYes == true
                        ? Styles.backgroundColorGrey
                        : Styles.backgroundPrimaryColor,
                    ]}
                  >
                    <Animated.View
                      style={[
                        Styles.Width14,
                        Styles.Height14,
                        Styles.backgroundColorWhite,
                        Styles.borderRadius20,
                        { zIndex: 1, transform: [{ translateX }] },
                      ]}
                    />
                  </View>
                </TouchableWithoutFeedback>
              </View>

              {isToggleYes != true && (
                <View style={[Styles.marginTop6]}>
                  <AmountInput
                    id="one-time-investment"
                    value={
                      oneTimeAmount.length > 0 ? _formatToRupees(oneTimeAmount) : oneTimeAmount
                    }
                    type={3}
                    placeHolder="70,00,000"
                    autoCapitalize="none"
                    focusId={focusId}
                    // isMandatory={true}
                    editable={true}
                    inputRef={oneTimeAmountRef}
                    returnKeyType="done"
                    secureTextEntry={false}
                    maxLength={10}
                    error={oneTimeAmountError}
                    onFocus={() => _onFocusAnimation('phone')}
                    onBlur={() => _onBlurAnimation()}
                    onSubmitEditing={() => oneTimeAmountRef.current?.focus()}
                    onChangeText={(val: string) => setOneTimeAmount(val)}
                    autoCompleteType="off"
                  />
                </View>
              )}

              <View
                style={[
                  Styles.marginTop20,
                  Styles.backgroundColorLightCyan,
                  Styles.borderRadius16,
                  Styles.paddingHorizontal10,
                  Styles.paddingVertical10,
                ]}
              >
                <View style={[Styles.row]}>
                  {/* <Icon name={'note'} size={scaleWidth(16)} style={[Styles.paddingRight8]} /> */}
                  <Image
                    source={Images.note_icon}
                    // size={scaleWidth(16)}
                    style={[
                      Styles.paddingRight8,
                      Styles.Height14,
                      Styles.Width14,
                      { tintColor: '#1D1D1B' },
                    ]}
                  />
                  <View style={Styles.marginLeft4}>
                    <Text
                      style={[
                        Styles.fontSize10,
                        Styles.lineHeight14,
                        Styles.poppinsRegular,
                        Styles.colorBlack,
                      ]}
                    >
                      {`With an inflation rate of 6.5%, your bike's value will be`}
                      {`\n`}
                      <Text
                        style={[
                          Styles.fontSize10,
                          Styles.lineHeight14,
                          Styles.interSemiBold,
                          Styles.colorBlack,
                        ]}
                      >
                        ₹1.35 crores
                      </Text>{' '}
                      after 2 years
                    </Text>
                  </View>
                </View>

                <View
                  style={[
                    Styles.Height1,
                    Styles.backgroundColorWhite,
                    Styles.borderRadius1,
                    Styles.marginVertical8,
                  ]}
                />

                <View style={[Styles.row, Styles.alignItemsCenter]}>
                  <TouchableOpacity activeOpacity={0.7} onPress={() => _handleCheckBox()}>
                    <Icon
                      name={isCheckBox ? 'selected' : 'unselected'}
                      size={scaleWidth(16)}
                      style={[
                        Styles.paddingRight8,
                        isCheckBox ? Styles.colorPrimary : Styles.colorGray,
                      ]}
                    />
                  </TouchableOpacity>
                  <Text
                    style={[
                      Styles.fontSize10,
                      Styles.lineHeight14,
                      Styles.poppinsRegular,
                      Styles.colorBlack,
                      Styles.Width280,
                    ]}
                  >
                    Adjust my goal with inflation
                  </Text>
                </View>
              </View>
            </View>
          </ScrollView>
          <View style={[Styles.padding16, Styles.backgroundColorWhite]}>
            <PrimaryButton
              label="See my investment plan"
              type={1}
              isDisabled={false}
              loading={false}
              card={false}
              onPress={_handleContinue}
            />
          </View>
        </ImageBackground>
      </View>
      {calculateModalStatus && (
        <CalculateInvestmentModal show={calculateModalStatus} onClose={_handleCloseModal} />
      )}
    </SafeAreaView>
  );
};

export default Car;
