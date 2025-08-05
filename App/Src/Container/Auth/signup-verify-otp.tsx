import {
  KeyboardAvoidingView,
  ScrollView,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import React, { useEffect, useRef, useState } from 'react';
import { AuthBanner } from '../../Component/AuthBanner';
import { StackNavigationProp } from '@react-navigation/stack';
import { RouteProp, useNavigation } from '@react-navigation/native';
import OtpInput from '../../Component/FormElements/otp-input';
import { Styles } from '../../../Theme';
import { PrimaryButton } from '../../Component/Button';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Statusbar } from '../../Component/StatusBar';

type RootStackParamList = {
  'create-pin': undefined;
};

type NavigationType = StackNavigationProp<RootStackParamList>;

// Define the type for navigation props
type SingUpRouteProp = RouteProp<any, any>; // Adjust according to your navigation setup

// Define the type for component props
type SingUpRouteProps = {
  route: SingUpRouteProp;
};

const SignUpVerifyOtp: React.FC<SingUpRouteProps> = (props: SingUpRouteProps) => {
  const navigation = useNavigation<NavigationType>();

  // useRef variable
  const otpRef = useRef<TextInput | null>(null);

  // useState variable
  const [phoneNumber, setPhoneNumber] = useState<string>('');
  const [otp, setOtp] = useState<string>('');
  const [otpError, setOtpError] = useState<string>('');
  const [invalidPin, setInvalidPin] = useState<boolean>(false);
  const [focusId, setFocusId] = useState<string>('');
  const [second, setSecond] = useState<number>(30);

  // Set email otp timer
  useEffect(() => {
    if (second > 0) {
      setTimeout(() => setSecond(second - 1), 1000);
    }
  }, [second]);

  useEffect(() => {
    setPhoneNumber(props.route.params?.phone);
  }, [props.route.params?.phone]);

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
  function _resendPhoneOtp() {
    setSecond(30);
    setOtp('');
    setOtpError('');
  }

  // function - handle continue
  const _handleContinue = () => {
    const valid = _validate();
    if (valid == true) {
      navigation.replace('create-pin');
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
    } else if (/[^0-9]/.test(otp)) {
      setOtpError('Invalid OTP'); // Special characters or letters found
      return false;
    }
    return true;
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
            title="OTP verification"
            subTitle={`Enter 4-digit OTP sent to +91 ${phoneNumber}`}
            backButton={true}
            onBack={_handleBack}
          />

          <View style={[Styles.marginTop16]}>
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
            <View style={[Styles.rowCenter, Styles.marginBottom8, Styles.marginTop6]}>
              <Text
                style={[
                  Styles.poppinsRegular,
                  Styles.fontSize14,
                  Styles.lineHeight20,
                  Styles.colorTextGrey,
                  Styles.paddingLeft4,
                ]}
              >
                Didn’t get code yet?
              </Text>
              {/* resend otp button */}
              <TouchableOpacity
                activeOpacity={0.7}
                disabled={second != 0}
                style={[Styles.rowCenter]}
                onPress={() => _resendPhoneOtp()}
              >
                <Text
                  style={[
                    Styles.poppinsRegular,
                    Styles.fontSize14,
                    Styles.lineHeight20,
                    Styles.colorPrimary,
                    Styles.paddingLeft4,
                  ]}
                >
                  Resend OTP
                </Text>
                <Text
                  style={[
                    Styles.poppinsRegular,
                    Styles.fontSize14,
                    Styles.lineHeight20,
                    Styles.colorPrimary,
                    Styles.paddingLeft4,
                  ]}
                >
                  {second > 0 ? (
                    <Text style={[]}>
                      in {second} {second > 1 ? 'seconds' : 'second'}
                    </Text>
                  ) : (
                    ''
                  )}
                </Text>
              </TouchableOpacity>
            </View>
          </View>

          <View style={[Styles.marginVertical16]}>
            <PrimaryButton
              type={1}
              label={'Verify'}
              isDisabled={otp.length != 4}
              loading={false}
              card={false}
              onPress={_handleContinue}
            />
          </View>
          <View>
            <View>
              <Text
                style={[
                  Styles.poppinsRegular,
                  Styles.fontSize10,
                  Styles.lineHeight16,
                  Styles.colorTextGrey,
                ]}
              >
                Join with confidence! We value transparency. By continuing, you agree to our
                <Text style={[Styles.poppinsMedium, Styles.colorPrimary]}>
                  {` `}Terms of services
                </Text>
                {` `}and
                <Text style={[Styles.poppinsMedium, Styles.colorPrimary]}>
                  {` `}Privacy Policy.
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
