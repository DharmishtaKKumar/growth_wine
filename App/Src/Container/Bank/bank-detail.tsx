/*
 *   File : bank-detail.tsx
 *   Author URI : https://evoqins.com
 *   Description : bank detail screen
 *   Integrations :nil
 *   Version : v1.1
 */
import React, { useEffect, useState } from 'react';
import { View, Text, StatusBar, ScrollView, FlatList, TouchableOpacity, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { COLORS, Styles } from '../../../Theme';
import Images from '../../../Assets/Images';
import { StackNavigationProp } from '@react-navigation/stack';
import { RouteProp, useNavigation } from '@react-navigation/native';
import Icon from '../../../Assets/icon';
import { scaleWidth } from '../../../Helper/responsive';
import { PrimaryButton } from '../../Component/Button';
import { DeleteBankModal, SuccessModal } from '../../Component/Modal';

const ACTIVE_MANDATES = [
  {
    id: 1,
    mandate_id: 'FDHLO123456',
    mandate_limit: '₹15,000',
    start_date: '12 May 2025',
    end_date: '30 April 2035',
  },
];

// define types
type RootStackParamList = {
  'bank-detail': { data: any };
  'add-new-bank': undefined;
};

// define navigation type
type NavigationType = StackNavigationProp<RootStackParamList>;

// Define the type for navigation props
type BankRouteProp = RouteProp<any, any>; // Adjust according to your navigation setup

// Define the type for component props
type BankRouteProps = {
  route: BankRouteProp;
};

const BankDetail: React.FC<BankRouteProps> = (props: BankRouteProps) => {
  // useNavigation variable
  const navigation = useNavigation<NavigationType>();

  // useState variables
  const [bankDetail, setBankDetail] = useState<any>({});
  const [setAsPrimary, setSetAsPrimary] = useState<boolean>(false);
  const [showDeleteBank, setShowDeleteBank] = useState<boolean>(false);
  const [deleteSuccessModal, setDeleteSuccessModal] = useState<boolean>(false);
  const [showPrimarySuccess, setShowPrimarySuccess] = useState<boolean>(false);

  useEffect(() => {
    if (props.route.params?.data) {
      setBankDetail(props.route.params?.data);
    }
  }, [props.route.params?.data]);

  // Function - handle back
  const _handleBack = () => {
    navigation.goBack();
  };

  // Function - handle set as primary
  const _setAsPrimary = () => {
    setSetAsPrimary(!setAsPrimary);
    if (setAsPrimary == false) {
      setShowPrimarySuccess(true);
    }
  };

  // Function - handle delete
  const _handleDeleteBank = () => {
    setShowDeleteBank(true);
  };

  // Function - delete bank
  const _deleteBank = () => {
    setShowDeleteBank(false);
    setDeleteSuccessModal(true);
  };

  // Function - handle cancel
  const _handleCancel = (id: number) => {
    if (id == 1) {
      setShowDeleteBank(false);
    } else if (id == 2) {
      setDeleteSuccessModal(false);
    } else {
      setShowPrimarySuccess(false);
    }
  };

  // Function - handle add new mandate
  const _addNewMandate = () => {};

  // COMPONENT - active Mandate Card
  const ActiveMandateCard = (props: any) => {
    return (
      <View
        style={[
          Styles.padding16,
          Styles.borderWidth1,
          Styles.borderColorAmericanSilver,
          Styles.borderRadius16,
        ]}
      >
        <View style={[Styles.rowSpaceCenter]}>
          <View>
            <Text
              style={[
                Styles.poppinsRegular,
                Styles.fontSize12,
                Styles.lineHeight16,
                Styles.colorGraniteGray,
                Styles.marginBottom8,
              ]}
            >
              Mandate ID
            </Text>
            <Text
              style={[
                Styles.poppinsRegular,
                Styles.fontSize14,
                Styles.lineHeight16,
                Styles.colorBlack,
              ]}
            >
              {props.data.mandate_id}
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
              Mandate amount
            </Text>
            <Text
              style={[
                Styles.poppinsRegular,
                Styles.fontSize8,
                Styles.lineHeight16,
                Styles.colorBlack,
              ]}
            >
              Up to{' '}
              <Text style={[Styles.fontSize14, Styles.poppinsMedium]}>
                {props.data.mandate_limit}
              </Text>
            </Text>
          </View>
        </View>
        <View style={[Styles.rowSpaceCenter, Styles.marginVertical16]}>
          <Text
            style={[
              Styles.poppinsRegular,
              Styles.fontSize12,
              Styles.lineHeight16,
              Styles.colorGraniteGray,
            ]}
          >
            Start Date
          </Text>
          <Text
            style={[
              Styles.poppinsRegular,
              Styles.fontSize14,
              Styles.lineHeight16,
              Styles.colorBlack,
            ]}
          >
            {props.data.start_date}
          </Text>
        </View>
        <View style={[Styles.rowSpaceCenter, Styles.marginBottom16]}>
          <Text
            style={[
              Styles.poppinsRegular,
              Styles.fontSize12,
              Styles.lineHeight16,
              Styles.colorGraniteGray,
            ]}
          >
            End Date
          </Text>
          <Text
            style={[
              Styles.poppinsRegular,
              Styles.fontSize14,
              Styles.lineHeight16,
              Styles.colorBlack,
            ]}
          >
            {props.data.end_date}
          </Text>
        </View>
        <View style={[Styles.rowSpaceCenter]}>
          <View style={[Styles.rowCenter]}>
            <TouchableOpacity
              activeOpacity={0.8}
              hitSlop={{ right: 10, left: 10, top: 10, bottom: 10 }}
              style={[
                Styles.marginRight16,
                Styles.backgroundColorPowderPink,
                Styles.Height26,
                Styles.Width40,
                Styles.center,
                Styles.borderRadius12,
              ]}
            >
              <Icon name="pause" size={scaleWidth(14)} color={COLORS.PRIMARY} />
            </TouchableOpacity>
            <TouchableOpacity
              activeOpacity={0.8}
              hitSlop={{ right: 10, left: 10, top: 10, bottom: 10 }}
              style={[
                Styles.backgroundColorLightishRed,
                Styles.Height26,
                Styles.Width40,
                Styles.center,
                Styles.borderRadius12,
              ]}
            >
              <Icon name="delete" size={scaleWidth(12)} color={COLORS.ERROR_RED} />
            </TouchableOpacity>
          </View>
          <TouchableOpacity
            activeOpacity={0.8}
            style={[
              Styles.backgroundColorPowderPink,
              Styles.paddingVertical4,
              Styles.paddingHorizontal16,
              Styles.center,
              Styles.borderRadius12,
            ]}
          >
            <Text
              style={[
                Styles.poppinsRegular,
                Styles.fontSize14,
                Styles.lineHeight18,
                Styles.colorPrimary,
              ]}
            >
              Increase limit
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  };

  return (
    <SafeAreaView style={[Styles.flexGrowOne, Styles.backgroundColorWhite]} edges={['top']}>
      <StatusBar barStyle={'dark-content'} backgroundColor={COLORS.WHITE} />
      <ScrollView
        style={[Styles.flexOne, Styles.paddingVertical16]}
        keyboardShouldPersistTaps={'always'}
        bounces={false}
        overScrollMode="never"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[Styles.paddingBottom50]}
      >
        <View style={[Styles.rowSpaceCenter, Styles.paddingHorizontal16]}>
          <View style={[Styles.rowCenter]}>
            <TouchableOpacity
              activeOpacity={0.8}
              hitSlop={{ right: 10, left: 10, bottom: 10, top: 10 }}
              style={[Styles.marginRight16]}
              onPress={_handleBack}
            >
              <Icon name={'back-arrow'} size={scaleWidth(20)} color={COLORS.PURE_BLACK} />
            </TouchableOpacity>
            <Text
              style={[
                Styles.poppinsMedium,
                Styles.fontSize16,
                Styles.lineHeight24,
                Styles.colorPureBlack,
              ]}
            >
              Manage Bank
            </Text>
          </View>
          <TouchableOpacity
            activeOpacity={0.8}
            hitSlop={{ right: 10, left: 10, bottom: 10, top: 10 }}
            onPress={_handleDeleteBank}
          >
            <Icon name={'delete'} size={scaleWidth(18)} color={COLORS.ERROR_RED} />
          </TouchableOpacity>
        </View>
        <View style={[Styles.backgroundColorPinkishGrey, Styles.padding24, Styles.marginTop32]}>
          <View style={[Styles.rowSpaceCenter, Styles.marginBottom32]}>
            <View>
              <Text
                style={[
                  Styles.poppinsMedium,
                  Styles.fontSize18,
                  Styles.lineHeight20,
                  Styles.colorPureBlack,
                  Styles.marginBottom8,
                ]}
              >
                Federal Bank
              </Text>
              <Text
                style={[
                  Styles.poppinsRegular,
                  Styles.fontSize12,
                  Styles.lineHeight20,
                  Styles.colorPureBlack,
                ]}
              >
                Savings account
              </Text>
            </View>
            <Image source={bankDetail.image} style={[Styles.HeightWidth28]} />
          </View>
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
                Holder name
              </Text>
              <Text
                style={[
                  Styles.poppinsRegular,
                  Styles.fontSize14,
                  Styles.lineHeight18,
                  Styles.colorBlack,
                ]}
              >
                Varghese Mathew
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
                IFSC code
              </Text>
              <Text
                style={[
                  Styles.poppinsRegular,
                  Styles.fontSize14,
                  Styles.lineHeight18,
                  Styles.colorBlack,
                ]}
              >
                FDRL89900
              </Text>
            </View>
          </View>
          <View style={[]}>
            <Text
              style={[
                Styles.poppinsRegular,
                Styles.fontSize12,
                Styles.lineHeight16,
                Styles.colorGraniteGray,
                Styles.marginBottom8,
              ]}
            >
              Account number
            </Text>
            <View style={[Styles.rowSpaceCenter]}>
              <View style={[Styles.rowCenter]}>
                <Text
                  style={[
                    Styles.poppinsRegular,
                    Styles.fontSize14,
                    Styles.lineHeight16,
                    Styles.colorBlack,
                  ]}
                >
                  XXXX XXXX XXXX 1234
                </Text>
                {bankDetail.is_primary && (
                  <View
                    style={[
                      Styles.paddingHorizontal4,
                      Styles.backgroundColorMacaroni,
                      Styles.borderRadius4,
                      Styles.marginLeft8,
                    ]}
                  >
                    <Text
                      style={[
                        Styles.poppinsMedium,
                        Styles.fontSize10,
                        Styles.lineHeight16,
                        Styles.colorBlack,
                      ]}
                    >
                      Primary
                    </Text>
                  </View>
                )}
              </View>
              {!bankDetail.is_primary && (
                <TouchableOpacity
                  activeOpacity={0.8}
                  style={[Styles.rowCenter]}
                  onPress={_setAsPrimary}
                >
                  <Icon
                    name={setAsPrimary == true ? 'radio-checked' : 'unselected-radio'}
                    size={scaleWidth(24)}
                    color={setAsPrimary == true ? COLORS.PRIMARY : '#CAC9CB'}
                  />
                  <Text
                    style={[
                      Styles.poppinsRegular,
                      Styles.fontSize12,
                      Styles.lineHeight16,
                      Styles.colorBlack,
                      Styles.marginLeft8,
                    ]}
                  >
                    Set as Primary
                  </Text>
                </TouchableOpacity>
              )}
            </View>
          </View>
        </View>
        <Text
          style={[
            Styles.poppinsMedium,
            Styles.fontSize16,
            Styles.lineHeight20,
            Styles.colorPureBlack,
            Styles.marginVertical16,
            Styles.paddingHorizontal16,
          ]}
        >
          Active Mandates
        </Text>
        <FlatList
          data={ACTIVE_MANDATES}
          showsVerticalScrollIndicator={false}
          bounces={false}
          keyExtractor={(item, i) => `key-${i}`}
          contentContainerStyle={[Styles.paddingHorizontal16]}
          renderItem={({ item }) => {
            return (
              <View style={[Styles.marginBottom16]}>
                <ActiveMandateCard data={item} />
              </View>
            );
          }}
        />
        <View style={[Styles.marginHorizontal16, Styles.marginVertical8]}>
          <PrimaryButton
            type={1}
            loading={false}
            isDisabled={false}
            card={false}
            label="Add new mandate"
            onPress={_addNewMandate}
          />
        </View>
      </ScrollView>

      {/* delete bank modal */}
      {showDeleteBank && (
        <DeleteBankModal
          show={showDeleteBank}
          image={Images.caution}
          message="This action will remove the bank account. Do you want to continue?"
          onProceed={_deleteBank}
          label="Proceed"
          onCancel={() => _handleCancel(1)}
        />
      )}

      {/* delete success modal */}
      {deleteSuccessModal && (
        <SuccessModal
          show={deleteSuccessModal}
          type={2}
          content={'Bank Account Removed'}
          message={'Your bank account has been removed successfully.'}
          label="Go back"
          onClose={() => _handleCancel(2)}
          onPress={() => _handleCancel(2)}
        />
      )}

      {/* primary success modal */}
      {showPrimarySuccess && (
        <SuccessModal
          show={showPrimarySuccess}
          type={2}
          content={'Primary Account Updated'}
          message={'Federal Bank - 6542 has been set as your primary bank account.'}
          label="Go back"
          onClose={() => _handleCancel(3)}
          onPress={() => _handleCancel(3)}
        />
      )}
    </SafeAreaView>
  );
};

export default BankDetail;
