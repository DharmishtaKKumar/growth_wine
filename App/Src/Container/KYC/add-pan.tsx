/* File : add-pan.tsx
 * Description :add pan screen
 * Author URI : https://evoqins.com
 * Integrations :NIL
 * Version : v1.1
 */
import React, { useEffect, useRef, useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TextInput,
  Keyboard,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StackNavigationProp } from '@react-navigation/stack';
import { useNavigation } from '@react-navigation/native';

// manual import
import { CONSTANTS, Styles } from '../../../Theme';
import { Statusbar } from '../../Component/Statusbar';
import { CustomNavBar } from '../../Component/Header';
import { PrimaryButton } from '../../Component/Button';
import { CustomDatePicker, CustomTextInput } from '../../Component/FormElements';
import { _formatDate } from '../../../Helper/converter';
import { VerifyOtpModal } from '../../Component/Modal';
import { Service } from '../../../Service';
import Toast from 'react-native-toast-message';
import { useSelector } from 'react-redux';

// Define the parameter types for each screen in the stack
type RootStackParamList = {
  'confirm-pan': undefined;
};

type NavigationType = StackNavigationProp<RootStackParamList>;

const AddPan: React.FC = () => {
  // useNavigation variable
  const navigation = useNavigation<NavigationType>();

  // useSelector variable
  const PROFILE_DATA = useSelector((state: any) => state.Reducer.USER_DATA);

  // useRef variable
  const panRef = useRef<TextInput>(null);

  // useState variable
  const [pan, setPan] = useState<string>('');
  const [panError, setPanError] = useState<string>('');
  const [focusId, setFocusId] = useState<string>('');
  const [dob, setDob] = useState<string>('');
  const [dobError, setDobError] = useState<string>('');
  const [showOtpModal, setShowOtpModal] = useState<boolean>(false);
  const [invalidOtp, setInvalidOtp] = useState<boolean>(false);
  const [maxDate, setMaxDate] = useState<Date>();
  const [panData, setPanData] = useState<any>({});
  const [apiLoading, setApiLoading] = useState<boolean>(false);
  const [phoneNumber, setPhoneNumber] = useState<string>('');
  const [otpLoader, setOtpLoader] = useState<boolean>(false);

  useEffect(() => {
    setPhoneNumber(PROFILE_DATA?.phone?.number);
  }, [PROFILE_DATA]);

  useEffect(() => {
    setPanError('');
  }, [pan]);

  useEffect(() => {
    setDobError('');
  }, [dob]);

  useEffect(() => {
    _maxDate(18);
  }, []);

  // get 18 year ago date
  function _maxDate(years: number) {
    const today_date = new Date();
    const d = (today_date.getUTCDate() < 10 ? '0' : '') + today_date.getUTCDate();
    const y = today_date.getUTCFullYear() - years;
    const m = (today_date.getUTCMonth() < 10 ? '0' : '') + (today_date.getUTCMonth() + 1);
    let js_date = [d, m, y].join('-');
    js_date = _formatDate(js_date);
    const date = new Date(js_date + 'T00:00:00.000Z');
    setMaxDate(date);
  }

  // Function - handle on press complete
  const _handleOnPress = () => {
    Keyboard.dismiss();

    const valid = _validate();
    if (valid == true) {
      setApiLoading(true);
      // setShowOtpModal(true);
      _verifyPan();
    }
  };

  // Function - focus
  const _onFocusAnimation = (val: string) => {
    setFocusId(val);
  };

  // Function - handle blur
  const _onBlurAnimation = () => {
    setFocusId('');
  };

  const _validate = () => {
    const panRegex = /^[A-Z]{5}[0-9]{4}[A-Z]$/;
    if (pan.length == 0) {
      setPanError('Provide your PAN card number to continue');
      panRef.current?.focus();
      return false;
    } else if (!panRegex.test(pan)) {
      setPanError('Please provide a valid PAN number');
      return false;
    } else if (dob.length == 0 || dob == null) {
      setDobError('Please enter date of birth');
      return false;
    }
    return true;
  };

  // Function - handle otp
  const _handleOtp = (otp: string) => {
    Keyboard.dismiss();
    setOtpLoader(true);
    setInvalidOtp(false);
    _verifyOtp(otp);
    // setShowOtpModal(false);
    // navigation.replace('confirm-pan');
  };

  // API Function - send otp
  async function _sendOtp() {
    const get = false;
    const api = 'kyc/send-mobile-otp';
    const token = null;
    const params = {
      mobile: phoneNumber,
    };
    try {
      const response = await Service(get, api, params, token);
      console.log(api, '==>', JSON.stringify(response), 'params ==>', JSON.stringify(params));
      if (response.status_code == 200) {
        setShowOtpModal(true);
      } else {
        setShowOtpModal(false);
        Toast.show({ type: 'failure', text1: response?.message });
      }
    } catch (err) {
      console.log('Something went wrong', err);
    }
  }

  // API Function - verify pan
  async function _verifyPan() {
    const formattedDob = dob ? dob.replaceAll('-', '/') : '';
    const get = false;
    const api = 'kyc/verify-pan';
    const token = null;
    const params = {
      pan: pan,
      dob: formattedDob,
    };
    try {
      const response = await Service(get, api, params, token);
      console.log(api, '==>', JSON.stringify(response), 'params ==>', JSON.stringify(params));
      if (response.status_code == 200) {
        setPanData(response?.data);
        _sendOtp();
      } else {
        Toast.show({ type: 'failure', text1: response?.message });
      }
      setApiLoading(false);
    } catch (err) {
      console.log('Something went wrong', err);
      setApiLoading(false);
    }
  }

  // API - verify otp
  async function _verifyOtp(otp: string) {
    const get = false;
    const api = 'kyc/verify-mobile-otp';
    const token = null;
    const params = {
      mobile: phoneNumber,
      otp: otp,
    };
    try {
      const response = await Service(get, api, params, token);
      console.log(api, '==>', JSON.stringify(response), 'params ==>', JSON.stringify(params));
      if (response.status_code == 200) {
        setShowOtpModal(false);
        navigation.replace('confirm-pan', { data: panData });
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
    <SafeAreaView
      style={[Styles.flexGrowOne, Styles.backgroundColorWhite]}
      forceInsets={CONSTANTS.forceInset}
    >
      <Statusbar type={1} />
      <KeyboardAvoidingView
        style={[Styles.flexOne]}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <View style={[Styles.paddingHorizontal16, Styles.paddingTop8]}>
          <CustomNavBar navigationEnabled={true} type={1} title="Account Setup" />
        </View>
        <ScrollView
          keyboardShouldPersistTaps={'always'}
          bounces={false}
          overScrollMode="never"
          showsVerticalScrollIndicator={false}
          contentContainerStyle={[Styles.paddingBottom16, Styles.paddingHorizontal16]}
        >
          {/* <CustomNavBar navigationEnabled={true} type={1} title="Account setup" /> */}
          <View>
            <Text
              style={[
                Styles.poppinsMedium,
                Styles.fontSize16,
                Styles.lineHeight20,
                Styles.colorBlack,
                Styles.marginBottom4,
              ]}
            >
              Enter your PAN number
            </Text>
            <Text
              style={[
                Styles.poppinsRegular,
                Styles.fontSize14,
                Styles.lineHeight20,
                Styles.colorGraniteGray,
              ]}
            >
              This helps verify your identity for KYC compliance.
            </Text>
            <View style={[Styles.marginTop24]}>
              <CustomTextInput
                id="pan"
                type={1}
                label="PAN number"
                isMandatory={true}
                value={pan}
                inputRef={panRef}
                error={panError}
                placeHolder="Enter PAN number"
                editable={true}
                focusId={focusId}
                secureTextEntry={false}
                returnKeyType="done"
                maxLength={10}
                autoCapitalize="characters"
                autoFocus={false}
                onChangeText={(val) => setPan(val?.toLocaleUpperCase())}
                onBlur={() => _onBlurAnimation()}
                onFocus={() => _onFocusAnimation('pan')}
                autoCompleteType="none"
                onSubmitEditing={() => Keyboard.dismiss()}
              />
            </View>

            <View style={[Styles.marginTop16]}>
              <CustomDatePicker
                label="Date of birth"
                isMandatory={true}
                type={1}
                error={dobError}
                value={dob}
                maxDate={maxDate}
                onConfirm={(val) => setDob(val)}
              />
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
      <View style={[Styles.padding16, Styles.alignItemsCenter]}>
        <Text
          style={[
            Styles.poppinsRegular,
            Styles.fontSize12,
            Styles.textAlignCenter,
            Styles.Width195,
            Styles.lineHeight16,
            Styles.colorGraniteGray,
          ]}
        >
          By proceeding, I agree to the{' '}
          <Text style={[Styles.poppinsMedium, Styles.colorLavender]}>Terms of Use</Text> and{' '}
          <Text style={[Styles.poppinsMedium, Styles.colorLavender]}>Privacy Policy</Text>
        </Text>
      </View>
      <View style={[Styles.margin16]}>
        <PrimaryButton
          type={1}
          loading={apiLoading}
          isDisabled={apiLoading || (pan.length === 10 && dob.length > 0)}
          card={false}
          label="Proceed to verify KYC"
          onPress={_handleOnPress}
        />
      </View>
      {showOtpModal == true && (
        <VerifyOtpModal
          type={2}
          label="Enter OTP"
          show={showOtpModal}
          title="Verify your PAN via OTP"
          description="Submit the OTP sent to your mobile number linked with Aadhaar to complete PAN verification."
          invalidOtp={invalidOtp}
          loader={otpLoader}
          onPress={_handleOtp}
          onClose={() => setShowOtpModal(false)}
        />
      )}
    </SafeAreaView>
  );
};

export default AddPan;
