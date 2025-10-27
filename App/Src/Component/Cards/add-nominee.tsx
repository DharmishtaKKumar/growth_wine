/* File : edit-nominee.tsx
 * Description : Edit Nominee card component
 * Author URI : https://evoqins.com
 * Integrations : @react-native-clipboard/clipboard
 * Version : v1.1
 */

import React, { useState, useRef, useEffect } from 'react';
import { View, Text, TextInput } from 'react-native';

// manual import
import { CustomTextInput, CustomDropDown, CustomDatePicker } from '../FormElements';
import { Styles } from '../../../Theme';
import { DropDownModal } from '../Modal';
import { _formatDate, _getAge } from '../../../Helper/converter';
import { Service } from '../../../Service';

// Define nominee card props object data type
type NomineeCardProps = {
  relationData: any;
  guardianData: any;
  documentType: any;
  nominationInfo: any;
  countries: any;
  states: any;
  countryCode: string;
  error: any;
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

  const [showNomineeCountryModal, setShowNomineeCountryModal] = useState<boolean>(false);
  const [nomineeCountryId, setNomineeCountryId] = useState<number | null>(null);
  const [nomineeCountry, setNomineeCountry] = useState<string | null>(null);
  const [nomineeCountryError, setNomineeCountryError] = useState<string>('');

  const [showNomineeStateModal, setShowNomineeStateModal] = useState<boolean>(false);
  const [nomineeStateId, setNomineeStateId] = useState<number | null>(null);
  const [nomineeState, setNomineeState] = useState<string | null>(null);
  const [nomineeStateError, setNomineeStateError] = useState<string>('');

  const [cities, setCities] = useState<any>([]);
  const [showNomineeCityModal, setShowNomineeCityModal] = useState<boolean>(false);
  const [nomineeCityId, setNomineeCityId] = useState<number | null>(null);
  const [nomineeCity, setNomineeCity] = useState<string | null>(null);
  const [nomineeCityError, setNomineeCityError] = useState<string>('');

  const [nomineePincode, setNomineePincode] = useState<number | null>(null);
  const [nomineePinCodeError, setNomineePinCodeError] = useState<string>('');

  const [focusId, setFocusId] = useState<string>('');

  const [nomineeErrors, setNomineeErrors] = useState<any>({});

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

  useEffect(() => {
    console.log('updated data nominee ::=> ', props.data);
    if (props.data != undefined) {
      const data = props.data;
      setNomineeName(data.nominee_name ? data.nominee_name : null);
      setRelation(data.relation ? data.relation : null);
      setRelationId(data.nominee_relation ? data.nominee_relation : null);
      setDob(data.nominee_dob ? data.nominee_dob : null);
      setAllocation(data.allocation ? data.allocation.toString() : null);
      setNomineeIdentityNumber(data?.identity_proof_number ? data?.identity_proof_number : null);
      setNomineeDocument(data?.identity_proof_type_text ? data?.identity_proof_type_text : null);
      setNomineeDocumentId(data?.identity_proof_type ? data?.identity_proof_type : null);
      setNomineePhone(
        data?.contact_detail?.phone_number ? data?.contact_detail?.phone_number : null,
      );
      setNomineeEmail(data.contact_detail?.email ? data.contact_detail?.email : null);
      setNomineeAddressLineOne(
        data.nominee_address?.address_line_1 ? data.nominee_address?.address_line_1 : null,
      );
      setNomineeCountry(data.nominee_address?.country ? data.nominee_address?.country : null);
      setNomineeCountryId(
        data.nominee_address?.country_id ? data.nominee_address?.country_id : null,
      );
      setNomineeState(data.nominee_address?.state_name ? data.nominee_address?.state_name : null);
      setNomineeStateId(data.nominee_address?.state_id ? data.nominee_address?.state_id : null);
      if (data.nominee_address?.state_id != null) {
        // _getCityList(data.nominee_address.state_id);
      }
      setNomineeCity(data.nominee_address?.city ? data.nominee_address?.city : null);
      setNomineeCityId(data.nominee_address?.city_id ? data.nominee_address?.city_id : null);
      setNomineePincode(data.nominee_address?.pincode ? data.nominee_address?.pincode : null);

      // setGuardianName(data.guardian_name ? data.guardian_name : null);
      // setGuardianRelation(data.guardian_relationship ? data.guardian_relationship : null);
      // setGuardianRelationId(data.guardian_relationship_id ? data.guardian_relationship_id : null);
      // setGuardianDob(data.guardian_dob ? data.guardian_dob : null);
      // setGuardianIdentityNumber(data.guardian_id_proof_number ? data.guardian_id_proof_number : null);
      // setGuardianDocument(data.guardian_id_proof_type_text ? data.guardian_id_proof_type_text : null);
      // setGuardianDocumentId(data.guardian_id_proof_type ? data.guardian_id_proof_type : null);
      // setGuardianPhone(data.guardian_contact_detail?.phone_number ? data.guardian_contact_detail?.phone_number : null);
      // setGuardianEmail(data.guardian_contact_detail?.email ? data.guardian_contact_detail?.email : null);
      // setGuardianAddress(data.guardian_address?.address_line_1 ? data.guardian_address?.address_line_1 : null);
      // setGuardianCountry(data.guardian_address?.country ? data.guardian_address?.country : null);
      // setGuardianCountryId(data.guardian_address?.country_id ? data.guardian_address?.country_id : null);
      // setGuardianState(data.guardian_address?.state_name ? data.guardian_address?.state_name : null);
      // setGuardianStateId(data.guardian_address?.state_id ? data.guardian_address?.state_id : null);
      // if (data.guardian_address?.state_id != null) {
      //     _getCityList(data.guardian_address?.state_id);
      // }
      // setGuardianCity(data.guardian_address?.city ? data.guardian_address?.city : null);
      // setGuardianCityId(data.guardian_address?.city_id ? data.guardian_address?.city_id : null);
      // setGuardianPincode(data.guardian_address?.pincode ? data.guardian_address?.pincode : null);
    }
  }, [props.data]);

  // reset errors
  useEffect(() => {
    setNomineeNameError('');
    if (nomineeName != null) {
      _updateNomineeData();
    }
  }, [nomineeName]);

  useEffect(() => {
    setRelationError('');
    if (relation != null) {
      _updateNomineeData();
    }
  }, [relation]);

  useEffect(() => {
    setDobError('');
    if (dob != null) {
      _updateNomineeData();
    }
  }, [dob]);

  useEffect(() => {
    setAllocationError('');
    if (allocation != null) {
      _updateNomineeData();
    }
  }, [allocation]);

  useEffect(() => {
    setNomineeIdentityNumberError('');
    if (nomineeIdentityNumber != null) {
      _updateNomineeData();
    }
  }, [nomineeIdentityNumber]);

  useEffect(() => {
    setNomineeDocumentError('');
    if (nomineeDocument != null) {
      _updateNomineeData();
    }
  }, [nomineeDocument]);

  useEffect(() => {
    setNomineePhoneError('');
    if (nomineePhone != null) {
      _updateNomineeData();
    }
  }, [nomineePhone]);

  useEffect(() => {
    setNomineeEmailError('');
    if (nomineeEmail != null) {
      _updateNomineeData();
    }
  }, [nomineeEmail]);

  useEffect(() => {
    setNomineeAddressLineOneError('');
    if (nomineeAddressLineOne != null) {
      _updateNomineeData();
    }
  }, [nomineeAddressLineOne]);

  useEffect(() => {
    setNomineeCountryError('');
    if (nomineeCountry != null) {
      _updateNomineeData();
    }
  }, [nomineeCountry]);

  useEffect(() => {
    setNomineeStateError('');
    if (nomineeState != null) {
      _updateNomineeData();
    }
  }, [nomineeState]);

  useEffect(() => {
    setNomineeCityError('');
    if (nomineeCity != null) {
      _updateNomineeData();
    }
  }, [nomineeCity]);

  useEffect(() => {
    setNomineePinCodeError('');
    if (nomineePincode != null) {
      _updateNomineeData();
    }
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
      setRelation(item?.name);
      setRelationId(item?.id);
      setShowRelationModal(false);
    } else if (id == 2) {
      setNomineeDocument(item?.name);
      setNomineeDocumentId(item?.id);
      setShowNomineeDocumentModal(false);
    } else if (id == 3) {
      setNomineeCountry(item?.name);
      setNomineeCountryId(item?.id);
      setShowNomineeCountryModal(false);
    } else if (id == 4) {
      setNomineeState(item?.name);
      setNomineeStateId(item?.id);
      setShowNomineeStateModal(false);
      _getCities(item?.id);
    } else if (id == 5) {
      setNomineeCity(item?.name);
      setNomineeCityId(item?.id);
      setShowNomineeCityModal(false);
    }
  };

  // set error message
  useEffect(() => {
    const error_message_index = props.error.findIndex((item: any) => item.index == props.index);
    if (error_message_index != -1) {
      setNomineeErrors(props.error[error_message_index]);
    } else {
      setNomineeErrors({});
    }
  }, [props.error]);

  // setting error message in error variables
  useEffect(() => {
    if (Object.keys(nomineeErrors).length == 0) {
      setNomineeNameError('');
    } else if (nomineeErrors != undefined) {
      const current_nominee = props.index == nomineeErrors.index;

      if (current_nominee && nomineeErrors.name) {
        setNomineeNameError(nomineeErrors.name);
        nomineeNameRef.current.focus();
      }
      if (current_nominee && nomineeErrors.relation) {
        setRelationError(nomineeErrors.relation);
      }
      if (current_nominee && nomineeErrors.dateOfBirth) {
        setDobError(nomineeErrors.dateOfBirth);
      }
      if (current_nominee && nomineeErrors.allocation) {
        setAllocationError(nomineeErrors.allocation);
        allocationRef.current.focus();
      }
      if (current_nominee && nomineeErrors.nomineeIdentityDocumentNumber) {
        setNomineeIdentityNumberError(nomineeErrors.nomineeIdentityDocumentNumber);
        nomineeIdentityNumberRef.current.focus();
      }
      if (current_nominee && nomineeErrors.nomineeIdentityDocumentId) {
        setNomineeDocumentError(nomineeErrors.nomineeIdentityDocumentId);
      }
      if (current_nominee && nomineeErrors.nomineePhoneNumber) {
        setNomineePhoneError(nomineeErrors.nomineePhoneNumber);
        nomineePhoneRef.current.focus();
      }
      if (current_nominee && nomineeErrors.nomineeEmail) {
        setNomineeEmailError(nomineeErrors.nomineeEmail);
        nomineeEmailRef.current.focus();
      }
      if (current_nominee && nomineeErrors.nomineeAddressLineOne) {
        setNomineeAddressLineOneError(nomineeErrors.nomineeAddressLineOne);
        nomineeAddressLineOneRef.current?.focus();
      }
      if (current_nominee && nomineeErrors.selectedNomineeCountryId) {
        setNomineeCountryError(nomineeErrors.selectedNomineeCountryId);
      }
      if (current_nominee && nomineeErrors.nomineeState) {
        setNomineeStateError(nomineeErrors.nomineeState);
        nomineeStateRef.current?.focus();
      }
      if (current_nominee && nomineeErrors.nomineeCity) {
        setNomineeCityError(nomineeErrors.nomineeCity);
        nomineeCityRef.current?.focus();
      }
      if (current_nominee && nomineeErrors.nomineeAddressPin) {
        setNomineePinCodeError(nomineeErrors.nomineeAddressPin);
        nomineePincodeRef.current.focus();
      }
      // if (current_nominee && nomineeErrors.guardianName) {
      //     setGuardianNameError(nomineeErrors.guardianName);
      //     if (guardianNameRef.current) {
      //         guardianNameRef.current.focus();
      //     }
      // }
      // if (current_nominee && nomineeErrors.guardianRelation) {
      //     setGuardianRelationError(nomineeErrors.guardianRelation);
      // }
      // if (current_nominee && nomineeErrors.guardianDob) {
      //     setGuardianDobError(nomineeErrors.guardianDob);
      // }
      // if (current_nominee && nomineeErrors.identityDocumentNumber) {
      //     setGuardianIdentityNumberError(nomineeErrors.identityDocumentNumber);
      //     guardianIdentityNumberRef?.current.focus();
      // }
      // if (current_nominee && nomineeErrors.identityDocumentId) {
      //     setGuardianDocumentError(nomineeErrors.identityDocumentId);
      // }
      // if (current_nominee && nomineeErrors.phoneNumber) {
      //     setGuardianPhoneError(nomineeErrors.phoneNumber);
      //     guardianPhoneRef.current?.focus();
      // }
      // if (current_nominee && nomineeErrors.email) {
      //     setGuardianEmailError(nomineeErrors.email);
      //     guardianEmailRef.current?.focus();
      // }
      // if (current_nominee && nomineeErrors.addressLineOne) {
      //     setGuardianAddressError(nomineeErrors.addressLineOne);
      //     guardianAddressRef.current?.focus();
      // }
      // if (current_nominee && nomineeErrors.selectedCountryId) {
      //     setGuardianCountryError(nomineeErrors.selectedCountryId);
      // }
      // if (current_nominee && nomineeErrors.state) {
      //     setGuardianStateError(nomineeErrors.state);
      //     guardianStateRef.current?.focus();
      // }
      // if (current_nominee && nomineeErrors.city) {
      //     setGuardianCityError(nomineeErrors.city);
      //     guardianCityRef.current?.focus();
      // }
      // if (current_nominee && nomineeErrors.addressPin) {
      //     setGuardianPinCodeError(nomineeErrors.addressPin);
      //     guardianPincodeRef.current?.focus();
      // }
    }
  }, [nomineeErrors]);

  //update data
  const _updateNomineeData = () => {
    const data = {
      nominee_id: null,
      nominee_name: nomineeName,
      nominee_relation: relationId,
      relation: relation,
      nominee_dob: dob,
      dob_str: null,
      allocation: props.type == 1 ? 100 : Number(allocation),
      // guardian_name: guardianName,
      // guardian_relationship_id: guardianRelationId,
      // guardian_relationship: guardianRelation,
      // guardian_id_proof_type: guardianDocumentId,
      // guardian_id_proof_type_text: guardianDocument,
      // guardian_id_proof_number: guardianIdentityNumber,
      // guardian_address: {
      //   address_line_1: guardianAddress,
      //   state_id: guardianStateId,
      //   state_name: guardianState,
      //   city_id: guardianCityId,
      //   city: guardianCity,
      //   pincode: guardianPincode,
      //   country_id: guardianCountryId,
      //   country: guardianCountry,
      // },
      // guardian_contact_detail: {
      //   email: guardianEmail,
      //   country_code: guardianSectionStatus == true ? countryCode : null,
      //   phone_number: guardianPhone,
      // },
      identity_proof_type: nomineeDocumentId,
      identity_proof_type_text: nomineeDocument,
      identity_proof_number: nomineeIdentityNumber,
      nominee_address: {
        address_line_1: nomineeAddressLineOne,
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
        // country_code: guardianSectionStatus == false ? countryCode : null,
        phone_number: nomineePhone,
      },
    };
    props.updatedData(data, props.index);
    console.log('nominee data updated ::::', data);
  };

  // API Function - get cities
  async function _getCities(id: number) {
    const get = false;
    const api = 'general/cities';
    const token = null;
    const params = {
      state_id: id,
    };
    try {
      const response = await Service(get, api, params, token);
      console.log(api, '==>', JSON.stringify(response), 'params ==>', JSON.stringify(params));
      if (response.status_code == 200) {
        setCities(response?.data);
      }
    } catch (err) {
      console.log('Something went wrong', err);
    }
  }

  return (
    <View>
      <View style={[Styles.flexOne]}>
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
              onSubmitEditing={() => allocationRef.current?.focus()}
            />
          </View>
        </View>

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

        <View>
          <Text
            style={[
              Styles.poppinsMedium,
              Styles.colorBlack,
              Styles.fontSize16,
              Styles.lineHeight20,
              Styles.marginTop8,
              Styles.marginBottom16,
            ]}
          >
            Nominee address details
          </Text>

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
          </View>

          <View style={[Styles.marginBottom16]}>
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

          <View style={[Styles.marginBottom16]}>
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

          <View style={[Styles.marginBottom16]}>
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

          <View style={[Styles.marginBottom16]}>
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

      {/* nominee relation modal */}
      {showRelationModal == true && (
        <DropDownModal
          show={showRelationModal}
          id={1}
          label="Please select nominee relation"
          data={props.relationData}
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
          data={props.documentType}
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
          data={props.countries}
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
          data={props.states}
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
          data={cities}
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
