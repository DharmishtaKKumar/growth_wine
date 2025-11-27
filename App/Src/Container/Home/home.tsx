/* File : home.tsx
 * Description :home screen
 * Author URI : https://evoqins.com
 * Integrations :NIL
 * Version : v1.1
 */

import React, { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import { View, Text, Image, ScrollView, TouchableOpacity, FlatList, StatusBar } from 'react-native';
import {
  useNavigation,
  DrawerActions,
  CompositeNavigationProp,
  useIsFocused,
} from '@react-navigation/native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StackNavigationProp } from '@react-navigation/stack';
import { DrawerNavigationProp } from '@react-navigation/drawer';
import Toast from 'react-native-toast-message';
import LinearGradient from 'react-native-linear-gradient';

//manual imports
import { COLORS, Styles } from '../../../Theme';
import { scaleWidth } from '../../../Helper/responsive';
import { BasketCard, FinanceCard, ImportCard, InvestGoalCard } from '../../Component/Cards';
import CarouselComponent from '../../Component/Plugins/Carousel/carousel';
import { Tabs } from '../../Component/Tabs';
import StackCarousel from '../../Component/Plugins/Carousel/stack-carousel';
import { HomeCard } from '../../Component/Others';
import {
  _getGeneralData,
  _getGoalDetail,
  _getKYCStatus,
  _getOrderFilter,
  _handleGoalNavigation,
} from '../../../Helper';
import { Service } from '../../../Service';
import { CreateGoal, ResumeKycModal } from '../../Component/Modal';

// const DASHBOARD = {
//   current_amount: 100000,
//   invested_amount: 98000000,
//   returns_amount: 510000,
//   returns_per: '1.6%',
//   one_day_returns_amount: 5930.95,
//   one_day_returns_per: '0.6%',
// };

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

// const GOAL_DATA = [
//   {
//     id: 1,
//     name: 'Invest for your Retirement goal',
//     invested_number: '5M',
//     content: 'people invested here',
//     icon: Images.goal_image,
//     recommended: true,
//   },
//   {
//     id: 2,
//     name: 'Invest for your Home goal',
//     invested_number: '1.5M',
//     content: 'people invested here',
//     icon: Images.house,
//     recommended: false,
//   },
//   {
//     id: 3,
//     name: 'Invest for your Kids Education',
//     invested_number: '5M',
//     content: 'people invested here',
//     icon: Images.education,
//     recommended: false,
//   },
// ];

// const FUNDS = [
//   {
//     id: 1,
//     image: Images.fund_1,
//     fund_name: 'Aditya Birla Sun Life PSU Equity Fund',
//     returns_percentage: '39.32%',
//     returns_year: '3Y',
//     fund_type: 'Equity',
//   },
//   {
//     id: 2,
//     image: Images.fund_2,
//     fund_name: 'Parag Parikh Flexi Cap Fund Direct Growth',
//     returns_percentage: '13.60%',
//     returns_year: '3Y',
//     fund_type: 'Debt',
//   },
//   {
//     id: 1,
//     image: Images.fund_1,
//     fund_name: 'HDFC Flexi Cap Direct Plan Growth',
//     returns_percentage: '23.40%',
//     returns_year: '3Y',
//     fund_type: 'Hybrid',
//   },
// ];

// const CHIP_DATA = [
//   {
//     id: 1,
//     name: 'Tax saver',
//   },
//   {
//     id: 2,
//     name: 'Steady Returns',
//   },
//   {
//     id: 3,
//     name: 'Long Term',
//   },
// ];

// const BasketData = [
//   {
//     name: 'Tax Buster',
//     image: Images.basket_icon,
//     description: 'Designed for risk-takers aiming for higher returns with a long-term horizon.',
//     returnPercentage: '33.71%',
//     returnYear: '3Y',
//     flag: 'Trending',
//     flagImage: Images.fire,
//     bgColor: '#F8F2FF',
//     borderColor: '#DAC4E9',
//     flagColor: '#FFD77B',
//     flagShadow: '#EABF5C',
//     flagTextColor: '#CC5612',
//     is_flag: true,
//   },
//   {
//     name: 'Wealth Builder',
//     image: Images.basket_icon,
//     description: 'Designed for risk-takers aiming for higher returns with a long-term horizon.',
//     returnPercentage: '22.13%',
//     returnYear: '3Y',
//     flag: 'Popular',
//     flagImage: Images.fire,
//     bgColor: '#FFF7F0',
//     borderColor: '#FFDDC1',
//     flagColor: '#FFD700',
//     flagShadow: '#E5C100',
//     flagTextColor: '#B8860B',
//     is_flag: true,
//   },
//   {
//     name: 'Growth Maximizer',
//     image: Images.basket_icon,
//     description: 'Designed for risk-takers aiming for higher returns with a long-term horizon.',
//     returnPercentage: '27.85%',
//     returnYear: '3Y',
//     flag: 'Top Rated',
//     flagImage: Images.fire,
//     bgColor: '#E6F7FF',
//     borderColor: '#B3E0FF',
//     flagColor: '#7FDBFF',
//     flagShadow: '#66CCFF',
//     flagTextColor: '#005580',
//     is_flag: true,
//   },
//   {
//     name: 'Growth Maximizer',
//     image: Images.basket_icon,
//     description: 'Designed for risk-takers aiming for higher returns with a long-term horizon.',
//     returnPercentage: '27.85%',
//     returnYear: '3Y',
//     flag: 'Top Rated',
//     flagImage: Images.fire,
//     bgColor: '#E6F7FF',
//     borderColor: '#B3E0FF',
//     flagColor: '#7FDBFF',
//     flagShadow: '#66CCFF',
//     flagTextColor: '#005580',
//     is_flag: true,
//   },
// ];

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

const Home: React.FC = () => {
  // navigation declaration
  const navigation = useNavigation<NavigationType>();

  const isFocused = useIsFocused();

  const SIGNUP_PROGRESS_DATA = useSelector((state: any) => state.Reducer.SIGNUP_PROGRESS_DATA);

  const [homeData, setHomeData] = useState<any>({});
  const [goalData, setGoalData] = useState<any>([]);
  const [fundData, setFundData] = useState<any>([]);
  const [filteredFundData, setFilteredFundData] = useState<any>([]);
  const [dashboardData, setDashboardData] = useState<any>({});
  const [basketData, setBasketData] = useState<any>([]);
  const [nudgeCardData, setNudgeCardData] = useState<any>([]);
  const [xirrStatus, setXirrStatus] = useState<boolean>(true);
  const [selectedTab, setSelectedTab] = useState<number>(1);
  const [investedUser, setInvestedUser] = useState<boolean>(false);
  const [goalId, setGoalId] = useState<number>(0);
  const [showCustomModal, setShowCustomModal] = useState<boolean>(false);
  const [customGoalName, setCustomGoalName] = useState<string>('');
  const [showKycModal, setShowKycModal] = useState<boolean>(false);

  useEffect(() => {
    if (isFocused == true) {
      _getKYCStatus();
      _getGeneralData();
      _getOrderFilter();
      _getHomeDetails();
      _getBanners();
      console.log('API_call triggered onFocus !!!', JSON.stringify(homeData));
    }
  }, [isFocused]);

  // useEffect(() => {
  //   console.log('getting back to home screen::::  ');
  //   const timer = setTimeout(() => {
  //   console.log('getting back to home screen2 again!!!!!!  ');
  //     navigation.navigate('home');
  //   }, 5000); // 5,000 ms = 5 seconds

  //   return () => clearTimeout(timer);
  // }, []);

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
        ? fundData
        : fundData.filter((fund: any) => fund.asset_class_name === selectedTabName);
    // console.log('filteredFunds', JSON.stringify(filteredFunds));
    setFilteredFundData(filteredFunds);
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

  // Function - handle fund detail
  const _handleFundDetail = (id: number) => {
    // console.log('id is::', id);
    navigation.navigate('fund-detail', { id: id });
  };

  //Function to handle the drawer
  const _handleDrawer = () => {
    navigation.dispatch(DrawerActions.openDrawer());
  };

  // Function - handle navigation
  async function _handleNavigation(item: any) {
    const navigation_goal = await _handleGoalNavigation(item.short_name);
    // console.log('short name is::::', navigation_goal);
    if (item.short_name === 'Custom') {
      setGoalId(item.investment_type_id);
      setShowCustomModal(true);
    } else if (navigation_goal != null) {
      navigation.navigate(navigation_goal, { goal_type_id: item.investment_type_id });
    }
  }

  // Function - handle continue
  const _handleContinue = (goal: string) => {
    setShowCustomModal(false);
    _goalDetail(goalId, goal);
  };

  // Function - handle close modal
  const _handleClose = () => {
    setShowCustomModal(false);
  };
  // Function - handle import/kyc status
  const _handleKycStatus = () => {
    if (SIGNUP_PROGRESS_DATA?.kyc_data?.status === 'ACCOUNT_CREATED') {
      return;
    } else if (SIGNUP_PROGRESS_DATA?.current_step > 0) {
      navigation.navigate('kyc-summary');
      // setShowKycModal(true);
    } else {
      navigation.navigate('complete-kyc');
    }
  };

  // API - get goal detail for custom goal
  async function _goalDetail(investment_type_id: number, name: string) {
    try {
      const params = {
        investment_type_id: investment_type_id,
        is_invested: false,
        custom_goal_name: name,
      };
      const response = await _getGoalDetail(params);
      // console.log('response :: ', JSON.stringify(response), params);
      if (response.status_code == 200) {
        setShowCustomModal(false);
        navigation.navigate('custom-goal', { goal_name: name, goal_type_id: goalId });
      } else {
        Toast.show({ type: 'failure', text1: response.message });
      }
    } catch (err) {
      console.log('Something went wrong while fetching data. ', err);
    }
  }

  // API Function - get home
  async function _getHomeDetails() {
    const get = false;
    const api = 'home/dashboard-home';
    const token = null;
    const params = {
      platform: 'mobile',
    };
    try {
      const response = await Service(get, api, params, token);
      console.log(api, 'response ::=>', JSON.stringify(response));
      if (response.status_code == 200) {
        // console.log('BASKET_DATA_____!', basketData);
        setHomeData(response?.data);
        setDashboardData(response?.data?.portfolio_data);
        if (
          response?.data.customer_data?.kyc_status == 'ACCOUNT_CREATED' ||
          response?.data.customer_data?.kyc_status == 'INVESTED' ||
          response?.data.customer_data?.kyc_status == 'YET_TO_START'
        ) {
          setInvestedUser(true);
        } else {
          setInvestedUser(false);
        }
        setGoalData(response?.data?.goal_data);
        setFundData(response?.data?.mutual_funds);
        setFilteredFundData(response?.data?.mutual_funds);

        setNudgeCardData(response?.data?.nudge_card);
        setBasketData(response?.data?.basket_data);
      }
    } catch (err) {
      console.log('Something went wrong while fetching data. ', err);
    }
  }

  // API Function - get banners
  async function _getBanners() {
    const get = true;
    const api = 'home/get-banners';
    const token = null;
    const params = null;
    try {
      const response = await Service(get, api, params, token);
      console.log(api, 'response ::=>', JSON.stringify(response));
      if (response.status_code == 200) {
        // console.log(api, '=>', JSON.stringify(response));
      }
    } catch (err) {
      console.log('Something went wrong while fetching data. ', err);
    }
  }
  return (
    <SafeAreaView style={[Styles.flexGrowOne, { backgroundColor: '#0F0F0F' }]} edges={['top']}>
      <StatusBar barStyle={'light-content'} backgroundColor={COLORS.DARK_PURPLE} />

      <View style={[Styles.flexGrowOne, Styles.backgroundColorWhite]}>
        <ScrollView
          keyboardShouldPersistTaps={'always'}
          bounces={false}
          overScrollMode="never"
          showsVerticalScrollIndicator={false}
        >
          <HomeCard
            investorName={
              homeData?.customer_data?.customer_name.length == 0
                ? homeData?.home_customer_name
                : homeData?.customer_data?.customer_name
            }
            shortName={
              homeData?.customer_data?.short_name?.length == 0
                ? 'I'
                : homeData?.customer_data?.short_name
            }
            dashboardData={dashboardData}
            images={homeData?.amc_images}
            onOpenDrawer={_handleDrawer}
          />

          {SIGNUP_PROGRESS_DATA?.kyc_data?.status != 'ACCOUNT_CREATED' &&
            SIGNUP_PROGRESS_DATA?.kyc_data?.status != 'INVESTED' && (
              <View style={[Styles.marginTop4]}>
                <CarouselComponent height={scaleWidth(130)}>
                  {nudgeCardData.map((item: any, index: number) => {
                    return (
                      <TouchableOpacity
                        key={`carousel-item-${index}`}
                        activeOpacity={0.8}
                        onPress={_handleKycStatus}
                        style={[Styles.marginTop8]}
                      >
                        <Image
                          source={{ uri: item?.image }}
                          key={`carousel-item-${index}`}
                          resizeMode="contain"
                          style={[{ width: scaleWidth(360), height: scaleWidth(160) }]}
                        />
                      </TouchableOpacity>
                    );
                  })}
                </CarouselComponent>
              </View>
            )}

          <View
            style={[
              SIGNUP_PROGRESS_DATA?.kyc_data?.status == 'ACCOUNT_CREATED'
                ? Styles.marginTop24
                : Styles.marginTop16,
            ]}
          >
            <LinearGradient
              colors={['#0F0F0F', '#251641', '#572FA4', '#BC9AFF']}
              start={{ x: 0.9, y: 0.2 }}
              end={{ x: 0, y: 1.3 }}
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
                    Pre-defined Vines
                  </Text>

                  <TouchableOpacity activeOpacity={0.6} onPress={() => _handleBasketViewAll()}>
                    <Text
                      style={[
                        Styles.fontSize12,
                        Styles.lineHeight24,
                        Styles.poppinsMedium,
                        Styles.colorWhite,
                        Styles.underLine,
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
                  renderItem={({ item, index }) => (
                    <View
                      style={[
                        Styles.marginTop20,
                        Styles.marginBottom16,
                        { width: scaleWidth(306) },
                        basketData.length === 1 && Styles.alignSelfCenter,
                        Styles.row,
                      ]}
                    >
                      <BasketCard
                        onPress={() => {
                          navigation.navigate('basket-detail', { basketId: item?.basket_id });
                        }}
                        isStack={true}
                        index={index}
                        name={item.basket_name}
                        image={item.basket_image}
                        chipData={item.suitable_for}
                        showTag={item.is_flag}
                        description={item.basket_description}
                        returnPercentage={`${item.basket_returns}%`}
                        returnYear={item.basket_returns_year}
                        flag={item.flag}
                        flagImage={item.flagImage}
                        // bgColor={item.bgColor}
                        // borderColor={item.borderColor}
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
          <View style={[Styles.paddingTop22]}>
            <View style={[Styles.row, Styles.spaceBetween, Styles.paddingHorizontal16]}>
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
                    Styles.underLine,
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
                {goalData.map((item: any, index: number) => {
                  const isFirstItem = index === 0;
                  const isLastItem = index === goalData.length - 1;
                  return (
                    <TouchableOpacity
                      onPress={() => _handleNavigation(item)}
                      activeOpacity={0.8}
                      style={[
                        isFirstItem && Styles.marginLeft16,
                        isLastItem && Styles.marginRight4,
                      ]}
                      key={`carousel-item-${index}`}
                    >
                      <InvestGoalCard
                        id={item.investment_type_id}
                        name={item.name}
                        invested_number={item.invested_users}
                        content={item.description}
                        icon={item.icon}
                        recommended={item.recommended}
                        type={2}
                        onPress={(item: any) => _handleNavigation(item)}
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
              data={filteredFundData}
              bounces={false}
              overScrollMode="never"
              keyboardShouldPersistTaps="always"
              showsVerticalScrollIndicator={false}
              keyExtractor={(item, index) => `key-${index}`}
              contentContainerStyle={[Styles.marginVertical16]}
              renderItem={({ item, index }) => {
                const isLastItem = index === filteredFundData.length - 1;
                return (
                  <TouchableOpacity
                    activeOpacity={0.8}
                    onPress={() => _handleFundDetail(item?.mutual_fund_id)}
                  >
                    <View style={[Styles.rowSpace, Styles.alignItemsFlexStart]}>
                      <View style={[Styles.row]}>
                        <View
                          style={[
                            Styles.backgroundColorWhite,
                            Styles.center,
                            Styles.HeightWidth40,
                            Styles.marginRight8,
                            Styles.borderRadius8,
                            Styles.padding4,
                          ]}
                        >
                          <Image
                            source={{ uri: item.meta_data.image }}
                            style={[Styles.FullHeight, Styles.FullWidth, Styles.resizeModeContain]}
                          />
                        </View>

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
                            {item.mutual_fund_name}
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
                        {item.asset_class_name}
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
                  Styles.underLine,
                ]}
              >
                View all
              </Text>
            </TouchableOpacity>
          </LinearGradient>
          <ImportCard isKycUser={investedUser} onPress={_handleKycStatus} />
          <View style={[Styles.marginTop16]}>
            <FinanceCard
              arn={homeData?.customer_data?.arn_num}
              aum={homeData?.customer_data?.AUM}
            />
          </View>
        </ScrollView>
      </View>
      {showCustomModal && (
        <CreateGoal
          show={showCustomModal}
          name={customGoalName}
          onChangeName={(val: string) => setCustomGoalName(val)}
          onClose={_handleClose}
          onContinue={_handleContinue}
        />
      )}
      {showKycModal && (
        <ResumeKycModal
          show={showKycModal}
          step={SIGNUP_PROGRESS_DATA?.current_step}
          onClose={() => setShowKycModal(false)}
        />
      )}
    </SafeAreaView>
  );
};
export default Home;
