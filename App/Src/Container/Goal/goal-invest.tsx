/*
 *   File : goal-invest.jsx
 *   Author URI : https://evoqins.com
 *   Description : goal invest screen
 *   Integrations : react-native-toast-message
 *   Version : v1.1
 */

import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  Image,
  TextInput,
  Dimensions,
  TouchableOpacity,
  ImageBackground,
  FlatList,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import LinearGradient from 'react-native-linear-gradient';
import moment from 'moment';
import Accordion from 'react-native-collapsible/Accordion';
import { RouteProp, useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';

// manual imports
import { COLORS, CONSTANTS, Styles } from '../../../Theme';
import { CustomNavBar } from '../../Component/Header';
import Images from '../../../Assets/Images';
import { AmountInput } from '../../Component/FormElements';
import { _formatToRupees } from '../../../Helper/converter';
import { PrimaryButton } from '../../Component/Button';
import { Tabs } from '../../Component/Tabs';
import { AmountChip } from '../../Component/Chips';
import Icon from '../../../Assets/icon';
import { scaleWidth } from '../../../Helper/responsive';
import {
  AccountStatus,
  PaymentMethodModal,
  SIPDateModal,
  SuccessModal,
  VerifyOtpModal,
} from '../../Component/Modal';
import Slider from '../../Component/FormElements/slider';
import { Statusbar } from '../../Component/Statusbar';
import { Service } from '../../../Service';
import Toast from 'react-native-toast-message';
import { useSelector } from 'react-redux';

// define types
type RootStackParamList = {
  portfolio: undefined;
};

// define navigation type
type NavigationType = StackNavigationProp<RootStackParamList>;

// Define the type for navigation props
type GoalInvestRouteProps = RouteProp<any, any>; // Adjust according to your navigation setup

// Define the type for component props
type GoalRouteProps = {
  route: GoalInvestRouteProps;
};

// const PAYMENT_METHOD = [
//   {
//     id: 1,
//     name: 'UPI',
//     image: Images.upi,
//   },
//   {
//     id: 2,
//     name: 'Net Banking',
//     image: Images.net_banking,
//   },
// ];

const TABS = [
  {
    id: 1,
    name: 'Monthly SIP',
  },
  {
    id: 2,
    name: 'Lumpsum',
  },
];

const CHIP_DATA = [
  {
    id: 1,
    name: 500,
  },
  {
    id: 2,
    name: 1000,
  },
  {
    id: 3,
    name: 2000,
  },
  {
    id: 4,
    name: 5000,
  },
  {
    id: 5,
    name: 10000,
  },
];

const LUMPSUM_CHIP_DATA = [
  {
    id: 1,
    name: 5000,
  },
  {
    id: 2,
    name: 10000,
  },
  {
    id: 3,
    name: 20000,
  },
  {
    id: 4,
    name: 30000,
  },
  {
    id: 5,
    name: 50000,
  },
];

const HOLDINGS_DATA = [
  {
    id: 1,
    label: 'Equity',
    value: 63.5,
    color: '#7940E7',
    funds: [
      {
        id: 1,
        image: Images.fund_2,
        name: 'Parag Parikh Flexi Cap Fund Direct Growth',
        amount: '₹2,500',
      },
      {
        id: 2,
        image: Images.fund_1,
        name: 'Zerodha Nifty 1D Rate Liquid ETF',
        amount: '₹1,200',
      },
    ],
  },
];

const GoalInvest: React.FC<GoalRouteProps> = (props: GoalRouteProps) => {
  // useNavigation
  const navigation = useNavigation<NavigationType>();

  // useSelector variable
  const SIGNUP_PROGRESS_DATA = useSelector((state: any) => state.Reducer.SIGNUP_PROGRESS_DATA);

  // useRef variable
  const scrollRef = useRef<ScrollView>(null);
  const stepUpAmountRef = useRef<TextInput>(null);
  const sipAmountRef = useRef<TextInput>(null);
  const lumpsumAmountRef = useRef<TextInput>(null);
  const oneTimeAmountRef = useRef<TextInput>(null);

  //useState variables
  const [goalData, setGoalData] = useState<any>(props.route.params?.goal_detail);
  const [selectedTabId, setSelectedTabId] = useState<number>(1);
  const [activeSections, setActiveSections] = useState<any>([]);
  const [sipAmount, setSIPAmount] = useState<number | null>(null);
  const [sipAmountError, setSipAmountError] = useState<string>('');
  const [oneTimeAmount, setOneTimeAmount] = useState<number | null>(null);
  const [lumpsumAmount, setLumpsumAmount] = useState<number | null>(null);
  const [lumpsumError, setLumpsumAmountError] = useState<string>('');
  const [focusId, setFocusId] = useState<string>('');
  const [tenureSlider, setTenureSlider] = useState<{ min: number; max: number }>({
    min: 1,
    max: 49,
  });
  const [paymentMethodModalStatus, setPaymentMethodModalStatus] = useState<boolean>(false);
  const [successModalStatus, setSuccessModalStatus] = useState<boolean>(false);
  const [selectedPaymentId, setSelectedPaymentId] = useState<number>(1);
  const [isSlider, setIsSlider] = useState<boolean>(false);
  const [percentageValue, setPercentageValue] = useState<number>(24);
  const [stepUpAmount, setStepUpAmount] = useState<number>(0);
  const [stepUpAmountError, setStepUpAmountError] = useState<string>('');
  const [sipDateModal, setSipDateModal] = useState<boolean>(false);
  const [sipDay, setSipDay] = useState<string | null>(null);
  const [suffixes, setSuffixes] = useState<string>('');
  const [selectedBasket, setSelectedBasket] = useState<any>(props.route.params?.selected_basket);
  const [showOtpModal, setShowOtpModal] = useState<boolean>(false);
  const [paymentMethods, setPaymentMethods] = useState<any>([]);
  const [allPaymentMethods, setAllPaymentMethods] = useState<any>([]);
  const [invalidOtp, setInvalidOtp] = useState<boolean>(false);
  const [accountStatusModal, setAccountStatusModal] = useState<boolean>(false);
  const [accountStatus, setAccountStatus] = useState<number>(1);
  const [type] = useState<number>(props?.route?.params?.type); // 1 => null; 2 => REINVEST
  const [minSip] = useState<number>(props?.route?.params?.min_sip);
  const [minLumpsum] = useState<number>(props?.route?.params?.min_lumpsum);
  const [otpLoader, setOtpLoader] = useState<boolean>(false);

  useEffect(() => {
    _getPaymentMethods();
  }, []);

  // set kyc account status
  useEffect(() => {
    console.log('SIGNUP_PROGRESS_DATA:::::::', JSON.stringify(SIGNUP_PROGRESS_DATA));
    if (
      SIGNUP_PROGRESS_DATA?.kyc_data?.status == 'LOGGED_IN' ||
      SIGNUP_PROGRESS_DATA?.kyc_data?.status == 'AUTH_CONFIGURED'
    ) {
      setAccountStatus(1);
    } else if (SIGNUP_PROGRESS_DATA?.kyc_data?.status == 'KYC_REJECTED') {
      setAccountStatus(2);
    } else if (SIGNUP_PROGRESS_DATA?.kyc_data?.status === 'KYC_SUBMITTED') {
      setAccountStatus(3);
    } else {
      setAccountStatus(4);
    }
  }, [SIGNUP_PROGRESS_DATA]);

  useEffect(() => {
    setGoalData(props.route.params?.goal_detail);
    setSelectedBasket(props.route.params?.selected_basket);
  }, [props.route.params?.goal_detail, props.route.params?.selected_basket]);

  useEffect(() => {
    console.log('tenureSlider:', tenureSlider);
    setTenureSlider();
  }, []);

  useEffect(() => {
    const today = moment().format('DD-MM-YYYY'); // or 'YYYY-MM-DD' or 'dddd, MMMM Do YYYY'
    console.log('today:', today);
    const day_only = moment().format('D');
    console.log('day_only', day_only);
    setSipDay(day_only);
    _setSuffixesDate(day_only);
  }, []);

  useEffect(() => {
    setSipAmountError('');
  }, [sipAmount]);

  useEffect(() => {
    setLumpsumAmountError('');
  }, [lumpsumAmount]);

  useEffect(() => {
    setStepUpAmountError('');
  }, [stepUpAmount]);

  // function to set the suffixes after the date
  const _setSuffixesDate = (date: string) => {
    console.log('entered sip day:::', sipDay);
    if (date == '1' || date == '21' || date == '31') {
      setSuffixes('st');
    } else if (date == '2' || date == '22') {
      setSuffixes('nd');
    } else if (date == '3' || date == '23') {
      setSuffixes('rd');
    } else {
      setSuffixes('th');
    }
  };

  // Function - focus
  const _onFocusAnimation = (val: string) => {
    setFocusId(val);
  };

  // Function - handle blur
  const _onBlurAnimation = () => {
    setFocusId('');
  };

  // handling percentage slider
  const _handleSipSlider = (value: number) => {
    setPercentageValue(value);
  };

  //Function to validate
  const _validation = () => {
    if (selectedTabId == 1) {
      if (sipAmount <= 0) {
        setSipAmountError('Please enter the SIP amount');
        sipAmountRef.current?.focus();
        return false;
      } else if (sipAmount < minSip) {
        setSipAmountError(`Min SIP amount is ₹${_formatToRupees(minSip)}`);
        sipAmountRef.current?.focus();
        return false;
      }
    } else {
      if (lumpsumAmount <= 0) {
        setLumpsumAmountError('Please enter the Lumpsum amount');
        lumpsumAmountRef.current?.focus();
        return false;
      } else if (lumpsumAmount < minLumpsum) {
        setLumpsumAmountError(`Min lumpsum amount is ₹${_formatToRupees(minLumpsum)}`);
        lumpsumAmountRef.current?.focus();
        return false;
      }
    }
    return true;
  };

  //Function to handle continue
  const _handleContinue = () => {
    const is_valid = _validation();
    if (is_valid == true) {
      if (selectedTabId == 1) {
        setPaymentMethodModalStatus(true);
        // navigation.navigate('web-view');
      } else {
        setPaymentMethodModalStatus(true);
      }
    }
  };

  // Function - handle tab
  function _handleTabs(id: number) {
    if (id == 2) {
      const lumpsum_payment = allPaymentMethods.filter((item) => item.slug !== 'BANK_MANDATE');
      setPaymentMethods(lumpsum_payment);
    } else {
      setPaymentMethods(allPaymentMethods);
    }
    setSelectedTabId(id);
  }

  //Function to handle the chip data
  const _handleChipData = (name: number) => {
    if (selectedTabId == 1) {
      const total_sip = sipAmount + name;
      setSIPAmount(total_sip);
      setLumpsumAmount(null);
    } else {
      const total_lumpsum = lumpsumAmount + name;
      setLumpsumAmount(total_lumpsum);
      setSIPAmount(null);
    }
  };

  //Function to handle the pay method modal
  const _handleCloseModal = () => {
    setPaymentMethodModalStatus(false);
  };

  //Function to handle the success modal
  const _handleSuccessModalClose = () => {
    setSuccessModalStatus(false);
  };

  //Function to handle the primary button of success modal
  const _handleSuccessPrimary = () => {
    setSuccessModalStatus(false);
    navigation.popToTop();
  };

  //Function to handle modal primary button
  const _handleModalPrimaryButton = () => {
    console.log('payment id ::', selectedPaymentId);
    setPaymentMethodModalStatus(false);
    if (
      SIGNUP_PROGRESS_DATA?.kyc_data.status == 'ACCOUNT_CREATED' ||
      SIGNUP_PROGRESS_DATA?.kyc_data.status == 'INVESTED'
    ) {
      _confirmInvest();
    } else {
      setPaymentMethodModalStatus(false);
      setAccountStatusModal(true);
    }
    // setAccountStatusModal(true);
  };

  // Function - handle accordion scroll
  const _handleAccordion = (index: number, is_active: boolean) => {
    if (is_active == false) {
      setActiveSections([index]);
      const height = Dimensions.get('window').height;
      const scroll_height = height * 2;
      // programmatically scrolling the scroll view to avoid flickering
      scrollRef.current.scrollTo({ y: scroll_height, animated: true });
    } else {
      setActiveSections([]);
    }
  };

  const _handleCalendarDate = (date: any) => {
    setSipDay(date);
    setSipDateModal(false);
    _setSuffixesDate(date);
  };

  //Function to handle the upside-down arrow
  const _handleUpsideDownArrow = () => {
    setIsSlider((prev) => !prev);
  };

  //Function to handle the edit button
  const _handleEdit = () => {
    setSipDateModal(true);
  };

  // Function - handle create account
  function _handleCreateAccount() {
    setAccountStatusModal(false);
    console.log('account status ::', accountStatus);
    if (accountStatus == 1) {
      navigation.navigate('add-pan');
    } else if (accountStatus == 4) {
      navigation.navigate('kyc-summary');
    }
  }

  // Function - handle otp
  const _handleOtp = (otp: string) => {
    setInvalidOtp(false);
    setOtpLoader(true);
    _goalInvest(otp);
  };

  const _investData = () => {
    const sip_amount = {
      date: sipDay,
      amount: sipAmount,
      get_first_installment: true,
      step_sip: stepUpAmount,
    };
    const lumpsum_amount = {
      amount: lumpsumAmount,
    };
    const params = {
      investment_id: goalData?.investment_id,
      investment_type_id: goalData?.investment_type_id,
      payment_type:
        selectedPaymentId == 1 ? 'NETBANKING' : selectedPaymentId == 2 ? 'UPI' : 'BANK_MANDATE',
      type: type == 1 ? null : 'REINVEST',
      lumpsum: selectedTabId == 1 ? null : lumpsum_amount,
      sip: selectedTabId == 2 ? null : sip_amount,
      mandate_id: null,
      platform: 'mobile',
    };
    return params;
  };

  // API Function - get payment methods
  async function _getPaymentMethods() {
    const get = true;
    const api = 'goal/investment-payment-methods';
    const token = null;
    const params = null;
    try {
      const response = await Service(get, api, params, token);
      console.log(api, '==>', JSON.stringify(response), 'params ==>', JSON.stringify(params));
      if (response.status_code == 200) {
        setAllPaymentMethods(response?.data);
        setPaymentMethods(response?.data);
      } else {
        setPaymentMethods([]);
      }
    } catch (err) {
      console.log('Something went wrong', err);
    }
  }

  // API - confirm investment
  async function _confirmInvest() {
    const get = false;
    const api = 'goal/confirm-invest';
    const token = null;
    const params = {
      ..._investData(),
    };
    try {
      const response = await Service(get, api, params, token);
      console.log(api, '==>', JSON.stringify(response), 'params ==>', JSON.stringify(params));
      if (response?.status_code == 200) {
        setPaymentMethodModalStatus(false);
        if (
          sipAmount != null &&
          response?.data?.mandate_status == false &&
          response?.data?.mandate_id == null
        ) {
          _createMandate();
        } else {
          setShowOtpModal(true);
        }
        // setShowOtpModal(true);
      } else {
        setPaymentMethodModalStatus(false);
        Toast.show({ type: 'failure', text1: response?.message });
      }
    } catch (err) {
      console.log('Something went wrong', err);
    }
  }

  // API - goal invest
  async function _goalInvest(otp: string) {
    const get = false;
    const api = 'goal/invest';
    const token = null;
    const params = {
      ..._investData(),
      otp: otp,
    };
    try {
      const response = await Service(get, api, params, token);
      console.log(api, '==>', JSON.stringify(response), 'params ==>', JSON.stringify(params));
      if (response?.status_code == 200) {
        setShowOtpModal(false);
        // setSuccessModalStatus(true);
        navigation.navigate('web-view', {
          url: response?.data?.payment_link ?? '',
          type: 'PAYMENT',
          order_id: response?.data?.order_id,
        });
      } else {
        setShowOtpModal(false);
        Toast.show({ type: 'failure', text1: response?.message });
      }
      setOtpLoader(false);
    } catch (err) {
      console.log('Something went wrong', err);
      setOtpLoader(false);
    }
  }

  // API Function - create mandate
  async function _createMandate() {
    const get = true;
    const api = 'mandate/create';
    const token = null;
    const params = null;
    try {
      const response = await Service(get, api, params, token);
      console.log(api, '==>', JSON.stringify(response), 'params ==>', JSON.stringify(params));
      if (response?.status_code == 200) {
        navigation.navigate('web-view', {
          url: response?.data?.mandate_url ?? '',
          type: 'MANDATE',
          mandate_id: response?.data?.mandate_id,
        });
      } else {
        Toast.show({ type: 'failure', text1: response?.message ?? '' });
      }
    } catch (err) {
      console.log('Something went wrong', err);
    }
  }

  // render header
  const _renderHeader = (content: any, index: number, is_active: boolean, section: any) => {
    console.log('content:', content);

    const isLastItem = index === section.length - 1;
    return (
      <TouchableOpacity
        activeOpacity={0.8}
        style={[Styles.row, Styles.paddingTop16, Styles.spaceBetween, Styles.alignItemsCenter]}
        onPress={() => _handleAccordion(index, is_active)}
      >
        <Text
          style={[Styles.poppinsMedium, Styles.fontSize14, Styles.lineHeight20, Styles.colorBlack]}
        >
          Step-up SIP
        </Text>

        <View
          style={[
            Styles.rowSpaceCenter,
            !isLastItem && !is_active && Styles.borderBottomWidth1,
            !isLastItem && !is_active && Styles.borderBottomColorPowderPink,
          ]}
        >
          <View
            style={[
              Styles.borderRadius32,
              Styles.borderWidth1,
              Styles.paddingVertical4,
              Styles.paddingHorizontal12,
              is_active == true
                ? isSlider == true
                  ? Styles.borderColorPrimary
                  : Styles.borderColorErrorRed
                : Styles.borderColorPrimary,
              Styles.backgroundColorWhite,
            ]}
          >
            <Text
              numberOfLines={1}
              style={[
                Styles.poppinsRegular,
                Styles.fontSize12,
                Styles.lineHeight16,
                is_active == true
                  ? isSlider == true
                    ? Styles.colorPrimary
                    : Styles.colorErrorRed
                  : Styles.colorPrimary,
              ]}
            >
              {is_active == true ? 'Remove' : 'Add'}
            </Text>
          </View>
        </View>
      </TouchableOpacity>
    );
  };

  // render content
  const _renderContent = (content: any, index: number, is_active: boolean, sections: any) => {
    const isLastItem = index === sections.length - 1;
    console.log('isLastItem:', isLastItem, content, is_active);

    return (
      <View>
        <View
          style={[
            Styles.row,
            Styles.alignItemsCenter,
            Styles.borderRadius32,
            Styles.borderWidth1,
            Styles.paddingVertical4,
            Styles.paddingHorizontal8,
            Styles.borderColorPrimary,
            Styles.backgroundColorWhite,
            isSlider != true ? Styles.Width134 : Styles.Width100,
            Styles.marginTop8,
          ]}
        >
          <Text
            style={[
              Styles.poppinsRegular,
              Styles.fontSize12,
              Styles.lineHeight16,
              Styles.colorBlack,
            ]}
          >
            {isSlider != true ? 'Percentage' : 'Amount'}
            <Text
              style={[
                Styles.interMedium,
                Styles.fontSize12,
                Styles.lineHeight16,
                Styles.colorBlack,
              ]}
            >
              {' '}
              {isSlider != true ? '(%)' : '(₹)'}
            </Text>
          </Text>
          <TouchableOpacity activeOpacity={0.7} onPress={() => _handleUpsideDownArrow()}>
            <Icon
              name={'up-down-arrow'}
              size={scaleWidth(14)}
              color={COLORS.PRIMARY}
              style={[Styles.marginLeft4]}
            />
          </TouchableOpacity>
        </View>
        {isSlider == true ? (
          <View>
            <AmountInput
              id="stepUpAmount"
              // label={`What’s your budget?`}
              value={_formatToRupees(stepUpAmount)}
              placeHolder="70,00,000"
              autoCapitalize="none"
              focusId={focusId}
              // isMandatory={true}
              editable={true}
              inputRef={stepUpAmountRef}
              returnKeyType="done"
              secureTextEntry={false}
              maxLength={10}
              error={stepUpAmountError}
              onFocus={() => _onFocusAnimation('phone')}
              onBlur={() => _onBlurAnimation()}
              onSubmitEditing={() => stepUpAmountRef.current?.focus()}
              onChangeText={(val: any) => setStepUpAmount(val)}
              autoCompleteType="off"
            />
          </View>
        ) : (
          <View>
            <Slider
              min={5}
              max={100}
              values={[percentageValue]}
              valueType={'number'}
              step={1}
              type={2}
              sliderLength={scaleWidth(292)}
              onValuesChange={(value: number) => _handleSipSlider(value)}
            />
          </View>
        )}
      </View>
    );
  };

  //IN-LINE Component
  const SipDetail: React.FC<{
    title: string;
    value: string;
    icon: boolean;
    type: number;
  }> = ({ title, value }) => {
    return (
      <View>
        <Text
          style={[Styles.fontSize12, Styles.lineHeight16, Styles.colorBlack, Styles.poppinsRegular]}
        >
          {title}
        </Text>
        <Text
          style={[
            Styles.fontSize12,
            Styles.lineHeight16,
            Styles.colorBlack,
            Styles.poppinsMedium,
            Styles.paddingTop8,
          ]}
        >
          {value}
        </Text>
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
      <KeyboardAvoidingView
        style={[Styles.flexOne]}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <ScrollView
          ref={scrollRef}
          keyboardShouldPersistTaps={'always'}
          bounces={false}
          overScrollMode="never"
          style={[Styles.backgroundColorWhite, Styles.paddingHorizontal16]}
          showsVerticalScrollIndicator={false}
        >
          {/* navigation bar */}
          <View style={[Styles.marginTop12, Styles.paddingBottom4]}>
            <CustomNavBar navigationEnabled={true} type={1} />
          </View>

          <Text
            style={[
              Styles.fontSize16,
              Styles.lineHeight20,
              Styles.poppinsSemiBold,
              Styles.colorBlack,
            ]}
          >
            Invest now
          </Text>

          <LinearGradient
            colors={['#0F0F0F', '#572FA4']}
            start={{ x: 0.9, y: 0.2 }}
            end={{ x: 0.9, y: 0.9 }}
            style={[
              Styles.borderRadius16,
              Styles.flexOne,
              Styles.marginTop16,
              Styles.marginBottom8,
            ]}
          >
            <View style={[Styles.flexOne, Styles.borderRadius16, Styles.overFlow]}>
              <ImageBackground
                source={Images.finger_print_banner}
                style={[Styles.flexOne, Styles.borderRadius16]}
                resizeMode="cover"
              >
                <View style={[Styles.row, Styles.spaceBetween, Styles.paddingLeft16]}>
                  <View style={[Styles.Width195, Styles.paddingVertical20]}>
                    <Text
                      style={[
                        Styles.fontSize14,
                        Styles.lineHeight18,
                        Styles.poppinsSemiBold,
                        Styles.colorWhite,
                      ]}
                    >
                      {goalData?.goal_name}
                    </Text>
                    <View style={Styles.marginTop8}>
                      <Text
                        style={[
                          Styles.fontSize12,
                          Styles.lineHeight20,
                          Styles.poppinsRegular,
                          Styles.colorWhite,
                        ]}
                      >
                        Your goal{' '}
                        <Text
                          style={[
                            Styles.fontSize14,
                            Styles.lineHeight20,
                            Styles.interSemiBold,
                            Styles.colorWhite,
                          ]}
                        >
                          {goalData?.target_amount_text}{' '}
                          <Text
                            style={[
                              Styles.fontSize12,
                              Styles.lineHeight20,
                              Styles.poppinsRegular,
                              Styles.colorWhite,
                            ]}
                          >
                            in{' '}
                            <Text
                              style={[
                                Styles.fontSize14,
                                Styles.lineHeight20,
                                Styles.poppinsSemiBold,
                                Styles.colorWhite,
                              ]}
                            >
                              {goalData?.target_year} {goalData?.target_year > 1 ? 'years' : 'year'}
                            </Text>
                          </Text>
                        </Text>
                      </Text>
                    </View>
                  </View>
                  <Image
                    source={{ uri: goalData?.goal_image }}
                    style={[
                      Styles.Height74,
                      Styles.Width100,
                      Styles.alignSelfFlexEnd,
                      Styles.resizeModeContain,
                    ]}
                  />
                </View>
              </ImageBackground>
            </View>
          </LinearGradient>

          <Text
            style={[
              Styles.fontSize12,
              Styles.lineHeight16,
              Styles.poppinsRegular,
              Styles.colorBlack,
            ]}
          >
            Selected basket:
          </Text>

          <View
            style={[Styles.paddingTop8, Styles.row, Styles.alignItemsCenter, Styles.marginBottom16]}
          >
            <Image
              source={{ uri: selectedBasket?.image }}
              style={[Styles.Height30, Styles.Width30, Styles.borderRadius106, Styles.marginRight4]}
            />
            <Text
              style={[
                Styles.fontSize12,
                Styles.lineHeight18,
                Styles.poppinsMedium,
                Styles.colorBlack,
              ]}
            >
              {selectedBasket?.name}
            </Text>
          </View>

          <View
            style={[
              Styles.backgroundLavenderLite,
              Styles.borderRadius16,
              // Styles.marginVertical16,
              Styles.padding16,
            ]}
          >
            <View style={[Styles.marginBottom20]}>
              <Tabs type={6} data={TABS} selectedId={selectedTabId} onSelect={_handleTabs} />

              <View
                style={[
                  Styles.Height1,
                  Styles.marginHorizontalMinus16,
                  Styles.backgroundColorWhite,
                  Styles.borderTopLeftRadius2,
                  Styles.borderTopRightRadius2,
                  Styles.marginTopMinus3,
                ]}
              />
            </View>

            <View style={[Styles.marginBottom8]}>
              {selectedTabId == 1 ? (
                <AmountInput
                  id="sipAmount"
                  type={3}
                  label={'Investment amount'}
                  value={_formatToRupees(sipAmount)}
                  placeHolder="Enter amount here"
                  autoCapitalize="none"
                  focusId={focusId}
                  isMandatory={true}
                  editable={true}
                  inputRef={sipAmountRef}
                  returnKeyType="done"
                  secureTextEntry={false}
                  maxLength={15}
                  error={sipAmountError}
                  onFocus={() => _onFocusAnimation('phone')}
                  onBlur={() => _onBlurAnimation()}
                  onSubmitEditing={() => sipAmountRef.current?.focus()}
                  minSip={`Min SIP ₹${_formatToRupees(minSip)}`}
                  onChangeText={(val: number) => {
                    setSIPAmount(Number(val));
                  }}
                  autoCompleteType="off"
                />
              ) : (
                <AmountInput
                  id="lumpsumAmount"
                  label={'Investment amount'}
                  value={_formatToRupees(lumpsumAmount)}
                  placeHolder="Enter amount here"
                  autoCapitalize="none"
                  focusId={focusId}
                  isMandatory={true}
                  editable={true}
                  inputRef={lumpsumAmountRef}
                  returnKeyType="done"
                  secureTextEntry={false}
                  maxLength={15}
                  minSip={`Min lumpsum ₹${_formatToRupees(minLumpsum)}`}
                  error={lumpsumError}
                  onFocus={() => _onFocusAnimation('phone')}
                  onBlur={() => _onBlurAnimation()}
                  onSubmitEditing={() => lumpsumAmountRef.current?.focus()}
                  onChangeText={(val: number) => {
                    setLumpsumAmount(Number(val));
                  }}
                  autoCompleteType="off"
                />
              )}
            </View>
            <FlatList
              data={selectedTabId == 1 ? CHIP_DATA : LUMPSUM_CHIP_DATA}
              bounces={false}
              horizontal={true}
              showsHorizontalScrollIndicator={false}
              overScrollMode={'never'}
              keyboardShouldPersistTaps="always"
              // showsVerticalScrollIndicator={false}
              style={[Styles.flexGrowOne]}
              keyExtractor={(item, i) => `key-${i}`}
              renderItem={({ item }) => {
                return (
                  <View style={[Styles.marginRight4, Styles.marginTop8]}>
                    <AmountChip data={item} onPress={() => _handleChipData(item.name)} />
                  </View>
                );
              }}
            />

            {selectedTabId == 1 && (
              <View>
                <View style={[Styles.marginTop16]}>
                  <AmountInput
                    // type={1}
                    id="oneTimeAmount"
                    label={'Have funds ready for a one-time investment?'}
                    value={_formatToRupees(oneTimeAmount)}
                    placeHolder="10,00,000"
                    autoCapitalize="none"
                    focusId={focusId}
                    isMandatory={false}
                    editable={true}
                    inputRef={oneTimeAmountRef}
                    returnKeyType="done"
                    secureTextEntry={false}
                    maxLength={15}
                    error={''}
                    onFocus={() => _onFocusAnimation('oneTimeAmount')}
                    onBlur={() => _onBlurAnimation()}
                    onSubmitEditing={() => oneTimeAmountRef.current?.focus()}
                    onChangeText={(val: string) => {
                      setOneTimeAmount(Number(val));
                    }}
                    autoCompleteType="off"
                  />
                </View>
                <View
                  style={[
                    Styles.Height1,
                    Styles.paddingHorizontal16,
                    Styles.backgroundColorWhite,
                    Styles.borderTopLeftRadius2,
                    Styles.borderTopRightRadius2,
                    Styles.marginTop16,
                  ]}
                />
                <Accordion
                  activeSections={activeSections}
                  sections={HOLDINGS_DATA}
                  initialNumToRender={10}
                  touchableProps={{ activeOpacity: 0.8 }}
                  renderHeader={_renderHeader}
                  renderContent={_renderContent}
                />
              </View>
            )}
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
      <View
        style={[
          Styles.backgroundColorWhitishBlue,
          Styles.marginHorizontal16,
          Styles.borderRadius16,
          Styles.marginTop24,
        ]}
      >
        {selectedTabId == 1 && (
          <View style={[Styles.paddingTop12, Styles.marginBottom8, Styles.paddingHorizontal16]}>
            <View style={[Styles.row]}>
              <View style={[Styles.flexOne]}>
                <SipDetail title="First instalment" value="Today" />
              </View>
              <View style={[Styles.flexOne, Styles.row]}>
                {/* <SipDetail title="Today" value="03rd of every month" /> */}
                <SipDetail title="SIP date" value={`${sipDay}${suffixes} of every month`} />
                <TouchableOpacity activeOpacity={0.7} onPress={() => _handleEdit()}>
                  <Text
                    style={[
                      Styles.fontSize12,
                      Styles.lineHeight16,
                      Styles.colorPrimary,
                      Styles.poppinsMedium,
                    ]}
                  >
                    Edit
                  </Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        )}

        <View style={[Styles.paddingHorizontal16, Styles.marginVertical12]}>
          <PrimaryButton
            label={selectedTabId == 1 ? 'Create SIP' : 'Continue'}
            type={1}
            isDisabled={false}
            loading={false}
            card={false}
            onPress={_handleContinue}
          />
        </View>
      </View>

      {/* payment method modal */}
      {paymentMethodModalStatus && (
        <PaymentMethodModal
          show={paymentMethodModalStatus}
          payment_data={paymentMethods}
          onClose={() => _handleCloseModal()}
          onPress={(id) => setSelectedPaymentId(id)}
          onPrimaryButtonHandle={() => _handleModalPrimaryButton()}
        />
      )}

      {successModalStatus && (
        <SuccessModal
          show={successModalStatus}
          content={'Payment successful'}
          message={'Payment is successfully done'}
          label="Go back"
          onClose={() => _handleSuccessModalClose()}
          onPress={() => _handleSuccessPrimary()}
        />
      )}

      {sipDateModal && (
        <SIPDateModal
          show={sipDateModal}
          selected_date={sipDay}
          onClose={() => setSipDateModal(false)}
          onSelectDate={_handleCalendarDate}
        />
      )}

      {showOtpModal == true && (
        <VerifyOtpModal
          type={2}
          label="Enter OTP"
          show={showOtpModal}
          title="Verify your PAN via OTP"
          description="Submit the OTP sent to your mobile number linked with Aadhaar to complete PAN verification."
          invalidOtp={invalidOtp}
          loader={otpLoader}
          onPress={_handleOtp}
          onClose={() => setShowOtpModal(false)}
        />
      )}

      {/* account status modal */}
      {accountStatusModal == true && (
        <AccountStatus
          visible={accountStatusModal}
          type={accountStatus}
          onClose={() => setAccountStatusModal(false)}
          onProceed={_handleCreateAccount}
        />
      )}
    </SafeAreaView>
  );
};

export default GoalInvest;
