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

type PhoneInputProps = {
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

const PhoneInput: React.FC<PhoneInputProps> = (props: PhoneInputProps) => {
  const [showModal, setShowModal] = useState<boolean>(false);
  const [selectedCountry, setSelectedCountry] = useState<any>({});

  useEffect(() => {
    const data = COUNTRY.COUNTRY_DATA.find((item: any) => item.country_code === props.countryCode);
    if (data) setSelectedCountry(data);
  }, [props.countryCode]);

  const _handleShowModal = () => {
    setShowModal(!showModal);
  };

  const _handleCloseModal = () => {
    setShowModal(false);
  };

  const _handleOnSelection = (selected_country: any) => {
    setSelectedCountry(selected_country);
    props.onChangeCountryCode?.(selected_country);
  };

  // let {
  //   label,
  //   value,
  //   placeHolder,
  //   onChangeText,
  //   onSubmitEditing,
  //   editable = true,
  //   autoFocus,
  //   returnKeyType,
  //   secureTextEntry,
  //   autoCapitalize,
  //   autoCompleteType,
  //   maxLength,
  //   error,
  //   inputRef,
  //   onFocus,
  //   onBlur,
  //   isMandatory,
  // } = props;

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
          {/* Country Code Picker */}
          <TouchableOpacity
            style={[Styles.rowCenter]}
            disabled={!props.editable}
            onPress={_handleShowModal}
          >
            <View style={[Styles.HeightWidth20, Styles.borderRadius20, Styles.overFlow]}>
              <Image
                source={{ uri: selectedCountry?.flag_image }}
                style={[Styles.FullHeight, Styles.FullWidth, Styles.resizeModeCover]}
              />
            </View>
            <Text
              style={[
                Styles.poppinsRegular,
                Styles.fontSize14,
                Styles.lineHeight20,
                Styles.colorBlack,
                Styles.paddingHorizontal4,
              ]}
            >
              {selectedCountry?.country_code ?? '+91'}
            </Text>
            <Icon name={'down-arrow'} size={scaleWidth(14)} color={COLORS.PURE_BLACK} />
            <View
              style={[
                Styles.Height22,
                Styles.Width1,
                Styles.marginLeft8,
                Styles.backgroundColorLightGrey,
              ]}
            />
          </TouchableOpacity>
          <View style={[Styles.flexOne]}>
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
      {/* country modal */}
      {showModal && (
        <CountryModal
          show={showModal}
          type={1}
          data={COUNTRY.COUNTRY_DATA}
          selectedId={selectedCountry}
          onClose={_handleCloseModal}
          onSelect={_handleOnSelection}
        />
      )}
    </View>
  );
};

export default PhoneInput;
