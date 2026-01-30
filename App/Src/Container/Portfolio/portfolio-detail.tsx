/* File : portfolio-detail.tsx
 * Description : portfolio detail screen
 * Author URI : https://evoqins.com
 * Integrations : react-native-linear-gradient,react-native-swiper-flatlist,@react-navigation/stack,@react-navigation/native
 * Version : v1.1
 */
import {
  View,
  Text,
  ScrollView,
  StatusBar,
  ImageBackground,
  Image,
  TouchableOpacity,
  Dimensions,
  FlatList,
} from 'react-native';
import React, { useEffect, useRef, useState } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StackNavigationProp } from '@react-navigation/stack';
import Accordion from 'react-native-collapsible/Accordion';
import LinearGradient from 'react-native-linear-gradient';
import { RouteProp, useIsFocused, useNavigation } from '@react-navigation/native';

// manual import
import { COLORS, CONSTANTS, Styles } from '../../../Theme';
import { CustomNavBar } from '../../Component/Header';
import Images from '../../../Assets/Images';
import Icon from '../../../Assets/icon';
import { scaleWidth } from '../../../Helper/responsive';
import { PrimaryButton } from '../../Component/Button';
import { CalculateInvestmentModal, DeleteModal } from '../../Component/Modal';
import { _formatToRupees } from '../../../Helper/converter';
import { Service } from '../../../Service';
import { ScreenLoader } from '../../Component/Others';

// define types
type RootStackParamList = {
  redeem: { data: any; id: number };
  'goal-invest': { goal_detail: any };
};

// define navigation type
type NavigationType = StackNavigationProp<RootStackParamList>;

// Define the type for navigation props
type PortfolioDetailRouteProp = RouteProp<any, any>; // Adjust according to your navigation setup

// Define the type for component props
type PortfolioDetailRouteProps = {
  route: PortfolioDetailRouteProp;
};

const PortfolioDetail: React.FC<PortfolioDetailRouteProps> = (props: PortfolioDetailRouteProps) => {
  // define navigation
  const navigation = useNavigation<NavigationType>();

  // useRef variable
  const scrollRef = useRef<ScrollView>(null);

  const isFocused = useIsFocused();

  // useState variable
  const [data, setData] = useState<any>({});
  const [dashboardData, setDashBoardData] = useState<any>({});
  const [activeSections, setActiveSections] = useState<any>([]);
  const [calculateModalStatus, setCalculateModalStatus] = useState<boolean>(false);
  const [screenLoader, setScreenLoader] = useState<boolean>(true);
  const [sipDate, setSipDate] = useState<string>('');
  const [date, setDate] = useState<string>('');
  const [suffix, setSuffix] = useState<string>('');
  const [redeemModal, setRedeemModal] = useState<boolean>(false);
  const [investmentType, setInvestmentType] = useState<number>(
    props?.route?.params?.investment_type_id,
  );
  const [investmentId, setInvestmentId] = useState<number>(props?.route?.params?.investment_id);
  const [fundWise] = useState<boolean>(props?.route?.params?.fund_wise);

  useEffect(() => {
    if (props?.route?.params?.fund_wise == true) {
      _getPortfolioData(props?.route?.params?.investment_id);
    } else {
      _getPortfolioDetail(
        props?.route?.params?.investment_type_id,
        props?.route?.params?.investment_id,
      );
    }

    setInvestmentType(props?.route?.params?.investment_type_id);
    setInvestmentId(props?.route?.params?.investment_id);
  }, [props?.route?.params?.investment_type_id, props?.route?.params?.investment_id, isFocused]);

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

  // Function - handle redeem
  const _handleRedeem = (type: number) => {
    if (type == 1) {
      setRedeemModal(false);
      navigation.navigate('redeem', { data: dashboardData, id: investmentId });
    } else {
      setRedeemModal(true);
    }
  };

  // Function - handle Invest
  const _handleInvest = () => {
    if (investmentType == 2 || investmentType == 3) {
      const invest_type = investmentType === 2 ? 'mf' : 'basket';
      const params: any = {
        id: investmentId,
        type: 2,
        min_sip: dashboardData?.min_sip,
        min_lumpsum: dashboardData?.min_lumpsum,
        invest_type,
      };

      if (investmentType == 3) {
        params.data = {
          name: dashboardData?.investment_type_name,
          image: dashboardData?.image,
        };
      }
      navigation.navigate('basket-invest', params);
    } else {
      const goal_detail = {
        investment_id: investmentId,
        investment_type_id: data?.goal_id,
        goal_name: dashboardData?.investment_type_name,
        goal_image: dashboardData?.image,
        target_amount_text: dashboardData?.target_amount_text,
        target_year: dashboardData?.tenure,
      };
      navigation.navigate('goal-invest', {
        goal_detail,
        type: 2,
        selected_basket: dashboardData?.selected_basket,
        min_sip: dashboardData?.min_sip,
        min_lumpsum: dashboardData?.min_lumpsum,
      });
      console.log('goal invest');
    }
  };

  // Function - close biometric modal
  const _handleCloseModal = () => {
    setCalculateModalStatus(false);
    // navigation.navigate('goal-invest', { goal_detail: { name: 'Dream home', icon: Images.house } });
  };

  // Function - format sip date
  const formatSipDate = (dateStr: any) => {
    if (!dateStr) return '';

    const [day, month, year] = dateStr.split('-');
    const dateObj = new Date(`${year}-${month}-${day}`);
    return dateObj.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
    });
  };

  // function to set the suffix after the date
  const _setSuffixesDate = (date: string) => {
    if (date == '1' || date == '21' || date == '31') {
      setSuffix('st');
    } else if (date == '2' || date == '22') {
      setSuffix('nd');
    } else if (date == '3' || date == '23') {
      setSuffix('rd');
    } else {
      setSuffix('th');
    }
  };

  // API Function - get portfolio detail
  async function _getPortfolioDetail(investment_type_id: number, investment_id: number) {
    const get = false;
    const api = 'portfolio/detail';
    const token = null;
    const params = {
      investment_type_id: investment_type_id,
      investment_id: investment_id,
    };
    try {
      const response = await Service(get, api, params, token);
      console.log(api, '==>', JSON.stringify(response), 'params ==>', JSON.stringify(params));
      if (response.status_code == 200) {
        if (investment_type_id == 1 || investment_type_id == 3) {
          const sip_date = response?.data?.dashboard?.sip_date;
          const date = sip_date?.split('-')[0];
          setDashBoardData(response?.data?.dashboard);
          setData(response?.data);
          setSipDate(formatSipDate(sip_date));
          setDate(date);
          _setSuffixesDate(date);
        } else {
          const sip_date = response?.data?.sip_date;
          const date = sip_date?.split('-')[0];
          setDashBoardData(response?.data);
          setSipDate(formatSipDate(sip_date));
          setDate(date);
          _setSuffixesDate(date);
        }
      } else {
        setDashBoardData({});
        setData({});
      }
      setScreenLoader(false);
    } catch (err) {
      console.log('Something went wrong while fetching data', err);
      setScreenLoader(false);
    }
  }

  async function _getPortfolioData(investment_id: number) {
    const get = false;
    const api = 'portfolio/fund/detail';
    const token = null;
    const params = {
      mf_id: investment_id,
    };
    try {
      const response = await Service(get, api, params, token);
      console.log(api, '==>', JSON.stringify(response), 'params ==>', JSON.stringify(params));
      if (response.status_code == 200) {
        setDashBoardData(response?.data?.dashboard);
        setData(response?.data);
      } else {
        setDashBoardData({});
        setData({});
      }
      setScreenLoader(false);
    } catch (err) {
      console.log('Something went wrong while fetching data', err);
      setScreenLoader(false);
    }
  }

  // render header
  const _renderHeader = (content: any, index: number, is_active: boolean, section: any) => {
    const isLastItem = index === section.length - 1;
    return (
      <TouchableOpacity
        activeOpacity={0.8}
        style={[Styles.flexOne]}
        onPress={() => _handleAccordion(index, is_active)}
      >
        <View
          style={[
            Styles.rowSpaceCenter,
            !isLastItem && !is_active && Styles.borderBottomWidth1,
            !isLastItem && !is_active && Styles.borderBottomColorPowderPink,
          ]}
        >
          <View
            style={[
              Styles.rowCenter,
              !isLastItem || (isLastItem && is_active)
                ? Styles.marginVertical12
                : Styles.marginTop12,
            ]}
          >
            <View
              style={[
                Styles.Height6,
                Styles.Width12,
                Styles.borderRadius2,
                Styles.marginRight6,
                { backgroundColor: content.color },
              ]}
            />
            <Text
              style={[
                Styles.poppinsRegular,
                Styles.fontSize14,
                Styles.lineHeight16,
                Styles.colorBlack,
                Styles.marginRight2,
              ]}
            >
              {content.label}
            </Text>
            <Text
              style={[
                Styles.poppinsMedium,
                Styles.fontSize14,
                Styles.lineHeight16,
                Styles.colorBlack,
              ]}
            >
              ({content.value}%)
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
                <View style={[Styles.rowCenter, Styles.flexOne, Styles.marginRight8]}>
                  <Image
                    source={{ uri: item.image }}
                    style={[
                      Styles.Height32,
                      Styles.Width32,
                      Styles.borderRadius48,
                      Styles.backgroundColorWhite,
                      Styles.marginRight8,
                      Styles.resizeModeContain,
                    ]}
                  />
                  <Text
                    style={[
                      Styles.poppinsRegular,
                      Styles.fontSize12,
                      Styles.lineHeight16,
                      Styles.colorBlack,
                      Styles.flexWrap,
                      Styles.flexOne,
                    ]}
                  >
                    {item?.fund_name}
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
                  {item?.allocation}%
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
      style={[Styles.flexGrowOne, Styles.backgroundColorWhite]}
      forceInset={CONSTANTS.forceInset}
    >
      <StatusBar barStyle={'dark-content'} backgroundColor={COLORS.WHITE} />
      <View style={[Styles.paddingHorizontal16, Styles.paddingTop16]}>
        <CustomNavBar type={1} navigationEnabled={true} />
      </View>
      {screenLoader == true ? (
        <View style={[Styles.flexOne, Styles.center]}>
          <ScreenLoader type={2} />
        </View>
      ) : (
        <>
          <ScrollView
            ref={scrollRef}
            style={[Styles.flexOne]}
            keyboardShouldPersistTaps={'always'}
            bounces={false}
            overScrollMode="never"
            showsVerticalScrollIndicator={false}
            contentContainerStyle={[
              Styles.flexGrowOne,
              Styles.paddingHorizontal16,
              Styles.paddingBottom50,
            ]}
          >
            <LinearGradient
              start={{ x: 0, y: 0 }}
              end={{ x: 0, y: 0.85 }}
              locations={[0, 1]}
              colors={['#0F0F0F', '#29164F']}
              style={[
                Styles.Width328,
                Styles.borderRadius16,
                Styles.alignSelfCenter,
                Styles.marginTop16,
              ]}
            >
              <ImageBackground
                source={Images.finger_print_banner}
                style={[Styles.Width328, Styles.padding16]}
              >
                <View style={[Styles.rowCenter, Styles.marginBottom20]}>
                  <View style={[Styles.marginRight8]}>
                    <Image
                      source={{ uri: dashboardData?.image }}
                      style={[Styles.HeightWidth40, Styles.borderRadius56]}
                    />
                  </View>
                  <View style={[Styles.Width176, Styles.alignItemsFlexStart]}>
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
                      {dashboardData?.investment_type_name}
                    </Text>
                    <View
                      style={[
                        Styles.backgroundColorLavender,
                        Styles.center,
                        Styles.paddingVertical4,
                        Styles.paddingHorizontal12,
                        Styles.borderRadius36,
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
                        {investmentType == 1 ? 'Goal' : investmentType == 2 ? 'Fund' : 'Basket'}
                      </Text>
                    </View>
                  </View>
                </View>
                <View>
                  <View style={[Styles.rowSpaceCenter]}>
                    <View style={[Styles.alignItemsFlexStart]}>
                      <Text
                        style={[
                          Styles.poppinsRegular,
                          Styles.fontSize10,
                          Styles.lineHeight12,
                          Styles.colorWhite,
                          Styles.marginBottom4,
                        ]}
                      >
                        Invested
                      </Text>
                      <Text
                        style={[
                          Styles.poppinsMedium,
                          Styles.fontSize14,
                          Styles.lineHeight18,
                          Styles.colorWhite,
                        ]}
                      >
                        <Text style={[Styles.interMedium]}>₹</Text>
                        {_formatToRupees(dashboardData?.invested_amount)}
                      </Text>
                    </View>
                    <View style={[Styles.alignItemsFlexEnd]}>
                      <Text
                        style={[
                          Styles.poppinsRegular,
                          Styles.fontSize10,
                          Styles.lineHeight12,
                          Styles.colorWhite,
                          Styles.marginBottom4,
                        ]}
                      >
                        Current
                      </Text>
                      <Text
                        style={[
                          Styles.poppinsMedium,
                          Styles.fontSize14,
                          Styles.lineHeight18,
                          Styles.colorWhite,
                        ]}
                      >
                        <Text style={[Styles.interMedium]}>₹</Text>
                        {_formatToRupees(dashboardData?.current_amount)}
                      </Text>
                    </View>
                  </View>
                  <View style={[Styles.rowSpaceCenter, Styles.marginTop16]}>
                    <View style={[Styles.alignItemsFlexStart]}>
                      <Text
                        style={[
                          Styles.poppinsRegular,
                          Styles.fontSize10,
                          Styles.lineHeight12,
                          Styles.colorWhite,
                          Styles.marginBottom4,
                        ]}
                      >
                        Total returns
                      </Text>
                      <View style={[Styles.rowCenter]}>
                        <Text
                          style={[
                            Styles.poppinsMedium,
                            Styles.fontSize14,
                            Styles.lineHeight18,
                            Styles.colorWhite,
                            Styles.marginRight4,
                          ]}
                        >
                          <Text style={[Styles.interMedium]}>₹</Text>
                          {_formatToRupees(dashboardData?.returns_amount)}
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
                              Styles.fontSize10,
                              Styles.lineHeight12,
                              Styles.colorGreen,
                              Styles.marginLeft4,
                            ]}
                          >
                            {dashboardData?.returns_percentage}%
                          </Text>
                        </View>
                      </View>
                    </View>
                    <View style={[Styles.alignItemsFlexEnd]}>
                      <Text
                        style={[
                          Styles.poppinsRegular,
                          Styles.fontSize10,
                          Styles.lineHeight12,
                          Styles.colorWhite,
                          Styles.marginBottom4,
                        ]}
                      >
                        XIRR
                      </Text>
                      <Text
                        style={[
                          Styles.poppinsMedium,
                          Styles.fontSize14,
                          Styles.lineHeight18,
                          Styles.colorGreen,
                        ]}
                      >
                        {dashboardData?.xirr}%
                      </Text>
                    </View>
                  </View>
                </View>
              </ImageBackground>
            </LinearGradient>
            {fundWise == true ? (
              <View>
                <Text
                  style={[
                    Styles.poppinsSemiBold,
                    Styles.fontSize14,
                    Styles.lineHeight20,
                    Styles.colorBlack,
                    Styles.marginVertical12,
                  ]}
                >
                  Fund holdings in
                </Text>
                <View>
                  {data?.holdings?.map((item, index) => {
                    return (
                      <View
                        key={index}
                        style={[
                          Styles.backgroundColorPowderPink,
                          Styles.FullWidth,
                          Styles.padding8,
                          Styles.borderRadius8,
                          Styles.Height56,
                          Styles.marginVertical4,
                        ]}
                      >
                        <View style={[Styles.rowCenter]}>
                          <View
                            style={[
                              Styles.marginRight8,
                              Styles.HeightWidth40,
                              Styles.borderRadius12,
                              Styles.backgroundColorWhite,
                            ]}
                          >
                            <Image
                              source={{ uri: item?.image }}
                              style={[Styles.HeightWidth40, Styles.resizeModeContain]}
                            />
                          </View>
                          <View>
                            <Text
                              style={[
                                Styles.poppinsMedium,
                                Styles.fontSize12,
                                Styles.lineHeight18,
                                Styles.colorTextBlack,
                                Styles.marginBottom4,
                              ]}
                            >
                              {item?.name}
                            </Text>
                            <View
                              style={[
                                Styles.paddingVertical4,
                                Styles.paddingHorizontal8,
                                Styles.backgroundColorLavender,
                                Styles.alignSelfFlexStart,
                                Styles.borderRadius32,
                              ]}
                            >
                              <Text
                                style={[
                                  Styles.poppinsRegular,
                                  Styles.fontSize10,
                                  Styles.lineHeight12,
                                  Styles.colorWhite,
                                ]}
                              >
                                {item?.type}
                              </Text>
                            </View>
                          </View>
                        </View>
                      </View>
                    );
                  })}
                </View>
              </View>
            ) : (
              <>
                {(investmentType == 1 || investmentType == 3) && (
                  <View style={[Styles.marginBottom8]}>
                    <Text
                      style={[
                        Styles.poppinsSemiBold,
                        Styles.fontSize14,
                        Styles.lineHeight20,
                        Styles.colorBlack,
                        Styles.marginBottom4,
                        Styles.marginTop16,
                      ]}
                    >
                      Basket composition
                    </Text>
                    <View
                      style={[
                        Styles.Height32,
                        Styles.row,
                        Styles.borderRadius16,
                        Styles.overFlow,
                        Styles.borderWidth2,
                        Styles.borderColorLightPink,
                        Styles.marginVertical8,
                      ]}
                    >
                      {data?.asset_category?.map((item, index) => {
                        return (
                          <View
                            style={[
                              Styles.Height32,
                              { width: `${item.value}%`, backgroundColor: item.color },
                            ]}
                            key={index}
                          />
                        );
                      })}
                    </View>
                    <Accordion
                      activeSections={activeSections}
                      sections={data?.asset_category}
                      initialNumToRender={10}
                      touchableProps={{ activeOpacity: 0.8 }}
                      renderHeader={_renderHeader}
                      renderContent={_renderContent}
                    />
                  </View>
                )}
                <View>
                  <Text
                    style={[
                      Styles.poppinsSemiBold,
                      Styles.fontSize12,
                      Styles.lineHeight20,
                      Styles.colorBlack,
                      Styles.marginBottom16,
                      Styles.marginTop16,
                    ]}
                  >
                    Upcoming SIP
                  </Text>
                  <View
                    style={[
                      Styles.borderWidth05,
                      Styles.borderColorLightPink,
                      Styles.borderRadius16,
                    ]}
                  >
                    <View
                      style={[
                        Styles.backgroundColorLightPurple,
                        Styles.padding8,
                        Styles.borderTopLeftRadius16,
                        Styles.borderTopRightRadius16,
                        Styles.rowSpaceCenter,
                      ]}
                    >
                      <View>
                        <Text
                          style={[
                            Styles.poppinsRegular,
                            Styles.fontSize12,
                            Styles.lineHeight16,
                            Styles.colorBlack,
                            Styles.marginBottom4,
                          ]}
                        >
                          SIP Amount
                        </Text>
                        <Text
                          style={[
                            Styles.fontSize14,
                            Styles.lineHeight18,
                            Styles.interRegular,
                            Styles.paddingVertical10,
                            Styles.colorBlack,
                          ]}
                        >
                          ₹
                          <Text
                            style={[
                              Styles.poppinsMedium,
                              Styles.fontSize14,
                              Styles.lineHeight18,
                              Styles.colorBlack,
                            ]}
                          >
                            {_formatToRupees(dashboardData?.sip_amount)}
                          </Text>
                        </Text>
                      </View>
                      <View
                        style={[
                          Styles.HeightWidth48,
                          Styles.backgroundColorWhite,
                          Styles.center,
                          Styles.paddingVertical8,
                          Styles.paddingHorizontal10,
                          Styles.borderRadius8,
                        ]}
                      >
                        <Text
                          style={[
                            Styles.poppinsMedium,
                            Styles.fontSize12,
                            Styles.lineHeight16,
                            Styles.colorBlack,
                            Styles.textAlignCenter,
                          ]}
                        >
                          {sipDate}
                        </Text>
                      </View>
                    </View>
                    <View style={[Styles.padding8, Styles.rowSpaceCenter]}>
                      <Text
                        style={[
                          Styles.poppinsRegular,
                          Styles.fontSize12,
                          Styles.lineHeight16,
                          Styles.colorBlack,
                        ]}
                      >
                        SIP date
                      </Text>
                      <Text
                        style={[
                          Styles.poppinsMedium,
                          Styles.fontSize12,
                          Styles.lineHeight16,
                          Styles.colorBlack,
                        ]}
                      >
                        {date}
                        <Text style={[Styles.marginTopMinus23, Styles.fontSize10]}>
                          {suffix}
                        </Text>{' '}
                        of every month
                      </Text>
                    </View>
                  </View>
                </View>
              </>
            )}
          </ScrollView>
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
                label="Redeem"
                onPress={() => _handleRedeem(2)}
                // onPress={() => _handleRedeem(fundWise == true ? 2 : 1)}
              />
            </View>
            <View style={[Styles.flexOne, Styles.marginLeft4]}>
              <PrimaryButton
                type={1}
                loading={false}
                isDisabled={false}
                card={false}
                label="Invest more"
                onPress={_handleInvest}
              />
            </View>
          </View>
        </>
      )}

      {redeemModal && (
        <DeleteModal
          show={redeemModal}
          type={1}
          title="Redeeming now could impact your goals & baskets"
          image={Images.caution_2}
          message="This fund is linked to your goals and baskets. Redeeming it could affect your progress and allocations. Proceed only if you’re sure."
          cancelLabel="Cancel"
          label="Continue"
          onCancel={() => setRedeemModal(false)}
          onProceed={() => _handleRedeem(1)}
        />
      )}

      {calculateModalStatus && (
        <CalculateInvestmentModal show={calculateModalStatus} onClose={_handleCloseModal} />
      )}
    </SafeAreaView>
  );
};

export default PortfolioDetail;
