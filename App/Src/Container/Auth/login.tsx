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
import { PrimaryButton } from '../../Component/Button';
import { SafeAreaView } from 'react-native-safe-area-context';
import { AuthContext } from '../../../Navigator/router';
import { Statusbar } from '../../Component/StatusBar';

type RootStackParamList = {
  'verify-otp': { phone: string };
};

interface AuthContextProps {
  signUp: () => void;
}

type NavigationType = StackNavigationProp<RootStackParamList>;

const Login: React.FC = () => {
  const { signUp } = useContext<AuthContextProps>(AuthContext);
  const navigation = useNavigation<NavigationType>();

  const phoneRef = useRef<TextInput>(null);

  const [phoneNumber, setPhoneNumber] = useState<string>('');
  const [phoneError, setPhoneError] = useState<string>('');
  const [countryCode, setCountryCode] = useState<string>('+91');
  const [focusId, setFocusId] = useState<string>('');

  useEffect(() => {
    setPhoneError('');
  }, [phoneNumber]);

  // Function - handle back button
  const _handleBack = () => {
    // navigation.goBack();
    signUp();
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
      navigation.navigate('verify-otp', { phone: phoneNumber });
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

  // Function - handle signup
  const _handleSignUp = async () => {
    signUp();
    // navigation.goBack();
  };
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
              onSubmitEditing={() => phoneRef.current?.focus()}
              onChangeText={(val: string) => setPhoneNumber(val)}
              onChangeCountryCode={(code) => _handleCountryCode(code)}
              autoCompleteType="off"
            />
          </View>

          <View style={[Styles.marginTop8, Styles.marginBottom16]}>
            <PrimaryButton
              type={1}
              label={'Get OTP'}
              isDisabled={false}
              loading={false}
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
