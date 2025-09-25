/*
 *   File : sign-up.tsx
 *   Author URI : https://evoqins.com
 *   Description : signup screen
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
} from 'react-native';
import Toast from 'react-native-toast-message';
import { RouteProp, useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { SafeAreaView } from 'react-native-safe-area-context';

// manual import
import { Styles } from '../../../Theme';
import { AuthBanner } from '../../Component/AuthBanner';
import { PhoneInput } from '../../Component/FormElements';
import { PrimaryButton, SocialLoginButton } from '../../Component/Button';
import { Statusbar } from '../../Component/StatusBar';
import { Service } from '../../../Service';

type RootStackParamList = {
  'signup-verify-otp': { phone: string; country_code: string; otp_type: string };
  login: { phone: string; country_code: string };
};

type NavigationType = StackNavigationProp<RootStackParamList>;

// Define the type for navigation props
type SignUpRouteProp = RouteProp<any, any>; // Adjust according to your navigation setup

// Define the type for component props
type SignUpRouteProps = {
  route: SignUpRouteProp;
};

const SignUp: React.FC<SignUpRouteProps> = (props: SignUpRouteProps) => {
  const navigation = useNavigation<NavigationType>();

  const phoneRef = useRef<TextInput>(null);

  const [phoneNumber, setPhoneNumber] = useState<string>('');
  const [phoneError, setPhoneError] = useState<string>('');
  const [countryCode, setCountryCode] = useState<string>('+91');
  const [focusId, setFocusId] = useState<string>('');
  const [apiLoading, setApiLoading] = useState<boolean>(false);

  useEffect(() => {
    if (props.route.params?.phone) {
      setPhoneNumber(props.route.params?.phone);
      setCountryCode(props.route.params?.country_code);
    }
  }, [props.route.params?.phone, props.route.params?.country_code]);

  useEffect(() => {
    setPhoneError('');
  }, [phoneNumber]);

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
    console.log(code); // Inspect what structure it actually has
    setCountryCode(code.country_code); // Adjust this based on actual structure
  };

  // handle continue
  const _handleContinue = () => {
    const valid = _validate();
    if (valid == true) {
      // navigation.navigate('signup-verify-otp', { phone: phoneNumber });
      setApiLoading(true);
      _getOtp();
    }
  };

  // Function - validation function
  const _validate = () => {
    let phone_regex;
    if (countryCode === '+91') {
      phone_regex = /^[6-9]\d{9}$/;
    } else {
      phone_regex = /^[2-9]\d{9}$/;
    }
    if (!phoneNumber) {
      setPhoneError('Please enter a valid phone number');
      phoneRef.current?.focus();
      return false;
    } else if (phoneNumber.length !== 10 && countryCode === '+91') {
      setPhoneError('Phone number must be 10 digits');
      phoneRef.current?.focus();
      return false;
    } else if (!phone_regex.test(phoneNumber)) {
      setPhoneError('Please enter a valid mobile number');
      phoneRef.current?.focus();
      return false;
    }
    return true;
  };

  // Function - handle login
  const _handleLogin = async () => {
    navigation.navigate('login');
  };

  // API - Function - get otp
  async function _getOtp() {
    const get = false;
    const api = 'auth/send-otp';
    const token = null;
    const params = {
      country_code: countryCode,
      phone_number: phoneNumber,
      otp_type: 'SIGNUP',
    };
    try {
      const response = await Service(get, api, params, token);
      console.log(api, '===>', JSON.stringify(response), params);
      if (response.status_code == 200) {
        navigation.navigate('signup-verify-otp', {
          phone: phoneNumber,
          country_code: countryCode,
          otp_type: 'SIGNUP',
        });
      } else if (response.status_code == 400 && response.data.flow == 'LOGIN') {
        Toast.show({ type: 'failure', text1: response.message });
        navigation.navigate('login', { phone: phoneNumber, country_code: countryCode });
      } else {
        Toast.show({ type: 'failure', text1: response.message });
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
            title="Get Started"
            subTitle="Enter your phone number to create a new account"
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
              onSubmitEditing={() => phoneRef.current?.focus()}
              onChangeText={(val: string) => setPhoneNumber(val)}
              onChangeCountryCode={(code) => _handleCountryCode(code)}
              autoCompleteType="off"
            />
          </View>

          <View style={[Styles.marginVertical8]}>
            <PrimaryButton
              type={1}
              label={'Get OTP'}
              isDisabled={false}
              loading={apiLoading}
              card={false}
              onPress={_handleContinue}
            />
          </View>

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
          <View style={[Styles.marginVertical8]}>
            <SocialLoginButton
              type={1}
              loading={false}
              isDisabled={false}
              onPress={_handleContinue}
            />
          </View>

          <View style={[Styles.rowCenter, Styles.justifyCenter, Styles.paddingVertical12]}>
            <Text
              style={[
                Styles.poppinsRegular,
                Styles.colorBlack,
                Styles.fontSize14,
                Styles.lineHeight24,
              ]}
            >
              Already have an account?
            </Text>
            <TouchableOpacity activeOpacity={0.8} onPress={_handleLogin}>
              <Text
                style={[
                  Styles.colorPrimary,
                  Styles.poppinsRegular,
                  Styles.fontSize14,
                  Styles.lineHeight24,
                ]}
              >
                {' '}
                Login
              </Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default SignUp;
