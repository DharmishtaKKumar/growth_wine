/*
 *   File : manage-edit-sip.jsx
 *   Author URI : https://evoqins.com
 *   Description : manage-edit sip modal
 *   Integrations : nil
 *   Version : v1.1
 */
import React, { useRef, useState, useEffect } from 'react';
import {
  Image,
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { COLORS, Styles } from '../../../Theme';
import Images from '../../../Assets/Images';
import Icon from '../../../Assets/icon';
import { scaleWidth } from '../../../Helper/responsive';
import { _formatToRupees, _getSuffixesDate } from '../../../Helper/converter';
import { SIPDateModal, SuccessModal, VerifyOtpModal } from '../../Component/Modal';
import { AmountInput } from '../../Component/FormElements';
import { PrimaryButton } from '../../Component/Button';
import { RouteProp, useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { _getOTP } from '../../../Helper/api';
import Toast from 'react-native-toast-message';
import { Service } from '../../../Service';

// props
type SetManageEditSipProp = {
  show: boolean;
  onClose?: () => void;
};

// define navigation type
type NavigationType = StackNavigationProp<SetManageEditSipProp>;

// route params
type ManageEditSipRouteProp = RouteProp<
  { 'manage-edit-sip': { sip_id: number; sip_date: string; sip_amount: number } },
  'manage-edit-sip'
>;

type ManageEditSipProps = {
  route: ManageEditSipRouteProp;
};

const ManageEditSip: React.FC<ManageEditSipProps> = (props: ManageEditSipProps) => {
  // useNavigation variable
  const navigation = useNavigation<NavigationType>();

  const newSipAmountRef = useRef<TextInput>(null);

  const [sipId] = useState<number | null>(props.route.params?.sip_id ?? null);
  const [sipAmount] = useState<number>(props.route.params?.sip_amount ?? null);
  const [editSipDate, setEditSipDate] = useState<string>(props.route.params?.sip_date);
  const [amountInput, setAmountInput] = useState<boolean>(false);
  const [focusId, setFocusId] = useState<string>('');
  const [newSipAmount, setNewSipAmount] = useState<string>('');
  const [setNewSipAmountError, setLumpsumAmountError] = useState<string>('');
  const [sipDateModal, setSipDateModal] = useState<boolean>(false);
  const [showOtpModal, setShowOtpModal] = useState<boolean>(false);
  const [invalidOtp, setInvalidOtp] = useState<boolean>(false);
  const [successModalStatus, setSuccessModalStatus] = useState<boolean>(false);
  const [apiLoading, setApiLoading] = useState<boolean>(false);
  const [otpLoader, setOtpLoader] = useState<boolean>(false);

  useEffect(() => {
    setLumpsumAmountError('');
  }, [newSipAmount]);

  // Function - focus
  const _onFocusAnimation = (val: string) => {
    setFocusId(val);
  };

  // Function - handle blur
  const _onBlurAnimation = () => {
    setFocusId('');
  };

  // handle onClose
  const _onClose = () => {
    navigation.goBack();
  };

  //Function to handle the primary button
  const _handleContinue = () => {
    _getOtp();
  };

  const _handleEdit = (type: number) => {
    if (type == 1) {
      setSipDateModal(true);
    } else {
      setAmountInput(true);
    }
  };

  //Function to handle the selected Date
  const _handleCalendarDate = (selected_date: any) => {
    setEditSipDate(selected_date);
    setSipDateModal(false);
  };

  // Function - handle otp
  const _handleOtp = (otp: string) => {
    setOtpLoader(true);
    _editSIP(otp);
  };

  //Function to handle the successModal button
  const _handleSuccessModalButtons = () => {
    setSuccessModalStatus(false);
    navigation.navigate('manage-sip-detail');
  };

  // Function - API get otp
  async function _getOtp() {
    setInvalidOtp(false);
    try {
      const params = {
        otp_type: 1,
        type: 'Edit SIP',
      };
      const response = await _getOTP(params);
      console.log('EMAIL OTP :: ==>', JSON.stringify(response), 'params:', params);
      if (response?.status_code == 200) {
        setShowOtpModal(true);
      } else {
        Toast.show({ type: 'failure', text1: response?.message });
      }
      setApiLoading(false);
    } catch (err) {
      console.log('Something went wrong while fetching data. ', err);
      setApiLoading(false);
    }
  }

  // API Function edit sip
  async function _editSIP(otp: string) {
    const get = false;
    const api = 'sip/edit';
    const token = null;
    const params = {
      sip_id: sipId,
      sip_date: editSipDate,
      amount: newSipAmount,
      type: 'EDIT',
      otp: otp,
    };
    try {
      const response = await Service(get, api, params, token);
      console.log(api, '==>', JSON.stringify(response), 'params ==>', JSON.stringify(params));
      if (response.status_code == 200) {
        Keyboard.dismiss();
        setInvalidOtp(false);
        setShowOtpModal(false);
        setSuccessModalStatus(true);
      } else {
        Toast.show({ type: 'failure', text1: response?.message });
      }
      setOtpLoader(false);
    } catch (err) {
      console.log('Something went wrong', err);
      setOtpLoader(false);
    }
  }

  return (
    // <Modal statusBarTranslucent animationType="fade" transparent visible={props.show}>

    <SafeAreaView style={[Styles.flexGrowOne]} edges={['top']}>
      <KeyboardAvoidingView
        style={[Styles.flexOne]}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <View style={[Styles.flexOne, Styles.justifyFlexEnd]}>
          <View
            style={[
              Styles.flexOne,
              Styles.alignItemsCenter,
              Styles.justifyFlexEnd,
              Styles.backgroundColorModal,
            ]}
          >
            <View
              style={[
                Styles.Width352,
                Styles.padding16,
                Styles.borderTopRightRadius24,
                Styles.borderTopLeftRadius24,
                Styles.backgroundColorWhite,
                Styles.paddingBottom32,
              ]}
            >
              <View style={[Styles.row, Styles.rowCenter, Styles.spaceBetween]}>
                <Text
                  style={[
                    Styles.fontSize14,
                    Styles.lineHeight28,
                    Styles.poppinsSemiBold,
                    Styles.colorBlack,
                  ]}
                >
                  Edit SIP
                </Text>
                <TouchableOpacity activeOpacity={0.7} onPress={() => _onClose()}>
                  <Icon name={'close'} size={scaleWidth(16)} color={COLORS.DAVY_GREY} />
                </TouchableOpacity>
              </View>

              <View
                style={[
                  Styles.marginTop16,
                  Styles.borderWidth1,
                  Styles.borderColorLightLavender,
                  Styles.borderRadius16,
                  Styles.marginBottom16,
                  Styles.backgroundColorLightPurple,
                ]}
              >
                <View style={[Styles.row, Styles.spaceBetween, Styles.center]}>
                  <View style={[Styles.paddingLeft8, Styles.paddingVertical8]}>
                    <Image
                      source={Images.house}
                      style={[
                        Styles.Height40,
                        Styles.Width40,
                        Styles.borderRadius106,
                        Styles.backgroundColorWhite,
                        Styles.resizeModeContain,
                      ]}
                    />
                  </View>
                  <View style={[Styles.flexOne, Styles.marginLeft8, Styles.paddingVertical16]}>
                    <Text
                      style={[
                        Styles.fontSize14,
                        Styles.lineHeight16,
                        Styles.poppinsMedium,
                        Styles.colorBlack,
                      ]}
                    >
                      Dream home
                    </Text>
                  </View>
                </View>

                <View
                  style={[
                    Styles.backgroundColorGhostWhite,
                    Styles.paddingHorizontal8,
                    Styles.borderBottomLeftRadius16,
                    Styles.borderBottomRightRadius16,
                  ]}
                >
                  <View
                    style={[
                      Styles.row,
                      Styles.alignItemsCenter,
                      Styles.paddingVertical8,
                      Styles.spaceBetween,
                    ]}
                  >
                    <View>
                      <Text
                        style={[
                          Styles.fontSize12,
                          Styles.lineHeight16,
                          Styles.poppinsMedium,
                          Styles.colorBlack,
                        ]}
                      >
                        SIP date
                      </Text>
                    </View>
                    <View style={[Styles.row, Styles.alignItemsCenter]}>
                      <Text
                        style={[
                          Styles.fontSize12,
                          Styles.lineHeight16,
                          Styles.poppinsMedium,
                          Styles.colorBlack,
                        ]}
                      >
                        {editSipDate}
                        {_getSuffixesDate(editSipDate)} of every month{' '}
                      </Text>
                      <TouchableOpacity activeOpacity={0.7} onPress={() => _handleEdit(1)}>
                        <Text
                          style={[
                            Styles.fontSize12,
                            Styles.lineHeight16,
                            Styles.colorPrimary,
                            Styles.poppinsMedium,
                          ]}
                        >
                          Edit
                        </Text>
                      </TouchableOpacity>
                    </View>
                  </View>

                  <View
                    style={[
                      Styles.Height1,
                      Styles.backgroundColorLightPurple,
                      Styles.borderRadius10,
                    ]}
                  />

                  <View
                    style={[
                      Styles.row,
                      Styles.alignItemsCenter,
                      Styles.paddingVertical8,
                      Styles.spaceBetween,
                    ]}
                  >
                    <View>
                      <Text
                        style={[
                          Styles.fontSize12,
                          Styles.lineHeight16,
                          Styles.poppinsMedium,
                          Styles.colorBlack,
                        ]}
                      >
                        SIP amount
                      </Text>
                    </View>
                    <View style={[Styles.row, Styles.alignItemsCenter]}>
                      <Text
                        style={[
                          Styles.fontSize12,
                          Styles.lineHeight16,
                          Styles.poppinsMedium,
                          Styles.colorBlack,
                        ]}
                      >
                        <Text
                          style={[
                            Styles.fontSize12,
                            Styles.lineHeight16,
                            Styles.interMedium,
                            Styles.paddingVertical10,
                            Styles.colorBlack,
                          ]}
                        >
                          ₹{_formatToRupees(sipAmount)}{' '}
                        </Text>
                      </Text>
                      <TouchableOpacity activeOpacity={0.7} onPress={() => _handleEdit(2)}>
                        <Text
                          style={[
                            Styles.fontSize12,
                            Styles.lineHeight16,
                            Styles.colorPrimary,
                            Styles.poppinsMedium,
                          ]}
                        >
                          Edit
                        </Text>
                      </TouchableOpacity>
                    </View>
                  </View>
                  {amountInput == true && (
                    <>
                      <View
                        style={[
                          Styles.Height1,
                          Styles.backgroundColorLightPurple,
                          Styles.borderRadius10,
                        ]}
                      />

                      <View
                        style={[
                          Styles.row,
                          Styles.alignItemsCenter,
                          Styles.paddingBottom8,
                          Styles.spaceBetween,
                        ]}
                      >
                        <View>
                          <Text
                            style={[
                              Styles.fontSize12,
                              Styles.lineHeight16,
                              Styles.poppinsMedium,
                              Styles.colorBlack,
                            ]}
                          >
                            Set new SIP amount
                          </Text>
                        </View>
                        <View style={[Styles.row, Styles.alignItemsCenter]}>
                          <View style={[Styles.Width114]}>
                            <AmountInput
                              id="lumpsum"
                              value={_formatToRupees(newSipAmount)}
                              type={1}
                              customWrapperStyle={[Styles.Height32]}
                              placeHolder="70,00,000"
                              autoCapitalize="none"
                              focusId={focusId}
                              isMandatory={false}
                              editable={true}
                              inputRef={newSipAmountRef}
                              returnKeyType="done"
                              secureTextEntry={false}
                              maxLength={8}
                              error={setNewSipAmountError}
                              onFocus={() => _onFocusAnimation('phone')}
                              onBlur={() => _onBlurAnimation()}
                              onSubmitEditing={() => newSipAmountRef.current?.focus()}
                              onChangeText={(val: string) => setNewSipAmount(val)}
                              autoCompleteType="off"
                            />
                          </View>
                        </View>
                      </View>
                    </>
                  )}
                </View>
              </View>

              {amountInput == true && newSipAmount != 0 && (
                <View
                  style={[
                    Styles.Width320,
                    Styles.backgroundColorMistyRose,
                    Styles.borderRadius16,
                    Styles.paddingVertical8,
                    Styles.paddingHorizontal10,
                    Styles.row,
                  ]}
                >
                  <Image
                    source={Images.note_icon}
                    // size={scaleWidth(16)}
                    style={[
                      Styles.marginRight8,
                      Styles.marginTop4,
                      Styles.HeightWidth16,
                      Styles.tintColorBrown,
                    ]}
                  />

                  <Text
                    style={[
                      Styles.fontSize12,
                      Styles.lineHeight18,
                      Styles.poppinsRegular,
                      Styles.colorBrown,
                      Styles.Width276,
                    ]}
                  >
                    Your SIP amount will go from ₹22,500 to{' '}
                    <Text
                      style={[
                        Styles.fontSize12,
                        Styles.lineHeight18,
                        Styles.interMedium,
                        // Styles.paddingVertical10,
                        Styles.colorBrown,
                      ]}
                    >
                      ₹ {_formatToRupees(newSipAmount)}{' '}
                    </Text>
                    starting this month.
                  </Text>
                </View>
              )}

              <View style={[Styles.marginTop16, Styles.backgroundColorWhite]}>
                <PrimaryButton
                  label="Save changes"
                  type={1}
                  isDisabled={apiLoading}
                  loading={apiLoading}
                  card={false}
                  onPress={_handleContinue}
                />
              </View>
            </View>
          </View>
        </View>
        {/* sip date modal */}
        {sipDateModal && (
          <SIPDateModal
            show={sipDateModal}
            selected_date={editSipDate}
            onClose={() => setSipDateModal(false)}
            onSelectDate={_handleCalendarDate}
          />
        )}

        {/* verify otp modal */}
        {showOtpModal == true && (
          <VerifyOtpModal
            type={1}
            show={showOtpModal}
            title="OTP Verification"
            invalidOtp={invalidOtp}
            loader={otpLoader}
            onPress={_handleOtp}
            onClose={() => setShowOtpModal(false)}
          />
        )}

        {/* Success modal of sip */}
        {successModalStatus && (
          <SuccessModal
            show={successModalStatus}
            type={2}
            content={'SIP updated successfully'}
            message={'Your SIP has been updated successfully'}
            label="View Details"
            onClose={() => _handleSuccessModalButtons()}
            onPress={() => _handleSuccessModalButtons()}
          />
        )}
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default ManageEditSip;
