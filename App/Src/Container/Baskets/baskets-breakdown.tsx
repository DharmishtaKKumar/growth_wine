/* File : basket-breakdown.tsx
 * Description :bakset breakdown screen
 * Author URI : https://evoqins.com
 * Integrations :NIL
 * Version : v1.1
 */
import React, { useEffect, useState } from 'react';
import { RouteProp, useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  ImageBackground,
  Image,
  FlatList,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import LinearGradient from 'react-native-linear-gradient';
import Toast from 'react-native-toast-message';
import { useSelector } from 'react-redux';

// manual import
import { COLORS, CONSTANTS, Styles } from '../../../Theme';
import Icon from '../../../Assets/icon';
import { scaleWidth } from '../../../Helper/responsive';
import Images from '../../../Assets/Images';
import { PrimaryButton } from '../../Component/Button';
import { AccountStatus, PaymentMethodModal, VerifyOtpModal } from '../../Component/Modal';
import { Statusbar } from '../../Component/Statusbar';
import { Service } from '../../../Service';
import { _formatToRupees } from '../../../Helper';
import { ScreenLoader } from '../../Component/Others';

// const BASKETS = [
//   {
//     id: 1,
//     name: 'Parag Parikh Flexi Cap Fund Direct Growth',
//     image: Images.fund_2,
//     amount: '4,500',
//     quantity: '2',
//   },
//   {
//     id: 2,
//     name: 'UTI Nifty200 Momentum 30 Index Fund Direct Growth',
//     image: Images.portfolio_2,
//     amount: '500',
//     quantity: '4',
//   },
//   {
//     id: 3,
//     name: 'Zerodha Nifty 1D Rate Liquid ETF',
//     image: Images.fund_3,
//     amount: '500',
//     quantity: '1',
//   },
// ];

// define types
type RootStackParamList = {
  'baskets-breakdown': { data: any };
};

// define navigation type
type NavigationType = StackNavigationProp<RootStackParamList>;

// Define the type for navigation props
type BasketBreakdownRouteProps = RouteProp<any, any>; // Adjust according to your navigation setup

// Define the type for component props
type BasketBreakdownRouteProp = {
  route: BasketBreakdownRouteProps;
};

const BasketsBreakdown: React.FC<BasketBreakdownRouteProp> = (props: BasketBreakdownRouteProp) => {
  // useNavigation
  const navigation = useNavigation<NavigationType>();

  // useSelector variable
  const SIGNUP_PROGRESS_DATA = useSelector((state: any) => state.Reducer.SIGNUP_PROGRESS_DATA);

  // useState variables
  const [data, setData] = useState<any>(props.route.params?.data);
  const [id] = useState<number>(props.route.params?.id);
  const [sipAmount] = useState<number>(props.route.params?.sip_amount);
  const [lumpsumAmount] = useState<number>(props.route.params?.lumpsum_amount);
  const [investmentId, setInvestmentId] = useState<number | null>(null);
  const [paymentMethodModalStatus, setPaymentMethodModalStatus] = useState<boolean>(false);
  const [paymentMethods, setPaymentMethods] = useState<any>([]);
  const [apiLoading, setApiLoading] = useState(false);
  const [showOtpModal, setShowOtpModal] = useState(false);
  const [paymentType, setPaymentType] = useState<string>('');
  const [stepUpAmount] = useState<number>(props.route.params?.step_sip);
  const [sipDate] = useState<number>(props.route.params?.sip_date);
  const [investment] = useState<number>(props?.route?.params?.investment);
  const [accountStatusModal, setAccountStatusModal] = useState<boolean>(false);
  const [accountStatus, setAccountStatus] = useState<number>(1);
  const [breakdownData, setBreakdownData] = useState<any>([]);
  const [screenLoader, setScreenLoader] = useState<boolean>(true);

  useEffect(() => {
    _getPaymentMethods();
    setData(props.route.params?.data);
    _getInvestmentBreakdown(
      props.route.params?.id,
      props.route.params?.lumpsum_amount,
      props.route.params?.sip_amount,
      props?.route?.params?.investment,
    );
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

  // Function - handle back
  const _handleBack = () => {
    navigation.goBack();
  };

  // Function - handle pay now
  const _handlePayNow = () => {
    setPaymentMethodModalStatus(true);
  };

  //Function to handle the pay method modal
  const _handleCloseModal = () => {
    setPaymentMethodModalStatus(false);
  };

  //Function to handle modal primary button
  const _handleModalPrimaryButton = (id: number) => {
    const payment = id == 1 ? 'NETBANKING' : id == 2 ? 'UPI' : 'MANDATE';
    setPaymentMethodModalStatus(false);
    setPaymentType(payment);
    setApiLoading(true);
    if (
      SIGNUP_PROGRESS_DATA?.kyc_data.status == 'ACCOUNT_CREATED' ||
      SIGNUP_PROGRESS_DATA?.kyc_data.status == 'INVESTED'
    ) {
      _basketConfirmInvest(payment);
    } else {
      setPaymentMethodModalStatus(false);
      setAccountStatusModal(true);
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

  // Function - handle otp
  const _handleOtp = (otp: number | string) => {
    console.log('OTP :: ', otp);
    _basketInvest(otp);
  };

  // API Function - get invest
  async function _getInvestmentBreakdown(
    investment_type_id: number,
    lumpsum: number,
    sip_amount: number,
    type: number,
  ) {
    const get = false;
    const api = 'goal/investment-breakdown';
    const token = null;
    const params = {
      investment_id: null,
      investment_type_id: investment_type_id,
      lumpsum: {
        amount: type == 1 ? null : lumpsum,
      },
      sip: {
        amount: type == 2 ? null : sip_amount,
      },
    };
    try {
      const response = await Service(get, api, params, token);
      console.log(api, '==>', JSON.stringify(response), 'params ==>', JSON.stringify(params));
      if (response?.status_code == 200) {
        setBreakdownData(response?.data?.fund_summary);
      }
      setScreenLoader(false);
    } catch (err) {
      console.log('Something went wrong', err);
      setScreenLoader(false);
    }
  }

  // API  Function - get payment methods
  async function _getPaymentMethods() {
    const get = true;
    const api = 'goal/investment-payment-methods';
    const token = null;
    const params = null;
    try {
      const response = await Service(get, api, params, token);
      if (response.status_code == 200) {
        if (sipAmount == null) {
          const payment_methods = response?.data?.filter((item) => item.slug !== 'BANK_MANDATE');
          setPaymentMethods(payment_methods);
        } else {
          setPaymentMethods(response?.data);
        }
      }
    } catch (err) {
      console.log('Something went wrong', err);
    }
  }

  const _investData = (payment: any) => {
    const sip_amount = {
      date: sipDate,
      amount: sipAmount,
      get_first_installment: true,
      step_sip: stepUpAmount,
    };
    const lumpsum_amount = {
      amount: lumpsumAmount,
    };
    const params = {
      investment_id: investmentId,
      investment_type_id: id,
      payment_type: payment,
      type: null,
      lumpsum: investment == 1 ? null : lumpsum_amount,
      sip: investment == 2 ? null : sip_amount,
      mandate_id: null,
      platform: 'mobile',
    };
    return params;
  };

  // API  Function - basket confirm invest
  async function _basketConfirmInvest(payment: any) {
    setApiLoading(true);
    const get = false;
    const api = 'goal/confirm-invest';
    const token = null;
    const params = {
      ..._investData(payment),
    };
    try {
      const response = await Service(get, api, params, token);
      console.log(api, '==>', JSON.stringify(response), 'params ==>', JSON.stringify(params));
      if (response.status_code == 200) {
        setPaymentMethodModalStatus(false);
        setInvestmentId(response?.data?.investment_id);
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
  async function _basketInvest(otp: number | string) {
    setApiLoading(true);
    const get = false;
    const api = 'goal/invest';
    const token = null;
    const params = {
      otp: otp,
      ..._investData(paymentType),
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

  return (
    <SafeAreaView
      style={[Styles.flexGrowOne, Styles.backgroundColorWhite]}
      forceInset={CONSTANTS.forceInset}
    >
      <Statusbar type={1} />
      <View style={[Styles.paddingHorizontal16]}>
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
            Styles.alignSelfFlexStart,
          ]}
        >
          Invest
        </Text>
      </View>
      {screenLoader == true ? (
        <View style={[Styles.flexOne, Styles.center]}>
          <ScreenLoader type={2} />
        </View>
      ) : (
        <>
          <ScrollView
            keyboardShouldPersistTaps={'always'}
            bounces={false}
            style={[Styles.backgroundColorWhite, Styles.paddingHorizontal16]}
            showsVerticalScrollIndicator={false}
            overScrollMode="never"
          >
            <LinearGradient
              start={{ x: 0, y: 0 }}
              end={{ x: 0, y: 0.85 }}
              locations={[0, 1]}
              colors={['#0F0F0F', '#29164F']}
              style={[
                Styles.borderRadius16,
                Styles.alignSelfCenter,
                Styles.marginTop16,
                Styles.marginBottom12,
              ]}
            >
              <ImageBackground
                source={Images.finger_print_1}
                style={[Styles.padding12, Styles.Width328]}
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
                      source={{ uri: data.image }}
                      style={[Styles.HeightWidth40, Styles.resizeModeContain]}
                    />
                  </View>

                  <View>
                    <Text
                      style={[
                        Styles.poppinsSemiBold,
                        Styles.fontSize16,
                        Styles.lineHeight18,
                        Styles.colorWhite,
                      ]}
                    >
                      {data.name}
                    </Text>
                    <Text
                      style={[
                        Styles.poppinsRegular,
                        Styles.fontSize10,
                        Styles.lineHeight18,
                        Styles.colorWhite,
                        Styles.marginTop6,
                      ]}
                    >
                      Investment amount{' '}
                      <Text
                        style={[
                          Styles.interMedium,
                          Styles.fontSize14,
                          Styles.lineHeight18,
                          Styles.marginLeft4,
                        ]}
                      >
                        ₹{_formatToRupees(sipAmount ? sipAmount : lumpsumAmount)}
                      </Text>
                    </Text>
                  </View>
                </View>
              </ImageBackground>
            </LinearGradient>

            <Text
              style={[
                Styles.poppinsSemiBold,
                Styles.fontSize12,
                Styles.lineHeight20,
                Styles.colorBlack,
                Styles.paddingVertical2,
              ]}
            >
              Basket breakdown
            </Text>

            <View style={[Styles.alignSelfCenter, Styles.marginTop8]}>
              <FlatList
                data={breakdownData}
                bounces={false}
                overScrollMode={'never'}
                keyboardShouldPersistTaps="always"
                showsVerticalScrollIndicator={false}
                style={[Styles.flexGrowOne]}
                keyExtractor={(item, i) => `key-${i}`}
                renderItem={({ item, index }) => {
                  const isLastItem = index === breakdownData.length - 1;
                  return (
                    <View
                      style={[
                        Styles.Width328,
                        Styles.row,
                        Styles.paddingHorizontal8,
                        Styles.paddingVertical12,
                        Styles.backgroundColorPowderPink,
                        !isLastItem && Styles.marginBottom8,
                        Styles.borderRadius8,
                      ]}
                    >
                      <Image
                        source={{ uri: item.fund_image }}
                        style={[
                          Styles.Height32,
                          Styles.Width32,
                          Styles.borderRadius48,
                          Styles.marginRight8,
                        ]}
                      />
                      <View style={[Styles.flexOne]}>
                        <View
                          style={[
                            Styles.rowSpace,
                            Styles.paddingBottom4,
                            Styles.borderBottomWidth1,
                            Styles.borderBottomColorWhite,
                          ]}
                        >
                          <Text
                            style={[
                              Styles.poppinsRegular,
                              Styles.fontSize12,
                              Styles.lineHeight16,
                              Styles.colorBlack,
                              Styles.flexOne,
                              Styles.marginRight16,
                            ]}
                          >
                            {item.scheme_name}
                          </Text>

                          <Text
                            style={[
                              Styles.poppinsSemiBold,
                              Styles.fontSize12,
                              Styles.lineHeight16,
                              Styles.colorBlack,
                              Styles.paddingVertical2,
                            ]}
                          >
                            <Text style={[Styles.interSemiBold]}>₹</Text>
                            {_formatToRupees(item.total_amount)}
                          </Text>
                        </View>
                        <Text
                          style={[
                            Styles.poppinsRegular,
                            Styles.fontSize12,
                            Styles.lineHeight16,
                            Styles.colorBlack,
                            Styles.Width226,
                            Styles.marginTop4,
                          ]}
                        >
                          Allocation:{' '}
                          <Text style={[Styles.poppinsMedium]}>{item.allocation_percentage}%</Text>
                        </Text>
                      </View>
                    </View>
                  );
                }}
              />
            </View>
          </ScrollView>
          <View style={[Styles.margin16]}>
            <PrimaryButton
              type={1}
              label="Pay now"
              loading={false}
              isDisabled={false}
              card={false}
              onPress={_handlePayNow}
            />
          </View>
        </>
      )}

      {showOtpModal && (
        <VerifyOtpModal
          type={2}
          show={showOtpModal}
          title="OTP verification"
          description="A 4-digit OTP has been sent to your phone, Please enter it below to invest."
          invalidOtp={false}
          loader={apiLoading}
          onPress={_handleOtp}
          onClose={() => setShowOtpModal(false)}
        />
      )}
      {/* payment method modal */}
      {paymentMethodModalStatus && (
        <PaymentMethodModal
          loading={apiLoading}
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

      {/* {successModalStatus && (
        <SuccessModal
          show={successModalStatus}
          content={'Payment successful'}
          message={'Payment is successfully done'}
          label="Go back"
          onClose={_handleSuccessModalClose}
          onPress={_handleSuccessPrimary}
        />
      )} */}
    </SafeAreaView>
  );
};

export default BasketsBreakdown;
