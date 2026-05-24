/*
 *   File : update-address.tsx
 *   Author URI : https://evoqins.com
 *   Description : update-address screen
 *   Integrations : nil
 *   Version : v1.1
 */

import React, { useEffect, useRef, useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Keyboard,
  Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StackNavigationProp } from '@react-navigation/stack';
import { RouteProp, useNavigation } from '@react-navigation/native';

// manual import
import { COLORS, Styles } from '../../../Theme';
import { PrimaryButton } from '../../Component/Button';
import { Statusbar } from '../../Component/Statusbar';
import { CustomNavBar } from '../../Component/Header';
import { scaleWidth } from '../../../Helper/responsive';
import Icon from '../../../Assets/icon';
import { CustomTextInput } from '../../Component/FormElements';
import { KeyboardAvoidingView } from 'react-native';

// Define the parameter types for each screen in the stack
type RootStackParamList = {
  'verify-edit-otp': { type: number };
};

type NavigationType = StackNavigationProp<RootStackParamList>;

// Define the type for navigation props
type UpdateAddressRouteProp = RouteProp<any, any>; // Adjust according to your navigation setup

// Define the type for component props
type UpdateAddressRouteProps = {
  route: UpdateAddressRouteProp;
};

const UpdateAddress: React.FC<UpdateAddressRouteProps> = (props: UpdateAddressRouteProps) => {
  // useNavigation variables
  const navigation = useNavigation<NavigationType>();

  // useRef variables
  const pincodeRef = useRef<TextInput>(null);
  const cityRef = useRef<TextInput>(null);
  const stateRef = useRef<TextInput>(null);
  const countryRef = useRef<TextInput>(null);
  const localityRef = useRef<TextInput>(null);
  const flatRef = useRef<TextInput>(null);
  const landmarkRef = useRef<TextInput>(null);

  // useState variables
  const [type, setType] = useState<number | null>(null);
  const [pinCode, setPincode] = useState<string>('');
  const [pinCodeError, setPinCodeError] = useState<string>('');
  const [city, setCity] = useState<string>('');
  const [cityError, setCityError] = useState<string>('');
  const [state, setState] = useState<string>('');
  const [stateError, setStateError] = useState<string>('');
  const [country, setCountry] = useState<string>('');
  const [countryError, setCountryError] = useState<string>('');
  const [locality, setLocality] = useState<string>('');
  const [localityError, setLocalityError] = useState<string>('');
  const [flatNo, setFlatNo] = useState<string>('');
  const [landmark, setLandmark] = useState<string>('');
  const [setAsAlternativeAddress, setSetAsAlternativeAddress] = useState<boolean>(false);
  const [focusId, setFocusId] = useState<string>('');

  useEffect(() => {
    if (props.route.params?.type) {
      setType(props.route.params?.type);
    }
  }, [props.route.params?.type]);

  useEffect(() => {
    setPinCodeError('');
  }, [pinCode]);

  useEffect(() => {
    setCityError('');
  }, [city]);

  useEffect(() => {
    setStateError('');
  }, [state]);

  useEffect(() => {
    setCountryError('');
  }, [country]);

  useEffect(() => {
    setLocalityError('');
  }, [locality]);

  // Function - focus
  const _onFocusAnimation = (val: string) => {
    setFocusId(val);
  };

  // Function - handle blur
  const _onBlurAnimation = () => {
    setFocusId('');
  };

  // Function - handle set as alternative address
  const _handleAlternativeAddress = () => {
    setSetAsAlternativeAddress(!setAsAlternativeAddress);
  };

  // Function - validation function
  const _validation = () => {
    if (pinCode.length == 0) {
      setPinCodeError('Please enter pincode.');
      return false;
    } else if (!/^[0-9]+$/.test(pinCode)) {
      setPinCodeError('Pincode should contain only numbers');
      return false;
    } else if (city.length == 0) {
      setCityError('Please enter your city.');
      return false;
    } else if (!/^[A-Za-z\s]+$/.test(city)) {
      setCityError('City name should contain only characters');
      return false;
    } else if (state.length == 0) {
      setStateError('Please enter your state.');
      return false;
    } else if (!/^[A-Za-z\s]+$/.test(state)) {
      setStateError('State name should contain only characters');
      return false;
    } else if (country.length == 0) {
      setCountryError('Please enter your country.');
      return false;
    } else if (!/^[A-Za-z\s]+$/.test(country)) {
      setCountryError('Country name should contain only characters');
      return false;
    } else if (locality.length == 0) {
      setLocalityError('Please enter your locality.');
      return false;
    }
    return true;
  };

  // Function - handle get OTP
  const _handleGetOTP = () => {
    const valid = _validation();
    Keyboard.dismiss();
    if (valid == true) {
      navigation.navigate('verify-edit-otp', { type: 1 });
    }
  };

  return (
    <SafeAreaView style={[Styles.flexGrowOne, Styles.backgroundColorWhite]} edges={['top']}>
      <Statusbar type={1} />
      <KeyboardAvoidingView
        style={[Styles.flexOne]}
        keyboardVerticalOffset={-80}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <ScrollView
          keyboardShouldPersistTaps={'always'}
          bounces={false}
          overScrollMode="never"
          showsVerticalScrollIndicator={false}
          contentContainerStyle={[Styles.padding16, Styles.paddingBottom32]}
        >
          <CustomNavBar
            navigationEnabled={true}
            type={1}
            title={type == 1 ? 'Update permanent address' : 'Update communication address'}
          />
          <Text
            style={[
              Styles.marginTop8,
              Styles.poppinsRegular,
              Styles.fontSize14,
              Styles.lineHeight22,
              Styles.colorBlack,
              Styles.marginBottom24,
            ]}
          >
            Let’s get your new email set up — we’ll send you a verification link to confirm!
          </Text>
          <View style={[Styles.marginBottom16]}>
            <CustomTextInput
              id="pincode"
              type={2}
              label="Pincode"
              isMandatory={true}
              value={pinCode}
              inputRef={pincodeRef}
              error={pinCodeError}
              placeHolder="Add pincode"
              editable={true}
              focusId={focusId}
              keyboardType="number-pad"
              secureTextEntry={false}
              returnKeyType="next"
              autoCapitalize="none"
              autoFocus={false}
              onChangeText={(val) => setPincode(val)}
              onBlur={() => _onBlurAnimation()}
              onFocus={() => _onFocusAnimation('pincode')}
              autoCompleteType="none"
              onSubmitEditing={() => cityRef.current?.focus()}
            />
          </View>
          <View style={[Styles.marginBottom16]}>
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
              autoCapitalize="words"
              autoFocus={false}
              onChangeText={(val) => setCity(val)}
              onBlur={() => _onBlurAnimation()}
              onFocus={() => _onFocusAnimation('city')}
              autoCompleteType="none"
              onSubmitEditing={() => stateRef.current?.focus()}
            />
          </View>
          <View style={[Styles.marginBottom16]}>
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
              keyboardType="default"
              secureTextEntry={false}
              returnKeyType="next"
              autoCapitalize="words"
              autoFocus={false}
              onChangeText={(val) => setState(val)}
              onBlur={() => _onBlurAnimation()}
              onFocus={() => _onFocusAnimation('state')}
              autoCompleteType="none"
              onSubmitEditing={() => countryRef.current?.focus()}
            />
          </View>
          <View style={[Styles.marginBottom16]}>
            <CustomTextInput
              id="country"
              type={2}
              label="Country"
              isMandatory={true}
              value={country}
              inputRef={countryRef}
              error={countryError}
              placeHolder="Add country"
              editable={true}
              focusId={focusId}
              keyboardType="default"
              secureTextEntry={false}
              returnKeyType="next"
              autoCapitalize="words"
              autoFocus={false}
              onChangeText={(val) => setCountry(val)}
              onBlur={() => _onBlurAnimation()}
              onFocus={() => _onFocusAnimation('country')}
              autoCompleteType="none"
              onSubmitEditing={() => localityRef.current?.focus()}
            />
          </View>
          <View style={[Styles.marginBottom16]}>
            <CustomTextInput
              id="locality"
              type={2}
              label="Locality/Area/Street"
              isMandatory={true}
              value={locality}
              inputRef={localityRef}
              error={localityError}
              placeHolder="Add locality/Area/Street*"
              editable={true}
              focusId={focusId}
              keyboardType="default"
              secureTextEntry={false}
              returnKeyType="next"
              autoCapitalize="none"
              autoFocus={false}
              onChangeText={(val) => setLocality(val)}
              onBlur={() => _onBlurAnimation()}
              onFocus={() => _onFocusAnimation('locality')}
              autoCompleteType="none"
              onSubmitEditing={() => flatRef.current?.focus()}
            />
          </View>
          <View style={[Styles.marginBottom16]}>
            <CustomTextInput
              id="flat-no"
              type={2}
              label="Flat no/Building name"
              isMandatory={false}
              value={flatNo}
              inputRef={flatRef}
              error={''}
              placeHolder="Add flat no/Building name"
              editable={true}
              focusId={focusId}
              keyboardType="default"
              secureTextEntry={false}
              returnKeyType="next"
              autoCapitalize="none"
              autoFocus={false}
              onChangeText={(val) => setFlatNo(val)}
              onBlur={() => _onBlurAnimation()}
              onFocus={() => _onFocusAnimation('flat-no')}
              autoCompleteType="none"
              onSubmitEditing={() => landmarkRef.current?.focus()}
            />
          </View>
          <View style={[Styles.marginBottom16]}>
            <CustomTextInput
              id="landmark"
              type={2}
              label="Landmark"
              isMandatory={false}
              value={landmark}
              inputRef={landmarkRef}
              error={''}
              placeHolder="Add landmark"
              editable={true}
              focusId={focusId}
              keyboardType="default"
              secureTextEntry={false}
              returnKeyType="next"
              autoCapitalize="none"
              autoFocus={false}
              onChangeText={(val) => setLandmark(val)}
              onBlur={() => _onBlurAnimation()}
              onFocus={() => _onFocusAnimation('landmark')}
              autoCompleteType="none"
              onSubmitEditing={() => Keyboard.dismiss()}
            />
          </View>
          <TouchableOpacity
            activeOpacity={0.7}
            style={[Styles.rowCenter]}
            onPress={_handleAlternativeAddress}
          >
            <Icon
              name={setAsAlternativeAddress == true ? 'selected-radio' : 'unselected-radio'}
              color={setAsAlternativeAddress == true ? COLORS.PRIMARY : '#CAC9CB'}
              size={scaleWidth(20)}
              style={[Styles.marginRight8]}
            />
            <Text
              style={[
                Styles.poppinsRegular,
                Styles.fontSize12,
                Styles.lineHeight16,
                Styles.colorBlack,
              ]}
            >
              Also set this as my {type == 1 ? 'permanent' : 'communication'} address
            </Text>
          </TouchableOpacity>
          <View style={[Styles.marginTop24]}>
            <PrimaryButton
              type={1}
              loading={false}
              isDisabled={false}
              card={false}
              label="Get OTP"
              onPress={_handleGetOTP}
            />
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default UpdateAddress;
