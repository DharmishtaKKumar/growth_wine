/* File : add-address.tsx
 * Description :add address screen
 * Author URI : https://evoqins.com
 * Integrations :NIL
 * Version : v1.1
 */
import React, { useEffect, useRef, useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, TextInput } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StackNavigationProp } from '@react-navigation/stack';
import { useNavigation } from '@react-navigation/native';

// manual import
import { COLORS, Styles } from '../../../Theme';
import { PrimaryButton } from '../../Component/Button';
import { Statusbar } from '../../Component/StatusBar';
import { CustomNavBar } from '../../Component/Header';
import { scaleWidth } from '../../../Helper/responsive';
import Icon from '../../../Assets/icon';
import { CustomDropDown, CustomTextInput } from '../../Component/FormElements';
import { DropDownModal, SuccessModal } from '../../Component/Modal';

// Define the parameter types for each screen in the stack
type RootStackParamList = {
  tabs: { invested: boolean };
};

type NavigationType = StackNavigationProp<RootStackParamList>;

const COUNTRIES = [
  {
    id: 1,
    name: 'United States',
  },
  {
    id: 2,
    name: 'United Kingdom',
  },
  {
    id: 3,
    name: 'India',
  },
  {
    id: 4,
    name: 'Germany',
  },
  {
    id: 5,
    name: 'France',
  },
  {
    id: 6,
    name: 'Canada',
  },
  {
    id: 7,
    name: 'Australia',
  },
  {
    id: 8,
    name: 'China',
  },
  {
    id: 9,
    name: 'Japan',
  },
  {
    id: 10,
    name: 'Brazil',
  },
];

const STATES = [
  {
    id: 1,
    name: 'Andhra Pradesh',
  },
  {
    id: 2,
    name: 'Arunachal Pradesh',
  },
  {
    id: 3,
    name: 'Assam',
  },
  {
    id: 4,
    name: 'Bihar',
  },
  {
    id: 5,
    name: 'Chhattisgarh',
  },
  {
    id: 6,
    name: 'Goa',
  },
  {
    id: 7,
    name: 'Gujarat',
  },
  {
    id: 8,
    name: 'Haryana',
  },
  {
    id: 9,
    name: 'Himachal Pradesh',
  },
  {
    id: 10,
    name: 'Jharkhand',
  },
  {
    id: 11,
    name: 'Karnataka',
  },
  {
    id: 12,
    name: 'Kerala',
  },
  {
    id: 13,
    name: 'Madhya Pradesh',
  },
  {
    id: 14,
    name: 'Maharashtra',
  },
  {
    id: 15,
    name: 'Manipur',
  },
  {
    id: 16,
    name: 'Meghalaya',
  },
  {
    id: 17,
    name: 'Mizoram',
  },
  {
    id: 18,
    name: 'Nagaland',
  },
  {
    id: 19,
    name: 'Odisha',
  },
  {
    id: 20,
    name: 'Punjab',
  },
  {
    id: 21,
    name: 'Rajasthan',
  },
  {
    id: 22,
    name: 'Sikkim',
  },
  {
    id: 23,
    name: 'Tamil Nadu',
  },
  {
    id: 24,
    name: 'Telangana',
  },
  {
    id: 25,
    name: 'Tripura',
  },
  {
    id: 26,
    name: 'Uttar Pradesh',
  },
  {
    id: 27,
    name: 'Uttarakhand',
  },
  {
    id: 28,
    name: 'West Bengal',
  },
];

const CITIES = [
  {
    id: 1,
    name: 'Bengaluru',
  },
  {
    id: 2,
    name: 'Mysuru',
  },
  {
    id: 3,
    name: 'Mangaluru',
  },
  {
    id: 4,
    name: 'Hubballi',
  },
  {
    id: 5,
    name: 'Dharwad',
  },
  {
    id: 6,
    name: 'Belagavi',
  },
  {
    id: 7,
    name: 'Ballari',
  },
  {
    id: 8,
    name: 'Tumakuru',
  },
  {
    id: 9,
    name: 'Shivamogga',
  },
  {
    id: 10,
    name: 'Davangere',
  },
  {
    id: 11,
    name: 'Hassan',
  },
  {
    id: 12,
    name: 'Bagalkot',
  },
  {
    id: 13,
    name: 'Bidar',
  },
  {
    id: 14,
    name: 'Chikkamagaluru',
  },
  {
    id: 15,
    name: 'Raichur',
  },
  {
    id: 16,
    name: 'Gadag',
  },
  {
    id: 17,
    name: 'Kolar',
  },
  {
    id: 18,
    name: 'Vijayapura',
  },
  {
    id: 19,
    name: 'Karwar',
  },
  {
    id: 20,
    name: 'Chitradurga',
  },
];

const AddAddress: React.FC = () => {
  // useNavigation variable
  const navigation = useNavigation<NavigationType>();

  // useRef variables
  const addressLineOneRef = useRef<TextInput>(null);
  const addressLineTwoRef = useRef<TextInput>(null);
  const stateRef = useRef<TextInput>(null);
  const cityRef = useRef<TextInput>(null);
  const pinCodeRef = useRef<TextInput>(null);

  const corressAddressLineOneRef = useRef<TextInput>(null);
  const corressAddressLineTwoRef = useRef<TextInput>(null);
  const corressStateRef = useRef<TextInput>(null);
  const corressCityRef = useRef<TextInput>(null);
  const corressPinCodeRef = useRef<TextInput>(null);

  // useState variables

  // permanent address
  const [addressLineOne, setAddressLineOne] = useState<string>('');
  const [addressLineOneError, setAddressLineOneError] = useState<string>('');
  const [addressLineTwo, setAddressLineTwo] = useState<string>('');
  const [addressLineTwoError, setAddressLineTwoError] = useState<string>('');
  const [showCountryModal, setShowCountryModal] = useState<boolean>(false);
  const [country, setCountry] = useState<string | null>(null);
  const [countryId, setCountryId] = useState<number | null>(null);
  const [countryError, setCountryError] = useState<string>('');
  const [showStateModal, setShowStateModal] = useState<boolean>(false);
  const [state, setState] = useState<string>('');
  const [stateId, setStateId] = useState<number | null>(null);
  const [stateError, setStateError] = useState<string>('');
  const [showCityModal, setShowCityModal] = useState<boolean>(false);
  const [city, setCity] = useState<string>('');
  const [cityId, setCityId] = useState<number | null>(null);
  const [cityError, setCityError] = useState<string>('');
  const [pinCode, setPinCode] = useState<string | null>(null);
  const [pinCodeError, setPinCodeError] = useState<string>('');

  // correspondence address
  const [corressAddressLineOne, setCorressAddressLineOne] = useState<string>('');
  const [corressAddressLineOneError, setCorressAddressLineOneError] = useState<string>('');
  const [corressAddressLineTwo, setCorressAddressLineTwo] = useState<string>('');
  const [corressAddressLineTwoError, setCorressAddressLineTwoError] = useState<string>('');
  const [showCorressCountryModal, setShowCorressCountryModal] = useState<boolean>(false);
  const [corressCountry, setCorressCountry] = useState<string>('');
  const [corressCountryId, setCorressCountryId] = useState<number | null>(null);
  const [corressCountryError, setCorressCountryError] = useState<string>('');
  const [showCorressStateModal, setShowCorressStateModal] = useState<boolean>(false);
  const [corressState, setCorressState] = useState<string>('');
  const [corressStateId, setCorressStateId] = useState<number | null>(null);
  const [corressStateError, setCorressStateError] = useState<string>('');
  const [showCorressCityModal, setShowCorressCityModal] = useState<boolean>(false);
  const [corressCity, setCorressCity] = useState<string>('');
  const [corressCityId, setCorressCityId] = useState<number | null>(null);
  const [corressCityError, setCorressCityError] = useState<string>('');
  const [corressPinCode, setCorressPinCode] = useState<string | null>(null);
  const [corressPinCodeError, setCorressPinCodeError] = useState<string>('');

  const [sameAsPermanentAddress, setSameAsPermanentAddress] = useState<boolean>(false);
  const [focusId, setFocusId] = useState<string>('');

  const [successModal, setSuccessModal] = useState<boolean>(false);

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

  useEffect(() => {
    setCorressAddressLineOneError('');
  }, [corressAddressLineOne]);

  useEffect(() => {
    setCorressAddressLineTwoError('');
  }, [corressAddressLineTwo]);

  useEffect(() => {
    setCorressCountryError('');
  }, [corressCountry]);

  useEffect(() => {
    setCorressStateError('');
  }, [corressState]);

  useEffect(() => {
    setCorressCityError('');
  }, [corressCity]);

  useEffect(() => {
    setCorressPinCodeError('');
  }, [corressPinCode]);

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
    } else if (id == 2) {
      setShowStateModal(true);
    } else if (id == 3) {
      setShowCityModal(true);
    } else if (id == 4) {
      setShowCorressCountryModal(true);
    } else if (id == 5) {
      setShowCorressStateModal(true);
    } else {
      setShowCorressCityModal(true);
    }
  };

  // Function - handle dropdown
  const _handleClose = (id: number) => {
    if (id == 1) {
      setShowCountryModal(false);
    } else if (id == 2) {
      setShowStateModal(false);
    } else if (id == 3) {
      setShowCityModal(false);
    } else if (id == 4) {
      setShowCorressCountryModal(false);
    } else if (id == 5) {
      setShowCorressStateModal(false);
    } else {
      setShowCorressCityModal(false);
    }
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
    } else if (id == 2) {
      setState(item.name);
      setStateId(item.id);
      setShowStateModal(false);
    } else if (id == 3) {
      setCity(item.name);
      setCityId(item.id);
      setShowCityModal(false);
    } else if (id == 4) {
      setCorressCountry(item.name);
      setCorressCountryId(item.id);
      setShowCorressCountryModal(false);
    } else if (id == 5) {
      setCorressState(item.name);
      setCorressStateId(item.id);
      setShowCorressStateModal(false);
    } else {
      setCorressCity(item.name);
      setCorressCityId(item.id);
      setShowCorressCityModal(false);
    }
  };

  // Function - handle continue
  const _handleContinue = () => {
    const valid = _validation();
    if (valid == true) {
      setSuccessModal(true);
    }
  };

  // Function - handle start investing
  const _handleStartInvesting = () => {
    setSuccessModal(false);
    navigation.replace('tabs', { invested: true });
  };

  // Function - validation
  const _validation = () => {
    if (!addressLineOne || addressLineOne.length === 0) {
      setAddressLineOneError('Please enter address.');
      return false;
    } else if (!addressLineTwo || addressLineTwo.length === 0) {
      setAddressLineTwoError('Please enter address.');
      return false;
    } else if (!country || country.length === 0) {
      setCountryError('Please select country.');
      return false;
    } else if (!state || state.length === 0) {
      setStateError('Please enter state.');
      return false;
    } else if (!city || city.length === 0) {
      setCityError('Please enter city.');
      return false;
    } else if (!pinCode || pinCode.length === 0) {
      setPinCodeError('Please enter pin code.');
      return false;
    } else if (!/^[0-9]+$/.test(pinCode)) {
      setPinCodeError('Pin code should contain only numbers.');
      return false;
    }

    if (!sameAsPermanentAddress) {
      if (!corressAddressLineOne || corressAddressLineOne.length === 0) {
        setCorressAddressLineOneError('Please enter address.');
        return false;
      } else if (!corressAddressLineTwo || corressAddressLineTwo.length === 0) {
        setCorressAddressLineTwoError('Please enter address.');
        return false;
      } else if (!corressCountry || corressCountry.length === 0) {
        setCorressCountryError('Please select country.');
        return false;
      } else if (!corressState || corressState.length === 0) {
        setCorressStateError('Please enter state.');
        return false;
      } else if (!corressCity || corressCity.length === 0) {
        setCorressCityError('Please enter city.');
        return false;
      } else if (!corressPinCode || corressPinCode.length === 0) {
        setCorressPinCodeError('Please enter pin code.');
        return false;
      } else if (!/^[0-9]+$/.test(corressPinCode)) {
        setCorressPinCodeError('Pin code should contain only numbers.');
        return false;
      }
    }

    return true;
  };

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
              keyboardType="default"
              secureTextEntry={false}
              returnKeyType="next"
              autoCapitalize="none"
              autoFocus={false}
              onChangeText={(val) => setAddressLineOne(val)}
              onBlur={() => _onBlurAnimation()}
              onFocus={() => _onFocusAnimation('address-one')}
              autoCompleteType="none"
              onSubmitEditing={() => addressLineTwoRef.current?.focus()}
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
              returnKeyType="done"
              keyboardType="default"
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
              isMandatory={true}
              loader={false}
              isDisabled={false}
              data={country}
              error={countryError}
              onPress={() => _handleDropDown(1)}
            />
          </View>

          {country == 'India' || country == null ? (
            <View style={[Styles.flexOne, Styles.rowSpace, Styles.marginBottom16]}>
              <View style={[Styles.flexOne, Styles.marginRight16]}>
                <CustomDropDown
                  type={2}
                  label={'State'}
                  placeHolder={'Select state'}
                  isMandatory={true}
                  loader={false}
                  isDisabled={country == null}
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
                  isMandatory={true}
                  loader={false}
                  isDisabled={state.length == 0}
                  data={city}
                  error={cityError}
                  onPress={() => _handleDropDown(3)}
                />
              </View>
            </View>
          ) : (
            <View style={[Styles.flexOne, Styles.rowSpace, Styles.marginBottom16]}>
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
                  keyboardType="default"
                  autoCapitalize="words"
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
                  keyboardType="default"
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
          )}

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
              onChangeText={(val: any) => setPinCode(val)}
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
          {sameAsPermanentAddress == false && (
            <>
              <View style={[Styles.marginBottom16]}>
                <CustomTextInput
                  id="corress-address-one"
                  type={2}
                  label="Address line 1"
                  isMandatory={true}
                  value={corressAddressLineOne}
                  inputRef={corressAddressLineOneRef}
                  error={corressAddressLineOneError}
                  placeHolder="Add address"
                  editable={true}
                  focusId={focusId}
                  keyboardType="default"
                  secureTextEntry={false}
                  returnKeyType="next"
                  autoCapitalize="none"
                  autoFocus={false}
                  onChangeText={(val) => setCorressAddressLineOne(val)}
                  onBlur={() => _onBlurAnimation()}
                  onFocus={() => _onFocusAnimation('corress-address-one')}
                  autoCompleteType="none"
                  onSubmitEditing={() => corressAddressLineOneRef.current?.focus()}
                />
              </View>
              <View style={[Styles.marginBottom16]}>
                <CustomTextInput
                  id="corress-address-two"
                  type={2}
                  label="Address line 2"
                  isMandatory={true}
                  value={corressAddressLineTwo}
                  inputRef={corressAddressLineTwoRef}
                  error={corressAddressLineTwoError}
                  placeHolder="Add address"
                  editable={true}
                  focusId={focusId}
                  secureTextEntry={false}
                  returnKeyType="done"
                  keyboardType="default"
                  autoCapitalize="none"
                  autoFocus={false}
                  onChangeText={(val) => setCorressAddressLineTwo(val)}
                  onBlur={() => _onBlurAnimation()}
                  onFocus={() => _onFocusAnimation('corress-address-two')}
                  autoCompleteType="none"
                  onSubmitEditing={() => corressAddressLineTwoRef.current?.focus()}
                />
              </View>
              <View style={[Styles.marginBottom16]}>
                <CustomDropDown
                  type={2}
                  label={'Country'}
                  placeHolder={'Select country'}
                  isMandatory={true}
                  loader={false}
                  isDisabled={false}
                  data={corressCountry}
                  error={corressCountryError}
                  onPress={() => _handleDropDown(4)}
                />
              </View>

              {corressCountry == 'India' || corressCountry == null ? (
                <View style={[Styles.flexOne, Styles.rowSpace, Styles.marginBottom16]}>
                  <View style={[Styles.flexOne, Styles.marginRight16]}>
                    <CustomDropDown
                      type={2}
                      label={'State'}
                      placeHolder={'Select state'}
                      isMandatory={true}
                      loader={false}
                      isDisabled={corressCountry == null}
                      data={corressState}
                      error={corressStateError}
                      onPress={() => _handleDropDown(5)}
                    />
                  </View>
                  <View style={[Styles.flexOne]}>
                    <CustomDropDown
                      type={2}
                      label={'City'}
                      placeHolder={'Select city'}
                      isMandatory={true}
                      loader={false}
                      isDisabled={corressState.length == 0}
                      data={corressCity}
                      error={corressCityError}
                      onPress={() => _handleDropDown(6)}
                    />
                  </View>
                </View>
              ) : (
                <View style={[Styles.flexOne, Styles.rowSpace, Styles.marginBottom16]}>
                  <View style={[Styles.flexOne, Styles.marginRight16]}>
                    <CustomTextInput
                      id="corress-state"
                      type={2}
                      label="State"
                      isMandatory={true}
                      value={corressState}
                      inputRef={corressStateRef}
                      error={corressStateError}
                      placeHolder="Add state"
                      editable={true}
                      focusId={focusId}
                      secureTextEntry={false}
                      returnKeyType="next"
                      keyboardType="default"
                      autoCapitalize="words"
                      autoFocus={false}
                      onChangeText={(val) => setCorressState(val)}
                      onBlur={() => _onBlurAnimation()}
                      onFocus={() => _onFocusAnimation('corress-state')}
                      autoCompleteType="none"
                      onSubmitEditing={() => corressStateRef.current?.focus()}
                    />
                  </View>
                  <View style={[Styles.flexOne]}>
                    <CustomTextInput
                      id="corress-city"
                      type={2}
                      label="City"
                      isMandatory={true}
                      value={corressCity}
                      inputRef={corressCityRef}
                      error={corressCityError}
                      placeHolder="Add city"
                      editable={true}
                      focusId={focusId}
                      keyboardType="default"
                      secureTextEntry={false}
                      returnKeyType="next"
                      autoCapitalize="none"
                      autoFocus={false}
                      onChangeText={(val) => setCorressCity(val)}
                      onBlur={() => _onBlurAnimation()}
                      onFocus={() => _onFocusAnimation('corress-city')}
                      autoCompleteType="none"
                      onSubmitEditing={() => corressCityRef.current?.focus()}
                    />
                  </View>
                </View>
              )}

              <View style={[Styles.marginBottom16]}>
                <CustomTextInput
                  id="corress-pincode"
                  type={2}
                  label="Add Pin code"
                  isMandatory={true}
                  value={corressPinCode}
                  inputRef={corressPinCodeRef}
                  error={corressPinCodeError}
                  placeHolder="Enter pin code"
                  editable={true}
                  focusId={focusId}
                  keyboardType="numeric"
                  secureTextEntry={false}
                  returnKeyType="done"
                  autoCapitalize="none"
                  autoFocus={false}
                  onChangeText={(val: any) => setCorressPinCode(val)}
                  onBlur={() => _onBlurAnimation()}
                  onFocus={() => _onFocusAnimation('corress-pincode')}
                  autoCompleteType="none"
                  onSubmitEditing={() => corressPinCodeRef.current?.focus()}
                />
              </View>
            </>
          )}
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

      {/* country drop down modal */}
      {showCountryModal == true && (
        <DropDownModal
          show={showCountryModal}
          id={1}
          label="Please select occupation"
          data={COUNTRIES}
          type={1}
          selectedId={countryId}
          searchInput={false}
          loader={false}
          onSelection={(item: any) => _handleSelectItem(item, 1)}
          onClose={() => _handleClose(1)}
        />
      )}

      {/* state drop down modal */}
      {showStateModal == true && (
        <DropDownModal
          show={showStateModal}
          id={1}
          label="Please select occupation"
          data={STATES}
          type={1}
          selectedId={stateId}
          searchInput={false}
          loader={false}
          onSelection={(item: any) => _handleSelectItem(item, 2)}
          onClose={() => _handleClose(2)}
        />
      )}

      {/* city drop down modal */}
      {showCityModal == true && (
        <DropDownModal
          show={showCityModal}
          id={1}
          label="Please select occupation"
          data={CITIES}
          type={1}
          selectedId={cityId}
          searchInput={false}
          loader={false}
          onSelection={(item: any) => _handleSelectItem(item, 3)}
          onClose={() => _handleClose(3)}
        />
      )}

      {/* corresponding country drop down modal */}
      {showCorressCountryModal == true && (
        <DropDownModal
          show={showCorressCountryModal}
          id={1}
          label="Please select occupation"
          data={COUNTRIES}
          type={1}
          selectedId={corressCountryId}
          searchInput={false}
          loader={false}
          onSelection={(item: any) => _handleSelectItem(item, 4)}
          onClose={() => _handleClose(4)}
        />
      )}

      {/* corresponding state drop down modal */}
      {showCorressStateModal == true && (
        <DropDownModal
          show={showCorressStateModal}
          id={1}
          label="Please select occupation"
          data={STATES}
          type={1}
          selectedId={corressStateId}
          searchInput={false}
          loader={false}
          onSelection={(item: any) => _handleSelectItem(item, 5)}
          onClose={() => _handleClose(5)}
        />
      )}

      {/* corresponding city drop down modal */}
      {showCorressCityModal == true && (
        <DropDownModal
          show={showCorressCityModal}
          id={1}
          label="Please select occupation"
          data={CITIES}
          type={1}
          selectedId={corressCityId}
          searchInput={false}
          loader={false}
          onSelection={(item: any) => _handleSelectItem(item, 6)}
          onClose={() => _handleClose(6)}
        />
      )}
      {successModal == true && (
        <SuccessModal
          show={successModal}
          content={'Account created'}
          message={
            'Your investment account has been successfully created and verified. you are now ready to start investing'
          }
          label="Start Investing"
          onClose={_handleStartInvesting}
          onPress={_handleStartInvesting}
        />
      )}
    </SafeAreaView>
  );
};

export default AddAddress;
