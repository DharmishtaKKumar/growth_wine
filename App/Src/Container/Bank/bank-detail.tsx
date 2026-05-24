/*
 *   File : bank-detail.tsx
 *   Author URI : https://evoqins.com
 *   Description : bank detail screen
 *   Integrations :nil
 *   Version : v1.1
 */
import React, { useEffect, useState } from 'react';
import { View, Text, ScrollView, FlatList, TouchableOpacity, Image, Keyboard } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StackNavigationProp } from '@react-navigation/stack';
import { RouteProp, useIsFocused, useNavigation } from '@react-navigation/native';

// manual import
import { COLORS, CONSTANTS, Styles } from '../../../Theme';
import Images from '../../../Assets/Images';
import Icon from '../../../Assets/icon';
import { scaleWidth } from '../../../Helper/responsive';
import { PrimaryButton } from '../../Component/Button';
import {
  CreateMandateModal,
  DeleteModal,
  PauseAutopayModal,
  SuccessModal,
  VerifyOtpModal,
} from '../../Component/Modal';
import { Statusbar } from '../../Component/Statusbar';
import { Service } from '../../../Service';
import { ScreenLoader } from '../../Component/Others';
import Toast from 'react-native-toast-message';
import { _formatToRupees } from '../../../Helper';
import { useSelector } from 'react-redux';

// define types
type RootStackParamList = {
  'mandate-list': undefined;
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

  const PROFILE_DATA = useSelector((state: any) => state.Reducer.USER_DATA);

  const isFocused = useIsFocused();

  // useState variables
  const [bankId, setBankId] = useState<number>(props.route.params?.id);
  const [bankDetail, setBankDetail] = useState<any>({});
  const [setAsPrimary, setSetAsPrimary] = useState<boolean>(false);
  const [showDeleteBank, setShowDeleteBank] = useState<boolean>(false);
  const [deleteBankSuccessModal, setDeleteBankSuccessModal] = useState<boolean>(false);
  const [showDeleteMandate, setShowDeleteMandate] = useState<boolean>(false);
  const [deleteMandateSuccessModal, setDeleteMandateSuccessModal] = useState<boolean>(false);
  const [showPrimarySuccess, setShowPrimarySuccess] = useState<boolean>(false);
  const [showPauseAutoPay, setShowPauseAutoPay] = useState<boolean>(false);
  const [fromDate, setFromDate] = useState<string>('');
  const [pauseDate, setPauseDate] = useState<string>('');
  const [showPauseSuccessModal, setShowPauseSuccessModal] = useState<boolean>(false);
  const [increaseLimit, setIncreaseLimit] = useState<boolean>(false);
  const [createMandateModal, setCreateMandateModal] = useState<boolean>(false);
  const [showOtpModal, setShowOtpModal] = useState<boolean>(false);
  const [invalidOtp, setInvalidOtp] = useState<boolean>(false);
  const [showLimitSuccess, setShowLimitSuccess] = useState<boolean>(false);
  const [showMandateCreateSuccess, setShowMandateCreateSuccess] = useState<boolean>(false);
  const [screenLoader, setScreenLoader] = useState<boolean>(true);
  const [deleteBank] = useState<boolean>(props?.route?.params?.delete);
  const [mandateList, setMandateList] = useState<any>([]);
  const [selectedMandateId, setSelectedMandateId] = useState<number | null>(null);
  const [apiLoading, setApiLoading] = useState<boolean>(false);

  useEffect(() => {
    if (props.route.params?.id) {
      setBankId(props.route.params?.id);
      console.log('delete bank status:::', deleteBank);
    }
  }, [props.route.params?.id]);

  useEffect(() => {
    _getBankDetails();
  }, [isFocused]);

  // Function - handle back
  const _handleBack = () => {
    navigation.goBack();
  };

  // Function - handle set as primary
  const _handleSetAsPrimary = () => {
    _setAsPrimary();
  };

  // Function - handle delete
  const _handleDelete = (type: number, mandateId?: number) => {
    if (type == 1) {
      setShowDeleteBank(true);
    } else if (type == 2) {
      setSelectedMandateId(mandateId ?? null);
      setShowDeleteMandate(true);
    }
  };

  // Function - handle pause auto pay
  const _handlePauseAutoPay = () => {
    setShowPauseAutoPay(true);
  };

  // Function - handle increase limit
  const _handleIncreaseLimit = () => {
    setIncreaseLimit(true);
    setCreateMandateModal(true);
  };

  // handle add new mandate
  const _handleAddNewMandate = () => {
    // setIncreaseLimit(false);
    // setCreateMandateModal(true);
    setApiLoading(true);
    _createMandate();
  };

  // Function - handle mandate continue
  const _handleContinueMandate = () => {
    setCreateMandateModal(false);
    setShowOtpModal(true);
  };

  // Function - handle otp
  const _handleOtp = () => {
    Keyboard.dismiss();
    setInvalidOtp(false);
    setShowOtpModal(false);
    if (increaseLimit == true) {
      setShowLimitSuccess(true);
    } else {
      setShowMandateCreateSuccess(true);
    }
  };

  // Function - close create mandate modal
  const _handleCloseCreateMandateModal = () => {
    setCreateMandateModal(false);
  };

  // Function - handle view details
  const _handleViewDetails = () => {
    setDeleteMandateSuccessModal(false);
    setShowPauseSuccessModal(false);
    setShowLimitSuccess(false);
    setShowMandateCreateSuccess(false);
    // navigation.replace('manage-bank');
    setScreenLoader(true);
    _getBankDetails();
  };

  // Function - handle cancel
  const _handleCancel = (type: number) => {
    if (type == 1) {
      setShowDeleteBank(false);
    } else if (type == 2) {
      console.log('closed');
      setDeleteBankSuccessModal(false);
    } else if (type == 3) {
      setShowPrimarySuccess(false);
    } else if (type == 4) {
      setShowDeleteMandate(false);
      setSelectedMandateId(null);
    } else if (type == 5) {
      setDeleteMandateSuccessModal(false);
    } else if (type == 6) {
      setShowPauseAutoPay(false);
    } else if (type == 7) {
      setShowPauseSuccessModal(false);
    } else if (type == 8) {
      setShowLimitSuccess(false);
    } else if (type == 9) {
      setShowMandateCreateSuccess(false);
    }
  };

  // Function - delete bank
  const _handleDeleteBank = () => {
    _deleteBank();
  };

  // Function - handle go back
  const _handleGoBack = () => {
    setDeleteBankSuccessModal(false);
    console.log('back console');
    navigation.goBack();
  };

  // Function - delete mandate
  const _handleDeleteMandate = () => {
    // setShowDeleteMandate(false);
    // setDeleteMandateSuccessModal(true);
    if (selectedMandateId) {
      _deleteMandate(selectedMandateId);
    }
  };

  // Function - pause auto pay
  const _pauseAutopay = (from: string, pause: string) => {
    setFromDate(from);
    setPauseDate(pause);
    setShowPauseAutoPay(false);
    setShowPauseSuccessModal(true);
  };

  // API Function - delete mandate
  async function _deleteMandate(id: number) {
    const get = false;
    const api = 'mandate/cancel-mandate';
    const token = null;
    const params = {
      mandate_id: id,
    };
    const response = await Service(get, api, params, token);
    console.log(api, '==>', JSON.stringify(response), 'params ==>', JSON.stringify(params));
    try {
      if (response?.status_code == 200) {
        setShowDeleteMandate(false);
        setDeleteMandateSuccessModal(true);
        // navigation.replace('manage-bank');
      } else {
        Toast.show({ type: 'failure', text1: response?.message });
      }
    } catch (err) {
      console.log('Something went wrong', err);
    }
  }

  async function _createMandate() {
    const get = true;
    const api = 'mandate/create';
    const token = null;
    const params = null;
    try {
      const response = await Service(get, api, params, token);
      console.log(api, '==>', JSON.stringify(response), 'params ==>', JSON.stringify(params));
      if (response.status_code == 200) {
        navigation.navigate('web-view', {
          url: response?.data?.mandate_url ?? '',
          type: 'MANDATE',
          flow: 'add-mandate',
          mandate_id: response?.data?.mandate_id,
        });
      } else {
        Toast.show({ type: 'failure', text1: response?.message ?? '' });
      }
      setApiLoading(false);
    } catch (err) {
      console.log('Something went wrong', err);
      setApiLoading(false);
    }
  }

  // API Function - set as primary
  async function _setAsPrimary() {
    const get = false;
    const api = 'profile/bank/set-primary';
    const token = null;
    const params = {
      bank_id: bankId,
    };
    const response = await Service(get, api, params, token);
    console.log(api, '==>', JSON.stringify(response), 'params ==>', JSON.stringify(params));
    try {
      if (response?.status_code == 200) {
        setSetAsPrimary(!setAsPrimary);
        if (setAsPrimary == false) {
          setShowPrimarySuccess(true);
        }
      } else {
        Toast.show({ type: 'failure', text1: response?.message });
      }
    } catch (err) {
      console.log('Something went wrong', err);
    }
  }

  // API Function - delete bank
  async function _deleteBank() {
    const get = false;
    const api = 'profile/bank/delete';
    const token = null;
    const params = {
      bank_id: bankId,
    };
    const response = await Service(get, api, params, token);
    console.log(api, '==>', JSON.stringify(response), 'params ==>', JSON.stringify(params));
    try {
      if (response?.status_code == 200) {
        setShowDeleteBank(false);
        setDeleteBankSuccessModal(true);
        // navigation.replace('manage-bank');
      } else {
        Toast.show({ type: 'failure', text1: response?.message });
      }
    } catch (err) {
      console.log('Something went wrong', err);
    }
  }

  // API Function - get bank details
  async function _getBankDetails() {
    const get = false;
    const api = 'profile/bank/detail';
    const token = null;
    const params = {
      bank_id: bankId,
    };
    try {
      const response = await Service(get, api, params, token);
      console.log(api, '==>', JSON.stringify(response), 'params ==>', JSON.stringify(params));
      if (response.status_code == 200) {
        setBankDetail(response?.data);
        setMandateList(response?.data?.mandates);
      }
      setScreenLoader(false);
    } catch (err) {
      console.log('Something went wrong', err);
      setScreenLoader(false);
    }
  }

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
                ₹{_formatToRupees(props.data.amount)}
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
        <View style={[Styles.rowSpaceCenter]}>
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
        {/* <View style={[Styles.rowSpaceCenter, Styles.marginTop16]}>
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
              onPress={() => props.onPauseAutopay()}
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
              onPress={() => props.onDelete()}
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
            onPress={() => props.increaseLimit()}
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
        </View> */}
      </View>
    );
  };

  return (
    <SafeAreaView
      style={[Styles.flexGrowOne, Styles.backgroundColorWhite]}
      forceInset={CONSTANTS.forceInset}
    >
      <Statusbar type={1} />

      {screenLoader == true ? (
        <View style={[Styles.flexOne, Styles.center]}>
          <ScreenLoader type={2} />
        </View>
      ) : (
        <>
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
              {deleteBank == true && (
                <TouchableOpacity
                  activeOpacity={0.8}
                  hitSlop={{ right: 10, left: 10, bottom: 10, top: 10 }}
                  onPress={() => _handleDelete(1)}
                >
                  <Icon name={'delete'} size={scaleWidth(18)} color={COLORS.ERROR_RED} />
                </TouchableOpacity>
              )}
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
                    {bankDetail?.name}
                  </Text>
                  <Text
                    style={[
                      Styles.poppinsRegular,
                      Styles.fontSize12,
                      Styles.lineHeight20,
                      Styles.colorPureBlack,
                    ]}
                  >
                    {bankDetail?.account_type}
                  </Text>
                </View>
                <Image
                  source={{ uri: bankDetail?.image }}
                  style={[Styles.HeightWidth28, Styles.borderRadius32]}
                />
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
                    {bankDetail?.account_holder}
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
                    {bankDetail?.ifsc_code}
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
                      {bankDetail?.masked_account_number}
                    </Text>
                    {bankDetail?.primary && (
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
                  {!bankDetail?.primary && (
                    <TouchableOpacity
                      activeOpacity={0.8}
                      style={[Styles.rowCenter]}
                      onPress={_handleSetAsPrimary}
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
            {bankDetail?.mandates?.length > 0 && (
              <>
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
                  data={mandateList}
                  showsVerticalScrollIndicator={false}
                  bounces={false}
                  keyExtractor={(item, i) => `key-${i}`}
                  contentContainerStyle={[Styles.paddingHorizontal16]}
                  renderItem={({ item }) => {
                    return (
                      <View style={[Styles.marginBottom16]}>
                        <ActiveMandateCard
                          data={item}
                          onDelete={() => _handleDelete(2, item?.id)}
                          onPauseAutopay={_handlePauseAutoPay}
                          increaseLimit={_handleIncreaseLimit}
                        />
                      </View>
                    );
                  }}
                />
                <View style={[Styles.marginHorizontal16, Styles.marginVertical8]}>
                  <PrimaryButton
                    type={1}
                    loading={apiLoading}
                    isDisabled={apiLoading}
                    card={false}
                    label="Add new mandate"
                    onPress={_handleAddNewMandate}
                  />
                </View>
              </>
            )}
          </ScrollView>
        </>
      )}

      {/* delete bank modal */}
      {showDeleteBank && (
        <DeleteModal
          show={showDeleteBank}
          image={Images.caution}
          message="This action will remove the bank account. Do you want to continue?"
          cancelLabel="Cancel"
          label="Proceed"
          onCancel={() => _handleCancel(1)}
          onProceed={_handleDeleteBank}
        />
      )}

      {/* delete success modal */}
      {deleteBankSuccessModal && (
        <SuccessModal
          show={deleteBankSuccessModal}
          btnType={2}
          content={'Bank Account Removed'}
          message={'Your bank account has been removed successfully.'}
          label="Go back"
          onClose={() => _handleCancel(2)}
          onPress={_handleGoBack}
        />
      )}

      {/* delete mandate modal */}
      {showDeleteMandate && (
        <DeleteModal
          show={showDeleteMandate}
          image={Images.caution_2}
          message="This action will remove the nominee mandate. Do you want to continue?"
          cancelLabel="Cancel"
          label="Proceed"
          onCancel={() => _handleCancel(4)}
          onProceed={_handleDeleteMandate}
        />
      )}

      {/* delete mandate success modal */}
      {deleteMandateSuccessModal && (
        <SuccessModal
          show={deleteMandateSuccessModal}
          btnType={1}
          content={'Mandate Removed'}
          message={'Your payment mandate has been deleted successfully.'}
          label="View details"
          onClose={() => _handleCancel(5)}
          onPress={_handleViewDetails}
        />
      )}

      {/* primary success modal */}
      {showPrimarySuccess && (
        <SuccessModal
          show={showPrimarySuccess}
          btnType={2}
          content={'Primary Account Updated'}
          message={`${bankDetail?.name} - ${bankDetail?.masked_account_number?.slice(
            -4,
          )} has been set as your primary bank account.`}
          label="Go back"
          onClose={() => _handleCancel(3)}
          onPress={() => _handleCancel(3)}
        />
      )}

      {/* pause auto pay modal */}
      {showPauseAutoPay && (
        <PauseAutopayModal
          show={showPauseAutoPay}
          from={fromDate}
          pause={pauseDate}
          onCancel={() => _handleCancel(6)}
          onPause={_pauseAutopay}
        />
      )}

      {/* pause auto pay success modal */}
      {showPauseSuccessModal && (
        <SuccessModal
          show={showPauseSuccessModal}
          btnType={1}
          type={2}
          content={'Mandate Paused'}
          fromDate={fromDate}
          pauseDate={pauseDate}
          label="View details"
          onClose={() => _handleCancel(7)}
          onPress={_handleViewDetails}
        />
      )}

      {/* create mandate modal */}
      {createMandateModal == true && (
        <CreateMandateModal
          show={createMandateModal}
          title={'Select mandate amount up to'}
          loading={false}
          onClose={_handleCloseCreateMandateModal}
          onSelection={_handleContinueMandate}
        />
      )}

      {showOtpModal == true && (
        <VerifyOtpModal
          type={2}
          show={showOtpModal}
          title="OTP verification"
          description={`A 4-digit OTP has been sent to ${PROFILE_DATA?.phone?.phone_number}, Please enter it below to create a mandate`}
          invalidOtp={invalidOtp}
          loader={false}
          onPress={_handleOtp}
          onClose={() => setShowOtpModal(false)}
        />
      )}

      {/* limit success modal */}
      {showLimitSuccess && (
        <SuccessModal
          show={showLimitSuccess}
          btnType={1}
          content={'Limit Updated'}
          message={'Your mandate limit has been updated as requested.'}
          label="View details"
          onClose={() => _handleCancel(8)}
          onPress={_handleViewDetails}
        />
      )}

      {/* mandate create success modal */}
      {showMandateCreateSuccess && (
        <SuccessModal
          show={showMandateCreateSuccess}
          btnType={1}
          content={'Mandate Created'}
          message={'Your payment mandate has been set up successfully and is ready to use.'}
          label="View details"
          onClose={() => _handleCancel(9)}
          onPress={_handleViewDetails}
        />
      )}
    </SafeAreaView>
  );
};

export default BankDetail;
