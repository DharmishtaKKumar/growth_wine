import {
  KeyboardAvoidingView,
  ScrollView,
  StatusBar,
  StyleSheet,
  TextInput,
  View,
} from 'react-native';
import React, { useRef, useState } from 'react';
import { scaleWidth } from '../../../Helper/responsive';
import { COLORS } from '../../../Theme';
import { AuthBanner } from '../../Component/AuthBanner';
import { StackNavigationProp } from '@react-navigation/stack';
import { useNavigation } from '@react-navigation/native';
import OtpInput from '../../Component/FormElements/otp-input';
import { PrimaryButton } from '../../Component/Button';
import { SafeAreaView } from 'react-native-safe-area-context';

type RootStackParamList = {
  'create-pin': undefined;
};

type NavigationType = StackNavigationProp<RootStackParamList>;

const CreatePin: React.FC = () => {
  const navigation = useNavigation<NavigationType>();

  // useRef variable
  const otpRef = useRef<TextInput | null>(null);

  // useState variable
  const [pin, setPin] = useState<string>('');
  const [pinError, setPinError] = useState<string>('');
  const [invalidPin, setInvalidPin] = useState<boolean>(false);
  const [focusId, setFocusId] = useState<string>('');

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

  // Function - handle email otp
  function _handlePin(status: boolean, otp: any) {
    setPin(otp);
    setPinError('');
    setInvalidPin(false);
    if (status == true) {
      otpRef.current?.focus();
    }
  }

  // Function - on submit otp
  const _handleOnOtpSubmit = () => {};

  // function - handle continue
  const _handleContinue = () => {
    console.log('value of otp:::', pin);
    navigation.navigate('create-pin');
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
            title="Create PIN"
            subTitle="Set a 4-digit PIN & enable quick access anytime."
            backButton={true}
            onBack={_handleBack}
          />

          <View style={styles.pinContainer}>
            <OtpInput
              id={'pin'}
              label={'PIN'}
              type={1}
              isPin={true}
              value={pin}
              error={pinError}
              autoFocus={true}
              pinInvalid={invalidPin}
              inputRef={otpRef}
              focusId={focusId}
              onFocus={() => _onFocusAnimation('pin')}
              onBlur={() => _onBlurAnimation()}
              onChangeValue={_handlePin}
              onSubmit={() => _handleOnOtpSubmit()}
            />
          </View>
          <View>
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
