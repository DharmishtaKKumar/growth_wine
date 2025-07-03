/*
 *   File : goal-invest.jsx
 *   Author URI : https://evoqins.com
 *   Description : goal invest screen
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
  Dimensions,
  TouchableOpacity,
  TouchableWithoutFeedback,
  ImageBackground,
  FlatList,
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
import { scaleHeight, scaleWidth } from '../../../Helper/responsive';
import { PrimaryButton } from '../../Component/Button';
import { CalculateInvestmentModal } from '../../Component/Modal';
import { RouteProp, useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { Tabs } from '../../Component/Tabs';
import { AmountChip } from '../../Component/Chip';
import Accordion from 'react-native-collapsible/Accordion';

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

const TABS = [
  {
    id: 1,
    name: 'Monthly SIP',
  },
  {
    id: 2,
    name: 'Lumpsum',
  },
];

const CHIP_DATA = [
  {
    id: 1,
    name: 500,
  },
  {
    id: 2,
    name: 1000,
  },
  {
    id: 3,
    name: 2000,
  },
  {
    id: 4,
    name: 5000,
  },
  {
    id: 5,
    name: 10000,
  },
];

const HOLDINGS_DATA = [
  {
    id: 1,
    label: 'Equity',
    value: 63.5,
    color: '#7940E7',
    funds: [
      {
        id: 1,
        image: Images.fund_2,
        name: 'Parag Parikh Flexi Cap Fund Direct Growth',
        amount: '₹2,500',
      },
      {
        id: 2,
        image: Images.fund_1,
        name: 'Zerodha Nifty 1D Rate Liquid ETF',
        amount: '₹1,200',
      },
    ],
  },
];

const GoalInvest: React.FC<GoalDetailRouteProps> = (props: GoalDetailRouteProps) => {
  // useRef variable
  const scrollRef = useRef<ScrollView>(null);

  // navigation declaration
  const navigation = useNavigation<NavigationType>();

  //useRef variables
  const sipAmountRef = useRef<TextInput>(null);

  //useState variables
  const [goalData, setGoalData] = useState<any>(props.route.params?.goal_detail);
  const [selectedTabId, setSelectedTabId] = useState<number>(1);
  const [activeSections, setActiveSections] = useState<any>([]);

  const [sipAmount, setSIPAmount] = useState<string>('8990');
  const [focusId, setFocusId] = useState<string>('');
  const [sipAmountError, setSipAmountError] = useState<string>('');
  const [tenureSlider, setTenureSlider] = useState<{ min: number; max: number }>({
    min: 1,
    max: 49,
  });
  const [calculateModalStatus, setCalculateModalStatus] = useState<boolean>(false);

  useEffect(() => {
    setGoalData(props.route.params?.goal_detail);
    console.log('props.route.params?.data:', props.route.params?.goal_detail);
  }, [props.route.params?.goal_detail]);

  useEffect(() => {
    console.log('tenureSlider:', tenureSlider);
    setTenureSlider();
  }, []);

  useEffect(() => {
    setSipAmountError('');
  }, [sipAmount]);

  // Function - focus
  const _onFocusAnimation = (val: string) => {
    setFocusId(val);
  };

  // Function - handle blur
  const _onBlurAnimation = () => {
    setFocusId('');
  };

  //Function to validate
  const _validation = () => {
    if (sipAmount.length == 0) {
      setAmountError('Please enter the sipAmount');
      sipAmountRef.current?.focus();
      return false;
    }
    return true;
  };

  // Function - handle accordion scroll
  const _handleAccordion = (index: number, is_active: boolean) => {
    if (is_active == false) {
      setActiveSections([index]);
      const height = Dimensions.get('window').height;
      const scroll_height = height * 2;
      // programmatically scrolling the scroll view to avoid flickering
      scrollRef.current.scrollTo({ y: scroll_height, animated: true });
    } else {
      setActiveSections([]);
    }
  };

  //Function to handle continue
  const _handleContinue = () => {
    const is_valid = _validation();
    if (is_valid == true) {
      setCalculateModalStatus(true);
    }
  };

  // Function - handle tab
  function _handleTabs(id: number) {
    setSelectedTabId(id);
  }

  //Function to handle the chip data
  const _handleChipData = (name: number) => {
    console.log('cnkds', name);
    if (selectedTabId == 1) {
      setSIPAmount(_formatToRupees(name));
    }
  };

  // render header
  const _renderHeader = (content: any, index: number, is_active: boolean, section: any) => {
    const isLastItem = index === section.length - 1;
    return (
      <TouchableOpacity
        activeOpacity={0.8}
        style={[Styles.flexOne]}
        onPress={() => _handleAccordion(index, is_active)}
      >
        <View style={[Styles.rowCenter, Styles.spaceBetween, Styles.marginTop16]}>
          <Text
            style={[
              Styles.poppinsMedium,
              Styles.fontSize14,
              Styles.lineHeight20,
              Styles.colorBlack,
              Styles.marginRight2,
            ]}
          >
            Step-up SIP
          </Text>

          <View
            style={[
              Styles.borderRadius32,
              Styles.borderWidth1,
              Styles.paddingVertical4,
              Styles.paddingHorizontal12,
              Styles.borderColorPrimary,
              Styles.backgroundColorWhite,
            ]}
          >
            <Text
              numberOfLines={1}
              style={[
                Styles.poppinsRegular,
                Styles.fontSize12,
                Styles.lineHeight16,
                Styles.colorPrimary,
              ]}
            >
              Add
            </Text>
          </View>
        </View>
      </TouchableOpacity>
    );
  };

  // render content
  const _renderContent = (content: any, index: number, is_active: boolean, sections: any) => {
    const isLastItem = index === sections.length - 1;
    return (
      <View
        style={[
          !isLastItem && is_active && Styles.borderBottomWidth1,
          !isLastItem && is_active && Styles.borderBottomColorPowderPink,
        ]}
      >
        <FlatList
          data={content.funds}
          bounces={false}
          overScrollMode={'never'}
          keyboardShouldPersistTaps="always"
          showsVerticalScrollIndicator={false}
          style={[Styles.flexGrowOne]}
          keyExtractor={(item, i) => `key-${i}`}
          renderItem={({ item }) => {
            return (
              <View
                style={[
                  Styles.rowSpaceCenter,
                  Styles.paddingHorizontal8,
                  Styles.paddingVertical12,
                  Styles.backgroundColorPowderPink,
                  !isLastItem && Styles.marginBottom12,
                  Styles.borderRadius8,
                ]}
              >
                <View style={[Styles.rowCenter]}>
                  <Image
                    source={item.image}
                    style={[
                      Styles.Height32,
                      Styles.Width32,
                      Styles.borderRadius48,
                      Styles.marginRight8,
                    ]}
                  />
                  <Text
                    style={[
                      Styles.poppinsRegular,
                      Styles.fontSize12,
                      Styles.lineHeight16,
                      Styles.colorBlack,
                      Styles.Width188,
                    ]}
                  >
                    {item.name}
                  </Text>
                </View>
                <Text
                  style={[
                    Styles.poppinsMedium,
                    Styles.fontSize12,
                    Styles.lineHeight16,
                    Styles.colorBlack,
                  ]}
                >
                  {item.amount}
                </Text>
              </View>
            );
          }}
        />
      </View>
    );
  };

  return (
    <SafeAreaView
      style={[Styles.flexOne, Styles.backgroundColorWhite]}
      forceInset={CONSTANTS.forceInset}
    >
      <ScrollView
        ref={scrollRef}
        keyboardShouldPersistTaps={'always'}
        bounces={false}
        style={[Styles.backgroundColorWhite, Styles.paddingHorizontal16]}
        showsVerticalScrollIndicator={false}
      >
        {/* <ImageBackground source={Images.screen_background} style={[Styles.flexOne]}> */}
        {/* status bar */}
        <StatusBar barStyle={'dark-content'} backgroundColor={COLORS.PRIMARY_COLOR} />

        {/* navigation bar */}
        <View style={[Styles.marginTop12, Styles.paddingBottom4]}>
          <CustomNavBar navigationEnabled={true} type={1} />
        </View>

        <Text
          style={[
            Styles.fontSize16,
            Styles.lineHeight20,
            Styles.poppinsSemiBold,
            Styles.colorBlack,
          ]}
        >
          Invest now
        </Text>

        <LinearGradient
          colors={['#0F0F0F', '#572FA4']}
          start={{ x: 0.9, y: 0 }}
          end={{ x: 0.9, y: 0.9 }}
          style={[Styles.borderRadius16, Styles.flexOne, Styles.marginTop16, Styles.marginBottom8]}
        >
          <View style={[Styles.flexOne, Styles.borderRadius16, { overflow: 'hidden' }]}>
            <ImageBackground
              source={Images.screen_background}
              style={[Styles.flexOne, Styles.borderRadius16]}
              resizeMode="cover"
            >
              <View
                style={[
                  Styles.paddingVertical16,
                  Styles.row,
                  Styles.spaceBetween,
                  Styles.alignItemsCenter,
                  Styles.paddingLeft16,
                ]}
              >
                <View style={[Styles.Width195]}>
                  <Text
                    style={[
                      Styles.fontSize14,
                      Styles.lineHeight18,
                      Styles.poppinsSemiBold,
                      Styles.colorWhite,
                    ]}
                  >
                    {goalData.name}
                  </Text>
                  <Text
                    style={[
                      Styles.fontSize12,
                      Styles.lineHeight20,
                      Styles.poppinsRegular,
                      Styles.colorWhite,
                    ]}
                  >
                    Your goal{' '}
                    <Text
                      style={[
                        Styles.fontSize14,
                        Styles.lineHeight20,
                        Styles.interSemiBold,
                        Styles.colorWhite,
                      ]}
                    >
                      ₹1.75 Cr.{' '}
                      <Text
                        style={[
                          Styles.fontSize12,
                          Styles.lineHeight20,
                          Styles.poppinsRegular,
                          Styles.colorWhite,
                        ]}
                      >
                        in{' '}
                        <Text
                          style={[
                            Styles.fontSize14,
                            Styles.lineHeight20,
                            Styles.poppinsSemiBold,
                            Styles.colorWhite,
                          ]}
                        >
                          15 years
                        </Text>
                      </Text>
                    </Text>
                  </Text>
                </View>
                <Image source={goalData.icon} style={[Styles.Height74, Styles.Width100]} />
              </View>
            </ImageBackground>
          </View>
        </LinearGradient>

        <Text
          style={[Styles.fontSize12, Styles.lineHeight16, Styles.poppinsRegular, Styles.colorBlack]}
        >
          Selected basket:
        </Text>

        <View style={[Styles.paddingTop8, Styles.row, Styles.alignItemsCenter]}>
          <Image source={Images.upgrade_icon} style={[Styles.Height40, Styles.Width40]} />
          <Text
            style={[
              Styles.fontSize12,
              Styles.lineHeight18,
              Styles.poppinsMedium,
              Styles.colorBlack,
            ]}
          >
            High Growth Edge
          </Text>
        </View>

        <View
          style={[
            Styles.backgroundLavenderLite,
            Styles.borderRadius16,
            // Styles.marginVertical16,
            Styles.padding16,
          ]}
        >
          <View style={[Styles.marginBottom20]}>
            <Tabs type={4} data={TABS} selectedId={selectedTabId} onSelect={_handleTabs} />

            <View
              style={[
                Styles.Height1,
                Styles.marginHorizontalMinus16,
                Styles.backgroundColorWhite,
                Styles.borderTopLeftRadius2,
                Styles.borderTopRightRadius2,
                Styles.marginTopMinus3,
              ]}
            />
          </View>

          <View style={[Styles.marginBottom8]}>
            <AmountInput
              id="sipAmount"
              label={'Investment amount'}
              value={_formatToRupees(sipAmount)}
              placeHolder="0"
              autoCapitalize="none"
              focusId={focusId}
              isMandatory={true}
              editable={true}
              inputRef={sipAmountRef}
              returnKeyType="done"
              secureTextEntry={false}
              maxLength={15}
              error={sipAmountError}
              onFocus={() => _onFocusAnimation('phone')}
              onBlur={() => _onBlurAnimation()}
              onSubmitEditing={() => sipAmountRef.current?.focus()}
              onChangeText={(val: any) => {
                console.log('value is:::', val);
                setSIPAmount(val);
              }}
              autoCompleteType="off"
            />
          </View>

          <FlatList
            data={CHIP_DATA}
            bounces={false}
            horizontal={true}
            showsHorizontalScrollIndicator={false}
            overScrollMode={'never'}
            keyboardShouldPersistTaps="always"
            // showsVerticalScrollIndicator={false}
            style={[Styles.flexGrowOne]}
            keyExtractor={(item, i) => `key-${i}`}
            renderItem={({ item }) => {
              return (
                <View style={[Styles.marginRight4, Styles.marginTop8]}>
                  <AmountChip data={item} onPress={() => _handleChipData(item.name)} />
                </View>
              );
            }}
          />

          <View
            style={[
              Styles.Height1,
              Styles.paddingHorizontal16,
              Styles.backgroundColorWhite,
              Styles.borderTopLeftRadius2,
              Styles.borderTopRightRadius2,
              Styles.marginTop16,
            ]}
          />

          <Accordion
            activeSections={activeSections}
            sections={HOLDINGS_DATA}
            initialNumToRender={10}
            touchableProps={{ activeOpacity: 0.8 }}
            renderHeader={_renderHeader}
            renderContent={_renderContent}
          />
        </View>
      </ScrollView>

      <View
        style={[
          Styles.backgroundColorWhitishBlue,
          Styles.marginHorizontal16,
          Styles.borderRadius16,
        ]}
      >
        <View style={[Styles.paddingHorizontal16, Styles.backglroundColorWhite]}>
          <PrimaryButton
            label="See my investment plan"
            type={1}
            isDisabled={false}
            loading={false}
            card={false}
            onPress={_handleContinue}
          />
        </View>
      </View>

      {/* set biometric modal */}
      {calculateModalStatus && (
        <CalculateInvestmentModal show={calculateModalStatus} onClose={_handleCloseModal} />
      )}
    </SafeAreaView>
  );
};

export default GoalInvest;
