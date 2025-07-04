/*
 *   File : goal-detail.jsx
 *   Author URI : https://evoqins.com
 *   Description : retirement investment screen
 *   Integrations : react-native-toast-message
 *   Version : v1.1
 */

import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  ScrollView,
  Animated,
  StatusBar,
  Image,
  TextInput,
  TouchableWithoutFeedback,
  ImageBackground,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import LinearGradient from 'react-native-linear-gradient';

// manual imports
import { COLORS, CONSTANTS, Styles } from '../../../Theme';
import { CustomNavBar } from '../../Component/Header';
import Images from '../../../Assets/Images';
import { AmountInput } from '../../Component/FormElements';
import { _formatToRupees } from '../../../Helper/converter';
import Slider from '../../Component/FormElements/slider';
import constants from '../../../Theme/constants';
import Icon from '../../../Assets/icon';
import { scaleWidth } from '../../../Helper/responsive';
import { PrimaryButton } from '../../Component/Button';
import { CalculateInvestmentModal } from '../../Component/Modal';
import { RouteProp, useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';

// define types
type RootStackParamList = Record<string, undefined>;

// define navigation type
type NavigationType = StackNavigationProp<RootStackParamList>;

// Define the parameter types for each screen in the stack
type GoalDetailListParamList = RouteProp<any, any>;

// Define the type for component props
type GoalDetailRouteProps = {
  route: GoalDetailListParamList;
};

const GoalDetail: React.FC<GoalDetailRouteProps> = (props: GoalDetailRouteProps) => {
  // navigation declaration
  const navigation = useNavigation<NavigationType>();

  //useRef variables
  const amountRef = useRef<TextInput>(null);

  //animated variables
  const translateX = useRef(new Animated.Value(0)).current;

  //useState variables
  const [goalData, setGoalData] = useState<any>(props.route.params?.data[0]);
  const [amount, setAmount] = useState<string>('');
  const [focusId, setFocusId] = useState<string>('');
  const [amountError, setAmountError] = useState<string>('');
  const [tenure, setTenure] = useState<number>(24);
  const [tenureSlider, setTenureSlider] = useState<{ min: number; max: number }>({
    min: 1,
    max: 49,
  });
  const [isYes, setIsYes] = useState<boolean>(true);
  const [calculateModalStatus, setCalculateModalStatus] = useState<boolean>(false);

  useEffect(() => {
    setGoalData(props.route.params?.data[0]);
    console.log('goalData:::', goalData);
  }, [props.route.params?.data]);

  useEffect(() => {
    console.log('tenureSlider:', tenureSlider);
    setTenureSlider();
  }, []);

  useEffect(() => {
    setAmountError('');
  }, [amount]);

  // handling tenure slider
  const _handleSipSlider = (value: number) => {
    setTenure(value);
  };

  // Function - focus
  const _onFocusAnimation = (val: string) => {
    setFocusId(val);
  };

  // Function - handle blur
  const _onBlurAnimation = () => {
    setFocusId('');
  };

  //Function to handle the toggle button
  const toggle = () => {
    setIsYes((prev) => !prev);
    Animated.timing(translateX, {
      toValue: isYes ? 19 : 1, // Adjust according to width
      duration: 250,
      useNativeDriver: true,
    }).start();
  };

  // Function - close biometric modal
  const _handleCloseModal = () => {
    setCalculateModalStatus(false);
    navigation.navigate('goal-investment-detail', { goal_data: goalData });
  };

  //Function to validate
  const _validation = () => {
    if (amount.length == 0) {
      setAmountError('Please enter the amount');
      amountRef.current?.focus();
      return false;
    }
    return true;
  };

  //Function to handle continue
  const _handleContinue = () => {
    const is_valid = _validation();
    if (is_valid == true) {
      setCalculateModalStatus(true);
    }
  };

  return (
    <SafeAreaView
      style={[Styles.flexOne, Styles.backgroundColorWhite]}
      forceInset={CONSTANTS.forceInset}
    >
      <ScrollView
        keyboardShouldPersistTaps={'always'}
        bounces={false}
        style={[Styles.backgroundColorWhite]}
        showsVerticalScrollIndicator={false}
      >
        <LinearGradient
          colors={['#0F0F0F', '#251641', '#572FA4']}
          start={{ x: 0.5, y: 0 }}
          end={{ x: 0.5, y: 1 }}
          style={[Styles.flexOne]}
        >
          <ImageBackground source={Images.screen_background} style={[Styles.flexOne]}>
            {/* status bar */}
            <StatusBar barStyle={'dark-content'} backgroundColor={COLORS.PRIMARY_COLOR} />

            {/* navigation bar */}
            <View style={[Styles.paddingTop12, Styles.paddingBottom4, Styles.paddingHorizontal16]}>
              <CustomNavBar navigationEnabled={true} type={2} />
            </View>
            <View
              style={[
                Styles.paddingHorizontal16,
                Styles.row,
                Styles.spaceBetween,
                Styles.alignItemsCenter,
                Styles.paddingBottom16,
              ]}
            >
              <View style={[Styles.Width156]}>
                <Text
                  style={[
                    Styles.colorWhite,
                    Styles.poppinsRegular,
                    Styles.fontSize16,
                    Styles.lineHeight20,
                  ]}
                >
                  Invest for your{' '}
                </Text>
                <Text
                  style={[
                    Styles.colorWhite,
                    Styles.poppinsMedium,
                    Styles.fontSize16,
                    Styles.lineHeight24,
                  ]}
                >
                  {goalData.name}
                </Text>
              </View>
              <View>
                <Image source={goalData.icon} style={[Styles.Height90, Styles.Width134]} />
              </View>
            </View>
          </ImageBackground>
        </LinearGradient>
        <View
          style={[
            Styles.flexGrowOne,
            Styles.backgroundColorWhite,
            Styles.borderTopLeftRadius16,
            Styles.borderTopRightRadius16,
            Styles.padding16,
            Styles.marginTopMinus16,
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

          <View style={[Styles.marginTop16]}>
            <AmountInput
              id="amount"
              label={`What’s your ${goalData.name} budget?`}
              value={_formatToRupees(amount)}
              placeHolder="70,00,000"
              autoCapitalize="none"
              focusId={focusId}
              isMandatory={true}
              editable={true}
              inputRef={amountRef}
              returnKeyType="done"
              secureTextEntry={false}
              maxLength={10}
              error={amountError}
              onFocus={() => _onFocusAnimation('phone')}
              onBlur={() => _onBlurAnimation()}
              onSubmitEditing={() => amountRef.current?.focus()}
              onChangeText={(val: string) => setAmount(val)}
              autoCompleteType="off"
            />
          </View>

          <View style={[Styles.marginTop16]}>
            <Slider
              // min={tenureSlider['min']}
              min={5}
              // max={tenureSlider['max']}
              max={45}
              values={[tenure]}
              title={'Tenure'}
              step={1}
              type={1}
              isMandatory={true}
              sliderLength={constants.Width328}
              onValuesChange={(value: number) => _handleSipSlider(value)}
            />
          </View>

          <View style={[Styles.row, Styles.flexThree]}>
            <Text
              style={[
                Styles.flexTwo,
                Styles.fontSize12,
                Styles.lineHeight16,
                Styles.poppinsRegular,
                Styles.colorBlack,
              ]}
            >
              Have funds ready for a one-time investment?
            </Text>

            <TouchableWithoutFeedback onPress={toggle} style={[Styles.flexOne]}>
              <View
                style={[
                  Styles.Width32,
                  Styles.Height16,
                  Styles.borderRadius20,
                  Styles.paddingVertical1,
                  Styles.backgroundColorGrey,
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

          <View
            style={[
              Styles.marginTop20,
              Styles.backgroundColorLightCyan,
              Styles.borderRadius16,
              Styles.paddingHorizontal16,
              Styles.paddingVertical8,
            ]}
          >
            <View style={[Styles.row]}>
              <Icon name={'note'} size={scaleWidth(16)} style={[Styles.paddingRight8]} />
              <Text
                style={[
                  Styles.fontSize10,
                  Styles.lineHeight14,
                  Styles.poppinsRegular,
                  Styles.colorBlack,
                ]}
              >
                {`With an inflation rate of 6.5%, your bike's value will be`}{' '}
                <Text
                  style={[
                    Styles.fontSize10,
                    Styles.lineHeight14,
                    Styles.interMedium,
                    Styles.colorBlack,
                  ]}
                >
                  ₹1.35 crores
                </Text>{' '}
                after 2 years
              </Text>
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
              <Icon
                name={'selected'}
                size={scaleWidth(16)}
                style={[Styles.paddingRight8, Styles.colorPrimary]}
              />
              <Text
                style={[
                  Styles.fontSize10,
                  Styles.lineHeight14,
                  Styles.poppinsRegular,
                  Styles.colorBlack,
                ]}
              >
                Adjust my goal with inflation
              </Text>
            </View>
          </View>
        </View>
      </ScrollView>

      <View style={[Styles.paddingHorizontal16, Styles.backgroundColorWhite]}>
        <PrimaryButton
          label="See my investment plan"
          type={1}
          isDisabled={false}
          loading={false}
          card={false}
          onPress={_handleContinue}
        />
      </View>

      {/* set biometric modal */}
      {calculateModalStatus && (
        <CalculateInvestmentModal show={calculateModalStatus} onClose={_handleCloseModal} />
      )}
    </SafeAreaView>
  );
};

export default GoalDetail;
