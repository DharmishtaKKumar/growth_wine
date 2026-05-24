/*
 *   File : reset-pin.tsx
 *   Author URI : https://evoqins.com
 *   Description : reset pin screen
 *   Integrations : nil
 *   Version : v1.1
 */

import { Keyboard, KeyboardAvoidingView, ScrollView, TextInput, View } from 'react-native';
import React, { useEffect, useRef, useState } from 'react';
import { RouteProp, useNavigation } from '@react-navigation/native';
// import * as LocalAuthentication from 'expo-local-authentication';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StackNavigationProp } from '@react-navigation/stack';
import Toast from 'react-native-toast-message';

// manual import
import { Styles } from '../../../Theme';
import { AuthBanner } from '../../Component/AuthBanner';
import OtpInput from '../../Component/FormElements/otp-input';
import { PrimaryButton } from '../../Component/Button';
import { Statusbar } from '../../Component/Statusbar';
import { Service } from '../../../Service';
import { _getProfile } from '../../../Helper';

// Define the parameter types for each screen in the stack
type RootStackParamList = {
  unlock: undefined;
};

// Define the navigation prop type
type NavigationType = StackNavigationProp<RootStackParamList>;

// Define the type for navigation props
type ResetPinProp = RouteProp<any, any>; // Adjust according to your navigation setup

// Define the type for component props
type ResetPinProps = {
  route: ResetPinProp;
};

const ResetPin: React.FC<ResetPinProps> = (props: ResetPinProps) => {
  // navigation declaration
  const navigation = useNavigation<NavigationType>();

  // useRef variable
  const pinRef = useRef<TextInput | null>(null);
  const confirmPinRef = useRef<TextInput | null>(null);

  // useState variable
  const [pin, setPin] = useState<string>('');
  const [pinError, setPinError] = useState<string>('');
  const [confirmPin, setConfirmPin] = useState<string>('');
  const [confirmPinError, setConfirmPinError] = useState<string>('');
  const [invalidPin, setInvalidPin] = useState<boolean>(false);
  const [focusId, setFocusId] = useState<string>('');
  const [tempToken, setTempToken] = useState<string>('');
  const [apiLoading, setApiLoading] = useState<boolean>(false);

  useEffect(() => {
    if (props.route.params?.temp_token) {
      setTempToken(props.route.params?.temp_token);
    }
  }, [props.route.params?.temp_token]);

  // reset pin error
  useEffect(() => {
    setPinError('');
  }, [pin]);

  useEffect(() => {
    setConfirmPinError('');
  }, [confirmPin]);

  // Function - handle back
  const _handleBack = () => {
    navigation.goBack();
  };

  // Function - text input function for focus
  const _onFocusAnimation = (val: string) => {
    setFocusId(val);
    console.log('val::', val);
  };

  // Function - text input functions for blur
  const _onBlurAnimation = () => {
    setFocusId('');
  };

  // Function - handle pin
  function _handlePin(status: boolean, pin: any) {
    setPin(pin);
    setPinError('');
    setInvalidPin(false);
    if (status == true) {
      pinRef.current?.focus();
    }
  }

  // Function - handle confirm pin
  function _handleConfirmPin(status: boolean, pin: any) {
    setConfirmPin(pin);
    setConfirmPinError('');
    setInvalidPin(false);
    if (status == true) {
      confirmPinRef.current?.focus();
    }
  }

  // Function - validation
  const _validate = () => {
    if (pin.length == 0) {
      setPinError('PIN cannot be empty');
      pinRef.current?.focus();
      return false;
    } else if (pin.length != 4) {
      setPinError('Invalid PIN');
      pinRef.current?.focus();
      return false;
    } else if (/[^0-9]/.test(pin)) {
      setPinError('Invalid PIN'); // Special characters or letters found
      return false;
    } else if (confirmPin.length == 0) {
      setConfirmPinError('Confirm PIN cannot be empty');
      confirmPinRef.current?.focus();
      return false;
    } else if (confirmPin.length != 4) {
      setConfirmPinError('Invalid confirm PIN');
      confirmPinRef.current?.focus();
      return false;
    } else if (/[^0-9]/.test(confirmPin)) {
      setConfirmPinError('Invalid OTP'); // Special characters or letters found
      return false;
    } else if (pin != confirmPin) {
      setConfirmPinError('PINs not matching');
      confirmPinRef.current?.focus();
      return false;
    }
    return true;
  };

  const _handleConfirm = () => {
    const valid = _validate();
    if (valid == true) {
      setApiLoading(true);
      _resetPin();
    }
  };

  // API Function - reset pin
  async function _resetPin() {
    const get = false;
    const api = 'auth/reset-pin';
    const token = tempToken;
    const params = {
      pin: pin,
      temp_token: tempToken,
    };
    try {
      const response = await Service(get, api, params, token);
      console.log(api, '==>', JSON.stringify(response), 'params ==>', params);
      if (response?.status_code == 200) {
        navigation.replace('unlock');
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
            title={'Create PIN'}
            subTitle={'Set a 4-digit PIN & enable quick access anytime.'}
            backButton={true}
            onBack={_handleBack}
          />
          <View style={[Styles.marginTop16]}>
            <OtpInput
              id={'pin'}
              label={'PIN'}
              type={1}
              isPin={true}
              value={pin}
              error={pinError}
              autoFocus={true}
              pinInvalid={invalidPin}
              inputRef={pinRef}
              focusId={focusId}
              onFocus={() => _onFocusAnimation('pin')}
              onBlur={() => _onBlurAnimation()}
              onChangeValue={_handlePin}
              onSubmit={() => confirmPinRef.current?.focus()}
            />
          </View>
          <View style={[Styles.marginTop24]}>
            <OtpInput
              id={'confirm-pin'}
              label={'Re-enter PIN'}
              type={1}
              isPin={true}
              value={confirmPin}
              error={confirmPinError}
              autoFocus={false}
              pinInvalid={invalidPin}
              inputRef={confirmPinRef}
              focusId={focusId}
              onFocus={() => _onFocusAnimation('confirm-pin')}
              onBlur={() => _onBlurAnimation()}
              onChangeValue={_handleConfirmPin}
              onSubmit={() => Keyboard.dismiss()}
            />
          </View>
          <View style={[Styles.marginTop24]}>
            <PrimaryButton
              type={1}
              label={'Confirm'}
              isDisabled={apiLoading || pin.length != 4 || confirmPin.length != 4}
              loading={apiLoading}
              card={false}
              onPress={_handleConfirm}
            />
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default ResetPin;
