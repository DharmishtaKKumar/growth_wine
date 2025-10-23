/*
 *   File : add-bank.tsx
 *   Author URI : https://evoqins.com
 *   Description : add bank screen
 *   Integrations :nil
 *   Version : v1.1
 */
import React, { useEffect, useRef, useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, TextInput } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StackNavigationProp } from '@react-navigation/stack';
import { useNavigation } from '@react-navigation/native';

// manual import
import { COLORS, Styles } from '../../../Theme';
import { CustomNavBar } from '../../Component/Header';
import Icon from '../../../Assets/icon';
import { scaleWidth } from '../../../Helper/responsive';
import { PrimaryButton } from '../../Component/Button';
import { CustomTextInput, RadioGroup } from '../../Component/FormElements';
import { PennyDrop, SuccessModal } from '../../Component/Modal';
import { Statusbar } from '../../Component/Statusbar';

// define types
type RootStackParamList = {
  'manage-bank': undefined;
};

// define navigation type
type NavigationType = StackNavigationProp<RootStackParamList>;

const ACCOUNT_TYPES = [
  {
    id: 1,
    label: 'Savings',
  },
  {
    id: 2,
    label: 'Current',
  },
];

const AddNewBank: React.FC = () => {
  // useNavigation variable
  const navigation = useNavigation<NavigationType>();

  // useRef variables
  const accountNumberRef = useRef<TextInput | null>(null);
  const nameRef = useRef<TextInput | null>(null);
  const ifscRef = useRef<TextInput | null>(null);

  // useState variables
  const [accountNumber, setAccountNumber] = useState<string>('');
  const [accountNumberError, setAccountNumberError] = useState<string>('');
  const [name, setName] = useState<string>('');
  const [nameError, setNameError] = useState<string>('');
  const [accountType, setAccountType] = useState<number>(1);
  const [ifscCode, setIfscCode] = useState<string>('');
  const [ifscCodeError, setIfscCodeError] = useState<string>('');
  const [setAsPrimary, setSetAsPrimary] = useState<boolean>(false);
  const [focusId, setFocusId] = useState<string>('');
  const [showPennyDrop, setShowPennyDrop] = useState<boolean>(false);
  const [showSuccessModal, setShowSuccessModal] = useState<boolean>(false);

  // reset errors
  useEffect(() => {
    setAccountNumberError('');
  }, [accountNumber]);

  useEffect(() => {
    setNameError('');
  }, [name]);

  useEffect(() => {
    setIfscCodeError('');
  }, [ifscCode]);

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

  // Function - handle verify
  const _handleVerify = () => {
    const valid = _validation();
    if (valid === true) {
      setShowPennyDrop(true);
      setTimeout(() => {
        setShowPennyDrop(false);
        setShowSuccessModal(true);
      }, 1000);
    }
  };

  // Function - handle view details
  const _handleViewDetails = () => {
    setShowSuccessModal(false);
    navigation.navigate('manage-bank');
  };

  // Function - validation
  const _validation = () => {
    if (accountNumber == null || accountNumber.length == 0) {
      setAccountNumberError('Please enter your account number.');
      return false;
    } else if (name == null || name.length == 0) {
      setNameError('Please enter name.');
      return false;
    } else if (ifscCode == null || ifscCode.length == 0) {
      setIfscCodeError('Please enter IFSC code.');
      return false;
    }
    return true;
  };

  return (
    <SafeAreaView style={[Styles.flexGrowOne, Styles.backgroundColorWhite]} edges={['top']}>
      <Statusbar type={1} />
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
              keyboardType="default"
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
              placeHolder="Enter name here"
              editable={true}
              focusId={focusId}
              keyboardType="default"
              secureTextEntry={false}
              returnKeyType="done"
              autoCapitalize="none"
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
              data={ACCOUNT_TYPES}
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
              placeHolder="Enter IFSC here"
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
              onSubmitEditing={() => ifscRef.current?.focus()}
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
          loading={false}
          isDisabled={false}
          card={false}
          label="Verify"
          onPress={_handleVerify}
        />
      </ScrollView>
      {showPennyDrop && <PennyDrop show={showPennyDrop} onClose={() => setShowPennyDrop(false)} />}

      {showSuccessModal && (
        <SuccessModal
          show={showSuccessModal}
          btnType={1}
          content={'Mandate Created'}
          message={'Your payment mandate has been set up successfully and is ready to use.'}
          label="View Details"
          onClose={() => setShowSuccessModal(false)}
          onPress={_handleViewDetails}
        />
      )}
    </SafeAreaView>
  );
};

export default AddNewBank;
