/* File : home.tsx
 * Description :home screen
 * Author URI : https://evoqins.com
 * Integrations :NIL
 * Version : v1.1
 */

import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  Image,
  ScrollView,
  ImageBackground,
  TouchableOpacity,
  FlatList,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StackNavigationProp } from '@react-navigation/stack';
import RadialGradient from 'react-native-radial-gradient';
import FastImage from 'react-native-fast-image';

//manual imports
import { COLORS, Styles } from '../../../Theme';
import Images from '../../../Assets/Images';
import { scaleWidth } from '../../../Helper/responsive';
import Icon from '../../../Assets/icon';
import LinearGradient from 'react-native-linear-gradient';
import { AnimationBubble, BasketCard, InvestGoalCard } from '../../Component/Cards';
import { HomeDashboardCard } from '../../Component/Card';
import CarouselComponent from '../../Component/Plugins/Carousel/carousel';
import { Tabs } from '../../Component/Tabs';
import { Statusbar } from '../../Component/StatusBar';
import StackCarousel from '../../Component/Plugins/Carousel/stack-carousel';

const TAB_DATA = [
  {
    id: 1,
    name: 'All',
  },
  {
    id: 2,
    name: 'Equity',
  },
  {
    id: 3,
    name: 'Debt',
  },
  {
    id: 4,
    name: 'Hybrid',
  },
];

const GOAL_DATA = [
  {
    id: 1,
    name: 'Invest for your Retirement goal',
    invested_number: '5M',
    content: 'people invested here',
    icon: Images.goal_image,
    recommended: true,
  },
  {
    id: 1,
    name: 'Invest for your Home goal',
    invested_number: '1.5M',
    content: 'people invested here',
    icon: Images.house,
    recommended: false,
  },
  {
    id: 1,
    name: 'Tax Buster',
    invested_number: '1.5M',
    icon: Images.goal_image,
    content: `Lorem ipsum dolor sit amet consectetur. Neque turpis pellentesque at pharetra malesuada.`,
    recommended: true,
  },
];

const FUNDS = [
  {
    id: 1,
    image: Images.fund_1,
    fund_name: 'Aditya Birla Sun Life PSU Equity Fund',
    returns_percentage: '39.32%',
    returns_year: '3Y',
    fund_type: 'Equity',
  },
  {
    id: 2,
    image: Images.fund_2,
    fund_name: 'Parag Parikh Flexi Cap Fund Direct Growth',
    returns_percentage: '13.60%',
    returns_year: '3Y',
    fund_type: 'Debt',
  },
  {
    id: 1,
    image: Images.fund_1,
    fund_name: 'HDFC Flexi Cap Direct Plan Growth',
    returns_percentage: '23.40%',
    returns_year: '3Y',
    fund_type: 'Hybrid',
  },
];

const CHIP_DATA = [
  {
    id: 1,
    name: 'Tax saver',
  },
  {
    id: 2,
    name: 'Steady Returns',
  },
  {
    id: 3,
    name: 'Long Term',
  },
];

const basketData = [
  {
    name: 'Tax Buster',
    image: Images.basket_icon,
    description: 'Designed for risk-takers aiming for higher returns with a long-term horizon.',
    returnPercentage: '33.71%',
    returnYear: '3Y',
    flag: 'Trending',
    flagImage: Images.fire,
    bgColor: '#F8F2FF',
    borderColor: '#DAC4E9',
    flagColor: '#FFD77B',
    flagShadow: '#EABF5C',
    flagTextColor: '#CC5612',
    isHideFireTag: true,
  },
  {
    name: 'Wealth Builder',
    image: Images.basket_icon,
    description: 'Designed for risk-takers aiming for higher returns with a long-term horizon.',
    returnPercentage: '22.13%',
    returnYear: '3Y',
    flag: 'Popular',
    flagImage: Images.fire,
    bgColor: '#FFF7F0',
    borderColor: '#FFDDC1',
    flagColor: '#FFD700',
    flagShadow: '#E5C100',
    flagTextColor: '#B8860B',
    isHideFireTag: false,
  },
  {
    name: 'Growth Maximizer',
    image: Images.basket_icon,
    description: 'Designed for risk-takers aiming for higher returns with a long-term horizon.',
    returnPercentage: '27.85%',
    returnYear: '3Y',
    flag: 'Top Rated',
    flagImage: Images.fire,
    bgColor: '#E6F7FF',
    borderColor: '#B3E0FF',
    flagColor: '#7FDBFF',
    flagShadow: '#66CCFF',
    flagTextColor: '#005580',
    isHideFireTag: false,
  },
  {
    name: 'Growth Maximizer',
    image: Images.basket_icon,
    description: 'Designed for risk-takers aiming for higher returns with a long-term horizon.',
    returnPercentage: '27.85%',
    returnYear: '3Y',
    flag: 'Top Rated',
    flagImage: Images.fire,
    bgColor: '#E6F7FF',
    borderColor: '#B3E0FF',
    flagColor: '#7FDBFF',
    flagShadow: '#66CCFF',
    flagTextColor: '#005580',
    isHideFireTag: false,
  },
];

// Define the parameter types for each screen in the stack
type RootStackParamList = Record<string, undefined>;

// Define the navigation prop type
type NavigationType = StackNavigationProp<RootStackParamList>;

const Home: React.FC = () => {
  // navigation declaration
  const navigation = useNavigation<NavigationType>();

  const [xirrStatus, setXirrStatus] = useState<boolean>(true);
  const [selectedTab, setSelectedTab] = useState<number>(1);
  const [data, setData] = useState<any>([FUNDS]);

  useEffect(() => {
    setData(FUNDS);
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      navigation.navigate('home');
    }, 5000); // 5,000 ms = 5 seconds

    return () => clearTimeout(timer);
  }, []);

  const _handleXirr = () => {
    setXirrStatus(!xirrStatus);
  };

  // Function - handle tab
  function _handleTab(id: number) {
    if (selectedTab != id) {
      setSelectedTab(id);
    }
    const selectedTabName = TAB_DATA.find((tab) => tab.id === id)?.name;
    const filteredFunds =
      selectedTabName === 'All'
        ? FUNDS
        : FUNDS.filter((fund) => fund.fund_type === selectedTabName);
    setData(filteredFunds);
  }

  //Function to handle the notification
  const _handleNotification = () => {
    //notification navigation
  };

  //Function to view all the baskets
  const _handleBasketViewAll = () => {
    //handle baskets
  };

  //Function to handle the goal view all
  const _handleGoalViewAll = () => {
    //handle navigation to goal
    // navigation.navigate('Goals');
    navigation.navigate('goal-listing');
  };

  return (
    <SafeAreaView style={[Styles.flexGrowOne, { backgroundColor: '#0F0F0F' }]} edges={['top']}>
      <View style={[Styles.flexGrowOne, Styles.backgroundColorWhite]}>
        {/* status bar */}
        <Statusbar />

        <ScrollView
          keyboardShouldPersistTaps={'always'}
          bounces={false}
          overScrollMode="never"
          showsVerticalScrollIndicator={false}
        >
          <RadialGradient
            style={[Styles.flexOne]}
            colors={['#29164F', '#0F0F0F']}
            stops={[0.1, 0.85]}
            center={[200, 200]}
            radius={200}
          >
            <ImageBackground source={Images.screen_background} style={[Styles.flexOne]}>
              <View
                style={[
                  Styles.paddingTop12,
                  Styles.paddingHorizontal16,
                  Styles.row,
                  Styles.spaceBetween,
                ]}
              >
                <View style={[Styles.row, Styles.alignItemsCenter]}>
                  <Image
                    source={Images.logo}
                    style={[Styles.Height29, Styles.Width25, Styles.marginRight4]}
                  />
                  <Image source={Images.textLogo} style={[Styles.Height12, Styles.Width82]} />
                </View>

                <View style={[Styles.row]}>
                  <TouchableOpacity activeOpacity={0.7} onPress={() => _handleNotification()}>
                    <Icon
                      name={'notification'}
                      size={scaleWidth(24)}
                      color={COLORS.WHITE}
                      style={[Styles.marginRight16]}
                    />
                  </TouchableOpacity>
                  <View
                    style={[
                      { height: 28, width: 28 },
                      Styles.center,
                      Styles.HeightWidth28,
                      Styles.backgroundColorMagicMint,
                      Styles.borderRadius48,
                    ]}
                  >
                    <Text
                      style={[
                        Styles.fontSize16,
                        Styles.lineHeight24,
                        Styles.poppinsSemiBold,
                        Styles.colorLightBlack,
                        Styles.textAlignCenter,
                        // Styles.paddingTop2,
                      ]}
                    >
                      A
                    </Text>
                  </View>
                </View>
              </View>

              <View style={[Styles.paddingTop12]}>
                <View style={[Styles.row, Styles.paddingHorizontal16, Styles.alignSelfCenter]}>
                  <Text
                    style={[
                      Styles.fontSize14,
                      Styles.lineHeight20,
                      Styles.poppinsRegular,
                      Styles.colorWhite,
                      Styles.textAlignCenter,
                    ]}
                  >
                    Hi, Aman!
                  </Text>

                  <Image
                    source={Images.hand}
                    style={[Styles.Height18, Styles.Width20, { resizeMode: 'cover' }]}
                  />
                </View>
              </View>

              <View style={[Styles.paddingTop10, Styles.paddingHorizontal50]}>
                <Text
                  style={[
                    Styles.fontSize16,
                    Styles.lineHeight20,
                    Styles.poppinsRegular,
                    Styles.colorWhite,
                    Styles.textAlignCenter,
                  ]}
                >
                  {`Build your wealth with the world's best apps`}{' '}
                  <Text
                    style={[
                      Styles.fontSize16,
                      Styles.lineHeight20,
                      Styles.poppinsRegular,
                      Styles.colorKeyLime,
                    ]}
                  >
                    best funds
                  </Text>
                </Text>
              </View>

              <View style={[Styles.center, Styles.paddingTop14]}>
                <AnimationBubble />
              </View>

              <View style={[Styles.paddingTop12, Styles.center]}>
                <Image source={Images.ellipse} style={[Styles.Height36, { width: 200 }]} />
              </View>

              <View style={[Styles.padding16, Styles.center, { marginTop: -30 }]}>
                <HomeDashboardCard
                  currentValue="₹10.32 Cr"
                  oneDayReturn="₹5,930.50"
                  oneDayReturnPercentage="0.6%"
                  investedAmount="₹9.80 Cr"
                  returnAmount="₹5.10 L"
                  returnPercentage="1.6%"
                  xirrStatus={xirrStatus}
                  onClick={_handleXirr}
                />
              </View>
            </ImageBackground>
          </RadialGradient>

          <View>
            <CarouselComponent height={scaleWidth(130)}>
              <View style={[Styles.marginTop8]}>
                {[1].map((_, index) => {
                  return (
                    <Image
                      source={Images.carousel_1}
                      key={`carousel-item-${index}`}
                      resizeMode="contain"
                      style={[{ width: scaleWidth(360), height: scaleWidth(160) }]}
                    />
                  );
                })}
              </View>
            </CarouselComponent>
          </View>
          <View style={[Styles.marginTop16]}>
            <LinearGradient
              colors={['#0F0F0F', '#251641', '#572FA4']}
              start={{ x: 0.8, y: 0 }}
              end={{ x: 0.3, y: 1.4 }}
              style={[Styles.flexOne]}
            >
              <View style={[Styles.paddingHorizontal16, Styles.paddingTop20]}>
                <View style={[Styles.row, Styles.spaceBetween, Styles.alignItemsCenter]}>
                  <Text
                    style={[
                      Styles.fontSize14,
                      Styles.lineHeight20,
                      Styles.poppinsSemiBold,
                      Styles.colorWhite,
                    ]}
                  >
                    Pre-defined Baskets
                  </Text>

                  <TouchableOpacity activeOpacity={0.6} onPress={() => _handleBasketViewAll()}>
                    <Text
                      style={[
                        Styles.fontSize12,
                        Styles.lineHeight24,
                        Styles.poppinsMedium,
                        Styles.colorWhite,
                        { textDecorationLine: 'underline' },
                      ]}
                    >
                      View all
                    </Text>
                  </TouchableOpacity>
                </View>
              </View>

              <View style={[Styles.marginBottom16, Styles.paddingHorizontal16]}>
                <StackCarousel
                  data={basketData}
                  renderItem={({ item }) => (
                    <View
                      style={[
                        Styles.marginTop20,
                        Styles.marginBottom16,
                        { width: scaleWidth(306) },
                        Styles.row,
                      ]}
                    >
                      <BasketCard
                        name={item.name}
                        image={item.image}
                        chipData={CHIP_DATA}
                        isHideFireTag={item.isHideFireTag}
                        description={item.description}
                        returnPercentage={item.returnPercentage}
                        returnYear={item.returnYear}
                        flag={item.flag}
                        flagImage={item.flagImage}
                        bgColor={item.bgColor}
                        borderColor={item.borderColor}
                        flagColor={item.flagColor}
                        flagShadow={item.flagShadow}
                        flagTextColor={item.flagTextColor}
                      />
                    </View>
                  )}
                />
              </View>

              {/* add the card  */}
            </LinearGradient>
          </View>

          {/* invest in goal */}
          <View style={[Styles.paddingHorizontal16, Styles.paddingTop22]}>
            <View style={[Styles.row, Styles.spaceBetween]}>
              <Text
                style={[
                  Styles.fontSize14,
                  Styles.lineHeight20,
                  Styles.poppinsSemiBold,
                  Styles.colorBlack,
                ]}
              >
                Invest in goals
              </Text>

              <TouchableOpacity activeOpacity={0.6} onPress={() => _handleGoalViewAll()}>
                <Text
                  style={[
                    Styles.fontSize12,
                    Styles.lineHeight24,
                    Styles.poppinsMedium,
                    Styles.colorPrimary,
                    { textDecorationLine: 'underline' },
                  ]}
                >
                  View all
                </Text>
              </TouchableOpacity>
            </View>
            <View style={Styles.paddingVertical16}>
              <ScrollView horizontal showsVerticalScrollIndicator={false}>
                {/* {[1, ].map((_, index) => {
                  return (
                    <View style={Styles.marginRight16} key={`carousel-item-${index}`}>
                      <InvestGoalCard
                        id={GOAL_DATA.id}
                        name={GOAL_DATA.name}
                        content={GOAL_DATA.content}
                        icon={GOAL_DATA.image}
                        recommended={GOAL_DATA.recommended}
                        type={2}
                      />
                    </View>
                  );
                })} */}
                {GOAL_DATA.map((item, index) => {
                  console.log('item ::', item);

                  return (
                    <View style={Styles.marginRight16} key={`carousel-item-${index}`}>
                      <InvestGoalCard
                        id={item.id}
                        name={item.name}
                        invested_number={item.invested_number}
                        content={item.content}
                        icon={item.icon}
                        recommended={item.recommended}
                        type={2}
                      />
                    </View>
                  );
                })}
              </ScrollView>
            </View>
          </View>

          <LinearGradient
            start={{ x: 0, y: 0 }}
            end={{ x: 0, y: 0.85 }}
            locations={[0.7, 1]}
            colors={['#0F0F0F', '#29164F']}
            style={[Styles.padding16]}
          >
            <Text
              style={[
                Styles.poppinsMedium,
                Styles.fontSize14,
                Styles.lineHeight20,
                Styles.colorWhite,
                Styles.marginVertical4,
              ]}
            >
              Invest in Funds
            </Text>
            <View style={[Styles.marginVertical16]}>
              <Tabs data={TAB_DATA} selectedId={selectedTab} onSelect={_handleTab} />
            </View>
            <FlatList
              data={data ?? []}
              bounces={false}
              overScrollMode="never"
              keyboardShouldPersistTaps="always"
              showsVerticalScrollIndicator={false}
              keyExtractor={(item, index) => `key-${index}`}
              contentContainerStyle={[Styles.marginVertical16]}
              renderItem={({ item, index }) => {
                const isLastItem = index === FUNDS.length - 1;
                return (
                  <View>
                    <View style={[Styles.rowSpace, Styles.alignItemsFlexStart]}>
                      <View style={[Styles.row]}>
                        <Image
                          source={item.image}
                          style={[Styles.HeightWidth40, Styles.marginRight8]}
                        />
                        <View style={[Styles.Width176]}>
                          <Text
                            style={[
                              Styles.poppinsSemiBold,
                              Styles.fontSize12,
                              Styles.lineHeight18,
                              Styles.colorWhite,
                              Styles.marginBottom4,
                            ]}
                            numberOfLines={1}
                          >
                            {item.fund_name}
                          </Text>
                          <Text
                            style={[
                              Styles.poppinsMedium,
                              Styles.fontSize14,
                              Styles.lineHeight16,
                              Styles.colorGreen,
                            ]}
                          >
                            {item.returns_percentage}{' '}
                            <Text
                              style={[
                                Styles.poppinsRegular,
                                Styles.fontSize10,
                                Styles.lineHeight14,
                                Styles.colorDarkGrey,
                              ]}
                            >
                              {item.returns_year} CAGR
                            </Text>
                          </Text>
                        </View>
                      </View>
                      <Text
                        style={[
                          Styles.poppinsRegular,
                          Styles.fontSize10,
                          Styles.lineHeight14,
                          Styles.colorLightPurple,
                        ]}
                      >
                        {item.fund_type}
                      </Text>
                    </View>
                    <View
                      style={[
                        Styles.Height1,
                        Styles.Width320,
                        Styles.backgroundColorViolet,
                        Styles.marginTop16,
                        !isLastItem && Styles.marginBottom16,
                      ]}
                    />
                  </View>
                );
              }}
            />
            <TouchableOpacity
              activeOpacity={0.8}
              style={[Styles.center, Styles.Width47, Styles.alignSelfCenter]}
            >
              <Text
                style={[
                  Styles.poppinsMedium,
                  Styles.fontSize12,
                  Styles.lineHeight24,
                  Styles.colorWhite,
                  { textDecorationLine: 'underline' },
                ]}
              >
                View all
              </Text>
            </TouchableOpacity>
          </LinearGradient>

          <View
            style={[
              Styles.marginHorizontal16,
              Styles.borderRadius16,
              Styles.marginBottom20,
              Styles.marginTop20,
              { backgroundColor: '#1B1B1B' },
            ]}
          >
            <LinearGradient
              start={{ x: 0, y: 0 }}
              end={{ x: 0, y: 0.35 }}
              colors={['#1B1B1B', '#20201f']}
              style={[Styles.borderRadius16]}
            >
              <View
                style={[
                  Styles.paddingHorizontal16,
                  Styles.paddingTop16,
                  Styles.center,
                  Styles.marginTop16,
                  { marginBottom: 10 },
                ]}
              >
                <Text
                  style={[
                    Styles.poppinsMedium,
                    Styles.fontSize14,
                    Styles.lineHeight20,
                    Styles.colorWhite,
                  ]}
                >
                  Let Experts Decode Your Portfolio
                </Text>
                <Text
                  style={[
                    Styles.poppinsRegular,
                    Styles.fontSize12,
                    Styles.lineHeight16,
                    Styles.colorWhite,
                    Styles.marginVertical6,
                    Styles.textAlignCenter,
                  ]}
                >
                  Import your external investments for an expert review & smarter alignment.
                </Text>
                <TouchableOpacity
                  activeOpacity={0.8}
                  style={[
                    Styles.center,
                    Styles.borderRadius36,
                    Styles.backgroundPrimaryColor,
                    Styles.Height32,
                    Styles.paddingHorizontal12,
                    Styles.paddingVertical4,
                    Styles.marginTop8,
                  ]}
                >
                  <Text
                    style={[
                      Styles.poppinsMedium,
                      Styles.fontSize12,
                      Styles.lineHeight24,
                      Styles.colorWhite,
                    ]}
                  >
                    Import Now
                  </Text>
                </TouchableOpacity>
              </View>
              <View style={[Styles.center]}>
                <FastImage
                  source={Images.rupee_gif}
                  style={[Styles.Width360, Styles.Height168]}
                  resizeMode="contain"
                />
              </View>
            </LinearGradient>
          </View>

          <ImageBackground
            source={Images.finger_print_light}
            style={[
              Styles.FullWidth,
              Styles.Height144,
              Styles.backgroundColorPowderBlue,
              Styles.paddingHorizontal16,
              Styles.paddingTop12,
              Styles.center,
            ]}
          >
            <View style={[Styles.marginBottom8]}>
              <Image
                source={Images.logo_text_2}
                style={[Styles.Width100, Styles.Height28, Styles.resizeModeContain]}
              />
            </View>
            <Text
              style={[
                Styles.poppinsSemiBold,
                Styles.fontSize20,
                Styles.lineHeight28,
                Styles.colorLightLavender,
              ]}
            >
              Own your financial future
            </Text>
            <View
              style={[
                Styles.marginTop8,
                Styles.rowCenter,
                Styles.backgroundColorWhite,
                Styles.paddingHorizontal8,
                Styles.paddingVertical4,
                Styles.borderRadius56,
                Styles.marginBottom32,
              ]}
            >
              <View style={[Styles.rowCenter, Styles.marginRight12]}>
                <Icon name="verified" size={scaleWidth(16)} color={COLORS.GREEN} />
                <Text
                  style={[
                    Styles.poppinsRegular,
                    Styles.fontSize12,
                    Styles.lineHeight16,
                    Styles.colorBlack,
                    Styles.marginLeft2,
                  ]}
                >
                  ARN-19902
                </Text>
              </View>
              <View style={[Styles.rowCenter]}>
                <Icon name="rupee-icon" size={scaleWidth(16)} color={COLORS.PRIMARY} />
                <Text
                  style={[
                    Styles.poppinsRegular,
                    Styles.fontSize12,
                    Styles.lineHeight16,
                    Styles.colorBlack,
                    Styles.marginLeft2,
                  ]}
                >
                  AUM: 13.2 Cr
                </Text>
              </View>
            </View>
          </ImageBackground>
        </ScrollView>
      </View>
    </SafeAreaView>
  );
};
export default Home;
