/* File : retirement.tsx
 * Description :retirement goal screen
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
  Image,
  TextInput,
  TouchableWithoutFeedback,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

// manual import
import { Styles } from '../../../Theme';
import Images from '../../../Assets/Images';
import { scaleWidth } from '../../../Helper/responsive';
import { RouteProp, useNavigation } from '@react-navigation/native';
import { PrimaryButton } from '../../Component/Button';
import { Statusbar } from '../../Component/Statusbar';
import { StackNavigationProp } from '@react-navigation/stack';
import { CustomNavBar } from '../../Component/Header';
import { AmountInput, Slider } from '../../Component/FormElements';
import { Animated } from 'react-native';
import { _formatAmount, _formatToRupees } from '../../../Helper/converter';
import { CalculateInvestmentModal } from '../../Component/Modal';
import { _calculateInflation, _getGoalDetail } from '../../../Helper';
import { ScreenLoader } from '../../Component/Others';
import { Service } from '../../../Service';
import Toast from 'react-native-toast-message';

// define types
type RootStackParamList = Record<string, undefined>;

// define navigation type
type NavigationType = StackNavigationProp<RootStackParamList>;

// Define the parameter types for each screen in the stack
type RetirementProp = RouteProp<any, any>;

// Define the type for component props
type RetirementProps = {
  route: RetirementProp;
};

const Retirement: React.FC<RetirementProps> = (props: RetirementProps) => {
  // navigation declaration
  const navigation = useNavigation<NavigationType>();

  //useRef variables
  const monthlyExpenseRef = useRef<TextInput>(null);
  const oneTimeAmountRef = useRef<TextInput>(null);

  //animated variables
  const translateX = useRef(new Animated.Value(0)).current;

  // useState variables
  const [goalId, setGoalId] = useState<number>(props.route.params?.goal_type_id);
  const [goalDetail, setGoalDetail] = useState<any>({});
  const [metaData, setMetaData] = useState<any>({});
  const [inflation, setInflation] = useState<number>(0);
  const [corpusAmount, setCorpusAmount] = useState<number>(0);
  const [monthlyExpense, setMonthlyExpense] = useState<number>(0);
  const [focusId, setFocusId] = useState<string>('');
  const [amountError, setAmountError] = useState<string>('');
  const [lumpsum, setLumpsum] = useState<number>(0);
  const [lumpsumError, setLumpsumError] = useState<string>('');
  const [currentAge, setCurrentAge] = useState<number>(24);
  const [retirementAge, setRetirementAge] = useState<number>(35);
  const [isToggleYes, isSetToggleYes] = useState<boolean>(false);
  const [isCheckBox, setIsCheckBox] = useState<boolean>(false);
  const [calculateModalStatus, setCalculateModalStatus] = useState<boolean>(false);
  const [screenLoader, setScreenLoader] = useState<boolean>(true);
  const [tenure, setTenure] = useState<number>(0);
  const [targetAmount, setTargetAmount] = useState<number>(0);
  const [apiLoading, setApiLoading] = useState<boolean>(false);

  useEffect(() => {
    setGoalId(props.route.params?.goal_type_id);
    _goalDetail(props.route.params?.goal_type_id);
    console.log('goalData:::', goalId);
  }, [props.route.params?.goal_type_id]);

  // useEffect(() => {
  //   _goalDetail(goalId);
  // }, [goalId, isFocused]);

  useEffect(() => {
    setAmountError('');
  }, [monthlyExpense]);

  useEffect(() => {
    setLumpsumError('');
  }, [lumpsum]);

  useEffect(() => {
    Toast.hide();
    const investment_year = retirementAge - currentAge;
    if (!screenLoader) {
      if (
        monthlyExpense >= metaData.expected_corpus?.min &&
        investment_year > 0 &&
        currentAge >= metaData.current_age.min &&
        retirementAge >= metaData.tenure?.min &&
        inflation
      ) {
        setTenure(investment_year);
        _calculateCorpus();
      } else {
        // console.log('retirementAge ::=>', metaData.expected_corpus?.max);
        if (monthlyExpense < metaData.expected_corpus?.min) {
          Toast.show({
            type: 'failure',
            text1: `Minimum monthly expenses should be ₹${_formatToRupees(
              metaData.expected_corpus?.min,
            )}`,
          });
        } else if (retirementAge < metaData.tenure?.min) {
          Toast.show({
            type: 'failure',
            text1: 'Retirement age should not be less than the minimum retirement age.',
          });
        } else if (retirementAge == currentAge) {
          Toast.show({
            type: 'failure',
            text1: 'Retirement age and current age should not be the same.',
          });
        } else if (currentAge < metaData.current_age?.min) {
          Toast.show({
            type: 'failure',
            text1: 'Current age should not be less than the minimum current age.',
          });
        } else if (retirementAge < currentAge) {
          Toast.show({
            type: 'failure',
            text1: 'Current age should not be greater than the retirement age.',
          });
        }
        setCorpusAmount(0);
        setTenure(0);
      }
    }
  }, [retirementAge, monthlyExpense, currentAge, metaData, screenLoader]);

  // calculate reach amount
  useEffect(() => {
    if (Object.keys(metaData).length != 0 && tenure > 0 && inflation) {
      const corpus_amount = corpusAmount;
      const inflation_amount = _calculateInflation(corpus_amount, inflation, tenure);
      console.log(
        'corpus_amount==>',
        corpus_amount,
        'inflation ==>',
        inflation,
        'tenure ==>',
        tenure,
        'inflation_amount ==>',
        inflation_amount,
      );
      setTargetAmount(inflation_amount);
    }
  }, [corpusAmount]);

  // Function - focus
  const _onFocusAnimation = (val: string) => {
    setFocusId(val);
  };

  // Function - handle blur
  const _onBlurAnimation = () => {
    setFocusId('');
  };

  // handling currentAge slider
  const _handleAgeSlider = (value: number, type: number) => {
    if (type == 1) {
      setCurrentAge(value);
    } else {
      setRetirementAge(value);
    }
  };

  //Function to handle toggle button
  const _handleToggle = () => {
    isSetToggleYes((prev) => !prev);
    Animated.timing(translateX, {
      toValue: isToggleYes == false ? scaleWidth(16) : scaleWidth(0.4), // Adjust according to width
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

    if (monthlyExpense <= 0 || monthlyExpense == null) {
      setAmountError('Please enter the monthly expense');
      monthlyExpenseRef.current?.focus();
      return false;
    }
    if (isToggleYes == true) {
      if (lumpsum <= 0) {
        setLumpsumError('Please enter the amount');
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
      setApiLoading(true);
      setCalculateModalStatus(true);
      _setGoal();
    }
  };

  // API Function - get goal detail
  async function _goalDetail(investment_type_id: number) {
    try {
      const params = { investment_type_id: investment_type_id, is_invested: false };
      const response = await _getGoalDetail(params);
      console.log('retirement response => ', JSON.stringify(response), JSON.stringify(params));
      if (response?.status_code == 200) {
        setGoalDetail(response?.data);
        const meta_data = response?.data?.admin_configured?.meta_data;
        const user_configured = response?.data?.user_configured;

        if (response?.data?.is_configured == true) {
          setMetaData(response?.data?.user_configured?.meta_data);
          setInflation(user_configured?.meta_data?.inflation_rate);
          setMonthlyExpense(user_configured?.additional_data?.monthly_expense);
          setRetirementAge(user_configured?.additional_data?.retirement_age);
          setCurrentAge(user_configured?.additional_data?.current_age);
          // safety check
          if (isNaN(user_configured?.lumpsum) == false) {
            setLumpsum(user_configured?.lumpsum);
          }
          // if (user_configured.lumpsum > 0) {
          //     setActiveLumpsum(true);
          // }
          // setSelectedBasket(response.data.investment_style);
        } else {
          setMetaData(response?.data?.admin_configured?.meta_data);
          setInflation(meta_data?.inflation_rate);
          // setMonthlyExpense(meta_data.expected_corpus.default);
          setMonthlyExpense(meta_data?.expected_corpus?.min);
          setRetirementAge(meta_data?.tenure?.default);
          setCurrentAge(meta_data?.current_age?.default);
          // setInvestAmount(meta_data.expected_corpus.default);
          setLumpsum(0);
        }
        setScreenLoader(false);
      }
    } catch (err) {
      console.log('Something went wrong while fetching data. ', err);
      setScreenLoader(false);
    }
  }

  async function _calculateCorpus() {
    const get = false;
    const api = 'goal/calculate-corpus';
    const token = null;
    const params = {
      current_age: currentAge,
      retirement_age: retirementAge,
      monthly_expenses: monthlyExpense,
      inflation: inflation,
      goal_id: goalId,
    };
    try {
      const response = await Service(get, api, params, token);
      console.log(api, '==>', JSON.stringify(response), 'params ==> ', JSON.stringify(params));
      if (response.status_code == 200) {
        setCorpusAmount(response.data.corpus_amount);
      } else {
        Toast.show({ type: 'failure', text1: response.message });
      }
      setScreenLoader(false);
    } catch (err) {
      console.log('Something went wrong while fetching data. ', err);
      setScreenLoader(false);
    }
  }

  // API Function - set goal
  async function _setGoal() {
    const get = false;
    const api = 'goal/set';
    const token = null;
    const params = {
      monthly_expenses: monthlyExpense,
      investment_type_id: goalId,
      tenure: retirementAge,
      target_value: isCheckBox ? Number(targetAmount) : Number(corpusAmount),
      initial_target_value: isCheckBox ? Number(targetAmount) : Number(corpusAmount),
      one_time_investment: isToggleYes == true ? lumpsum : 0,
      existing_investment: isToggleYes,
      is_inflation_adjusted: isCheckBox,
      current_age: currentAge,
      investment_for: 'Self',
    };
    try {
      const response = await Service(get, api, params, token);
      console.log(api, '==>', JSON.stringify(response), 'params ==>', JSON.stringify(params));
      if (response.status_code == 200) {
        setCalculateModalStatus(true);
        setTimeout(() => {
          setCalculateModalStatus(false);
          navigation.navigate('goal-investment-detail', {
            goal_data: response?.data,
            goal_id: goalId,
          });
        }, 2000);
      } else {
        setCalculateModalStatus(false);
        Toast.show({ type: 'failure', text1: response.message });
      }
      setApiLoading(false);
    } catch (err) {
      console.log('Something went wrong while fetching data', err);
      setApiLoading(false);
    }
  }

  return (
    <View style={[Styles.flexGrowOne, Styles.backgroundColorDark]}>
      <Statusbar type={3} />
      <View style={[Styles.flexOne]}>
        {screenLoader == true ? (
          <View style={[Styles.flexOne, Styles.backgroundColorWhite, Styles.center]}>
            <ScreenLoader type={2} />
          </View>
        ) : (
          <ImageBackground
            source={Images.basket_detail_bg}
            style={[Styles.Width360, Styles.flexOne]}
          >
            <SafeAreaView style={[Styles.flexOne]} edges={['top']}>
              <View style={[Styles.flexOne]}>
                <KeyboardAvoidingView
                  style={[Styles.flexOne]}
                  behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
                >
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
                          Invest for a
                        </Text>
                        <Text
                          style={[
                            Styles.poppinsSemiBold,
                            Styles.fontSize18,
                            Styles.lineHeight24,
                            Styles.colorWhite,
                          ]}
                        >
                          {goalDetail?.admin_configured?.name
                            ? goalDetail?.admin_configured?.name
                            : goalDetail?.user_configured?.name}
                        </Text>
                      </View>
                      <Image
                        source={{
                          uri: goalDetail?.admin_configured?.image
                            ? goalDetail?.admin_configured?.image
                            : goalDetail?.user_configured?.image,
                        }}
                        style={[
                          Styles.Height90,
                          Styles.Width156,
                          Styles.resizeModeContain,
                          { marginBottom: -5 },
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
                          id="monthly-expense"
                          type={3}
                          label={`What’s your Monthly expense?`}
                          value={_formatToRupees(monthlyExpense)}
                          placeHolder="70,00,000"
                          autoCapitalize="none"
                          focusId={focusId}
                          isMandatory={true}
                          editable={true}
                          inputRef={monthlyExpenseRef}
                          returnKeyType="done"
                          secureTextEntry={false}
                          autoFocus={false}
                          maxLength={14}
                          error={amountError}
                          onFocus={() => _onFocusAnimation('monthly-expense')}
                          onBlur={() => _onBlurAnimation()}
                          onSubmitEditing={() => monthlyExpenseRef.current?.focus()}
                          onChangeText={(val: any) => setMonthlyExpense(val)}
                          autoCompleteType="off"
                        />
                      </View>
                      <View style={[Styles.marginTop20]}>
                        <Slider
                          min={metaData?.current_age?.min}
                          max={metaData?.current_age?.max}
                          step={metaData?.current_age?.step}
                          values={[currentAge]}
                          title={'What is your current age'}
                          valueType={'year'}
                          type={1}
                          isMandatory={true}
                          sliderLength={scaleWidth(328)}
                          onValuesChange={(value: number) => _handleAgeSlider(value, 1)}
                        />
                      </View>
                      <View style={[Styles.marginTop20]}>
                        <Slider
                          min={metaData?.tenure?.min}
                          max={metaData?.tenure?.max}
                          values={[retirementAge]}
                          title={'Planning to retire at'}
                          step={metaData?.tenure?.step}
                          valueType={'year'}
                          type={1}
                          isMandatory={true}
                          sliderLength={scaleWidth(328)}
                          onValuesChange={(value: number) => _handleAgeSlider(value, 2)}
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
                              isToggleYes == false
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

                      {isToggleYes != false && (
                        <View style={[Styles.marginTop6]}>
                          <AmountInput
                            id="one-time-investment"
                            value={_formatToRupees(lumpsum)}
                            type={3}
                            placeHolder="70,00,000"
                            autoCapitalize="none"
                            focusId={focusId}
                            // isMandatory={true}
                            editable={true}
                            inputRef={oneTimeAmountRef}
                            returnKeyType="done"
                            secureTextEntry={false}
                            maxLength={18}
                            error={lumpsumError}
                            onFocus={() => _onFocusAnimation('phone')}
                            onBlur={() => _onBlurAnimation()}
                            onSubmitEditing={() => oneTimeAmountRef.current?.focus()}
                            onChangeText={(val: any) => setLumpsum(val)}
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
                              {`With an inflation rate of ${inflation}%, your retirement corpus will be`}
                              {`\n`}
                              <Text
                                style={[
                                  Styles.fontSize10,
                                  Styles.lineHeight14,
                                  Styles.interSemiBold,
                                  Styles.colorBlack,
                                ]}
                              >
                                {/* ₹{_formatAmount(isCheckBox ? targetAmount : corpusAmount)} */}₹
                                {_formatAmount(corpusAmount)}
                              </Text>{' '}
                              after {tenure > 0 ? tenure : 0} {tenure > 1 ? 'years' : 'year'}
                            </Text>
                          </View>
                        </View>

                        {/* <View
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
                    </View> */}
                      </View>
                    </View>
                  </ScrollView>
                </KeyboardAvoidingView>
                <View style={[Styles.padding16, Styles.backgroundColorWhite]}>
                  <PrimaryButton
                    label="See my investment plan"
                    type={1}
                    isDisabled={apiLoading}
                    loading={apiLoading}
                    card={false}
                    onPress={_handleContinue}
                  />
                </View>
              </View>
            </SafeAreaView>
          </ImageBackground>
        )}
      </View>
      {calculateModalStatus && (
        <CalculateInvestmentModal show={calculateModalStatus} onClose={_handleCloseModal} />
      )}
    </View>
  );
};

export default Retirement;
