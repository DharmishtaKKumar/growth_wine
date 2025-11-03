/* File : add-nominee-details.tsx
 * Description :add nominee details screen
 * Author URI : https://evoqins.com
 * Integrations :NIL
 * Version : v1.1
 */
import React, { useEffect, useRef, useState } from 'react';
// import { useSelector } from 'react-redux';
import { View, Text, ScrollView, TouchableOpacity, BackHandler, Keyboard } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StackNavigationProp } from '@react-navigation/stack';
import { useNavigation } from '@react-navigation/native';

// manual import
import { COLORS, Styles } from '../../../Theme';
import { PrimaryButton } from '../../Component/Button';
import Icon from '../../../Assets/icon';
import { scaleWidth } from '../../../Helper/responsive';
import { TextInput } from 'react-native';
import { CustomDatePicker, CustomDropDown, CustomTextInput } from '../../Component/FormElements';
import { DropDownModal } from '../../Component/Modal';

// Define the parameter types for each screen in the stack
type RootStackParamList = {
  'kyc-summary': { step: number };
};

type NavigationType = StackNavigationProp<RootStackParamList>;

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

// const EMPTY_NOMINEE = [
//   {
//     nominee_id: null,
//     nominee_name: null,
//     nominee_relation: null,
//     relation: null,
//     nominee_dob: null,
//     dob_str: null,
//     allocation: 100,
//     identity_proof_type: null,
//     identity_proof_type_text: null,
//     identity_proof_number: null,
//     nominee_address: {
//       address_line_1: null,
//       state_id: null,
//       state_name: null,
//       city_id: null,
//       city: null,
//       pincode: null,
//       country_id: null,
//       country: null,
//     },
//     contact_detail: {
//       email: null,
//       country_code: null,
//       phone_number: null,
//     },
//     guardian_name: null,
//     guardian_dob: null,
//     guardian_relationship_id: null,
//     guardian_relationship: null,
//     guardian_id_proof_type: null,
//     guardian_id_proof_type_text: null,
//     guardian_id_proof_number: null,
//     guardian_contact_detail: {
//       email: null,
//       country_code: null,
//       phone_number: null,
//     },
//     guardian_address: {
//       address_line_1: null,
//       state_id: null,
//       state_name: null,
//       city_id: null,
//       city: null,
//       pincode: null,
//       country_id: null,
//       country: null,
//     },
//   },
// ];

const AddNomineeDetails: React.FC = () => {
  // useNavigation variable
  const navigation = useNavigation<NavigationType>();

  // useSelector variable
  // const GENERAL_DATA = useSelector((state: any) => state.Reducer.GENERAL_DATA);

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
  const [step, setStep] = useState<number>(1);
  const [nomineeData, setNomineeData] = useState<any>([]);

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
  const [nomineeEmailError, setNomineeEmailError] = useState<string>('');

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

  // back handler
  useEffect(() => {
    const backHandler = BackHandler.addEventListener('hardwareBackPress', _handleBack);
    return () => backHandler.remove();
  }, [step]);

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

  useEffect(() => {
    console.log('Updated nomineeData:', nomineeData);
  }, [nomineeData]);

  // update nominee data
  const _updateNomineeData = () => {
    const data = {
      nominee_id: null,
      name: nomineeName,
      relation_id: relationId,
      relation: relation,
      dob: dob,
      dob_str: null,
      allocation: Number(allocation),
      identity_proof_type: nomineeDocumentId,
      identity_proof_type_text: nomineeDocument,
      identity_proof_number: nomineeIdentityNumber,
      same_as_your_address: sameNomineeAddress,
      nominee_address: {
        address_line1: nomineeAddressLineOne,
        state_id: nomineeStateId,
        state_name: nomineeState,
        city_id: nomineeCityId,
        city: nomineeCity,
        pincode: nomineePincode,
        country_id: nomineeCountryId,
        country: nomineeCountry,
      },
      contact_detail: {
        email: nomineeEmail,
        phone_number: nomineePhone,
      },
    };
    setNomineeData([data]);
    console.log('nominee data updated ::::', JSON.stringify(data));
  };

  // Function - handle next
  const _handleNext = () => {
    const valid = _validation();

    if (valid) {
      _updateNomineeData();

      if (step < 3) {
        const new_step = step + 1;
        setStep(new_step);
        console.log('nominee data::', nomineeData);
      } else {
        navigation.replace('kyc-summary', { step: 4 });
      }
    }
  };

  // Function - handle back
  const _handleBack = () => {
    if (step > 1) {
      setStep(step - 1);
      return true;
    } else {
      navigation.goBack();
      return true;
    }
  };

  // Function - focus
  const _onFocusAnimation = (val: string) => {
    setFocusId(val);
  };

  // Function - handle blur
  const _onBlurAnimation = () => {
    setFocusId('');
  };

  // Function - handle drop down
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

  // Function - handle close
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

  // Function - handle select item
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

  // Function - validation
  const _validation = () => {
    const phone_regex = /^[6-9]{1}[0-9]{9}$/;
    const email_regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (step == 1) {
      if (nomineeName == null || nomineeName.length == 0) {
        setNomineeNameError('Please enter nominee name.');
        return false;
      } else if (!/^[A-Za-z\s]+$/.test(nomineeName)) {
        setNomineeNameError('Name should contain only letters and spaces.');
        return false;
      } else if (relation == null || relation.length == 0) {
        setRelationError('Please select nominee relation');
        return false;
      } else if (dob == null || dob.length == 0) {
        setDobError('Please enter date of birth.');
        return false;
      } else if (allocation == null) {
        setAllocationError('Please enter allocation.');
        return false;
      }
    } else if (step == 2) {
      if (nomineeIdentityNumber == null || nomineeIdentityNumber.length == 0) {
        setNomineeIdentityNumberError('Please enter ID number.');
        return false;
      } else if (/[^A-Za-z0-9]/.test(nomineeIdentityNumber)) {
        setNomineeIdentityNumberError('ID number should not contain spaces or special characters.');
        return false;
      } else if (nomineeDocument == null || nomineeDocument.length == 0) {
        setNomineeDocumentError('Please add nominee ID proof.');
        return false;
      } else if (nomineePhone == null || nomineePhone.length == 0) {
        setNomineePhoneError('Please enter nominee contact number.');
        return false;
      } else if (!phone_regex.test(nomineePhone)) {
        setNomineePhoneError('Invalid phone number.');
        return false;
      } else if (nomineeEmail == null || nomineeEmail.length == 0) {
        setNomineeEmailError('Please enter nominee email ID.');
        return false;
      } else if (!email_regex.test(nomineeEmail)) {
        setNomineeEmailError('Invalid nominee email ID.');
        return false;
      }
    } else {
      if (nomineeAddressLineOne == null || nomineeAddressLineOne.length == 0) {
        setNomineeAddressLineOneError('Please enter nominee address.');
        return false;
      } else if (nomineeCountry == null || nomineeCountry.length == 0) {
        setNomineeCountryError('Please enter country.');
        return false;
      } else if (nomineeState == null || nomineeState.length == 0) {
        setNomineeStateError('Please enter nominee state.');
        return false;
      } else if (nomineeCity == null || nomineeCity.length == 0) {
        setNomineeCityError('Please enter nominee city.');
        return false;
      } else if (nomineePincode == null) {
        setNomineePinCodeError('Please enter nominee pin code.');
        return false;
      }
    }
    return true;
  };

  return (
    <SafeAreaView style={[Styles.flexGrowOne]} edges={[]}>
      <View style={[Styles.backgroundColorModal, Styles.flexOne, Styles.justifyFlexEnd]}>
        <View
          style={[
            Styles.FullWidth,
            Styles.backgroundColorWhite,
            Styles.borderTopLeftRadius24,
            Styles.borderTopRightRadius24,
            Styles.padding16,
            Styles.paddingTop24,
            { maxHeight: '65%' },
          ]}
        >
          <Text
            style={[
              Styles.poppinsMedium,
              Styles.fontSize16,
              Styles.lineHeight20,
              Styles.colorBlack,
              Styles.marginRight6,
            ]}
          >
            Nominee details
          </Text>
          <Text
            style={[
              Styles.poppinsRegular,
              Styles.fontSize14,
              Styles.lineHeight20,
              Styles.colorGraniteGray,
              Styles.marginBottom16,
              Styles.marginTop4,
            ]}
          >
            {step == 1
              ? 'Step 1/3'
              : step == 2
              ? 'Requires nominee proof & contact. Step 2/3'
              : 'Requires nominee address. Step 3/3'}
          </Text>
          <ScrollView
            keyboardShouldPersistTaps={'always'}
            bounces={false}
            overScrollMode="never"
            showsVerticalScrollIndicator={false}
            contentContainerStyle={[Styles.paddingBottom16]}
          >
            {step == 1 ? (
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
                    autoCapitalize="words"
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
                    disabled={false}
                    maxDate={new Date()}
                    onConfirm={(val: any) => setDob(val)}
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
                    onChangeText={(val: any) => setAllocation(val)}
                    onBlur={() => _onBlurAnimation()}
                    onFocus={() => _onFocusAnimation('allocation')}
                    autoCompleteType="none"
                    onSubmitEditing={() => Keyboard.dismiss()}
                  />
                </View>
              </View>
            ) : step == 2 ? (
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
                    returnKeyType="done"
                    maxLength={10}
                    keyboardType="number-pad"
                    autoCapitalize="none"
                    autoFocus={false}
                    onChangeText={(val) => setNomineePhone(val)}
                    onBlur={() => _onBlurAnimation()}
                    onFocus={() => _onFocusAnimation('nominee-phone')}
                    autoCompleteType="none"
                    onSubmitEditing={() => nomineePhoneRef.current?.focus()}
                  />
                </View>

                <View style={[Styles.marginBottom16]}>
                  <CustomTextInput
                    id={'nominee-email'}
                    type={2}
                    label="Nominee email"
                    value={nomineeEmail}
                    inputRef={nomineeEmailRef}
                    error={nomineeEmailError}
                    placeHolder="Enter email"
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

                <View style={[Styles.flexOne, Styles.rowSpace, Styles.marginBottom16]}>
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

                <View style={[Styles.flexOne, Styles.rowSpace, Styles.marginBottom16]}>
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
                      onChangeText={(val: any) => setNomineePincode(val)}
                      onBlur={() => _onBlurAnimation()}
                      onFocus={() => _onFocusAnimation('nominee-pincode')}
                      autoCompleteType="none"
                      onSubmitEditing={() => nomineePincodeRef.current?.focus()}
                    />
                  </View>
                </View>
              </View>
            )}
          </ScrollView>
          <View>
            <PrimaryButton
              type={1}
              loading={false}
              isDisabled={false}
              card={false}
              label="Next"
              onPress={_handleNext}
            />
          </View>
        </View>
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
    </SafeAreaView>
  );
};

export default AddNomineeDetails;
