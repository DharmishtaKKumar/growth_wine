import React, { useEffect, useRef, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  KeyboardAvoidingView,
  ScrollView,
  StatusBar,
} from 'react-native'; // ✅ Correct import
import { COLORS, CONSTANTS } from '../../../Theme';
import { AuthBanner } from '../../Component/AuthBanner';
import { scaleHeight, scaleWidth } from '../../../Helper/responsive';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { PhoneInput } from '../../Component/FormElements';
import { PrimaryButton, SocialLoginButton } from '../../Component/Button';
import { SafeAreaView } from 'react-native-safe-area-context';

type RootStackParamList = {
  'signup-verify-otp': undefined;
};

type NavigationType = StackNavigationProp<RootStackParamList>;

const SignUp: React.FC = () => {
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
      navigation.navigate('signup-verify-otp');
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

  return (
    <SafeAreaView style={styles.mainContainer} edges={['top']}>
      <StatusBar barStyle={'dark-content'} backgroundColor={COLORS.WHITE} />
      <KeyboardAvoidingView enabled={true} style={styles.container} keyboardVerticalOffset={0}>
        <ScrollView
          style={styles.container}
          keyboardShouldPersistTaps={'always'}
          bounces={false}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.contentContainer}
        >
          <AuthBanner
            title="Get Started"
            subTitle="Enter your phone number to create a new account"
            backButton={true}
            onBack={_handleBack}
          />

          <View style={styles.phoneInput}>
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

          <View style={styles.btnContainer}>
            <PrimaryButton
              label={'Get OTP'}
              isDisabled={false}
              loading={false}
              card={false}
              onPress={_handleContinue}
            />
          </View>

          <View style={styles.orContainer}>
            <View style={styles.line} />
            <Text style={styles.orText}>OR</Text>
            <View style={styles.line} />
          </View>

          <View style={styles.socialBtnContainer}>
            <SocialLoginButton loading={false} isDisabled={false} onPress={_handleContinue} />
          </View>

          <View style={styles.textButtonContainer}>
            <Text style={styles.text}>Already have an account?</Text>
            <TouchableOpacity>
              <Text style={{ ...styles.text, color: COLORS.PRIMARY }}> Login</Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default SignUp;

const styles = StyleSheet.create({
  mainContainer: {
    flexGrow: 1,
    padding: scaleWidth(16),
    backgroundColor: '#fff',
  },
  container: {
    flex: 1,
  },
  contentContainer: {
    flexGrow: 1,
  },
  phoneInput: {
    marginTop: scaleWidth(16),
  },
  btnContainer: {
    marginVertical: scaleWidth(8),
  },
  orContainer: {
    // marginBottom: scaleWidth(8),
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: scaleWidth(4),
  },
  line: {
    height: scaleHeight(1),
    width: scaleWidth(148),
    backgroundColor: COLORS.GREY,
  },
  orText: {
    fontFamily: CONSTANTS.Fonts.regular,
    fontSize: scaleWidth(12),
    lineHeight: scaleWidth(16),
    color: COLORS.LIGHT_GREY,
    paddingHorizontal: scaleWidth(8),
  },
  socialBtnContainer: {
    marginVertical: scaleWidth(8),
  },
  textButtonContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: scaleWidth(12),
  },
  text: {
    fontFamily: CONSTANTS.Fonts.regular,
    color: COLORS.BLACK,
    fontSize: scaleWidth(14),
    lineHeight: scaleWidth(24),
  },
});
