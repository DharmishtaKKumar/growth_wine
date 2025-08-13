/* File : retirement.tsx
 * Description :retirement goal screen
 * Author URI : https://evoqins.com
 * Integrations :NIL
 * Version : v1.1
 */
import React, { useEffect, useRef, useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  ImageBackground,
  TouchableOpacity,
  Image,
  TextInput,
  TouchableWithoutFeedback,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

// manual import
import { Styles } from '../../../Theme';
import Images from '../../../Assets/Images';
import Icon from '../../../Assets/icon';
import { scaleWidth } from '../../../Helper/responsive';
import { RouteProp, useNavigation } from '@react-navigation/native';
import { PrimaryButton } from '../../Component/Button';
import { Statusbar } from '../../Component/StatusBar';
import { StackNavigationProp } from '@react-navigation/stack';
import { CustomNavBar } from '../../Component/Header';
import { AmountInput, Slider } from '../../Component/FormElements';
import { Animated } from 'react-native';
import { _formatToRupees } from '../../../Helper/converter';
import { CalculateInvestmentModal } from '../../Component/Modal';

// define types
type RootStackParamList = Record<string, undefined>;

// define navigation type
type NavigationType = StackNavigationProp<RootStackParamList>;

// Define the parameter types for each screen in the stack
type RetirementProp = RouteProp<any, any>;

// Define the type for component props
type RetirementProps = {
  route: RetirementProp;
};

const Retirement: React.FC<RetirementProps> = (props: RetirementProps) => {
  // navigation declaration
  const navigation = useNavigation<NavigationType>();

  //useRef variables
  const amountRef = useRef<TextInput>(null);
  const oneTimeAmountRef = useRef<TextInput>(null);

  //animated variables
  const translateX = useRef(new Animated.Value(0)).current;

  // useState variables
  const [goalData, setGoalData] = useState<any>(props.route.params?.data[0]);
  const [amount, setAmount] = useState<string>('');
  const [focusId, setFocusId] = useState<string>('');
  const [amountError, setAmountError] = useState<string>('');
  const [oneTimeAmount, setOneTimeAmount] = useState<string>('');
  const [oneTimeAmountError, setOneTimeAmountError] = useState<string>('');
  const [currentAge, setCurrentAge] = useState<number>(24);
  const [retirementAge, setRetirementAge] = useState<number>(35);
  const [isToggleYes, isSetToggleYes] = useState<boolean>(true);
  const [isCheckBox, setIsCheckBox] = useState<boolean>(false);
  const [calculateModalStatus, setCalculateModalStatus] = useState<boolean>(false);

  useEffect(() => {
    setGoalData(props.route.params?.data[0]);
    console.log('goalData:::', goalData);
  }, [props.route.params?.data]);

  useEffect(() => {
    setAmountError('');
  }, [amount]);

  useEffect(() => {
    setOneTimeAmountError('');
  }, [oneTimeAmount]);

  // Function - focus
  const _onFocusAnimation = (val: string) => {
    setFocusId(val);
  };

  // Function - handle blur
  const _onBlurAnimation = () => {
    setFocusId('');
  };

  // handling currentAge slider
  const _handleAgeSlider = (value: number, type: number) => {
    if (type == 1) {
      setCurrentAge(value);
    } else {
      setRetirementAge(value);
    }
  };

  //Function to handle toggle button
  const _handleToggle = () => {
    isSetToggleYes((prev) => !prev);
    Animated.timing(translateX, {
      toValue: isToggleYes ? scaleWidth(16) : scaleWidth(0.4), // Adjust according to width
      duration: 250,
      useNativeDriver: true,
    }).start();
  };

  const _handleCheckBox = () => {
    setIsCheckBox((prev) => !prev);
  };

  // Function - close biometric modal
  const _handleCloseModal = () => {
    setCalculateModalStatus(false);
  };

  //Function to validate
  const _validation = () => {
    console.log('isSetToggleYes:', isSetToggleYes);

    if (amount.length == 0) {
      setAmountError('Please enter the amount');
      amountRef.current?.focus();
      return false;
    }
    if (isToggleYes == false) {
      if (oneTimeAmount.length == 0) {
        setOneTimeAmountError('Please enter the amount');
        oneTimeAmountRef.current?.focus();
        return false;
      }
    }
    return true;
  };

  //Function to handle continue
  const _handleContinue = () => {
    const is_valid = _validation();
    if (is_valid == true) {
      setCalculateModalStatus(true);
      setTimeout(() => {
        setCalculateModalStatus(false);
        navigation.navigate('goal-investment-detail', { goal_data: goalData });
      }, 2000);
    }
  };
  return (
    <SafeAreaView style={[Styles.flexGrowOne, Styles.backgroundColorDark]} edges={['top']}>
      <View style={[Styles.flexOne]}>
        <Statusbar type={3} />
        <ImageBackground source={Images.basket_detail_bg} style={[Styles.Width360, Styles.flexOne]}>
          <ScrollView
            style={[Styles.flexOne]}
            keyboardShouldPersistTaps={'always'}
            bounces={false}
            overScrollMode="never"
            showsVerticalScrollIndicator={false}
            contentContainerStyle={[Styles.flexGrowOne, Styles.paddingTop12]}
          >
            <View style={[Styles.marginLeft16]}>
              <CustomNavBar type={2} navigationEnabled={true} paddingBottom={true} />
            </View>
            <View style={[Styles.rowSpace, Styles.paddingHorizontal16]}>
              <View style={[Styles.justifyCenter]}>
                <Text
                  style={[
                    Styles.poppinsMedium,
                    Styles.fontSize16,
                    Styles.lineHeight24,
                    Styles.colorWhite,
                  ]}
                >
                  Invest for a
                </Text>
                <Text
                  style={[
                    Styles.poppinsSemiBold,
                    Styles.fontSize18,
                    Styles.lineHeight24,
                    Styles.colorWhite,
                  ]}
                >
                  Stress-free Retirement
                </Text>
              </View>
              <Image
                source={Images.goal_image}
                style={[
                  Styles.Height89,
                  Styles.Width133,
                  Styles.resizeModeContain,
                  { marginBottom: -9 },
                ]}
              />
            </View>
            <View
              style={[
                Styles.backgroundColorWhite,
                Styles.padding16,
                Styles.flexOne,
                Styles.borderTopLeftRadius16,
                Styles.borderTopRightRadius16,
              ]}
            >
              <Text
                style={[
                  Styles.fontSize12,
                  Styles.lineHeight20,
                  Styles.poppinsMedium,
                  Styles.colorBlack,
                ]}
              >
                Enter details
              </Text>
              <View style={[Styles.marginTop12]}>
                <AmountInput
                  id="amount"
                  type={3}
                  label={`What’s your Monthly expense?*`}
                  value={amount.length > 0 ? _formatToRupees(amount) : amount}
                  placeHolder="70,00,000"
                  autoCapitalize="none"
                  focusId={focusId}
                  isMandatory={true}
                  editable={true}
                  inputRef={amountRef}
                  returnKeyType="done"
                  secureTextEntry={false}
                  autoFocus={false}
                  maxLength={14}
                  error={amountError}
                  onFocus={() => _onFocusAnimation('phone')}
                  onBlur={() => _onBlurAnimation()}
                  onSubmitEditing={() => amountRef.current?.focus()}
                  onChangeText={(val: string) => setAmount(val)}
                  autoCompleteType="off"
                />
              </View>
              <View style={[Styles.marginTop20]}>
                <Slider
                  min={1}
                  max={50}
                  values={[currentAge]}
                  title={'What is your current age'}
                  step={1}
                  valueType={'year'}
                  type={1}
                  isMandatory={true}
                  sliderLength={scaleWidth(328)}
                  onValuesChange={(value: number) => _handleAgeSlider(value, 1)}
                />
              </View>
              <View style={[Styles.marginTop20]}>
                <Slider
                  min={1}
                  max={65}
                  values={[retirementAge]}
                  title={'Planning to retire at*'}
                  step={1}
                  valueType={'year'}
                  type={1}
                  isMandatory={true}
                  sliderLength={scaleWidth(328)}
                  onValuesChange={(value: number) => _handleAgeSlider(value, 2)}
                />
              </View>
              <View style={[Styles.marginTop20, Styles.rowSpaceCenter]}>
                <Text
                  style={[
                    Styles.poppinsRegular,
                    Styles.fontSize12,
                    Styles.lineHeight16,
                    Styles.colorBlack,
                  ]}
                >
                  Have funds ready for a one-time investment?
                </Text>
                <TouchableWithoutFeedback onPress={_handleToggle} style={[Styles.flexOne]}>
                  <View
                    style={[
                      Styles.Width32,
                      Styles.Height16,
                      Styles.borderRadius20,
                      Styles.padding1,
                      isToggleYes == true
                        ? Styles.backgroundColorGrey
                        : Styles.backgroundPrimaryColor,
                    ]}
                  >
                    <Animated.View
                      style={[
                        Styles.Width14,
                        Styles.Height14,
                        Styles.backgroundColorWhite,
                        Styles.borderRadius20,
                        { zIndex: 1, transform: [{ translateX }] },
                      ]}
                    />
                  </View>
                </TouchableWithoutFeedback>
              </View>

              {isToggleYes != true && (
                <View style={[Styles.marginTop6]}>
                  <AmountInput
                    id="one-time-investment"
                    value={
                      oneTimeAmount.length > 0 ? _formatToRupees(oneTimeAmount) : oneTimeAmount
                    }
                    type={3}
                    placeHolder="70,00,000"
                    autoCapitalize="none"
                    focusId={focusId}
                    // isMandatory={true}
                    editable={true}
                    inputRef={oneTimeAmountRef}
                    returnKeyType="done"
                    secureTextEntry={false}
                    maxLength={10}
                    error={oneTimeAmountError}
                    onFocus={() => _onFocusAnimation('phone')}
                    onBlur={() => _onBlurAnimation()}
                    onSubmitEditing={() => oneTimeAmountRef.current?.focus()}
                    onChangeText={(val: string) => setOneTimeAmount(val)}
                    autoCompleteType="off"
                  />
                </View>
              )}

              <View
                style={[
                  Styles.marginTop20,
                  Styles.backgroundColorLightCyan,
                  Styles.borderRadius16,
                  Styles.paddingHorizontal10,
                  Styles.paddingVertical10,
                ]}
              >
                <View style={[Styles.row]}>
                  {/* <Icon name={'note'} size={scaleWidth(16)} style={[Styles.paddingRight8]} /> */}
                  <Image
                    source={Images.note_icon}
                    // size={scaleWidth(16)}
                    style={[
                      Styles.paddingRight8,
                      Styles.Height14,
                      Styles.Width14,
                      { tintColor: '#1D1D1B' },
                    ]}
                  />
                  <View style={Styles.marginLeft4}>
                    <Text
                      style={[
                        Styles.fontSize10,
                        Styles.lineHeight14,
                        Styles.poppinsRegular,
                        Styles.colorBlack,
                      ]}
                    >
                      {`With an inflation rate of 6.5%, your bike's value will be`}
                      {`\n`}
                      <Text
                        style={[
                          Styles.fontSize10,
                          Styles.lineHeight14,
                          Styles.interSemiBold,
                          Styles.colorBlack,
                        ]}
                      >
                        ₹1.35 crores
                      </Text>{' '}
                      after 2 years
                    </Text>
                  </View>
                </View>

                <View
                  style={[
                    Styles.Height1,
                    Styles.backgroundColorWhite,
                    Styles.borderRadius1,
                    Styles.marginVertical8,
                  ]}
                />

                <View style={[Styles.row, Styles.alignItemsCenter]}>
                  <TouchableOpacity activeOpacity={0.7} onPress={() => _handleCheckBox()}>
                    <Icon
                      name={isCheckBox ? 'selected' : 'unselected'}
                      size={scaleWidth(16)}
                      style={[
                        Styles.paddingRight8,
                        isCheckBox ? Styles.colorPrimary : Styles.colorGray,
                      ]}
                    />
                  </TouchableOpacity>
                  <Text
                    style={[
                      Styles.fontSize10,
                      Styles.lineHeight14,
                      Styles.poppinsRegular,
                      Styles.colorBlack,
                      Styles.Width280,
                    ]}
                  >
                    Adjust my goal with inflation
                  </Text>
                </View>
              </View>
            </View>
          </ScrollView>
          <View style={[Styles.padding16, Styles.backgroundColorWhite]}>
            <PrimaryButton
              label="See my investment plan"
              type={1}
              isDisabled={false}
              loading={false}
              card={false}
              onPress={_handleContinue}
            />
          </View>
        </ImageBackground>
      </View>
      {calculateModalStatus && (
        <CalculateInvestmentModal show={calculateModalStatus} onClose={_handleCloseModal} />
      )}
    </SafeAreaView>
  );
};

export default Retirement;
