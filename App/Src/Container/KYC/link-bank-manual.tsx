/* File : link-bank-manual.tsx
 * Description :link-bank-manual screen
 * Author URI : https://evoqins.com
 * Integrations :NIL
 * Version : v1.1
 */
import React, { useRef, useState } from 'react';
import { View, Text, TextInput } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StackNavigationProp } from '@react-navigation/stack';
import { useNavigation } from '@react-navigation/native';

// manual import
import { Styles } from '../../../Theme';
import { PrimaryButton } from '../../Component/Button';
import { CustomTextInput } from '../../Component/FormElements';
import { Chips } from '../../Component/Chips';

// Define the parameter types for each screen in the stack
type RootStackParamList = {
  'bank-verification': undefined;
};

type NavigationType = StackNavigationProp<RootStackParamList>;

const ACCOUNT_TYPES = [
  {
    id: 1,
    name: 'Savings account',
  },
  {
    id: 2,
    name: 'Current account',
  },
];

const LinkBankManual: React.FC = () => {
  // useNavigation variable
  const navigation = useNavigation<NavigationType>();
  // useRef variable
  const accountNumberRef = useRef<TextInput>(null);
  const ifscRef = useRef<TextInput>(null);
  const nameRef = useRef<TextInput>(null);

  // useState variables
  const [accountNumber, setAccountNumber] = useState<string>('');
  const [ifscCode, setIfscCode] = useState<string>('');
  const [name, setName] = useState<string>('');
  const [focusId, setFocusId] = useState<string>('');
  const [accountType, setAccountType] = useState<number | null>(null);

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
    navigation.navigate('bank-verification');
  };
  return (
    <SafeAreaView style={[Styles.flexGrowOne]} edges={[]}>
      <View style={[Styles.backgroundColorModal, Styles.flexOne, Styles.justifyFlexEnd]}>
        <View
          style={[
            Styles.FullWidth,
            Styles.backgroundColorWhite,
            Styles.borderTopLeftRadius24,
            Styles.borderTopRightRadius24,
            Styles.padding16,
            Styles.paddingTop24,
          ]}
        >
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
              data={ACCOUNT_TYPES}
              title="Are you a politically exposed person?"
              selectedId={accountType}
              onPress={(id) => _handleSelect(id)}
            />
          </View>
          <View style={[Styles.marginBottom16]}>
            <CustomTextInput
              id="account-number"
              type={2}
              label="Account number"
              isMandatory={false}
              value={accountNumber}
              inputRef={accountNumberRef}
              error={''}
              placeHolder="Enter account number here"
              editable={true}
              focusId={focusId}
              secureTextEntry={false}
              returnKeyType="done"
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
              isMandatory={false}
              value={ifscCode}
              inputRef={ifscRef}
              error={''}
              placeHolder="Enter IFSC here"
              editable={true}
              focusId={focusId}
              secureTextEntry={false}
              returnKeyType="done"
              autoCapitalize="none"
              autoFocus={false}
              onChangeText={(val) => setIfscCode(val)}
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
              isMandatory={false}
              value={name}
              inputRef={nameRef}
              error={''}
              placeHolder="Enter name here"
              editable={true}
              focusId={focusId}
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
          <View style={[Styles.marginVertical16]}>
            <PrimaryButton
              type={1}
              loading={false}
              isDisabled={false}
              card={false}
              label="Link bank"
              onPress={_linkBank}
            />
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
};

export default LinkBankManual;
