import React, { useEffect, useRef, useState } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity } from 'react-native'; // ✅ Correct import
import { COLORS, CONSTANTS } from '../../../Theme';
import { AuthBanner } from '../../Component/AuthBanner';
import { scaleHeight, scaleWidth } from '../../../Helper/responsive';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { PhoneInput } from '../../Component/FormElements';
import { PrimaryButton, SocialLoginButton } from '../../Component/Button';

type RootStackParamList = {
  'verify-otp': undefined;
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

  const _handleBack = () => {
    navigation.goBack();
  };

  const _onFocusAnimation = (val: string) => {
    setFocusId(val);
  };

  const _onBlurAnimation = () => {
    setFocusId('');
  };

  // Function - updating the country code
  const _handleCountryCode = (code: { country_code: string }) => {
    setCountryCode(code.country_code);
    setPhoneNumber('');
  };

  // handle continue
  const _handleContinue = () => {};

  return (
    <View style={styles.container}>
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
          icon=""
          image=""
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
    </View>
  );
};

export default SignUp;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: scaleWidth(16),
    backgroundColor: '#fff',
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
  },
  line: {
    height: scaleHeight(1),
    width: scaleWidth(148),
    backgroundColor: COLORS.LIGHT_GREY,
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
