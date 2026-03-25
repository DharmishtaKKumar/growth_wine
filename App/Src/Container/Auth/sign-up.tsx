/*
 *   File : sign-up.tsx
 *   Author URI : https://evoqins.com
 *   Description : signup screen
 *   Integrations : nil
 *   Version : v1.1
 */
import React, { useContext, useEffect, useRef, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  KeyboardAvoidingView,
  ScrollView,
  Keyboard,
  Platform,
} from 'react-native';
import Toast from 'react-native-toast-message';
import { RouteProp, useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { SafeAreaView } from 'react-native-safe-area-context';
import { GoogleSignin } from '@react-native-google-signin/google-signin';
import EncryptedStorage from 'react-native-encrypted-storage';

// manual import
import { Styles } from '../../../Theme';
import { AuthBanner } from '../../Component/AuthBanner';
import { CustomTextInput, PhoneInput, RadioGroup } from '../../Component/FormElements';
import { PrimaryButton, SocialLoginButton } from '../../Component/Button';
import { Statusbar } from '../../Component/Statusbar';
import { Service } from '../../../Service';
import { AuthContext } from '../../../Navigator/router';
import COUNTRY from '../../../Helper/countries-list.json';

const NRI_DATA = [
  { id: 1, label: 'Yes' },
  { id: 2, label: 'No' },
];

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

interface AuthContextProps {
  logIn: () => void;
}

const SignUp: React.FC<SignUpRouteProps> = (props: SignUpRouteProps) => {
  const { logIn } = useContext<AuthContextProps>(AuthContext);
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
  const [googleApiLoading, setGoogleApiLoading] = useState<boolean>(false);
  const [isNri, setIsNri] = useState<number>(2);
  const [keyBoardOffsetHeight, setKeyboardOffsetHeight] = useState<number>(0);

  const filteredCountries =
    isNri === 1
      ? COUNTRY.COUNTRY_DATA.filter((item) => item.country_code !== '+91')
      : COUNTRY.COUNTRY_DATA;

  useEffect(() => {
    const keyboardWillShowListener = Keyboard.addListener('keyboardDidShow', (e) => {
      setKeyboardOffsetHeight(e.endCoordinates.height);
    });

    const keyboardWillHideListener = Keyboard.addListener('keyboardDidHide', () => {
      setKeyboardOffsetHeight(0);
    });

    return () => {
      keyboardWillHideListener.remove();
      keyboardWillShowListener.remove();
    };
  }, []);
  useEffect(() => {
    if (isNri === 1) {
      if (countryCode === '+91' && filteredCountries.length > 0) {
        setCountryCode(filteredCountries[0].country_code);
      }
    } else {
      if (countryCode !== '+91') {
        setCountryCode('+91');
      }
    }
  }, [isNri]);

  useEffect(() => {
    if (props.route.params?.phone) {
      setPhoneNumber(props.route.params?.phone);
      setCountryCode(props.route.params?.country_code);
      setEmail(props.route.params?.email);
    }
  }, [props.route.params?.phone, props.route.params?.country_code]);

  useEffect(() => {
    setPhoneError('');
  }, [phoneNumber, countryCode]);

  useEffect(() => {
    setEmailError('');
  }, [email]);

  // handle back press
  useEffect(() => {
    const unsubscribe = navigation.addListener('focus', () => {
      _handleBackPress();
    });
    return unsubscribe;
  }, [navigation]);

  // Function - google signout on back press
  const _handleBackPress = async () => {
    GoogleSignin.configure({
      offlineAccess: true,
      webClientId: '610587336140-3bnl80kfar1m04njlqkitrcem7a7v08v.apps.googleusercontent.com',
      scopes: ['profile', 'email'],
    });
    try {
      await GoogleSignin.signOut();
    } catch (error) {
      console.log('Google Sign-Out Error: ', error);
    }
  };
  // Function - handle back button
  const _handleBack = () => {
    _handleBackPress();
    navigation.goBack();
  };

  // Function - handle NRI status
  const _handleNriStatus = (id: number) => {
    setIsNri(id);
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
    setCountryCode(code.country_code);
  };

  // handle continue
  const _handleContinue = () => {
    const valid = _validate();
    if (valid == true) {
      setApiLoading(true);
      _getOtp();
    }
  };

  // Function - validation function
  const _validate = () => {
    const email_regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!phoneNumber) {
      setPhoneError('Please enter a valid phone number');
      phoneRef.current?.focus();
      return false;
    } else if (phoneNumber.length !== 10 && countryCode === '+91') {
      setPhoneError('Phone number must be 10 digits');
      phoneRef.current?.focus();
      return false;
    } else if (email == null || email.length == 0) {
      setEmailError('Please enter your email id.');
      emailRef.current?.focus();
      return false;
    } else if (!email_regex.test(email)) {
      setEmailError('Please enter valid email id.');
      emailRef.current?.focus();
      return false;
    }
    //  else if (!phone_regex.test(phoneNumber)) {
    //   setPhoneError('Please enter a valid mobile number');
    //   phoneRef.current?.focus();
    //   return false;
    // }
    return true;
  };

  // Function - handle login
  const _handleLogin = async () => {
    navigation.navigate('login');
  };

  // Function - handle google log in
  function _handleGoogleLogin(data: any) {
    setGoogleApiLoading(true);
    // console.log('google login ', data);
    _googleSignIn(data);
  }

  // API - Function - get otp
  async function _getOtp() {
    const get = false;
    const api = 'auth/send-otp';
    const token = null;
    const params = {
      country_code: countryCode,
      phone_number: phoneNumber,
      is_nri: isNri === 1,
      email: email,
      otp_type: 'SIGNUP',
    };
    try {
      const response = await Service(get, api, params, token);
      console.log(api, '===>', JSON.stringify(response), params);
      if (response?.status_code == 200) {
        navigation.navigate('signup-verify-otp', {
          phone: phoneNumber,
          country_code: countryCode,
          otp_type: 'SIGNUP',
          is_nri: isNri === 1,
          email: email,
        });
      } else if (response?.status_code == 400 && response?.data?.flow == 'LOGIN') {
        Toast.show({ type: 'failure', text1: response?.message });
        navigation.navigate('login', {
          phone: phoneNumber,
          country_code: countryCode,
          is_nri: isNri === 1,
          email: email,
        });
      } else {
        Toast.show({ type: 'failure', text1: response?.message });
      }
      setApiLoading(false);
    } catch (err) {
      console.log('Something went wrong while fetching data. ', err);
      setApiLoading(false);
    }
  }

  // API Function - google sign in
  async function _googleSignIn(data: any) {
    const get = false;
    const api = 'auth/google-signin';
    const token = null;
    const params = data;
    try {
      const response = await Service(get, api, params, token);
      console.log(api, '==>', JSON.stringify(response), 'params ::', JSON.stringify(data));
      if (response?.status_code === 200) {
        const refresh_token = response?.data?.refresh_token;
        const access_token = response?.data?.access_token;
        if (response?.data?.is_mobile_verified == false) {
          navigation.navigate('verify-phone', {
            refresh_token: refresh_token,
            access_token: access_token,
          });
        } else if (response?.data?.is_auth_configured == false) {
          navigation.replace('create-pin', { refresh_token: refresh_token });
        } else if (response?.data?.is_auth_configured) {
          await EncryptedStorage.setItem('@REFRESH_TOKEN', refresh_token);
          logIn();
        }
      } else {
        Toast.show({ type: 'failure', text1: response?.message });
        try {
          await GoogleSignin.signOut();
        } catch (error) {
          console.log('Google Sign-Out Error: ', error);
        }
      }
      setGoogleApiLoading(false);
    } catch (err) {
      console.log('Something went wrong!', err);
      setGoogleApiLoading(false);
    }
  }

  return (
    <SafeAreaView
      style={[Styles.flexGrowOne, Styles.padding16, Styles.backgroundColorWhite]}
      edges={['top']}
    >
      <Statusbar type={1} />
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'padding'}
        enabled={Platform.OS === 'ios' ? true : keyBoardOffsetHeight != 0}
        style={[Styles.flexOne]}
      >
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
              countryList={filteredCountries}
            />
          </View>
          <View style={[Styles.marginBottom16]}>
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

          <View style={[Styles.marginBottom20]}>
            <RadioGroup
              data={NRI_DATA}
              label={'Are you an NRI?'}
              isMandatory={true}
              selectedItem={isNri}
              onSelectItem={_handleNriStatus}
            />
          </View>

          <View style={[Styles.marginVertical8]}>
            <PrimaryButton
              type={1}
              label={'Get OTP'}
              isDisabled={apiLoading || !phoneNumber || !email}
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
              loading={googleApiLoading}
              isDisabled={googleApiLoading}
              onPress={_handleGoogleLogin}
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
