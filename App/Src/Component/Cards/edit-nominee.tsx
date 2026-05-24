/* File : edit-nominee.tsx
 * Description : Edit Nominee card component
 * Author URI : https://evoqins.com
 * Integrations : NA
 * Version : v1.1
 */

import React, { useState, useRef, useEffect } from 'react';
import { View, Text, TextInput, Keyboard } from 'react-native';

// manual import
import { CustomTextInput, CustomDropDown, CustomDatePicker, PhoneInput } from '../FormElements';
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

const EditNomineeCard: React.FC<NomineeCardProps> = (props: NomineeCardProps) => {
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

  const guardianNameRef = useRef<TextInput>(null);
  const guardianIdentityNumberRef = useRef<TextInput>(null);
  const guardianPhoneRef = useRef<TextInput>(null);
  const guardianEmailRef = useRef<TextInput>(null);
  const guardianAddressLineOneRef = useRef<TextInput>(null);
  const guardianStateRef = useRef<TextInput>(null);
  const guardianCityRef = useRef<TextInput>(null);
  const guardianPincodeRef = useRef<TextInput>(null);

  // useState variables

  // nominee
  const [nomineeName, setNomineeName] = useState<string>('');
  const [nomineeNameError, setNomineeNameError] = useState<string>('');

  const [showRelationModal, setShowRelationModal] = useState<boolean>(false);
  const [relation, setRelation] = useState<string | null>(null);
  const [relationError, setRelationError] = useState<string>('');
  const [relationId, setRelationId] = useState<number | null>(null);

  const [dob, setDob] = useState<string>('');
  const [maxDate, setMaxDate] = useState<Date>();
  const [dobError, setDobError] = useState<string>('');
  const [isMinor, setIsMinor] = useState<boolean>();

  const [allocation, setAllocation] = useState<number | null>(null);
  const [allocationError, setAllocationError] = useState<string>('');

  const [nomineeIdentityNumber, setNomineeIdentityNumber] = useState<string | null>(null);
  const [nomineeIdentityNumberError, setNomineeIdentityNumberError] = useState<string>('');

  const [showNomineeDocumentModal, setShowNomineeDocumentModal] = useState<boolean>(false);
  const [nomineeDocumentId, setNomineeDocumentId] = useState<number | null>(null);
  const [nomineeDocument, setNomineeDocument] = useState<string | null>(null);
  const [nomineeDocumentError, setNomineeDocumentError] = useState<string>('');

  const [countryCode, setCountryCode] = useState<string | null>('+91');
  const [nomineePhone, setNomineePhone] = useState<string | null>(null);
  const [nomineePhoneError, setNomineePhoneError] = useState<string>('');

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

  // guardian
  const [guardianName, setGuardianName] = useState<string | null>(null);
  const [guardianNameError, setGuardianNameError] = useState<string>('');

  const [guardianDob, setGuardianDob] = useState<any>(null);
  const [guardianDobError, setGuardianDobError] = useState<string>('');

  const [showGuardianRelationModal, setShowGuardianRelationModal] = useState<boolean>(false);
  const [guardianRelationship, setGuardianRelationship] = useState<string | null>(null);
  const [guardianRelationshipError, setGuardianRelationshipError] = useState<string>('');
  const [guardianRelationshipId, setGuardianRelationshipId] = useState<number | null>(null);

  const [guardianIdentityNumber, setGuardianIdentityNumber] = useState<string | null>(null);
  const [guardianIdentityNumberError, setGuardianIdentityNumberError] = useState<string>('');

  const [showGuardianIdProofModal, setGuardianIdProofModal] = useState<boolean>(false);
  const [guardianIdProofId, setGuardianIdProofId] = useState<number | null>(null);
  const [guardianIdProof, setGuardianIdProof] = useState<string | null>(null);
  const [guardianProofIdError, setGuardianProofIdError] = useState<string>('');

  const [guardianCountryCode, setGuardianCountryCode] = useState<string | null>('+91');
  const [guardianPhone, setGuardianPhone] = useState<string | null>(null);
  const [guardianPhoneError, setGuardianPhoneError] = useState<string>('');

  const [guardianEmail, setGuardianEmail] = useState<string | null>(null);
  const [guardianEmailError, setGuardianEmailError] = useState<string>('');

  const [guardianAddressLineOne, setGuardianAddressLineOne] = useState<string | null>(null);
  const [guardianAddressLineOneError, setGuardianAddressLineOneError] = useState<string>('');

  const [showGuardianCountryModal, setGuardianCountryModal] = useState<boolean>(false);
  const [guardianCountryId, setGuardianCountryId] = useState<number | null>(null);
  const [guardianCountry, setGuardianCountry] = useState<string | null>(null);
  const [guardianCountryError, setGuardianCountryError] = useState<string>('');

  const [showGuardianStateModal, setShowGuardianStateModal] = useState<boolean>(false);
  const [guardianStateId, setGuardianStateId] = useState<number | null>(null);
  const [guardianState, setGuardianState] = useState<string | null>(null);
  const [guardianStateError, setGuardianStateError] = useState<string>('');

  const [showGuardianCityModal, setShowGuardianCityModal] = useState<boolean>(false);
  const [guardianCityId, setGuardianCityId] = useState<number | null>(null);
  const [guardianCity, setGuardianCity] = useState<string | null>(null);
  const [guardianCityError, setGuardianCityError] = useState<string>('');

  const [guardianPincode, setGuardianPincode] = useState<number | null>(null);
  const [guardianPinCodeError, setGuardianPinCodeError] = useState<string>('');

  const [focusId, setFocusId] = useState<string>('');

  const [nomineeErrors, setNomineeErrors] = useState<any>({});

  useEffect(() => {
    // console.log('updated data nominee ::=>> ', props.data);
    if (props.data != undefined) {
      const data = props.data;
      setNomineeName(data.nominee_name ? data.nominee_name : null);
      setRelation(data.relation ? data.relation : null);
      setRelationId(data.relation_id ? data.relation_id : null);
      setDob(data.nominee_dob ? data.nominee_dob : null);
      if (data.nominee_dob) {
        const formattedDate = _formatDate(data.nominee_dob);
        const nominee_age = _getAge(formattedDate);
        setIsMinor(nominee_age < 18);
      } else {
        setIsMinor(false);
      }
      setAllocation(data.allocation ? data.allocation.toString() : null);
      setNomineeIdentityNumber(data?.identity_proof_number ? data?.identity_proof_number : null);
      setNomineeDocument(data?.identity_proof_type_text ? data?.identity_proof_type_text : null);
      setNomineeDocumentId(data?.identity_proof_type ? data?.identity_proof_type : null);
      setCountryCode(
        data?.contact_detail?.country_code ? data?.contact_detail?.country_code : '+91',
      );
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

      setGuardianName(data.guardian_name ? data.guardian_name : null);
      setGuardianRelationship(data.guardian_relationship ? data.guardian_relationship : null);
      setGuardianRelationshipId(
        data.guardian_relationship_id ? data.guardian_relationship_id : null,
      );
      setGuardianDob(data.guardian_dob ? data.guardian_dob : null);
      setGuardianIdentityNumber(
        data.guardian_id_proof_number ? data.guardian_id_proof_number : null,
      );
      setGuardianIdProof(
        data.guardian_id_proof_type_text ? data.guardian_id_proof_type_text : null,
      );
      setGuardianIdProofId(data.guardian_id_proof_type ? data.guardian_id_proof_type : null);
      setGuardianCountryCode(
        data?.guardian_contact_detail?.country_code
          ? data?.guardian_contact_detail?.country_code
          : '+91',
      );
      setGuardianPhone(
        data.guardian_contact_detail?.phone_number
          ? data.guardian_contact_detail?.phone_number
          : null,
      );
      setGuardianEmail(
        data.guardian_contact_detail?.email ? data.guardian_contact_detail?.email : null,
      );
      setGuardianAddressLineOne(
        data.guardian_address?.address_line_1 ? data.guardian_address?.address_line_1 : null,
      );
      setGuardianCountry(data.guardian_address?.country ? data.guardian_address?.country : null);
      setGuardianCountryId(
        data.guardian_address?.country_id ? data.guardian_address?.country_id : null,
      );
      setGuardianState(
        data.guardian_address?.state_name ? data.guardian_address?.state_name : null,
      );
      setGuardianStateId(data.guardian_address?.state_id ? data.guardian_address?.state_id : null);
      if (data.guardian_address?.state_id != null) {
        _getCities(data.guardian_address?.state_id);
      }
      setGuardianCity(data.guardian_address?.city ? data.guardian_address?.city : null);
      setGuardianCityId(data.guardian_address?.city_id ? data.guardian_address?.city_id : null);
      setGuardianPincode(data.guardian_address?.pincode ? data.guardian_address?.pincode : null);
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

  useEffect(() => {
    setGuardianNameError('');
    if (guardianName != null) {
      _updateNomineeData();
    }
  }, [guardianName]);

  useEffect(() => {
    setGuardianDobError('');
    if (guardianDob != null) {
      _updateNomineeData();
    }
  }, [guardianDob]);

  useEffect(() => {
    setGuardianRelationshipError('');
    if (guardianRelationship != null) {
      _updateNomineeData();
    }
  }, [guardianRelationship]);

  useEffect(() => {
    setGuardianIdentityNumberError('');
    if (guardianIdentityNumber != null) {
      _updateNomineeData();
    }
  }, [guardianIdentityNumber]);

  useEffect(() => {
    setGuardianProofIdError('');
    if (guardianIdProofId != null) {
      _updateNomineeData();
    }
  }, [guardianIdProofId]);

  useEffect(() => {
    setGuardianPhoneError('');
    if (guardianPhone != null) {
      _updateNomineeData();
    }
  }, [guardianPhone]);

  useEffect(() => {
    setGuardianEmailError('');
    if (guardianEmail != null) {
      _updateNomineeData();
    }
  }, [guardianEmail]);

  useEffect(() => {
    setGuardianAddressLineOneError('');
    if (guardianAddressLineOne != null) {
      _updateNomineeData();
    }
  }, [guardianAddressLineOne]);

  useEffect(() => {
    setGuardianCountryError('');
    if (guardianCountry != null) {
      _updateNomineeData();
    }
  }, [guardianCountry]);

  useEffect(() => {
    setGuardianStateError('');
    if (guardianState != null) {
      _updateNomineeData();
    }
  }, [guardianState]);

  useEffect(() => {
    setGuardianCityError('');
    if (guardianCity != null) {
      _updateNomineeData();
    }
  }, [guardianCity]);

  useEffect(() => {
    setGuardianPinCodeError('');
    if (guardianPincode != null) {
      _updateNomineeData();
    }
  }, [guardianPincode]);

  useEffect(() => {
    _maxDate(18);
  }, []);

  // Function - focus
  const _onFocusAnimation = (val: string) => {
    setFocusId(val);
  };

  // Function - handle blur
  const _onBlurAnimation = () => {
    setFocusId('');
  };

  // Function - handle nominee dob
  const _handleNomineeDob = (val: any) => {
    setDob(val);
    const formattedDate = _formatDate(val);
    const nominee_age = _getAge(formattedDate);
    if (nominee_age < 18) {
      setIsMinor(true);
    } else {
      setIsMinor(false);
    }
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
    } else if (id == 6) {
      setShowGuardianRelationModal(true);
    } else if (id == 7) {
      setGuardianIdProofModal(true);
    } else if (id == 8) {
      setGuardianCountryModal(true);
    } else if (id == 9) {
      setShowGuardianStateModal(true);
    } else if (id == 10) {
      setShowGuardianCityModal(true);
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
    } else if (id == 6) {
      setShowGuardianRelationModal(false);
    } else if (id == 7) {
      setGuardianIdProofModal(false);
    } else if (id == 8) {
      setGuardianCountryModal(false);
    } else if (id == 9) {
      setShowGuardianStateModal(false);
    } else if (id == 10) {
      setGuardianCountryModal(false);
    }
  };

  const _handleSelectItem = (item: any, id: number) => {
    if (id == 1) {
      setRelation(item?.display_name);
      setRelationId(item?.id);
      setShowRelationModal(false);
    } else if (id == 2) {
      setNomineeDocument(item?.display_name);
      setNomineeDocumentId(item?.id);
      setShowNomineeDocumentModal(false);
    } else if (id == 3) {
      setNomineeCountry(item?.name);
      setNomineeCountryId(item?.id);
      setNomineeState(null); // Clear State name
      setNomineeStateId(null); // Clear State id
      setNomineeCity(null); // Clear City name
      setNomineeCityId(null); // Clear City id
      setShowNomineeCountryModal(false);
    } else if (id == 4) {
      setNomineeState(item?.name);
      setNomineeStateId(item?.id);
      setNomineeCity(null); // Clear City name
      setNomineeCityId(null); // Clear City id
      setShowNomineeStateModal(false);
      _getCities(item?.id);
    } else if (id == 5) {
      setNomineeCity(item?.name);
      setNomineeCityId(item?.id);
      setShowNomineeCityModal(false);
    } else if (id == 6) {
      setGuardianRelationship(item?.display_name);
      setGuardianRelationshipId(item?.id);
      setShowGuardianRelationModal(false);
    } else if (id == 7) {
      setGuardianIdProof(item?.display_name);
      setGuardianIdProofId(item?.id);
      setGuardianIdProofModal(false);
    } else if (id == 8) {
      setGuardianCountry(item?.name);
      setGuardianCountryId(item?.id);
      setGuardianState(null); // Clear Guardian State name
      setGuardianStateId(null); // Clear Guardian State id
      setGuardianCity(null); // Clear Guardian City name
      setGuardianCityId(null); // Clear Guardian City id
      setGuardianCountryModal(false);
    } else if (id == 9) {
      setGuardianState(item?.name);
      setGuardianStateId(item?.id);
      setGuardianCity(null); // Clear Guardian City name
      setGuardianCityId(null); // Clear Guardian City id
      setShowGuardianStateModal(false);
      _getCities(item?.id);
    } else if (id == 10) {
      setGuardianCity(item?.name);
      setGuardianCityId(item?.id);
      setShowGuardianCityModal(false);
    }
  };

  // get 18 year ago date
  function _maxDate(years: number) {
    const today_date = new Date();
    const d = (today_date.getUTCDate() < 10 ? '0' : '') + today_date.getUTCDate();
    const y = today_date.getUTCFullYear() - years;
    const m = (today_date.getUTCMonth() < 10 ? '0' : '') + (today_date.getUTCMonth() + 1);
    let js_date = [d, m, y].join('-');
    js_date = _formatDate(js_date);
    const date = new Date(js_date + 'T00:00:00.000Z');
    setMaxDate(date);
  }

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
      if (current_nominee && nomineeErrors.guardianName) {
        setGuardianNameError(nomineeErrors.guardianName);
        if (guardianNameRef.current) {
          guardianNameRef.current.focus();
        }
      }
      if (current_nominee && nomineeErrors.guardianRelationship) {
        setGuardianRelationshipError(nomineeErrors.guardianRelationship);
      }
      if (current_nominee && nomineeErrors.guardianDob) {
        setGuardianDobError(nomineeErrors.guardianDob);
      }
      if (current_nominee && nomineeErrors.guardianIdentityNumber) {
        setGuardianIdentityNumberError(nomineeErrors.guardianIdentityNumber);
        guardianIdentityNumberRef?.current.focus();
      }
      if (current_nominee && nomineeErrors.guardianIdProofId) {
        setGuardianProofIdError(nomineeErrors.guardianIdProofId);
      }
      if (current_nominee && nomineeErrors.guardianPhone) {
        setGuardianPhoneError(nomineeErrors.guardianPhone);
        guardianPhoneRef.current?.focus();
      }
      if (current_nominee && nomineeErrors.guardianEmail) {
        setGuardianEmailError(nomineeErrors.guardianEmail);
        guardianEmailRef.current?.focus();
      }
      if (current_nominee && nomineeErrors.guardianAddressLineOne) {
        setGuardianAddressLineOneError(nomineeErrors.guardianAddressLineOne);
        guardianAddressLineOneRef.current?.focus();
      }
      if (current_nominee && nomineeErrors.guardianCountry) {
        setGuardianCountryError(nomineeErrors.guardianCountry);
      }
      if (current_nominee && nomineeErrors.guardianState) {
        setGuardianStateError(nomineeErrors.guardianState);
        guardianStateRef.current?.focus();
      }
      if (current_nominee && nomineeErrors.guardianCity) {
        setGuardianCityError(nomineeErrors.guardianCity);
        guardianCityRef.current?.focus();
      }
      if (current_nominee && nomineeErrors.guardianPincode) {
        setGuardianPinCodeError(nomineeErrors.guardianPincode);
        guardianPincodeRef.current?.focus();
      }
    }
  }, [nomineeErrors]);

  //update data
  const _updateNomineeData = () => {
    const data = {
      nominee_id: props?.data?.nominee_id ?? null,
      nominee_name: nomineeName,
      relation_id: relationId,
      relation: relation,
      nominee_dob: dob,
      dob_str: null,
      allocation: props.type == 1 ? 100 : Number(allocation),
      guardian_name: guardianName,
      guardian_relationship_id: guardianRelationshipId,
      guardian_relationship: guardianRelationship,
      guardian_dob: guardianDob,
      guardian_id_proof_type: guardianIdProofId,
      guardian_id_proof_type_text: guardianIdProof,
      guardian_id_proof_number: guardianIdentityNumber,
      guardian_address: {
        address_line_1: guardianAddressLineOne,
        state_id: guardianStateId,
        state_name: guardianState,
        city_id: guardianCityId,
        city: guardianCity,
        pincode: guardianPincode,
        country_id: guardianCountryId,
        country: guardianCountry,
      },
      guardian_contact_detail: {
        email: guardianEmail,
        country_code: isMinor == true ? guardianCountryCode : null,
        phone_number: guardianPhone,
      },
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
        country_code: isMinor == false ? countryCode : null,
        phone_number: nomineePhone,
      },
    };
    props.updatedData(data, props.index);
    // console.log('nominee data updated ::::+', props.index, {data});
  };

  // Function - updating the country code
  const _handleCountryCode = (code: any) => {
    console.log(code);
    if (isMinor == true) {
      setGuardianCountryCode(code.country_code);
    } else {
      setCountryCode(code.country_code);
    }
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
      // console.log(api, '==>', JSON.stringify(response), 'params ==>', JSON.stringify(params));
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
              onConfirm={(val) => _handleNomineeDob(val)}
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
          {isMinor == true ? (
            <View>
              <View style={[Styles.marginBottom16]}>
                <CustomTextInput
                  id={'guardian-name'}
                  type={2}
                  label="Guardian name"
                  value={guardianName}
                  inputRef={guardianNameRef}
                  error={guardianNameError}
                  placeHolder="Enter guardian name"
                  isMandatory={true}
                  editable={true}
                  focusId={focusId}
                  secureTextEntry={false}
                  returnKeyType="done"
                  keyboardType="default"
                  autoCapitalize="words"
                  autoFocus={false}
                  onChangeText={(val) => setGuardianName(val)}
                  onBlur={() => _onBlurAnimation()}
                  onFocus={() => _onFocusAnimation('guardian-name')}
                  autoCompleteType="none"
                  onSubmitEditing={() => guardianNameRef.current?.focus()}
                />
              </View>

              <View style={[Styles.marginBottom16]}>
                <CustomDropDown
                  type={2}
                  label={'Guardian’s relationship to nominee'}
                  placeHolder={'Nominee relation'}
                  isMandatory={true}
                  loader={false}
                  isDisabled={false}
                  data={guardianRelationship}
                  error={guardianRelationshipError}
                  onPress={() => _handleDropDown(6)}
                />
              </View>

              <View style={[Styles.marginBottom16]}>
                <CustomDatePicker
                  label="Date of birth"
                  type={2}
                  isMandatory={true}
                  error={guardianDobError}
                  value={guardianDob}
                  disabled={false}
                  maxDate={maxDate}
                  onConfirm={(val: any) => setGuardianDob(val)}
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
                  data={guardianIdProof}
                  error={guardianProofIdError}
                  onPress={() => _handleDropDown(7)}
                />
              </View>

              <View style={[Styles.marginBottom16]}>
                <CustomTextInput
                  id={'guardian-id-number'}
                  type={2}
                  label={`Enter ID number (${
                    guardianIdProof === 'Aadhaar'
                      ? 'Last 4 digits of Aadhaar'
                      : guardianIdProof || 'Aadhaar, PAN etc'
                  })`}
                  value={guardianIdentityNumber}
                  inputRef={guardianIdentityNumberRef}
                  error={guardianIdentityNumberError}
                  placeHolder="Enter ID number here"
                  isMandatory={true}
                  editable={true}
                  maxLength={guardianIdProof === 'Aadhaar' ? 4 : 12}
                  focusId={focusId}
                  secureTextEntry={false}
                  returnKeyType="done"
                  keyboardType="default"
                  autoCapitalize="characters"
                  autoFocus={false}
                  onChangeText={(val) => setGuardianIdentityNumber(val)}
                  onBlur={() => _onBlurAnimation()}
                  onFocus={() => _onFocusAnimation('guardian-id-number')}
                  autoCompleteType="none"
                  onSubmitEditing={() => guardianIdentityNumberRef.current?.focus()}
                />
              </View>

              <View style={[Styles.marginBottom16]}>
                <PhoneInput
                  id="guardian-phone"
                  label="Guardian contact number"
                  value={guardianPhone}
                  type={3}
                  countryCode={guardianCountryCode}
                  placeHolder="Enter mobile number"
                  autoCapitalize="none"
                  focusId={focusId}
                  isMandatory={true}
                  editable={true}
                  inputRef={guardianPhoneRef}
                  returnKeyType="done"
                  secureTextEntry={false}
                  maxLength={10}
                  error={guardianPhoneError}
                  onFocus={() => _onFocusAnimation('guardian-phone')}
                  onBlur={() => _onBlurAnimation()}
                  onSubmitEditing={() => guardianPhoneRef.current?.focus()}
                  onChangeText={(val: string) => setGuardianPhone(val)}
                  onChangeCountryCode={(code) => _handleCountryCode(code)}
                  autoCompleteType="off"
                />
              </View>

              <View style={[Styles.marginBottom16]}>
                <CustomTextInput
                  id={'guardian-email'}
                  type={2}
                  label="Guardian email"
                  value={guardianEmail}
                  inputRef={guardianEmailRef}
                  error={guardianEmailError}
                  placeHolder="Enter email"
                  isMandatory={true}
                  editable={true}
                  focusId={focusId}
                  secureTextEntry={false}
                  returnKeyType="done"
                  keyboardType="email"
                  autoCapitalize="none"
                  autoFocus={false}
                  onChangeText={(val) => setGuardianEmail(val)}
                  onBlur={() => _onBlurAnimation()}
                  onFocus={() => _onFocusAnimation('guardian-email')}
                  autoCompleteType="none"
                  onSubmitEditing={() => nomineeEmailRef.current?.focus()}
                />
              </View>
            </View>
          ) : (
            <View>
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
                  id={'nominee-id-number'}
                  type={2}
                  label={`Enter ID number (${
                    nomineeDocument === 'Aadhaar'
                      ? 'Last 4 digits of Aadhaar'
                      : nomineeDocument || 'Aadhaar, PAN etc'
                  })`}
                  value={nomineeIdentityNumber}
                  inputRef={nomineeIdentityNumberRef}
                  error={nomineeIdentityNumberError}
                  placeHolder="Enter ID number here"
                  isMandatory={true}
                  editable={true}
                  focusId={focusId}
                  secureTextEntry={false}
                  maxLength={nomineeDocument === 'Aadhaar' ? 4 : 12}
                  returnKeyType="done"
                  keyboardType="default"
                  autoCapitalize="characters"
                  autoFocus={false}
                  onChangeText={(val) => setNomineeIdentityNumber(val)}
                  onBlur={() => _onBlurAnimation()}
                  onFocus={() => _onFocusAnimation('nominee-id-number')}
                  autoCompleteType="none"
                  onSubmitEditing={() => nomineeIdentityNumberRef.current?.focus()}
                />
              </View>

              <View style={[Styles.marginBottom16]}>
                <PhoneInput
                  id="nominee-phone"
                  label="Nominee contact number"
                  value={nomineePhone}
                  type={3}
                  countryCode={countryCode}
                  placeHolder="Enter mobile number"
                  autoCapitalize="none"
                  focusId={focusId}
                  isMandatory={true}
                  editable={true}
                  inputRef={nomineePhoneRef}
                  returnKeyType="done"
                  secureTextEntry={false}
                  maxLength={10}
                  error={nomineePhoneError}
                  onFocus={() => _onFocusAnimation('nominee-phone')}
                  onBlur={() => _onBlurAnimation()}
                  onSubmitEditing={() => nomineePhoneRef.current?.focus()}
                  onChangeText={(val: string) => setNomineePhone(val)}
                  onChangeCountryCode={(code) => _handleCountryCode(code)}
                  autoCompleteType="off"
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
          )}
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
            {isMinor == true ? 'Guardian' : 'Nominee'} address details
          </Text>
          <>
            {isMinor == true ? (
              <View>
                <View style={[Styles.marginBottom16]}>
                  <CustomTextInput
                    id={'guardian-address-one'}
                    type={2}
                    label="Address line 1"
                    value={guardianAddressLineOne}
                    inputRef={guardianAddressLineOneRef}
                    error={guardianAddressLineOneError}
                    placeHolder="Enter guardian address here"
                    isMandatory={true}
                    editable={true}
                    focusId={focusId}
                    secureTextEntry={false}
                    returnKeyType="done"
                    keyboardType="default"
                    autoCapitalize="sentences"
                    autoFocus={false}
                    onChangeText={(val) => setGuardianAddressLineOne(val)}
                    onBlur={() => _onBlurAnimation()}
                    onFocus={() => _onFocusAnimation('guardian-address-one')}
                    autoCompleteType="none"
                    onSubmitEditing={() => guardianAddressLineOneRef.current?.focus()}
                  />
                  {/* <TouchableOpacity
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
                  </TouchableOpacity> */}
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
                      data={guardianCountry}
                      error={guardianCountryError}
                      onPress={() => _handleDropDown(8)}
                    />
                  </View>
                  <View style={[Styles.flexOne]}>
                    {guardianCountry != 'India' ? (
                      <CustomTextInput
                        id={'guardian-state'}
                        type={2}
                        label="State"
                        value={guardianState}
                        inputRef={guardianStateRef}
                        error={guardianStateError}
                        placeHolder="Enter state here"
                        isMandatory={true}
                        editable={true}
                        focusId={focusId}
                        secureTextEntry={false}
                        returnKeyType="done"
                        keyboardType="default"
                        autoCapitalize="sentences"
                        autoFocus={false}
                        onChangeText={(val) => setGuardianState(val)}
                        onBlur={() => _onBlurAnimation()}
                        onFocus={() => _onFocusAnimation('guardian-state')}
                        autoCompleteType="none"
                        onSubmitEditing={() => guardianStateRef.current?.focus()}
                      />
                    ) : (
                      <CustomDropDown
                        type={2}
                        label={'State'}
                        placeHolder={'Select state'}
                        isMandatory={true}
                        loader={false}
                        isDisabled={!(guardianCountry?.length > 0)}
                        data={guardianState}
                        error={guardianStateError}
                        onPress={() => _handleDropDown(9)}
                      />
                    )}
                  </View>
                </View>

                <View style={[Styles.flexOne, Styles.rowSpace, Styles.marginBottom16]}>
                  <View style={[Styles.flexOne, Styles.marginRight16]}>
                    {guardianCountry != 'India' ? (
                      <CustomTextInput
                        id={'guardian-city'}
                        type={2}
                        label="City"
                        value={guardianCity}
                        inputRef={guardianCityRef}
                        error={guardianCityError}
                        placeHolder="Enter city here"
                        isMandatory={true}
                        editable={true}
                        focusId={focusId}
                        secureTextEntry={false}
                        returnKeyType="done"
                        keyboardType="default"
                        autoCapitalize="sentences"
                        autoFocus={false}
                        onChangeText={(val) => setGuardianCity(val)}
                        onBlur={() => _onBlurAnimation()}
                        onFocus={() => _onFocusAnimation('guardian-city')}
                        autoCompleteType="none"
                        onSubmitEditing={() => guardianCityRef.current?.focus()}
                      />
                    ) : (
                      <CustomDropDown
                        type={2}
                        label={'City'}
                        placeHolder={'Select city'}
                        isMandatory={true}
                        loader={false}
                        isDisabled={!(guardianState?.length > 0)}
                        data={guardianCity}
                        error={guardianCityError}
                        onPress={() => _handleDropDown(10)}
                      />
                    )}
                  </View>
                  <View style={[Styles.flexOne]}>
                    <CustomTextInput
                      id={'guardian-pincode'}
                      type={2}
                      label="PIN code"
                      value={guardianPincode}
                      inputRef={guardianPincodeRef}
                      error={guardianPinCodeError}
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
                      onChangeText={(val: any) => setGuardianPincode(val)}
                      onBlur={() => _onBlurAnimation()}
                      onFocus={() => _onFocusAnimation('guardian-pincode')}
                      autoCompleteType="none"
                      onSubmitEditing={() => Keyboard.dismiss()}
                    />
                  </View>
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
                    label="PIN code"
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
            )}
          </>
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
          type={2}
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
          id={3}
          label="Please select country"
          data={props.countries}
          type={1}
          selectedId={nomineeCountryId}
          searchInput={true}
          loader={false}
          onSelection={(item: any) => _handleSelectItem(item, 3)}
          onClose={() => _handleClose(3)}
        />
      )}

      {/* nominee state */}
      {showNomineeStateModal == true && (
        <DropDownModal
          show={showNomineeStateModal}
          id={4}
          label="Please select state"
          data={props.states}
          type={1}
          selectedId={nomineeStateId}
          searchInput={true}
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
          searchInput={true}
          loader={false}
          onSelection={(item: any) => _handleSelectItem(item, 5)}
          onClose={() => _handleClose(5)}
        />
      )}
      {/* guardian relation modal */}
      {showGuardianRelationModal == true && (
        <DropDownModal
          show={showGuardianRelationModal}
          id={6}
          label="Please select guardian relation"
          data={props?.relationData}
          type={1}
          selectedId={guardianRelationshipId}
          searchInput={false}
          loader={false}
          onSelection={(item: any) => _handleSelectItem(item, 6)}
          onClose={() => _handleClose(6)}
        />
      )}

      {/* guardian id proof */}
      {showGuardianIdProofModal == true && (
        <DropDownModal
          show={showGuardianIdProofModal}
          id={7}
          label="Please select ID proof"
          data={props?.documentType}
          type={1}
          selectedId={guardianIdProofId}
          searchInput={false}
          loader={false}
          onSelection={(item: any) => _handleSelectItem(item, 7)}
          onClose={() => _handleClose(7)}
        />
      )}

      {/* guardian country */}
      {showGuardianCountryModal == true && (
        <DropDownModal
          show={showGuardianCountryModal}
          id={8}
          label="Please select country"
          data={props?.countries}
          type={1}
          selectedId={nomineeCountryId}
          searchInput={true}
          loader={false}
          onSelection={(item: any) => _handleSelectItem(item, 8)}
          onClose={() => _handleClose(8)}
        />
      )}

      {/* guardian state */}
      {showGuardianStateModal == true && (
        <DropDownModal
          show={showGuardianStateModal}
          id={9}
          label="Please select state"
          data={props?.states}
          type={1}
          selectedId={nomineeStateId}
          searchInput={true}
          loader={false}
          onSelection={(item: any) => _handleSelectItem(item, 9)}
          onClose={() => _handleClose(9)}
        />
      )}

      {/* guardian city */}
      {showGuardianCityModal == true && (
        <DropDownModal
          show={showGuardianCityModal}
          id={10}
          label="Please select city"
          data={cities}
          type={1}
          selectedId={nomineeCityId}
          searchInput={true}
          loader={false}
          onSelection={(item: any) => _handleSelectItem(item, 10)}
          onClose={() => _handleClose(10)}
        />
      )}
    </View>
  );
};

export default EditNomineeCard;
