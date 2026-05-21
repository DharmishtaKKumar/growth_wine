/* File : link-bank-manual.tsx
 * Description :link-bank-manual screen
 * Author URI : https://evoqins.com
 * Integrations :NIL
 * Version : v1.1
 */
import React, { useEffect, useRef, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StackNavigationProp } from '@react-navigation/stack';
import { useNavigation } from '@react-navigation/native';

// manual import
import { COLORS, CONSTANTS, Styles } from '../../../Theme';
import { PrimaryButton } from '../../Component/Button';
import { CustomDropDown, CustomTextInput, FileSelector } from '../../Component/FormElements';
import { Chips } from '../../Component/Chips';
import { Service } from '../../../Service';
import Toast from 'react-native-toast-message';
import { useSelector } from 'react-redux';
import { DropDownModal } from '../../Component/Modal';
import { Keyboard } from 'react-native';
import Icon from '../../../Assets/icon';
import { scaleWidth } from '../../../Helper/responsive';

// Define the parameter types for each screen in the stack
type RootStackParamList = {
  'kyc-summary': undefined;
};

type NavigationType = StackNavigationProp<RootStackParamList>;

const LinkBankManual: React.FC = () => {
  // useNavigation variable
  const navigation = useNavigation<NavigationType>();
  // useRef variable
  const accountNumberRef = useRef<TextInput>(null);
  const ifscRef = useRef<TextInput>(null);
  const nameRef = useRef<TextInput>(null);

  const GENERAL_DATA = useSelector((state: any) => state.Reducer.GENERAL_DATA);
  const SIGNUP_PROGRESS_DATA = useSelector((state: any) =>
    state.Reducer.SIGNUP_PROGRESS_DATA ? state.Reducer.SIGNUP_PROGRESS_DATA : null,
  );

  // useState variables
  const [accountNumber, setAccountNumber] = useState<string>('');
  const [accountNumberError, setAccountNumberError] = useState<string>('');
  const [ifscCode, setIfscCode] = useState<string>('');
  const [ifscCodeError, setIfscCodeError] = useState<string>('');
  const [name, setName] = useState<string>('');
  const [nameError, setNameError] = useState<string>('');
  const [focusId, setFocusId] = useState<string>('');
  const [accountType, setAccountType] = useState<number | null>(null);
  const [accountTypeError, setAccountTypeError] = useState<string>('');
  const [apiLoading, setApiLoading] = useState<boolean>(false);
  const [bankProofUrl, setBankProofUrl] = useState<string>('');
  const [bankProofUrlError, setBankProofUrlError] = useState<string>('');
  const [bankProofId, setBankProofId] = useState<number | null>(null);
  const [selectedBankProof, setSelectedBankProof] = useState<string>('');
  const [bankProofIdError, setBankProofIdError] = useState<string>('');
  const [bankProofModal, setBankProofModal] = useState<boolean>(false);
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

  useEffect(() => {
    console.log('kyc personal data added', JSON.stringify(SIGNUP_PROGRESS_DATA?.kyc_data));
    if (SIGNUP_PROGRESS_DATA?.current_step > 2) {
      setAccountNumber(SIGNUP_PROGRESS_DATA?.kyc_data?.bank_details?.account_number);
      setIfscCode(SIGNUP_PROGRESS_DATA?.kyc_data?.bank_details?.ifsc);
      setName(SIGNUP_PROGRESS_DATA?.kyc_data?.bank_details?.account_holder_name);
      setAccountType(SIGNUP_PROGRESS_DATA?.kyc_data?.bank_details?.account_type_id);
      setBankProofUrl(SIGNUP_PROGRESS_DATA?.kyc_data?.bank_details?.bank_proof);
      setBankProofId(SIGNUP_PROGRESS_DATA?.kyc_data?.bank_details?.bank_proof_id);
      setSelectedBankProof(SIGNUP_PROGRESS_DATA?.kyc_data?.bank_details?.bank_proof_type_text);
    }
  }, [SIGNUP_PROGRESS_DATA]);

  // reset errors
  useEffect(() => {
    setAccountTypeError('');
  }, [accountType]);

  useEffect(() => {
    setAccountNumberError('');
  }, [accountNumber]);

  useEffect(() => {
    setIfscCodeError('');
  }, [ifscCode]);

  useEffect(() => {
    setNameError('');
  }, [name]);

  useEffect(() => {
    setBankProofIdError('');
  }, [bankProofId]);

  useEffect(() => {
    setBankProofUrlError('');
  }, [bankProofUrl]);

  // Function - focus
  const _onFocusAnimation = (val: string) => {
    setFocusId(val);
  };

  // Function - handle blur
  const _onBlurAnimation = () => {
    setFocusId('');
  };

  // Function - handle select
  const _handleSelect = (id: number) => {
    setAccountType(id);
  };

  // Function - handle link bank
  const _linkBank = () => {
    const valid = _validation();
    if (valid == true) {
      // navigation.replace('bank-verification');
      setApiLoading(true);
      _saveBankManual();
    }
  };

  // Function - handle dropdown
  const _handleDropDown = () => {
    setBankProofModal(true);
  };

  const _handleErrorToast = (message: string) => {
    Toast.show({ type: 'failure', text1: message });
  };

  // handle file select
  function _handleFileSelect(data: any) {
    console.log('file selector', data);
    setBankProofUrl(data);
  }

  const _handleSelectItem = (item: any) => {
    setBankProofId(item?.id);
    setSelectedBankProof(item?.display_name);
    setBankProofModal(false);
  };

  // Function - validation
  const _validation = () => {
    if (accountType == null) {
      setAccountTypeError('Please mention your account type.');
      return false;
    } else if (accountNumber == null || accountNumber.length == 0) {
      setAccountNumberError('Please enter your account number.');
      return false;
    } else if (/[^0-9]/.test(accountNumber) || accountNumber.length <= 3) {
      setAccountNumberError('Invalid account number.');
      return false;
    } else if (ifscCode == null || ifscCode.length == 0) {
      setIfscCodeError('Please provide ifsc code.');
      return false;
    } else if (!/^[A-Za-z0-9]+$/.test(ifscCode)) {
      setIfscCodeError('Invalid ifsc code.');
      return false;
    } else if (name == null || name.trim().length === 0) {
      setNameError('Please provide account holder name.');
      return false;
    } else if (!/^[A-Za-z\s]+$/.test(name.trim()) || name.length < 3) {
      setNameError('Invalid holder name.');
      return false;
    } else if (bankProofId == null || selectedBankProof.length == 0) {
      setBankProofIdError('Please select bank proof.');
      return false;
    } else if (bankProofUrl.length == 0 || bankProofUrl == null) {
      setBankProofUrlError('Please upload your bank proof.');
      return false;
    }
    return true;
  };

  // API Function - save bank manual
  async function _saveBankManual() {
    const get = false;
    const api = 'kyc/save-bank-details';
    const token = null;
    const params = {
      account_type: accountType,
      account_number: accountNumber,
      ifsc: ifscCode,
      account_holder_name: name,
      bank_proof_type: bankProofId,
      bank_proof_url: bankProofUrl,
    };
    try {
      const response = await Service(get, api, params, token);
      console.log(api, ':::::==>', JSON.stringify(response), 'params ==>', JSON.stringify(params));
      if (response?.status_code == 200) {
        navigation.replace('kyc-summary');
      } else {
        Toast.show({ type: 'failure', text1: response?.message });
      }
      setApiLoading(false);
    } catch (err) {
      console.log('Something went wrong', err);
    }
  }

  return (
    <SafeAreaView
      style={[Styles.flexOne, Styles.backgroundColorModal]}
      forceInsets={CONSTANTS.forceInset}
      {...(Platform.OS === 'ios' ? { edges: ['top', 'left', 'right'] as const } : {})}
    >
      <KeyboardAvoidingView
        behavior={'padding'}
        enabled={Platform.OS === 'ios' ? true : keyBoardOffsetHeight != 0}
        keyboardShouldPersistTaps={'always'}
        style={[Styles.flexOne]}
      >
        <View style={[Styles.flexOne, Styles.justifyFlexEnd]}>
          <View
            style={[
              Styles.FullWidth,
              Styles.backgroundColorWhite,
              Styles.borderTopLeftRadius24,
              Styles.borderTopRightRadius24,
              Styles.padding16,
              Styles.paddingTop24,
              { maxHeight: '70%' },
            ]}
          >
            <ScrollView
              keyboardShouldPersistTaps={'always'}
              bounces={false}
              overScrollMode="never"
              showsVerticalScrollIndicator={false}
              contentContainerStyle={[Styles.paddingBottom16]}
            >
              <View style={[Styles.rowSpaceCenter]}>
                <Text
                  style={[
                    Styles.poppinsMedium,
                    Styles.fontSize16,
                    Styles.lineHeight20,
                    Styles.colorBlack,
                    Styles.marginRight6,
                  ]}
                >
                  Manually verify via bank
                </Text>
                <TouchableOpacity activeOpacity={0.8} onPress={() => navigation.goBack()}>
                  <Icon name="close" size={scaleWidth(16)} color={COLORS.BLACK} />
                </TouchableOpacity>
              </View>

              <Text
                style={[
                  Styles.poppinsRegular,
                  Styles.fontSize14,
                  Styles.lineHeight20,
                  Styles.colorGraniteGray,
                  Styles.marginBottom16,
                  Styles.marginTop4,
                ]}
              >
                ₹1 for verification, instant refund!
              </Text>
              <View style={[Styles.marginBottom16]}>
                <Chips
                  type={2}
                  data={GENERAL_DATA?.general_data?.bank_account_types}
                  isMandatory={true}
                  error={accountTypeError}
                  title="Account type"
                  selectedId={accountType}
                  onPress={(id) => _handleSelect(id)}
                />
              </View>
              <View style={[Styles.marginBottom16]}>
                <CustomTextInput
                  id="account-number"
                  type={2}
                  label="Account number"
                  isMandatory={true}
                  value={accountNumber}
                  inputRef={accountNumberRef}
                  error={accountNumberError}
                  placeHolder="Enter account number here"
                  editable={true}
                  focusId={focusId}
                  secureTextEntry={false}
                  maxLength={30}
                  returnKeyType="next"
                  keyboardType="number-pad"
                  autoCapitalize="none"
                  autoFocus={false}
                  onChangeText={(val) => setAccountNumber(val)}
                  onBlur={() => _onBlurAnimation()}
                  onFocus={() => _onFocusAnimation('account-number')}
                  autoCompleteType="none"
                  onSubmitEditing={() => accountNumberRef.current?.focus()}
                />
              </View>
              <View style={[Styles.marginBottom16]}>
                <CustomTextInput
                  id="ifsc"
                  type={2}
                  label="Enter IFSC code"
                  isMandatory={true}
                  value={ifscCode}
                  inputRef={ifscRef}
                  error={ifscCodeError}
                  placeHolder="Enter IFSC Code here"
                  editable={true}
                  focusId={focusId}
                  secureTextEntry={false}
                  keyboardType="default"
                  returnKeyType="done"
                  autoCapitalize="characters"
                  autoFocus={false}
                  onChangeText={(val) => setIfscCode(val.toUpperCase())}
                  onBlur={() => _onBlurAnimation()}
                  onFocus={() => _onFocusAnimation('ifsc')}
                  autoCompleteType="none"
                  onSubmitEditing={() => ifscRef.current?.focus()}
                />
              </View>
              <View style={[Styles.marginBottom16]}>
                <CustomTextInput
                  id="name"
                  type={2}
                  label="Enter account holder name"
                  isMandatory={true}
                  value={name}
                  inputRef={nameRef}
                  error={nameError}
                  placeHolder="Enter account holder name here"
                  editable={true}
                  focusId={focusId}
                  keyboardType="default"
                  secureTextEntry={false}
                  returnKeyType="done"
                  autoCapitalize="words"
                  autoFocus={false}
                  onChangeText={(val) => setName(val)}
                  onBlur={() => _onBlurAnimation()}
                  onFocus={() => _onFocusAnimation('name')}
                  autoCompleteType="none"
                  onSubmitEditing={() => nameRef.current?.focus()}
                />
              </View>
              <View style={[Styles.marginBottom16]}>
                <CustomDropDown
                  type={2}
                  label={'Add bank proof'}
                  placeHolder={'Select bank proof'}
                  isMandatory={true}
                  loader={false}
                  isDisabled={false}
                  data={selectedBankProof}
                  error={bankProofIdError}
                  onPress={_handleDropDown}
                />
              </View>
              <View style={[Styles.marginBottom16]}>
                <FileSelector
                  type={2}
                  docType={'pdf'}
                  label={'photo'}
                  fileName={bankProofUrl}
                  error={bankProofUrlError}
                  mandatory={true}
                  onRemoveDoc={() => setBankProofUrl('')}
                  onToastError={_handleErrorToast}
                  onSelect={_handleFileSelect}
                />
              </View>
              <View style={[Styles.marginTop16]}>
                <PrimaryButton
                  type={1}
                  loading={apiLoading}
                  isDisabled={apiLoading}
                  card={false}
                  label="Link bank"
                  onPress={_linkBank}
                />
              </View>
            </ScrollView>
          </View>
        </View>
      </KeyboardAvoidingView>
      {/* drop down modal */}
      {bankProofModal == true && (
        <DropDownModal
          show={bankProofModal}
          id={1}
          label="Please select bank proof"
          data={GENERAL_DATA?.general_data?.bank_proof_type}
          type={1}
          selectedId={bankProofId}
          searchInput={false}
          loader={false}
          onSelection={(item) => _handleSelectItem(item)}
          onClose={() => setBankProofModal(false)}
        />
      )}
    </SafeAreaView>
  );
};

export default LinkBankManual;
