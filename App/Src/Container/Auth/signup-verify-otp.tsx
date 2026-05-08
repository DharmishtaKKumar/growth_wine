/*
 *   File : signup-verify-otp.tsx
 *   Author URI : https://evoqins.com
 *   Description : signup-verify otp screen
 *   Integrations : nil
 *   Version : v1.1
 */
import React, { useContext, useEffect, useRef, useState } from 'react';
import {
  Keyboard,
  KeyboardAvoidingView,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { StackNavigationProp } from '@react-navigation/stack';
import { RouteProp, useNavigation } from '@react-navigation/native';
import { SafeAreaView } from 'react-native-safe-area-context';
import EncryptedStorage from 'react-native-encrypted-storage';
import Toast from 'react-native-toast-message';

import { AuthBanner } from '../../Component/AuthBanner';
import OtpInput from '../../Component/FormElements/otp-input';
import { Styles } from '../../../Theme';
import { PrimaryButton } from '../../Component/Button';
import { Statusbar } from '../../Component/Statusbar';
import { Service } from '../../../Service';
import { AuthContext } from '../../../Navigator/router';

type RootStackParamList = {
  'create-pin': { refresh_token: string };
};

type NavigationType = StackNavigationProp<RootStackParamList>;

// Define the type for navigation props
type SignUpRouteProp = RouteProp<any, any>; // Adjust according to your navigation setup

// Define the type for component props
type SignUpRouteProps = {
  route: SignUpRouteProp;
};

interface AuthContextProps {
  logIn: () => void;
}

const SignUpVerifyOtp: React.FC<SignUpRouteProps> = (props: SignUpRouteProps) => {
  const { logIn } = useContext<AuthContextProps>(AuthContext);
  const navigation = useNavigation<NavigationType>();

  // useRef variable
  const otpRef = useRef<TextInput | null>(null);

  // useState variable
  const [phoneNumber, setPhoneNumber] = useState<string>('');
  const [countryCode, setCountryCode] = useState<string>('');
  const [email, setEmail] = useState<string>('');
  const [otpType, setOtpType] = useState<string>('');
  const [otp, setOtp] = useState<string>('');
  const [otpError, setOtpError] = useState<string>('');
  const [invalidPin, setInvalidPin] = useState<boolean>(false);
  const [focusId, setFocusId] = useState<string>('');
  const [second, setSecond] = useState<number>(60);
  const [apiLoading, setApiLoading] = useState<boolean>(false);
  const [isNri] = useState<boolean>(props?.route?.params?.is_nri);
  const [refreshToken] = useState<string>(props?.route?.params?.refresh_token);
  const [accessToken] = useState<string>(props?.route?.params?.access_token);

  // Set email otp timer
  useEffect(() => {
    if (second > 0) {
      setTimeout(() => setSecond(second - 1), 1000);
    }
  }, [second]);

  useEffect(() => {
    setPhoneNumber(props.route.params?.phone);
    setCountryCode(props.route.params?.country_code);
    setOtpType(props.route.params?.otp_type);
    setEmail(props?.route?.params?.email);
    console.log(props?.route?.params?.email);
  }, [
    props.route.params?.phone,
    props.route.params?.country_code,
    props.route.params?.otp_type,
    props?.route?.params?.email,
  ]);

  // Function - handle back
  const _handleBack = () => {
    navigation.goBack();
  };

  // Function - text input function for focus
  const _onFocusAnimation = (val: string) => {
    setFocusId(val);
  };

  // Function - text input functions for blur
  const _onBlurAnimation = () => {
    setFocusId('');
  };

  // Function - handle email otp
  function _handleOtp(status: boolean, otp: any) {
    setOtp(otp);
    setOtpError('');
    setInvalidPin(false);
    if (status == true) {
      otpRef.current?.focus();
    }
  }

  // Function - resend phone otp 1
  function _resendPhoneOtp() {
    _getOtp();
  }

  // function - handle continue
  const _handleContinue = () => {
    Keyboard.dismiss();
    const valid = _validate();
    if (valid == true) {
      if (refreshToken) {
        setApiLoading(true);
        _verifyPhoneOtp();
      } else {
        setApiLoading(true);
        _verifyOtp();
      }
      // navigation.replace('create-pin');
    }
  };

  // Function - validation
  const _validate = () => {
    if (otp.length == 0) {
      setOtpError('OTP cannot be empty.');
      return false;
    } else if (otp.length < 4) {
      setOtpError('Invalid OTP');
      return false;
    } else if (/[^0-9]/.test(otp)) {
      setOtpError('Invalid OTP'); // Special characters or letters found
      return false;
    }
    return true;
  };

  // API Function - resend otp
  async function _getOtp() {
    const get = false;
    const api = 'auth/send-otp';
    const token = null;
    const params = {
      country_code: countryCode,
      phone_number: phoneNumber,
      otp_type: otpType,
      email: email,
      is_nri: props?.route?.params?.is_nri,
    };
    try {
      const response = await Service(get, api, params, token);
      console.log(api, '===>', JSON.stringify(response), params);
      if (response?.status_code == 200) {
        setSecond(60);
        setOtp('');
        setOtpError('');
      } else {
        Toast.show({ type: 'failure', text1: response?.message });
      }
    } catch (err) {
      console.log('Something went wrong while fetching data. ', err);
    }
  }

  // API Function - verify otp
  async function _verifyOtp() {
    const get = false;
    const api = 'auth/verify-otp';
    const token = null;
    const params = {
      country_code: countryCode,
      phone_number: phoneNumber,
      otp: otp,
      otp_type: otpType,
      email: email,
      is_nri: props?.route?.params?.is_nri,
    };
    try {
      const response = await Service(get, api, params, token);
      console.log(api, '===>', JSON.stringify(response), params);
      if (response.status_code == 200) {
        const refresh_token = response?.data?.refresh_token;
        if (response?.data?.is_auth_configured == false) {
          navigation.replace('create-pin', { refresh_token: refresh_token });
        } else if (response?.data?.is_auth_configured) {
          await EncryptedStorage.setItem('@REFRESH_TOKEN', refresh_token);
          logIn();
        }
      } else {
        Toast.show({ type: 'failure', text1: response?.message });
        setOtp('');
      }
      setApiLoading(false);
    } catch (err) {
      console.log('Something went wrong while fetching data. ', err);
      setApiLoading(false);
    }
  }

  // API Function - verify phone otp
  async function _verifyPhoneOtp() {
    const get = false;
    const api = 'auth/verify-add-mobile';
    const token = accessToken;
    const params = {
      country_code: countryCode,
      phone_number: phoneNumber,
      otp: otp,
    };
    try {
      const response = await Service(get, api, params, token);
      console.log(api, '===>', JSON.stringify(response), params);
      if (response.status_code == 200) {
        navigation.replace('create-pin', { refresh_token: refreshToken });
      } else {
        Toast.show({ type: 'failure', text1: response.message });
        setOtp('');
      }
      setApiLoading(false);
    } catch (err) {
      console.log('Something went wrong while fetching data. ', err);
      setApiLoading(false);
    }
  }

  return (
    <SafeAreaView
      style={[Styles.flexGrowOne, Styles.padding16, Styles.backgroundColorWhite]}
      edges={['top']}
    >
      <Statusbar type={1} />
      <KeyboardAvoidingView enabled={true} style={[Styles.flexOne]} keyboardVerticalOffset={0}>
        <ScrollView
          style={[Styles.flexOne]}
          keyboardShouldPersistTaps={'always'}
          bounces={false}
          overScrollMode="never"
          showsVerticalScrollIndicator={false}
          contentContainerStyle={[Styles.flexGrowOne]}
        >
          <AuthBanner
            title={otpType == 'SIGNUP' ? 'OTP verification' : 'Phone verification'}
            subTitle={`Enter 4-digit OTP sent to ${
              isNri == true || countryCode != '+91' ? email : countryCode + ' ' + phoneNumber
            }`}
            backButton={true}
            onBack={_handleBack}
          />

          <View style={[Styles.marginTop16]}>
            <OtpInput
              id={'phone-otp'}
              label={'OTP'}
              type={1}
              isPin={false}
              value={otp}
              error={otpError}
              autoFocus={true}
              pinInvalid={invalidPin}
              inputRef={otpRef}
              focusId={focusId}
              onFocus={() => _onFocusAnimation('phone-otp')}
              onBlur={() => _onBlurAnimation()}
              onChangeValue={_handleOtp}
              onSubmit={() => Keyboard.dismiss()}
            />
            {/* resend otp */}
            <View style={[Styles.rowCenter, Styles.marginBottom8, Styles.marginTop6]}>
              <Text
                style={[
                  Styles.poppinsRegular,
                  Styles.fontSize14,
                  Styles.lineHeight20,
                  Styles.colorTextGrey,
                  Styles.paddingLeft4,
                ]}
              >
                Didn’t get code yet?
              </Text>
              {/* resend otp button */}
              <TouchableOpacity
                activeOpacity={0.7}
                disabled={second != 0}
                style={[Styles.rowCenter, second > 0 && Styles.opacity05]}
                onPress={() => _resendPhoneOtp()}
              >
                <Text
                  style={[
                    Styles.poppinsMedium,
                    Styles.fontSize14,
                    Styles.lineHeight20,
                    Styles.colorPrimary,
                    // Styles.colorLightLavender,
                    Styles.paddingLeft4,
                  ]}
                >
                  Resend OTP
                </Text>
                <Text
                  style={[
                    Styles.poppinsMedium,
                    Styles.fontSize14,
                    Styles.lineHeight20,
                    Styles.colorPrimary,
                    Styles.paddingLeft4,
                  ]}
                >
                  {second > 0 ? (
                    <Text style={[]}>
                      in {second} {second > 1 ? 'seconds' : 'second'}
                    </Text>
                  ) : (
                    ''
                  )}
                </Text>
              </TouchableOpacity>
            </View>
          </View>

          <View style={[Styles.marginVertical16]}>
            <PrimaryButton
              type={1}
              label={'Verify'}
              isDisabled={otp.length != 4}
              loading={apiLoading}
              card={false}
              onPress={_handleContinue}
            />
          </View>
          <View>
            <View>
              <Text
                style={[
                  Styles.poppinsRegular,
                  Styles.fontSize10,
                  Styles.lineHeight16,
                  Styles.colorTextGrey,
                ]}
              >
                Join with confidence! We value transparency. By continuing, you agree to our
                <Text style={[Styles.poppinsMedium, Styles.colorPrimary]}>
                  {` `}Terms of services
                </Text>
                {` `}and
                <Text style={[Styles.poppinsMedium, Styles.colorPrimary]}>
                  {` `}Privacy Policy.
                </Text>
              </Text>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default SignUpVerifyOtp;
