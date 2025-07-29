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
import { RouteProp, useNavigation } from '@react-navigation/native';

// manual import
import { Styles } from '../../../Theme';
import { PrimaryButton } from '../../Component/Button';
import { Statusbar } from '../../Component/StatusBar';
import { CustomNavBar } from '../../Component/Header';
import { AddNomineeCard } from '../../Component/Cards';
import { _formatDate } from '../../../Helper/converter';
import { DeleteModal, SuccessModal, VerifyOtpModal } from '../../Component/Modal';
import Images from '../../../Assets/Images';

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

const EMPTY_NOMINEE = [
  {
    nominee_id: null,
    name: null,
    relation_id: null,
    relation: null,
    dob: null,
    dob_str: null,
    allocation: 100,
    identity_proof_type: null,
    identity_proof_type_text: null,
    identity_proof_number: null,
    nominee_address: {
      address_line1: null,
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

  // useState variables
  const [nomineeData, setNomineeData] = useState<any>([]);
  const [nomineeStatus, setNomineeStatus] = useState<number>(1); // 1 - add nominee, 2 - update nominee
  const [nomineeErrors, setNomineeErrors] = useState<any>([]);
  const [invalidOtp, setInvalidOtp] = useState<boolean>(false);
  const [showOtpModal, setShowOtpModal] = useState<boolean>(false);
  const [confirmModal, setConfirmModal] = useState<boolean>(false);
  const [successModal, setSuccessModal] = useState<boolean>(false);

  useEffect(() => {
    if (props.route.params?.nomineeData) {
      setNomineeStatus(2);
      setNomineeData(props.route.params?.nomineeData);
    } else {
      setNomineeStatus(1);
      if (nomineeData.length == 0) {
        setNomineeData(EMPTY_NOMINEE);
      } else {
        setNomineeData([...nomineeData]);
      }
    }
  }, [props.route.params?.nomineeData]);

  // Function - validating nominee input details
  const _validateNomineeData = () => {
    const local_nominees = nomineeData;
    console.log('local_nominees', local_nominees);
    setNomineeErrors([]);
    const nominee_validation = [];
    let nominee_errors = {};
    const validation_status = false;

    for (let i = 0; i < local_nominees.length; i++) {
      //   const pan_regex = /^[A-Z]{5}[0-9]{4}[A-Z]{1}/;
      const mob_regex = /^[6-9]{1}[0-9]{9}$/;
      const email_regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      nominee_errors = {};
      //   let nominee_age = null;

      if (local_nominees[i]['dob'] != null) {
        let new_date = _formatDate(local_nominees[i]['dob']);
        new_date = new Date(new_date);
        // nominee_age = _getAge(new_date);
      }

      if (local_nominees[i]['name'] == null || local_nominees[i]['name'].length == 0) {
        nominee_errors = {
          index: i,
          name: 'Name is required',
        };
      } else if (local_nominees[i]['dob'] == null) {
        nominee_errors = {
          index: i,
          dateOfBirth: 'Date of birth is required',
        };
      } else if (
        local_nominees[i]['relation_id'] == '' ||
        local_nominees[i]['relation_id'] == null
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
      }
      //   else if (nominee_age <= 17) {
      //     if (
      //       local_nominees[i]['guardian_name'] == undefined ||
      //       local_nominees[i]['guardian_name'] == null ||
      //       local_nominees[i]['guardian_name'].length == 0
      //     ) {
      //       nominee_errors = {
      //         index: i,
      //         guardianName: 'Guardian name is required',
      //       };
      //     } else if (
      //       local_nominees[i]['guardian_relationship'] == null ||
      //       local_nominees[i]['guardian_relationship'].length == 0
      //     ) {
      //       nominee_errors = {
      //         index: i,
      //         guardianRelation: 'Choose relation with nominee',
      //       };
      //     } else if (
      //       local_nominees[i]['guardian_id_proof_number'] == '' ||
      //       local_nominees[i]['guardian_id_proof_number'] == null
      //     ) {
      //       nominee_errors = {
      //         index: i,
      //         identityDocumentNumber: 'Identity document number is required',
      //       };
      //     } else if (
      //       local_nominees[i]['guardian_id_proof_type'] == '' ||
      //       local_nominees[i]['guardian_id_proof_type'] == null
      //     ) {
      //       nominee_errors = {
      //         index: i,
      //         identityDocumentId: 'Identity document is required',
      //       };
      //     } else if (
      //       local_nominees[i].guardian_contact_detail.phone_number == null ||
      //       local_nominees[i].guardian_contact_detail.phone_number == 0
      //     ) {
      //       nominee_errors = {
      //         index: i,
      //         phoneNumber: 'Phone number is required',
      //       };
      //     } else if (
      //       local_nominees[i].guardian_contact_detail.phone_number != null &&
      //       !local_nominees[i].guardian_contact_detail.phone_number.match(mob_regex)
      //     ) {
      //       nominee_errors = {
      //         index: i,
      //         phoneNumber: 'Invalid phone number',
      //       };
      //     } else if (
      //       local_nominees[i].guardian_contact_detail.email == null ||
      //       local_nominees[i].guardian_contact_detail.email == ''
      //     ) {
      //       nominee_errors = {
      //         index: i,
      //         email: 'Email is required',
      //       };
      //     } else if (!local_nominees[i]['guardian_contact_detail']['email'].match(email_regex)) {
      //       nominee_errors = {
      //         index: i,
      //         email: 'Email is not valid',
      //       };
      //     } else if (
      //       local_nominees[i].guardian_address.address_line1 == null ||
      //       local_nominees[i].guardian_address.address_line1 == ''
      //     ) {
      //       nominee_errors = {
      //         index: i,
      //         addressLineOne: 'Address line 1 is required',
      //       };
      //     } else if (
      //       local_nominees[i].guardian_address.country == null ||
      //       local_nominees[i].guardian_address.country == ''
      //     ) {
      //       nominee_errors = {
      //         index: i,
      //         selectedCountryId: 'Country is required',
      //       };
      //     } else if (
      //       local_nominees[i].guardian_address.state_name == null ||
      //       local_nominees[i].guardian_address.state_name == ''
      //     ) {
      //       nominee_errors = {
      //         index: i,
      //         state: 'State is required',
      //       };
      //     } else if (
      //       local_nominees[i].guardian_address.city == null ||
      //       local_nominees[i].guardian_address.city == ''
      //     ) {
      //       nominee_errors = {
      //         index: i,
      //         city: 'City is required',
      //       };
      //     } else if (
      //       local_nominees[i].guardian_address.pincode == null ||
      //       local_nominees[i].guardian_address.pincode == ''
      //     ) {
      //       nominee_errors = {
      //         index: i,
      //         addressPin: 'Pin number is required',
      //       };
      //     }
      //   }
      else {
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
          local_nominees[i].nominee_address.address_line1 == null ||
          local_nominees[i].nominee_address.address_line1 == ''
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
        } else if (
          local_nominees[i].nominee_address.city == null ||
          local_nominees[i].nominee_address.city == ''
        ) {
          nominee_errors = {
            index: i,
            nomineeCity: 'City is required',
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

  // Function - handle add new nominee
  const _handleAddNominee = () => {
    const validation = _validateNomineeData();
    if (validation == true) {
      Keyboard.dismiss();
      setShowOtpModal(true);
    }
  };

  // Function handle nominee data
  const _handleNomineeData = (data: any, index: any) => {
    console.log('data:::::==>', data);
    const temp_data = [...nomineeData];
    temp_data[index] = data;
    setNomineeData(temp_data);
  };

  // Function - handle otp
  const _handleOtp = () => {
    Keyboard.dismiss();
    setInvalidOtp(false);
    setShowOtpModal(false);
    if (nomineeStatus == 1) {
      setSuccessModal(true);
    } else {
      setConfirmModal(true);
    }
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
                <AddNomineeCard
                  data={item}
                  relationData={NOMINEE_RELATION}
                  documentType={ID_PROOF}
                  countries={COUNTRIES}
                  states={STATES}
                  cities={CITIES}
                  error={nomineeErrors}
                  index={index}
                  updatedData={_handleNomineeData}
                />
              </View>
            );
          })}
        </View>
        <View style={[Styles.marginTop24]}>
          <PrimaryButton
            type={1}
            loading={false}
            isDisabled={false}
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
