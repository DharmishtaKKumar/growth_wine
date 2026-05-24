/*
 *   File : otp-input.tsx
 *   Author URI : https://evoqins.com
 *   Description : otp input component
 *   Integrations : null
 *   Version : v1.1
 */

import React, { RefObject, useEffect, useState } from 'react';
import { Keyboard, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { Styles } from '../../../Theme';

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
  const [value, setValue] = useState<string>(props.value);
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
    //props?.onSubmit();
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
    // console.log('value:::', val);
    setValue(val);
    setFocusInput(val.length);
    setError('');
    props.onChangeValue(false, val);
  };

  return (
    <View style={[]}>
      {props.label && (
        <View style={[Styles.marginBottom4]}>
          <Text
            style={[
              Styles.poppinsRegular,
              Styles.fontSize14,
              Styles.lineHeight20,
              props.type == 1 ? Styles.colorBlack : Styles.colorGraniteGray,
            ]}
          >
            {props.label}
            <Text style={[Styles.colorErrorRed]}>*</Text>
          </Text>
        </View>
      )}
      <View style={[Styles.row, Styles.justifyFlexStart, Styles.paddingTop4]}>
        {/* Input one */}
        <TouchableOpacity
          activeOpacity={0.9}
          style={[
            props.type == 1 ? Styles.Width48 : Styles.Width56,
            Styles.Height48,
            Styles.center,
            Styles.marginRight8,
            props.type == 1 ? Styles.borderWidth1 : Styles.borderBottomWidth1,
            props.type == 1 && Styles.borderRadius8,
            props.type == 1
              ? (focusInput == 1 && props.id == props.focusId) || value.charAt(0)
                ? Styles.borderColorPrimary
                : Styles.borderColorGrey
              : Styles.borderBottomColorGrey,
          ]}
          // style={{
          //   // shadowColor:
          //   //   (focusInput === 1 && props.id === props.focusId) || value.charAt(0)
          //   //     ? COLORS.PRIMARY
          //   //     : 'transparent',
          //   // shadowOffset: {
          //   //   width: 0,
          //   //   height: 0,
          //   // },
          //   // shadowOpacity:
          //   //   (focusInput === 1 && props.id === props.focusId) || value.charAt(0) ? 0.25 : 0,
          //   // shadowRadius: 2,
          //   // elevation: (focusInput === 1 && props.id === props.focusId) || value.charAt(0) ? 4 : 0,
          // }}
          onPress={() => _focusFields()}
        >
          {!value.charAt(0) ? null : isPin ? (
            <View
              style={[Styles.HeightWidth6, Styles.borderRadius4, Styles.backgroundColorBlack]}
            />
          ) : (
            <Text
              style={[
                props.type == 1 ? Styles.poppinsBold : Styles.poppinsMedium,
                props.type == 1 ? Styles.fontSize16 : Styles.fontSize14,
                props.type == 1 ? Styles.lineHeight18 : Styles.lineHeight16,
                Styles.colorBlack,
              ]}
            >
              {value.charAt(0)}
            </Text>
          )}
        </TouchableOpacity>

        {/* Input Two */}
        <TouchableOpacity
          activeOpacity={0.9}
          style={[
            props.type == 1 ? Styles.Width48 : Styles.Width56,
            Styles.Height48,
            Styles.center,
            Styles.marginRight8,
            props.type == 1 ? Styles.borderWidth1 : Styles.borderBottomWidth1,
            props.type == 1 && Styles.borderRadius8,
            props.type == 1
              ? (focusInput == 2 && props.id == props.focusId) || value.charAt(1)
                ? Styles.borderColorPrimary
                : Styles.borderColorGrey
              : Styles.borderBottomColorGrey,
          ]}
          onPress={() => _focusFields()}
        >
          {!value.charAt(1) ? null : isPin ? (
            <View
              style={[Styles.HeightWidth6, Styles.borderRadius4, Styles.backgroundColorBlack]}
            />
          ) : (
            <Text
              style={[
                props.type == 1 ? Styles.poppinsBold : Styles.poppinsMedium,
                props.type == 1 ? Styles.fontSize16 : Styles.fontSize14,
                props.type == 1 ? Styles.lineHeight18 : Styles.lineHeight16,
                Styles.colorBlack,
              ]}
            >
              {value.charAt(1)}
            </Text>
          )}
        </TouchableOpacity>

        {/* Input Three */}
        <TouchableOpacity
          activeOpacity={0.9}
          style={[
            props.type == 1 ? Styles.Width48 : Styles.Width56,
            Styles.Height48,
            Styles.center,
            Styles.marginRight8,
            props.type == 1 ? Styles.borderWidth1 : Styles.borderBottomWidth1,
            props.type == 1 && Styles.borderRadius8,
            props.type == 1
              ? (focusInput == 3 && props.id == props.focusId) || value.charAt(2)
                ? Styles.borderColorPrimary
                : Styles.borderColorGrey
              : Styles.borderBottomColorGrey,
          ]}
          onPress={() => _focusFields()}
        >
          {!value.charAt(2) ? null : isPin ? (
            <View
              style={[Styles.HeightWidth6, Styles.borderRadius4, Styles.backgroundColorBlack]}
            />
          ) : (
            <Text
              style={[
                props.type == 1 ? Styles.poppinsBold : Styles.poppinsMedium,
                props.type == 1 ? Styles.fontSize16 : Styles.fontSize14,
                props.type == 1 ? Styles.lineHeight18 : Styles.lineHeight16,
                Styles.colorBlack,
              ]}
            >
              {value.charAt(2)}
            </Text>
          )}
        </TouchableOpacity>

        {/* Input Four */}
        <TouchableOpacity
          activeOpacity={0.9}
          style={[
            props.type == 1 ? Styles.Width48 : Styles.Width56,
            Styles.Height48,
            Styles.center,
            Styles.marginRight8,
            props.type == 1 ? Styles.borderWidth1 : Styles.borderBottomWidth1,
            props.type == 1 && Styles.borderRadius8,
            props.type == 1
              ? (focusInput == 4 && props.id == props.focusId) || value.charAt(3)
                ? Styles.borderColorPrimary
                : Styles.borderColorGrey
              : Styles.borderBottomColorGrey,
          ]}
          onPress={() => _focusFields()}
        >
          {!value.charAt(3) ? null : isPin == true ? (
            <View
              style={[Styles.HeightWidth6, Styles.borderRadius4, Styles.backgroundColorBlack]}
            />
          ) : (
            <Text
              style={[
                props.type == 1 ? Styles.poppinsBold : Styles.poppinsMedium,
                props.type == 1 ? Styles.fontSize16 : Styles.fontSize14,
                props.type == 1 ? Styles.lineHeight18 : Styles.lineHeight16,
                Styles.colorBlack,
              ]}
            >
              {value.charAt(3)}
            </Text>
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
          style={[Styles.Height52, Styles.Width32, Styles.colorTransparent]}
          autoFocus={props.autoFocus}
          onFocus={() => _onFocus()}
          onBlur={() => _onBlur()}
          onSubmitEditing={() => _onSubmitEditing()}
          onChangeText={(val: string) => _handleOtpInput(val)}
        />
      </View>

      {/* otp input error */}
      {(error && error.length) != 0 && (
        <View style={[Styles.Height24]}>
          <Text
            style={[
              Styles.poppinsRegular,
              Styles.fontSize12,
              Styles.lineHeight16,
              Styles.colorErrorRed,
            ]}
            numberOfLines={1}
          >
            {'* '}
            {error}
          </Text>
        </View>
      )}
    </View>
  );
};

export default OtpInput;
