/* File : manage-nominee.tsx
 * Description :manage nominee screen
 * Author URI : https://evoqins.com
 * Integrations :NIL
 * Version : v1.1
 */
import React, { useEffect, useState } from 'react';
import { View, ScrollView, TouchableOpacity, Image, FlatList, Text } from 'react-native';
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
import Images from '../../../Assets/Images';
import { DeleteModal, SuccessModal } from '../../Component/Modal';
import { Service } from '../../../Service';
import { EmptyList, ScreenLoader } from '../../Component/Others';
import Toast from 'react-native-toast-message';

// Define the parameter types for each screen in the stack
type RootStackParamList = {
  'add-new-nominee': {
    nomineeData?: any;
    visibility?: number;
    nomineeNumber?: number;
    existingNominees?: any[];
  };
};

type NavigationType = StackNavigationProp<RootStackParamList>;

const ManageNominee: React.FC = () => {
  // useNavigation variable
  const navigation = useNavigation<NavigationType>();

  // useState variables
  const [nomineeList, setNomineeList] = useState<any>([]);
  const [updateNomineeModal, setUpdateNomineeModal] = useState<boolean>(false);
  const [deleteModal, setDeleteModal] = useState<boolean>(false);
  const [successModal, setSuccessModal] = useState<boolean>(false);
  const [screenLoader, setScreenLoader] = useState<boolean>(true);
  const [selectedNomineeId, setSelectedNomineeId] = useState<number | null>(null);
  const [selectedNomineeData, setSelectedNomineeData] = useState<any>({});
  const [optOut, setOptOut] = useState<boolean>(true);
  const [nominationVisibility, setNominationVisibility] = useState<number | null>(null);
  const [nomineeNumber, setNomineeNumber] = useState<number | null>(null);

  useEffect(() => {
    _listNominee();
  }, []);

  // Function - handle edit nominee
  const _handleEditNominee = (data: any, index: number) => {
    setUpdateNomineeModal(true);
    setSelectedNomineeData(data);
    setNomineeNumber(index);
  };

  // Function - confirm update
  const _confirmUpdate = () => {
    setUpdateNomineeModal(false);
    navigation.navigate('add-new-nominee', {
      nomineeData: [selectedNomineeData],
      visibility: nominationVisibility ?? undefined,
      nomineeNumber: nomineeNumber ?? undefined,
      existingNominees: nomineeList,
    });
  };

  // Function - handle delete nominee
  const _handleDeleteNominee = (id: number) => {
    setSelectedNomineeId(id);
    setDeleteModal(true);
  };

  // Function - handle opt out
  const _handleOptOut = () => {
    setOptOut(!optOut);
  };

  // Function - handle add new nominee
  const _handleAddNominee = () => {
    const nextNomineeNumber = (nomineeList?.length ?? 0) + 1;
    navigation.navigate('add-new-nominee', {
      nomineeNumber: nextNomineeNumber,
      existingNominees: nomineeList,
    });
  };

  // Function - handle confirm delete
  const _confirmDelete = () => {
    _deleteNominee();
  };

  // Function - handle continue
  const _handleContinue = () => {
    setSuccessModal(false);
    _listNominee();
  };

  // API Function - list nominee
  async function _listNominee() {
    const get = true;
    const api = 'profile/list-nominee';
    const token = null;
    const params = null;
    try {
      const response = await Service(get, api, params, token);
      if (response.status_code == 200) {
        setNomineeList(response?.data?.nominees ?? []);
        setNominationVisibility(response?.data?.nominations_info_visibility ?? null);
      } else {
        setNomineeList([]);
      }
      setScreenLoader(false);
    } catch (err) {
      console.log('Something went wrong while fetching data', err);
      setScreenLoader(false);
    }
  }

  // API Function - delete nominee
  async function _deleteNominee() {
    const get = false;
    const api = 'profile/delete-nominee';
    const token = null;
    const params = {
      nominee_id: selectedNomineeId,
    };
    try {
      const response = await Service(get, api, params, token);
      if (response.status_code == 200) {
        setDeleteModal(false);
        setSuccessModal(true);
      } else {
        Toast.show({ type: 'failure', text1: response?.message });
      }
    } catch (err) {
      console.log('Something went wrong', err);
    }
  }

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
            Nominee {props?.index}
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
                {props?.data?.nominee_name}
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
                {props?.data?.relation ? props?.data?.relation : '-'}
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
                {props?.data?.nominee_allocation ?? props?.data?.allocation ?? '-'}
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
                {props?.data?.nominee_dob ? props?.data?.nominee_dob : '-'}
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
      {screenLoader ? (
        <View style={[Styles.flexOne, Styles.center]}>
          <ScreenLoader type={2} />
        </View>
      ) : (
        <View style={[Styles.flexGrowOne]}>
          <ScrollView
            keyboardShouldPersistTaps={'always'}
            bounces={false}
            overScrollMode="never"
            style={[Styles.flexOne]}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={[Styles.padding16]}
          >
            <CustomNavBar navigationEnabled={true} type={1} title="Manage Nominee" />
            <View style={[Styles.rowCenter]}>
              <TouchableOpacity
                activeOpacity={0.7}
                style={[Styles.marginRight12]}
                onPress={_handleOptOut}
              >
                <Image
                  source={optOut ? Images.opt_out : Images.switch_on}
                  style={[Styles.Height20, Styles.Width36, Styles.resizeModeContain]}
                />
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

            {nomineeList.length > 0 ? (
              <View>
                {optOut && (
                  <FlatList
                    data={nomineeList}
                    bounces={false}
                    keyboardShouldPersistTaps={'always'}
                    overScrollMode="never"
                    showsVerticalScrollIndicator={false}
                    keyExtractor={(item, index) => `key-${index}`}
                    contentContainerStyle={[Styles.marginTop16, Styles.marginBottom8]}
                    renderItem={({ item, index }) => {
                      return (
                        <View style={[Styles.marginBottom16]}>
                          <DetailComponent
                            data={item}
                            index={index + 1}
                            onEdit={() => _handleEditNominee(item, index + 1)}
                            onDelete={() => _handleDeleteNominee(item.nominee_id)}
                          />
                        </View>
                      );
                    }}
                  />
                )}
              </View>
            ) : (
              <View style={[Styles.Height545]}>
                <EmptyList title="No nominees found" />
              </View>
            )}
          </ScrollView>

          <View style={[Styles.marginHorizontal16, Styles.marginBottom16]}>
            <PrimaryButton
              type={1}
              loading={false}
              isDisabled={false}
              card={false}
              label="Add new nominee"
              onPress={_handleAddNominee}
            />
          </View>
        </View>
      )}

      {updateNomineeModal && (
        <DeleteModal
          show={updateNomineeModal}
          image={Images.caution_2}
          message="You’re about to change nominee details. Do you want to proceed?"
          cancelLabel="Cancel"
          label="Proceed"
          onCancel={() => setUpdateNomineeModal(false)}
          onProceed={_confirmUpdate}
        />
      )}

      {deleteModal && (
        <DeleteModal
          show={deleteModal}
          image={Images.caution_2}
          message="This action will remove the nominee permanently. Do you want to continue?"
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
