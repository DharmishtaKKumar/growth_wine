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
import { useNavigation } from '@react-navigation/native';

// manual import
import Images from '../../../Assets/Images';
import { COLORS, Styles } from '../../../Theme';
import { HomeDashboardCard } from '../../Component/Cards';
import { Tabs } from '../../Component/Tabs';
import Icon from '../../../Assets/icon';
import { scaleWidth } from '../../../Helper/responsive';
import { Statusbar } from '../../Component/StatusBar';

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

const PORTFOLIO_DATA = [
  {
    id: 1,
    image: Images.portfolio_1,
    name: 'Slow & Sure',
    type: 'Basket',
    sip_status: 'Completed',
    invested_amount: '10.25 L',
    current_amount: '10.32 L',
    returns_amount: '1.35 K',
    returns_per: '2.6%',
    xirr_per: '2.67%',
    is_external: false,
  },
  {
    id: 2,
    image: Images.portfolio_2,
    name: 'Big-fat wedding',
    type: 'Goal',
    sip_status: 'Processing',
    invested_amount: '9.80 Cr',
    current_amount: '10.32 Cr',
    returns_amount: '5.10 L',
    returns_per: '2.6%',
    xirr_per: '1.67%',
    is_external: false,
  },
  {
    id: 3,
    image: Images.fund_1,
    name: 'Aditya Birla Sun Life PSU Equity Fund',
    type: 'Fund',
    sip_status: 'Due',
    invested_amount: '9.80 Cr',
    current_amount: '10.32 Cr',
    returns_amount: '5.10 L',
    returns_per: '2.6%',
    xirr_per: '2.67%',
    is_external: true,
  },
  {
    id: 4,
    image: Images.fund_3,
    name: 'HDFC Flexi Cap Direct Plan Growth',
    type: 'Fund',
    sip_status: 'Completed',
    invested_amount: '2.80 Cr',
    current_amount: '3.23 Cr',
    returns_amount: '14.50 L',
    returns_per: '2.6%',
    xirr_per: '2.67%',
    is_external: false,
  },
];

const Portfolio: React.FC = () => {
  // define navigation
  const navigation = useNavigation<NavigationType>();

  // useState variable
  const [xirrStatus, setXirrStatus] = useState<boolean>(true);
  const [data, setData] = useState<any>([PORTFOLIO_DATA]);
  const [selectedTab, setSelectedTab] = useState<number>(1);
  const [selectedTabId, setSelectedTabId] = useState<number>(1);

  useEffect(() => {
    _handleTab(selectedTab); // or call both tab handlers
  }, []);

  const _handleXirr = () => {
    setXirrStatus(!xirrStatus);
  };

  // Function - handle tab
  function _handleTab(id: number) {
    if (selectedTab !== id) {
      setSelectedTab(id);
    }

    const selectedTypeName = TAB_DATA.find((tab) => tab.id === id)?.name.toLowerCase();
    let filtered = PORTFOLIO_DATA;

    // Apply internal/external filter
    if (selectedTabId === 2) {
      filtered = filtered.filter((item) => item.is_external === false);
    } else if (selectedTabId === 3) {
      filtered = filtered.filter((item) => item.is_external === true);
    }

    // Normalize and filter type
    if (selectedTypeName !== 'all') {
      filtered = filtered.filter(
        (item) => item.type.toLowerCase() === selectedTypeName.replace(/s$/, ''),
      );
    }

    setData(filtered);
  }

  // Function - handle tab
  function _handleTabs(id: number) {
    if (selectedTabId !== id) {
      setSelectedTabId(id);
    }

    const selectedTypeName = TAB_DATA.find((tab) => tab.id === selectedTab)?.name;

    let filtered = PORTFOLIO_DATA;

    // Apply internal/external filter
    if (id === 2) {
      filtered = filtered.filter((item) => item.is_external === false);
    } else if (id === 3) {
      filtered = filtered.filter((item) => item.is_external === true);
    }

    // Apply type filter (if not 'All')
    if (selectedTypeName !== 'All') {
      filtered = filtered.filter((item) => item.type === selectedTypeName);
    }

    setData(filtered);
  }

  // Function - handle PortfolioDetail
  const _handlePortfolioDetail = (data: any) => {
    navigation.navigate('portfolio-detail', { data: data });
  };

  return (
    <SafeAreaView style={[Styles.flexGrowOne, { backgroundColor: '#0F0F0F' }]} edges={['top']}>
      <View style={[Styles.backgroundColorWhite, Styles.flexOne]}>
        <Statusbar type={3} />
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
                    investedAmount="9.80 Cr"
                    returnAmount="5.10 L"
                    returnPercentage="1.6%"
                    xirrStatus={xirrStatus}
                    onClick={_handleXirr}
                  />
                </View>
              </ImageBackground>
            </LinearGradient>
          </View>

          <View style={[Styles.padding16]}>
            <View style={[]}>
              <Tabs type={1} data={TAB_DATA} selectedId={selectedTab} onSelect={_handleTab} />
            </View>
            <FlatList
              data={data ?? []}
              bounces={false}
              overScrollMode="never"
              keyboardShouldPersistTaps="always"
              showsVerticalScrollIndicator={false}
              keyExtractor={(item, index) => `key-${index}`}
              contentContainerStyle={[Styles.marginVertical16, Styles.center]}
              renderItem={({ item, index }) => {
                const isLastItem = index === PORTFOLIO_DATA.length - 1;
                return (
                  <View
                    style={[
                      Styles.Width328,
                      Styles.backgroundColorWhite,
                      Styles.borderRadius16,
                      Styles.borderWidth05,
                      Styles.borderColorLightishPurple,
                      Styles.cardShadow,
                      !isLastItem && Styles.marginBottom16,
                    ]}
                  >
                    <LinearGradient
                      start={{ x: 0, y: 0 }}
                      end={{ x: 0, y: 0.85 }}
                      locations={[0, 1]}
                      colors={['#0F0F0F', '#29164F']}
                      style={[
                        Styles.paddingHorizontal8,
                        Styles.paddingVertical12,
                        Styles.borderTopLeftRadius16,
                        Styles.borderTopRightRadius16,
                      ]}
                    >
                      <TouchableOpacity
                        style={[Styles.rowSpaceCenter]}
                        activeOpacity={0.9}
                        hitSlop={{ right: 10, left: 10, top: 10, bottom: 10 }}
                        onPress={() => _handlePortfolioDetail(item)}
                      >
                        <View style={[Styles.row, Styles.flexOne]}>
                          <Image
                            source={item.image}
                            style={[Styles.HeightWidth40, Styles.marginRight8]}
                          />
                          <View style={[Styles.alignItemsFlexStart]}>
                            <Text
                              style={[
                                Styles.poppinsMedium,
                                Styles.fontSize12,
                                Styles.lineHeight18,
                                Styles.colorWhite,
                                Styles.marginBottom4,
                              ]}
                              numberOfLines={1}
                            >
                              {item.name}
                            </Text>
                            <View
                              style={[
                                Styles.backgroundColorLavender,
                                Styles.center,
                                Styles.paddingVertical4,
                                Styles.paddingHorizontal12,
                                Styles.borderRadius32,
                              ]}
                            >
                              <Text
                                style={[
                                  Styles.poppinsRegular,
                                  Styles.fontSize10,
                                  Styles.lineHeight10,
                                  Styles.colorWhite,
                                ]}
                              >
                                {item.type}
                              </Text>
                            </View>
                          </View>
                        </View>

                        <Icon name="right-arrow" size={scaleWidth(20)} color={COLORS.WHITE} />
                      </TouchableOpacity>
                    </LinearGradient>
                    <View style={[Styles.paddingHorizontal16]}>
                      <View style={[Styles.rowSpaceCenter, Styles.marginVertical8]}>
                        <Text
                          style={[
                            Styles.poppinsMedium,
                            Styles.fontSize10,
                            Styles.lineHeight12,
                            Styles.colorPureBlack,
                          ]}
                        >
                          SIP status
                        </Text>
                        <View
                          style={[
                            Styles.paddingHorizontal10,
                            Styles.paddingVertical2,
                            Styles.borderRadius10,
                            item.sip_status == 'Completed'
                              ? Styles.backgroundColorLightGreen
                              : item.sip_status == 'Processing'
                              ? Styles.backgroundColorLightBlue
                              : Styles.backgroundColorLightishGrey,
                          ]}
                        >
                          <Text
                            style={[
                              Styles.poppinsMedium,
                              Styles.fontSize10,
                              Styles.lineHeight12,
                              item.sip_status == 'Completed'
                                ? Styles.colorPureBlack
                                : item.sip_status == 'Processing'
                                ? Styles.colorDarkBlue
                                : Styles.colorDarkGray,
                            ]}
                          >
                            {item.sip_status}
                          </Text>
                        </View>
                      </View>
                      <View style={[Styles.rowSpaceCenter, Styles.marginBottom8]}>
                        <Text
                          style={[
                            Styles.poppinsMedium,
                            Styles.fontSize10,
                            Styles.lineHeight12,
                            Styles.colorPureBlack,
                          ]}
                        >
                          Invested
                        </Text>
                        <Text
                          style={[
                            Styles.poppinsMedium,
                            Styles.fontSize12,
                            Styles.lineHeight14,
                            Styles.colorPureBlack,
                          ]}
                        >
                          <Text style={[Styles.interMedium]}>₹</Text>
                          {item.invested_amount}
                        </Text>
                      </View>
                      <View style={[Styles.rowSpaceCenter, Styles.marginBottom8]}>
                        <Text
                          style={[
                            Styles.poppinsMedium,
                            Styles.fontSize10,
                            Styles.lineHeight12,
                            Styles.colorPureBlack,
                          ]}
                        >
                          Current
                        </Text>
                        <Text
                          style={[
                            Styles.poppinsMedium,
                            Styles.fontSize12,
                            Styles.lineHeight14,
                            Styles.colorPureBlack,
                          ]}
                        >
                          <Text style={[Styles.interMedium]}>₹</Text>
                          {item.current_amount}
                        </Text>
                      </View>
                      <View style={[Styles.rowSpaceCenter, Styles.marginBottom8]}>
                        <Text
                          style={[
                            Styles.poppinsMedium,
                            Styles.fontSize10,
                            Styles.lineHeight12,
                            Styles.colorPureBlack,
                          ]}
                        >
                          Returns
                        </Text>
                        <View style={[Styles.rowCenter]}>
                          <Text
                            style={[
                              Styles.poppinsMedium,
                              Styles.fontSize12,
                              Styles.lineHeight14,
                              Styles.colorPureBlack,
                            ]}
                          >
                            <Text style={[Styles.interMedium]}>₹</Text>
                            {item.returns_amount}
                          </Text>
                          <View
                            style={[
                              Styles.rowCenter,
                              Styles.backgroundColorLeafGreen,
                              Styles.paddingVertical2,
                              Styles.paddingHorizontal4,
                              Styles.center,
                              Styles.borderRadius32,
                            ]}
                          >
                            <Icon name="graph-up" size={scaleWidth(12)} color={COLORS.GREEN} />
                            <Text
                              style={[
                                Styles.poppinsMedium,
                                Styles.fontSize8,
                                Styles.lineHeight12,
                                Styles.colorGreen,
                                Styles.marginLeft4,
                              ]}
                            >
                              {item.returns_per}
                            </Text>
                          </View>
                        </View>
                      </View>
                      <View style={[Styles.rowSpaceCenter, Styles.marginBottom8]}>
                        <Text
                          style={[
                            Styles.poppinsMedium,
                            Styles.fontSize10,
                            Styles.lineHeight12,
                            Styles.colorPureBlack,
                          ]}
                        >
                          XIRR
                        </Text>
                        <Text
                          style={[
                            Styles.poppinsMedium,
                            Styles.fontSize12,
                            Styles.lineHeight14,
                            Styles.colorSuccessGreen,
                          ]}
                        >
                          {item.xirr_per}
                        </Text>
                      </View>
                    </View>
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
            />
          </View>
        </ScrollView>
      </View>
    </SafeAreaView>
  );
};

export default Portfolio;
