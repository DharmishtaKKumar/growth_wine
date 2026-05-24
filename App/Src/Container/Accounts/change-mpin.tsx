/* File : change-mpin.tsx
 * Description :change mpin screen
 * Author URI : https://evoqins.com
 * Integrations :NIL
 * Version : v1.1
 */
import React, { useRef, useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TextInput,
  Keyboard,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StackNavigationProp } from '@react-navigation/stack';
import { useNavigation } from '@react-navigation/native';

// manual import
import { Styles } from '../../../Theme';
import { Statusbar } from '../../Component/Statusbar';
import { CustomNavBar } from '../../Component/Header';
import { OtpInput } from '../../Component/FormElements';
import { PrimaryButton } from '../../Component/Button';

// Define the parameter types for each screen in the stack
type RootStackParamList = {
  'new-mpin': { current_pin: string };
};

type NavigationType = StackNavigationProp<RootStackParamList>;

const ChangeMpin: React.FC = () => {
  // useNavigation variable
  const navigation = useNavigation<NavigationType>();

  // useRef variable
  const pinRef = useRef<TextInput | null>(null);

  // useState variable
  const [pin, setPin] = useState<string>('');
  const [pinError, setPinError] = useState<string>('');
  const [invalidPin, setInvalidPin] = useState<boolean>(false);
  const [focusId, setFocusId] = useState<string>('');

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

  // Function - handle confirm
  const _handleContinue = () => {
    const validPin = _validatePin();
    if (validPin == true) {
      console.log('Success:', pin);
      Keyboard.dismiss();
      navigation.replace('new-mpin', { current_pin: pin });
    }
  };

  // Function - validation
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
      setPinError('Invalid OTP');
      return false;
    }
    return true;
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
          contentContainerStyle={[Styles.padding16]}
        >
          <CustomNavBar navigationEnabled={true} type={1} title="Change MPIN" />
          <View style={[Styles.marginVertical8]}>
            <Text
              style={[
                Styles.poppinsRegular,
                Styles.fontSize14,
                Styles.lineHeight22,
                Styles.colorTextBlack,
              ]}
            >
              For your security, please enter your current 4-digit PIN.
            </Text>
          </View>
          <View style={[Styles.marginTop16]}>
            <OtpInput
              id={'pin'}
              label={'Enter old 4 Digit PIN'}
              type={2}
              isPin={false}
              value={pin}
              error={pinError}
              autoFocus={true}
              pinInvalid={invalidPin}
              inputRef={pinRef}
              focusId={focusId}
              onFocus={() => _onFocusAnimation('pin')}
              onBlur={() => _onBlurAnimation()}
              onChangeValue={_handlePin}
              onSubmit={() => Keyboard.dismiss()}
            />
          </View>
          <View style={[Styles.marginTop24]}>
            <PrimaryButton
              type={1}
              label={'Continue'}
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

export default ChangeMpin;
