/* File : add-nominee.tsx
 * Description :add nominee screen
 * Author URI : https://evoqins.com
 * Integrations :NIL
 * Version : v1.1
 */
import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StackNavigationProp } from '@react-navigation/stack';
import { useNavigation } from '@react-navigation/native';

// manual import
import { COLORS, Styles } from '../../../Theme';
import { PrimaryButton } from '../../Component/Button';
import { Statusbar } from '../../Component/Statusbar';
import { CustomNavBar } from '../../Component/Header';
import { scaleWidth } from '../../../Helper/responsive';
import Icon from '../../../Assets/icon';
import { Service } from '../../../Service';
import Toast from 'react-native-toast-message';

// Define the parameter types for each screen in the stack
type RootStackParamList = {
  'kyc-summary': undefined;
  'add-nominee-details': undefined;
};

type NavigationType = StackNavigationProp<RootStackParamList>;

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

const AddNominee: React.FC = () => {
  // useNavigation variable
  const navigation = useNavigation<NavigationType>();
  // useState variables
  const [addNominee, setAddNominee] = useState<boolean | null>(null);
  const [apiLoading, setApiLoading] = useState<boolean>(false);

  // Function - handle on press items
  const _handleOnPressItem = (id: number) => {
    if (id == 1) {
      setAddNominee(true);
    } else {
      setAddNominee(false);
    }
  };

  // Function - handle next
  const _handleNext = () => {
    if (addNominee == true) {
      navigation.navigate('add-nominee-details');
    } else {
      // navigation.replace('kyc-summary');
      setApiLoading(true);
      _addNominee();
    }
  };

  // API Function - add nominee
  async function _addNominee() {
    const get = false;
    const api = 'kyc/add-nominee';
    const token = null;
    const params = {
      is_nominee_available: false,
      nominations_info_visibility: null,
      nominee: EMPTY_NOMINEE,
    };
    try {
      const response = await Service(get, api, params, token);
      console.log(api, '==>', JSON.stringify(response), 'params ==>', JSON.stringify(params));
      if (response.status_code == 200) {
        navigation.replace('kyc-summary');
      } else {
        Toast.show({ type: 'failure', text1: response.message });
      }
      setApiLoading(false);
    } catch (err) {
      console.log('Something went wrong.', err);
      setApiLoading(false);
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
        <CustomNavBar navigationEnabled={true} type={1} title="Account setup" />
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
            Do you want to add a nominee?
          </Text>
          <Text
            style={[
              Styles.poppinsRegular,
              Styles.fontSize14,
              Styles.lineHeight20,
              Styles.colorGraniteGray,
            ]}
          >
            Your portfolio passed to nominee if needed
          </Text>
        </View>
        <View
          style={[
            Styles.FullWidth,
            Styles.alignSelfCenter,
            Styles.backgroundColorIvoryBlue,
            Styles.padding16,
            Styles.borderRadius16,
          ]}
        >
          <View
            style={[
              Styles.paddingBottom16,
              Styles.borderBottomWidth1,
              Styles.borderBottomColorGrey,
              Styles.borderStyleDashed,
            ]}
          >
            <TouchableOpacity
              activeOpacity={0.8}
              style={[Styles.rowSpaceCenter]}
              onPress={() => _handleOnPressItem(1)}
            >
              <Text
                style={[
                  Styles.poppinsRegular,
                  Styles.fontSize14,
                  Styles.lineHeight20,
                  Styles.colorBlack,
                ]}
              >
                Yes, add nominee
              </Text>
              <Icon
                name={addNominee == true ? 'radio-checked' : 'unselected-radio'}
                size={scaleWidth(24)}
                color={addNominee == true ? COLORS.PRIMARY : '#CAC9CB'}
              />
            </TouchableOpacity>
          </View>
          <View style={[Styles.paddingBottom8, Styles.marginTop12]}>
            <TouchableOpacity
              activeOpacity={0.8}
              style={[Styles.rowSpaceCenter]}
              onPress={() => _handleOnPressItem(2)}
            >
              <Text
                style={[
                  Styles.poppinsRegular,
                  Styles.fontSize14,
                  Styles.lineHeight20,
                  Styles.colorBlack,
                ]}
              >
                No, I will do this later
              </Text>
              <Icon
                name={addNominee == false ? 'radio-checked' : 'unselected-radio'}
                size={scaleWidth(24)}
                color={addNominee == false ? COLORS.PRIMARY : '#CAC9CB'}
              />
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
      {addNominee != null && (
        <View style={[Styles.margin16]}>
          <PrimaryButton
            type={1}
            loading={apiLoading}
            isDisabled={apiLoading}
            card={false}
            label="Next"
            onPress={_handleNext}
          />
        </View>
      )}
    </SafeAreaView>
  );
};

export default AddNominee;
