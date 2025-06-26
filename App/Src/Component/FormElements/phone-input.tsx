/* File : phone-input.tsx
 * Description : phone input component
 * Author URI : https://evoqins.com
 * Integrations : NA
 * Version : v1.1
 */
import React, { useEffect, useState } from 'react';
import { Image, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { COLORS, CONSTANTS } from '../../../Theme';
import { scaleHeight, scaleWidth } from '../../../Helper/responsive';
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
      <Text style={styles.label}>
        {props.label}
        {props.isMandatory && <Text style={{ color: COLORS.ERROR_RED }}> *</Text>}
      </Text>

      <View style={styles.inputContainer}>
        <View style={styles.subContainer}>
          {/* Country Code Picker */}
          <TouchableOpacity
            style={styles.countryBtnContainer}
            disabled={!props.editable}
            onPress={_handleShowModal}
          >
            <View style={styles.imgContainer}>
              <Image source={{ uri: selectedCountry?.flag_image }} style={styles.img} />
            </View>
            <Text style={styles.countryText}>{selectedCountry?.country_code ?? '+91'}</Text>
            <Icon name={'down-arrow'} size={scaleWidth(14)} color={COLORS.PURE_BLACK} />
            <View style={styles.line} />
          </TouchableOpacity>
          <View style={{ flex: 1 }}>
            <TextInput
              style={styles.textInput}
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
              cursorColor={COLORS.LIGHT_GREY}
              onFocus={props.onFocus}
              onBlur={props.onBlur}
            />
          </View>
        </View>
      </View>

      {/* Error Text */}
      <View style={styles.errorContainer}>
        {!!props.error && (
          <Text style={styles.errorText} numberOfLines={1}>
            {'* '}
            {props.error}
          </Text>
        )}
      </View>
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

const styles = StyleSheet.create({
  label: {
    fontFamily: CONSTANTS.Fonts.regular,
    fontSize: scaleWidth(14),
    lineHeight: scaleWidth(20),
    color: COLORS.TEXT_BLACK,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    height: scaleHeight(48),
    borderWidth: scaleWidth(1),
    borderRadius: scaleWidth(8),
    borderColor: COLORS.GREY,
    marginTop: scaleWidth(8),
    paddingHorizontal: scaleWidth(16),
  },
  subContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    height: scaleHeight(48),
    flex: 1,
  },
  countryBtnContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  imgContainer: {
    height: scaleHeight(20),
    width: scaleWidth(20),
    borderRadius: scaleWidth(20),
    overflow: 'hidden',
  },
  img: {
    height: '100%',
    width: '100%',
    resizeMode: 'cover',
  },
  countryText: {
    fontFamily: CONSTANTS.Fonts.regular,
    fontSize: scaleWidth(14),
    lineHeight: scaleWidth(20),
    color: COLORS.TEXT_BLACK,
    paddingHorizontal: scaleWidth(14),
  },
  line: {
    height: scaleHeight(22),
    width: scaleWidth(1),
    marginLeft: scaleWidth(8),
    backgroundColor: COLORS.LIGHT_GREY,
  },
  textInput: {
    flex: 1,
    height: scaleHeight(48),
    fontFamily: CONSTANTS.Fonts.regular,
    fontSize: scaleWidth(14),
    lineHeight: scaleWidth(20),
    color: COLORS.TEXT_BLACK,
    paddingLeft: scaleWidth(8),
    paddingVertical: scaleWidth(10),
  },
  errorContainer: {
    height: scaleHeight(24),
    marginTop: scaleWidth(4),
  },
  errorText: {
    fontFamily: CONSTANTS.Fonts.regular,
    fontSize: scaleWidth(12),
    lineHeight: scaleWidth(16),
    color: COLORS.ERROR_RED,
  },
});
