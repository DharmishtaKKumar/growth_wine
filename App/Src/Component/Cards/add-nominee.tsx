/* File : edit-nominee.tsx
 * Description : Edit Nominee card component
 * Author URI : https://evoqins.com
 * Integrations : @react-native-clipboard/clipboard
 * Version : v1.1
 */

import React, { useState, useRef, useEffect } from 'react';
import { View, Text, TextInput, TouchableOpacity } from 'react-native';

// manual import
import { CustomTextInput, CustomDropDown, CustomDatePicker } from '../FormElements';
import { COLORS, Styles } from '../../../Theme';
import { DropDownModal } from '../Modal';
import { scaleWidth } from '../../../Helper/responsive';
import Icon from '../../../Assets/icon';
import { _formatDate, _getAge } from '../../../Helper/converter';

const NOMINEE_RELATION = [
  {
    id: 1,
    name: 'Wife',
  },
  {
    id: 2,
    name: 'Husband',
  },
  {
    id: 3,
    name: 'Son',
  },
  {
    id: 4,
    name: 'Daughter',
  },
  {
    id: 5,
    name: 'Father',
  },
  {
    id: 6,
    name: 'Mother',
  },
  {
    id: 7,
    name: 'Brother',
  },
  {
    id: 8,
    name: 'Sister',
  },
];

const ID_PROOF = [
  {
    id: 1,
    name: 'Aadhaar Card',
  },
  {
    id: 2,
    name: 'PAN Card',
  },
  {
    id: 3,
    name: 'Passport',
  },
  {
    id: 4,
    name: 'Voter ID',
  },
  {
    id: 5,
    name: 'Driving License',
  },
];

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

// Define nominee card props object data type
type NomineeCardProps = {
  step: number;
  relationData: any;
  guardianData: any;
  documentType: any;
  nominationInfo: any;
  countries: any;
  states: any;
  cities: any;
  countryCode: string;
  error: string;
  index: number;
  relationId: number | null;
  relation: string;
  guardianRelationId: number | null;
  guardianRelation: string;
  data: any;
  type: number;
  updatedData: (data: any, index: number) => void;
  onDropDownPress: (id: number) => void;
};

const AddNomineeCard: React.FC<NomineeCardProps> = (props: NomineeCardProps) => {
  // useRef variables
  const nomineeNameRef = useRef<TextInput>(null);
  const allocationRef = useRef<TextInput>(null);
  const nomineeIdentityNumberRef = useRef<TextInput>(null);
  const nomineePhoneRef = useRef<TextInput>(null);
  const nomineeEmailRef = useRef<TextInput>(null);
  const nomineeAddressLineOneRef = useRef<TextInput>(null);
  const nomineeStateRef = useRef<TextInput>(null);
  const nomineeCityRef = useRef<TextInput>(null);
  const nomineePincodeRef = useRef<TextInput>(null);

  // useState variables

  // nominee
  const [nomineeName, setNomineeName] = useState<string>('');
  const [nomineeNameError, setNomineeNameError] = useState<string>('');

  const [showRelationModal, setShowRelationModal] = useState<boolean>(false);
  const [relation, setRelation] = useState<string | null>(null);
  const [relationError, setRelationError] = useState<string>('');
  const [relationId, setRelationId] = useState<number | null>(null);

  const [dob, setDob] = useState<string>('');
  // const [maxDate, setMaxDate] = useState<any>(new Date());
  const [dobError, setDobError] = useState<string>('');

  const [allocation, setAllocation] = useState<number | null>(null);
  const [allocationError, setAllocationError] = useState<string>('');

  const [nomineeIdentityNumber, setNomineeIdentityNumber] = useState<string | null>(null);
  const [nomineeIdentityNumberError, setNomineeIdentityNumberError] = useState<string>('');

  const [showNomineeDocumentModal, setShowNomineeDocumentModal] = useState<boolean>(false);
  const [nomineeDocumentId, setNomineeDocumentId] = useState<number | null>(null);
  const [nomineeDocument, setNomineeDocument] = useState<string | null>(null);
  const [nomineeDocumentError, setNomineeDocumentError] = useState<string>('');

  const [nomineePhone, setNomineePhone] = useState<string | null>(null);
  const [NomineePhoneError, setNomineePhoneError] = useState<string>('');

  const [nomineeEmail, setNomineeEmail] = useState<string | null>(null);
  const [nomineeEmailError, setNomineeEmailError] = useState<string | null>('');

  const [nomineeAddressLineOne, setNomineeAddressLineOne] = useState<string | null>(null);
  const [nomineeAddressLineOneError, setNomineeAddressLineOneError] = useState<string>('');

  const [sameNomineeAddress, setSameNomineeAddress] = useState<boolean>(false);

  const [showNomineeCountryModal, setShowNomineeCountryModal] = useState<boolean>(false);
  const [nomineeCountryId, setNomineeCountryId] = useState<number | null>(null);
  const [nomineeCountry, setNomineeCountry] = useState<string | null>(null);
  const [nomineeCountryError, setNomineeCountryError] = useState<string>('');

  const [showNomineeStateModal, setShowNomineeStateModal] = useState<boolean>(false);
  const [nomineeStateId, setNomineeStateId] = useState<number | null>(null);
  const [nomineeState, setNomineeState] = useState<string | null>(null);
  const [nomineeStateError, setNomineeStateError] = useState<string>('');

  const [showNomineeCityModal, setShowNomineeCityModal] = useState<boolean>(false);
  const [nomineeCityId, setNomineeCityId] = useState<number | null>(null);
  const [nomineeCity, setNomineeCity] = useState<string | null>(null);
  const [nomineeCityError, setNomineeCityError] = useState<string>('');

  const [nomineePincode, setNomineePincode] = useState<number | null>(null);
  const [nomineePinCodeError, setNomineePinCodeError] = useState<string>('');

  const [focusId, setFocusId] = useState<string>('');

  // const [guardianSectionStatus, setGuardianSectionStatus] = useState<boolean>(false);

  // // guardian
  // const [guardianName, setGuardianName] = useState<string | null>(null);
  // const [guardianNameError, setGuardianNameError] = useState<string>('');

  // const [showGuardianRelationModal, setShowGuardianRelationModal] = useState<boolean>(false);
  // const [guardianRelation, setGuardianRelation] = useState<string | null>(null);
  // const [guardianRelationError, setGuardianRelationError] = useState<string>('');
  // const [guardianRelationId, setGuardianRelationId] = useState<number | null>(null);

  // const [guardianDob, setGuardianDob] = useState<string>('');
  // const [guardianMaxDate, setGuardianMaxDate] = useState<any>('');
  // const [guardianDobError, setGuardianDobError] = useState<string>('');

  // const [guardianIdentityNumber, setGuardianIdentityNumber] = useState<string | null>(null);
  // const [guardianIdentityNumberError, setGuardianIdentityNumberError] = useState('');

  // const [showGuardianDocument, setShowGuardianDocument] = useState<boolean>(false);
  // const [guardianDocumentId, setGuardianDocumentId] = useState<number | null>(null);
  // const [guardianDocument, setGuardianDocument] = useState<string | null>(null);
  // const [guardianDocumentError, setGuardianDocumentError] = useState<string>('');

  // const [guardianPhone, setGuardianPhone] = useState<number | null>(null);
  // const [guardianPhoneError, setGuardianPhoneError] = useState<string>('');

  // const [guardianEmail, setGuardianEmail] = useState<string | null>(null);
  // const [guardianEmailError, setGuardianEmailError] = useState<string | null>(null);

  // const [guardianAddress, setGuardianAddress] = useState<string | null>(null);
  // const [guardianAddressError, setGuardianAddressError] = useState<string | null>(null);

  // const [showGuardianCountryModal, setShowGuardianCountryModal] = useState<boolean>(false);
  // const [guardianCountryId, setGuardianCountryId] = useState<number | null>(null);
  // const [guardianCountry, setGuardianCountry] = useState<string | null>(null);
  // const [guardianCountryError, setGuardianCountryError] = useState<string>('');

  // const [showGuardianStateModal, setShowGuardianStateModal] = useState<boolean>(false);
  // const [guardianStateId, setGuardianStateId] = useState<number | null>(null);
  // const [guardianState, setGuardianState] = useState<string | null>(null);
  // const [guardianStateError, setGuardianStateError] = useState<string>('');

  // const [showGuardianCityModal, setShowGuardianCityModal] = useState<boolean>(false);
  // const [guardianCityId, setGuardianCityId] = useState<number | null>(null);
  // const [guardianCity, setGuardianCity] = useState<string | null>(null);
  // const [guardianCityError, setGuardianCityError] = useState<string>('');

  // const [guardianPincode, setGuardianPincode] = useState<number | null>(null);
  // const [guardianPinCodeError, setGuardianPinCodeError] = useState<string>('');

  // // const [visibility, setVisibilty] = useState<number>(props.nominationInfo[0]?.id);

  // const [countryCode, setCountryCode] = useState<string>();
  // const [nomineeError, setNomineeError] = useState<any>({});
  // const [cityList, setCityList] = useState<any>([]);

  // const [filteredCountries, setFilteredCountries] = useState([]);

  // reset errors
  useEffect(() => {
    setNomineeNameError('');
  }, [nomineeName]);

  useEffect(() => {
    setRelationError('');
  }, [relation]);

  useEffect(() => {
    setDobError('');
  }, [dob]);

  useEffect(() => {
    setAllocationError('');
  }, [allocation]);

  useEffect(() => {
    setNomineeIdentityNumberError('');
  }, [nomineeIdentityNumber]);

  useEffect(() => {
    setNomineeDocumentError('');
  }, [nomineeDocument]);

  useEffect(() => {
    setNomineePhoneError('');
  }, [nomineePhone]);

  useEffect(() => {
    setNomineeEmailError('');
  }, [nomineeEmail]);

  useEffect(() => {
    setNomineeAddressLineOneError('');
  }, [nomineeAddressLineOne]);

  useEffect(() => {
    setNomineeCountryError('');
  }, [nomineeCountry]);

  useEffect(() => {
    setNomineeStateError('');
  }, [nomineeState]);

  useEffect(() => {
    setNomineeCityError('');
  }, [nomineeCity]);

  useEffect(() => {
    setNomineePinCodeError('');
  }, [nomineePincode]);

  // Function - focus
  const _onFocusAnimation = (val: string) => {
    setFocusId(val);
  };

  // Function - handle blur
  const _onBlurAnimation = () => {
    setFocusId('');
  };

  const _handleDropDown = (id: number) => {
    if (id == 1) {
      setShowRelationModal(true);
    } else if (id == 2) {
      setShowNomineeDocumentModal(true);
    } else if (id == 3) {
      setShowNomineeCountryModal(true);
    } else if (id == 4) {
      setShowNomineeStateModal(true);
    } else if (id == 5) {
      setShowNomineeCityModal(true);
    }
  };

  const _handleClose = (id: number) => {
    if (id == 1) {
      setShowRelationModal(false);
    } else if (id == 2) {
      setShowNomineeDocumentModal(false);
    } else if (id == 3) {
      setShowNomineeCountryModal(false);
    } else if (id == 4) {
      setShowNomineeStateModal(false);
    } else if (id == 5) {
      setShowNomineeCityModal(false);
    }
  };

  const _handleSelectItem = (item: any, id: number) => {
    if (id == 1) {
      setRelation(item.name);
      setRelationId(item.id);
      setShowRelationModal(false);
    } else if (id == 2) {
      setNomineeDocument(item.name);
      setNomineeDocumentId(item.id);
      setShowNomineeDocumentModal(false);
    } else if (id == 3) {
      setNomineeCountry(item.name);
      setNomineeCountryId(item.id);
      setShowNomineeCountryModal(false);
    } else if (id == 4) {
      setNomineeState(item.name);
      setNomineeStateId(item.id);
      setShowNomineeStateModal(false);
    } else if (id == 5) {
      setNomineeCity(item.name);
      setNomineeCityId(item.id);
      setShowNomineeCityModal(false);
    }
  };

  // Function - handle same address
  const _handleSameAddress = () => {
    setSameNomineeAddress(!sameNomineeAddress);
  };

  return (
    <View>
      <View style={[Styles.flexOne]}>
        {props.step == 1 ? (
          <View>
            <View style={[Styles.marginBottom16]}>
              <CustomTextInput
                id={'nominee-name'}
                type={2}
                label="Nominee Name"
                value={nomineeName}
                inputRef={nomineeNameRef}
                error={nomineeNameError}
                placeHolder="Enter nominee name"
                isMandatory={true}
                editable={true}
                focusId={focusId}
                secureTextEntry={false}
                returnKeyType="done"
                keyboardType="default"
                autoCapitalize="characters"
                autoFocus={false}
                onChangeText={(val) => setNomineeName(val)}
                onBlur={() => _onBlurAnimation()}
                onFocus={() => _onFocusAnimation('nominee-name')}
                autoCompleteType="none"
                onSubmitEditing={() => nomineeNameRef.current?.focus()}
              />
            </View>

            <View style={[Styles.marginBottom16]}>
              <CustomDropDown
                type={2}
                label={'How are you related to the nominee?'}
                placeHolder={'Nominee relation'}
                isMandatory={true}
                loader={false}
                isDisabled={false}
                data={relation}
                error={relationError}
                onPress={() => _handleDropDown(1)}
              />
            </View>

            <View style={[Styles.marginBottom16]}>
              <CustomDatePicker
                label="Date of birth"
                type={2}
                isMandatory={true}
                error={dobError}
                value={dob}
                maxDate={new Date()}
                onConfirm={(val) => setDob(val)}
              />
            </View>

            <View style={[Styles.marginBottom16]}>
              <CustomTextInput
                id={'allocation'}
                type={2}
                label="Allocation Percentage"
                value={allocation}
                inputRef={allocationRef}
                error={allocationError}
                placeHolder="Add Percentage"
                isMandatory={true}
                editable={true}
                focusId={focusId}
                secureTextEntry={false}
                returnKeyType="done"
                keyboardType="number-pad"
                maxLength={3}
                autoCapitalize="none"
                autoFocus={false}
                onChangeText={(val) => setAllocation(val)}
                onBlur={() => _onBlurAnimation()}
                onFocus={() => _onFocusAnimation('allocation')}
                autoCompleteType="none"
                onSubmitEditing={() => allocationRef.current?.focus()}
              />
            </View>
          </View>
        ) : props.step == 2 ? (
          <View>
            <View style={[Styles.marginBottom16]}>
              <CustomTextInput
                id={'nominee-id-number'}
                type={2}
                label="Enter ID number(Aadhaar, PAN etc)"
                value={nomineeIdentityNumber}
                inputRef={nomineeIdentityNumberRef}
                error={nomineeIdentityNumberError}
                placeHolder="Enter ID number here"
                isMandatory={true}
                editable={true}
                focusId={focusId}
                secureTextEntry={false}
                returnKeyType="done"
                keyboardType="default"
                autoCapitalize="none"
                autoFocus={false}
                onChangeText={(val) => setNomineeIdentityNumber(val)}
                onBlur={() => _onBlurAnimation()}
                onFocus={() => _onFocusAnimation('nominee-id-number')}
                autoCompleteType="none"
                onSubmitEditing={() => nomineeIdentityNumberRef.current?.focus()}
              />
            </View>

            <View style={[Styles.marginBottom16]}>
              <CustomDropDown
                type={2}
                label={'Add ID proof'}
                placeHolder={'Select ID proof'}
                isMandatory={true}
                loader={false}
                isDisabled={false}
                data={nomineeDocument}
                error={nomineeDocumentError}
                onPress={() => _handleDropDown(2)}
              />
            </View>

            <View style={[Styles.marginBottom16]}>
              <CustomTextInput
                id={'nominee-phone'}
                type={2}
                label="Nominee contact number"
                value={nomineePhone}
                inputRef={nomineePhoneRef}
                error={NomineePhoneError}
                placeHolder="Enter mobile number"
                isMandatory={true}
                editable={true}
                focusId={focusId}
                secureTextEntry={false}
                returnKeyType="next"
                maxLength={10}
                keyboardType="number-pad"
                autoCapitalize="none"
                autoFocus={false}
                onChangeText={(val) => setNomineePhone(val)}
                onBlur={() => _onBlurAnimation()}
                onFocus={() => _onFocusAnimation('nominee-phone')}
                autoCompleteType="none"
                onSubmitEditing={() => nomineeEmailRef.current?.focus()}
              />
            </View>

            <View style={[Styles.marginBottom16]}>
              <CustomTextInput
                id={'nominee-email'}
                type={2}
                label="Nominee contact number"
                value={nomineeEmail}
                inputRef={nomineeEmailRef}
                error={nomineeEmailError}
                placeHolder="Enter mobile number"
                isMandatory={true}
                editable={true}
                focusId={focusId}
                secureTextEntry={false}
                returnKeyType="done"
                keyboardType="email"
                autoCapitalize="none"
                autoFocus={false}
                onChangeText={(val) => setNomineeEmail(val)}
                onBlur={() => _onBlurAnimation()}
                onFocus={() => _onFocusAnimation('nominee-email')}
                autoCompleteType="none"
                onSubmitEditing={() => nomineeEmailRef.current?.focus()}
              />
            </View>
          </View>
        ) : (
          <View>
            <View style={[Styles.marginBottom16]}>
              <CustomTextInput
                id={'nominee-address-one'}
                type={2}
                label="Address line 1"
                value={nomineeAddressLineOne}
                inputRef={nomineeAddressLineOneRef}
                error={nomineeAddressLineOneError}
                placeHolder="Enter address here"
                isMandatory={true}
                editable={true}
                focusId={focusId}
                secureTextEntry={false}
                returnKeyType="done"
                keyboardType="default"
                autoCapitalize="sentences"
                autoFocus={false}
                onChangeText={(val) => setNomineeAddressLineOne(val)}
                onBlur={() => _onBlurAnimation()}
                onFocus={() => _onFocusAnimation('nominee-address-one')}
                autoCompleteType="none"
                onSubmitEditing={() => nomineeAddressLineOneRef.current?.focus()}
              />
              <TouchableOpacity
                activeOpacity={0.8}
                style={[Styles.rowCenter, Styles.marginTop6]}
                onPress={_handleSameAddress}
              >
                <Icon
                  name={sameNomineeAddress == true ? 'selected' : 'unselected'}
                  size={scaleWidth(20)}
                  color={sameNomineeAddress == true ? COLORS.LAVENDER : COLORS.BLACK}
                />
                <Text
                  style={[
                    Styles.poppinsRegular,
                    Styles.fontSize14,
                    Styles.lineHeight20,
                    Styles.colorGraniteGray,
                    Styles.marginLeft4,
                  ]}
                >
                  Nominee has same address as yours
                </Text>
              </TouchableOpacity>
            </View>

            <View style={[Styles.flexOne, Styles.rowSpaceCenter, Styles.marginBottom16]}>
              <View style={[Styles.flexOne, Styles.marginRight16]}>
                <CustomDropDown
                  type={2}
                  label={'Country'}
                  placeHolder={'Select country'}
                  isMandatory={true}
                  loader={false}
                  isDisabled={false}
                  data={nomineeCountry}
                  error={nomineeCountryError}
                  onPress={() => _handleDropDown(3)}
                />
              </View>
              <View style={[Styles.flexOne]}>
                {nomineeCountry != 'India' ? (
                  <CustomTextInput
                    id={'nominee-state'}
                    type={2}
                    label="State"
                    value={nomineeState}
                    inputRef={nomineeStateRef}
                    error={nomineeStateError}
                    placeHolder="Enter state here"
                    isMandatory={true}
                    editable={true}
                    focusId={focusId}
                    secureTextEntry={false}
                    returnKeyType="done"
                    keyboardType="default"
                    autoCapitalize="sentences"
                    autoFocus={false}
                    onChangeText={(val) => setNomineeState(val)}
                    onBlur={() => _onBlurAnimation()}
                    onFocus={() => _onFocusAnimation('nominee-state')}
                    autoCompleteType="none"
                    onSubmitEditing={() => nomineeStateRef.current?.focus()}
                  />
                ) : (
                  <CustomDropDown
                    type={2}
                    label={'State'}
                    placeHolder={'Select state'}
                    isMandatory={true}
                    loader={false}
                    isDisabled={!(nomineeCountry?.length > 0)}
                    data={nomineeState}
                    error={nomineeStateError}
                    onPress={() => _handleDropDown(4)}
                  />
                )}
              </View>
            </View>

            <View style={[Styles.flexOne, Styles.rowSpaceCenter, Styles.marginBottom16]}>
              <View style={[Styles.flexOne, Styles.marginRight16]}>
                {nomineeCountry != 'India' ? (
                  <CustomTextInput
                    id={'nominee-city'}
                    type={2}
                    label="City"
                    value={nomineeCity}
                    inputRef={nomineeCityRef}
                    error={nomineeCityError}
                    placeHolder="Enter city here"
                    isMandatory={true}
                    editable={true}
                    focusId={focusId}
                    secureTextEntry={false}
                    returnKeyType="done"
                    keyboardType="default"
                    autoCapitalize="sentences"
                    autoFocus={false}
                    onChangeText={(val) => setNomineeCity(val)}
                    onBlur={() => _onBlurAnimation()}
                    onFocus={() => _onFocusAnimation('nominee-city')}
                    autoCompleteType="none"
                    onSubmitEditing={() => nomineeCityRef.current?.focus()}
                  />
                ) : (
                  <CustomDropDown
                    type={2}
                    label={'City'}
                    placeHolder={'Select city'}
                    isMandatory={true}
                    loader={false}
                    isDisabled={!(nomineeState?.length > 0)}
                    data={nomineeCity}
                    error={nomineeCityError}
                    onPress={() => _handleDropDown(5)}
                  />
                )}
              </View>
              <View style={[Styles.flexOne]}>
                <CustomTextInput
                  id={'nominee-pincode'}
                  type={2}
                  label="Pin code"
                  value={nomineePincode}
                  inputRef={nomineePincodeRef}
                  error={nomineePinCodeError}
                  placeHolder="Enter code here"
                  isMandatory={true}
                  editable={true}
                  focusId={focusId}
                  secureTextEntry={false}
                  returnKeyType="done"
                  keyboardType="number-pad"
                  autoCapitalize="none"
                  maxLength={10}
                  autoFocus={false}
                  onChangeText={(val) => setNomineePincode(val)}
                  onBlur={() => _onBlurAnimation()}
                  onFocus={() => _onFocusAnimation('nominee-pincode')}
                  autoCompleteType="none"
                  onSubmitEditing={() => nomineePincodeRef.current?.focus()}
                />
              </View>
            </View>
          </View>
        )}
      </View>

      {/* nominee relation modal */}
      {showRelationModal == true && (
        <DropDownModal
          show={showRelationModal}
          id={1}
          label="Please select nominee relation"
          data={NOMINEE_RELATION}
          type={1}
          selectedId={relationId}
          searchInput={false}
          loader={false}
          onSelection={(item: any) => _handleSelectItem(item, 1)}
          onClose={() => _handleClose(1)}
        />
      )}

      {/* nominee id proof */}
      {showNomineeDocumentModal == true && (
        <DropDownModal
          show={showNomineeDocumentModal}
          id={1}
          label="Please select ID proof"
          data={ID_PROOF}
          type={1}
          selectedId={nomineeDocumentId}
          searchInput={false}
          loader={false}
          onSelection={(item: any) => _handleSelectItem(item, 2)}
          onClose={() => _handleClose(2)}
        />
      )}

      {/* nominee country */}
      {showNomineeCountryModal == true && (
        <DropDownModal
          show={showNomineeCountryModal}
          id={1}
          label="Please select country"
          data={COUNTRIES}
          type={1}
          selectedId={nomineeCountryId}
          searchInput={false}
          loader={false}
          onSelection={(item: any) => _handleSelectItem(item, 3)}
          onClose={() => _handleClose(3)}
        />
      )}

      {/* nominee state */}
      {showNomineeStateModal == true && (
        <DropDownModal
          show={showNomineeStateModal}
          id={1}
          label="Please select state"
          data={STATES}
          type={1}
          selectedId={nomineeStateId}
          searchInput={false}
          loader={false}
          onSelection={(item: any) => _handleSelectItem(item, 4)}
          onClose={() => _handleClose(4)}
        />
      )}

      {/* nominee city */}
      {showNomineeCityModal == true && (
        <DropDownModal
          show={showNomineeCityModal}
          id={1}
          label="Please select city"
          data={CITIES}
          type={1}
          selectedId={nomineeCityId}
          searchInput={false}
          loader={false}
          onSelection={(item: any) => _handleSelectItem(item, 5)}
          onClose={() => _handleClose(5)}
        />
      )}
    </View>
  );
};

export default AddNomineeCard;
