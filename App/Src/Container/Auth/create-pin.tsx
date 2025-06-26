import {
  KeyboardAvoidingView,
  ScrollView,
  StatusBar,
  StyleSheet,
  TextInput,
  View,
} from 'react-native';
import React, { useEffect, useRef, useState } from 'react';
import { useNavigation } from '@react-navigation/native';
import { scaleWidth } from '../../../Helper/responsive';
import { COLORS } from '../../../Theme';
import { AuthBanner } from '../../Component/AuthBanner';
import OtpInput from '../../Component/FormElements/otp-input';
import { PrimaryButton } from '../../Component/Button';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StackNavigationProp } from '@react-navigation/stack';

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

  // reset pin error
  useEffect(() => {
    setPinError('');
  }, [pin]);

  useEffect(() => {
    setConfirmPinError('');
  }, [confirmPin]);

  // Function - handle back
  const _handleBack = () => {
    setCreatePin(false);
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

  // function - handle continue
  const _handleContinue = () => {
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
        navigation.navigate('start-your-risk');
      }
    }
  };

  const _validatePin = () => {
    if (pin.length == 0) {
      setPinError('MPIN cannot be empty');
      pinRef.current?.focus();
      return false;
    } else if (pin.length != 4) {
      setPinError('Invalid MPIN');
      pinRef.current?.focus();
      return false;
    }
    return true;
  };

  // Function - validation
  const _validate = () => {
    if (confirmPin.length == 0) {
      setConfirmPinError('Confirm MPIN cannot be empty');
      confirmPinRef.current?.focus();
      return false;
    } else if (confirmPin.length != 4) {
      setConfirmPinError('Invalid confirm MPIN');
      confirmPinRef.current?.focus();
      return false;
    } else if (pin != confirmPin) {
      setConfirmPinError('PINs not matching');
      confirmPinRef.current?.focus();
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
            title={createPin ? 'Confirm Pin' : 'Create Pin'}
            subTitle={
              createPin
                ? 'Re-enter your 4-digit PIN to confirm'
                : 'Set a 4-digit PIN & enable quick access anytime.'
            }
            backButton={true}
            onBack={_handleBack}
          />

          <View style={styles.pinContainer}>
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
          <View style={{ marginTop: pinError == '' && confirmPinError == '' ? 0 : scaleWidth(10) }}>
            <PrimaryButton
              label={'Confirm'}
              isDisabled={false}
              loading={false}
              card={false}
              onPress={_handleContinue}
            />
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default CreatePin;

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
  pinContainer: {
    marginTop: scaleWidth(16),
  },
});
