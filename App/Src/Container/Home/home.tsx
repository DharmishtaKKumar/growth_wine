/* File : home.tsx
 * Description :home screen
 * Author URI : https://evoqins.com
 * Integrations :NIL
 * Version : v1.1
 */

import React, { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import { View, Text, Image, ScrollView, TouchableOpacity, FlatList } from 'react-native';
import {
  useNavigation,
  DrawerActions,
  CompositeNavigationProp,
  useIsFocused,
} from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { DrawerNavigationProp } from '@react-navigation/drawer';
import Toast from 'react-native-toast-message';
import LinearGradient from 'react-native-linear-gradient';

//manual imports
import { Styles } from '../../../Theme';
import { scaleWidth } from '../../../Helper/responsive';
import { BasketCard, FinanceCard, ImportCard, InvestGoalCard } from '../../Component/Cards';
import CarouselComponent from '../../Component/Plugins/Carousel/carousel';
import { Tabs } from '../../Component/Tabs';
import StackCarousel from '../../Component/Plugins/Carousel/stack-carousel';
import { HomeCard, ScreenLoader } from '../../Component/Others';
import {
  _getGeneralData,
  _getGoalDetail,
  _getKYCStatus,
  _getOrderFilter,
  _getProfile,
  _handleGoalNavigation,
} from '../../../Helper';
import { Service } from '../../../Service';
import {
  CreateGoal,
  ResumeKycModal,
  SyncInvestmentModal,
  VerifyOtpModal,
} from '../../Component/Modal';
import { Store } from '../../../Store';
import { Statusbar } from '../../Component/Statusbar';
import { _getNotificationCount } from '../../../Helper/api';
import { OneSignal } from 'react-native-onesignal';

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
  const NOTIFICATION_COUNT = useSelector((state: any) => state.Reducer.NOTIFICATION_COUNT);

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
  const [showOtpModal, setShowOtpModal] = useState<boolean>(false);
  const [showSyncModal, setSyncModal] = useState<boolean>(false);
  const [apiLoading, setApiLoading] = useState<boolean>(true);

  useEffect(() => {
    if (isFocused == true) {
      setApiLoading(true);
      _getKYCStatus();
      _getGeneralData();
      _getOrderFilter();
      _getHomeDetails();
      _getBanners();
      _getNotificationId();
      console.log('API_call triggered onFocus !!!', JSON.stringify(SIGNUP_PROGRESS_DATA));
    }
  }, [isFocused]);

  useEffect(() => {
    _notificationCount();
    console.log('NOTIFICATION_COUNT::::', NOTIFICATION_COUNT);
  }, [NOTIFICATION_COUNT]);

  // Player Id from One signal
  const _getNotificationId = async () => {
    const permission = await OneSignal.Notifications.getPermissionAsync();
    const device_id = await OneSignal.User.pushSubscription.getIdAsync();
    console.log('permission::', permission);
    _saveNotificationId(device_id);
  };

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
    navigation.navigate('notification-list');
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
      // navigation.navigate('kyc-summary');
      setShowKycModal(true);
    } else {
      navigation.navigate('complete-kyc');
    }
  };

  // Function - handle import
  const _handleImport = () => {
    setShowOtpModal(true);
  };

  // Function - handle otp
  const _handleOtp = () => {
    setShowOtpModal(false);
    setSyncModal(true);
  };

  // Function - handle dismiss
  const _handleDismiss = (type: number) => {
    if (type == 1) {
      setSyncModal(false);
      navigation.navigate('portfolio', { tab: 3 });
    } else {
      setSyncModal(false);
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
        Toast.show({ type: 'failure', text1: response?.message });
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
        setHomeData(response?.data);
        setDashboardData(response?.data?.portfolio_data);
        if (
          response?.data?.customer_data?.kyc_status == 'ACCOUNT_CREATED' ||
          response?.data?.customer_data?.kyc_status == 'INVESTED' ||
          response?.data?.customer_data?.kyc_status == 'YET_TO_START'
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
        const auth_token = Store.getState().Reducer.USER_TOKEN;
        const profile_data = await _getProfile(auth_token);
        console.log('profile data::', profile_data);
      }
      setApiLoading(false);
    } catch (err) {
      console.log('Something went wrong while fetching data. ', err);
      setApiLoading(false);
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
      // console.log(api, 'response ::=>', JSON.stringify(response));
      if (response?.status_code == 200) {
        // console.log(api, '=>', JSON.stringify(response));
      }
    } catch (err) {
      console.log('Something went wrong while fetching data. ', err);
    }
  }

  // API Function - get notification count
  async function _notificationCount() {
    await _getNotificationCount();
  }

  //API - to get the notification id
  async function _saveNotificationId(device_id: any) {
    const get = false;
    const api = 'notification/save-id';
    const params = {
      player_id: device_id ?? null,
    };
    try {
      const response = await Service(get, api, params);
      if (response?.status_code == 200) {
        console.log('response::', response);
      }
    } catch (error) {
      Toast.show({ type: 'failure', text1: error });
    }
  }
  return (
    <View style={[Styles.flexGrowOne, Styles.backgroundColorWhite]}>
      <Statusbar type={3} />

      <View style={[Styles.flexGrowOne, Styles.backgroundColorWhite]}>
        {apiLoading && !homeData?.customer_data ? (
          <ScreenLoader type={2} />
        ) : (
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
              unreadNotificationCount={NOTIFICATION_COUNT}
              onOpenDrawer={_handleDrawer}
              onOpenNotifications={_handleNotification}
            />

            {SIGNUP_PROGRESS_DATA?.kyc_data?.status != 'ACCOUNT_CREATED' &&
              SIGNUP_PROGRESS_DATA?.kyc_data?.status != 'INVESTED' && (
                <View style={[Styles.marginTop4]}>
                  <CarouselComponent height={scaleWidth(130)} data={nudgeCardData}>
                    <TouchableOpacity
                      activeOpacity={0.8}
                      onPress={_handleKycStatus}
                      style={[Styles.marginTop8]}
                    >
                      {nudgeCardData.map((item: any, index: number) => {
                        return (
                          <Image
                            source={{ uri: item?.image }}
                            key={`carousel-item-${index}`}
                            resizeMode="contain"
                            style={[{ width: scaleWidth(360), height: scaleWidth(160) }]}
                          />
                        );
                      })}
                    </TouchableOpacity>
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
                  <View style={[Styles.rowCenter, Styles.spaceBetween]}>
                    <Text
                      style={[
                        Styles.fontSize14,
                        Styles.lineHeight20,
                        Styles.poppinsSemiBold,
                        Styles.colorWhite,
                      ]}
                    >
                      Expert Curated Baskets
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

                <View
                  style={[Styles.marginBottom32, Styles.marginTop20, Styles.paddingHorizontal16]}
                >
                  <StackCarousel
                    data={basketData}
                    renderItem={({ item, index }) => (
                      <View
                        style={[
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
                  Goal Planning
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
            >
              <View style={[Styles.padding16]}>
                <Text
                  style={[
                    Styles.poppinsMedium,
                    Styles.fontSize14,
                    Styles.lineHeight20,
                    Styles.colorWhite,
                    Styles.marginVertical4,
                  ]}
                >
                  Explore Funds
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
                                source={{ uri: item?.amc_image }}
                                style={[
                                  Styles.FullHeight,
                                  Styles.FullWidth,
                                  Styles.resizeModeContain,
                                ]}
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
                                  item.returns_percentage > 0
                                    ? Styles.colorGreen
                                    : item.returns_percentage < 0
                                    ? Styles.colorErrorRed
                                    : Styles.colorWhite,
                                ]}
                              >
                                {item.returns_percentage}%{' '}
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
              </View>
            </LinearGradient>
            <ImportCard
              isKycUser={investedUser}
              onPress={investedUser == true ? _handleImport : _handleKycStatus}
            />
            <View style={[Styles.marginTop16]}>
              <FinanceCard
                arn={homeData?.customer_data?.arn_num}
                aum={homeData?.customer_data?.AUM}
              />
            </View>
          </ScrollView>
        )}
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
      {showOtpModal && (
        <VerifyOtpModal
          type={2}
          show={showOtpModal}
          title="OTP verification"
          description="A 4-digit OTP has been sent to your phone, Please enter it below to start importing your funds."
          invalidOtp={false}
          loader={false}
          onPress={_handleOtp}
          onClose={() => setShowOtpModal(false)}
        />
      )}
      {showKycModal && (
        <ResumeKycModal
          show={showKycModal}
          step={SIGNUP_PROGRESS_DATA?.current_step}
          onClose={() => setShowKycModal(false)}
        />
      )}
      {showSyncModal && (
        <SyncInvestmentModal
          show={showSyncModal}
          onPress={() => _handleDismiss(1)}
          onClose={() => _handleDismiss(2)}
        />
      )}
    </View>
  );
};
export default Home;
