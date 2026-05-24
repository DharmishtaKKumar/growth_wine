/*
 *   File : login.tsx
 *   Author URI : https://evoqins.com
 *   Description : login screen
 *   Integrations : nil
 *   Version : v1.1
 */

import React, { useEffect, useRef, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  KeyboardAvoidingView,
  ScrollView,
  Keyboard,
} from 'react-native';
import Toast from 'react-native-toast-message';
import { SafeAreaView } from 'react-native-safe-area-context';
import { CommonActions, RouteProp, useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';

// manual import
import { Styles } from '../../../Theme';
import { AuthBanner } from '../../Component/AuthBanner';
import { CustomTextInput, PhoneInput } from '../../Component/FormElements';
import { PrimaryButton } from '../../Component/Button';
import { Statusbar } from '../../Component/Statusbar';
import { Service } from '../../../Service';

type RootStackParamList = {
  'signup-verify-otp': { phone: string; country_code: string; otp_type: string };
  'sign-up': { phone: string; country_code: string };
};

type NavigationType = StackNavigationProp<RootStackParamList>;

// Define the type for navigation props
type LoginRouteProp = RouteProp<any, any>;

// Define the type for component props
type LoginRouteProps = {
  route: LoginRouteProp;
};

const Login: React.FC<LoginRouteProps> = (props: LoginRouteProps) => {
  const navigation = useNavigation<NavigationType>();

  const phoneRef = useRef<TextInput>(null);
  const emailRef = useRef<TextInput>(null);

  const [phoneNumber, setPhoneNumber] = useState<string>('');
  const [phoneError, setPhoneError] = useState<string>('');
  const [email, setEmail] = useState<string>('');
  const [emailError, setEmailError] = useState<string>('');
  const [countryCode, setCountryCode] = useState<string>('+91');
  const [focusId, setFocusId] = useState<string>('');
  const [apiLoading, setApiLoading] = useState<boolean>(false);
  const [isNri, setIsNri] = useState<boolean>(false);

  useEffect(() => {
    if (props.route.params?.phone) {
      setPhoneNumber(props.route.params?.phone);
      setCountryCode(props.route.params?.country_code);
      setEmail(props.route.params?.email);
    }
  }, [props.route.params?.phone, props.route.params?.country_code, props.route.params?.email]);

  useEffect(() => {
    setPhoneError('');
  }, [phoneNumber]);

  useEffect(() => {
    setEmailError('');
  }, [email]);

  // Function - handle back button
  const _handleBack = () => {
    navigation.goBack();
  };

  // Function - focus
  const _onFocusAnimation = (val: string) => {
    setFocusId(val);
  };

  // Function - handle blur
  const _onBlurAnimation = () => {
    setFocusId('');
  };

  // Function - updating the country code
  const _handleCountryCode = (code: any) => {
    console.log(code);
    setCountryCode(code.country_code);
    if (code.country_code != '+91') {
      setIsNri(true);
      setEmail('');
    }
  };

  // handle continue
  const _handleContinue = () => {
    Keyboard.dismiss();
    const valid = _validate();
    if (valid == true) {
      setApiLoading(true);
      _getOtp();
    }
  };

  // Function - validation function
  const _validate = () => {
    if (countryCode === '+91') {
      const phone_regex = /^[6-9]\d{9}$/;
      if (!phoneNumber || phoneNumber == null) {
        setPhoneError('Please enter phone number');
        phoneRef.current?.focus();
        return false;
      } else if (phoneNumber.length !== 10) {
        setPhoneError('Phone number must be 10 digits');
        phoneRef.current?.focus();
        return false;
      } else if (!phone_regex.test(phoneNumber)) {
        setPhoneError('Please enter a valid phone number');
        phoneRef.current?.focus();
        return false;
      }
    } else {
      const email_regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!email || email.length == 0 || email == null) {
        setEmailError('Please enter email id');
        emailRef.current?.focus();
        return false;
      } else if (!email_regex.test(email)) {
        setEmailError('Please enter a valid email id');
        emailRef.current?.focus();
        return false;
      }
    }
    return true;
  };

  // Function - handle signup
  const _handleSignUp = () => {
    navigation.dispatch(
      CommonActions.reset({
        index: 0,
        routes: [
          {
            name: 'sign-up',
          },
        ],
      }),
    );
  };

  // API - Function - get otp
  async function _getOtp() {
    const get = false;
    const api = 'auth/send-otp';
    const token = null;
    const params = {
      country_code: countryCode,
      phone_number: phoneNumber,
      email: countryCode == '+91' ? null : email,
      otp_type: 'LOGIN',
    };
    try {
      const response = await Service(get, api, params, token);
      console.log(api, '===>', JSON.stringify(response), JSON.stringify(params));
      if (response.status_code == 200) {
        navigation.navigate('signup-verify-otp', {
          phone: phoneNumber,
          country_code: countryCode,
          otp_type: 'LOGIN',
          email: email,
          is_nri: isNri,
        });
      } else if (response?.status_code == 400 && response?.data?.flow == 'SIGNUP') {
        Toast.show({ type: 'failure', text1: response?.message });
        navigation.navigate('sign-up', { phone: phoneNumber, country_code: countryCode });
      } else {
        Toast.show({ type: 'failure', text1: response?.message });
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
            title="Login"
            subTitle="Enter your phone number to access your account"
            backButton={true}
            onBack={_handleBack}
          />

          <View style={[Styles.marginVertical16]}>
            <PhoneInput
              id="phone"
              label="Phone number"
              value={phoneNumber}
              type={2}
              countryCode={countryCode}
              placeHolder="Enter your phone number"
              autoCapitalize="none"
              focusId={focusId}
              isMandatory={true}
              editable={true}
              inputRef={phoneRef}
              returnKeyType="done"
              secureTextEntry={false}
              maxLength={10}
              error={phoneError}
              onFocus={() => _onFocusAnimation('phone')}
              onBlur={() => _onBlurAnimation()}
              onSubmitEditing={() => Keyboard.dismiss()}
              onChangeText={(val: string) => setPhoneNumber(val)}
              onChangeCountryCode={(code) => _handleCountryCode(code)}
              autoCompleteType="off"
            />
          </View>

          {countryCode != '+91' && (
            <>
              <View style={[Styles.rowCenter, Styles.justifyCenter, Styles.paddingVertical4]}>
                <View style={[Styles.Height1, Styles.Width148, Styles.backgroundColorGrey]} />
                <Text
                  style={[
                    Styles.poppinsRegular,
                    Styles.fontSize12,
                    Styles.lineHeight16,
                    Styles.colorLightGrey,
                    Styles.paddingHorizontal8,
                  ]}
                >
                  OR
                </Text>
                <View style={[Styles.Height1, Styles.Width148, Styles.backgroundColorGrey]} />
              </View>
              <View style={[Styles.marginBottom16, Styles.marginTop12]}>
                <CustomTextInput
                  id={'email'}
                  type={3}
                  label="Email"
                  value={email}
                  inputRef={emailRef}
                  error={emailError}
                  placeHolder="Enter email"
                  isMandatory={true}
                  editable={true}
                  focusId={focusId}
                  secureTextEntry={false}
                  returnKeyType="done"
                  keyboardType="email"
                  autoCapitalize="none"
                  autoFocus={false}
                  onChangeText={(val) => setEmail(val)}
                  onBlur={() => _onBlurAnimation()}
                  onFocus={() => _onFocusAnimation('email')}
                  autoCompleteType="none"
                  onSubmitEditing={() => emailRef.current?.focus()}
                />
              </View>
            </>
          )}

          <View style={[Styles.marginTop8, Styles.marginBottom16]}>
            <PrimaryButton
              type={1}
              label={'Get OTP'}
              isDisabled={apiLoading || !phoneNumber}
              loading={apiLoading}
              card={false}
              onPress={_handleContinue}
            />
          </View>

          <View style={[Styles.rowCenter, Styles.justifyCenter]}>
            <Text
              style={[
                Styles.poppinsRegular,
                Styles.colorBlack,
                Styles.fontSize14,
                Styles.lineHeight24,
              ]}
            >
              Don’t have an account?
            </Text>
            <TouchableOpacity activeOpacity={0.8} onPress={_handleSignUp}>
              <Text
                style={[
                  Styles.colorPrimary,
                  Styles.poppinsRegular,
                  Styles.fontSize14,
                  Styles.lineHeight24,
                ]}
              >
                {' '}
                Sign up
              </Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default Login;
