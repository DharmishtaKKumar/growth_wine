/* File : add-address.tsx
 * Description :add address screen
 * Author URI : https://evoqins.com
 * Integrations :NIL
 * Version : v1.1
 */
import React, { useEffect, useRef, useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, TextInput } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
// import { StackNavigationProp } from '@react-navigation/stack';
// import { useNavigation } from '@react-navigation/native';

// manual import
import { COLORS, Styles } from '../../../Theme';
import { PrimaryButton } from '../../Component/Button';
import { Statusbar } from '../../Component/StatusBar';
import { CustomNavBar } from '../../Component/Header';
import { scaleWidth } from '../../../Helper/responsive';
import Icon from '../../../Assets/icon';
import { CustomDropDown, CustomTextInput } from '../../Component/FormElements';
import { DropDownModal } from '../../Component/Modal';
import COUNTRY from '../../../Helper/countries-list.json';

// Define the parameter types for each screen in the stack
// type RootStackParamList = {
//   'kyc-summary': { step: number };
// };

// type NavigationType = StackNavigationProp<RootStackParamList>;

const AddAddress: React.FC = () => {
  // useNavigation variable
  //   const navigation = useNavigation<NavigationType>();

  // useRef variables
  const addressLineOneRef = useRef<TextInput>(null);
  const addressLineTwoRef = useRef<TextInput>(null);
  const stateRef = useRef<TextInput>(null);
  const cityRef = useRef<TextInput>(null);
  const pinCodeRef = useRef<TextInput>(null);

  // useState variables
  const [addressLineOne, setAddressLineOne] = useState<string>('');
  const [addressLineOneError, setAddressLineOneError] = useState<string>('');
  const [addressLineTwo, setAddressLineTwo] = useState<string>('');
  const [addressLineTwoError, setAddressLineTwoError] = useState<string>('');
  const [showCountryModal, setShowCountryModal] = useState<boolean>(false);
  const [country, setCountry] = useState<string>('');
  const [countryId, setCountryId] = useState<number | null>(null);
  const [countryError, setCountryError] = useState<string>('');
  //   const [showStateModal, setShowStateModal] = useState<boolean>(false);
  const [state, setState] = useState<string>('');
  //   const [stateId, setStateId] = useState<number | null>(null);
  const [stateError, setStateError] = useState<string>('');
  //   const [showCityModal, setShowCityModal] = useState<boolean>(false);
  const [city, setCity] = useState<string>('');
  //   const [cityId, setCityId] = useState<number | null>(null);
  const [cityError, setCityError] = useState<string>('');
  const [pinCode, setPinCode] = useState<number | null>(null);
  const [pinCodeError, setPinCodeError] = useState<string>('');
  const [sameAsPermanentAddress, setSameAsPermanentAddress] = useState<boolean>(false);
  const [focusId, setFocusId] = useState<string>('');
  //   const [successModal, setSuccessModal] = useState<boolean>(false);

  useEffect(() => {
    setAddressLineOneError('');
  }, [addressLineOne]);

  useEffect(() => {
    setAddressLineTwoError('');
  }, [addressLineTwo]);

  useEffect(() => {
    setCountryError('');
  }, [country]);

  useEffect(() => {
    setStateError('');
  }, [state]);

  useEffect(() => {
    setCityError('');
  }, [city]);

  useEffect(() => {
    setPinCodeError('');
  }, [pinCode]);

  // Function - focus
  const _onFocusAnimation = (val: string) => {
    setFocusId(val);
  };

  // Function - handle blur
  const _onBlurAnimation = () => {
    setFocusId('');
  };

  // Function - handle dropdown
  const _handleDropDown = (id: number) => {
    if (id == 1) {
      setShowCountryModal(true);
    }
    // else if (id == 2) {
    //   setShowStateModal(true);
    // } else {
    //   setShowCityModal(true);
    // }
  };

  // Function - handle dropdown
  const _handleClose = (id: number) => {
    if (id == 1) {
      setShowCountryModal(false);
    }
    //  else if (id == 2) {
    //   setShowStateModal(false);
    // } else {
    //   setShowCityModal(false);
    // }
  };

  // Function - handle same address
  const _handleSameAddress = () => {
    setSameAsPermanentAddress(!sameAsPermanentAddress);
  };

  // Function - handle select item
  const _handleSelectItem = (item: any, id: number) => {
    if (id == 1) {
      setCountry(item.name);
      setCountryId(item.id);
      setShowCountryModal(false);
    }
    //  else if (id == 2) {
    //   setState(item.name);
    //   setStateId(item.id);
    //   setShowStateModal(false);
    // } else {
    //   setCity(item.name);
    //   setCityId(item.id);
    //   setShowCityModal(false);
    // }
  };

  // Function - handle continue
  const _handleContinue = () => {};

  return (
    <SafeAreaView style={[Styles.flexGrowOne, Styles.backgroundColorWhite]} edges={['top']}>
      <Statusbar type={1} />
      <View style={[Styles.flexOne]}>
        <ScrollView
          keyboardShouldPersistTaps={'always'}
          bounces={false}
          overScrollMode="never"
          showsVerticalScrollIndicator={false}
          contentContainerStyle={[Styles.padding16, Styles.paddingBottom32]}
        >
          <CustomNavBar navigationEnabled={true} type={1} title="Account Setup" />
          <View style={[Styles.marginBottom24]}>
            <Text
              style={[
                Styles.poppinsMedium,
                Styles.fontSize16,
                Styles.lineHeight20,
                Styles.colorBlack,
                Styles.marginBottom4,
              ]}
            >
              Add your permanent address
            </Text>
            <Text
              style={[
                Styles.poppinsRegular,
                Styles.fontSize14,
                Styles.lineHeight20,
                Styles.colorGraniteGray,
              ]}
            >
              Add address details
            </Text>
          </View>
          <View style={[Styles.marginBottom16]}>
            <CustomTextInput
              id="address-one"
              type={2}
              label="Address line 1"
              isMandatory={true}
              value={addressLineOne}
              inputRef={addressLineOneRef}
              error={addressLineOneError}
              placeHolder="Add address"
              editable={true}
              focusId={focusId}
              secureTextEntry={false}
              returnKeyType="next"
              autoCapitalize="none"
              autoFocus={false}
              onChangeText={(val) => setAddressLineOne(val)}
              onBlur={() => _onBlurAnimation()}
              onFocus={() => _onFocusAnimation('address-one')}
              autoCompleteType="none"
              onSubmitEditing={() => addressLineOneRef.current?.focus()}
            />
          </View>
          <View style={[Styles.marginBottom16]}>
            <CustomTextInput
              id="address-two"
              type={2}
              label="Address line 2"
              isMandatory={true}
              value={addressLineTwo}
              inputRef={addressLineTwoRef}
              error={addressLineTwoError}
              placeHolder="Add address"
              editable={true}
              focusId={focusId}
              secureTextEntry={false}
              returnKeyType="next"
              autoCapitalize="none"
              autoFocus={false}
              onChangeText={(val) => setAddressLineTwo(val)}
              onBlur={() => _onBlurAnimation()}
              onFocus={() => _onFocusAnimation('address-two')}
              autoCompleteType="none"
              onSubmitEditing={() => addressLineTwoRef.current?.focus()}
            />
          </View>
          <View style={[Styles.marginBottom16]}>
            <CustomDropDown
              type={2}
              label={'Country'}
              placeHolder={'Select country'}
              isMandatory={false}
              loader={false}
              isDisabled={false}
              data={country}
              error={countryError}
              onPress={() => _handleDropDown(1)}
            />
          </View>

          {/* {country != 'India' ? (
            <View style={[Styles.flexOne, Styles.rowSpaceCenter, Styles.marginBottom16]}>
              <View style={[Styles.flexOne, Styles.marginRight16]}>
                <CustomDropDown
                  type={2}
                  label={'State'}
                  placeHolder={'Select state'}
                  isMandatory={false}
                  loader={false}
                  isDisabled={false}
                  data={state}
                  error={stateError}
                  onPress={() => _handleDropDown(2)}
                />
              </View>
              <View style={[Styles.flexOne]}>
                <CustomDropDown
                  type={2}
                  label={'City'}
                  placeHolder={'Select city'}
                  isMandatory={false}
                  loader={false}
                  isDisabled={false}
                  data={country}
                  error={cityError}
                  onPress={() => _handleDropDown(3)}
                />
              </View>
            </View>
          ) : ( */}
          <View style={[Styles.flexOne, Styles.rowSpaceCenter, Styles.marginBottom16]}>
            <View style={[Styles.flexOne, Styles.marginRight16]}>
              <CustomTextInput
                id="state"
                type={2}
                label="State"
                isMandatory={true}
                value={state}
                inputRef={stateRef}
                error={stateError}
                placeHolder="Add state"
                editable={true}
                focusId={focusId}
                secureTextEntry={false}
                returnKeyType="next"
                autoCapitalize="none"
                autoFocus={false}
                onChangeText={(val) => setState(val)}
                onBlur={() => _onBlurAnimation()}
                onFocus={() => _onFocusAnimation('state')}
                autoCompleteType="none"
                onSubmitEditing={() => stateRef.current?.focus()}
              />
            </View>
            <View style={[Styles.flexOne]}>
              <CustomTextInput
                id="city"
                type={2}
                label="City"
                isMandatory={true}
                value={city}
                inputRef={cityRef}
                error={cityError}
                placeHolder="Add city"
                editable={true}
                focusId={focusId}
                secureTextEntry={false}
                returnKeyType="next"
                autoCapitalize="none"
                autoFocus={false}
                onChangeText={(val) => setCity(val)}
                onBlur={() => _onBlurAnimation()}
                onFocus={() => _onFocusAnimation('city')}
                autoCompleteType="none"
                onSubmitEditing={() => cityRef.current?.focus()}
              />
            </View>
          </View>
          {/* )} */}

          <View style={[Styles.marginBottom16]}>
            <CustomTextInput
              id="pincode"
              type={2}
              label="Add Pin code"
              isMandatory={true}
              value={pinCode}
              inputRef={pinCodeRef}
              error={pinCodeError}
              placeHolder="Enter pin code"
              editable={true}
              focusId={focusId}
              keyboardType="numeric"
              secureTextEntry={false}
              returnKeyType="done"
              autoCapitalize="none"
              autoFocus={false}
              onChangeText={(val) => setPinCode(val)}
              onBlur={() => _onBlurAnimation()}
              onFocus={() => _onFocusAnimation('pincode')}
              autoCompleteType="none"
              onSubmitEditing={() => pinCodeRef.current?.focus()}
            />
          </View>
          <View style={[Styles.marginBottom16]}>
            <Text
              style={[
                Styles.poppinsMedium,
                Styles.fontSize14,
                Styles.lineHeight20,
                Styles.colorBlack,
                Styles.marginBottom8,
              ]}
            >
              Correspondence address details
            </Text>
            <TouchableOpacity
              activeOpacity={0.8}
              style={[Styles.rowCenter]}
              onPress={_handleSameAddress}
            >
              <Icon
                name={sameAsPermanentAddress == true ? 'selected' : 'unselected'}
                size={scaleWidth(20)}
                color={sameAsPermanentAddress == true ? COLORS.LAVENDER : COLORS.GRANITE_GRAY}
              />
              <Text
                style={[
                  Styles.poppinsRegular,
                  Styles.fontSize14,
                  Styles.lineHeight20,
                  Styles.colorGraniteGray,
                  Styles.marginLeft8,
                ]}
              >
                Same as permanent address
              </Text>
            </TouchableOpacity>
          </View>
        </ScrollView>
        <View style={[Styles.margin16]}>
          <PrimaryButton
            type={1}
            loading={false}
            isDisabled={false}
            card={false}
            label="Continue"
            onPress={_handleContinue}
          />
        </View>
      </View>
      {showCountryModal == true && (
        <DropDownModal
          show={showCountryModal}
          id={1}
          label="Please select occupation"
          data={COUNTRY.COUNTRY_DATA}
          type={1}
          selectedId={countryId}
          searchInput={false}
          loader={false}
          onSelection={_handleSelectItem}
          onClose={() => _handleClose(1)}
        />
      )}
    </SafeAreaView>
  );
};

export default AddAddress;
