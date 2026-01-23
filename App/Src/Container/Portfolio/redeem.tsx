import {
  View,
  Text,
  ScrollView,
  ImageBackground,
  Image,
  TextInput,
  TouchableOpacity,
  Keyboard,
} from 'react-native';
import React, { useEffect, useRef, useState } from 'react';
import { RouteProp, useNavigation } from '@react-navigation/native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { COLORS, CONSTANTS, Styles } from '../../../Theme';
import { CustomNavBar } from '../../Component/Header';
import LinearGradient from 'react-native-linear-gradient';

// manual import
import Images from '../../../Assets/Images';
import { AmountInput } from '../../Component/FormElements';
import { _formatToRupees } from '../../../Helper/converter';
import Icon from '../../../Assets/icon';
import { scaleWidth } from '../../../Helper/responsive';
import { PrimaryButton } from '../../Component/Button';
import { SuccessModal, VerifyOtpModal } from '../../Component/Modal';
import { StackNavigationProp } from '@react-navigation/stack';
import { Statusbar } from '../../Component/Statusbar';
import { Service } from '../../../Service';
import { ScreenLoader } from '../../Component/Others';
import Toast from 'react-native-toast-message';
import { useSelector } from 'react-redux';

// define types
type RootStackParamList = {
  portfolio: undefined;
};

// define navigation type
type NavigationType = StackNavigationProp<RootStackParamList>;

// Define the type for navigation props
type RedeemRouteProp = RouteProp<any, any>; // Adjust according to your navigation setup

// Define the type for component props
type RedeemRouteProps = {
  route: RedeemRouteProp;
};

const Redeem: React.FC<RedeemRouteProps> = (props: RedeemRouteProps) => {
  // useNavigation
  const navigation = useNavigation<NavigationType>();

  const SIGNUP_PROGRESS_DATA = useSelector((state: any) =>
    state.Reducer.SIGNUP_PROGRESS_DATA ? state.Reducer.SIGNUP_PROGRESS_DATA : null,
  );

  //useRef variables
  const amountRef = useRef<TextInput>(null);

  const previousAmountRef = useRef<number | null>(null);

  // useState variable
  const [data, setData] = useState<any>({});
  const [redeemData, setRedeemData] = useState<any>({});
  const [amount, setAmount] = useState<number | null>(null);
  const [focusId, setFocusId] = useState<string>('');
  const [amountError, setAmountError] = useState<string>('');
  const [isSelected, setIsSelected] = useState<boolean>(false);
  const [showOtpModal, setShowOtpModal] = useState<boolean>(false);
  const [successModal, setSuccessModal] = useState<boolean>(false);
  const [screenLoader, setScreenLoader] = useState<boolean>(true);
  const [apiLoading, setApiLoading] = useState<boolean>(false);
  const [investmentId] = useState<number>(props.route.params?.id);

  useEffect(() => {
    setData(props.route.params?.data);
    console.log('data::::', JSON.stringify(props.route.params?.data));
    console.log('redeem data:::', redeemData);
    _redeemOverview(props.route.params?.id);
  }, [props.route.params?.data, props.route.params?.id]);

  // reset error
  useEffect(() => {
    setAmountError('');
  }, [amount]);

  // Function - focus
  const _onFocusAnimation = (val: string) => {
    setFocusId(val);
  };

  // Function - handle blur
  const _onBlurAnimation = () => {
    setFocusId('');
  };

  //  Function - handle check box
  const _handleCheckBox = () => {
    if (!isSelected) {
      previousAmountRef.current = amount;
      setAmount(data?.current_amount);
    } else {
      setAmount(previousAmountRef.current);
    }
    setIsSelected(!isSelected);
  };

  // Function - handle input
  const _handleInput = (val: number) => {
    setAmount(val);
    if (!isSelected) {
      previousAmountRef.current = val;
    }
  };

  //  Function - handle verify and redeem
  const _handleVerify = () => {
    if (amount == null || amount == 0) {
      setAmountError('Please enter amount to withdraw.');
    } else {
      setApiLoading(true);
      _confirmRedeem();
    }
  };

  // Function - handle otp
  const _handleOtp = (otp: string) => {
    setApiLoading(true);
    _redeem(otp);
  };

  // Function - handle close OTP modal
  const _handleClose = () => {
    setShowOtpModal(false);
    setApiLoading(false);
  };

  // Function - handle go back
  const _handleViewOrder = () => {
    setSuccessModal(false);
    navigation.navigate('order-list');
  };

  // API Function - redeem overview
  async function _redeemOverview(id: number) {
    const get = false;
    const api = 'goal/redeem-overview';
    const token = null;
    const params = {
      investment_id: id,
      amount: null,
    };
    try {
      const response = await Service(get, api, params, token);
      console.log(api, '==>', JSON.stringify(response), 'params ==>', JSON.stringify(params));
      if (response.status_code == 200) {
        setRedeemData(response?.data);
      } else {
        Toast.show({ type: 'failure', text1: response.message });
      }
      setScreenLoader(false);
    } catch (err) {
      console.log('Something went wrong', err);
      setScreenLoader(false);
    }
  }

  // API Function - confirm redeem
  async function _confirmRedeem() {
    const get = false;
    const api = 'goal/confirm-redeem';
    const token = null;
    const params = {
      investment_id: investmentId,
      amount: amount,
      redeem_all: isSelected,
      otp_type: SIGNUP_PROGRESS_DATA.kyc_data.is_nri == true ? 2 : 1,
    };
    try {
      const response = await Service(get, api, params, token);
      console.log(api, '==>', JSON.stringify(response), 'params ==>', JSON.stringify(params));
      if (response.status_code == 200) {
        setShowOtpModal(true);
      } else {
        Toast.show({ type: 'failure', text1: response.message });
      }
      setApiLoading(false);
    } catch (err) {
      console.log('Something went wrong', err);
      setApiLoading(false);
    }
  }

  // API Function - redeem
  async function _redeem(otp: string) {
    const get = false;
    const api = 'goal/redeem';
    const token = null;
    const params = {
      investment_id: investmentId,
      amount: amount,
      redeem_all: isSelected,
      otp_type: SIGNUP_PROGRESS_DATA.kyc_data.is_nri == true ? 2 : 1,
      otp: otp,
    };
    try {
      const response = await Service(get, api, params, token);
      console.log(api, '==>', JSON.stringify(response), 'params ==>', JSON.stringify(params));
      if (response.status_code == 200) {
        Keyboard.dismiss();
        setAmount(null);
        setShowOtpModal(false);
        setSuccessModal(true);
      } else {
        Toast.show({ type: 'failure', text1: response.message });
      }
      setApiLoading(false);
    } catch (err) {
      console.log('Something went wrong', err);
      setApiLoading(false);
    }
  }

  return (
    <SafeAreaView
      style={[Styles.flexGrowOne, Styles.backgroundColorWhite]}
      forceInset={CONSTANTS.forceInset}
    >
      <Statusbar type={1} />
      <View style={[Styles.paddingHorizontal16]}>
        <CustomNavBar type={1} navigationEnabled={true} paddingBottom={true} />
      </View>

      {screenLoader == true ? (
        <View style={[Styles.flexOne, Styles.center]}>
          <ScreenLoader type={2} />
        </View>
      ) : (
        <>
          <ScrollView
            style={[Styles.flexOne]}
            keyboardShouldPersistTaps={'always'}
            bounces={false}
            overScrollMode="never"
            showsVerticalScrollIndicator={false}
            contentContainerStyle={[
              Styles.flexGrowOne,
              Styles.paddingHorizontal16,
              Styles.paddingBottom50,
              Styles.paddingTop12,
            ]}
          >
            <Text
              style={[
                Styles.poppinsSemiBold,
                Styles.fontSize16,
                Styles.lineHeight20,
                Styles.colorBlack,
                Styles.marginBottom4,
              ]}
            >
              Redeem
            </Text>

            <LinearGradient
              start={{ x: 0, y: 0 }}
              end={{ x: 0, y: 0.85 }}
              locations={[0, 1]}
              colors={['#0F0F0F', '#29164F']}
              style={[
                Styles.Width328,
                Styles.borderRadius16,
                Styles.alignSelfCenter,
                Styles.marginVertical16,
              ]}
            >
              <ImageBackground
                source={Images.finger_print_banner}
                style={[Styles.Width328, Styles.padding16]}
              >
                <View style={[Styles.rowCenter, Styles.marginBottom20]}>
                  <View style={[Styles.marginRight8]}>
                    <Image
                      source={{ uri: data?.image }}
                      style={[Styles.HeightWidth40, Styles.borderRadius56]}
                    />
                  </View>
                  <View style={[Styles.Width176, Styles.alignItemsFlexStart]}>
                    <Text
                      style={[
                        Styles.poppinsMedium,
                        Styles.fontSize12,
                        Styles.lineHeight18,
                        Styles.colorWhite,
                        Styles.marginBottom4,
                        Styles.paddingVertical1,
                      ]}
                      numberOfLines={1}
                    >
                      {data?.investment_type_name}
                    </Text>
                    <View
                      style={[
                        Styles.backgroundColorLavender,
                        Styles.center,
                        Styles.paddingVertical4,
                        Styles.paddingHorizontal12,
                        Styles.borderRadius36,
                      ]}
                    >
                      <Text
                        style={[
                          Styles.poppinsRegular,
                          Styles.fontSize10,
                          Styles.lineHeight10,
                          Styles.colorWhite,
                        ]}
                      >
                        {data?.type}
                      </Text>
                    </View>
                  </View>
                </View>

                <View style={[Styles.rowSpaceCenter]}>
                  <View style={[Styles.alignItemsFlexStart]}>
                    <Text
                      style={[
                        Styles.poppinsRegular,
                        Styles.fontSize10,
                        Styles.lineHeight12,
                        Styles.colorWhite,
                        Styles.marginBottom4,
                      ]}
                    >
                      Invested
                    </Text>
                    <Text
                      style={[
                        Styles.fontSize14,
                        Styles.lineHeight18,
                        Styles.interRegular,
                        Styles.paddingVertical10,
                        Styles.colorWhite,
                      ]}
                    >
                      ₹
                      <Text
                        style={[
                          Styles.poppinsMedium,
                          Styles.fontSize14,
                          Styles.lineHeight18,
                          Styles.colorWhite,
                        ]}
                      >
                        {_formatToRupees(data?.invested_amount)}
                      </Text>
                    </Text>
                  </View>
                  <View style={[Styles.alignItemsFlexEnd]}>
                    <Text
                      style={[
                        Styles.poppinsRegular,
                        Styles.fontSize10,
                        Styles.lineHeight12,
                        Styles.colorWhite,
                        Styles.marginBottom4,
                      ]}
                    >
                      Current
                    </Text>
                    <Text
                      style={[
                        Styles.fontSize14,
                        Styles.lineHeight18,
                        Styles.interRegular,
                        Styles.paddingVertical10,
                        Styles.colorWhite,
                      ]}
                    >
                      ₹
                      <Text
                        style={[
                          Styles.poppinsMedium,
                          Styles.fontSize14,
                          Styles.lineHeight18,
                          Styles.colorWhite,
                        ]}
                      >
                        {_formatToRupees(data?.current_amount)}
                      </Text>
                    </Text>
                  </View>
                </View>
              </ImageBackground>
            </LinearGradient>
            <View style={[Styles.marginBottom8]}>
              <AmountInput
                id="amount"
                label={'Enter amount'}
                value={_formatToRupees(amount)}
                placeHolder="0"
                autoCapitalize="none"
                focusId={focusId}
                isMandatory={true}
                editable={isSelected == false ? true : false}
                inputRef={amountRef}
                returnKeyType="done"
                secureTextEntry={false}
                maxLength={15}
                error={amountError}
                onFocus={() => _onFocusAnimation('phone')}
                onBlur={() => _onBlurAnimation()}
                onSubmitEditing={() => amountRef.current?.focus()}
                onChangeText={(val: any) => _handleInput(val)}
                autoCompleteType="off"
              />
            </View>

            <TouchableOpacity
              activeOpacity={0.8}
              style={[Styles.rowCenter]}
              onPress={_handleCheckBox}
            >
              <Icon
                name={isSelected == false ? 'unselected' : 'selected'}
                size={isSelected == false ? scaleWidth(20) : scaleWidth(20)}
                color={isSelected == false ? COLORS.PURE_BLACK : COLORS.PRIMARY_COLOR}
              />
              <Text
                style={[
                  Styles.poppinsRegular,
                  Styles.fontSize14,
                  Styles.lineHeight20,
                  Styles.colorBlack,
                  Styles.marginLeft8,
                ]}
              >
                Redeem all
              </Text>
            </TouchableOpacity>
          </ScrollView>
          <View
            style={[
              Styles.marginBottom16,
              Styles.paddingVertical12,
              Styles.paddingHorizontal16,
              Styles.backgroundColorWhitishBlue,
              Styles.marginHorizontal16,
              Styles.borderRadius72,
            ]}
          >
            <PrimaryButton
              type={1}
              loading={apiLoading}
              isDisabled={apiLoading}
              card={false}
              label="Verify & Redeem"
              onPress={_handleVerify}
            />
          </View>
        </>
      )}

      {showOtpModal == true && (
        <VerifyOtpModal
          type={1}
          show={showOtpModal}
          title="OTP Verification"
          loader={apiLoading}
          onPress={_handleOtp}
          onClose={_handleClose}
        />
      )}
      {successModal == true && (
        <SuccessModal
          show={successModal}
          content={'Redemption Successful!'}
          message={
            'Your request has been placed. The amount will be credited to your account soon.'
          }
          label="View orders"
          onClose={() => setSuccessModal(false)}
          onPress={_handleViewOrder}
        />
      )}
    </SafeAreaView>
  );
};

export default Redeem;
