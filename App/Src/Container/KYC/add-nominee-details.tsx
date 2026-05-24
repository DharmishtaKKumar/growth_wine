/* File : add-nominee-details.tsx
 * Description :add nominee details screen
 * Author URI : https://evoqins.com
 * Integrations :NIL
 * Version : v1.1
 */
import React, { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import {
  View,
  Text,
  ScrollView,
  BackHandler,
  KeyboardAvoidingView,
  Platform,
  Keyboard,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StackNavigationProp } from '@react-navigation/stack';
import { useIsFocused, useNavigation } from '@react-navigation/native';

// manual import
import { PrimaryButton } from '../../Component/Button';
import { Service } from '../../../Service';
import Toast from 'react-native-toast-message';
import { _formatDate, _getAge } from '../../../Helper';
import { AddNomineeCard } from '../../Component/Cards';
import { COLORS, CONSTANTS, Styles } from '../../../Theme';
import { RadioGroup } from '../../Component/FormElements';
import { TouchableOpacity } from 'react-native';
import { scaleWidth } from '../../../Helper/responsive';
import Icon from '../../../Assets/icon';

// Define the parameter types for each screen in the stack
type RootStackParamList = {
  'kyc-summary': undefined;
};

type NavigationType = StackNavigationProp<RootStackParamList>;

const EMPTY_NOMINEE = [
  {
    nominee_id: null,
    nominee_name: null,
    relation_id: null,
    relation: null,
    nominee_dob: null,
    dob_str: null,
    allocation: 100,
    identity_proof_type: null,
    identity_proof_type_text: null,
    identity_proof_number: null,
    nominee_address: {
      address_line_1: null,
      state_id: null,
      state_name: null,
      city_id: null,
      city: null,
      pincode: null,
      country_id: 103,
      country: 'India',
    },
    contact_detail: {
      email: null,
      country_code: '+91',
      phone_number: null,
    },
    guardian_name: null,
    guardian_dob: null,
    guardian_relationship_id: null,
    guardian_relationship: null,
    guardian_id_proof_type: null,
    guardian_id_proof_type_text: null,
    guardian_id_proof_number: null,
    guardian_contact_detail: {
      email: null,
      country_code: '+91',
      phone_number: null,
    },
    guardian_address: {
      address_line_1: null,
      state_id: null,
      state_name: null,
      city_id: null,
      city: null,
      pincode: null,
      country_id: 103,
      country: 'India',
    },
    opt_in: true,
  },
];

const AddNomineeDetails: React.FC = () => {
  // useNavigation variable
  const navigation = useNavigation<NavigationType>();

  const isFocused = useIsFocused();

  // useSelector variable
  const GENERAL_DATA = useSelector((state: any) => state.Reducer.GENERAL_DATA);
  const SIGNUP_PROGRESS_DATA = useSelector((state: any) =>
    state.Reducer.SIGNUP_PROGRESS_DATA ? state.Reducer.SIGNUP_PROGRESS_DATA : null,
  );

  // useState variables
  const [step, setStep] = useState<number>(1);
  // const [nomineeStatus, setNomineeStatus] = useState<number>(1); // 1 --> new nominee 2 --> nominee exist
  const [nomineeData, setNomineeData] = useState<any>([]);
  const [apiLoading, setApiLoading] = useState<boolean>(false);
  const [states, setStates] = useState<any>([]);
  const [nomineeErrors, setNomineeErrors] = useState<any>([]);
  const [nomineeVisibility, setNomineeVisibility] = useState<number>(
    GENERAL_DATA?.general_data?.nominations_info_visibility[0]?.id,
  );
  const [keyBoardOffsetHeight, setKeyboardOffsetHeight] = useState<number>(0);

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

  // back handler
  useEffect(() => {
    const backHandler = BackHandler.addEventListener('hardwareBackPress', _handleBack);
    return () => backHandler.remove();
  }, [step]);

  useEffect(() => {
    _getStates();
  }, [isFocused]);

  useEffect(() => {
    console.log('Updated nomineeData:', nomineeData);
    if (SIGNUP_PROGRESS_DATA?.kyc_data?.is_nominee_available == true) {
      // setNomineeStatus(2);
      setNomineeData(SIGNUP_PROGRESS_DATA?.kyc_data?.nominee);
    } else {
      // setNomineeStatus(1);
      setNomineeVisibility(GENERAL_DATA?.general_data?.nominations_info_visibility[0]?.id);
      if (nomineeData.length == 0) {
        setNomineeData(EMPTY_NOMINEE);
      } else {
        setNomineeData([...nomineeData]);
      }
    }
  }, [SIGNUP_PROGRESS_DATA]);

  // Function - handle next
  const _handleNext = () => {
    Keyboard.dismiss();
    const valid = _validateNomineeData();

    if (valid) {
      if (step < 3) {
        const new_step = step + 1;
        setStep(new_step);
        console.log('nominee data::', nomineeData);
      } else {
        // navigation.replace('kyc-summary');
        setApiLoading(true);
        _addNominee();
      }
    }
  };

  // Function handle state visibility
  const _handleSelectStatementVisibility = (id: number) => {
    setNomineeVisibility(id);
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

  const _handleGoBack = () => {
    navigation.goBack();
  };

  // Function handle nominee data
  const _handleNomineeData = (data: any, index: any) => {
    console.log('data:::::==>', JSON.stringify(data));
    const temp_data = [...nomineeData];
    temp_data[index] = data;
    setNomineeData(temp_data);
  };

  // Function - validation
  const _validateNomineeData = () => {
    const local_nominees = nomineeData;
    console.log('local_nominees', local_nominees);
    setNomineeErrors([]);
    const nominee_validation = [];
    let nominee_errors = {};
    let validation_status = false;
    for (let i = 0; i < local_nominees.length; i++) {
      const mob_regex = /^[6-9]{1}[0-9]{9}$/;
      const email_regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      const pan_regex = /^[A-Z]{5}[0-9]{4}[A-Z]$/;
      const adhar_regex = /^[0-9]{4}$/;
      const passport_regex = /^[A-Za-z0-9]/;
      const driving_license_regex = /^[A-Za-z0-9]/;
      nominee_errors = {};
      let nominee_age = null;
      if (local_nominees[i]['nominee_dob'] != null) {
        const new_date = _formatDate(local_nominees[i]['nominee_dob']);
        const formatted_date = new Date(new_date);
        nominee_age = _getAge(formatted_date);
      }
      if (step == 1) {
        if (
          local_nominees[i]['nominee_name'] == null ||
          local_nominees[i]['nominee_name'].length == 0
        ) {
          nominee_errors = {
            index: i,
            nomineeName: 'Please enter nominee Name.',
          };
        } else if (!/^[A-Za-z\s]+$/.test(local_nominees[i]['nominee_name'])) {
          nominee_errors = {
            index: i,
            nomineeName: 'Name should contain only letters and spaces',
          };
        } else if (
          local_nominees[i]['relation_id'] == '' ||
          local_nominees[i]['relation_id'] == null
        ) {
          nominee_errors = {
            index: i,
            relation: 'Relation is required',
          };
        } else if (local_nominees[i]['nominee_dob'] == null) {
          nominee_errors = {
            index: i,
            dob: 'Date of birth is required',
          };
        } else if (
          local_nominees[i]['allocation'] == null ||
          local_nominees[i]['allocation'] == 0
        ) {
          nominee_errors = {
            index: i,
            allocation: 'Allocation is required',
          };
        }
      } else if (step == 2) {
        if (nominee_age < 18) {
          if (
            local_nominees[i]['guardian_name'] == undefined ||
            local_nominees[i]['guardian_name'] == null ||
            local_nominees[i]['guardian_name'].length == 0
          ) {
            nominee_errors = {
              index: i,
              guardianName: 'Guardian name is required',
            };
          } else if (!/^[A-Za-z\s]+$/.test(local_nominees[i]['guardian_name'])) {
            nominee_errors = {
              index: i,
              guardianName: 'Name should contain only letters and spaces.',
            };
          } else if (
            local_nominees[i]['guardian_relationship'] == null ||
            local_nominees[i]['guardian_relationship'].length == 0
          ) {
            nominee_errors = {
              index: i,
              guardianRelationship: 'Choose guardian relation with nominee',
            };
          } else if (
            local_nominees[i]['guardian_dob'] == null ||
            local_nominees[i]['guardian_dob'].length == 0
          ) {
            nominee_errors = {
              index: i,
              guardianDob: 'Guardian dob is required',
            };
          } else if (
            local_nominees[i]['guardian_id_proof_type'] == '' ||
            local_nominees[i]['guardian_id_proof_type'] == null
          ) {
            nominee_errors = {
              index: i,
              guardianIdProofId: 'Identity document is required',
            };
          } else if (
            local_nominees[i]['guardian_id_proof_number'] == '' ||
            local_nominees[i]['guardian_id_proof_number'] == null
          ) {
            nominee_errors = {
              index: i,
              guardianIdentityNumber: 'Identity document number is required',
            };
          } else if (/[^A-Za-z0-9]/.test(local_nominees[i]['guardian_id_proof_number'])) {
            nominee_errors = {
              index: i,
              guardianIdentityNumber: 'ID number should not contain spaces or special characters.',
            };
          } else if (
            local_nominees[i]['guardian_id_proof_type_text'] === 'PAN' &&
            !pan_regex.test(local_nominees[i]['guardian_id_proof_number'])
          ) {
            nominee_errors = {
              index: i,
              guardianIdentityNumber: 'Enter a valid PAN number (e.g., ABCDE1234F)',
            };
          } else if (
            local_nominees[i]['guardian_id_proof_type_text'] === 'AADHAR' &&
            !adhar_regex.test(local_nominees[i]['guardian_id_proof_number'])
          ) {
            nominee_errors = {
              index: i,
              guardianIdentityNumber: 'Enter a valid aadhaar number.',
            };
          } else if (
            local_nominees[i]['guardian_id_proof_type_text'] === 'PASSPORT' &&
            !passport_regex.test(local_nominees[i]['guardian_id_proof_number'])
          ) {
            nominee_errors = {
              index: i,
              guardianIdentityNumber: 'Enter a valid passport number.',
            };
          } else if (
            local_nominees[i]['guardian_id_proof_type_text'] === 'DRIVING_LICENSE' &&
            !driving_license_regex.test(local_nominees[i]['guardian_id_proof_number'])
          ) {
            nominee_errors = {
              index: i,
              guardianIdentityNumber: 'Enter a valid driving license number.',
            };
          } else if (
            local_nominees[i].guardian_contact_detail.phone_number == null ||
            local_nominees[i].guardian_contact_detail.phone_number == 0
          ) {
            nominee_errors = {
              index: i,
              guardianPhone: 'Phone number is required',
            };
          } else if (
            SIGNUP_PROGRESS_DATA.kyc_data.is_nri == false &&
            !mob_regex.test(local_nominees[i].guardian_contact_detail.phone_number)
          ) {
            nominee_errors = {
              index: i,
              guardianPhone: 'Invalid phone number',
            };
          } else if (
            local_nominees[i].guardian_contact_detail.email == null ||
            local_nominees[i].guardian_contact_detail.email == ''
          ) {
            nominee_errors = {
              index: i,
              guardianEmail: 'Email is required',
            };
          } else if (!email_regex.test(local_nominees[i].guardian_contact_detail.email)) {
            nominee_errors = {
              index: i,
              guardianEmail: 'Invalid email',
            };
          }
        } else {
          if (
            local_nominees[i]['identity_proof_type'] == '' ||
            local_nominees[i]['identity_proof_type'] == null
          ) {
            nominee_errors = {
              index: i,
              nomineeIdProof: 'Identity document is required',
            };
          } else if (
            local_nominees[i]['identity_proof_number'] == '' ||
            local_nominees[i]['identity_proof_number'] == null
          ) {
            nominee_errors = {
              index: i,
              nomineeIdentityNumber: 'Identity document number is required',
            };
          } else if (/[^A-Za-z0-9]/.test(local_nominees[i]['identity_proof_number'])) {
            nominee_errors = {
              index: i,
              nomineeIdentityNumber: 'ID number should not contain spaces or special characters.',
            };
          } else if (
            local_nominees[i]['identity_proof_type'] === 346 &&
            !pan_regex.test(local_nominees[i]['identity_proof_number'])
          ) {
            nominee_errors = {
              index: i,
              nomineeIdentityNumber: 'Enter a valid PAN number (e.g., ABCDE1234F)',
            };
          } else if (
            local_nominees[i].contact_detail.phone_number == null ||
            local_nominees[i].contact_detail.phone_number == 0
          ) {
            nominee_errors = {
              index: i,
              nomineePhone: 'Phone number is required',
            };
          } else if (
            local_nominees[i].contact_detail.phone_number != null &&
            !local_nominees[i].contact_detail.phone_number.match(mob_regex) &&
            SIGNUP_PROGRESS_DATA.kyc_data.is_nri == false
          ) {
            nominee_errors = {
              index: i,
              nomineePhone: 'Invalid phone number',
            };
          } else if (
            local_nominees[i].contact_detail.email == null ||
            local_nominees[i].contact_detail.email == ''
          ) {
            nominee_errors = {
              index: i,
              nomineeEmail: 'Email is required',
            };
          } else if (!local_nominees[i]['contact_detail']['email'].match(email_regex)) {
            nominee_errors = {
              index: i,
              nomineeEmail: 'Email is not valid',
            };
          }
        }
      } else {
        if (nominee_age < 18) {
          if (
            local_nominees[i].guardian_address.address_line_1 == null ||
            local_nominees[i].guardian_address.address_line_1 == ''
          ) {
            nominee_errors = {
              index: i,
              guardianAddressLineOne: 'Address line 1 is required',
            };
          } else if (
            local_nominees[i].guardian_address.country == null ||
            local_nominees[i].guardian_address.country == ''
          ) {
            nominee_errors = {
              index: i,
              guardianCountry: 'Country is required',
            };
          } else if (
            local_nominees[i].guardian_address.state_name == null ||
            local_nominees[i].guardian_address.state_name == ''
          ) {
            nominee_errors = {
              index: i,
              guardianState: 'State is required',
            };
          } else if (!/^[A-Za-z\s]+$/.test(local_nominees[i].guardian_address.state_name)) {
            nominee_errors = {
              index: i,
              guardianState: 'State should contain only letters',
            };
          } else if (
            local_nominees[i].guardian_address.city == null ||
            local_nominees[i].guardian_address.city == ''
          ) {
            nominee_errors = {
              index: i,
              guardianCity: 'City is required',
            };
          } else if (!/^[A-Za-z\s]+$/.test(local_nominees[i].guardian_address.city)) {
            nominee_errors = {
              index: i,
              guardianCity: 'City should contain only letters',
            };
          } else if (
            local_nominees[i].guardian_address.pincode == null ||
            local_nominees[i].guardian_address.pincode == ''
          ) {
            nominee_errors = {
              index: i,
              guardianPincode: 'PIN number is required',
            };
          }
        } else {
          if (
            local_nominees[i].nominee_address.address_line_1 == null ||
            local_nominees[i].nominee_address.address_line_1 == ''
          ) {
            nominee_errors = {
              index: i,
              nomineeAddressLineOne: 'Address line 1 is required',
            };
          } else if (
            local_nominees[i].nominee_address.country == null ||
            local_nominees[i].nominee_address.country == ''
          ) {
            nominee_errors = {
              index: i,
              nomineeCountry: 'Country is required',
            };
          } else if (
            local_nominees[i].nominee_address.state_name == null ||
            local_nominees[i].nominee_address.state_name == ''
          ) {
            nominee_errors = {
              index: i,
              nomineeState: 'State is required',
            };
          } else if (!/^[A-Za-z\s]+$/.test(local_nominees[i].nominee_address.state_name)) {
            nominee_errors = {
              index: i,
              nomineeState: 'State should contain only letters',
            };
          } else if (
            local_nominees[i].nominee_address.city == null ||
            local_nominees[i].nominee_address.city == ''
          ) {
            nominee_errors = {
              index: i,
              nomineeCity: 'City is required',
            };
          } else if (!/^[A-Za-z\s]+$/.test(local_nominees[i].nominee_address.city)) {
            nominee_errors = {
              index: i,
              nomineeCity: 'City should contain only letters',
            };
          } else if (
            local_nominees[i].nominee_address.pincode == null ||
            local_nominees[i].nominee_address.pincode == ''
          ) {
            nominee_errors = {
              index: i,
              nomineePincode: 'PIN number is required',
            };
          }
        }
      }
      if (Object.keys(nominee_errors).length != 0) {
        nominee_validation.push(nominee_errors);
        break;
      }
    }
    validation_status = nominee_validation.length == 0;
    setNomineeErrors(nominee_validation);
    return validation_status;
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

  // API Function - add nominee
  async function _addNominee() {
    const get = false;
    const api = 'kyc/add-nominee';
    const token = null;
    const params = {
      // is_nominee_available: nomineeStatus == 1 ? false : true,
      is_nominee_available: true,
      nominations_info_visibility: nomineeVisibility,
      nominee: nomineeData,
    };
    try {
      const response = await Service(get, api, params, token);
      console.log(api, '==>', JSON.stringify(response), 'params ==>', JSON.stringify(params));
      if (response?.status_code == 200) {
        navigation.replace('kyc-summary');
      } else {
        Toast.show({ type: 'failure', text1: response?.message });
      }
      setApiLoading(false);
    } catch (err) {
      console.log('Something went wrong.', err);
      setApiLoading(false);
    }
  }

  return (
    <SafeAreaView
      style={[Styles.flexGrowOne, Styles.backgroundColorModal]}
      forceInsetss={CONSTANTS.forceInset}
    >
      <KeyboardAvoidingView
        behavior="padding"
        enabled={Platform.OS === 'ios' ? true : keyBoardOffsetHeight != 0}
        style={[Styles.flexOne]}
      >
        <View style={[Styles.flexOne, Styles.justifyFlexEnd]}>
          <View
            style={[
              Styles.FullWidth,
              Styles.backgroundColorWhite,
              Styles.borderTopLeftRadius24,
              Styles.borderTopRightRadius24,
              Styles.padding16,
              Styles.paddingTop24,
              { maxHeight: '75%' },
            ]}
          >
            <View style={[Styles.rowSpaceCenter]}>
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
              <TouchableOpacity
                activeOpacity={0.8}
                hitSlop={{ right: 15, bottom: 15, top: 15, left: 15 }}
                onPress={_handleGoBack}
              >
                <Icon name={'close'} size={scaleWidth(16)} color={COLORS.DAVY_GREY} />
              </TouchableOpacity>
            </View>

            <ScrollView bounces={false} overScrollMode="never" showsVerticalScrollIndicator={false}>
              <View>
                {nomineeData?.map((item: any, index: number) => {
                  return (
                    <View key={index}>
                      <AddNomineeCard
                        step={step}
                        data={item}
                        relationData={GENERAL_DATA?.general_data?.kyc_relationship}
                        documentType={GENERAL_DATA?.general_data?.nominee_identity_proof}
                        countries={GENERAL_DATA?.country_data}
                        states={states}
                        error={nomineeErrors}
                        index={index}
                        updatedData={_handleNomineeData}
                      />
                    </View>
                  );
                })}
                {step == 3 && (
                  <View style={[Styles.marginBottom20]}>
                    <RadioGroup
                      data={GENERAL_DATA?.general_data?.nominations_info_visibility}
                      isMandatory={true}
                      label={'Nominee visibility on account statement'}
                      selectedItem={nomineeVisibility}
                      onSelectItem={_handleSelectStatementVisibility}
                    />
                  </View>
                )}
              </View>
            </ScrollView>
            <View>
              <PrimaryButton
                type={1}
                loading={apiLoading}
                isDisabled={apiLoading}
                card={false}
                label="Next"
                onPress={_handleNext}
              />
            </View>
          </View>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};
export default AddNomineeDetails;
