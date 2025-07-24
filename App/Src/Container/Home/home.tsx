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
import {
  useNavigation,
  DrawerActions,
  CompositeNavigationProp,
  RouteProp,
} from '@react-navigation/native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StackNavigationProp } from '@react-navigation/stack';
import { DrawerNavigationProp } from '@react-navigation/drawer';

//manual imports
import { COLORS, Styles } from '../../../Theme';
import Images from '../../../Assets/Images';
import { scaleWidth } from '../../../Helper/responsive';
import Icon from '../../../Assets/icon';
import LinearGradient from 'react-native-linear-gradient';
import {
  AnimationBubble,
  BasketCard,
  FinanceCard,
  ImportCard,
  InvestGoalCard,
} from '../../Component/Cards';
import { HomeDashboardCard } from '../../Component/Cards';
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

const fundData = {
  id: 1,
  name: 'Aditya Birla Sun Life PSU Equity Fund',
  image: Images.fund_1,
  returns_percentage: '36.44%',
  min_sip: '₹500',
  rating: '5',
  recommended: true,
  properties: [
    {
      id: 1,
      name: 'Equity',
    },
    {
      id: 2,
      name: 'Small cap',
    },
    {
      id: 3,
      name: 'Aggressive',
    },
  ],
};

const GOAL_DATA = [
  {
    id: 1,
    name: 'Retirement goal',
    invested_number: '5M',
    content: 'people invested here',
    icon: Images.goal_image,
    recommended: true,
  },
  {
    id: 2,
    name: 'Home goal',
    invested_number: '1.5M',
    content: 'people invested here',
    icon: Images.house,
    recommended: false,
  },
  {
    id: 3,
    name: 'Kids Education',
    invested_number: '5M',
    content: 'people invested here',
    icon: Images.education,
    recommended: false,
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
    isHideFireTag: false,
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
type RootStackParamList = {
  'goal-detail': { data: any };
  home: undefined;
  'basket-list': undefined;
  'goal-listing': undefined;
  'fund-list': undefined;
  'complete-kyc': undefined;
  'add-nominee': undefined;
};

export type RootDrawerParamList = {
  MainStack: undefined;
  Settings: undefined;
};

type DrawerNavProp = DrawerNavigationProp<RootDrawerParamList>;
type StackNavProp = StackNavigationProp<RootStackParamList>;

type NavigationType = CompositeNavigationProp<StackNavProp, DrawerNavProp>;

// Define the type for navigation props
type HomeRouteProp = RouteProp<any, any>; // Adjust according to your navigation setup

// Define the type for component props
type HomeRouteProps = {
  route: HomeRouteProp;
};

const Home: React.FC<HomeRouteProps> = (props: HomeRouteProps) => {
  // navigation declaration
  const navigation = useNavigation<NavigationType>();

  const [xirrStatus, setXirrStatus] = useState<boolean>(true);
  const [selectedTab, setSelectedTab] = useState<number>(1);
  const [data, setData] = useState<any>([FUNDS]);
  const [investedUser, setInvestedUser] = useState<boolean>(false);

  useEffect(() => {
    if (props.route.params?.invested) {
      setInvestedUser(props.route.params?.invested);
    }
  }, [props.route.params?.invested]);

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
    navigation.navigate('basket-list');
  };

  //Function to handle the goal view all
  const _handleGoalViewAll = () => {
    //handle navigation to goal
    // navigation.navigate('Goals');
    navigation.navigate('goal-listing');
  };

  // Function - view all funds
  const _handleFundsViewAll = () => {
    navigation.navigate('fund-list');
  };

  //Function to handle the drawer
  const _handleDrawer = () => {
    navigation.dispatch(DrawerActions.openDrawer());
  };

  const _handleGoalDetail = (id: number) => {
    const goal_data = GOAL_DATA.filter((item) => item.id == id);
    navigation.navigate('goal-detail', { data: goal_data });
  };

  // Function - handle import/kyc status
  const _handleKycStatus = () => {
    navigation.navigate('complete-kyc');
  };
  return (
    <SafeAreaView style={[Styles.flexGrowOne, { backgroundColor: '#0F0F0F' }]} edges={['top']}>
      <View style={[Styles.flexGrowOne, Styles.backgroundColorWhite]}>
        {/* status bar */}
        <Statusbar type={2} />

        <ScrollView
          keyboardShouldPersistTaps={'always'}
          bounces={false}
          overScrollMode="never"
          showsVerticalScrollIndicator={false}
        >
          <ImageBackground
            source={Images.home_background}
            style={[
              Styles.flexOne,
              { borderBottomEndRadius: 24, borderBottomStartRadius: 24, overflow: 'hidden' },
            ]}
          >
            <View
              style={[
                Styles.paddingTop12,
                Styles.paddingHorizontal16,
                Styles.row,
                Styles.spaceBetween,
                Styles.alignItemsCenter,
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
                <TouchableOpacity
                  activeOpacity={0.7}
                  style={[
                    { height: 28, width: 28 },
                    Styles.center,
                    Styles.HeightWidth28,
                    Styles.backgroundColorMagicMint,
                    Styles.borderRadius48,
                  ]}
                  onPress={() => _handleDrawer()}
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
                </TouchableOpacity>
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
                  Styles.poppinsMedium,
                  Styles.colorWhite,
                  Styles.textAlignCenter,
                ]}
              >
                {`Build your wealth with the world's`}{' '}
                <Text
                  style={[
                    Styles.fontSize16,
                    Styles.lineHeight20,
                    Styles.poppinsMedium,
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

            <View
              style={[Styles.padding16, Styles.center, { marginTop: -30 }, Styles.marginBottom8]}
            >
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

          <View style={[Styles.marginTop4]}>
            <CarouselComponent height={scaleWidth(130)}>
              <TouchableOpacity
                activeOpacity={0.8}
                onPress={_handleKycStatus}
                style={[Styles.marginTop8]}
              >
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
              </TouchableOpacity>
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
                        onPress={() => {
                          navigation.navigate('basket-detail', { data: item });
                        }}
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
            <View style={[Styles.paddingVertical16]}>
              <ScrollView
                horizontal
                showsVerticalScrollIndicator={false}
                showsHorizontalScrollIndicator={false}
                overScrollMode="never"
              >
                {GOAL_DATA.map((item, index) => {
                  return (
                    <TouchableOpacity
                      onPress={() => _handleGoalDetail(item.id)}
                      activeOpacity={0.8}
                      style={[Styles.marginRight6]}
                      key={`carousel-item-${index}`}
                    >
                      <InvestGoalCard
                        id={item.id}
                        name={item.name}
                        invested_number={item.invested_number}
                        content={item.content}
                        icon={item.icon}
                        recommended={item.recommended}
                        type={2}
                        onPress={(id) => _handleGoalDetail(id)}
                      />
                    </TouchableOpacity>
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
            <View style={[Styles.marginTop16, Styles.marginBottom8]}>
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
                  <TouchableOpacity
                    activeOpacity={0.8}
                    onPress={() => navigation.navigate('fund-detail', { data: fundData })}
                  >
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
                  </TouchableOpacity>
                );
              }}
            />
            <TouchableOpacity
              activeOpacity={0.8}
              style={[Styles.center, Styles.Width47, Styles.alignSelfCenter]}
              onPress={_handleFundsViewAll}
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
          <ImportCard isKycUser={investedUser} onPress={_handleKycStatus} />
          <View style={[Styles.marginTop16]}>
            <FinanceCard />
          </View>
        </ScrollView>
      </View>
    </SafeAreaView>
  );
};
export default Home;
