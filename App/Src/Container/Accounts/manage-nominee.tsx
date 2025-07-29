/* File : manage-nominee.tsx
 * Description :manage nominee screen
 * Author URI : https://evoqins.com
 * Integrations :NIL
 * Version : v1.1
 */
import React, { useEffect, useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, Image, FlatList } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StackNavigationProp } from '@react-navigation/stack';
import { useNavigation } from '@react-navigation/native';

// manual import
import { COLORS, Styles } from '../../../Theme';
import { PrimaryButton } from '../../Component/Button';
import { Statusbar } from '../../Component/StatusBar';
import { CustomNavBar } from '../../Component/Header';
import { scaleWidth } from '../../../Helper/responsive';
import Icon from '../../../Assets/icon';
import Images from '../../../Assets/Images';
import { DeleteModal, SuccessModal } from '../../Component/Modal';

const NOMINEE_LIST = [
  {
    nominee_id: 1,
    name: 'Varghese Mathew',
    relation_id: 5,
    relation: 'Father',
    dob: '12-05-1980',
    dob_str: null,
    allocation: 100,
    identity_proof_type: 1,
    identity_proof_type_text: 'Aadhaar Card',
    identity_proof_number: '12345678',
    nominee_address: {
      address_line1: 'Bangalore',
      state_id: 11,
      state_name: 'Karnataka',
      city_id: 1,
      city: 'Bengaluru',
      pincode: '576457',
      country_id: 3,
      country: 'India',
    },
    contact_detail: {
      email: 'varghese@gmail.com',
      country_code: null,
      phone_number: '9938919111',
    },
  },
];

// Define the parameter types for each screen in the stack
type RootStackParamList = {
  'add-new-nominee': { nomineeData: any };
};

type NavigationType = StackNavigationProp<RootStackParamList>;

const ManageNominee: React.FC = () => {
  // useNavigation variable
  const navigation = useNavigation<NavigationType>();

  // useState variables
  const [nomineeList, setNomineeList] = useState<any>([]);
  const [deleteModal, setDeleteModal] = useState<boolean>(false);
  const [successModal, setSuccessModal] = useState<boolean>(false);

  useEffect(() => {
    setNomineeList(NOMINEE_LIST);
  }, []);

  // Function - handle edit nominee
  const _handleEditNominee = (data: any) => {
    navigation.navigate('add-new-nominee', { nomineeData: [data] });
  };

  // Function - handle delete nominee
  const _handleDeleteNominee = () => {};

  // Function - handle add new nominee
  const _handleAddNominee = () => {
    navigation.navigate('add-new-nominee');
  };

  // Function - handle confirm delete
  const _confirmDelete = () => {
    setDeleteModal(false);
    setSuccessModal(true);
  };

  // Function - handle continue
  const _handleContinue = () => {
    setSuccessModal(false);
  };

  // COMPONENT - Manage nominee Detail card
  const DetailComponent = (props: any) => {
    return (
      <View
        style={[
          Styles.borderWidth1,
          Styles.borderColorAmericanSilver,
          Styles.borderRadius16,
          Styles.paddingVertical12,
        ]}
      >
        <View style={[Styles.rowSpaceCenter, Styles.marginHorizontal12, Styles.marginBottom4]}>
          <Text
            style={[
              Styles.poppinsRegular,
              Styles.fontSize12,
              Styles.lineHeight16,
              Styles.colorPureBlack,
              Styles.marginLeft4,
            ]}
          >
            Nominee {props.data.nominee_id}
          </Text>
          <View style={[Styles.rowCenter]}>
            <TouchableOpacity
              activeOpacity={0.8}
              hitSlop={{ right: 10, left: 10, bottom: 10, top: 10 }}
              style={[Styles.Height24, Styles.Width24, Styles.center, Styles.marginRight8]}
              onPress={() => props.onEdit()}
            >
              <Icon name="pencil" size={scaleWidth(14)} color={COLORS.LAVENDER} />
            </TouchableOpacity>
            <TouchableOpacity
              activeOpacity={0.8}
              hitSlop={{ right: 10, left: 10, bottom: 10, top: 10 }}
              style={[Styles.Height24, Styles.Width24, Styles.center]}
              onPress={() => props.onDelete()}
            >
              <Icon name="delete" size={scaleWidth(14)} color={COLORS.ERROR_RED} />
            </TouchableOpacity>
          </View>
        </View>
        <View style={[Styles.Height1, Styles.backgroundAmercianSilver]} />
        <View style={[Styles.paddingHorizontal16, Styles.paddingTop16]}>
          <View style={[Styles.rowSpaceCenter, Styles.marginBottom24]}>
            <View style={[Styles.alignItemsFlexStart]}>
              <Text
                style={[
                  Styles.poppinsRegular,
                  Styles.fontSize12,
                  Styles.lineHeight16,
                  Styles.colorGraniteGray,
                  Styles.marginBottom8,
                ]}
              >
                Nominee Name
              </Text>
              <Text
                style={[
                  Styles.poppinsRegular,
                  Styles.fontSize14,
                  Styles.lineHeight16,
                  Styles.colorPureBlack,
                ]}
              >
                {props.data.name}
              </Text>
            </View>
            <View style={[Styles.alignItemsFlexEnd]}>
              <Text
                style={[
                  Styles.poppinsRegular,
                  Styles.fontSize12,
                  Styles.lineHeight16,
                  Styles.colorGraniteGray,
                  Styles.marginBottom8,
                ]}
              >
                Relation
              </Text>
              <Text
                style={[
                  Styles.poppinsRegular,
                  Styles.fontSize14,
                  Styles.lineHeight16,
                  Styles.colorPureBlack,
                ]}
              >
                {props.data.relation}
              </Text>
            </View>
          </View>
          <View style={[Styles.rowSpaceCenter]}>
            <View style={[Styles.alignItemsFlexStart]}>
              <Text
                style={[
                  Styles.poppinsRegular,
                  Styles.fontSize12,
                  Styles.lineHeight16,
                  Styles.colorGraniteGray,
                  Styles.marginBottom8,
                ]}
              >
                Allocation
              </Text>
              <Text
                style={[
                  Styles.poppinsRegular,
                  Styles.fontSize14,
                  Styles.lineHeight16,
                  Styles.colorPureBlack,
                ]}
              >
                {props.data.allocation}
              </Text>
            </View>
            <View style={[Styles.alignItemsFlexEnd]}>
              <Text
                style={[
                  Styles.poppinsRegular,
                  Styles.fontSize12,
                  Styles.lineHeight16,
                  Styles.colorGraniteGray,
                  Styles.marginBottom8,
                ]}
              >
                Date of birth
              </Text>
              <Text
                style={[
                  Styles.poppinsRegular,
                  Styles.fontSize14,
                  Styles.lineHeight16,
                  Styles.colorPureBlack,
                ]}
              >
                {props.data.dob}
              </Text>
            </View>
          </View>
        </View>
      </View>
    );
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
        <CustomNavBar navigationEnabled={true} type={1} title="Manage Nominee" />
        <View style={[Styles.rowCenter]}>
          <TouchableOpacity activeOpacity={0.7} style={[Styles.marginRight12]}>
            <Image source={Images.opt_out} style={[Styles.Height20, Styles.Width36]} />
          </TouchableOpacity>
          <Text
            style={[
              Styles.poppinsRegular,
              Styles.fontSize16,
              Styles.lineHeight26,
              Styles.colorPureBlack,
            ]}
          >
            Opt out nominee
          </Text>
        </View>
        <FlatList
          data={nomineeList}
          bounces={false}
          keyboardShouldPersistTaps={'always'}
          overScrollMode="never"
          showsVerticalScrollIndicator={false}
          keyExtractor={(item, index) => `key-${index}`}
          contentContainerStyle={[Styles.marginTop16, Styles.marginBottom8]}
          renderItem={({ item }) => {
            return (
              <View style={[Styles.marginBottom16]}>
                <DetailComponent
                  data={item}
                  onEdit={() => _handleEditNominee(item)}
                  onDelete={() => _handleDeleteNominee(item.id)}
                />
              </View>
            );
          }}
        />
        <PrimaryButton
          type={1}
          loading={false}
          isDisabled={false}
          card={false}
          label="Add new nominee"
          onPress={_handleAddNominee}
        />
      </ScrollView>

      {deleteModal && (
        <DeleteModal
          show={deleteModal}
          image={Images.caution_2}
          message="You’re about to change nominee details. Do you want to proceed?"
          cancelLabel="Cancel"
          label="Proceed"
          onCancel={() => setDeleteModal(false)}
          onProceed={_confirmDelete}
        />
      )}

      {successModal && (
        <SuccessModal
          show={successModal}
          btnType={2}
          content={'Nominee Deleted'}
          message={'The nominee has been removed from your account successfully.'}
          label="Understood"
          onClose={() => setSuccessModal(false)}
          onPress={_handleContinue}
        />
      )}
    </SafeAreaView>
  );
};

export default ManageNominee;
