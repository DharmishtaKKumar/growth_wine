/*
 *   File : otp-input.tsx
 *   Author URI : https://evoqins.com
 *   Description : otp input component
 *   Integrations : null
 *   Version : v1.1
 */

import React, { RefObject, useEffect, useState } from 'react';
import { Keyboard, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { scaleHeight, scaleWidth } from '../../../Helper/responsive';
import { COLORS, CONSTANTS } from '../../../Theme';

// Define otp input props data object
type OtpInputProp = {
  id: string;
  type: number;
  value: string;
  error: string;
  pinInvalid: boolean;
  isPin: boolean;
  autoFocus: boolean;
  inputRef: RefObject<TextInput | null>;
  label: string;
  focusId: string;
  onChangeValue: (status: boolean, value: string) => void;
  onFocus: () => void;
  onBlur: () => void;
  onSubmit: () => void;
};

const OtpInput: React.FC<OtpInputProp> = (props: OtpInputProp) => {
  // useState variables
  const [value, setValue] = useState<string>('');
  const [focusInput, setFocusInput] = useState<number>(1);
  const [error, setError] = useState<string>(props.error);
  const [isKeyboardVisible, setKeyboardVisible] = useState<boolean>(false);
  const [isPin, setIsPin] = useState(props.isPin);

  useEffect(() => {
    setIsPin(props.isPin);
  }, [props.isPin]);

  // handle keyboard
  useEffect(() => {
    const keyboardDidShowListener = Keyboard.addListener('keyboardDidShow', () => {
      setKeyboardVisible(true);
    });
    const keyboardDidHideListener = Keyboard.addListener('keyboardDidHide', () => {
      setKeyboardVisible(false);
    });

    return () => {
      keyboardDidHideListener.remove();
      keyboardDidShowListener.remove();
    };
  }, []);

  // updating error
  useEffect(() => {
    setFocusInput(1);
    setError(props.error);
  }, [props.error]);

  useEffect(() => {
    setValue(props.value);
    if (props.value.length == 0) {
      setFocusInput(1);
    }
  }, [props.value]);

  // Function - handle focus
  const _onFocus = () => {
    props.onFocus();
  };

  // Function - handle focus
  const _onBlur = () => {
    props.onBlur();
  };

  // Function - on submit
  const _onSubmitEditing = () => {
    props.onSubmit();
  };

  // Function - handle focus fields
  function _focusFields() {
    props.inputRef.current?.focus();
    if (isKeyboardVisible == false) {
      props.inputRef.current?.blur();
      props.inputRef.current?.focus();
    }
  }

  // handle input
  const _handleOtpInput = (val: any) => {
    console.log('value:::', val);
    setValue(val);
    setFocusInput(val.length);
    setError('');
    props.onChangeValue(false, val);
  };

  return (
    <View style={[]}>
      {props.label && (
        <View style={styles.labelContainer}>
          <Text style={styles.label}>
            {props.label}
            <Text style={{ color: COLORS.ERROR_RED }}>*</Text>
          </Text>
        </View>
      )}
      <View style={styles.inputContainer}>
        {/* Input one */}
        <TouchableOpacity
          activeOpacity={0.9}
          style={{
            ...styles.input,
            borderColor:
              (focusInput === 1 && props.id == props.focusId) || value.charAt(0)
                ? COLORS.PRIMARY
                : COLORS.GREY,
            // shadowColor:
            //   (focusInput === 1 && props.id === props.focusId) || value.charAt(0)
            //     ? COLORS.PRIMARY
            //     : 'transparent',
            // shadowOffset: {
            //   width: 0,
            //   height: 0,
            // },
            // shadowOpacity:
            //   (focusInput === 1 && props.id === props.focusId) || value.charAt(0) ? 0.25 : 0,
            // shadowRadius: 2,
            // elevation: (focusInput === 1 && props.id === props.focusId) || value.charAt(0) ? 4 : 0,
          }}
          onPress={() => _focusFields()}
        >
          {!value.charAt(0) ? null : isPin ? (
            <View style={styles.dot} />
          ) : (
            <Text style={styles.inputText}>{value.charAt(0)}</Text>
          )}
        </TouchableOpacity>

        {/* Input Two */}
        <TouchableOpacity
          activeOpacity={0.9}
          style={{
            ...styles.input,
            borderColor:
              (focusInput === 2 && props.id == props.focusId) || value.charAt(1)
                ? COLORS.PRIMARY
                : COLORS.GREY,
          }}
          onPress={() => _focusFields()}
        >
          {!value.charAt(1) ? null : isPin ? (
            <View style={styles.dot} />
          ) : (
            <Text style={styles.inputText}>{value.charAt(1)}</Text>
          )}
        </TouchableOpacity>

        {/* Input Three */}
        <TouchableOpacity
          activeOpacity={0.9}
          style={{
            ...styles.input,
            borderColor:
              (focusInput === 3 && props.id == props.focusId) || value.charAt(2)
                ? COLORS.PRIMARY
                : COLORS.GREY,
          }}
          onPress={() => _focusFields()}
        >
          {!value.charAt(2) ? null : isPin ? (
            <View style={styles.dot} />
          ) : (
            <Text style={styles.inputText}>{value.charAt(2)}</Text>
          )}
        </TouchableOpacity>

        {/* Input Four */}
        <TouchableOpacity
          activeOpacity={0.9}
          style={{
            ...styles.input,
            borderColor:
              (focusInput === 4 && props.id == props.focusId) || value.charAt(3)
                ? COLORS.PRIMARY
                : COLORS.GREY,
          }}
          onPress={() => _focusFields()}
        >
          {!value.charAt(3) ? null : isPin == true ? (
            <View style={styles.dot} />
          ) : (
            <Text style={styles.inputText}>{value.charAt(3)}</Text>
          )}
        </TouchableOpacity>

        {/* Text input */}
        <TextInput
          value={value}
          ref={props.inputRef}
          caretHidden={true}
          maxLength={4}
          keyboardType={'number-pad'}
          returnKeyType={'done'}
          allowFontScaling={false}
          style={styles.value}
          autoFocus={props.autoFocus}
          onFocus={() => _onFocus()}
          onBlur={() => _onBlur()}
          onSubmitEditing={() => _onSubmitEditing()}
          onChangeText={(val: string) => _handleOtpInput(val)}
        />
      </View>

      {/* otp input error */}
      <View style={styles.errorContainer}>
        {(error && error.length) != 0 && (
          <Text style={styles.errorText} numberOfLines={1}>
            {'* '}
            {error}
          </Text>
        )}
      </View>
    </View>
  );
};

export default OtpInput;

const styles = StyleSheet.create({
  labelContainer: {
    marginBottom: scaleWidth(4),
  },
  label: {
    fontFamily: CONSTANTS.Fonts.regular,
    fontSize: scaleWidth(14),
    lineHeight: scaleWidth(20),
    color: COLORS.BLACK,
  },
  inputContainer: {
    flexDirection: 'row',
    justifyContent: 'flex-start',
    paddingTop: scaleWidth(4),
  },
  input: {
    height: scaleHeight(48),
    width: scaleWidth(48),
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: scaleWidth(8),
    borderWidth: scaleWidth(1),
    borderRadius: scaleWidth(8),
    backgroundColor: COLORS.WHITE,
  },
  inputText: {
    fontFamily: CONSTANTS.Fonts.bold,
    color: COLORS.BLACK,
    fontSize: scaleWidth(12),
  },
  dot: {
    height: scaleHeight(6),
    width: scaleWidth(6),
    borderRadius: scaleWidth(4),
    backgroundColor: COLORS.BLACK,
  },
  value: {
    width: scaleWidth(32),
    height: scaleHeight(52),
    color: 'transparent',
  },
  errorContainer: {
    height: scaleHeight(24),
  },
  errorText: {
    fontFamily: CONSTANTS.Fonts.regular,
    fontSize: scaleWidth(12),
    lineHeight: scaleWidth(16),
    color: COLORS.ERROR_RED,
  },
});
