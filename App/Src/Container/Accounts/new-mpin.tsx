/* File : new-mpin.tsx
 * Description :new mpin screen
 * Author URI : https://evoqins.com
 * Integrations :NIL
 * Version : v1.1
 */
import React, { useEffect, useRef, useState } from 'react';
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
import { RouteProp, useNavigation } from '@react-navigation/native';

// manual import
import { Styles } from '../../../Theme';
import { Statusbar } from '../../Component/Statusbar';
import { CustomNavBar } from '../../Component/Header';
import { OtpInput } from '../../Component/FormElements';
import { PrimaryButton } from '../../Component/Button';
import { SuccessModal } from '../../Component/Modal';
import { Service } from '../../../Service';
import Toast from 'react-native-toast-message';

// Define the parameter types for each screen in the stack
type RootStackParamList = {
  settings: undefined;
};

type NavigationType = StackNavigationProp<RootStackParamList>;

// Define the type for navigation props
type ChangeMpinRouteProp = RouteProp<any, any>; // Adjust according to your navigation setup

// Define the type for component props
type ChangeMpinRouteProps = {
  route: ChangeMpinRouteProp;
};

const NewMpin: React.FC<ChangeMpinRouteProps> = (props: ChangeMpinRouteProps) => {
  // useNavigation variable
  const navigation = useNavigation<NavigationType>();

  // useRef variable
  const pinRef = useRef<TextInput | null>(null);
  const confirmPinRef = useRef<TextInput | null>(null);

  // useState variable
  const [currentPin, setCurrentPin] = useState<string>('');
  const [pin, setPin] = useState<string>('');
  const [pinError, setPinError] = useState<string>('');
  const [confirmPin, setConfirmPin] = useState<string>('');
  const [confirmPinError, setConfirmPinError] = useState<string>('');
  const [invalidPin, setInvalidPin] = useState<boolean>(false);
  const [focusId, setFocusId] = useState<string>('');
  const [showSuccessModal, setShowSuccessModal] = useState<boolean>(false);
  const [apiLoading, setApiLoading] = useState<boolean>(false);

  useEffect(() => {
    if (props.route.params?.current_pin) {
      setCurrentPin(props.route.params?.current_pin);
    }
  }, [props.route.params?.current_pin]);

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
    } else if (confirmPin.length == 0) {
      setConfirmPinError('Please confirm your MPIN');
      confirmPinRef.current?.focus();
      return false;
    } else if (confirmPin.length != 4) {
      setConfirmPinError('Invalid MPIN');
      confirmPinRef.current?.focus();
      return false;
    } else if (/[^0-9]/.test(confirmPin)) {
      setConfirmPinError('Invalid MPIN');
      return false;
    } else if (pin != confirmPin) {
      setConfirmPinError('MPINs does not match');
      return false;
    }
    return true;
  };

  // Function - handle confirm
  const _handleContinue = () => {
    Keyboard.dismiss();
    const validPin = _validatePin();
    if (validPin == true) {
      console.log('Success:', pin);
      setApiLoading(true);
      // setShowSuccessModal(true);
      _updatePin();
    }
  };

  // Function - handle go back
  const _handleGoBack = () => {
    setShowSuccessModal(false);
    navigation.goBack();
    // navigation.replace('settings');
  };

  // API Function - update pin
  async function _updatePin() {
    const get = false;
    const api = 'profile/update-pin';
    const token = null;
    const params = {
      current_pin: currentPin,
      new_pin: pin,
    };
    try {
      const response = await Service(get, api, params, token);
      console.log(api, '==>', JSON.stringify(response), params);
      if (response.status_code == 200) {
        setShowSuccessModal(true);
      } else {
        Toast.show({ type: 'failure', text1: response.message });
      }
      setApiLoading(false);
    } catch (err) {
      console.log('Something went wrong while fetching data.', err);
      setApiLoading(false);
    }
  }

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
          <CustomNavBar navigationEnabled={true} type={1} title="Set new MPIN" />
          <View style={[Styles.marginVertical8]}>
            <Text
              style={[
                Styles.poppinsRegular,
                Styles.fontSize14,
                Styles.lineHeight22,
                Styles.colorTextBlack,
              ]}
            >
              Set a new 4-digit PIN and confirm it to complete the update.
            </Text>
          </View>
          <View style={[Styles.marginTop16]}>
            <OtpInput
              id={'pin'}
              label={'Enter new 4 Digit PIN'}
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
            <OtpInput
              id={'confirm-pin'}
              label={'Confirm your 4 Digit PIN'}
              type={2}
              isPin={false}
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
              label={'Continue'}
              isDisabled={apiLoading}
              loading={apiLoading}
              card={false}
              onPress={_handleContinue}
            />
          </View>
        </ScrollView>
      </KeyboardAvoidingView>

      {/* delete mandate success modal */}
      {showSuccessModal && (
        <SuccessModal
          show={showSuccessModal}
          btnType={2}
          content={'PIN Updated Successfully'}
          message={'Your MPIN has been changed. Use the new MPIN to login  next time.'}
          label="Go back"
          onClose={() => setShowSuccessModal(false)}
          onPress={_handleGoBack}
        />
      )}
    </SafeAreaView>
  );
};

export default NewMpin;
