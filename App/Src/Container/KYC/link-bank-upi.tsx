/* File : link-bank-upi.tsx
 * Description :link-bank-upi screen
 * Author URI : https://evoqins.com
 * Integrations :NIL
 * Version : v1.1
 */
import React, { useEffect, useRef, useState } from 'react';
import {
  View,
  Text,
  Image,
  TextInput,
  Keyboard,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StackNavigationProp } from '@react-navigation/stack';
import { useNavigation } from '@react-navigation/native';

// manual import
import { CONSTANTS, Styles } from '../../../Theme';
import { PrimaryButton } from '../../Component/Button';
import Images from '../../../Assets/Images';
import { CustomTextInput } from '../../Component/FormElements';

// Define the parameter types for each screen in the stack
type RootStackParamList = {
  'bank-verification': undefined;
};

type NavigationType = StackNavigationProp<RootStackParamList>;

const LinkBankUpi: React.FC = () => {
  // useNavigation variable
  const navigation = useNavigation<NavigationType>();

  // useRef variable
  const upiRef = useRef<TextInput>(null);
  // useState variables
  const [upiId, setUpiId] = useState<string>('');
  const [upiError, setUpiError] = useState<string>('');
  const [focusId, setFocusId] = useState<string>('');
  const [keyBoardOffsetHeight, setKeyboardOffsetHeight] = useState<number>(0);

  useEffect(() => {
    const keyboardWillShowListener = Keyboard.addListener('keyboardDidShow', (e) => {
      setKeyboardOffsetHeight(e.endCoordinates.height);
    });

    const keyboardWillHideListener = Keyboard.addListener('keyboardDidHide', () => {
      setKeyboardOffsetHeight(0);
    });

    return () => {
      keyboardWillHideListener.remove();
      keyboardWillShowListener.remove();
    };
  }, []);

  // reset error
  useEffect(() => {
    setUpiError('');
  }, [upiId]);

  // Function - focus
  const _onFocusAnimation = (val: string) => {
    setFocusId(val);
  };

  // Function - handle blur
  const _onBlurAnimation = () => {
    setFocusId('');
  };

  // Function - handle link bank
  const _linkBank = () => {
    const valid = _validation();
    if (valid == true) {
      navigation.replace('bank-verification');
    }
  };

  // Function - validation
  const _validation = () => {
    if (upiId == null || upiId.length == 0) {
      setUpiError('Please enter upi ID.');
      return false;
    }
    return true;
  };
  return (
    <SafeAreaView
      style={[Styles.flexOne, Styles.backgroundColorModal]}
      forceInsets={CONSTANTS.forceInset}
    >
      <KeyboardAvoidingView
        behavior={'padding'}
        enabled={Platform.OS === 'ios' ? true : keyBoardOffsetHeight != 0}
        keyboardShouldPersistTaps={'always'}
        style={[Styles.flexOne]}
      >
        <View style={[Styles.flexOne, Styles.justifyFlexEnd]}>
          <View
            style={[
              Styles.FullWidth,
              Styles.backgroundColorWhite,
              Styles.borderTopLeftRadius24,
              Styles.borderTopRightRadius24,
              Styles.padding16,
              Styles.paddingTop24,
            ]}
          >
            <View style={[Styles.rowCenter]}>
              <Text
                style={[
                  Styles.poppinsMedium,
                  Styles.fontSize16,
                  Styles.lineHeight20,
                  Styles.colorBlack,
                  Styles.marginRight6,
                ]}
              >
                Verify via UPI payments
              </Text>
              <View style={[Styles.rowCenter]}>
                <Image source={Images.flash} style={[Styles.HeightWidth16]} />
                <Text
                  style={[
                    Styles.poppinsRegular,
                    Styles.fontSize10,
                    Styles.lineHeight14,
                    Styles.colorPrimary,
                  ]}
                >
                  FASTEST
                </Text>
              </View>
            </View>
            <Text
              style={[
                Styles.poppinsRegular,
                Styles.fontSize14,
                Styles.lineHeight20,
                Styles.colorGraniteGray,
                Styles.marginBottom16,
                Styles.marginTop4,
              ]}
            >
              ₹1 for verification, instant refund
            </Text>

            {/* INPUT */}
            <View style={[Styles.marginBottom8]}>
              <CustomTextInput
                id="upi-id"
                type={2}
                label="Enter UPI ID"
                isMandatory={true}
                value={upiId}
                inputRef={upiRef}
                error={upiError}
                placeHolder="Enter UPI ID here"
                editable={true}
                focusId={focusId}
                secureTextEntry={false}
                returnKeyType="done"
                autoCapitalize="none"
                autoFocus={false}
                onChangeText={(val) => setUpiId(val)}
                onBlur={() => _onBlurAnimation()}
                onFocus={() => _onFocusAnimation('upi-id')}
                autoCompleteType="none"
                onSubmitEditing={() => Keyboard.dismiss()}
              />
            </View>

            {/* BUTTON */}
            <View style={[Styles.marginTop16]}>
              <PrimaryButton
                type={1}
                loading={false}
                isDisabled={false}
                card={false}
                label="Link bank"
                onPress={_linkBank}
              />
            </View>
          </View>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default LinkBankUpi;
