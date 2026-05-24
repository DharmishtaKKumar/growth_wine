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
  Platform,
  // ActivityIndicator,
} from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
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
import { _calculateGoalSip, _calculateLumpsumReturn } from '../../../Helper/functions';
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

const BasketDetail: React.FC<BasketDetailRouteProps> = (props: BasketDetailRouteProps) => {
  // useNavigation
  const navigation = useNavigation<NavigationType>();

  const insets = useSafeAreaInsets();

  // useRef variable
  const scrollRef = useRef<ScrollView>(null);

  // useState variables
  const [data, setData] = useState<any>({});
  const [basketComposition, setBasketComposition] = useState<any>([]);
  const [basketId, setBasketId] = useState<number>(props.route.params?.basketId);
  const [selectedTab, setSelectedTab] = useState<number>(1);
  const [activeSections, setActiveSections] = useState<any>([]);
  const [screenLoader, setScreenLoader] = useState<boolean>(true);
  const [chartData, setChartData] = useState<any>({});
  const [chartFilterId, setChartFilterId] = useState<number>(-1);
  const [apiLoading, setApiLoading] = useState<boolean>(false);
  const [filterData, setFilterData] = useState<any>([]);
  const [tenure, setTenure] = useState<number | null>(null);
  const [corpusAmount, setCorpusAmount] = useState<number | null>(null);
  const [targetAmount, setTargetAmount] = useState<number | string>(0);
  const [selectedInvestment, setSelectedInvestment] = useState<number>(1);

  useEffect(() => {
    setBasketId(props.route.params?.basketId);
    _getBasketDetails();
  }, [props.route.params?.basketId]);

  useEffect(() => {
    if (tenure && corpusAmount) {
      console.log('corpus amount::', corpusAmount);
      _calculateSipLumpsum();
    }
  }, [tenure, corpusAmount]);

  useEffect(() => {
    if (chartFilterId != -1) {
      _getBasketPerformance();
    }
  }, [chartFilterId]);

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

  // Function - handle invest now
  const _handleInvestNow = () => {
    navigation.navigate('basket-invest', {
      invest_type: 'basket',
      id: basketId,
      type: 1,
      data: { name: data?.name, image: data?.image },
      min_sip: data?.meta_data?.min_sip,
      min_lumpsum: data?.meta_data?.min_lumpsum,
    });
  };

  const _calculateSipLumpsum = () => {
    const return_rate = data?.return_percentage;
    if (selectedInvestment == 1) {
      const n = tenure * 12;
      const i = return_rate / 12 / 100;
      const sip = corpusAmount / 12;

      const target_amount = sip * ((Math.pow(1 + i, n) - 1) / i) * (1 + i);
      setTargetAmount(target_amount.toFixed(0));
    } else {
      const target_sip = _calculateLumpsumReturn(corpusAmount, tenure, return_rate);
      setTargetAmount(target_sip);
    }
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
        const basket_data = response?.data;
        const selected_filter_index = basket_data?.graph_filters?.findIndex(
          (filter: any) => filter.period == '1Y',
        );
        if (selected_filter_index == -1) {
          setChartFilterId(basket_data?.graph_filters[0]?.value); // initiate performance
        } else {
          setChartFilterId(basket_data?.graph_filters[selected_filter_index]?.value); // initiate performance
        }
        setBasketComposition(response?.data?.basket_composition);
        setFilterData(response?.data?.graph_filters);
        // if (response?.data?.is_configured == true) {
        //   setData(response?.data?.user_configured);
        // } else {
        //   setData(response?.data?.admin_configured);
        // }
        setData(response?.data?.admin_configured);
      } else {
        console.log('error:::==>', response?.message);
      }
      setScreenLoader(false);
    } catch (err) {
      console.log('Something went wrong while fetching data', err);
      setScreenLoader(false);
    }
  }

  // API Function - get basket performance
  async function _getBasketPerformance() {
    setApiLoading(true);
    const get = false;
    const api = 'basket/basket-performance-graph';
    const token = null;
    const params = {
      basket_id: basketId,
      filter_type: chartFilterId,
    };
    try {
      const response = await Service(get, api, params, token);
      console.log(api, '==>', JSON.stringify(response), 'params ==>', JSON.stringify(params));
      if (response.status_code == 200) {
        setChartData(response?.data);
      } else {
        setChartData({});
      }
      setApiLoading(false);
    } catch (err) {
      console.log('Something went wrong!', err);
      setApiLoading(false);
    }
  }

  return (
    <SafeAreaView
      style={[Styles.flexGrowOne, Styles.backgroundColorDark]}
      edges={Platform.OS === 'ios' ? [] : undefined}
    >
      <Statusbar type={3} />
      <View style={[Styles.flexOne]}>
        {screenLoader == true ? (
          <View style={[Styles.flexOne, Styles.backgroundColorWhite]}>
            <ScreenLoader type={2} />
          </View>
        ) : (
          <ImageBackground
            source={Images.basket_detail_bg}
            style={[Styles.Width360, Styles.flexOne]}
          >
            <ScrollView
              ref={scrollRef}
              style={[Styles.flexOne]}
              keyboardShouldPersistTaps={'always'}
              bounces={false}
              overScrollMode="never"
              showsVerticalScrollIndicator={false}
              contentContainerStyle={[
                Styles.flexGrowOne,
                Platform.OS === 'ios' && { paddingTop: insets.top },
              ]}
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
                    <View style={[Styles.paddingVertical16, Styles.marginBottom32]}>
                      <FundCalculator
                        type={2}
                        minYear={data?.meta_data?.tenure?.min}
                        maxYear={data?.meta_data?.tenure?.max}
                        defaultYear={data?.meta_data?.tenure?.default}
                        onChangeCalculatedAmount={(amount) => setCorpusAmount(amount)}
                        onChangeTenure={(year) => setTenure(year)}
                        onTabChange={(id) => setSelectedInvestment(id)}
                        minSip={data?.meta_data?.min_sip}
                        minLumpsum={data?.meta_data?.min_lumpsum}
                      />
                      <View
                        style={[
                          Styles.marginBottom24,
                          Styles.alignSelfFlexStart,
                          Styles.paddingHorizontal16,
                        ]}
                      >
                        <View style={[Styles.rowCenter, Styles.marginBottom8]}>
                          <View
                            style={[
                              Styles.HeightWidth7,
                              Styles.borderRadius8,
                              Styles.backgroundColorLavender,
                              Styles.marginRight8,
                            ]}
                          />
                          <Text
                            style={[
                              Styles.poppinsRegular,
                              Styles.fontSize12,
                              Styles.lineHeight16,
                              Styles.colorBlack,
                            ]}
                          >
                            Growthvine portfolio{' '}
                            <Text style={[Styles.colorSuccessGreen, Styles.poppinsSemiBold]}>
                              <Text style={[Styles.interMedium]}>₹</Text>
                              {_formatToRupees(targetAmount)}
                            </Text>
                          </Text>
                        </View>
                      </View>
                      <View style={[Styles.paddingHorizontal16]}>
                        <AreaChart
                          data={filterData}
                          chartData={chartData}
                          labels={chartData?.labels}
                          apiLoading={apiLoading}
                          yAxisValues={chartData?.values}
                          selectedId={chartFilterId}
                          onChangeFilter={(item) => setChartFilterId(item.value)}
                        />
                      </View>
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
              </View>
            </ScrollView>
            <View
              style={[
                Styles.padding16,
                Styles.backgroundColorWhite,
                Platform.OS === 'ios' && { paddingBottom: 16 + insets.bottom },
              ]}
            >
              <PrimaryButton
                type={1}
                loading={false}
                isDisabled={false}
                card={false}
                label="Invest now"
                onPress={_handleInvestNow}
              />
            </View>
          </ImageBackground>
        )}
      </View>
    </SafeAreaView>
  );
};

export default BasketDetail;
