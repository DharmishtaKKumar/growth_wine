/* File : add-personal-details.tsx
 * Description :add personal details screen
 * Author URI : https://evoqins.com
 * Integrations :NIL
 * Version : v1.1
 */
import React, { useEffect, useRef, useState } from 'react';
import { View, Text, ScrollView, TextInput } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StackNavigationProp } from '@react-navigation/stack';
import { useNavigation } from '@react-navigation/native';

// manual import
import { Styles } from '../../../Theme';
import { Statusbar } from '../../Component/StatusBar';
import { CustomNavBar } from '../../Component/Header';
import { PrimaryButton } from '../../Component/Button';
import { Chips } from '../../Component/Chips';
import { CustomTextInput } from '../../Component/FormElements';

// Define the parameter types for each screen in the stack
type RootStackParamList = {
  'kyc-summary': { step: number };
};

type NavigationType = StackNavigationProp<RootStackParamList>;

const MARITAL_STATUS = [
  {
    id: 1,
    name: 'Single',
  },
  {
    id: 2,
    name: 'Married',
  },
];

const TAX_RESIDENT = [
  {
    id: 1,
    name: 'Yes',
  },
  {
    id: 2,
    name: 'No',
  },
];

const POLITICALLY_EXPOSED = [
  {
    id: 1,
    name: 'Yes',
  },
  {
    id: 2,
    name: 'No',
  },
];

const ANNUAL_INCOME = [
  {
    id: 1,
    name: 'Below ₹1L',
  },
  {
    id: 2,
    name: '₹1L - ₹5L',
  },
  {
    id: 3,
    name: '₹5L - ₹10L',
  },
  {
    id: 4,
    name: '₹10L - ₹25L',
  },
  {
    id: 5,
    name: 'Above ₹25L',
  },
];

const AddPersonalDetails: React.FC = () => {
  // useNavigation variable
  const navigation = useNavigation<NavigationType>();

  // useRef variables
  const citizenshipRef = useRef<TextInput>(null);
  const occupationRef = useRef<TextInput>(null);

  // useState variables
  const [maritalStatus, setMaritalStatus] = useState<number | null>(null);
  const [citizenship, setCitizenship] = useState<string>('');
  const [citizenshipError, setCitizenshipError] = useState<string>('');
  const [taxPayingResident, setTaxPayingResident] = useState<number | null>(null);
  const [politicallyExposed, setPoliticallyExposed] = useState<number | null>(null);
  const [annualIncome, setAnnualIncome] = useState<number | null>(null);
  const [occupation, setOccupation] = useState<string>('');
  const [focusId, setFocusId] = useState<string>('');

  // reset errors
  useEffect(() => {
    setCitizenshipError('');
  }, [citizenship]);

  // Function - focus
  const _onFocusAnimation = (val: string) => {
    setFocusId(val);
  };

  // Function - handle blur
  const _onBlurAnimation = () => {
    setFocusId('');
  };

  // Function - handle select
  const _handleSelect = (id: number, type: number) => {
    console.log('selected id :::', id);
    if (type == 1) {
      setMaritalStatus(id);
    } else if (type == 2) {
      setTaxPayingResident(id);
    } else if (type == 3) {
      setPoliticallyExposed(id);
    } else {
      setAnnualIncome(id);
    }
  };

  // Function - handle continue
  const _handleContinue = () => {
    const valid = _validation();
    if (valid == true) {
      navigation.navigate('kyc-summary', { step: 2 });
    }
  };

  // Function - validation
  const _validation = () => {
    if (citizenship.length == 0 || citizenship == null) {
      setCitizenshipError('Please enter your citizenship.');
      return false;
    }
    return true;
  };
  return (
    <SafeAreaView style={[Styles.flexGrowOne, Styles.backgroundColorWhite]} edges={['top']}>
      <Statusbar type={1} />
      <View style={[Styles.flexOne]}>
        <ScrollView
          keyboardShouldPersistTaps={'always'}
          bounces={false}
          overScrollMode="never"
          showsVerticalScrollIndicator={false}
          contentContainerStyle={[Styles.padding16, Styles.paddingBottom32]}
        >
          <CustomNavBar navigationEnabled={true} type={1} title="Account Setup" />
          <View style={[Styles.marginBottom24]}>
            <Text
              style={[
                Styles.poppinsMedium,
                Styles.fontSize16,
                Styles.lineHeight20,
                Styles.colorBlack,
                Styles.marginBottom4,
              ]}
            >
              Add personal details
            </Text>
            <Text
              style={[
                Styles.poppinsRegular,
                Styles.fontSize14,
                Styles.lineHeight20,
                Styles.colorGraniteGray,
              ]}
            >
              Occupation, income range & more
            </Text>
          </View>
          <View style={[Styles.marginVertical8]}>
            <Chips
              type={1}
              data={MARITAL_STATUS}
              title="What is your marital status?"
              selectedId={maritalStatus}
              onPress={(id) => _handleSelect(id, 1)}
            />
          </View>
          <Text
            style={[
              Styles.marginVertical16,
              Styles.poppinsMedium,
              Styles.fontSize16,
              Styles.lineHeight20,
              Styles.colorBlack,
            ]}
          >
            Nationality & tax
          </Text>
          <View style={[Styles.marginBottom16]}>
            <CustomTextInput
              id="citizenship"
              type={2}
              label="Citizenship"
              isMandatory={true}
              value={citizenship}
              inputRef={citizenshipRef}
              error={citizenshipError}
              placeHolder="Add citizenship"
              editable={true}
              focusId={focusId}
              secureTextEntry={false}
              returnKeyType="done"
              autoCapitalize="words"
              autoFocus={false}
              onChangeText={(val) => setCitizenship(val)}
              onBlur={() => _onBlurAnimation()}
              onFocus={() => _onFocusAnimation('pan')}
              autoCompleteType="none"
              onSubmitEditing={() => citizenshipRef.current?.focus()}
            />
          </View>
          <View style={[Styles.marginBottom16]}>
            <Chips
              type={2}
              data={TAX_RESIDENT}
              title="Are you a tax-paying resident in any other country?"
              selectedId={taxPayingResident}
              onPress={(id) => _handleSelect(id, 2)}
            />
          </View>

          <View style={[Styles.marginBottom8]}>
            <Chips
              type={2}
              data={POLITICALLY_EXPOSED}
              title="Are you a politically exposed person?"
              selectedId={politicallyExposed}
              onPress={(id) => _handleSelect(id, 3)}
            />
          </View>

          <Text
            style={[
              Styles.marginVertical16,
              Styles.poppinsMedium,
              Styles.fontSize16,
              Styles.lineHeight20,
              Styles.colorBlack,
            ]}
          >
            Occupation details
          </Text>
          <View style={[Styles.marginBottom16]}>
            <CustomTextInput
              id="citizenship"
              type={1}
              label="What is your occupation?"
              isMandatory={false}
              value={occupation}
              inputRef={occupationRef}
              error={''}
              placeHolder="Add occupation"
              editable={true}
              focusId={focusId}
              secureTextEntry={false}
              returnKeyType="done"
              autoCapitalize="words"
              autoFocus={false}
              onChangeText={(val) => setOccupation(val)}
              onBlur={() => _onBlurAnimation()}
              onFocus={() => _onFocusAnimation('pan')}
              autoCompleteType="none"
              onSubmitEditing={() => occupationRef.current?.focus()}
            />
          </View>
          <View style={[Styles.marginBottom16]}>
            <Chips
              type={1}
              data={ANNUAL_INCOME}
              title="What is your annual income?"
              selectedId={annualIncome}
              onPress={(id) => _handleSelect(id, 4)}
            />
          </View>
        </ScrollView>
        <View style={[Styles.margin16]}>
          <PrimaryButton
            type={1}
            loading={false}
            isDisabled={false}
            card={false}
            label="Continue"
            onPress={_handleContinue}
          />
        </View>
      </View>
    </SafeAreaView>
  );
};

export default AddPersonalDetails;
