/* File : basket-invest.tsx
 * Description :bakset invest screen
 * Author URI : https://evoqins.com
 * Integrations :NIL
 * Version : v1.1
 */
import React, { useEffect, useRef, useState } from 'react';
import { RouteProp, useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import {
  View,
  Text,
  TextInput,
  ScrollView,
  TouchableOpacity,
  ImageBackground,
  KeyboardAvoidingView,
  Image,
  Dimensions,
  FlatList,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import LinearGradient from 'react-native-linear-gradient';
import {
  AccountStatus,
  PaymentMethodModal,
  SIPDateModal,
  VerifyOtpModal,
} from '../../Component/Modal';
import Accordion from 'react-native-collapsible/Accordion';
import moment from 'moment';

// manual import
import { COLORS, CONSTANTS, Styles } from '../../../Theme';
import Icon from '../../../Assets/icon';
import { scaleWidth } from '../../../Helper/responsive';
import Images from '../../../Assets/Images';
import { AmountChip } from '../../Component/Chips';
import { AmountInput, Slider } from '../../Component/FormElements';
import { _formatToRupees } from '../../../Helper/converter';
import { Tabs } from '../../Component/Tabs';
import { PrimaryButton } from '../../Component/Button';
import { Statusbar } from '../../Component/Statusbar';
import { Platform } from 'react-native';
import { Service } from '../../../Service';
import Toast from 'react-native-toast-message';
import { useSelector } from 'react-redux';
import { ScreenLoader } from '../../Component/Others';

// define types
type RootStackParamList = {
  'baskets-breakdown': { data: any };
};

// define navigation type
type NavigationType = StackNavigationProp<RootStackParamList>;

// Define the type for navigation props
type BasketInvestRouteProps = RouteProp<any, any>; // Adjust according to your navigation setup

// Define the type for component props
type BasketRouteProps = {
  route: BasketInvestRouteProps;
};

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

const ACCORDION = [
  {
    id: 1,
  },
];

const BasketInvest: React.FC<BasketRouteProps> = (props: BasketRouteProps) => {
  // useNavigation
  const navigation = useNavigation<NavigationType>();

  // useSelector variable
  const SIGNUP_PROGRESS_DATA = useSelector((state: any) => state.Reducer.SIGNUP_PROGRESS_DATA);

  //useRef variables
  const scrollRef = useRef<ScrollView>(null);
  const sipAmountRef = useRef<TextInput>(null);
  const oneTimeAmountRef = useRef<TextInput>(null);
  const lumpsumAmountRef = useRef<TextInput>(null);
  const stepUpAmountRef = useRef<TextInput>(null);

  // useState variables
  const [screenLoader, setScreenLoader] = useState<boolean>(true);
  const [selectedTabId, setSelectedTabId] = useState<number>(1);
  const [sipAmount, setSIPAmount] = useState<number | null>(null);
  const [sipAmountError, setSipAmountError] = useState<string>('');
  const [oneTimeAmount, setOneTimeAmount] = useState<number | null>(null);
  const [lumpsumAmount, setLumpsumAmount] = useState<number | null>(null);
  const [lumpsumError, setLumpsumAmountError] = useState<string>('');
  const [focusId, setFocusId] = useState<string>('');
  const [data, setData] = useState<any>(props.route.params?.data);
  const [activeSections, setActiveSections] = useState<any>([]);
  const [isSlider, setIsSlider] = useState<boolean>(true);
  const [percentageValue, setPercentageValue] = useState<number>(24);
  const [stepUpAmount, setStepUpAmount] = useState<number>(0);
  const [stepUpAmountError, setStepUpAmountError] = useState<string>('');
  const [sipDateModal, setSipDateModal] = useState<boolean>(false);
  // const [editSipDate, setEditSipDate] = useState<string>('');
  const [sipDay, setSipDay] = useState<string>('');
  const [suffixes, setSuffixes] = useState<string>('');
  const [minSip] = useState<number>(props?.route?.params?.min_sip);
  const [minLumpsum] = useState<number>(props?.route?.params?.min_lumpsum);
  const [sip] = useState<boolean>(props?.route?.params?.sip);
  const [lumpsum] = useState<boolean>(props?.route?.params?.lumpsum);
  const [disabled, setDisabled] = useState<boolean>(false);

  // investment state variables
  const [moduleType] = useState(props?.route?.params?.invest_type);
  const [apiLoading, setApiLoading] = useState(false);
  const [showOtpModal, setShowOtpModal] = useState(false);
  const [paymentMethodModalStatus, setPaymentMethodModalStatus] = useState(false);
  const [allPaymentMethods, setAllPaymentMethods] = useState<any>([]);
  const [paymentMethods, setPaymentMethods] = useState<any>([]);
  // const [investData] = useState(props?.route?.params?.invest_data);
  const [paymentType, setPaymentType] = useState<string>('');
  const [id] = useState<number>(props?.route?.params?.id);
  const [type] = useState<number>(props?.route?.params?.type); // 1 => null; 2 => REINVEST
  const [accountStatusModal, setAccountStatusModal] = useState<boolean>(false);
  const [accountStatus, setAccountStatus] = useState<number>(1);

  useEffect(() => {
    const today = moment().format('DD-MM-YYYY'); // or 'YYYY-MM-DD' or 'dddd, MMMM Do YYYY'
    console.log('today:', today);
    const day_only = moment().format('D');
    console.log('day_only', day_only);
    setSipDay(day_only);
    _setSuffixesDate(day_only);
    _getPaymentMethods();
    if (props?.route?.params?.sip == false && selectedTabId == 1) {
      setDisabled(true);
    }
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
    setData(props.route.params?.data);
    console.log('data getting::', JSON.stringify(props.route.params?.data));
  }, [props.route.params?.data]);

  useEffect(() => {
    setSipAmountError('');
  }, [sipAmount]);

  useEffect(() => {
    setLumpsumAmountError('');
  }, [lumpsumAmount]);

  useEffect(() => {
    setStepUpAmountError('');
  }, [stepUpAmount]);

  // Function - focus
  const _onFocusAnimation = (val: string) => {
    setFocusId(val);
  };

  // Function - handle blur
  const _onBlurAnimation = () => {
    setFocusId('');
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
    _handleDisable(id);
  }

  //Function to handle the chip data
  const _handleChipData = (name: number) => {
    console.log('name::::', name);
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

  const _handleOtp = (otp: number | string) => {
    console.log('OTP :: ', otp);
    if (moduleType == 'mf') {
      _mfInvest(otp);
    }
  };

  //Function to handle the upside-down arrow
  const _handleUpsideDownArrow = () => {
    setIsSlider((prev) => !prev);
  };

  // handling percentage slider
  const _handleSipSlider = (value: number) => {
    setPercentageValue(value);
  };

  // Function - handle accordion scroll
  const _handleAccordion = (index: number, is_active: boolean) => {
    console.log('is_active ::::', index);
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

  //Function to handle the edit button
  const _handleEdit = () => {
    setSipDateModal(true);
  };

  //Function to validate
  const _validation = () => {
    if (selectedTabId == 1) {
      if (sipAmount == 0 || sipAmount == null) {
        setSipAmountError('Please enter the SIP amount');
        sipAmountRef.current?.focus();
        return false;
      } else if (sipAmount < minSip) {
        setSipAmountError(`Minimum SIP amount should be ₹${minSip}`);
        sipAmountRef.current?.focus();
        return false;
      }
    } else {
      if (lumpsumAmount == 0 || lumpsumAmount == null) {
        setLumpsumAmountError('Please enter the Lumpsum amount');
        lumpsumAmountRef.current?.focus();
        return false;
      } else if (lumpsumAmount < minLumpsum) {
        setLumpsumAmountError(`Minimum lumpsum amount should be ₹${minLumpsum}`);
        lumpsumAmountRef.current?.focus();
        return false;
      }
    }
    return true;
  };

  //Function to handle the selected Date
  const _handleCalendarDate = (selected_date: any) => {
    console.log('selected_date', selected_date);
    setSipDay(selected_date);
    // setEditSipDate(selected_date);
    _setSuffixesDate(selected_date);
    setSipDateModal(false);
  };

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

  //Function to handle the pay method modal
  const _handleCloseModal = () => {
    setPaymentMethodModalStatus(false);
  };

  //Function to handle modal primary button
  const _handleModalPrimaryButton = (id: any) => {
    console.log('DATA :: ', id);
    const payment = id == 1 ? 'NETBANKING' : id == 2 ? 'UPI' : 'MANDATE';
    setPaymentMethodModalStatus(false);
    setPaymentType(payment);
    if (moduleType == 'mf') {
      if (
        SIGNUP_PROGRESS_DATA?.kyc_data.status == 'ACCOUNT_CREATED' ||
        SIGNUP_PROGRESS_DATA?.kyc_data.status == 'INVESTED'
      ) {
        _mfConfirmInvest(payment);
      } else {
        setPaymentMethodModalStatus(false);
        setAccountStatusModal(true);
      }
    }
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

  //Function to handle continue
  const _handleContinue = () => {
    const is_valid = _validation();
    if (is_valid == true) {
      if (moduleType == 'mf') {
        setPaymentMethodModalStatus(true);
      } else if (moduleType == 'basket') {
        // handle module wise
        navigation.navigate('baskets-breakdown', {
          data: data,
          id: id,
          investment: selectedTabId,
          sip_amount: sipAmount,
          lumpsum_amount: lumpsumAmount,
          sip_date: sipDay,
          step_sip: stepUpAmount,
        });
      }
    }
  };

  // Function - handle back
  const _handleBack = () => {
    navigation.goBack();
  };

  // Function - handle disable
  const _handleDisable = (id: number) => {
    if ((sip == false && id == 1) || (lumpsum == false && id == 2)) {
      setDisabled(true);
    } else {
      setDisabled(false);
    }
  };

  // API  Function - get payment methods
  async function _getPaymentMethods() {
    const get = true;
    const api = 'goal/investment-payment-methods';
    const token = null;
    const params = null;
    try {
      const response = await Service(get, api, params, token);
      console.log('payment methods !!!!!!', JSON.stringify(response?.data));
      if (response.status_code == 200) {
        setAllPaymentMethods(response?.data);
        setPaymentMethods(response?.data);
      }
      setScreenLoader(false);
    } catch (err) {
      console.log('Something went wrong', err);
      setScreenLoader(false);
    }
  }

  function _createMfInvestmentData(payment: any) {
    const sip_amount = {
      date: sipDay,
      amount: sipAmount,
      step_sip: stepUpAmount,
      get_first_installment: true,
    };
    const lumpsum_amount = {
      amount: lumpsumAmount,
    };
    const params = {
      mf_id: id,
      payment_type: payment,
      type: type == 1 ? null : 'REINVEST',
      lumpsum: selectedTabId == 1 ? null : lumpsum_amount,
      sip: selectedTabId == 1 ? sip_amount : null,
      mandate_id: null,
      platform: 'mobile',
    };
    return params;
  }

  // API  Function - mf confirm invest
  async function _mfConfirmInvest(payment: any) {
    setApiLoading(true);
    const get = false;
    const api = 'mf/confirm-invest';
    const token = null;
    const params = {
      ..._createMfInvestmentData(payment),
    };
    try {
      const response = await Service(get, api, params, token);
      console.log(api, '==>', JSON.stringify(response), 'params ==>', JSON.stringify(params));
      if (response.status_code == 200) {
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
        Toast.show({ type: 'failure', text1: response?.message ?? '' });
      }
      setApiLoading(false);
    } catch (err) {
      console.log('Something went wrong while fetching data', err);
      setApiLoading(false);
    }
  }

  // API  Function - mf invest
  async function _mfInvest(otp: number | string) {
    setApiLoading(true);
    const get = false;
    const api = 'mf/invest';
    const token = null;
    const params = {
      otp: otp,
      ..._createMfInvestmentData(paymentType),
    };
    try {
      const response = await Service(get, api, params, token);
      console.log(api, '==>', JSON.stringify(response), 'params ==>', JSON.stringify(params));
      if (response.status_code == 200) {
        setShowOtpModal(false);
        navigation.navigate('web-view', {
          url: response?.data?.payment_link ?? '',
          type: 'PAYMENT',
          order_id: response?.data?.order_id,
          callback_url: response?.data?.redirect_url ?? '',
        });
      } else {
        setShowOtpModal(false);
        Toast.show({ type: 'failure', text1: response?.message ?? '' });
      }
      setApiLoading(false);
    } catch (err) {
      console.log('Something went wrong while fetching data', err);
      setApiLoading(false);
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
      if (response.status_code == 200) {
        navigation.navigate('web-view', {
          url: response?.data?.mandate_url ?? '',
          type: 'MANDATE',
          mandate_id: response?.data?.mandate_id,
          callback_url: response?.data?.callback_url ?? '',
        });
      } else {
        Toast.show({ type: 'failure', text1: response?.message ?? '' });
      }
    } catch (err) {
      console.log('Something went wrong', err);
    }
  }

  // render header
  const _renderHeader = (content: any, index: number, is_active: boolean) => {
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
            !is_active && Styles.borderBottomWidth1,
            !is_active && Styles.borderBottomColorPowderPink,
          ]}
        >
          <View
            style={[
              Styles.borderRadius32,
              Styles.borderWidth1,
              Styles.paddingVertical4,
              Styles.paddingHorizontal12,
              is_active == true
                ? isSlider != true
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
                  ? isSlider != true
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
            Styles.rowCenter,
            Styles.borderRadius32,
            Styles.borderWidth1,
            Styles.paddingVertical4,
            Styles.paddingHorizontal8,
            Styles.borderColorPrimary,
            Styles.backgroundColorWhite,
            Styles.alignSelfFlexStart,
            // Styles.marginTop8,
            isSlider == true && Styles.marginBottom8,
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
            {isSlider == true ? 'Percentage' : 'Amount'}
            <Text
              style={[
                Styles.interMedium,
                Styles.fontSize12,
                Styles.lineHeight16,
                Styles.colorBlack,
              ]}
            >
              {' '}
              {isSlider == true ? '(%)' : '(₹)'}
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
          <Slider
            min={5}
            max={45}
            values={[percentageValue]}
            valueType={'number'}
            step={1}
            type={2}
            sliderLength={scaleWidth(292)}
            onValuesChange={(value: number) => _handleSipSlider(value)}
          />
        ) : (
          <AmountInput
            id="stepUpAmount"
            // label={`What’s your budget?`}
            value={_formatToRupees(stepUpAmount)}
            placeHolder="70,00,000"
            autoCapitalize="none"
            focusId={focusId}
            isMandatory={false}
            editable={true}
            inputRef={stepUpAmountRef}
            returnKeyType="done"
            secureTextEntry={false}
            maxLength={10}
            error={stepUpAmountError}
            onFocus={() => _onFocusAnimation('phone')}
            onBlur={() => _onBlurAnimation()}
            onSubmitEditing={() => stepUpAmountRef.current?.focus()}
            onChangeText={(val: string) => setStepUpAmount(Number(val))}
            autoCompleteType="off"
          />
        )}
      </View>
    );
  };

  //IN-LINE Component
  const SipDetail: React.FC<{
    title: string;
    value: string;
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
      style={[Styles.flexGrowOne, Styles.backgroundColorWhite]}
      forceInset={CONSTANTS.forceInset}
    >
      <Statusbar type={1} />

      {screenLoader == true ? (
        <View style={[Styles.flexOne, Styles.center]}>
          <ScreenLoader type={2} />
        </View>
      ) : (
        <View style={[Styles.flexOne]}>
          <KeyboardAvoidingView
            style={[Styles.flexOne]}
            behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
          >
            <ScrollView
              ref={scrollRef}
              keyboardShouldPersistTaps={'always'}
              bounces={false}
              style={[Styles.backgroundColorWhite, Styles.paddingHorizontal16]}
              showsVerticalScrollIndicator={false}
              overScrollMode="never"
            >
              <TouchableOpacity
                activeOpacity={0.8}
                style={[Styles.alignSelfFlexStart, Styles.marginTop16, Styles.marginBottom12]}
                onPress={_handleBack}
              >
                <Icon name="back-arrow" size={scaleWidth(20)} color={COLORS.PURE_BLACK} />
              </TouchableOpacity>
              <Text
                style={[
                  Styles.poppinsSemiBold,
                  Styles.fontSize16,
                  Styles.lineHeight20,
                  Styles.colorBlack,
                ]}
              >
                Invest
              </Text>
              {moduleType != 'mf' ? (
                <LinearGradient
                  start={{ x: 0, y: 0 }}
                  end={{ x: 0, y: 0.85 }}
                  locations={[0, 1]}
                  colors={['#0F0F0F', '#29164F']}
                  style={[
                    Styles.Width328,
                    Styles.borderRadius16,
                    Styles.alignSelfCenter,
                    Styles.marginTop16,
                    Styles.marginBottom8,
                  ]}
                >
                  <ImageBackground
                    source={Images.finger_print_1}
                    style={[Styles.Width328, Styles.padding12]}
                  >
                    <View style={[Styles.rowCenter]}>
                      <View
                        style={[
                          Styles.HeightWidth44,
                          Styles.center,
                          Styles.marginRight8,
                          Styles.backgroundColorWhite,
                          Styles.borderRadius40,
                          Styles.padding2,
                        ]}
                      >
                        <Image
                          source={{ uri: data?.image }}
                          style={[Styles.HeightWidth40, Styles.resizeModeContain]}
                        />
                      </View>
                      <Text
                        style={[
                          Styles.poppinsSemiBold,
                          Styles.fontSize16,
                          Styles.lineHeight18,
                          Styles.colorWhite,
                        ]}
                      >
                        {data?.name}
                      </Text>
                    </View>
                  </ImageBackground>
                </LinearGradient>
              ) : (
                <View style={Styles.marginBottom8} />
              )}

              <View
                style={[Styles.backgroundLavenderLite, Styles.borderRadius16, Styles.padding16]}
              >
                <View style={[Styles.marginBottom20]}>
                  <Tabs type={4} data={TABS} selectedId={selectedTabId} onSelect={_handleTabs} />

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
                      // type={1}
                      id="sipAmount"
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
                      onFocus={() => _onFocusAnimation('sipAmount')}
                      onBlur={() => _onBlurAnimation()}
                      minSip={`Min SIP ₹${minSip}`}
                      onSubmitEditing={() => sipAmountRef.current?.focus()}
                      onChangeText={(val: string) => {
                        setSIPAmount(Number(val));
                      }}
                      autoCompleteType="off"
                    />
                  ) : (
                    <AmountInput
                      // type={1}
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
                      error={lumpsumError}
                      minSip={`Min lumpsum ₹${minLumpsum}`}
                      onFocus={() => _onFocusAnimation('phone')}
                      onBlur={() => _onBlurAnimation()}
                      onSubmitEditing={() => lumpsumAmountRef.current?.focus()}
                      onChangeText={(val: string) => {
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
                    {moduleType != 'mf' && (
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
                    )}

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
                      sections={ACCORDION}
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
              Styles.marginBottom16,
            ]}
          >
            {selectedTabId == 1 && (
              <View style={[Styles.paddingTop12, Styles.marginBottom8, Styles.paddingHorizontal16]}>
                <View style={[Styles.row]}>
                  <View style={[Styles.flexOne]}>
                    <SipDetail title="First instalment" value="Today" />
                  </View>
                  <View style={[Styles.flexOne, Styles.row]}>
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
                label={'Continue'}
                type={1}
                isDisabled={apiLoading == true ? apiLoading : disabled}
                loading={apiLoading}
                card={false}
                onPress={_handleContinue}
              />
            </View>
          </View>
        </View>
      )}

      {sipDateModal && (
        <SIPDateModal
          show={sipDateModal}
          selected_date={sipDay}
          onClose={() => setSipDateModal(false)}
          onSelectDate={_handleCalendarDate}
        />
      )}

      {showOtpModal && (
        <VerifyOtpModal
          type={2}
          show={showOtpModal}
          title="OTP verification"
          description="A 4-digit OTP has been sent to your phone, Please enter it below to invest"
          invalidOtp={false}
          loader={apiLoading}
          onPress={_handleOtp}
          onClose={() => setShowOtpModal(false)}
        />
      )}

      {paymentMethodModalStatus && (
        <PaymentMethodModal
          payment_data={paymentMethods}
          show={paymentMethodModalStatus}
          onClose={_handleCloseModal}
          onPrimaryButtonHandle={_handleModalPrimaryButton}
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

export default BasketInvest;
