import {
  View,
  Text,
  Keyboard,
  Modal,
  KeyboardAvoidingView,
  TouchableOpacity,
  TextInput,
  Platform,
} from 'react-native';
import React, { useEffect, useRef, useState } from 'react';
import { COLORS, Styles } from '../../../Theme';
import { scaleWidth } from '../../../Helper/responsive';
import Icon from '../../../Assets/icon';
import OtpInput from '../FormElements/otp-input';
import { PrimaryButton } from '../Button';
import { useSelector } from 'react-redux';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Toast from 'react-native-toast-message';
import { toastConfig } from '../../../Navigator/router';

// Define the type of data object
type VerifyOTPModalProps = {
  type: number;
  label: string;
  show: boolean;
  title: string;
  invalidOtp: boolean;
  loader: boolean;
  description: string;
  onPress: (otp: string) => void;
  onClose: () => void;
  onResend?: () => void;
};

const VerifyOtpModal: React.FC<VerifyOTPModalProps> = (props: VerifyOTPModalProps) => {
  const insets = useSafeAreaInsets();
  // use reference variable
  const otpRef = useRef<TextInput | null>(null);

  // useSelector variable
  const PROFILE_DATA = useSelector((state: any) => state.Reducer.USER_DATA);

  // useState variables
  const [modalVisible, setModalVisible] = useState<boolean>(props.show);
  const [otp, setOtp] = useState<string>('');
  const [otpError, setOtpError] = useState<string>('');
  const [invalidOtp, setInvalidOtp] = useState<boolean>(props.invalidOtp);
  const [apiLoading, setApiLoading] = useState<boolean>(false);
  const [focusId, setFocusId] = useState<string>('');
  // const [keyBoardOffsetHeight, setKeyboardOffsetHeight] = useState<number>(0);
  const [second, setSecond] = useState<number>(60);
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

  // Set email otp timer
  useEffect(() => {
    // console.log(JSON.stringify(PROFILE_DATA));
    if (second > 0) {
      setTimeout(() => setSecond(second - 1), 1000);
    }
  }, [second]);

  useEffect(() => {
    setInvalidOtp(props.invalidOtp);
    if (props.invalidOtp == true) {
      setOtp('');
    }
  }, [props.invalidOtp]);

  useEffect(() => {
    setApiLoading(props.loader);
  }, [props.loader]);

  // show modal
  useEffect(() => {
    setModalVisible(props.show);
  }, [props.show]);

  // validation function
  function _validateFields() {
    if (otp.length != 4) {
      setOtpError('Please enter a valid OTP');
      return false;
    } else if (/[^0-9]/.test(otp)) {
      setOtpError('Invalid OTP');
      return false;
    }
    return true;
  }

  // Function - handle verify otp
  function _handleVerifyOtp() {
    Keyboard.dismiss();
    const valid = _validateFields();
    if (valid == true && props?.onPress) {
      props?.onPress(otp);
      setTimeout(() => {
        setOtp('');
      }, 700);
    }
  }

  // Function - handle close
  const _onClose = () => {
    props.onClose();
  };

  // Function - text input function for focus
  const _onFocusAnimation = (val: string) => {
    setFocusId(val);
  };

  // Function - text input functions for blur
  const _onBlurAnimation = () => {
    setFocusId('');
  };

  // Function - handle email otp
  function _handleOtp(status: boolean, otp: any) {
    setOtp(otp);
    setOtpError('');
    setInvalidOtp(false);
    if (status == true) {
      otpRef.current?.focus();
    }
  }

  // Function - resend OTP
  function _resendPhoneOtp() {
    setSecond(60);
    setOtp('');
    setOtpError('');
    setInvalidOtp(false);
    props.onResend?.();
  }

  return (
    <Modal
      statusBarTranslucent
      animationType={'fade'}
      transparent={true}
      visible={modalVisible}
      onRequestClose={() => _onClose()}
    >
      <KeyboardAvoidingView
        behavior={'padding'}
        enabled={Platform.OS === 'ios' ? true : keyBoardOffsetHeight != 0}
        keyboardShouldPersistTaps={'always'}
        style={[Styles.flexOne]}
      >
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
              Styles.borderTopLeftRadius24,
              Styles.borderTopRightRadius24,
              Styles.backgroundColorWhite,
              {
                paddingBottom:
                  keyBoardOffsetHeight > 0 ? scaleWidth(16) : insets.bottom + scaleWidth(16),
              },
            ]}
          >
            <View style={[Styles.rowSpaceCenter, Styles.marginBottom16]}>
              <Text
                style={[
                  Styles.poppinsSemiBold,
                  Styles.fontSize14,
                  Styles.lineHeight28,
                  Styles.colorBlack,
                ]}
              >
                {props.title}
              </Text>
              <TouchableOpacity activeOpacity={0.8} onPress={_onClose}>
                <Icon name={'close'} size={scaleWidth(16)} color={COLORS.DAVY_GREY} />
              </TouchableOpacity>
            </View>
            {props.type == 1 ? (
              <Text
                style={[
                  Styles.poppinsRegular,
                  Styles.fontSize12,
                  Styles.colorTextGrey,
                  Styles.marginBottom16,
                ]}
              >
                A 4-digit OTP has been sent to{' '}
                <Text style={[Styles.poppinsMedium, Styles.colorBlack]}>
                  {PROFILE_DATA?.phone?.phone_number},
                </Text>{' '}
                Please enter it below to redeem your fund
              </Text>
            ) : (
              <Text
                style={[
                  Styles.poppinsRegular,
                  Styles.fontSize12,
                  Styles.colorTextGrey,
                  Styles.marginBottom16,
                ]}
              >
                {props.description}
              </Text>
            )}

            <OtpInput
              id={'otp'}
              label={props.label ? props.label : 'OTP'}
              type={1}
              isPin={false}
              value={otp}
              error={otpError}
              autoFocus={true}
              pinInvalid={invalidOtp}
              inputRef={otpRef}
              focusId={focusId}
              onFocus={() => _onFocusAnimation('otp')}
              onBlur={() => _onBlurAnimation()}
              onSubmit={() => Keyboard.dismiss()}
              onChangeValue={_handleOtp}
            />
            <View style={[Styles.rowCenter, Styles.marginTop16, Styles.marginBottom20]}>
              <Text
                style={[
                  Styles.poppinsRegular,
                  Styles.fontSize14,
                  Styles.lineHeight20,
                  Styles.colorTextGrey,
                ]}
              >
                Didn’t get code yet?
              </Text>
              <TouchableOpacity
                activeOpacity={0.6}
                disabled={second != 0}
                style={[Styles.marginLeft4, Styles.rowCenter]}
                onPress={() => _resendPhoneOtp()}
              >
                <Text
                  style={[
                    Styles.poppinsMedium,
                    Styles.fontSize14,
                    Styles.lineHeight20,
                    Styles.colorPrimary,
                  ]}
                >
                  Resend OTP{' '}
                </Text>
                {second > 0 ? (
                  <Text
                    style={[
                      Styles.poppinsMedium,
                      Styles.fontSize14,
                      Styles.lineHeight20,
                      Styles.colorPrimary,
                    ]}
                  >
                    in {second} {second > 1 ? 'seconds' : 'second'}
                  </Text>
                ) : (
                  ''
                )}
              </TouchableOpacity>
            </View>
            <PrimaryButton
              type={1}
              loading={apiLoading}
              isDisabled={apiLoading}
              card={false}
              label="Verify OTP"
              onPress={_handleVerifyOtp}
            />
          </View>
        </View>
      </KeyboardAvoidingView>
      <Toast
        position="bottom"
        bottomOffset={Platform.OS === 'android' ? 20 + insets.bottom : 20}
        config={toastConfig}
        autoHide={true}
        swipeable={false}
        onPress={() => {
          Toast.hide();
        }}
      />
    </Modal>
  );
};

export default VerifyOtpModal;
