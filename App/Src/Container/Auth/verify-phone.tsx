/*
 *   File : verify-phone.tsx
 *   Author URI : https://evoqins.com
 *   Description : verify phone screen
 *   Integrations : nil
 *   Version : v1.1
 */
import React, { useEffect, useRef, useState } from 'react';
import { Keyboard, KeyboardAvoidingView, Text, TextInput, View } from 'react-native';
import { StackNavigationProp } from '@react-navigation/stack';
import { RouteProp, useNavigation } from '@react-navigation/native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Toast from 'react-native-toast-message';

import { CONSTANTS, Styles } from '../../../Theme';
import { PrimaryButton } from '../../Component/Button';
import { Statusbar } from '../../Component/Statusbar';
import { Service } from '../../../Service';
import { GoogleSignin } from '@react-native-google-signin/google-signin';
import { CustomNavBar } from '../../Component/Header';
import { PhoneInput } from '../../Component/FormElements';

type RootStackParamList = {
  'signup-verify-otp': {
    refresh_token: string;
    access_token: string;
    country_code: string;
    phone: string;
  };
};

type NavigationType = StackNavigationProp<RootStackParamList>;

// Define the type for navigation props
type VerifyPhoneRouteProp = RouteProp<any, any>; // Adjust according to your navigation setup

// Define the type for component props
type VerifyPhoneRouteProps = {
  route: VerifyPhoneRouteProp;
};

const VerifyPhone: React.FC<VerifyPhoneRouteProps> = (props: VerifyPhoneRouteProps) => {
  const navigation = useNavigation<NavigationType>();
  const phoneRef = useRef<TextInput>(null);
  const [phoneNumber, setPhoneNumber] = useState<string>('');
  const [countryCode, setCountryCode] = useState<string>('+91');
  const [phoneError, setPhoneError] = useState<string>('');
  const [apiLoading, setApiLoading] = useState<boolean>(false);
  const [focusId, setFocusId] = useState<string>('');
  const [refreshToken] = useState<string>(props?.route?.params?.refresh_token);
  const [accessToken] = useState<string>(props?.route?.params?.access_token);

  useEffect(() => {
    const unsubscribe = navigation.addListener('focus', () => {
      _handleGoogleLogout();
    });
    return unsubscribe;
  }, [navigation]);

  const _handleGoogleLogout = async () => {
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

  const _handleBack = () => {
    _handleGoogleLogout();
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
  };

  // Function - validation
  const _validation = () => {
    const phone_regex = /^[6-9]\d{9}$/;
    if (!phoneNumber || phoneNumber == null) {
      setPhoneError('Please enter phone number');
      phoneRef.current?.focus();
      return false;
    } else if (countryCode === '+91') {
      if (phoneNumber.length !== 10) {
        setPhoneError('Phone number must be 10 digits');
        phoneRef.current?.focus();
        return false;
      } else if (!phone_regex.test(phoneNumber)) {
        setPhoneError('Please enter a valid phone number');
        phoneRef.current?.focus();
        return false;
      }
    }
    return true;
  };

  // Function - handle verify phone
  const _handleVerifyPhone = () => {
    const valid = _validation();
    if (valid == true) {
      _verifyPhone();
    }
  };

  // API Function - verify phone
  async function _verifyPhone() {
    const get = false;
    const api = 'auth/send-add-mobile-otp';
    const token = accessToken;
    const params = {
      country_code: countryCode,
      phone_number: phoneNumber,
    };
    try {
      const response = await Service(get, api, params, token);
      console.log(api, '==>', JSON.stringify(response), 'params ==>', params, token);
      if (response?.status_code == 200) {
        navigation.replace('signup-verify-otp', {
          refresh_token: refreshToken,
          access_token: accessToken,
          phone: phoneNumber,
          country_code: countryCode,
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

  return (
    <SafeAreaView
      style={[Styles.flexGrowOne, Styles.padding16, Styles.backgroundColorWhite]}
      forceInsents={CONSTANTS.forceInset}
    >
      <Statusbar type={1} />
      <CustomNavBar type={1} navigationEnabled={true} paddingBottom={true} onPress={_handleBack} />

      <KeyboardAvoidingView enabled={true} style={[Styles.flexOne]} keyboardVerticalOffset={0}>
        <Text
          style={[
            Styles.poppinsSemiBold,
            Styles.fontSize18,
            Styles.lineHeight28,
            Styles.colorBlack,
            Styles.marginTop16,
          ]}
        >
          Verify your mobile number
        </Text>
        <Text
          style={[
            Styles.poppinsRegular,
            Styles.fontSize14,
            Styles.lineHeight20,
            Styles.colorBlack,
            Styles.marginTop4,
          ]}
        >
          Enter your phone number to access your account
        </Text>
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
        <View style={[Styles.marginTop8, Styles.marginBottom16]}>
          <PrimaryButton
            type={1}
            label={'Verify OTP'}
            isDisabled={false}
            loading={apiLoading}
            card={false}
            onPress={_handleVerifyPhone}
          />
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default VerifyPhone;
