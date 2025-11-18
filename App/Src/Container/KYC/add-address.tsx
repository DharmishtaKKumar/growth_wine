/* File : add-address.tsx
 * Description :add address screen
 * Author URI : https://evoqins.com
 * Integrations :NIL
 * Version : v1.1
 */
import React, { useEffect, useRef, useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, TextInput, Platform } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StackNavigationProp } from '@react-navigation/stack';
import { useIsFocused, useNavigation } from '@react-navigation/native';

// manual import
import { COLORS, Styles } from '../../../Theme';
import { PrimaryButton } from '../../Component/Button';
import { Statusbar } from '../../Component/Statusbar';
import { CustomNavBar } from '../../Component/Header';
import { scaleWidth } from '../../../Helper/responsive';
import Icon from '../../../Assets/icon';
import { CustomDropDown, CustomTextInput } from '../../Component/FormElements';
import { DropDownModal, SuccessModal } from '../../Component/Modal';
import { useSelector } from 'react-redux';
import { Service } from '../../../Service';
import Toast from 'react-native-toast-message';
import { KeyboardAvoidingView } from 'react-native';

// Define the parameter types for each screen in the stack
type RootStackParamList = {
  tabs: { invested: boolean };
};

type NavigationType = StackNavigationProp<RootStackParamList>;

const AddAddress: React.FC = () => {
  // useNavigation variable
  const navigation = useNavigation<NavigationType>();

  const GENERAL_DATA = useSelector((state: any) => state.Reducer.GENERAL_DATA);
  const SIGNUP_PROGRESS_DATA = useSelector((state: any) =>
    state.Reducer.SIGNUP_PROGRESS_DATA ? state.Reducer.SIGNUP_PROGRESS_DATA : null,
  );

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
  const [states, setStates] = useState<any>([]);
  const [cities, setCities] = useState<any>([]);
  const [correspondingCities, setCorrespondingCities] = useState<any>([]);
  const [focusId, setFocusId] = useState<string>('');
  const [successModal, setSuccessModal] = useState<boolean>(false);
  const [apiLoading, setApiLoading] = useState<boolean>(false);

  const isFocused = useIsFocused();

  useEffect(() => {
    if (SIGNUP_PROGRESS_DATA?.current_step > 4) {
      setAddressLineOne(SIGNUP_PROGRESS_DATA?.kyc_data?.address?.permanent_address?.line1);
      setAddressLineTwo(SIGNUP_PROGRESS_DATA?.kyc_data?.address?.permanent_address?.line2);
      setCountry(SIGNUP_PROGRESS_DATA?.kyc_data?.address?.permanent_address?.country_name);
      setCountryId(SIGNUP_PROGRESS_DATA?.kyc_data?.address?.permanent_address?.country_id);
      setStateId(SIGNUP_PROGRESS_DATA?.kyc_data?.address?.permanent_address?.state_id);
      setState(SIGNUP_PROGRESS_DATA?.kyc_data?.address?.permanent_address?.state_name);
      setCityId(SIGNUP_PROGRESS_DATA?.kyc_data?.address?.permanent_address?.city_id);
      setCity(SIGNUP_PROGRESS_DATA?.kyc_data?.address?.permanent_address?.city_name);
      setPinCode(SIGNUP_PROGRESS_DATA?.kyc_data?.address?.permanent_address?.pincode);
      setSameAsPermanentAddress(SIGNUP_PROGRESS_DATA?.kyc_data?.is_same_corresponding_address);
      setCorressAddressLineOne(
        SIGNUP_PROGRESS_DATA?.kyc_data?.address?.correspondence_address?.line1,
      );
      setCorressAddressLineTwo(
        SIGNUP_PROGRESS_DATA?.kyc_data?.address?.correspondence_address?.line2,
      );
      setCorressCountry(
        SIGNUP_PROGRESS_DATA?.kyc_data?.address?.correspondence_address?.country_name,
      );
      setCorressCountryId(
        SIGNUP_PROGRESS_DATA?.kyc_data?.address?.correspondence_address?.country_id,
      );
      setCorressStateId(SIGNUP_PROGRESS_DATA?.kyc_data?.address?.correspondence_address?.state_id);
      setCorressState(SIGNUP_PROGRESS_DATA?.kyc_data?.address?.correspondence_address?.state_name);
      setCorressCityId(SIGNUP_PROGRESS_DATA?.kyc_data?.address?.correspondence_address?.city_id);
      setCorressCity(SIGNUP_PROGRESS_DATA?.kyc_data?.address?.correspondence_address?.city_name);
      setCorressPinCode(SIGNUP_PROGRESS_DATA?.kyc_data?.address?.correspondence_address?.pincode);
    }
  }, [SIGNUP_PROGRESS_DATA]);

  useEffect(() => {
    _getStates();
  }, [isFocused]);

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
      _getCities(item?.id);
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
      _getCorrespondingCities(item?.id);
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
      // setSuccessModal(true);
      setApiLoading(true);
      _addAddress();
    }
  };

  // Function - handle start investing
  const _handleStartInvesting = () => {
    setSuccessModal(false);
    navigation.replace('DrawerScreen', {
      screen: 'Tabs',
      params: { screen: 'home' },
    });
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

  // API - Function
  async function _getStates() {
    const get = true;
    const api = 'general/states';
    const token = null;
    const params = null;
    try {
      const response = await Service(get, api, params, token);
      console.log(api, '==>', JSON.stringify(response), 'params ==>', JSON.stringify(params));

      if (response.status_code == 200) {
        setStates(response?.data);
      }
    } catch (err) {
      console.log('Something went wrong', err);
    }
  }

  // API - Function to get cities for permanent address
  async function _getCities(id: number) {
    const get = false;
    const api = 'general/cities';
    const token = null;
    const params = { state_id: id };

    try {
      setCities([]);
      setCity('');
      setCityId(null);

      const response = await Service(get, api, params, token);
      console.log(api, '==>', JSON.stringify(response), 'params ==>', JSON.stringify(params));

      if (response?.status_code === 200 && Array.isArray(response?.data)) {
        setCities(response.data);
      } else {
        setCities([]);
      }
    } catch (err) {
      console.log('Something went wrong', err);
    }
  }

  // API - Function to get cities for correspondence address
  async function _getCorrespondingCities(id: number) {
    const get = false;
    const api = 'general/cities';
    const token = null;
    const params = { state_id: id };

    try {
      setCorrespondingCities([]);
      setCorressCity('');
      setCorressCityId(null);

      const response = await Service(get, api, params, token);
      console.log(api, '==>', JSON.stringify(response), 'params ==>', JSON.stringify(params));

      if (response?.status_code === 200 && Array.isArray(response?.data)) {
        setCorrespondingCities(response.data);
      } else {
        setCorrespondingCities([]);
      }
    } catch (err) {
      console.log('Something went wrong', err);
    }
  }

  // API Function - add address
  async function _addAddress() {
    const get = false;
    const api = 'kyc/save-address';
    const token = null;
    const params = {
      permanent: {
        line1: addressLineOne,
        line2: addressLineTwo,
        state_id: stateId,
        state_name: state,
        city_id: cityId,
        city_name: city,
        country_id: countryId,
        country_name: country,
        pincode: pinCode,
      },
      correspondence: {
        line1: corressAddressLineOne,
        line2: corressAddressLineTwo,
        state_id: corressStateId,
        state_name: corressStateId,
        city_id: corressCityId,
        city_name: corressCity,
        country_id: corressCountryId,
        country_name: corressCountry,
        pincode: corressPinCode,
      },
      is_same_correspondence: sameAsPermanentAddress,
    };
    try {
      const response = await Service(get, api, params, token);
      console.log(api, '==>', JSON.stringify(response), 'params ==>', JSON.stringify(params));
      if (response.status_code == 200) {
        setSuccessModal(true);
      } else {
        Toast.show({ type: 'failure', text1: response?.message });
      }
      setApiLoading(false);
    } catch (err) {
      console.log('Something went wrong', err);
      setApiLoading(false);
    }
  }

  return (
    <SafeAreaView style={[Styles.flexGrowOne, Styles.backgroundColorWhite]} edges={['top']}>
      <Statusbar type={1} />
      <KeyboardAvoidingView
        style={[Styles.flexOne]}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <View style={[Styles.paddingHorizontal16, Styles.paddingTop8]}>
          <CustomNavBar navigationEnabled={true} type={1} title="Account Setup" />
        </View>

        <ScrollView
          keyboardShouldPersistTaps={'always'}
          bounces={false}
          overScrollMode="never"
          showsVerticalScrollIndicator={false}
          contentContainerStyle={[Styles.paddingHorizontal16, Styles.paddingBottom32]}
        >
          {/* <CustomNavBar navigationEnabled={true} type={1} title="Account Setup" /> */}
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
            loading={apiLoading}
            isDisabled={apiLoading}
            card={false}
            label="Continue"
            onPress={_handleContinue}
          />
        </View>
      </KeyboardAvoidingView>

      {/* country drop down modal */}
      {showCountryModal == true && (
        <DropDownModal
          show={showCountryModal}
          id={1}
          label="Please select country"
          data={GENERAL_DATA?.country_data}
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
          id={2}
          label="Please select state"
          data={states}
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
          id={3}
          label="Please select city"
          data={cities}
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
          id={4}
          label="Please select corresponding country"
          data={GENERAL_DATA?.country_data}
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
          id={5}
          label="Please select corresponding state"
          data={states}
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
          id={6}
          label="Please select corresponding city"
          data={correspondingCities}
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
          onClose={() => setSuccessModal(false)}
          onPress={_handleStartInvesting}
        />
      )}
    </SafeAreaView>
  );
};

export default AddAddress;
