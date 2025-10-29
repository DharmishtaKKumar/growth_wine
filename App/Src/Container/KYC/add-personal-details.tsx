/* File : add-personal-details.tsx
 * Description :add personal details screen
 * Author URI : https://evoqins.com
 * Integrations :NIL
 * Version : v1.1
 */
import React, { useEffect, useState } from 'react';
import { View, Text, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StackNavigationProp } from '@react-navigation/stack';
import { useNavigation } from '@react-navigation/native';

// manual import
import { Styles } from '../../../Theme';
import { Statusbar } from '../../Component/Statusbar';
import { CustomNavBar } from '../../Component/Header';
import { PrimaryButton } from '../../Component/Button';
import { Chips } from '../../Component/Chips';
import { CustomDropDown } from '../../Component/FormElements';
import { DropDownModal } from '../../Component/Modal';
import { useSelector } from 'react-redux';
import { Service } from '../../../Service';
import Toast from 'react-native-toast-message';

// Define the parameter types for each screen in the stack
type RootStackParamList = {
  'kyc-summary': { step: number };
};

type NavigationType = StackNavigationProp<RootStackParamList>;

const TAX_RESIDENT = [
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
  // const occupationRef = useRef<TextInput>(null);

  const GENERAL_DATA = useSelector((state: any) => state.Reducer.GENERAL_DATA);

  // useState variables
  const [genderId, setGenderId] = useState<number | null>(null);
  const [genderError, setGenderError] = useState<string>('');
  const [maritalStatus, setMaritalStatus] = useState<number | null>(null);
  const [maritalStatusError, setMaritalStatusError] = useState<string>('');
  const [citizenshipModal, setCitizenshipModal] = useState<boolean>(false);
  const [citizenshipId, setCitizenshipId] = useState<number | null>(null);
  const [citizenship, setCitizenship] = useState<string>('');
  const [citizenshipError, setCitizenshipError] = useState<string>('');
  const [taxPayingResident, setTaxPayingResident] = useState<number | null>(null);
  const [taxPayingResidentError, setTaxPayingResidentError] = useState<string>('');
  const [birthCountryModal, setBirthCountryModal] = useState<boolean>(false);
  const [birthCountryId, setBirthCountryId] = useState<number | null>(null);
  const [birthCountry, setBirthCountry] = useState<string>('');
  const [birthCountryError, setBirthCountryError] = useState<string>('');
  const [politicallyExposed, setPoliticallyExposed] = useState<number | null>(null);
  const [politicallyExposedError, setPoliticallyExposedError] = useState<string>('');
  const [annualIncome, setAnnualIncome] = useState<number | null>(null);
  const [annualIncomeError, setAnnualIncomeError] = useState<string>('');
  const [occupation, setOccupation] = useState<string>('');
  const [occupationId, setOccupationId] = useState<number | null>(null);
  const [occupationError, setOccupationError] = useState<string>('');
  const [occupationModal, setOccupationModal] = useState<boolean>(false);
  const [apiLoading, setApiLoading] = useState<boolean>(false);

  // reset errors
  useEffect(() => {
    setGenderError('');
  }, [genderId]);

  useEffect(() => {
    setMaritalStatusError('');
  }, [maritalStatus]);

  useEffect(() => {
    setCitizenshipError('');
  }, [citizenship]);

  useEffect(() => {
    setBirthCountryError('');
  }, [birthCountryId]);

  useEffect(() => {
    setTaxPayingResidentError('');
  }, [taxPayingResident]);

  useEffect(() => {
    setPoliticallyExposedError('');
  }, [politicallyExposed]);

  useEffect(() => {
    setOccupationError('');
  }, [occupation]);

  useEffect(() => {
    setAnnualIncomeError('');
  }, [annualIncome]);

  // Function - handle select
  const _handleSelect = (id: number, type: number) => {
    console.log('selected id :::', id);
    if (type == 1) {
      setGenderId(id);
    } else if (type == 2) {
      setMaritalStatus(id);
    } else if (type == 3) {
      setTaxPayingResident(id);
    } else if (type == 4) {
      setPoliticallyExposed(id);
    } else if (type == 5) {
      setAnnualIncome(id);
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
  const _validation = () => {
    if (genderId == null) {
      setGenderError('Please specify your gender.');
      return false;
    } else if (maritalStatus == null) {
      setMaritalStatusError('Please specify your marital status.');
      return false;
    } else if (birthCountryId == null) {
      setBirthCountryError('Please enter your birth country.');
      return false;
    } else if (citizenshipId == null) {
      setCitizenshipError('Please enter your citizenship.');
      return false;
    } else if (taxPayingResident == null) {
      setTaxPayingResidentError(
        'Please specify whether you are a tax-paying resident in any other country.',
      );
      return false;
    } else if (politicallyExposed == null) {
      setPoliticallyExposedError('Please specify whether you are politically exposed.');
      return false;
    } else if (occupation == null || occupation.length == 0) {
      setOccupationError('Please add your occupation.');
      return false;
    } else if (annualIncome == null) {
      setAnnualIncomeError('Please mention your annual income.');
      return false;
    }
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
      setOccupation(item?.name);
      setOccupationModal(false);
    } else if (id == 3) {
      setBirthCountryId(item?.id);
      setBirthCountry(item?.name);
      setBirthCountryModal(false);
    }
  };

  // API Function - save customer details
  async function _saveCustomerDetails() {
    const get = false;
    const api = 'kyc/save-customer-details';
    const token = null;
    const params = {
      pep: politicallyExposed,
      birth_country: birthCountryId,
      birth_country_other: null,
      birth_city: null,
      occupation: occupationId,
      citizenship: citizenshipId,
      citizenship_other: null,
      nationality: null,
      nationality_other: null,
      anual_income: annualIncome,
      tax_resident: taxPayingResident == 2 ? true : false,
    };
    try {
      const response = await Service(get, api, params, token);
      console.log(api, '==>', JSON.stringify(response), 'params ==>', JSON.stringify(params));
      if (response.status_code == 200) {
        navigation.replace('kyc-summary', { step: 2 });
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
              Add personal details
            </Text>
            <Text
              style={[
                Styles.poppinsRegular,
                Styles.fontSize14,
                Styles.lineHeight20,
                Styles.colorGraniteGray,
              ]}
            >
              Occupation, income range & more
            </Text>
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
          {/* <View style={[Styles.marginBottom16]}>
            <CustomTextInput
              id="citizenship"
              type={2}
              label="Citizenship"
              isMandatory={true}
              value={citizenship}
              inputRef={citizenshipRef}
              error={citizenshipError}
              placeHolder="Add citizenship"
              editable={true}
              focusId={focusId}
              secureTextEntry={false}
              returnKeyType="done"
              keyboardType="default"
              autoCapitalize="words"
              autoFocus={false}
              onChangeText={(val) => setCitizenship(val)}
              onBlur={() => _onBlurAnimation()}
              onFocus={() => _onFocusAnimation('citizenship')}
              autoCompleteType="none"
              onSubmitEditing={() => citizenshipRef.current?.focus()}
            />
          </View> */}
          <View style={[Styles.marginBottom16]}>
            <Chips
              type={2}
              data={TAX_RESIDENT}
              isMandatory={true}
              error={taxPayingResidentError}
              title="Are you a tax-paying resident in any other country?"
              selectedId={taxPayingResident}
              onPress={(id) => _handleSelect(id, 3)}
            />
          </View>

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
            <Chips
              type={1}
              data={GENERAL_DATA?.general_data?.annual_income}
              isMandatory={true}
              error={annualIncomeError}
              title="What is your annual income?"
              selectedId={annualIncome}
              onPress={(id) => _handleSelect(id, 5)}
            />
          </View>
          {/* <FileSelector label='PAN'/> */}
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

        {/* drop down modal */}
        {occupationModal == true && (
          <DropDownModal
            show={occupationModal}
            id={1}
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
            data={GENERAL_DATA?.country_data}
            type={1}
            selectedId={citizenshipId}
            searchInput={false}
            loader={false}
            onSelection={(item) => _handleSelectItem(item, 1)}
            onClose={() => _handleClose(1)}
          />
        )}

        {/* drop down modal */}
        {birthCountryModal == true && (
          <DropDownModal
            show={birthCountryModal}
            id={1}
            label="Please select birth country"
            data={GENERAL_DATA?.country_data}
            type={1}
            selectedId={birthCountryId}
            searchInput={false}
            loader={false}
            onSelection={(item) => _handleSelectItem(item, 3)}
            onClose={() => _handleClose(3)}
          />
        )}
      </View>
    </SafeAreaView>
  );
};

export default AddPersonalDetails;
