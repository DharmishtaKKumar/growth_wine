import {
  BackHandler,
  Keyboard,
  KeyboardAvoidingView,
  ScrollView,
  TextInput,
  View,
} from 'react-native';
import React, { useEffect, useRef, useState } from 'react';
import { useNavigation } from '@react-navigation/native';
// import * as LocalAuthentication from 'expo-local-authentication';

import { Styles } from '../../../Theme';
import { AuthBanner } from '../../Component/AuthBanner';
import OtpInput from '../../Component/FormElements/otp-input';
import { PrimaryButton } from '../../Component/Button';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StackNavigationProp } from '@react-navigation/stack';
import { EnableBiometricModal, SetBiometric } from '../../Component/Modal';
import { Statusbar } from '../../Component/StatusBar';

// Define the parameter types for each screen in the stack
type RootStackParamList = Record<string, undefined>;

// Define the navigation prop type
type NavigationType = StackNavigationProp<RootStackParamList>;

const CreatePin: React.FC = () => {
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
  const [createPin, setCreatePin] = useState<boolean>(false);
  const [showBiometricModal, setShowBiometricModal] = useState<boolean>(false);
  const [showSetBiometric, setShowSetBiometric] = useState<boolean>(false);
  const [sensor, setSensor] = useState<boolean>(false);

  useEffect(() => {
    const backAction = () => {
      if (createPin == true) {
        setCreatePin(false);
        return true;
      }
      return false;
    };

    const backHandler = BackHandler.addEventListener('hardwareBackPress', backAction);

    return () => backHandler.remove();
  }, [createPin]);

  // reset pin error
  useEffect(() => {
    setPinError('');
  }, [pin]);

  useEffect(() => {
    setConfirmPinError('');
  }, [confirmPin]);

  // Function - handle back
  const _handleBack = () => {
    if (createPin == false) {
      navigation.goBack();
    } else {
      setCreatePin(false);
    }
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

  // Function - handle email otp
  function _handlePin(status: boolean, pin: any) {
    if (!createPin) {
      setPin(pin);
      setPinError('');
      setInvalidPin(false);
      if (status == true) {
        pinRef.current?.focus();
      }
    } else {
      setConfirmPin(pin);
      setConfirmPinError('');
      setInvalidPin(false);
      if (status == true) {
        confirmPinRef.current?.focus();
      }
    }
  }

  // Function - on submit otp
  const _handleOnOtpSubmit = () => {};

  // function - handle confirm
  const _handleConfirm = () => {
    if (!createPin) {
      const validPin = _validatePin();
      if (validPin == true) {
        setCreatePin(true);
        setTimeout(() => {
          confirmPinRef.current?.focus();
        }, 100); // Wait for UI to re-render confirm PIN input
      }
    } else {
      const validConfirmPin = _validate();
      if (validConfirmPin == true) {
        console.log('Success:', { pin, confirmPin });
        Keyboard.dismiss();
        setTimeout(() => {
          setShowBiometricModal(true);
        }, 100);
      }
    }
  };

  // Function - close biometric modal
  const _handleCloseModal = (id: number) => {
    if (id == 1) {
      setShowBiometricModal(false);
    } else {
      setShowSetBiometric(false);
      setSensor(false);
    }
  };

  // Function - handle set biometrics
  const _handleSetBiometrics = () => {
    setShowBiometricModal(false);
    setTimeout(() => {
      // setShowSetBiometric(true);
      _openBiometric();
    }, 100);
  };

  // Function - handle continue
  const _handleContinue = () => {};

  // Function handle verify biometric
  const _handleVerifyBiometric = () => {
    navigation.navigate('start-your-risk');
  };

  // Function - handle touch sensor
  const _handleTouchSensor = () => {
    setSensor(true);
  };

  const _validatePin = () => {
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
    }
    return true;
  };

  // Function - validation
  const _validate = () => {
    if (confirmPin.length == 0) {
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

  // Function - open biometric
  const _openBiometric = async () => {
    // try {
    //   const hasHardware = await LocalAuthentication.hasHardwareAsync();
    //   const isEnrolled = await LocalAuthentication.isEnrolledAsync();

    //   if (hasHardware && isEnrolled) {
    setShowSetBiometric(true); // show modal now
    //   } else {
    //     console.log("Biometric authentication not available or not enrolled.");
    //   }
    // } catch (err) {
    //   console.error('Biometric Error:', err);
    // }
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
            title={createPin ? 'Confirm PIN' : 'Create PIN'}
            subTitle={
              createPin
                ? 'Re-enter your 4-digit PIN to confirm'
                : 'Set a 4-digit PIN & enable quick access anytime.'
            }
            backButton={true}
            onBack={_handleBack}
          />

          <View style={[Styles.marginTop16]}>
            <OtpInput
              id={'pin'}
              label={'PIN'}
              type={1}
              isPin={true}
              value={createPin ? confirmPin : pin}
              error={createPin ? confirmPinError : pinError}
              autoFocus={true}
              pinInvalid={invalidPin}
              inputRef={createPin ? confirmPinRef : pinRef}
              focusId={focusId}
              onFocus={() => _onFocusAnimation('pin')}
              onBlur={() => _onBlurAnimation()}
              onChangeValue={_handlePin}
              onSubmit={() => _handleOnOtpSubmit()}
            />
          </View>
          <View style={[Styles.marginTop24]}>
            <PrimaryButton
              type={1}
              label={'Confirm'}
              isDisabled={false}
              loading={false}
              card={false}
              onPress={_handleConfirm}
            />
          </View>
        </ScrollView>
      </KeyboardAvoidingView>

      {/* enable biometric modal */}
      {showBiometricModal && (
        <EnableBiometricModal
          show={showBiometricModal}
          onClose={() => _handleCloseModal(1)}
          onSelect={() => _handleSetBiometrics()}
          onContinue={_handleContinue}
        />
      )}

      {/* set biometric modal */}
      {showSetBiometric && (
        <SetBiometric
          show={showSetBiometric}
          sensor={sensor}
          onClose={() => _handleCloseModal(2)}
          onTouch={_handleTouchSensor}
          onVerify={_handleVerifyBiometric}
        />
      )}
    </SafeAreaView>
  );
};

export default CreatePin;
