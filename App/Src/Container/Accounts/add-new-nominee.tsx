/* File : add-new-nominee.tsx
 * Description :add new nominee/update nominee screen
 * Author URI : https://evoqins.com
 * Integrations :NIL
 * Version : v1.1
 */
import React, { useEffect, useState } from 'react';
import { View, ScrollView, Keyboard } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StackNavigationProp } from '@react-navigation/stack';
import { RouteProp, useIsFocused, useNavigation } from '@react-navigation/native';

// manual import
import { Styles } from '../../../Theme';
import { PrimaryButton } from '../../Component/Button';
import { Statusbar } from '../../Component/Statusbar';
import { CustomNavBar } from '../../Component/Header';
import { EditNomineeCard } from '../../Component/Cards';
import { _formatDate, _getAge } from '../../../Helper/converter';
import { DeleteModal, SuccessModal, VerifyOtpModal } from '../../Component/Modal';
import Images from '../../../Assets/Images';
import { Service } from '../../../Service';
import { useSelector } from 'react-redux';
import Toast from 'react-native-toast-message';
import { RadioGroup } from '../../Component/FormElements';

// const CITIES = [
//   {
//     id: 1,
//     name: 'Bengaluru',
//   },
//   {
//     id: 2,
//     name: 'Mysuru',
//   },
//   {
//     id: 3,
//     name: 'Mangaluru',
//   },
//   {
//     id: 4,
//     name: 'Hubballi',
//   },
//   {
//     id: 5,
//     name: 'Dharwad',
//   },
//   {
//     id: 6,
//     name: 'Belagavi',
//   },
//   {
//     id: 7,
//     name: 'Ballari',
//   },
//   {
//     id: 8,
//     name: 'Tumakuru',
//   },
//   {
//     id: 9,
//     name: 'Shivamogga',
//   },
//   {
//     id: 10,
//     name: 'Davangere',
//   },
//   {
//     id: 11,
//     name: 'Hassan',
//   },
//   {
//     id: 12,
//     name: 'Bagalkot',
//   },
//   {
//     id: 13,
//     name: 'Bidar',
//   },
//   {
//     id: 14,
//     name: 'Chikkamagaluru',
//   },
//   {
//     id: 15,
//     name: 'Raichur',
//   },
//   {
//     id: 16,
//     name: 'Gadag',
//   },
//   {
//     id: 17,
//     name: 'Kolar',
//   },
//   {
//     id: 18,
//     name: 'Vijayapura',
//   },
//   {
//     id: 19,
//     name: 'Karwar',
//   },
//   {
//     id: 20,
//     name: 'Chitradurga',
//   },
// ];

const EMPTY_NOMINEE = [
  {
    nominee_id: null,
    nominee_name: null,
    nominee_relation: null,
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
      country_id: null,
      country: null,
    },
    contact_detail: {
      email: null,
      country_code: null,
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
      country_code: null,
      phone_number: null,
    },
    guardian_address: {
      address_line_1: null,
      state_id: null,
      state_name: null,
      city_id: null,
      city: null,
      pincode: null,
      country_id: null,
      country: null,
    },
  },
];

// Define the parameter types for each screen in the stack
type RootStackParamList = {
  'manage-nominee': undefined;
};

type NavigationType = StackNavigationProp<RootStackParamList>;

// Define the type for navigation props
type AddNomineeRouteProp = RouteProp<any, any>; // Adjust according to your navigation setup

// Define the type for component props
type AddNomineeRouteProps = {
  route: AddNomineeRouteProp;
};

const AddNewNominee: React.FC<AddNomineeRouteProps> = (props: AddNomineeRouteProps) => {
  // useNavigation variable
  const navigation = useNavigation<NavigationType>();

  const isFocused = useIsFocused();

  // useSelector variable
  const GENERAL_DATA = useSelector((state: any) => state.Reducer.GENERAL_DATA);

  // useState variables
  const [nomineeData, setNomineeData] = useState<any>([]);
  const [nomineeStatus, setNomineeStatus] = useState<number>(1); // 1 - add nominee, 2 - update nominee
  const [nomineeErrors, setNomineeErrors] = useState<any>([]);
  const [invalidOtp, setInvalidOtp] = useState<boolean>(false);
  const [showOtpModal, setShowOtpModal] = useState<boolean>(false);
  const [confirmModal, setConfirmModal] = useState<boolean>(false);
  const [successModal, setSuccessModal] = useState<boolean>(false);
  const [states, setStates] = useState<any>([]);
  const [statementVisibility, setStatusVisibility] = useState<number>(
    GENERAL_DATA?.general_data?.nominations_info_visibility[0]?.id,
  );
  const [apiLoading, setApiLoading] = useState<boolean>(false);
  const [formattedNominee, setFormattedNominee] = useState<any>([]);

  useEffect(() => {
    console.log('General data::', GENERAL_DATA);
    _getStates();
    if (props.route.params?.nomineeData) {
      setNomineeStatus(2);
      setNomineeData(props.route.params?.nomineeData);
      setStatusVisibility(props?.route?.params?.visibility);
    } else {
      setNomineeStatus(1);
      setStatusVisibility(GENERAL_DATA?.general_data?.nominations_info_visibility[0]?.id);
      if (nomineeData.length == 0) {
        setNomineeData(EMPTY_NOMINEE);
      } else {
        setNomineeData([...nomineeData]);
      }
    }
  }, [props.route.params?.nomineeData, GENERAL_DATA, isFocused]);

  // Function - validating nominee input details
  const _validateNomineeData = () => {
    const local_nominees = nomineeData;
    console.log('local_nominees', local_nominees);
    setNomineeErrors([]);
    const nominee_validation = [];
    let nominee_errors = {};
    let validation_status = false;

    for (let i = 0; i < local_nominees.length; i++) {
      //   const pan_regex = /^[A-Z]{5}[0-9]{4}[A-Z]{1}/;
      const mob_regex = /^[6-9]{1}[0-9]{9}$/;
      const email_regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      nominee_errors = {};
      let nominee_age = null;

      if (local_nominees[i]['nominee_dob'] != null) {
        const new_date = _formatDate(local_nominees[i]['nominee_dob']);
        const formatted_date = new Date(new_date);
        nominee_age = _getAge(formatted_date);
      }

      if (
        local_nominees[i]['nominee_name'] == null ||
        local_nominees[i]['nominee_name'].length == 0
      ) {
        nominee_errors = {
          index: i,
          name: 'Name is required',
        };
      } else if (!/^[A-Za-z\s]+$/.test(local_nominees[i]['nominee_name'])) {
        nominee_errors = {
          index: i,
          name: 'Name should contain only letters and spaces',
        };
      } else if (local_nominees[i]['nominee_dob'] == null) {
        nominee_errors = {
          index: i,
          dateOfBirth: 'Date of birth is required',
        };
      } else if (
        local_nominees[i]['nominee_relation'] == '' ||
        local_nominees[i]['nominee_relation'] == null
      ) {
        nominee_errors = {
          index: i,
          relation: 'Relation is required',
        };
      } else if (local_nominees[i]['allocation'] == null || local_nominees[i]['allocation'] == 0) {
        nominee_errors = {
          index: i,
          allocation: 'Allocation is required',
        };
      } else if (nominee_age <= 17) {
        if (
          local_nominees[i]['guardian_name'] == undefined ||
          local_nominees[i]['guardian_name'] == null ||
          local_nominees[i]['guardian_name'].length == 0
        ) {
          nominee_errors = {
            index: i,
            guardianName: 'Guardian name is required',
          };
        } else if (
          local_nominees[i]['guardian_relationship'] == null ||
          local_nominees[i]['guardian_relationship'].length == 0
        ) {
          nominee_errors = {
            index: i,
            guardianRelationship: 'Choose relation with nominee',
          };
        } else if (
          local_nominees[i]['guardian_id_proof_number'] == '' ||
          local_nominees[i]['guardian_id_proof_number'] == null
        ) {
          nominee_errors = {
            index: i,
            guardianIdentityNumber: 'Identity document number is required',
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
          local_nominees[i].guardian_contact_detail.phone_number == null ||
          local_nominees[i].guardian_contact_detail.phone_number == 0
        ) {
          nominee_errors = {
            index: i,
            guardianPhone: 'Phone number is required',
          };
        } else if (
          local_nominees[i].guardian_contact_detail.phone_number != null &&
          !local_nominees[i].guardian_contact_detail.phone_number.match(mob_regex)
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
        } else if (!local_nominees[i]['guardian_contact_detail']['email'].match(email_regex)) {
          nominee_errors = {
            index: i,
            guardianEmail: 'Email is not valid',
          };
        } else if (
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
        } else if (!/^[A-Za-z]+$/.test(local_nominees[i].guardian_address.state_name)) {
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
        } else if (!/^[A-Za-z]+$/.test(local_nominees[i].guardian_address.city)) {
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
            guardianPincode: 'Pin number is required',
          };
        }
      } else {
        if (
          local_nominees[i]['identity_proof_number'] == '' ||
          local_nominees[i]['identity_proof_number'] == null
        ) {
          nominee_errors = {
            index: i,
            nomineeIdentityDocumentNumber: 'Identity document number is required',
          };
        } else if (
          local_nominees[i]['identity_proof_type'] == '' ||
          local_nominees[i]['identity_proof_type'] == null
        ) {
          nominee_errors = {
            index: i,
            nomineeIdentityDocumentId: 'Identity document is required',
          };
        } else if (
          local_nominees[i].contact_detail.phone_number == null ||
          local_nominees[i].contact_detail.phone_number == 0
        ) {
          nominee_errors = {
            index: i,
            nomineePhoneNumber: 'Phone number is required',
          };
        } else if (
          local_nominees[i].contact_detail.phone_number != null &&
          !local_nominees[i].contact_detail.phone_number.match(mob_regex)
        ) {
          nominee_errors = {
            index: i,
            nomineePhoneNumber: 'Invalid phone number',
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
        } else if (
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
            selectedNomineeCountryId: 'Country is required',
          };
        } else if (
          local_nominees[i].nominee_address.state_name == null ||
          local_nominees[i].nominee_address.state_name == ''
        ) {
          nominee_errors = {
            index: i,
            nomineeState: 'State is required',
          };
        } else if (!/^[A-Za-z]+$/.test(local_nominees[i].nominee_address.state_name)) {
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
        } else if (!/^[A-Za-z]+$/.test(local_nominees[i].nominee_address.city)) {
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
            nomineeAddressPin: 'Pin number is required',
          };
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

  // Function handle state visibility
  const _handleSelectStatementVisibility = (id: number) => {
    setStatusVisibility(id);
  };

  // Function - handle add new nominee
  const _handleAddNominee = () => {
    const validation = _validateNomineeData();
    console.log('adding....');
    console.log('adding....', validation);
    setApiLoading(true);
    if (validation == true) {
      console.log('adding....');
      // Keyboard.dismiss();
      // setShowOtpModal(true);
      _updateNominee();
    }
  };

  // Function handle nominee data
  const _handleNomineeData = (data: any, index: any) => {
    console.log('data:::::==>', JSON.stringify(data));
    const temp_data = [...nomineeData];
    temp_data[index] = data;
    setNomineeData(temp_data);
  };

  // Function - handle otp
  const _handleOtp = (otp: string) => {
    Keyboard.dismiss();
    setInvalidOtp(false);
    setShowOtpModal(false);
    // if (nomineeStatus == 1) {
    //   setSuccessModal(true);
    // } else {
    //   setConfirmModal(true);
    // }
    _confirmUpdateNominee(otp);
  };

  // Function - confirm modal
  const _confirmUpdate = () => {
    setConfirmModal(false);
    setSuccessModal(true);
  };

  // Function - handle understood
  const _handleUnderstood = () => {
    setSuccessModal(false);
    navigation.replace('manage-nominee');
  };

  // API Function - get states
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

  // API Function - update nominee
  async function _updateNominee() {
    const formatted_nominee = nomineeData.map((item: any) => ({
      nominee_id: nomineeStatus == 2 ? item.nominee_id : null,
      nominee_name: item.nominee_name,
      nominee_relation: item.nominee_relation,
      relation: item.relation,
      nominee_dob: item.nominee_dob,
      allocation: item.allocation,
      identity_proof_type: item.identity_proof_type,
      identity_proof_type_text: item.identity_proof_type_text,
      identity_proof_number: item.identity_proof_number,
      contact_detail: {
        email: item.contact_detail.email,
        country_code: item.contact_detail.country_code,
        phone_number: item.contact_detail.phone_number,
      },
      nominee_address: {
        address_line_1: item.nominee_address.address_line_1,
        state_id: item.nominee_address.state_id,
        state_name: item.nominee_address.state_name,
        city_id: item.nominee_address.city_id,
        city: item.nominee_address.city,
        pincode: item.nominee_address.pincode,
        country_id: item.nominee_address.country_id,
        country: item.nominee_address.country,
      },
      guardian_name: item.guardian_name,
      guardian_dob: item.guardian_dob,
      guardian_relationship_id: item.guardian_relationship_id,
      guardian_relationship: item.guardian_relationship,
      guardian_id_proof_type: item.guardian_id_proof_type,
      guardian_id_proof_type_text: item.guardian_id_proof_type_text,
      guardian_id_proof_number: item.guardian_id_proof_number,
      guardian_contact_detail: item.guardian_contact_detail,
      guardian_address: item.guardian_address,
      opt_in: item.opt_in ?? true,
    }));
    const get = false;
    const api = 'profile/upsert-nominee';
    const token = null;
    const params = {
      is_nominee_available: nomineeStatus == 2 ? true : false,
      nominations_info_visibility: statementVisibility,
      nominee: formatted_nominee,
    };
    setFormattedNominee(formattedNominee);

    try {
      const response = await Service(get, api, params, token);
      console.log(api, '==>', JSON.stringify(response), 'params ==>', JSON.stringify(params));

      if (response.status_code == 200) {
        Keyboard.dismiss();
        setShowOtpModal(true);
      } else {
        Toast.show({ type: 'failure', text1: response?.message });
      }
      setApiLoading(false);
    } catch (err) {
      console.log('Something went wrong', err);
      setApiLoading(false);
    }
  }

  // API Function - confirm save nominee
  async function _confirmUpdateNominee(otp: string) {
    const get = false;
    const api = 'profile/confirm-nominee';
    const token = null;
    const params = {
      is_nominee_available: nomineeStatus == 2 ? true : false,
      nominations_info_visibility: statementVisibility,
      otp: otp,
      nominee: formattedNominee,
    };
    try {
      const response = await Service(get, api, params, token);
      console.log(api, '==>', JSON.stringify(response), 'params ==>', JSON.stringify(params));

      if (response.status_code == 200) {
        if (nomineeStatus == 1) {
          setSuccessModal(true);
        } else {
          setConfirmModal(true);
        }
      } else {
        Toast.show({ type: 'failure', text1: response.message });
      }
    } catch (err) {
      console.log('Something went wrong', err);
    }
  }

  return (
    <SafeAreaView style={[Styles.flexGrowOne, Styles.backgroundColorWhite]} edges={['top']}>
      <Statusbar type={1} />
      <ScrollView
        keyboardShouldPersistTaps={'always'}
        bounces={false}
        overScrollMode="never"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[Styles.padding16]}
      >
        <CustomNavBar navigationEnabled={true} type={1} title="Nominee details" />
        <View style={[Styles.marginTop16]}>
          {nomineeData.map((item: any, index: any) => {
            return (
              <View style={[]} key={index}>
                <EditNomineeCard
                  data={item}
                  relationData={GENERAL_DATA?.general_data?.nominee_relation}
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
        </View>
        <View style={[Styles.marginBottom20]}>
          <RadioGroup
            data={GENERAL_DATA?.general_data?.nominations_info_visibility}
            isMandatory={true}
            label={'Nominee visibility on account statement'}
            selectedItem={statementVisibility}
            onSelectItem={_handleSelectStatementVisibility}
          />
        </View>
        <View style={[Styles.marginTop24]}>
          <PrimaryButton
            type={1}
            loading={apiLoading}
            isDisabled={apiLoading}
            card={false}
            label="Add new nominee"
            onPress={_handleAddNominee}
          />
        </View>
      </ScrollView>
      {showOtpModal == true && (
        <VerifyOtpModal
          type={2}
          show={showOtpModal}
          title="OTP verification"
          description="A 4-digit OTP has been sent to +91 92883 38882, Please enter it below to start importing your funds."
          invalidOtp={invalidOtp}
          loader={false}
          onPress={_handleOtp}
          onClose={() => setShowOtpModal(false)}
        />
      )}

      {confirmModal && (
        <DeleteModal
          show={confirmModal}
          image={Images.caution_2}
          message="You’re about to change nominee details. Do you want to proceed?"
          cancelLabel="Cancel"
          label="Proceed"
          onCancel={() => setConfirmModal(false)}
          onProceed={_confirmUpdate}
        />
      )}

      {successModal && (
        <SuccessModal
          show={successModal}
          btnType={2}
          content={nomineeStatus == 1 ? 'Nominee Added' : 'Nominee Updated'}
          message={
            nomineeStatus == 1
              ? 'Your nominee details have been saved successfully.'
              : 'Your nominee details have been updated successfully.'
          }
          label="Understood"
          onClose={() => setSuccessModal(false)}
          onPress={_handleUnderstood}
        />
      )}
    </SafeAreaView>
  );
};

export default AddNewNominee;
