/* File : phone-input.tsx
 * Description : phone input component
 * Author URI : https://evoqins.com
 * Integrations : NA
 * Version : v1.1
 */
import React, { useEffect, useState } from 'react';
import { Image, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { COLORS, Styles } from '../../../Theme';
import { scaleWidth } from '../../../Helper/responsive';
import COUNTRY from '../../../Helper/countries-list.json';
import Icon from '../../../Assets/icon';
import { CountryModal } from '../Modal';
import COLOUR from '../../../Theme/colors';

type AmountInputProps = {
  id: string;
  type: number;
  label: string;
  placeHolder: string;
  isMandatory: boolean;
  value: string;
  focusId: string;
  secureTextEntry: boolean;
  returnKeyType: 'done' | 'go' | 'next' | 'search' | 'send';
  autoCapitalize: 'words' | 'characters' | 'none' | 'sentences';
  autoCompleteType: string;
  autoFocus?: boolean;
  maxLength?: number;
  countryCode: string;
  text?: string;
  error: string;
  editable?: boolean;
  inputRef?: React.Ref<TextInput>;
  onFocus?: () => void;
  onBlur?: () => void;
  onChangeText?: (text: string) => void;
  onSubmitEditing?: () => void;
  onChangeCountryCode?: (selected: string) => void;
};

const AmountInput: React.FC<AmountInputProps> = (props: AmountInputProps) => {
  return (
    <View>
      {/* Label */}
      <Text
        style={[Styles.poppinsRegular, Styles.fontSize14, Styles.lineHeight20, Styles.colorBlack]}
      >
        {props.label}
        {props.isMandatory && <Text style={[Styles.colorErrorRed]}> *</Text>}
      </Text>

      <View
        style={[
          Styles.rowCenter,
          Styles.Height48,
          Styles.borderWidth1,
          Styles.borderRadius8,
          Styles.borderColorGrey,
          Styles.marginTop8,
          Styles.paddingHorizontal16,
        ]}
      >
        <View style={[Styles.flexOne, Styles.rowCenter, Styles.Height48]}>
          <Icon name={'selected-radio'} color={COLOUR.BLACK} />
          {/* <Text style={[Styles.fontSize14, Styles.lineHeight16, Styles.poppinsMedium, Styles.colorBlack]}>₹</Text> */}
          <View style={{ flex: 1 }}>
            <TextInput
              style={[
                Styles.flexOne,
                Styles.Height48,
                Styles.poppinsRegular,
                Styles.fontSize14,
                Styles.lineHeight20,
                Styles.colorBlack,
                Styles.paddingLeft8,
                Styles.paddingVertical10,
              ]}
              value={props.value}
              ref={props.inputRef}
              placeholder={props.placeHolder}
              editable={props.editable}
              autoCorrect={false}
              spellCheck={false}
              allowFontScaling={false}
              returnKeyType={props.returnKeyType}
              secureTextEntry={props.secureTextEntry}
              keyboardType="number-pad"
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
        </View>
      </View>

      {/* Error Text */}
      <View style={[Styles.Height24, Styles.marginTop4]}>
        {!!props.error && (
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
            {props.error}
          </Text>
        )}
      </View>
    </View>
  );
};

export default AmountInput;
