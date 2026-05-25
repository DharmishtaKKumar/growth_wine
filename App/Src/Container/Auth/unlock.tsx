/*
 *   File : unlock.tsx
 *   Author URI : https://evoqins.com
 *   Description : unlock screen
 *   Integrations : nil
 *   Version : v1.1
 */
import {
  Text,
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
import EncryptedStorage from 'react-native-encrypted-storage';
import Toast from 'react-native-toast-message';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StackNavigationProp } from '@react-navigation/stack';

// manual import
import { Styles } from '../../../Theme';
import { AuthBanner } from '../../Component/AuthBanner';
import OtpInput from '../../Component/FormElements/otp-input';
import { PrimaryButton } from '../../Component/Button';
import { BiometricLoginModal } from '../../Component/Modal';
import { AuthContext } from '../../../Navigator/router';
import { Statusbar } from '../../Component/Statusbar';
import { Service } from '../../../Service';
import { Store } from '../../../Store';
import { _getProfile } from '../../../Helper';

// Define the parameter types for each screen in the stack
type RootStackParamList = {
  'forgot-pin': { phone_number: string; country_code: string };
};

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
  const refreshTokenRef = useRef<string>('');
  // const securityStringRef = useRef<string>('');

  // useState variable
  const [pin, setPin] = useState<string>('');
  const [pinError, setPinError] = useState<string>('');
  const [invalidPin, setInvalidPin] = useState<boolean>(false);
  const [focusId, setFocusId] = useState<string>('');
  const [showBiometricModal, setShowBiometricModal] = useState<boolean>(false);
  const [apiLoading, setApiLoading] = useState<boolean>(false);
  const [secureString, setSecureString] = useState<string | null>('');
  const [countryCode, setCountryCode] = useState<string>('');
  const [phoneNumber, setPhoneNumber] = useState<string>('');
  const [biometricLoading, setBiometricLoading] = useState<boolean>(false);
  // const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    _getRefreshToken();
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
      // signIn();
      setApiLoading(true);
      _verifyPin();
    }
  };

  // Function - handle forgot pin
  const _handleForgotPin = () => {
    navigation.navigate('forgot-pin', { phone_number: phoneNumber, country_code: countryCode });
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
    } else if (/[^0-9]/.test(pin)) {
      setPinError('Invalid MPIN');
      return false;
    }
    return true;
  };

  // Function - handle biometric login
  const _handleBiometricLogin = () => {
    setApiLoading(true);
    setBiometricLoading(true);
    setShowBiometricModal(false);
    _biometricLogin();
  };

  // API Function - get refresh token
  async function _getRefreshToken() {
    try {
      const refresh_token = await EncryptedStorage.getItem('@REFRESH_TOKEN');
      console.log('refresh_token', refresh_token);

      const api = 'auth/validate-refresh-token';
      const response = await Service(true, api, null, refresh_token);
      console.log(api, 'response ::=>', JSON.stringify(response), refresh_token);

      const secure_string = await EncryptedStorage.getItem('@BIOMETRIC');
      console.log('secure string:::', secure_string);
      setSecureString(secure_string);

      if (response?.status_code === 200) {
        refreshTokenRef.current = refresh_token;
        setPhoneNumber(response?.data?.phone_number ?? '');
        setCountryCode(response?.data?.country_code ?? '');

        if (secure_string != null) {
          Keyboard.dismiss();
          setShowBiometricModal(true);
        }
      } else {
        console.log('error::', response?.message);
      }
    } catch (err) {
      console.log('Something went wrong while fetching data.', err);
    }
  }

  // API Function - verify pin
  async function _verifyPin() {
    const get = false;
    const api = 'auth/verify-pin';
    if (!refreshTokenRef.current) {
      const stored = await EncryptedStorage.getItem('@REFRESH_TOKEN');
      if (stored) {
        refreshTokenRef.current = stored;
      }
    }
    const token = refreshTokenRef.current;
    if (!token) {
      Toast.show({ type: 'failure', text1: 'Session expired. Please sign in again.' });
      setApiLoading(false);
      return;
    }
    const params = {
      pin: pin,
      refresh_token: refreshTokenRef.current,
    };
    try {
      const response = await Service(get, api, params, token);
      console.log(api, '==>', JSON.stringify(response), params);
      if (response?.status_code == 200) {
        const { access_token } = response.data;
        Store.dispatch({ type: 'SIGN_IN', payload: access_token });
        const profile_data = await _getProfile(access_token);
        console.log('profile data::', profile_data);
        signIn();
      } else {
        Toast.show({ type: 'failure', text1: response?.message });
        setPin('');
      }
      setApiLoading(false);
    } catch (err) {
      console.log('Something went wrong.', err);
      setApiLoading(false);
    }
  }

  // API Function - biometric login
  async function _biometricLogin() {
    const get = false;
    const api = 'auth/biometric-login';
    if (!refreshTokenRef.current) {
      const stored = await EncryptedStorage.getItem('@REFRESH_TOKEN');
      if (stored) {
        refreshTokenRef.current = stored;
      }
    }
    const token = refreshTokenRef.current;
    if (!token) {
      Toast.show({ type: 'failure', text1: 'Session expired. Please sign in again.' });
      setApiLoading(false);
      setBiometricLoading(false);
      return;
    }
    const params = {
      secure_string: secureString,
      refresh_token: refreshTokenRef.current,
    };
    try {
      const response = await Service(get, api, params, token);
      console.log(api, '==>', JSON.stringify(response), params);
      if (response?.status_code == 200) {
        const { access_token } = response.data;
        Store.dispatch({ type: 'SIGN_IN', payload: access_token });
        const profile_data = await _getProfile(access_token);
        console.log('profile data::', profile_data);
        setShowBiometricModal(false);
        signIn();
      } else {
        Toast.show({ type: 'failure', text1: response?.message });
      }
      setApiLoading(false);
      setBiometricLoading(false);
    } catch (err) {
      console.log('Something went wrong.', err);
      setApiLoading(false);
      setBiometricLoading(false);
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
              autoFocus={false}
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
            <TouchableOpacity
              activeOpacity={0.9}
              disabled={false}
              style={[Styles.rowCenter]}
              onPress={_handleForgotPin}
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
                Forgot PIN?
              </Text>
            </TouchableOpacity>
          </View>
          <View style={[Styles.marginTop24]}>
            <PrimaryButton
              type={1}
              label={'Confirm'}
              isDisabled={apiLoading || pin.length != 4}
              loading={apiLoading}
              card={false}
              onPress={_handleConfirm}
            />
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
      {showBiometricModal && (
        <BiometricLoginModal
          show={showBiometricModal}
          biometricLogin={_handleBiometricLogin}
          onClose={_handleClose}
          loading={biometricLoading}
        />
      )}
    </SafeAreaView>
  );
};

export default Unlock;
