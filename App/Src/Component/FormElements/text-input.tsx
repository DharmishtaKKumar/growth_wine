/*
 *   File : text-input.tsx
 *   Author URI : https://evoqins.com
 *   Description : custom text input component
 *   Integrations : NA
 *   Version : v1.1
 */

import React from 'react';
import { View, Text, TextInput } from 'react-native';
import { COLORS, Styles } from '../../../Theme';

// props
type TextInputProps = {
  id: string;
  type: number;
  label: string;
  placeHolder: string;
  isMandatory: boolean;
  value: any;
  focusId: string;
  secureTextEntry: boolean;
  returnKeyType: 'done' | 'go' | 'next' | 'search' | 'send';
  autoCapitalize: 'words' | 'characters' | 'none' | 'sentences';
  autoCompleteType: string;
  autoFocus?: boolean;
  keyboardType: string;
  maxLength?: number;
  error: string;
  editable?: boolean;
  inputRef?: React.Ref<TextInput>;
  onFocus?: () => void;
  onBlur?: () => void;
  onChangeText?: (text: string) => void;
  onSubmitEditing?: () => void;
};

const CustomTextInput: React.FC<TextInputProps> = (props: TextInputProps) => {
  return (
    <View>
      <Text
        style={[
          Styles.poppinsRegular,
          props.type == 1 ? Styles.fontSize16 : Styles.fontSize14,
          Styles.lineHeight20,
          Styles.colorBlack,
          Styles.marginBottom4,
        ]}
      >
        {props.label}
        {props.isMandatory && <Text style={[Styles.colorErrorRed]}> *</Text>}
      </Text>
      <View
        style={[
          // Styles.flexOne,
          Styles.Height48,
          Styles.justifyCenter,
          props.type == 3
            ? [
                Styles.borderWidth1,
                Styles.borderBottomWidth1,
                Styles.borderColorGrey,
                Styles.borderRadius8,
                Styles.paddingHorizontal12,
              ]
            : [Styles.borderBottomWidth05, Styles.borderBottomColorLightPink],
        ]}
      >
        <TextInput
          style={[
            Styles.flexOne,
            Styles.Height48,
            Styles.poppinsRegular,
            props.type == 1 ? Styles.fontSize16 : Styles.fontSize14,
            Styles.lineHeight18,
            Styles.colorBlack,
            { paddingLeft: 0 },
          ]}
          value={props.value}
          ref={props.inputRef}
          placeholder={props.placeHolder}
          editable={props.editable}
          autoCorrect={false}
          spellCheck={false}
          allowFontScaling={false}
          returnKeyType={props.returnKeyType}
          secureTextEntry={false}
          keyboardType={props.keyboardType}
          maxLength={props.maxLength}
          autoCapitalize={props.autoCapitalize}
          autoFocus={props.autoFocus}
          onChangeText={props.onChangeText}
          onSubmitEditing={props.onSubmitEditing}
          placeholderTextColor={COLORS.LIGHT_GREY}
          selectionColor={COLORS.LIGHT_GREY}
          cursorColor={COLORS.PRIMARY_COLOR}
          onFocus={props.onFocus}
          onBlur={props.onBlur}
        />
      </View>
      {/* Error Text */}
      {!!props.error && (
        <View style={[Styles.marginTop4]}>
          <Text
            style={[
              Styles.poppinsRegular,
              Styles.fontSize12,
              Styles.lineHeight16,
              Styles.colorErrorRed,
            ]}
          >
            {'* '}
            {props.error}
          </Text>
        </View>
      )}
    </View>
  );
};

export default CustomTextInput;
