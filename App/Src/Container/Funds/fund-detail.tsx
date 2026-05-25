/* File : fund-detail.tsx
 * Description :fund detail screen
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
  FlatList,
  Platform,
  // ActivityIndicator,
} from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import Accordion from 'react-native-collapsible/Accordion';
import { StackNavigationProp } from '@react-navigation/stack';
import { RouteProp, useIsFocused, useNavigation } from '@react-navigation/native';

// manual import
import { COLORS, Styles } from '../../../Theme';
import Images from '../../../Assets/Images';
import Icon from '../../../Assets/icon';
import { scaleWidth } from '../../../Helper/responsive';
import { Tabs } from '../../Component/Tabs';
import { PrimaryButton } from '../../Component/Button';
import { ScreenLoader } from '../../Component/Others';
import { Statusbar } from '../../Component/Statusbar';
import { FundCalculator } from '../../Component/Calculators';
// import { AreaChart } from '../../Component/Chart';
import { Service } from '../../../Service';
import { _formatAmount, _formatToRupees } from '../../../Helper';
import { AreaChart } from '../../Component/Chart';

const TAB_DATA = [
  {
    id: 1,
    name: 'Performance',
  },
  {
    id: 2,
    name: 'Holdings',
  },
  {
    id: 3,
    name: 'Calculators',
  },
  {
    id: 4,
    name: 'Fund Overview',
  },
];

// section data
const SECTIONS = [
  {
    index: 0,
    title: 'About Fund',
  },
  {
    index: 1,
    title: 'Fund management',
  },
  {
    index: 2,
    title: 'Fund house',
  },
];

// properties
// const PROPERTIES = [
//   {
//     id: '1',
//     label: 'Equity',
//   },
// ];

// Define the parameter types for each screen in the stack
type RootStackParamList = {
  'kyc-summary': { step: number };
};

type NavigationType = StackNavigationProp<RootStackParamList>;

// Define the type for navigation props
type FundDetailRouteProp = RouteProp<any, any>; // Adjust according to your navigation setup

// Define the type for component props
type FundDetailRouteProps = {
  route: FundDetailRouteProp;
};

const FundDetail: React.FC<FundDetailRouteProps> = (props: FundDetailRouteProps) => {
  const navigation = useNavigation<NavigationType>();

  const insets = useSafeAreaInsets();
  // useRef variable
  const scrollRef = useRef<ScrollView>(null);

  // useIsFocused variable
  const isFocused = useIsFocused();

  // useState variables
  const [data, setData] = useState<any>({});
  const [mfId, setMfId] = useState<number>(props.route.params?.id);
  const [selectedTab, setSelectedTab] = useState<number>(1);
  const [active, setActive] = useState<any>([]);
  const [screenLoader, setScreenLoader] = useState<boolean>(true);
  const [chartData, setChartData] = useState<any>({});
  const [chartFilterId, setChartFilterId] = useState<number>(-1);
  const [apiLoading, setApiLoading] = useState<boolean>(false);

  useEffect(() => {
    console.log('mf id::', props.route.params?.id);
    setMfId(props.route.params?.id);
    _getFundDetail(props.route?.params?.id);
  }, [props.route.params?.id, isFocused]);

  useEffect(() => {
    if (chartFilterId != -1) {
      _getFundPerformance();
    }
  }, [chartFilterId]);

  // Function - handle tab
  const _handleTab = (id: number) => {
    setSelectedTab(id);
  };

  // Function - handle section accordion
  const _handleSectionAccordion = (index: number, is_active: boolean) => {
    if (is_active == false) {
      setActive([index]);
      const height = Dimensions.get('window').height;
      const scroll_height = height * 2;
      // programmatically scrolling the scroll view to avoid flickering
      scrollRef.current?.scrollTo({ y: scroll_height, animated: true });
    } else {
      setActive([]);
    }
  };

  // Function - handle lumpsum
  const _handleInvestMore = () => {
    console.log('DATA :: ', data);
    navigation.navigate('basket-invest', {
      min_sip: data?.min_investment?.min_invest_sip,
      sip: data?.sip_available,
      lumpsum: data?.lumpsum_available,
      min_lumpsum: data?.min_lumpsum,
      invest_type: 'mf',
      type: 1, // 1 => null; 2 => REINVEST
      id: data?.mf_id,
      //data: { name: data.scheme_name, image: data?.image },
    });
  };

  // Function - handle back
  const _handleBack = () => {
    navigation.goBack();
  };

  // API Function - get fund details
  async function _getFundDetail(id: number) {
    const get = false;
    const api = 'scheme/detail';
    const token = null;
    const params = {
      mf_id: id,
    };

    try {
      const response = await Service(get, api, params, token);
      console.log(api, '==> params:', JSON.stringify(params));
      console.log(api, '==> response:', JSON.stringify(response), JSON.stringify(params));

      if (response.status_code === 200) {
        const fund_data = response?.data;
        const selected_filter_index = fund_data?.fund_perf_filters?.findIndex(
          (filter: any) => filter.period == '1Y',
        );
        if (selected_filter_index == -1) {
          setChartFilterId(fund_data?.fund_perf_filters?.[0]?.filter_type); // initiate performance
        } else {
          setChartFilterId(fund_data?.fund_perf_filters?.[selected_filter_index]?.filter_type); // initiate performance
        }
        setData(response?.data);
      }
      setScreenLoader(false);
    } catch (err) {
      console.log('Something went wrong while fetching data', err);
      setScreenLoader(false);
    }
  }

  // API Function - Get NAV history
  async function _getFundPerformance() {
    setApiLoading(true);
    const get = false;
    const api = 'fund/performance';
    const token = null;
    const params = {
      mf_id: mfId,
      filter_type: chartFilterId,
    };

    try {
      const response = await Service(get, api, params, token);
      console.log(api, '::', JSON.stringify(response), 'params ==>', params);
      if (response.status_code == 200) {
        setChartData(response?.data);
      } else {
        // Toast.show({ type: 'failure', text1: response.message });
        setChartData({});
      }
      setApiLoading(false);
      setScreenLoader(false);
    } catch (err) {
      console.log('Something went wrong!', err);
      setApiLoading(false);
    }
  }

  // Function - render section header
  const _renderHeader = (content: any, index: number, is_active: boolean, section: any) => {
    const isLastItem = index === section?.length - 1;
    return (
      <TouchableOpacity
        activeOpacity={0.8}
        style={[Styles.flexOne]}
        onPress={() => _handleSectionAccordion(index, is_active)}
      >
        <View
          style={[
            Styles.rowSpaceCenter,
            !isLastItem && !is_active && Styles.borderBottomWidth1,
            !isLastItem && !is_active && Styles.borderBottomColorPowderPink,
          ]}
        >
          <View
            style={[Styles.rowCenter, !isLastItem ? Styles.marginVertical12 : Styles.marginTop12]}
          >
            <Text
              style={[
                Styles.poppinsRegular,
                Styles.fontSize14,
                Styles.lineHeight18,
                Styles.colorBlack,
                Styles.marginRight2,
              ]}
            >
              {content.title}
            </Text>
          </View>
          <Icon
            name="down-arrow"
            size={scaleWidth(16)}
            color={COLORS.PURE_BLACK}
            style={is_active ? Styles.transForm180 : null}
          />
        </View>
      </TouchableOpacity>
    );
  };

  // Function - render section content
  const _renderContent = (content: any, index: number, is_active: boolean, sections: any) => {
    const isLastItem = index === sections?.length - 1;
    return (
      <View
        style={[
          !isLastItem && is_active && Styles.borderBottomWidth1,
          !isLastItem && is_active && Styles.borderBottomColorPowderPink,
        ]}
      >
        {index == 0 ? (
          <View>
            <View style={[Styles.rowSpaceCenter, Styles.marginBottom16]}>
              <View>
                <Text
                  style={[
                    Styles.poppinsRegular,
                    Styles.fontSize12,
                    Styles.lineHeight14,
                    Styles.colorGraniteGray,
                  ]}
                >
                  NAV
                </Text>
                <Text
                  style={[
                    Styles.poppinsSemiBold,
                    Styles.fontSize12,
                    Styles.lineHeight14,
                    Styles.colorBlack,
                    Styles.marginTop8,
                  ]}
                >
                  ₹{_formatToRupees(data?.nav)}{' '}
                  <Text
                    style={[
                      data?.nav_percentage > 0
                        ? Styles.colorGreen
                        : data?.nav_percentage < 0
                        ? Styles.colorErrorRed
                        : Styles.colorBlack,
                    ]}
                  >
                    {data?.nav_percentage > 0 ? '+' : data?.nav_percentage < 0 ? '' : ''}
                    {data?.nav_percentage}%
                  </Text>{' '}
                  <Text style={[Styles.poppinsRegular]}>(1 day)</Text>
                </Text>
              </View>
              <View style={[Styles.alignItemsFlexEnd]}>
                <Text
                  style={[
                    Styles.poppinsRegular,
                    Styles.fontSize12,
                    Styles.lineHeight14,
                    Styles.colorGraniteGray,
                  ]}
                >
                  Fund Size
                </Text>
                <Text
                  style={[
                    Styles.poppinsSemiBold,
                    Styles.fontSize12,
                    Styles.lineHeight14,
                    Styles.colorBlack,
                    Styles.marginTop8,
                  ]}
                >
                  ₹{data?.fund_size}
                </Text>
              </View>
            </View>
            <View style={[Styles.rowSpaceCenter, Styles.marginBottom16]}>
              <View style={[Styles.alignItemsFlexStart]}>
                <Text
                  style={[
                    Styles.poppinsRegular,
                    Styles.fontSize12,
                    Styles.lineHeight14,
                    Styles.colorGraniteGray,
                  ]}
                >
                  Min. SIP
                </Text>
                <Text
                  style={[
                    Styles.poppinsSemiBold,
                    Styles.fontSize12,
                    Styles.lineHeight14,
                    Styles.colorBlack,
                    Styles.marginTop8,
                  ]}
                >
                  ₹
                  {data?.min_investment?.min_invest_sip
                    ? _formatToRupees(data?.min_investment?.min_invest_sip)
                    : 0}
                </Text>
              </View>
              <View style={[Styles.alignItemsFlexEnd]}>
                <Text
                  style={[
                    Styles.poppinsRegular,
                    Styles.fontSize12,
                    Styles.lineHeight14,
                    Styles.colorGraniteGray,
                  ]}
                >
                  Min. Lumpsum
                </Text>
                <Text
                  style={[
                    Styles.poppinsSemiBold,
                    Styles.fontSize12,
                    Styles.lineHeight14,
                    Styles.colorBlack,
                    Styles.marginTop8,
                  ]}
                >
                  ₹{_formatToRupees(data?.min_lumpsum)}
                </Text>
              </View>
            </View>
            <View style={[Styles.rowSpaceCenter, Styles.marginBottom16]}>
              <View style={[Styles.alignItemsFlexStart]}>
                <Text
                  style={[
                    Styles.poppinsRegular,
                    Styles.fontSize12,
                    Styles.lineHeight14,
                    Styles.colorGraniteGray,
                  ]}
                >
                  Lock-in Period
                </Text>
                <Text
                  style={[
                    Styles.poppinsSemiBold,
                    Styles.fontSize12,
                    Styles.lineHeight14,
                    Styles.colorBlack,
                    Styles.marginTop8,
                  ]}
                >
                  {data?.lock_in_period}
                </Text>
              </View>
              <View style={[Styles.alignItemsFlexEnd]}>
                <Text
                  style={[
                    Styles.poppinsRegular,
                    Styles.fontSize12,
                    Styles.lineHeight14,
                    Styles.colorGraniteGray,
                  ]}
                >
                  Expense ratio
                </Text>
                <Text
                  style={[
                    Styles.poppinsSemiBold,
                    Styles.fontSize12,
                    Styles.lineHeight14,
                    Styles.colorBlack,
                    Styles.marginTop8,
                  ]}
                >
                  0.07%
                </Text>
              </View>
            </View>
            <View style={[Styles.rowSpaceCenter, Styles.marginBottom16]}>
              <View style={[Styles.alignItemsFlexStart]}>
                <Text
                  style={[
                    Styles.poppinsRegular,
                    Styles.fontSize12,
                    Styles.lineHeight14,
                    Styles.colorGraniteGray,
                  ]}
                >
                  Risk
                </Text>
                <Text
                  style={[
                    Styles.poppinsSemiBold,
                    Styles.fontSize12,
                    Styles.lineHeight14,
                    Styles.colorBlack,
                    Styles.marginTop8,
                  ]}
                >
                  {data?.risk ? data?.risk : '-'}
                </Text>
              </View>
              {/* <View style={[Styles.alignItemsFlexEnd]}>
                <Text
                  style={[
                    Styles.poppinsRegular,
                    Styles.fontSize12,
                    Styles.lineHeight14,
                    Styles.colorGraniteGray,
                  ]}
                >
                  Stamp Duty
                </Text>
                <Text
                  style={[
                    Styles.poppinsSemiBold,
                    Styles.fontSize12,
                    Styles.lineHeight14,
                    Styles.colorBlack,
                    Styles.marginTop8,
                  ]}
                >
                  {data?.stamp_duty}
                </Text>
              </View> */}
            </View>
            <View style={[Styles.rowSpaceCenter, Styles.marginBottom16]}>
              <View style={[Styles.alignItemsFlexStart]}>
                <Text
                  style={[
                    Styles.poppinsRegular,
                    Styles.fontSize12,
                    Styles.lineHeight14,
                    Styles.colorGraniteGray,
                  ]}
                >
                  Fund inception date
                </Text>
                <Text
                  style={[
                    Styles.poppinsSemiBold,
                    Styles.fontSize12,
                    Styles.lineHeight14,
                    Styles.colorBlack,
                    Styles.marginTop8,
                  ]}
                >
                  {data?.fund_inception_date}
                </Text>
              </View>
            </View>
          </View>
        ) : index == 1 ? (
          <View>
            {data?.fund_manager?.map((item, index) => {
              return (
                <View style={[Styles.alignItemsFlexStart, Styles.marginBottom16]} key={index}>
                  <Text
                    style={[
                      Styles.poppinsSemiBold,
                      Styles.fontSize12,
                      Styles.lineHeight14,

                      Styles.colorBlack,
                    ]}
                  >
                    {item.name}
                  </Text>
                  <Text
                    style={[
                      Styles.poppinsRegular,
                      Styles.fontSize12,
                      Styles.lineHeight14,
                      Styles.colorGraniteGray,
                      Styles.marginTop8,
                    ]}
                  >
                    {item.start_date} - Present
                  </Text>
                </View>
              );
            })}
          </View>
        ) : (
          <View style={[Styles.marginTop12]}>
            <View style={[Styles.alignItemsFlexStart, Styles.marginBottom16]}>
              <Text
                style={[
                  Styles.poppinsRegular,
                  Styles.fontSize12,
                  Styles.lineHeight14,
                  Styles.colorGraniteGray,
                ]}
              >
                Fund house name
              </Text>
              <Text
                style={[
                  Styles.poppinsSemiBold,
                  Styles.fontSize12,
                  Styles.lineHeight16,
                  Styles.colorBlack,
                  Styles.marginTop8,
                ]}
              >
                {data?.fund_house_name}
              </Text>
            </View>
            <View style={[Styles.rowSpaceCenter, Styles.marginBottom16]}>
              <View style={[Styles.alignItemsFlexStart]}>
                <Text
                  style={[
                    Styles.poppinsRegular,
                    Styles.fontSize12,
                    Styles.lineHeight14,
                    Styles.colorGraniteGray,
                  ]}
                >
                  Total AUM
                </Text>
                <Text
                  style={[
                    Styles.poppinsSemiBold,
                    Styles.fontSize12,
                    Styles.lineHeight14,
                    Styles.colorBlack,
                    Styles.marginTop8,
                  ]}
                >
                  ₹{data?.total_aum}
                </Text>
              </View>
              <View style={[Styles.alignItemsFlexEnd]}>
                <Text
                  style={[
                    Styles.poppinsRegular,
                    Styles.fontSize12,
                    Styles.lineHeight14,
                    Styles.colorGraniteGray,
                  ]}
                >
                  Date of incorporation
                </Text>
                <Text
                  style={[
                    Styles.poppinsSemiBold,
                    Styles.fontSize12,
                    Styles.lineHeight14,
                    Styles.colorBlack,
                    Styles.marginTop8,
                  ]}
                >
                  19 Mar 2001
                </Text>
              </View>
            </View>
            <View style={[Styles.alignItemsFlexStart, Styles.marginBottom16]}>
              <Text
                style={[
                  Styles.poppinsRegular,
                  Styles.fontSize12,
                  Styles.lineHeight14,
                  Styles.colorGraniteGray,
                ]}
              >
                Fund house name
              </Text>
              <Text
                style={[
                  Styles.poppinsRegular,
                  Styles.fontSize12,
                  Styles.lineHeight16,
                  Styles.colorBlack,
                  Styles.marginTop8,
                ]}
              >
                {data?.fund_house_description}
              </Text>
            </View>
          </View>
        )}
      </View>
    );
  };

  // console.log('============== b', data?.portfolio?.holdings);

  return (
    <SafeAreaView
      style={[Styles.flexGrowOne, Styles.backgroundColorDark]}
      edges={Platform.OS === 'ios' ? [] : undefined}
    >
      <Statusbar type={3} />
      <View style={[Styles.flexOne]}>
        <ImageBackground source={Images.basket_detail_bg} style={[Styles.Width360, Styles.flexOne]}>
          {screenLoader == true ? (
            <View style={[Styles.flexOne, Styles.center]}>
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
              contentContainerStyle={[
                Styles.flexGrowOne,
                Platform.OS === 'ios' && { paddingTop: insets.top },
              ]}
            >
              <TouchableOpacity
                style={[
                  Styles.alignSelfFlexStart,
                  Styles.marginLeft16,
                  Styles.marginTop16,
                  Styles.marginBottom16,
                ]}
                activeOpacity={0.8}
                hitSlop={{ right: 10, left: 10, top: 10, bottom: 10 }}
                onPress={_handleBack}
              >
                <Icon name="back-arrow" size={scaleWidth(20)} color={COLORS.WHITE} />
              </TouchableOpacity>
              <View style={[Styles.paddingHorizontal16, Styles.paddingBottom20]}>
                <View style={[Styles.marginTop12, Styles.rowCenter, Styles.flexOne]}>
                  <View
                    style={[
                      Styles.HeightWidth40,
                      Styles.backgroundColorWhite,
                      Styles.center,
                      Styles.marginRight8,
                      Styles.borderRadius8,
                    ]}
                  >
                    <Image
                      source={{ uri: data?.image }}
                      style={[Styles.HeightWidth40, Styles.resizeModeContain, Styles.borderRadius8]}
                    />
                  </View>

                  <View style={[Styles.flexOne]}>
                    <Text
                      style={[
                        Styles.poppinsSemiBold,
                        Styles.fontSize14,
                        Styles.lineHeight16,
                        Styles.colorWhite,
                      ]}
                    >
                      {data?.scheme_name}
                    </Text>
                  </View>
                </View>
                <View style={[Styles.rowCenter, Styles.marginBottom12]}>
                  <View style={[Styles.Width40, Styles.marginRight6]} />
                  {data?.properties?.length > 0 && (
                    <View style={[Styles.rowCenter, Styles.marginTop6]}>
                      {data?.properties?.map((item: any, index: number) => (
                        <View key={index} style={[Styles.rowCenter, Styles.marginRight12]}>
                          <View
                            style={[
                              Styles.HeightWidth4,
                              Styles.backgroundColorWhite,
                              Styles.borderRadius20,
                              Styles.marginRight4,
                            ]}
                          />
                          <Text
                            style={[
                              Styles.poppinsRegular,
                              Styles.fontSize12,
                              Styles.lineHeight16,
                              Styles.colorWhite,
                            ]}
                          >
                            {item.value}
                          </Text>
                        </View>
                      ))}
                    </View>
                  )}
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
                            Styles.poppinsSemiBold,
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
                        {data?.returns_year} returns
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
                        {data?.returns_percentage?.toFixed(2)}%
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
                        Min. SIP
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
                        {data?.min_investment?.min_invest_sip
                          ? _formatToRupees(data?.min_investment?.min_invest_sip)
                          : 0}
                      </Text>
                    </View>
                  </View>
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
                <ScrollView overScrollMode="never">
                  <Tabs type={3} data={TAB_DATA} selectedId={selectedTab} onSelect={_handleTab} />
                  {selectedTab == 1 ? (
                    <View style={[Styles.padding16]}>
                      {chartData?.datasets?.length > 0 && (
                        <View style={[Styles.marginBottom24, Styles.alignSelfFlexStart]}>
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
                              Fund returns{' '}
                              <Text style={[Styles.colorSuccessGreen, Styles.poppinsSemiBold]}>
                                20.8% p a
                              </Text>
                            </Text>
                          </View>
                        </View>
                      )}
                      <AreaChart
                        data={data?.fund_perf_filters}
                        chartData={chartData}
                        labels={chartData?.labels}
                        apiLoading={apiLoading}
                        // selectedId={fundData.fund_perf_filters[0].filter_type}
                        yAxisValues={chartData?.datasets}
                        selectedId={chartFilterId}
                        onChangeFilter={(item) => setChartFilterId(item.filter_type)}
                      />
                      {/* <ActivityIndicator size={'small'} color={COLORS.PRIMARY_COLOR} /> */}
                    </View>
                  ) : selectedTab == 2 ? (
                    <>
                      {/* Holdings Breakdown */}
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
                          Holdings Breakdown
                        </Text>
                        <FlatList
                          data={data?.portfolio?.holdings}
                          keyExtractor={(_, index) => index.toString()}
                          horizontal={false}
                          bounces={false}
                          scrollEnabled={false}
                          overScrollMode={'never'}
                          showsVerticalScrollIndicator={false}
                          showsHorizontalScrollIndicator={false}
                          keyboardShouldPersistTaps={'always'}
                          renderItem={({ item }) => {
                            return (
                              <View
                                style={[
                                  Styles.rowSpaceCenter,
                                  Styles.paddingHorizontal8,
                                  Styles.paddingVertical12,
                                  Styles.backgroundColorPowderPink,
                                  Styles.marginBottom12,
                                  Styles.borderRadius8,
                                ]}
                              >
                                <View style={[Styles.rowCenter]}>
                                  <Text
                                    style={[
                                      Styles.poppinsRegular,
                                      Styles.fontSize12,
                                      Styles.lineHeight16,
                                      Styles.colorBlack,
                                      Styles.Width188,
                                    ]}
                                  >
                                    {item?.name}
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
                                  {item?.allocation}
                                </Text>
                              </View>
                            );
                          }}
                        />
                        {/* <View style={[Styles.marginTop10]}>
                          {(data?.portfolio?.holdings || []).map((item: any, index: number) => {
                            return (
                              <View
                                key={index}
                                style={[
                                  Styles.rowSpaceCenter,
                                  Styles.paddingHorizontal8,
                                  Styles.paddingVertical12,
                                  Styles.backgroundColorPowderPink,
                                  Styles.marginBottom12,
                                  Styles.borderRadius8,
                                ]}
                              >
                                <View style={[Styles.rowCenter]}>
                                 
                                  <Text
                                    style={[
                                      Styles.poppinsRegular,
                                      Styles.fontSize12,
                                      Styles.lineHeight16,
                                      Styles.colorBlack,
                                      Styles.Width188,
                                    ]}
                                  >
                                    {item?.name}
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
                                  {item?.allocation}
                                </Text>
                              </View>
                            );
                          })}
                        </View> */}
                      </View>
                    </>
                  ) : selectedTab == 3 ? (
                    <View style={[Styles.marginTop12]}>
                      <FundCalculator
                        type={1}
                        minYear={data?.time_period?.min_years}
                        maxYear={data?.time_period?.max_years}
                        defaultYear={data?.time_period?.default_years}
                        minSip={data?.min_investment?.min_invest_sip}
                        minLumpsum={data?.min_lumpsum}
                        calculationData={data?.returns_for_calculation}
                      />
                    </View>
                  ) : (
                    <View style={[Styles.padding16]}>
                      {/* Fund overview */}
                      {/* accordion */}
                      <Accordion
                        activeSections={active}
                        sections={SECTIONS}
                        initialNumToRender={10}
                        touchableProps={{ activeOpacity: 0.8 }}
                        renderHeader={_renderHeader}
                        renderContent={_renderContent}
                      />
                    </View>
                  )}
                </ScrollView>
                {/* {selectedTab != 4 && (
                  <View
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
                        onPress={_handleSip}
                      />
                    </View>
                  </View>
                )} */}
              </View>
            </ScrollView>
          )}
          {!screenLoader && (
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
                isDisabled={data?.sip_available == false || data?.lumpsum_available == false}
                card={false}
                label="Invest now"
                onPress={_handleInvestMore}
              />
            </View>
          )}
        </ImageBackground>
      </View>
    </SafeAreaView>
  );
};

export default FundDetail;
