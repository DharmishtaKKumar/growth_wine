/*
 *   File : forgot-pin.tsx
 *   Author URI : https://evoqins.com
 *   Description : forgot pin screen
 *   Integrations : nil
 *   Version : v1.1
 */

import React, { useEffect, useRef, useState } from 'react';
import { View, TextInput, KeyboardAvoidingView, ScrollView, Keyboard } from 'react-native';
import Toast from 'react-native-toast-message';
import { SafeAreaView } from 'react-native-safe-area-context';
import { RouteProp, useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';

// manual import
import { Styles } from '../../../Theme';
import { AuthBanner } from '../../Component/AuthBanner';
import { PhoneInput } from '../../Component/FormElements';
import { PrimaryButton } from '../../Component/Button';
import { Statusbar } from '../../Component/StatusBar';
import { Service } from '../../../Service';

type RootStackParamList = {
  'verify-otp': { phone: string; country_code: string; otp_type: string };
};

type NavigationType = StackNavigationProp<RootStackParamList>;

// Define the type for navigation props
type ForgotPinRouteProp = RouteProp<any, any>; // Adjust according to your navigation setup

// Define the type for component props
type ForgotPinRouteProps = {
  route: ForgotPinRouteProp;
};

const ForgotPin: React.FC<ForgotPinRouteProps> = (props: ForgotPinRouteProps) => {
  const navigation = useNavigation<NavigationType>();

  const phoneRef = useRef<TextInput>(null);

  const [phoneNumber, setPhoneNumber] = useState<string>(props.route.params?.phone_number);
  const [phoneError, setPhoneError] = useState<string>('');
  const [countryCode, setCountryCode] = useState<string>(props.route.params?.phone_number);
  const [focusId, setFocusId] = useState<string>('');
  const [apiLoading, setApiLoading] = useState<boolean>(false);

  useEffect(() => {
    if (props.route.params?.phone_number) {
      setPhoneNumber(props.route.params?.phone_number);
      console.log('phone:::', props.route.params?.phone_number);
      setCountryCode(props.route.params?.country_code);
    }
  }, [props.route.params?.phone_number, props.route.params?.country_code]);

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
    Keyboard.dismiss();
    const valid = _validate();
    if (valid == true) {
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
    } else if (phoneNumber.length !== 10) {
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

  // API - Function - get otp
  async function _getOtp() {
    const get = false;
    const api = 'auth/send-otp';
    const token = null;
    const params = {
      country_code: countryCode,
      phone_number: phoneNumber,
      otp_type: 'RESET_PIN',
    };
    try {
      const response = await Service(get, api, params, token);
      console.log(api, '===>', JSON.stringify(response), JSON.stringify(params));
      if (response?.status_code == 200) {
        navigation.navigate('verify-otp', {
          phone: phoneNumber,
          country_code: countryCode,
          otp_type: 'RESET_PIN',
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
            title="Forgot PIN"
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
              editable={false}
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
              label={'Continue'}
              isDisabled={apiLoading}
              loading={apiLoading}
              card={false}
              onPress={_handleContinue}
            />
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default ForgotPin;
