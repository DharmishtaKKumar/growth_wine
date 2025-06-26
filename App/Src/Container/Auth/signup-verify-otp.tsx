import {
  KeyboardAvoidingView,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import React, { useRef, useState } from 'react';
import { scaleWidth } from '../../../Helper/responsive';
import { AuthBanner } from '../../Component/AuthBanner';
import { StackNavigationProp } from '@react-navigation/stack';
import { useNavigation } from '@react-navigation/native';
import OtpInput from '../../Component/FormElements/otp-input';
import { COLORS, CONSTANTS } from '../../../Theme';
import { PrimaryButton } from '../../Component/Button';
import { SafeAreaView } from 'react-native-safe-area-context';

type RootStackParamList = {
  'create-pin': undefined;
};

type NavigationType = StackNavigationProp<RootStackParamList>;

const SignUpVerifyOtp: React.FC = () => {
  const navigation = useNavigation<NavigationType>();

  // useRef variable
  const otpRef = useRef<TextInput | null>(null);

  // useState variable
  const [otp, setOtp] = useState<string>('');
  const [otpError, setOtpError] = useState<string>('');
  const [invalidPin, setInvalidPin] = useState<boolean>(false);
  const [focusId, setFocusId] = useState<string>('');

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

  // Function - on submit otp
  const _handleOnOtpSubmit = () => {};

  // Function - resend phone otp 1
  function _resendPhoneOtp() {}

  // function - handle continue
  const _handleContinue = () => {
    const valid = _validate();
    if (valid == true) {
      navigation.navigate('create-pin');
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
            title="OTP verification"
            subTitle="Enter 4-digit OTP sent to +91 89292 00382"
            backButton={true}
            onBack={_handleBack}
          />

          <View style={styles.otpContainer}>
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
              onSubmit={() => _handleOnOtpSubmit()}
            />
            {/* resend otp */}
            <View
              style={{ ...styles.resendContainer, marginTop: otpError == '' ? scaleWidth(-15) : 0 }}
            >
              <Text style={{ ...styles.resendText, color: COLORS.TEXT_GREY }}>
                Didn’t get code yet?
              </Text>
              {/* resend otp button */}
              <TouchableOpacity
                activeOpacity={0.9}
                disabled={false}
                style={styles.resendButton}
                onPress={() => _resendPhoneOtp()}
              >
                <Text style={{ ...styles.resendText }}>Resend OTP</Text>
              </TouchableOpacity>
            </View>
          </View>

          <View style={styles.btnContainer}>
            <PrimaryButton
              label={'Verify'}
              isDisabled={false}
              loading={false}
              card={false}
              onPress={_handleContinue}
            />
          </View>
          <View>
            <View style={styles.textContainer}>
              <Text style={styles.text}>
                Join with confidence! We value transparency. By continuing, you agree to our
                <Text style={{ fontFamily: CONSTANTS.Fonts.medium, color: COLORS.PRIMARY }}>
                  Terms of services
                </Text>
                and
                <Text style={{ fontFamily: CONSTANTS.Fonts.medium, color: COLORS.PRIMARY }}>
                  Privacy Policy.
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
  otpContainer: {
    marginTop: scaleWidth(16),
  },
  resendContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    // marginTop: scaleWidth(-15),
    marginBottom: scaleWidth(8),
  },
  resendButton: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  resendText: {
    fontFamily: CONSTANTS.Fonts.regular,
    fontSize: scaleWidth(14),
    lineHeight: scaleWidth(20),
    color: COLORS.PRIMARY,
    paddingLeft: scaleWidth(4),
  },
  btnContainer: {
    marginVertical: scaleWidth(16),
  },
  textContainer: {},
  text: {
    fontFamily: CONSTANTS.Fonts.regular,
    fontSize: scaleWidth(10),
    lineHeight: scaleWidth(16),
    color: COLORS.TEXT_GREY,
  },
});
