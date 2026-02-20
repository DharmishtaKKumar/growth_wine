/* File : add-personal-details.tsx
 * Description :add personal details screen
 * Author URI : https://evoqins.com
 * Integrations :NIL
 * Version : v1.1
 */
import React, { useEffect, useRef, useState } from 'react';
import { View, Text, ScrollView, Keyboard, TextInput } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StackNavigationProp } from '@react-navigation/stack';
import { useNavigation } from '@react-navigation/native';

// manual import
import { CONSTANTS, Styles } from '../../../Theme';
import { Statusbar } from '../../Component/Statusbar';
import { CustomNavBar } from '../../Component/Header';
import { PrimaryButton } from '../../Component/Button';
import { Chips } from '../../Component/Chips';
import { CustomDropDown, CustomTextInput, FileSelector } from '../../Component/FormElements';
import { DropDownModal } from '../../Component/Modal';
import { useSelector } from 'react-redux';
import { Service } from '../../../Service';
import Toast from 'react-native-toast-message';
import { KeyboardAvoidingView } from 'react-native';
import { Platform } from 'react-native';

// Define the parameter types for each screen in the stack
type RootStackParamList = {
  'kyc-summary': undefined;
};

type NavigationType = StackNavigationProp<RootStackParamList>;

const QUESTION_DATA = [
  {
    id: 1,
    name: 'Yes',
  },
  {
    id: 2,
    name: 'No',
  },
];

const AddPersonalDetails: React.FC = () => {
  // useNavigation variable
  const navigation = useNavigation<NavigationType>();

  // useRef variables
  const taxReferenceNumRef = useRef<TextInput>(null);
  const fatherNameRef = useRef<TextInput>(null);
  const birthPlaceRef = useRef<TextInput>(null);

  const GENERAL_DATA = useSelector((state: any) => state.Reducer.GENERAL_DATA);
  const filteredCountries = GENERAL_DATA?.country_data?.filter(
    (item: any) => item.name?.toLowerCase() !== 'india',
  );

  const SIGNUP_PROGRESS_DATA = useSelector((state: any) =>
    state.Reducer.SIGNUP_PROGRESS_DATA ? state.Reducer.SIGNUP_PROGRESS_DATA : null,
  );

  // useState variables
  const [genderId, setGenderId] = useState<number | null>(
    GENERAL_DATA?.general_data?.genders[0]?.id,
  );
  const [genderError, setGenderError] = useState<string>('');

  const [maritalStatus, setMaritalStatus] = useState<number | null>(
    GENERAL_DATA?.general_data?.marital_status[0]?.id,
  );
  const [maritalStatusError, setMaritalStatusError] = useState<string>('');

  const [isIndianCitizen, setIsIndianCitizen] = useState<number | null>(1);
  const [citizenError, setCitizenError] = useState<string>('');

  const [citizenshipModal, setCitizenshipModal] = useState<boolean>(false);
  const [citizenshipId, setCitizenshipId] = useState<number | null>(null);
  const [citizenship, setCitizenship] = useState<string | null>(null);
  const [citizenshipError, setCitizenshipError] = useState<string>('');

  const [nationalityModal, setNationalityModal] = useState<boolean>(false);
  const [nationality, setNationality] = useState<string | null>('India');
  const [nationalityId, setNationalityId] = useState<number | null>(103);
  const [nationalityError, setNationalityError] = useState<string | null>(null);

  const [isNonIndianTaxPayer, setIsNonIndianTaxPayer] = useState<number | null>(2);
  const [taxPayingResidentError, setTaxPayingResidentError] = useState<string>('');

  const [showTaxPayingCountryModal, setTaxPayingCountryModal] = useState<boolean>(false);
  const [taxPayingCountryId, setTaxPayingCountryId] = useState<number | null>(null);
  const [taxPayingCountry, setTaxPayingCountry] = useState<string | null>(null);
  const [taxPayingCountryIdError, setTaxPayingCountryIdError] = useState<string>('');

  const [referenceProofModal, setReferenceProofModal] = useState<boolean>(false);
  const [referenceProofId, setReferenceProofId] = useState<number | null>(null);
  const [referenceProof, setReferenceProof] = useState<string | null>(null);
  const [referenceProofError, setReferenceProofError] = useState<string>('');
  const [referenceNumber, setReferenceNumber] = useState<string | null>(null);
  const [referenceNumberError, setReferenceNumberError] = useState<string>('');

  const [birthCountryModal, setBirthCountryModal] = useState<boolean>(false);
  const [birthCountryId, setBirthCountryId] = useState<number | null>(103);
  const [birthCountry, setBirthCountry] = useState<string | null>('India');
  const [birthCountryError, setBirthCountryError] = useState<string>('');
  const [birthPlace, setBirthPlace] = useState<string | null>(null);
  const [birthPlaceError, setBirthPlaceError] = useState<string>('');

  const [politicallyExposed, setPoliticallyExposed] = useState<number | null>(
    GENERAL_DATA?.general_data?.politically_exposed_type[0]?.id,
  );
  const [politicallyExposedError, setPoliticallyExposedError] = useState<string>('');

  const [incomeSourceModal, setIncomeSourceModal] = useState<boolean>(false);
  const [selectedIncomeSourceId, setSelectedIncomeSourceId] = useState<number | null>(null);
  const [selectedIncomeSource, setSelectedIncomeSource] = useState<string | null>(null);
  const [selectedIncomeSourceError, setSelectedIncomeSourceError] = useState<string>('');

  const [annualIncomeModal, setAnnualIncomeModal] = useState<boolean>(false);
  const [annualIncomeId, setAnnualIncomeId] = useState<number | null>(null);
  const [annualIncome, setAnnualIncome] = useState<string | null>(null);
  const [annualIncomeError, setAnnualIncomeError] = useState<string>('');

  const [occupation, setOccupation] = useState<string | null>(null);
  const [occupationId, setOccupationId] = useState<number | null>(null);
  const [occupationError, setOccupationError] = useState<string>('');
  const [occupationModal, setOccupationModal] = useState<boolean>(false);

  const [fatherName, setFatherName] = useState<string | null>(null);
  const [fatherNameError, setFatherNameError] = useState<string>('');

  const [panImage, setPanImage] = useState<string | null>(null);
  const [panImageError, setPanImageError] = useState<string>('');

  const [userImage, setUserImage] = useState<string | null>(null);
  const [userImageError, setUserImageError] = useState<string>('');

  const [signatureImage, setSignatureImage] = useState<string | null>(null);
  const [signatureImageError, setSignatureImageError] = useState<string>('');

  const [passportImage, setPassportImage] = useState<string | null>(null);
  const [passportImageError, setPassportImageError] = useState<string>('');

  // const [addressProofModal, setAddressProofModal] = useState<boolean>(false);
  // const [addressProofId, setAddressProofId] = useState<number | null>(null);
  // const [addressProof, setAddressProof] = useState<string | null>(null);
  // const [addressProofError, setAddressProofError] = useState<string>('');
  // const [addressProofImage, setAddressProofImage] = useState<string | null>(null);
  // const [addressProofImageError, setAddressProofImageError] = useState<string>('');
  const [apiLoading, setApiLoading] = useState<boolean>(false);
  const [focusId, setFocusId] = useState<string>('');
  const [keyBoardOffsetHeight, setKeyboardOffsetHeight] = useState<number>(0);

  // const [signupProgressData, setSignUpProgressData] = useState<any>({});
  const [isKycCompliant, setIsKycCompliant] = useState<boolean>(true);
  const [isNri, setIsNri] = useState<boolean>(false);
  // const [kycRejected, setKycRejected] = useState<boolean>(false);

  useEffect(() => {
    const keyboardWillShowListener = Keyboard.addListener('keyboardDidShow', (e) => {
      setKeyboardOffsetHeight(e.endCoordinates.height);
    });

    const keyboardWillHideListener = Keyboard.addListener('keyboardDidHide', () => {
      setKeyboardOffsetHeight(0);
    });

    return () => {
      keyboardWillHideListener.remove();
      keyboardWillShowListener.remove();
    };
  }, []);

  useEffect(() => {
    console.log('data:::', JSON.stringify(SIGNUP_PROGRESS_DATA));
    // setSignUpProgressData(SIGNUP_PROGRESS_DATA);
    setIsKycCompliant(SIGNUP_PROGRESS_DATA?.kyc_data?.is_kyc_compliant);
    setIsNri(SIGNUP_PROGRESS_DATA?.kyc_data?.is_nri);

    if (SIGNUP_PROGRESS_DATA?.kyc_data?.is_nri == true) {
      setIsIndianCitizen(2);
      setIsNonIndianTaxPayer(1);
    }

    // if (SIGNUP_PROGRESS_DATA.kyc_data.status == 'KYC_REJECTED') {
    //   setKycRejected(true);
    // }
    if (SIGNUP_PROGRESS_DATA.current_step > 1) {
      setGenderId(SIGNUP_PROGRESS_DATA?.kyc_data?.gender_id);
      setMaritalStatus(SIGNUP_PROGRESS_DATA?.kyc_data?.marital_status_id);
      setBirthCountryId(SIGNUP_PROGRESS_DATA?.kyc_data?.birth_country_id);
      setBirthCountry(SIGNUP_PROGRESS_DATA?.kyc_data?.birth_country);
      setBirthPlace(SIGNUP_PROGRESS_DATA?.kyc_data?.birth_place);
      setPoliticallyExposed(SIGNUP_PROGRESS_DATA?.kyc_data?.pep_type_id);
      setNationality(SIGNUP_PROGRESS_DATA?.kyc_data?.nationality);
      setNationalityId(SIGNUP_PROGRESS_DATA?.kyc_data?.nationality_id);
      if (SIGNUP_PROGRESS_DATA?.kyc_user == false) {
        setFatherName(SIGNUP_PROGRESS_DATA?.kyc_data?.father_name);
        setPanImage(SIGNUP_PROGRESS_DATA?.kyc_data?.identity_proof_url);
        setUserImage(SIGNUP_PROGRESS_DATA?.kyc_data?.photo_proof_url);
        setSignatureImage(SIGNUP_PROGRESS_DATA?.kyc_data?.signature_proof_url);
        if (SIGNUP_PROGRESS_DATA?.kyc_data?.is_nri == true) {
          setPassportImage(SIGNUP_PROGRESS_DATA?.kyc_data?.passport_proof_url);
        }
      }
      if (SIGNUP_PROGRESS_DATA?.kyc_data?.is_indian_citizen == true) {
        setIsIndianCitizen(1);
      } else if (SIGNUP_PROGRESS_DATA?.kyc_data?.is_indian_citizen == false) {
        setIsIndianCitizen(2);
        setCitizenship(SIGNUP_PROGRESS_DATA?.kyc_data?.citizenship_country);
        setCitizenshipId(SIGNUP_PROGRESS_DATA?.kyc_data?.citizenship_country_id);
      }
      if (SIGNUP_PROGRESS_DATA?.kyc_data?.is_tax_payer_other_country == false) {
        setIsNonIndianTaxPayer(2);
      } else if (SIGNUP_PROGRESS_DATA?.kyc_data?.is_tax_payer_other_country == true) {
        setIsNonIndianTaxPayer(1);
        setTaxPayingCountry(SIGNUP_PROGRESS_DATA?.kyc_data?.tax_paying_country);
        setTaxPayingCountryId(SIGNUP_PROGRESS_DATA?.kyc_data?.tax_paying_country_id);
        setReferenceProof(SIGNUP_PROGRESS_DATA?.kyc_data?.reference_proof);
        setReferenceProofId(SIGNUP_PROGRESS_DATA?.kyc_data?.reference_proof_id);
        setReferenceNumber(SIGNUP_PROGRESS_DATA?.kyc_data?.tax_reference_number);
      } else if (SIGNUP_PROGRESS_DATA?.kyc_data?.is_nri == true) {
        setIsNonIndianTaxPayer(1);
      }
      setOccupationId(SIGNUP_PROGRESS_DATA?.kyc_data?.occupation_id);
      setOccupation(SIGNUP_PROGRESS_DATA?.kyc_data?.occupation);
      setSelectedIncomeSourceId(SIGNUP_PROGRESS_DATA?.kyc_data?.income_source_id);
      setSelectedIncomeSource(SIGNUP_PROGRESS_DATA?.kyc_data?.income_source);
      setAnnualIncomeId(SIGNUP_PROGRESS_DATA?.kyc_data?.annual_income_id);
      setAnnualIncome(SIGNUP_PROGRESS_DATA.kyc_data.annual_income);
      // if (SIGNUP_PROGRESS_DATA.kyc_data.is_nri == true) {
      //   setAddressProofId(SIGNUP_PROGRESS_DATA.kyc_data.nri_address_proof_id);
      //   setAddressProofImage(SIGNUP_PROGRESS_DATA.kyc_data.nri_address_proof_url);
      // setAddressProof(SIGNUP_PROGRESS_DATA.kyc_data.nri_address_proof);
      // }
    } else {
      console.log('kyc personal data not added', SIGNUP_PROGRESS_DATA);
    }
  }, [SIGNUP_PROGRESS_DATA]);

  // reset errors
  useEffect(() => {
    setGenderError('');
  }, [genderId]);

  useEffect(() => {
    setMaritalStatusError('');
  }, [maritalStatus]);

  useEffect(() => {
    setBirthCountryError('');
  }, [birthCountryId]);

  useEffect(() => {
    setBirthPlaceError('');
  }, [birthPlace]);

  useEffect(() => {
    setCitizenError('');
  }, [isIndianCitizen]);

  useEffect(() => {
    setCitizenshipError('');
  }, [citizenship]);

  useEffect(() => {
    setNationalityError('');
  }, [nationality]);

  useEffect(() => {
    setTaxPayingResidentError('');
  }, [isNonIndianTaxPayer]);

  useEffect(() => {
    setTaxPayingCountryIdError('');
  }, [taxPayingCountryId]);

  useEffect(() => {
    setReferenceProofError('');
  }, [referenceProofId]);

  useEffect(() => {
    setReferenceNumberError('');
  }, [referenceNumber]);

  useEffect(() => {
    setPoliticallyExposedError('');
  }, [politicallyExposed]);

  useEffect(() => {
    setOccupationError('');
  }, [occupation]);

  useEffect(() => {
    setSelectedIncomeSourceError('');
  }, [selectedIncomeSourceId]);

  useEffect(() => {
    setAnnualIncomeError('');
  }, [annualIncomeId]);

  useEffect(() => {
    setPanImageError('');
  }, [panImage]);

  useEffect(() => {
    setUserImageError('');
  }, [userImage]);

  useEffect(() => {
    setSignatureImageError('');
  }, [signatureImage]);

  useEffect(() => {
    setPassportImageError('');
  }, [passportImage]);

  // useEffect(() => {
  //   setAddressProofError('');
  // }, [addressProofId]);

  // Function - focus
  const _onFocusAnimation = (val: string) => {
    setFocusId(val);
  };

  // Function - handle blur
  const _onBlurAnimation = () => {
    setFocusId('');
  };

  // Function - handle select
  const _handleSelect = (id: number, type: number) => {
    console.log('selected id :::', id);
    if (type == 1) {
      setGenderId(id);
    } else if (type == 2) {
      setMaritalStatus(id);
    } else if (type == 3) {
      setIsNonIndianTaxPayer(id);
    } else if (type == 4) {
      setPoliticallyExposed(id);
    } else if (type == 5) {
      setAnnualIncomeId(id);
    } else if (type == 6) {
      setIsIndianCitizen(id);
    }
  };

  // Function - handle continue
  const _handleContinue = () => {
    const valid = _validation();
    if (valid == true) {
      setApiLoading(true);
      // navigation.replace('kyc-summary', { step: 2 });
      _saveCustomerDetails();
    }
  };

  // Function - validation function
  // validation
  const _validation = () => {
    if (genderId == null) {
      setGenderError('Please specify your gender');
      return false;
    } else if (maritalStatus == null) {
      setMaritalStatusError('Please select your marital status');
      return false;
    } else if (birthCountryId == null) {
      setBirthCountryError('Please select your birth country');
      return false;
    } else if (birthPlace == '' || birthPlace == null) {
      setBirthPlaceError('Please enter birth place.');
      return false;
    } else if (!/^[A-Za-z\s]+$/.test(birthPlace.trim()) || birthPlace.length < 3) {
      setBirthPlaceError('Invalid place of birth.');
      return false;
    } else if (isIndianCitizen === null) {
      setCitizenError('Please confirm whether you are an Indian citizen.');
      return false;
    } else if (citizenshipId == null && isIndianCitizen === 2) {
      setCitizenshipError('Please select your country.');
      return false;
    } else if (nationalityId == null) {
      setNationalityError('Please select your nationality.');
      return false;
    } else if (isNonIndianTaxPayer === null) {
      setTaxPayingResidentError('Please confirm whether you are an Indian tax payer.');
      return false;
    } else if (isIndianCitizen == 1 && isNonIndianTaxPayer == 1 && taxPayingCountryId == null) {
      setTaxPayingCountryIdError('Please select your country of residence');
      return false;
    } else if (isIndianCitizen == 1 && isNonIndianTaxPayer == 1 && referenceProofId == null) {
      setReferenceProofError('Please select a proof id');
      return false;
    } else if (
      isIndianCitizen == 1 &&
      isNonIndianTaxPayer == 1 &&
      (referenceNumber == '' || referenceNumber == null)
    ) {
      setReferenceNumberError('Please enter the tax reference number');
      if (taxReferenceNumRef.current) {
        taxReferenceNumRef.current.focus();
      }
      return false;
    } else if (isKycCompliant == false && (fatherName == '' || fatherName == null)) {
      setFatherNameError('Please enter your father name');
      if (fatherNameRef.current) {
        fatherNameRef.current.focus();
      }
      return false;
    } else if (politicallyExposed == null) {
      setPoliticallyExposedError('Please confirm whether you are a politically exposed person.');
      return false;
    } else if (occupationId == null) {
      setOccupationError('Please select your occupation');
      return false;
    } else if (selectedIncomeSourceId == null) {
      setSelectedIncomeSourceError('Please select your income source');
      return false;
    } else if (annualIncomeId == null) {
      setAnnualIncomeError('Please enter your annual income');
      return false;
    }
    // else if (addressProofId == null && isNri == true) {
    //   setAddressProofError('Please select the address proof');
    //   return false;
    // }
    // else if ((addressProofImage?.length == 0 || addressProofImage == null) && isNri == true) {
    //   setAddressProofImageError('Please upload address proof image');
    //   return false;
    // }

    if (isKycCompliant == false) {
      if (panImage.length == 0) {
        setPanImageError('Please upload pan image');
        return false;
      } else if (userImage.length == 0) {
        setUserImageError('Please upload user image');
        return false;
      } else if (signatureImage.length == 0) {
        setSignatureImageError('Please upload signature image');
        return false;
      } else if (isNri == true) {
        if (passportImage.length == 0) {
          setPassportImageError('Please upload passport image');
          return false;
        }
      }
    }
    // if (addressProofId == null && isNri == true) {
    //   setAddressProofError('Please select the address proof');
    //   return false;
    // }
    // if ((addressProofImage?.length == 0 || addressProofImage == null) && isNri == true) {
    //   setAddressProofImageError('Please upload address proof image');
    //   return false;
    // }
    return true;
  };

  // Function - handle drop down
  const _handleDropDown = (id: number) => {
    if (id == 1) {
      setCitizenshipModal(true);
    } else if (id == 2) {
      setOccupationModal(true);
    } else if (id == 3) {
      setBirthCountryModal(true);
    } else if (id == 4) {
      setTaxPayingCountryModal(true);
    } else if (id == 5) {
      setReferenceProofModal(true);
    } else if (id == 6) {
      setIncomeSourceModal(true);
    } else if (id == 7) {
      setNationalityModal(true);
    } else if (id == 8) {
      setAnnualIncomeModal(true);
    }
  };

  // Function - handle close
  const _handleClose = (id: number) => {
    if (id == 1) {
      setCitizenshipModal(false);
    } else if (id == 2) {
      setOccupationModal(false);
    } else if (id == 3) {
      setBirthCountryModal(false);
    } else if (id == 4) {
      setTaxPayingCountryModal(false);
    } else if (id == 5) {
      setReferenceProofModal(false);
    } else if (id == 6) {
      setIncomeSourceModal(false);
    } else if (id == 7) {
      setNationalityModal(false);
    } else if (id == 8) {
      setAnnualIncomeModal(false);
    }
  };

  // Function - handle select occupation
  const _handleSelectItem = (item: any, id: number) => {
    if (id == 1) {
      setCitizenshipId(item?.id);
      setCitizenship(item?.name);
      setCitizenshipModal(false);
    } else if (id == 2) {
      setOccupationId(item?.id);
      setOccupation(item?.display_name);
      setOccupationModal(false);
    } else if (id == 3) {
      setBirthCountryId(item?.id);
      setBirthCountry(item?.name);
      setBirthCountryModal(false);
    } else if (id == 4) {
      setTaxPayingCountryId(item?.id);
      setTaxPayingCountry(item?.name);
      setTaxPayingCountryModal(false);
    } else if (id == 5) {
      setReferenceProofId(item?.id);
      setReferenceProof(item?.display_name);
      setReferenceProofModal(false);
    } else if (id == 6) {
      setSelectedIncomeSourceId(item?.id);
      setSelectedIncomeSource(item?.display_name);
      setIncomeSourceModal(false);
    } else if (id == 7) {
      setNationalityId(item?.id);
      setNationality(item?.name);
      setNationalityModal(false);
    } else if (id == 8) {
      setAnnualIncomeId(item?.id);
      setAnnualIncome(item?.display_name);
      setAnnualIncomeModal(false);
    }
    // else if (id == 7) {
    //   setAddressProofId(item?.id);
    //   setAddressProof(item?.display_name);
    //   setAddressProofModal(false);
    // }
  };

  const _handleErrorToast = (message: string) => {
    Toast.show({ type: 'failure', text1: message });
  };

  // handle file select
  function _handleFileSelect(data: any, type: number) {
    console.log('file selector', data, type);

    if (type == 1) {
      setPanImage(data);
      // setPanImageUri(data);
    } else if (type == 2) {
      setUserImage(data);
      // setUserImageUri(data);
    } else if (type == 3) {
      setSignatureImage(data);
      // setSignatureImageUri(data);
    }
    // else if (type == 4) {
    //   setAddressProofImage(data);
    // }
    else if (type == 5) {
      setPassportImage(data);
    }
  }

  // API Function - save customer details
  async function _saveCustomerDetails() {
    const get = false;
    const api = 'kyc/save-customer-details';
    const token = null;
    const params = {
      gender_id: genderId,
      marital_status_id: maritalStatus,
      father_name: fatherName,
      birth_country_id: birthCountryId,
      birth_country: birthCountry,
      birth_place: birthPlace,
      nationality_id: nationalityId,
      nationality: nationality,
      is_indian_citizen: isIndianCitizen == 1 ? true : false,
      citizenship_country_id: citizenshipId,
      citizenship_country: citizenship,
      is_tax_payer_other_country: isNonIndianTaxPayer == 1 ? true : false,
      tax_country_id: taxPayingCountryId,
      tax_paying_country: taxPayingCountry,
      reference_proof_id: referenceProofId,
      reference_proof: referenceProof,
      refrence_proof_number: referenceNumber,
      pep_id: politicallyExposed,
      occupation_id: occupationId,
      occupation: occupation,
      wealth_source_id: selectedIncomeSourceId,
      wealth_source: selectedIncomeSource,
      annual_income_id: annualIncomeId,
      pan_document: panImage,
      photo_document: userImage,
      signature_document: signatureImage,
      passport_url: passportImage,
      // address_proof_url: addressProofImage,
      // address_proof_id: addressProofId,
    };
    try {
      const response = await Service(get, api, params, token);
      console.log(api, '==>', JSON.stringify(response), 'params ==>', JSON.stringify(params));
      if (response.status_code == 200) {
        navigation.replace('kyc-summary');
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
    <SafeAreaView
      style={[Styles.flexGrowOne, Styles.backgroundColorWhite]}
      forceInsets={CONSTANTS.forceInset}
    >
      <Statusbar type={1} />
      <KeyboardAvoidingView
        style={[Styles.flexOne]}
        behavior={Platform.OS === 'ios' ? 'padding' : 'padding'}
        enabled={Platform.OS === 'ios' ? true : keyBoardOffsetHeight != 0}
      >
        <View style={[Styles.paddingHorizontal16, Styles.paddingTop8]}>
          <CustomNavBar navigationEnabled={true} type={1} title="Account Setup" />
        </View>
        <ScrollView
          keyboardShouldPersistTaps={'always'}
          bounces={false}
          overScrollMode="never"
          showsVerticalScrollIndicator={false}
          contentContainerStyle={[Styles.paddingHorizontal16, Styles.paddingBottom20]}
        >
          {/* <CustomNavBar navigationEnabled={true} type={1} title="Account Setup" /> */}
          <View style={[Styles.marginBottom12]}>
            <Text
              style={[
                Styles.poppinsMedium,
                Styles.fontSize16,
                Styles.lineHeight20,
                Styles.colorBlack,
                // Styles.marginBottom4,
              ]}
            >
              Add personal details
            </Text>
            {/* <Text
              style={[
                Styles.poppinsRegular,
                Styles.fontSize14,
                Styles.lineHeight20,
                Styles.colorGraniteGray,
              ]}
            >
              Occupation, income range & more
            </Text> */}
          </View>
          <View style={[Styles.marginVertical8]}>
            <Chips
              type={1}
              data={GENERAL_DATA?.general_data?.genders}
              title="What is your Gender?"
              selectedId={genderId}
              isMandatory={true}
              error={genderError}
              onPress={(id) => _handleSelect(id, 1)}
            />
          </View>
          <View style={[Styles.marginVertical8]}>
            <Chips
              type={1}
              data={GENERAL_DATA?.general_data?.marital_status}
              title="What is your marital status?"
              selectedId={maritalStatus}
              isMandatory={true}
              error={maritalStatusError}
              onPress={(id) => _handleSelect(id, 2)}
            />
          </View>
          {isKycCompliant == false && (
            <View style={[Styles.marginTop8]}>
              <CustomTextInput
                id={'father-name'}
                type={1}
                label="Father name"
                value={fatherName}
                // inputRef={nomineeIdentityNumberRef}
                error={fatherNameError}
                placeHolder="Enter father name"
                isMandatory={true}
                editable={true}
                focusId={focusId}
                secureTextEntry={false}
                returnKeyType="done"
                keyboardType="default"
                autoCapitalize="none"
                autoFocus={false}
                onChangeText={(val) => setFatherName(val)}
                onBlur={() => _onBlurAnimation()}
                onFocus={() => _onFocusAnimation('father-name')}
                autoCompleteType="none"
                onSubmitEditing={() => Keyboard.dismiss()}
              />
            </View>
          )}

          <Text
            style={[
              Styles.marginVertical16,
              Styles.poppinsMedium,
              Styles.fontSize16,
              Styles.lineHeight20,
              Styles.colorBlack,
            ]}
          >
            Nationality & tax
          </Text>
          <View style={[Styles.marginBottom16]}>
            <CustomDropDown
              type={2}
              label={'Birth Country'}
              placeHolder={'Add birth country'}
              isMandatory={true}
              loader={false}
              isDisabled={false}
              data={birthCountry}
              error={birthCountryError}
              onPress={() => _handleDropDown(3)}
            />
          </View>

          <View style={[Styles.marginBottom16]}>
            <CustomTextInput
              id={'birth-place'}
              type={2}
              label="Place of birth"
              value={birthPlace}
              inputRef={birthPlaceRef}
              error={birthPlaceError}
              placeHolder="Enter place of birth"
              isMandatory={true}
              editable={true}
              focusId={focusId}
              secureTextEntry={false}
              returnKeyType="done"
              keyboardType="default"
              autoCapitalize="words"
              autoFocus={false}
              onChangeText={(val) => setBirthPlace(val)}
              onBlur={() => _onBlurAnimation()}
              onFocus={() => _onFocusAnimation('birth-place')}
              autoCompleteType="none"
              onSubmitEditing={() => Keyboard.dismiss()}
            />
          </View>

          <View style={[Styles.marginBottom16]}>
            <Chips
              type={2}
              data={QUESTION_DATA}
              isMandatory={true}
              error={citizenError}
              title="Are you an Indian citizen?"
              selectedId={isIndianCitizen}
              onPress={(id) => _handleSelect(id, 6)}
            />
          </View>

          {isIndianCitizen == 2 && (
            <View style={[Styles.marginBottom16]}>
              <CustomDropDown
                type={2}
                label={'Citizenship'}
                placeHolder={'Add citizenship'}
                isMandatory={true}
                loader={false}
                isDisabled={false}
                data={citizenship}
                error={citizenshipError}
                onPress={() => _handleDropDown(1)}
              />
            </View>
          )}

          <View style={[Styles.marginBottom16]}>
            <CustomDropDown
              type={2}
              label={'Nationality'}
              placeHolder={'Add nationality'}
              isMandatory={true}
              loader={false}
              isDisabled={false}
              data={nationality}
              error={nationalityError}
              onPress={() => _handleDropDown(7)}
            />
          </View>

          <View style={[Styles.marginBottom16]}>
            <Chips
              type={2}
              data={QUESTION_DATA}
              isMandatory={true}
              error={taxPayingResidentError}
              title="Are you a tax-paying resident in any other country?"
              selectedId={isNonIndianTaxPayer}
              onPress={(id) => _handleSelect(id, 3)}
            />
          </View>

          {isNonIndianTaxPayer == 1 && (
            <>
              <View style={[Styles.marginBottom16]}>
                <CustomDropDown
                  type={2}
                  label={'Tax paying country'}
                  placeHolder={'Add tax paying country'}
                  isMandatory={true}
                  loader={false}
                  isDisabled={false}
                  data={taxPayingCountry}
                  error={taxPayingCountryIdError}
                  onPress={() => _handleDropDown(4)}
                />
              </View>
              <View style={[Styles.marginBottom16]}>
                <CustomDropDown
                  type={2}
                  label={'Tax reference proof id'}
                  placeHolder={'Add tax reference proof id'}
                  isMandatory={true}
                  loader={false}
                  isDisabled={false}
                  data={referenceProof}
                  error={referenceProofError}
                  onPress={() => _handleDropDown(5)}
                />
              </View>
              <View style={[Styles.marginBottom16]}>
                <CustomTextInput
                  id={'reference-number'}
                  type={2}
                  label="Tax reference number"
                  value={referenceNumber}
                  inputRef={taxReferenceNumRef}
                  error={referenceNumberError}
                  placeHolder="Enter tax reference number"
                  isMandatory={true}
                  editable={true}
                  focusId={focusId}
                  secureTextEntry={false}
                  returnKeyType="done"
                  keyboardType="default"
                  autoCapitalize="characters"
                  autoFocus={false}
                  onChangeText={(val) => setReferenceNumber(val)}
                  onBlur={() => _onBlurAnimation()}
                  onFocus={() => _onFocusAnimation('reference-number')}
                  autoCompleteType="none"
                  onSubmitEditing={() => Keyboard.dismiss()}
                />
              </View>
            </>
          )}

          <View style={[Styles.marginBottom8]}>
            <Chips
              type={2}
              data={GENERAL_DATA?.general_data?.politically_exposed_type}
              isMandatory={true}
              error={politicallyExposedError}
              title="Are you a politically exposed person?"
              selectedId={politicallyExposed}
              onPress={(id) => _handleSelect(id, 4)}
            />
          </View>

          <Text
            style={[
              Styles.marginVertical16,
              Styles.poppinsMedium,
              Styles.fontSize16,
              Styles.lineHeight20,
              Styles.colorBlack,
            ]}
          >
            Occupation details
          </Text>
          <View style={[Styles.marginBottom16]}>
            <CustomDropDown
              type={1}
              label={'What is your occupation?'}
              placeHolder={'Add occupation'}
              isMandatory={true}
              loader={false}
              isDisabled={false}
              data={occupation}
              error={occupationError}
              onPress={() => _handleDropDown(2)}
            />
          </View>

          <View style={[Styles.marginBottom16]}>
            <CustomDropDown
              type={1}
              label={'What is your income source?'}
              placeHolder={'Add income source'}
              isMandatory={true}
              loader={false}
              isDisabled={false}
              data={selectedIncomeSource}
              error={selectedIncomeSourceError}
              onPress={() => _handleDropDown(6)}
            />
          </View>

          <View style={[Styles.marginBottom16]}>
            <CustomDropDown
              type={1}
              label={'What is your annual income?'}
              placeHolder={'Annual income'}
              isMandatory={true}
              loader={false}
              isDisabled={false}
              data={annualIncome}
              error={annualIncomeError}
              onPress={() => _handleDropDown(8)}
            />
          </View>

          {isKycCompliant == false && (
            <View style={[Styles.marginTop16]}>
              <Text
                style={[
                  Styles.poppinsMedium,
                  Styles.fontSize16,
                  Styles.lineHeight20,
                  Styles.colorTextBlack,
                  Styles.marginBottom4,
                ]}
              >
                Attach your documents
              </Text>
              <Text
                style={[
                  Styles.poppinsRegular,
                  Styles.fontSize12,
                  Styles.lineHeight18,
                  Styles.colorGraniteGray,
                  Styles.marginBottom16,
                ]}
              >
                Add your documents here and you can upload only JPG, PNG, PDF with max 5MB
              </Text>
              <View style={[Styles.marginBottom16]}>
                <FileSelector
                  type={1}
                  docType={'pdf'}
                  label={'PAN'}
                  fileName={panImage}
                  error={panImageError}
                  mandatory={true}
                  onRemoveDoc={() => setPanImage('')}
                  onToastError={_handleErrorToast}
                  onSelect={_handleFileSelect}
                />
              </View>

              <View style={[Styles.marginBottom16]}>
                <FileSelector
                  type={2}
                  docType={'image'}
                  label={'photo'}
                  fileName={userImage}
                  error={userImageError}
                  mandatory={true}
                  onRemoveDoc={() => setUserImage('')}
                  onToastError={_handleErrorToast}
                  onSelect={_handleFileSelect}
                />
              </View>

              <View style={[Styles.marginBottom16]}>
                <FileSelector
                  type={3}
                  docType={'pdf'}
                  label={'signature'}
                  fileName={signatureImage}
                  error={signatureImageError}
                  mandatory={true}
                  onRemoveDoc={() => setSignatureImage('')}
                  onToastError={_handleErrorToast}
                  onSelect={_handleFileSelect}
                />
              </View>

              {isNri == true && (
                <FileSelector
                  type={5}
                  docType={'pdf'}
                  label={'Attach your Passport'}
                  fileName={passportImage}
                  error={passportImageError}
                  mandatory={true}
                  onRemoveDoc={() => setPassportImage('')}
                  onToastError={_handleErrorToast}
                  onSelect={_handleFileSelect}
                />
              )}
            </View>
          )}

          {/* {isNri == true && (
            <View style={[isKycCompliant == false && Styles.marginTop16]}>
              <CustomDropDown
                type={1}
                label={'Select address proof'}
                placeHolder={'Select your address proof'}
                isMandatory={true}
                loader={false}
                isDisabled={false}
                data={addressProof}
                error={addressProofError}
                onPress={() => _handleDropDown(7)}
              />
              <FileSelector
                type={4}
                docType={'image'}
                label={'Attach your address proof'}
                fileName={addressProofImage}
                error={addressProofImageError}
                mandatory={true}
                onRemoveDoc={() => setAddressProofImage('')}
                onToastError={_handleErrorToast}
                onSelect={_handleFileSelect}
              />
            </View>
          )} */}
          <View style={[Styles.marginTop16]}>
            <PrimaryButton
              type={1}
              loading={apiLoading}
              isDisabled={apiLoading}
              card={false}
              label="Continue"
              onPress={_handleContinue}
            />
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
      {/* drop down modal */}
      {occupationModal == true && (
        <DropDownModal
          show={occupationModal}
          id={2}
          label="Please select occupation"
          data={GENERAL_DATA?.general_data?.occupation}
          type={1}
          selectedId={occupationId}
          searchInput={false}
          loader={false}
          onSelection={(item) => _handleSelectItem(item, 2)}
          onClose={() => _handleClose(2)}
        />
      )}
      {/* drop down modal */}
      {citizenshipModal == true && (
        <DropDownModal
          show={citizenshipModal}
          id={1}
          label="Please select citizenship country"
          data={filteredCountries}
          type={1}
          selectedId={citizenshipId}
          searchInput={true}
          loader={false}
          onSelection={(item) => _handleSelectItem(item, 1)}
          onClose={() => _handleClose(1)}
        />
      )}

      {/* drop down modal */}
      {birthCountryModal == true && (
        <DropDownModal
          show={birthCountryModal}
          id={3}
          label="Please select birth country"
          data={GENERAL_DATA?.country_data}
          type={1}
          selectedId={birthCountryId}
          searchInput={true}
          loader={false}
          onSelection={(item) => _handleSelectItem(item, 3)}
          onClose={() => _handleClose(3)}
        />
      )}

      {/* drop down modal */}
      {showTaxPayingCountryModal == true && (
        <DropDownModal
          show={showTaxPayingCountryModal}
          id={4}
          label="Please select tax paying country"
          data={filteredCountries}
          type={1}
          selectedId={taxPayingCountryId}
          searchInput={true}
          loader={false}
          onSelection={(item) => _handleSelectItem(item, 4)}
          onClose={() => _handleClose(4)}
        />
      )}

      {/* drop down modal */}
      {referenceProofModal == true && (
        <DropDownModal
          show={referenceProofModal}
          id={5}
          label="Please select tax reference proof"
          data={GENERAL_DATA?.general_data?.fatca_verification}
          type={1}
          selectedId={referenceProofId}
          searchInput={false}
          loader={false}
          onSelection={(item) => _handleSelectItem(item, 5)}
          onClose={() => _handleClose(5)}
        />
      )}

      {/* drop down modal */}
      {incomeSourceModal == true && (
        <DropDownModal
          show={incomeSourceModal}
          id={6}
          label="Please select income source"
          data={GENERAL_DATA?.general_data?.source_of_wealths}
          type={1}
          selectedId={selectedIncomeSourceId}
          searchInput={false}
          loader={false}
          onSelection={(item) => _handleSelectItem(item, 6)}
          onClose={() => _handleClose(6)}
        />
      )}

      {/* drop down modal */}
      {nationalityModal == true && (
        <DropDownModal
          show={nationalityModal}
          id={1}
          label="Please select citizenship country"
          data={GENERAL_DATA?.country_data}
          type={1}
          selectedId={nationalityId}
          searchInput={true}
          loader={false}
          onSelection={(item) => _handleSelectItem(item, 7)}
          onClose={() => _handleClose(7)}
        />
      )}

      {/* drop down modal */}
      {annualIncomeModal == true && (
        <DropDownModal
          show={annualIncomeModal}
          id={1}
          label="Please select annual income"
          data={GENERAL_DATA?.general_data?.annual_income}
          type={1}
          selectedId={annualIncomeId}
          searchInput={false}
          loader={false}
          onSelection={(item) => _handleSelectItem(item, 8)}
          onClose={() => _handleClose(8)}
        />
      )}
    </SafeAreaView>
  );
};

export default AddPersonalDetails;
