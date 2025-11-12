/* File : basket-detail.tsx
 * Description :bakset detail screen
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
  Dimensions,
  // ActivityIndicator,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StackNavigationProp } from '@react-navigation/stack';
import { RouteProp, useNavigation } from '@react-navigation/native';

// manual import
import { COLORS, Styles } from '../../../Theme';
import Images from '../../../Assets/Images';
import Icon from '../../../Assets/icon';
import { scaleWidth } from '../../../Helper/responsive';
import { BasketChip } from '../../Component/Chips';
import { Tabs } from '../../Component/Tabs';
import { PrimaryButton } from '../../Component/Button';
import { AboutBasket, Composition, ScreenLoader } from '../../Component/Others';
import { Statusbar } from '../../Component/Statusbar';
import { AreaChart } from '../../Component/Chart';
import { Service } from '../../../Service';
// import Toast from 'react-native-toast-message';
import { FundCalculator } from '../../Component/Calculators';
import { _formatToRupees } from '../../../Helper';
//import { AreaChart } from '../../Component/Chart';

// define types
type RootStackParamList = {
  'basket-invest': { type: number; data: any };
};

// define navigation type
type NavigationType = StackNavigationProp<RootStackParamList>;

// Define the type for navigation props
type BasketDetailRouteProp = RouteProp<any, any>; // Adjust according to your navigation setup

// Define the type for component props
type BasketDetailRouteProps = {
  route: BasketDetailRouteProp;
};

const TAB_DATA = [
  {
    id: 1,
    name: 'Performance',
  },
  {
    id: 2,
    name: 'Composition',
  },
  {
    id: 3,
    name: 'About',
  },
];

const ChartData = {
  labels: [
    '19 Aug 16',
    '20 Feb 22',
    '19 Aug 23',
    '19 Aug 24',
    '19 Aug 25',
    '19 Aug 25',
    '20 Aug 25',
    '25 Aug 25',
    '26 Aug 25',
    '27 Aug 25',
    '28 Aug 25',
    '29 Aug 25',
    '01 Sep 25',
    '02 Sep 25',
    '03 Sep 25',
    '04 Sep 25',
    '05 Sep 25',
    '06 Sep 25',
    '07 Sep 25',
    '09 Sep 25',
    '20 Oct 25',
  ],
  datasets: [
    31.28, 31.99, 31.34, 30.19, 31.34, 31.19, 31.2, 30.95, 31.35, 31.19, 31.24, 30.9, 31.04, 30.98,
    31.07, 33.02, 32.19, 32.2, 31.35, 31.19, 31.2,
  ],
};

const Filters = [
  {
    period: '1Y',
    filter_type: 4,
  },
  {
    period: '3Y',
    filter_type: 5,
  },
  {
    period: '5Y',
    filter_type: 6,
  },
];
// const BASKET_COMPOSITION = [
//   {
//     id: 1,
//     label: 'Equity',
//     value: 63.5,
//     color: '#7940E7',
//     funds: [
//       {
//         id: 1,
//         image: Images.fund_2,
//         name: 'Parag Parikh Flexi Cap Fund Direct Growth',
//         amount: '₹2,500',
//       },
//       {
//         id: 2,
//         image: Images.fund_1,
//         name: 'Zerodha Nifty 1D Rate Liquid ETF',
//         amount: '₹1,200',
//       },
//     ],
//   },
//   {
//     id: 2,
//     label: 'Debt',
//     value: 24.5,
//     color: '#4A3AFF',
//     funds: [
//       {
//         id: 1,
//         image: Images.fund_1,
//         name: 'Zerodha Nifty 1D Rate Liquid ETF',
//         amount: '₹1,200',
//       },
//       {
//         id: 2,
//         image: Images.fund_2,
//         name: 'UTI Nifty200 Momentum 30 Index Fund Direct Growth',
//         amount: '₹2,500',
//       },
//     ],
//   },
//   {
//     id: 3,
//     label: 'Others',
//     value: 12.3,
//     color: '#B89CFA',
//     funds: [
//       {
//         id: 1,
//         image: Images.fund_1,
//         name: 'Zerodha Nifty 1D Rate Liquid ETF',
//         amount: '₹1,200',
//       },
//     ],
//   },
// ];

const BasketDetail: React.FC<BasketDetailRouteProps> = (props: BasketDetailRouteProps) => {
  // useNavigation
  const navigation = useNavigation<NavigationType>();

  // useRef variable
  const scrollRef = useRef<ScrollView>(null);

  // useState variables
  const [data, setData] = useState<any>({});
  const [basketComposition, setBasketComposition] = useState<any>([]);
  const [basketId, setBasketId] = useState<number>(props.route.params?.basketId);
  const [selectedTab, setSelectedTab] = useState<number>(1);
  const [activeSections, setActiveSections] = useState<any>([]);
  const [screenLoader, setScreenLoader] = useState<boolean>(true);

  useEffect(() => {
    setBasketId(props.route.params?.basketId);
    _getBasketDetails();
  }, [props.route.params?.basketId]);

  // Function - handle tab
  const _handleTab = (id: number) => {
    setSelectedTab(id);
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

  // Function - handle lumpsum
  // const _handleLumpsum = () => {
  //   navigation.navigate('basket-invest', { type: 2, data: { name: data.name, image: data.image } });
  // };

  // Function - handle invest now
  const _handleInvestNow = () => {
    navigation.navigate('basket-invest', {
      type: 1,
      data: { name: data.name, image: data?.image },
    });
  };

  // API Function - get basket details
  async function _getBasketDetails() {
    const get = false;
    const api = 'basket/get';
    const token = null;
    const params = {
      basket_id: basketId,
    };
    try {
      const response = await Service(get, api, params, token);
      console.log(api, '==>', JSON.stringify(response), 'params ==>', JSON.stringify(params));
      if (response.status_code == 200) {
        setBasketComposition(response?.data?.basket_composition);
        if (response?.data?.is_configured == true) {
          setData(response?.data?.user_configured);
        } else {
          setData(response?.data?.admin_configured);
        }
      } else {
        console.log('error:::==>', response?.message);
      }
      setScreenLoader(false);
    } catch (err) {
      console.log('Something went wrong while fetching data', err);
      setScreenLoader(false);
    }
  }

  return (
    <SafeAreaView style={[Styles.flexGrowOne, Styles.backgroundColorDark]} edges={['top']}>
      <View style={[Styles.flexOne]}>
        <Statusbar type={3} />
        <ImageBackground source={Images.basket_detail_bg} style={[Styles.Width360, Styles.flexOne]}>
          {screenLoader == true ? (
            <View style={[Styles.flexOne]}>
              <ScreenLoader type={1} />
            </View>
          ) : (
            <ScrollView
              ref={scrollRef}
              style={[Styles.flexOne]}
              keyboardShouldPersistTaps={'always'}
              bounces={false}
              overScrollMode="never"
              showsVerticalScrollIndicator={false}
              contentContainerStyle={[Styles.flexGrowOne]}
            >
              <TouchableOpacity
                onPress={() => navigation.goBack()}
                style={[Styles.alignSelfFlexStart, Styles.marginLeft16, Styles.marginTop16]}
              >
                <Icon name="back-arrow" size={scaleWidth(20)} color={COLORS.WHITE} />
              </TouchableOpacity>
              <View style={[Styles.paddingHorizontal16, Styles.paddingBottom20]}>
                <View style={[Styles.marginVertical12, Styles.rowCenter]}>
                  <View
                    style={[
                      Styles.HeightWidth44,
                      Styles.center,
                      Styles.marginRight8,
                      Styles.backgroundColorWhite,
                      Styles.borderRadius40,
                      Styles.padding2,
                    ]}
                  >
                    <Image
                      source={{ uri: data?.image }}
                      style={[Styles.HeightWidth40, Styles.resizeModeContain]}
                    />
                  </View>

                  <Text
                    style={[
                      Styles.poppinsSemiBold,
                      Styles.fontSize16,
                      Styles.lineHeight18,
                      Styles.colorWhite,
                      Styles.marginTopMinus6,
                    ]}
                  >
                    {data?.name}
                  </Text>
                </View>
                <View style={[Styles.marginVertical8]}>
                  <View
                    style={[
                      Styles.paddingHorizontal8,
                      Styles.paddingVertical12,
                      Styles.backgroundColorWhite,
                      Styles.borderRadius12,
                      Styles.rowSpaceCenter,
                    ]}
                  >
                    <View style={[Styles.alignItemsFlexStart]}>
                      <Text
                        style={[
                          Styles.poppinsMedium,
                          Styles.fontSize10,
                          Styles.lineHeight12,
                          Styles.colorBlack,
                        ]}
                      >
                        Risk
                      </Text>
                      <View style={[Styles.rowCenter]}>
                        <Image
                          source={{ uri: data?.risk_image }}
                          style={[
                            Styles.Height15,
                            Styles.Width37,
                            Styles.marginTop2,
                            Styles.marginRight4,
                          ]}
                        />
                        <Text
                          style={[
                            Styles.poppinsRegular,
                            Styles.fontSize12,
                            Styles.lineHeight16,
                            Styles.colorBlack,
                            Styles.paddingTop4,
                          ]}
                        >
                          {data?.risk}
                        </Text>
                      </View>
                    </View>

                    <View style={[Styles.alignItemsCenter]}>
                      <Text
                        style={[
                          Styles.poppinsMedium,
                          Styles.fontSize10,
                          Styles.lineHeight12,
                          Styles.colorBlack,
                        ]}
                      >
                        {data?.return_year} returns
                      </Text>
                      <Text
                        style={[
                          Styles.poppinsSemiBold,
                          Styles.fontSize16,
                          Styles.lineHeight20,
                          Styles.colorSuccessGreen,
                          Styles.marginTop2,
                        ]}
                      >
                        {data?.return_percentage}%
                      </Text>
                    </View>

                    <View style={[Styles.alignItemsFlexEnd]}>
                      <Text
                        style={[
                          Styles.poppinsMedium,
                          Styles.fontSize10,
                          Styles.lineHeight12,
                          Styles.colorBlack,
                        ]}
                      >
                        Min. investment
                      </Text>
                      <Text
                        style={[
                          Styles.poppinsSemiBold,
                          Styles.fontSize16,
                          Styles.lineHeight20,
                          Styles.colorBlack,
                          Styles.marginTop2,
                        ]}
                      >
                        <Text style={[Styles.interSemiBold]}>₹</Text>
                        {_formatToRupees(data?.min_investment)}
                      </Text>
                    </View>
                  </View>
                </View>
                <View style={[Styles.marginTop8]}>
                  <BasketChip data={data?.meta_data?.features} type={1} />
                </View>
              </View>
              <View
                style={[
                  Styles.backgroundColorWhite,
                  Styles.paddingVertical8,
                  Styles.flexOne,
                  Styles.borderTopLeftRadius16,
                  Styles.borderTopRightRadius16,
                ]}
              >
                <ScrollView>
                  <Tabs type={3} data={TAB_DATA} selectedId={selectedTab} onSelect={_handleTab} />

                  {selectedTab == 1 ? (
                    <View
                      style={[
                        Styles.alignItemsCenter,
                        Styles.paddingVertical16,
                        Styles.marginBottom32,
                      ]}
                    >
                      {/* <AreaChart //data={require('../../../Assets/chart.json').datasets}
                        chartData={require('../../../Assets/chart.json')}
                        labels={require('../../../Assets/chart.json').labels}
                        apiLoading={false}
                        type={2}
                        showNav={false}
                        yAxisValues={[]}
                        selectedId={1}
                        onChangeFilter={(item) => null} /> */}
                      {/* <ActivityIndicator size={'small'} color={COLORS.PRIMARY_COLOR} /> */}
                      <FundCalculator
                        type={2}
                        minYear={data?.meta_data?.tenure?.min}
                        maxYear={data?.meta_data?.tenure?.max}
                        defaultYear={data?.meta_data?.tenure?.default}
                      />
                      <AreaChart
                        data={Filters}
                        chartData={ChartData}
                        labels={ChartData?.labels}
                        apiLoading={false}
                        yAxisValues={ChartData?.datasets}
                        selectedId={1}
                        onChangeFilter={() => null}
                      />
                    </View>
                  ) : selectedTab == 2 ? (
                    <>
                      {/* Basket Composition */}
                      <View style={[Styles.margin16]}>
                        <Text
                          style={[
                            Styles.poppinsSemiBold,
                            Styles.fontSize12,
                            Styles.lineHeight20,
                            Styles.colorBlack,
                            Styles.marginBottom4,
                          ]}
                        >
                          Basket composition
                        </Text>
                        <Composition
                          data={basketComposition}
                          activeSections={activeSections}
                          onPress={_handleAccordion}
                        />
                      </View>
                    </>
                  ) : (
                    <>
                      {/* Basket About */}
                      <AboutBasket
                        risk={data?.meta_data?.risk}
                        riskDec={data?.meta_data?.risk_description}
                        about={data?.meta_data?.about_basket}
                        riskImage={data?.risk_image}
                      />
                    </>
                  )}
                </ScrollView>
                {/* <View
                style={[
                  Styles.rowCenter,
                  Styles.marginHorizontal12,
                  Styles.paddingVertical12,
                  Styles.paddingHorizontal16,
                  Styles.backgroundColorWhitishBlue,
                  Styles.borderRadius72,
                  Styles.marginBottom16,
                ]}
              >
                <View style={[Styles.flexOne, Styles.marginRight4]}>
                  <PrimaryButton
                    type={2}
                    loading={false}
                    isDisabled={false}
                    card={false}
                    label="Lumpsum"
                    onPress={_handleLumpsum}
                  />
                </View>
                <View style={[Styles.flexOne, Styles.marginLeft4]}>
                  <PrimaryButton
                    type={1}
                    loading={false}
                    isDisabled={false}
                    card={false}
                    label="SIP"
                    onPress={_handleInvestNow}
                  />
                </View>
              </View> */}
                <View style={[Styles.marginHorizontal16, Styles.marginBottom8]}>
                  <PrimaryButton
                    type={1}
                    loading={false}
                    isDisabled={false}
                    card={false}
                    label="Invest now"
                    onPress={_handleInvestNow}
                  />
                </View>
              </View>
            </ScrollView>
          )}
        </ImageBackground>
      </View>
    </SafeAreaView>
  );
};

export default BasketDetail;
