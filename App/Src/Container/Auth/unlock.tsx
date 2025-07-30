import {
  Keyboard,
  KeyboardAvoidingView,
  ScrollView,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import React, { useContext, useEffect, useRef, useState } from 'react';
import { useNavigation } from '@react-navigation/native';
// import * as LocalAuthentication from 'expo-local-authentication';

import { Styles } from '../../../Theme';
import { AuthBanner } from '../../Component/AuthBanner';
import OtpInput from '../../Component/FormElements/otp-input';
import { PrimaryButton } from '../../Component/Button';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StackNavigationProp } from '@react-navigation/stack';
import { BiometricLoginModal } from '../../Component/Modal';
import { Text } from 'react-native';
import { AuthContext } from '../../../Navigator/router';
import { Statusbar } from '../../Component/StatusBar';

// Define the parameter types for each screen in the stack
type RootStackParamList = Record<string, undefined>;

// Define the navigation prop type
type NavigationType = StackNavigationProp<RootStackParamList>;

interface AuthContextProps {
  signIn: () => void;
}

const Unlock: React.FC = () => {
  const { signIn } = useContext<AuthContextProps>(AuthContext);
  // navigation declaration
  const navigation = useNavigation<NavigationType>();

  // useRef variable
  const pinRef = useRef<TextInput | null>(null);

  // useState variable
  const [pin, setPin] = useState<string>('');
  const [pinError, setPinError] = useState<string>('');
  const [invalidPin, setInvalidPin] = useState<boolean>(false);
  const [focusId, setFocusId] = useState<string>('');
  const [showBiometricModal, setShowBiometricModal] = useState<boolean>(true);

  useEffect(() => {
    Keyboard.dismiss();
    setShowBiometricModal(true);
  }, []);

  useEffect(() => {
    setPinError('');
  }, [pin]);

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

  // Function - close modal
  const _handleClose = () => {
    setShowBiometricModal(false);
  };

  // Function - on submit otp
  const _handleOnOtpSubmit = () => {};

  // function - handle confirm
  const _handleConfirm = () => {
    const validPin = _validatePin();
    if (validPin == true) {
      console.log('Success:', pin);
      Keyboard.dismiss();
      signIn();
    }
  };

  // Function - handle continue
  const _handleContinue = () => {};

  const _validatePin = () => {
    if (pin.length == 0) {
      setPinError('MPIN cannot be empty');
      pinRef.current?.focus();
      return false;
    } else if (pin.length != 4) {
      setPinError('Invalid MPIN');
      pinRef.current?.focus();
      return false;
    } else if (/[^0-9]/.test(pin)) {
      setPinError('Invalid MPIN');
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
            title={'Login'}
            subTitle={'Enter 4-digit PIN to login to your account'}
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
              onSubmit={() => _handleOnOtpSubmit()}
            />
          </View>
          {/* forgot pin */}
          <View style={[Styles.marginBottom8, Styles.marginTop6]}>
            {/* forgot pin button */}
            <TouchableOpacity activeOpacity={0.9} disabled={false} style={[Styles.rowCenter]}>
              <Text
                style={[
                  Styles.poppinsRegular,
                  Styles.fontSize14,
                  Styles.lineHeight20,
                  Styles.colorPrimary,
                  Styles.paddingLeft4,
                ]}
              >
                Forgot PIN?
              </Text>
            </TouchableOpacity>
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
      {showBiometricModal && (
        <BiometricLoginModal show={showBiometricModal} onClose={_handleClose} />
      )}
    </SafeAreaView>
  );
};

export default Unlock;
