import React, { useContext, useEffect, useRef, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  KeyboardAvoidingView,
  ScrollView,
} from 'react-native';
import { Styles } from '../../../Theme';
import { AuthBanner } from '../../Component/AuthBanner';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { PhoneInput } from '../../Component/FormElements';
import { PrimaryButton, SocialLoginButton } from '../../Component/Button';
import { SafeAreaView } from 'react-native-safe-area-context';
import { AuthContext } from '../../../Navigator/router';
import EncryptedStorage from 'react-native-encrypted-storage';
import { Statusbar } from '../../Component/StatusBar';
import Toast from 'react-native-toast-message';
import { Service } from '../../../Service';

type RootStackParamList = {
  'signup-verify-otp': { phone: string };
};

interface AuthContextProps {
  logIn: () => void;
}

type NavigationType = StackNavigationProp<RootStackParamList>;

const SignUp: React.FC = () => {
  const { logIn } = useContext<AuthContextProps>(AuthContext);
  const navigation = useNavigation<NavigationType>();

  const phoneRef = useRef<TextInput>(null);

  const [phoneNumber, setPhoneNumber] = useState<string>('');
  const [phoneError, setPhoneError] = useState<string>('');
  const [countryCode, setCountryCode] = useState<string>('+91');
  const [focusId, setFocusId] = useState<string>('');
  const [apiLoading, setApiLoading] = useState<boolean>(false);

  useEffect(() => {
    setPhoneError('');
  }, [phoneNumber]);

  // Function - handle back button
  const _handleBack = () => {
    // navigation.goBack();
    logIn();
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

  // Function - handle login
  const _handleLogin = async () => {
    await EncryptedStorage.setItem('@REFRESH_TOKEN', 'dummy-auth-token');
    logIn();
  };

  // API - Function - get otp
  async function _getOtp() {
    const get = false;
    const api = 'auth/sign-up';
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
        navigation.navigate('signup-verify-otp', { phone: phoneNumber });
      } else {
        Toast.show({ type: 'failure', text1: response.message });
      }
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
            <SocialLoginButton loading={false} isDisabled={false} onPress={_handleContinue} />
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
