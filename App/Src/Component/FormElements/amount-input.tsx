/* File : amount-input.tsx
 * Description : amount input component
 * Author URI : https://evoqins.com
 * Integrations : NA
 * Version : v1.1
 */
import React from 'react';
import { Text, TextInput, View, ViewStyle } from 'react-native';
import { COLORS, Styles } from '../../../Theme';

type AmountInputProps = {
  id: string;
  type: number;
  label: string;
  placeHolder: string;
  frequency: string;
  isMandatory: boolean;
  value: any;
  focusId: string;
  secureTextEntry: boolean;
  returnKeyType: 'done' | 'go' | 'next' | 'search' | 'send';
  autoCapitalize: 'words' | 'characters' | 'none' | 'sentences';
  autoCompleteType: string;
  autoFocus?: boolean;
  maxLength?: number;
  text?: string;
  error: string;
  editable?: boolean;
  inputRef?: React.Ref<TextInput>;
  onFocus?: () => void;
  onBlur?: () => void;
  onChangeText?: (text: string) => void;
  onSubmitEditing?: () => void;
  minSip?: string;
  customWrapperStyle?: ViewStyle;
};

const AmountInput: React.FC<AmountInputProps> = (props: AmountInputProps) => {
  // Function - handle on change text
  const _handleOnChangeText = (val: any) => {
    console.log('value in the input:', val);
    let new_val = val?.toString().replace(/[^0-9.]/g, '') ?? ''; // to remove special characters
    new_val = new_val?.replace(/^0+/, '') ?? ''; // to remove entered zero in front amount

    // Ensure only one decimal point
    const decimal_matches = new_val.match(/\./g);
    if (decimal_matches && decimal_matches.length > 1) {
      new_val = new_val.slice(0, new_val.lastIndexOf('.'));
    }
    if (val === '') {
      props.onChangeText?.('');
    } else if (val === '.') {
      props.onChangeText?.('0.');
    } else {
      props.onChangeText?.(new_val);
    }
  };

  return (
    <View>
      {/* Label */}
      <View style={[Styles.row, Styles.alignItemsCenter]}>
        {props.label && (
          <Text
            style={[
              Styles.poppinsRegular,
              props.type == 3 ? Styles.fontSize12 : Styles.fontSize14,
              props.type == 3 ? Styles.lineHeight16 : Styles.lineHeight20,
              Styles.colorBlack,
            ]}
          >
            {props.label}
            {props.isMandatory && <Text style={[Styles.colorErrorRed]}> *</Text>}
          </Text>
        )}
        {props?.minSip && (
          <View
            style={[
              Styles.borderRadius10,
              Styles.marginLeft4,
              Styles.paddingVertical4,
              Styles.paddingHorizontal8,
              Styles.backgroundColorLavender,
            ]}
          >
            <Text
              style={[
                Styles.interRegular,
                Styles.fontSize10,
                Styles.lineHeight12,
                Styles.colorWhite,
              ]}
            >
              {props.minSip}
            </Text>
          </View>
        )}
      </View>

      <View
        style={[
          Styles.rowCenter,
          props.type == 1 ? Styles.Height48 : Styles.Height40,
          Styles.borderWidth1,
          Styles.borderRadius8,
          Styles.borderColorGrey,
          Styles.marginTop8,
          Styles.backgroundColorWhite,
          props.type == 1 || props.type == 3
            ? Styles.paddingHorizontal8
            : Styles.paddingHorizontal16,
          props.customWrapperStyle,
        ]}
      >
        <Text
          style={[Styles.fontSize14, Styles.lineHeight16, Styles.interMedium, Styles.colorBlack]}
        >
          ₹
        </Text>
        <View
          style={[
            Styles.flexOne,
            Styles.justifyCenter,
            (props.type == 2 || props.type == 3) && Styles.rowSpaceCenter,
          ]}
        >
          {/* <Icon
              name={'rupee'}
              color={COLOUR.BLACK}
              style={[Styles.Height16, Styles.Width8, Styles.paddingTop2]}
            /> */}
          {/* <Text style={[Styles.fontSize14, Styles.lineHeight16, Styles.poppinsMedium, Styles.colorBlack]}>₹</Text> */}

          <TextInput
            style={[
              Styles.flexOne,
              props.type == 1 ? Styles.Height32 : Styles.Height48,
              Styles.poppinsRegular,
              props.type == 1 || props.type == 3
                ? [Styles.fontSize12, Styles.lineHeight16, Styles.colorBlack]
                : [Styles.fontSize14, Styles.lineHeight16, Styles.colorBlack],
              Styles.paddingLeft8,
              // (!props.value || props.value == 0) && Styles.marginTop4,
              // Styles.backgroundColorUnbleachedSilk,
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
            onChangeText={(val: any) => _handleOnChangeText(val)}
            onSubmitEditing={props.onSubmitEditing}
            placeholderTextColor={COLORS.LIGHT_GREY}
            selectionColor={COLORS.LIGHT_GREY}
            cursorColor={COLORS.PRIMARY_COLOR}
            onFocus={props.onFocus}
            onBlur={props.onBlur}
          />
          {props.type == 2 && (
            <View>
              <Text
                style={[
                  Styles.poppinsMedium,
                  Styles.fontSize12,
                  Styles.lineHeight16,
                  Styles.colorBlack,
                ]}
              >
                {props.frequency}
              </Text>
            </View>
          )}
        </View>

        {/* Error Text */}
      </View>
      {!!props.error && (
        <View style={[Styles.Height24, Styles.marginTop4]}>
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
        </View>
      )}
    </View>
  );
};

export default AmountInput;
