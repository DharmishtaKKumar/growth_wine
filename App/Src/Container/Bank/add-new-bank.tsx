/*
 *   File : add-bank.tsx
 *   Author URI : https://evoqins.com
 *   Description : add bank screen
 *   Integrations :nil
 *   Version : v1.1
 */
import React, { useEffect, useRef, useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  TextInput,
  Keyboard,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StackNavigationProp } from '@react-navigation/stack';
import { useNavigation } from '@react-navigation/native';

// manual import
import { COLORS, Styles } from '../../../Theme';
import { CustomNavBar } from '../../Component/Header';
import Icon from '../../../Assets/icon';
import { scaleWidth } from '../../../Helper/responsive';
import { PrimaryButton } from '../../Component/Button';
import {
  CustomDropDown,
  CustomTextInput,
  FileSelector,
  RadioGroup,
} from '../../Component/FormElements';
import { DropDownModal, PennyDrop, SuccessModal } from '../../Component/Modal';
import { Statusbar } from '../../Component/Statusbar';
import { Service } from '../../../Service';
import Toast from 'react-native-toast-message';
import { useSelector } from 'react-redux';

// define types
type RootStackParamList = {
  'manage-bank': undefined;
};

// define navigation type
type NavigationType = StackNavigationProp<RootStackParamList>;

const AddNewBank: React.FC = () => {
  // useNavigation variable
  const navigation = useNavigation<NavigationType>();

  const GENERAL_DATA = useSelector((state: any) => state.Reducer.GENERAL_DATA);

  // useRef variables
  const accountNumberRef = useRef<TextInput | null>(null);
  const nameRef = useRef<TextInput | null>(null);
  const ifscRef = useRef<TextInput | null>(null);

  // useState variables
  const [accountNumber, setAccountNumber] = useState<string>('');
  const [accountNumberError, setAccountNumberError] = useState<string>('');
  const [name, setName] = useState<string>('');
  const [nameError, setNameError] = useState<string>('');
  const [accountType, setAccountType] = useState<number | null>(
    GENERAL_DATA?.general_data?.bank_account_types[0]?.id,
  );
  const [ifscCode, setIfscCode] = useState<string>('');
  const [ifscCodeError, setIfscCodeError] = useState<string>('');
  const [setAsPrimary, setSetAsPrimary] = useState<boolean>(false);
  const [focusId, setFocusId] = useState<string>('');
  const [showPennyDrop, setShowPennyDrop] = useState<boolean>(false);
  const [showSuccessModal, setShowSuccessModal] = useState<boolean>(false);
  const [apiLoading, setApiLoading] = useState<boolean>(false);
  const [bankId, setBankId] = useState<any>('');
  const [bankProofUrl, setBankProofUrl] = useState<string>('');
  const [bankProofUrlError, setBankProofUrlError] = useState<string>('');
  const [bankProofId, setBankProofId] = useState<number | null>(null);
  const [bankProofIdError, setBankProofIdError] = useState<string>('');
  const [selectedBankProof, setSelectedBankProof] = useState<string>('');
  const [bankProofModal, setBankProofModal] = useState<boolean>(false);

  // reset errors
  useEffect(() => {
    setAccountNumberError('');
  }, [accountNumber]);

  // useEffect(() => {
  //   setAccountTypeError('');
  // }, [accountType]);

  useEffect(() => {
    setNameError('');
  }, [name]);

  useEffect(() => {
    setIfscCodeError('');
  }, [ifscCode]);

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

  // Function - handle set as primary
  const _setAsPrimary = () => {
    setSetAsPrimary(!setAsPrimary);
  };

  // handle account type selection
  const _handleSelectAccountType = (id: number) => {
    setAccountType(id);
  };

  const _handleErrorToast = (message: string) => {
    Toast.show({ type: 'failure', text1: message });
  };

  // Function - handle dropdown
  const _handleDropDown = () => {
    setBankProofModal(true);
  };

  const _handleSelectItem = (item: any) => {
    setBankProofId(item?.id);
    setSelectedBankProof(item?.display_name);
    setBankProofModal(false);
  };

  // Function - handle verify
  const _handleVerify = () => {
    const valid = _validation();
    Keyboard.dismiss();

    if (valid === true) {
      setApiLoading(true);
      // setShowPennyDrop(true);
      // setTimeout(() => {
      //   setShowPennyDrop(false);
      //   setShowSuccessModal(true);
      // }, 1000);
      _addNewBank();
    }
  };

  // Function - handle view details
  const _handleViewDetails = () => {
    setShowSuccessModal(false);
    navigation.replace('bank-detail', { id: bankId });
  };

  // handle file select
  function _handleFileSelect(data: any) {
    console.log('file selector', data);
    setBankProofUrl(data);
  }

  // Function - validation
  const _validation = () => {
    if (accountNumber == null || accountNumber.length == 0) {
      setAccountNumberError('Please enter your account number.');
      return false;
    } else if (/[^0-9]/.test(accountNumber) || accountNumber.length <= 3) {
      setAccountNumberError('Invalid account number.');
      return false;
    } else if (name == null || name.length == 0) {
      setNameError('Please enter name.');
      return false;
    } else if (!/^[A-Za-z\s]+$/.test(name.trim()) || name.length < 3) {
      setNameError('Invalid holder name.');
      return false;
    } else if (ifscCode == null || ifscCode.length == 0) {
      setIfscCodeError('Please enter IFSC code.');
      return false;
    } else if (!/^[A-Za-z0-9]+$/.test(ifscCode)) {
      setIfscCodeError('Invalid ifsc code.');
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

  // API Function - add new bank
  async function _addNewBank() {
    const get = false;
    const api = 'profile/bank/add-bank';
    const token = null;
    const params = {
      // bank_id: null,
      account_number: accountNumber,
      account_holder_name: name,
      account_type: accountType,
      ifsc: ifscCode,
      bank_proof_type: bankProofId,
      bank_proof_url: bankProofUrl,
      set_as_primary: setAsPrimary,
    };
    try {
      const response = await Service(get, api, params, token);
      console.log(api, '==>', JSON.stringify(response), 'params ==>', JSON.stringify(params));
      if (response.status_code == 200) {
        setShowPennyDrop(true);
        setTimeout(() => {
          setBankId(response?.data?.bank_id);
          setShowPennyDrop(false);
          setShowSuccessModal(true);
        }, 1000);
      } else {
        Toast.show({ type: 'failure', text1: response?.message });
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
      <KeyboardAvoidingView
        style={[Styles.flexOne]}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <ScrollView
          style={[Styles.flexOne, Styles.paddingVertical16]}
          keyboardShouldPersistTaps={'always'}
          bounces={false}
          overScrollMode="never"
          showsVerticalScrollIndicator={false}
          contentContainerStyle={[
            //   Styles.flexGrowOne,
            Styles.paddingHorizontal16,
            Styles.paddingBottom50,
          ]}
        >
          <CustomNavBar type={1} navigationEnabled={true} title="Add Bank Account" />
          <View style={[Styles.marginTop16]}>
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
                returnKeyType="done"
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
            <View style={[Styles.marginBottom20]}>
              <RadioGroup
                data={GENERAL_DATA?.general_data?.bank_account_types}
                label={'Account type'}
                isMandatory={true}
                selectedItem={accountType}
                onSelectItem={_handleSelectAccountType}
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
                onChangeText={(val) => setIfscCode(val)}
                onBlur={() => _onBlurAnimation()}
                onFocus={() => _onFocusAnimation('ifsc')}
                autoCompleteType="none"
                onSubmitEditing={() => Keyboard.dismiss()}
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
            <TouchableOpacity
              activeOpacity={0.8}
              style={[Styles.rowCenter, Styles.marginBottom16]}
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
            <View
              style={[
                Styles.backgroundColorPowderPink,
                Styles.padding8,
                Styles.borderRadius12,
                Styles.marginBottom24,
              ]}
            >
              <View style={[Styles.row]}>
                <Icon
                  name="info-circle"
                  size={scaleWidth(10)}
                  color={COLORS.PRIMARY}
                  style={[Styles.marginRight6]}
                />
                <Text
                  style={[
                    Styles.poppinsRegular,
                    Styles.fontSize10,
                    Styles.lineHeight14,
                    Styles.colorPrimary,
                  ]}
                >
                  We’ll debit ₹1 from your account to verify the details. We’ll refund this once the
                  verification is complete .
                </Text>
              </View>
            </View>
          </View>
          <PrimaryButton
            type={1}
            loading={apiLoading}
            isDisabled={apiLoading}
            card={false}
            label="Verify"
            onPress={_handleVerify}
          />
        </ScrollView>
      </KeyboardAvoidingView>
      {showPennyDrop && <PennyDrop show={showPennyDrop} onClose={() => setShowPennyDrop(false)} />}

      {showSuccessModal && (
        <SuccessModal
          show={showSuccessModal}
          btnType={1}
          content={'Bank Verified'}
          message={'Your bank account is verified. You can now proceed to set up a mandate.'}
          label="View Details"
          onClose={() => setShowSuccessModal(false)}
          onPress={_handleViewDetails}
        />
      )}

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

export default AddNewBank;
