/*
 *   File : verify-edit-otp.tsx
 *   Author URI : https://evoqins.com
 *   Description : verify edit otp screen
 *   Integrations : nil
 *   Version : v1.1
 */

import { RouteProp, useNavigation } from '@react-navigation/native';
import React, { useEffect, useRef, useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TextInput,
  Keyboard,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Styles } from '../../../Theme';
import { Statusbar } from '../../Component/Statusbar';
import { CustomNavBar } from '../../Component/Header';
import { OtpInput } from '../../Component/FormElements';
import { PrimaryButton } from '../../Component/Button';
import { StackNavigationProp } from '@react-navigation/stack';
import { SuccessModal } from '../../Component/Modal';

// Define the parameter types for each screen in the stack
type RootStackParamList = {
  tabs: undefined;
};

type NavigationType = StackNavigationProp<RootStackParamList>;

// Define the type for navigation props
type VerifyEditOtpRouteProp = RouteProp<any, any>; // Adjust according to your navigation setup

// Define the type for component props
type VerifyEditOtpRouteProps = {
  route: VerifyEditOtpRouteProp;
};

const VerifyEditOtp: React.FC<VerifyEditOtpRouteProps> = (props: VerifyEditOtpRouteProps) => {
  // useNavigation variables
  const navigation = useNavigation<NavigationType>();

  // useRef variables
  const otpRef = useRef<TextInput>(null);

  // useState variables
  const [type, setType] = useState<number | null>(null);
  const [otp, setOtp] = useState<string>('');
  const [otpError, setOtpError] = useState<string>('');
  const [invalidPin, setInvalidPin] = useState<boolean>(false);
  const [focusId, setFocusId] = useState<string>('');
  const [second, setSecond] = useState<number>(60);
  const [showSuccessModal, setShowSuccessModal] = useState<boolean>(false);

  useEffect(() => {
    setType(props.route.params?.type);
    console.log('type___1', type);
  }, [props.route.params?.type]);

  // Set otp timer
  useEffect(() => {
    if (second > 0) {
      setTimeout(() => setSecond(second - 1), 1000);
    }
  }, [second]);

  useEffect(() => {
    setOtpError('');
  }, [otp]);

  // Function - text input function for focus
  const _onFocusAnimation = (val: string) => {
    setFocusId(val);
    console.log('val::', val);
  };

  // Function - text input functions for blur
  const _onBlurAnimation = () => {
    setFocusId('');
  };

  // Function - resend phone otp 1
  function _resendPhoneOtp() {
    setSecond(60);
    setOtp('');
    setOtpError('');
  }

  // Function - handle  otp
  function _handleOtp(status: boolean, otp: any) {
    setOtp(otp);
    setOtpError('');
    setInvalidPin(false);
    if (status == true) {
      otpRef.current?.focus();
    }
  }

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

  // function - handle continue
  const _handleContinue = () => {
    const valid = _validate();
    Keyboard.dismiss();
    if (valid == true) {
      setShowSuccessModal(true);
    }
  };

  // Function - handle go back
  const _handleGoBack = () => {
    setShowSuccessModal(false);
    navigation.navigate('tabs');
  };

  return (
    <SafeAreaView style={[Styles.flexGrowOne, Styles.backgroundColorWhite]} edges={['top']}>
      <Statusbar type={1} />
      <KeyboardAvoidingView
        style={[Styles.flexOne]}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <ScrollView
          keyboardShouldPersistTaps={'always'}
          bounces={false}
          overScrollMode="never"
          showsVerticalScrollIndicator={false}
          contentContainerStyle={[Styles.padding16, Styles.paddingBottom32]}
        >
          <CustomNavBar navigationEnabled={true} type={1} title="Verify OTP" />
          <Text
            style={[
              Styles.marginTop8,
              Styles.poppinsRegular,
              Styles.fontSize14,
              Styles.lineHeight22,
              Styles.colorBlack,
              Styles.marginBottom24,
            ]}
          >
            We’ve sent a one-time code to <Text style={[Styles.colorPrimary]}>9876543210</Text>{' '}
            Please enter it below.
          </Text>

          <OtpInput
            id={'otp'}
            label={'Enter OTP'}
            type={2}
            isPin={false}
            value={otp}
            error={otpError}
            autoFocus={true}
            pinInvalid={invalidPin}
            inputRef={otpRef}
            focusId={focusId}
            onFocus={() => _onFocusAnimation('otp')}
            onBlur={() => _onBlurAnimation()}
            onChangeValue={_handleOtp}
            onSubmit={() => Keyboard.dismiss()}
          />

          <View style={[Styles.rowCenter, Styles.marginTop16]}>
            <Text
              style={[
                Styles.poppinsMedium,
                Styles.fontSize12,
                Styles.lineHeight18,
                Styles.colorBlack,
              ]}
            >
              Didn’t get OTP?{' '}
            </Text>
            <TouchableOpacity
              activeOpacity={0.8}
              disabled={second != 0}
              style={[Styles.rowCenter]}
              onPress={() => _resendPhoneOtp()}
            >
              <Text
                style={[
                  Styles.poppinsMedium,
                  Styles.fontSize12,
                  Styles.lineHeight18,
                  Styles.colorPrimary,
                ]}
              >
                Resend OTP
              </Text>
              {second > 0 ? (
                <Text
                  style={[
                    Styles.poppinsMedium,
                    Styles.fontSize12,
                    Styles.lineHeight18,
                    Styles.colorPrimary,
                    Styles.paddingLeft4,
                  ]}
                >
                  in {second} {second > 1 ? 'seconds' : 'second'}
                </Text>
              ) : (
                ''
              )}
            </TouchableOpacity>
          </View>
          <View style={[Styles.marginTop36]}>
            <PrimaryButton
              type={1}
              loading={false}
              isDisabled={false}
              card={false}
              label="Confirm OTP"
              onPress={_handleContinue}
            />
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
      {/* success modal */}
      {showSuccessModal && (
        <SuccessModal
          show={showSuccessModal}
          btnType={2}
          content={'Address Updated'}
          message={'Your address has been successfully updated and saved to your profile.'}
          label="Go back"
          onClose={_handleGoBack}
          onPress={_handleGoBack}
        />
      )}
    </SafeAreaView>
  );
};

export default VerifyEditOtp;
