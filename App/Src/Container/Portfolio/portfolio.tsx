/* File : portfolio.tsx
 * Description : portfolio listing screen
 * Author URI : https://evoqins.com
 * Integrations :NIL
 * Version : v1.1
 */
import {
  View,
  Text,
  ImageBackground,
  ScrollView,
  FlatList,
  TouchableOpacity,
  Image,
} from 'react-native';
import React, { useEffect, useState } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import LinearGradient from 'react-native-linear-gradient';
import { StackNavigationProp } from '@react-navigation/stack';
import { useIsFocused, useNavigation } from '@react-navigation/native';

// manual import
import Images from '../../../Assets/Images';
import { Styles } from '../../../Theme';
import { HomeDashboardCard, PortfolioCard } from '../../Component/Cards';
import { Tabs } from '../../Component/Tabs';
import { Statusbar } from '../../Component/Statusbar';
import { PrimaryButton } from '../../Component/Button';
import { Service } from '../../../Service';
import { ScreenLoader } from '../../Component/Others';
import { _formatAmount } from '../../../Helper';

// define types
type RootStackParamList = {
  'portfolio-detail': { data: any };
};

// define navigation type
type NavigationType = StackNavigationProp<RootStackParamList>;

const TABS = [
  {
    id: 1,
    name: 'All',
  },
  {
    id: 2,
    name: 'Internal',
  },
  {
    id: 3,
    name: 'External',
  },
];

const TAB_DATA = [
  {
    id: 1,
    name: 'All',
  },
  {
    id: 2,
    name: 'Goals',
  },
  {
    id: 3,
    name: 'Baskets',
  },
  {
    id: 4,
    name: 'Funds',
  },
];

// const PORTFOLIO_DATA = [
//   {
//     id: 1,
//     image: Images.portfolio_1,
//     name: 'Slow & Sure',
//     type: 'Basket',
//     sip_status: 'Completed',
//     invested_amount: '10.25 L',
//     current_amount: '10.32 L',
//     returns_amount: '1.35 K',
//     returns_per: '2.6%',
//     xirr_per: '2.67%',
//     progress: '80%',
//     is_external: false,
//   },
//   {
//     id: 2,
//     image: Images.portfolio_2,
//     name: 'Big-fat wedding',
//     type: 'Goal',
//     sip_status: 'Processing',
//     invested_amount: '9.80 Cr',
//     current_amount: '10.32 Cr',
//     returns_amount: '5.10 L',
//     returns_per: '2.6%',
//     xirr_per: '1.67%',
//     progress: '60%',
//     is_external: false,
//   },
//   {
//     id: 3,
//     image: Images.fund_1,
//     name: 'Aditya Birla Sun Life PSU Equity Fund',
//     type: 'Fund',
//     sip_status: 'Due',
//     invested_amount: '9.80 Cr',
//     current_amount: '10.32 Cr',
//     returns_amount: '5.10 L',
//     returns_per: '2.6%',
//     xirr_per: '2.67%',
//     is_external: true,
//   },
//   {
//     id: 4,
//     image: Images.fund_3,
//     name: 'HDFC Flexi Cap Direct Plan Growth',
//     type: 'Fund',
//     sip_status: 'Completed',
//     invested_amount: '2.80 Cr',
//     current_amount: '3.23 Cr',
//     returns_amount: '14.50 L',
//     returns_per: '2.6%',
//     xirr_per: '2.67%',
//     progress: '40%',
//     is_external: false,
//   },
// ];

const Portfolio: React.FC = () => {
  // define navigation
  const navigation = useNavigation<NavigationType>();

  const isFocused = useIsFocused();

  // useState variable
  const [xirrStatus, setXirrStatus] = useState<boolean>(true);
  const [data, setData] = useState<any>([]);
  const [selectedTab, setSelectedTab] = useState<number>(1);
  const [selectedTabId, setSelectedTabId] = useState<number>(1);
  const [fundWise, setFundWise] = useState<boolean>(false);
  const [dashboardData, setDashBoardData] = useState<any>({});
  // const [portfolioList, setPortfolioList] = useState<any>([]);
  const [screenLoader, setScreenLoader] = useState<boolean>(true);
  const [pageNum, setPageNum] = useState<number>(1);
  const [footerLoader, setFooterLoader] = useState<boolean>(false);
  const [endReached, setEndReached] = useState<boolean>(false);
  const [listLoader, setListLoader] = useState<boolean>(true);

  useEffect(() => {
    _getPortfolio(null);
    _listPortfolio(1, selectedTab);
    setPageNum(1);
    setEndReached(false);
  }, [isFocused]);

  const _handleXirr = () => {
    setXirrStatus(!xirrStatus);
  };

  // Function - handle tab
  function _handleTab(id: number) {
    if (selectedTab !== id) {
      setSelectedTab(id);
      setListLoader(true);
      _listPortfolio(1, id);
    }
    // const selectedTypeName = TAB_DATA.find((tab) => tab.id === id)?.name.toLowerCase();
    // let filtered = PORTFOLIO_DATA;

    // // Apply internal/external filter
    // if (selectedTabId === 2) {
    //   filtered = filtered.filter((item) => item.is_external === false);
    // } else if (selectedTabId === 3) {
    //   filtered = filtered.filter((item) => item.is_external === true);
    // }

    // // Normalize and filter type
    // if (selectedTypeName !== 'all') {
    //   filtered = filtered.filter(
    //     (item) => item.type.toLowerCase() === selectedTypeName.replace(/s$/, ''),
    //   );
    // }

    // setData(filtered);
  }

  // Function - handle tab
  function _handleTabs(id: number) {
    if (selectedTabId !== id) {
      setSelectedTabId(id);
      const is_external = id === 1 ? null : id === 2 ? false : true;
      setScreenLoader(true);
      _getPortfolio(is_external);
    }
    // const selectedTypeName = TAB_DATA.find((tab) => tab.id === selectedTab)?.name;
    // let filtered = PORTFOLIO_DATA;
    // // Apply internal/external filter
    // if (id === 2) {
    //   filtered = filtered.filter((item) => item.is_external === false);
    // } else if (id === 3) {
    //   filtered = filtered.filter((item) => item.is_external === true);
    // }
    // // Apply type filter (if not 'All')
    // if (selectedTypeName !== 'All') {
    //   filtered = filtered.filter((item) => item.type === selectedTypeName);
    // }
    // setData(filtered);
  }

  // Function - handle PortfolioDetail
  const _handlePortfolioDetail = (data: any) => {
    navigation.navigate('portfolio-detail', { data: data });
  };

  // Function - handle fund wise
  const _handleFundWise = () => {
    setFundWise(!fundWise);
  };

  // handling the pagination
  const _handlePagination = (page_num: number) => {
    if (footerLoader == false && endReached == false) {
      setFooterLoader(true);
      _listPortfolio(page_num, selectedTab);
      setPageNum(page_num);
    }
  };

  // API Function - list portfolio
  async function _getPortfolio(is_external: any) {
    const get = false;
    const api = 'portfolio/get';
    const token = null;
    const params = {
      is_external: is_external,
    };
    try {
      const response = await Service(get, api, params, token);
      console.log(api, '==>', JSON.stringify(response), 'params::', JSON.stringify(params));
      if (response.status_code == 200) {
        setDashBoardData(response?.data?.dashboard);
        // setData(response?.data?.summary);
      }
      setScreenLoader(false);
    } catch (err) {
      console.log('Something went wrong', err);
      setScreenLoader(false);
    }
  }

  // API Function - list portfolio
  async function _listPortfolio(page_num: number, type: number) {
    const get = false;
    const api = 'portfolio/list';
    const token = null;
    const params = {
      type: type,
      page_num: page_num,
      page_size: 10,
    };
    try {
      const response = await Service(get, api, params, token);
      console.log(api, '==>', JSON.stringify(response), 'params::', JSON.stringify(params));
      if (response.status_code == 200) {
        const data = response?.data;
        if (data?.total_count == 0) {
          setEndReached(true);
          setData([]);
        } else {
          if (page_num == 1) {
            setData([...data.investment_summary]);
          } else if (page_num > data.total_page) {
            setEndReached(true);
          } else {
            setData((prev) => [...prev, ...data.investment_summary]);
          }
        }
      } else if (response.status_code == 400) {
        setEndReached(true);
        if (page_num == 1) {
          setData([]);
        }
      } else {
        setEndReached(true);
      }
      setListLoader(false);
      setFooterLoader(false);
    } catch (err) {
      console.log('Something went wrong', err);
      setListLoader(false);
      setFooterLoader(false);
    }
  }

  return (
    <SafeAreaView style={[Styles.flexGrowOne, Styles.backgroundColorDark]} edges={['top']}>
      <View style={[Styles.backgroundColorWhite, Styles.flexOne]}>
        <Statusbar type={3} />
        {screenLoader == true ? (
          <View style={[Styles.flexOne, Styles.center]}>
            <ScreenLoader type={2} />
          </View>
        ) : (
          <ScrollView
            style={[Styles.flexOne]}
            keyboardShouldPersistTaps={'always'}
            bounces={false}
            overScrollMode="never"
            showsVerticalScrollIndicator={false}
            contentContainerStyle={[Styles.flexGrowOne]}
          >
            <View>
              <LinearGradient
                colors={['#0F0F0F', '#29164F']}
                start={{ x: 0.9, y: 0 }}
                end={{ x: 0.9, y: 0.9 }}
                style={[
                  Styles.flexOne,
                  Styles.borderBottomRightRadius24,
                  Styles.borderBottomLeftRadius24,
                ]}
              >
                <ImageBackground
                  source={Images.finger_print_banner}
                  style={[Styles.Width360, Styles.padding16]}
                >
                  <View style={[Styles.marginBottom12, Styles.marginTop24]}>
                    <Text
                      style={[
                        Styles.poppinsSemiBold,
                        Styles.fontSize16,
                        Styles.lineHeight20,
                        Styles.colorWhite,
                      ]}
                    >
                      Portfolio
                    </Text>
                  </View>
                  <View style={[Styles.marginBottom16]}>
                    <Tabs type={2} data={TABS} selectedId={selectedTabId} onSelect={_handleTabs} />
                  </View>
                  <View style={[Styles.center]}>
                    <HomeDashboardCard
                      type={2}
                      currentValue="10.32 Cr"
                      oneDayReturn="5,930.50"
                      oneDayReturnPercentage="0.6%"
                      investedAmount={_formatAmount(dashboardData?.invested_amount)}
                      returnAmount={_formatAmount(dashboardData?.returns_amount)}
                      returnPercentage={
                        xirrStatus == true
                          ? dashboardData?.xirr_text
                          : dashboardData?.returns_percentage_text
                      }
                      xirrStatus={xirrStatus}
                      onClick={_handleXirr}
                    />
                  </View>
                </ImageBackground>
              </LinearGradient>
            </View>

            <View style={[Styles.paddingHorizontal16]}>
              <View style={[Styles.paddingVertical16]}>
                <Tabs type={1} data={TAB_DATA} selectedId={selectedTab} onSelect={_handleTab} />
              </View>
              {selectedTabId == 1 && (
                <View style={[Styles.rowCenter, Styles.alignSelfFlexEnd, Styles.marginBottom20]}>
                  <Text
                    style={[
                      Styles.poppinsRegular,
                      Styles.colorTextBlack,
                      Styles.fontSize12,
                      Styles.lineHeight16,
                      Styles.marginRight6,
                    ]}
                  >
                    View fund wise
                  </Text>

                  <TouchableOpacity
                    activeOpacity={0.8}
                    hitSlop={{ right: 15, bottom: 15, left: 15, top: 15 }}
                    onPress={_handleFundWise}
                  >
                    <Image
                      source={fundWise == true ? Images.switch_on : Images.switch_off}
                      style={[Styles.Width32, Styles.Height16, Styles.resizeModeContain]}
                    />
                  </TouchableOpacity>
                </View>
              )}

              {listLoader == true ? (
                <View style={[Styles.flexOne]}>
                  <ScreenLoader type={2} />
                </View>
              ) : (
                <FlatList
                  data={data ?? []}
                  bounces={false}
                  overScrollMode="never"
                  keyboardShouldPersistTaps="always"
                  showsVerticalScrollIndicator={false}
                  keyExtractor={(item, index) => `key-${index}`}
                  contentContainerStyle={[
                    selectedTabId == 3 ? Styles.marginBottom4 : Styles.marginBottom20,
                    Styles.center,
                  ]}
                  renderItem={({ item, index }) => {
                    const isLastItem = index === data.length - 1;
                    return (
                      <View style={[!isLastItem && Styles.marginBottom16]}>
                        <PortfolioCard
                          data={item}
                          id={selectedTabId}
                          fundwise={fundWise}
                          onPress={() => _handlePortfolioDetail(item)}
                        />
                      </View>
                    );
                  }}
                  ListEmptyComponent={() => {
                    return (
                      <View style={[Styles.center]}>
                        <Text
                          style={[
                            Styles.poppinsMedium,
                            Styles.fontSize12,
                            Styles.lineHeight20,
                            Styles.colorBlack,
                          ]}
                        >
                          No data found
                        </Text>
                      </View>
                    );
                  }}
                  onEndReached={() => {
                    if (!screenLoader && !footerLoader && !endReached && pageNum > 1) {
                      _handlePagination(pageNum + 1);
                    }
                  }}
                  ListFooterComponent={() => {
                    return (
                      <>
                        {footerLoader == true && (
                          <View style={[Styles.marginBottom24]}>
                            <ScreenLoader type={2} />
                          </View>
                        )}
                      </>
                    );
                  }}
                />
              )}
            </View>
          </ScrollView>
        )}

        {selectedTabId == 3 && (
          <View style={[Styles.margin16]}>
            <PrimaryButton
              type={2}
              loading={false}
              isDisabled={false}
              card={false}
              label="Analyze portfolio"
            />
          </View>
        )}
      </View>
    </SafeAreaView>
  );
};

export default Portfolio;
