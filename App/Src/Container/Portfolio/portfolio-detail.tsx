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
import { RouteProp, useNavigation } from '@react-navigation/native';

// manual import
import { COLORS, Styles } from '../../../Theme';
import { CustomNavBar } from '../../Component/Header';
import Images from '../../../Assets/Images';
import Icon from '../../../Assets/icon';
import { scaleWidth } from '../../../Helper/responsive';
import { PrimaryButton } from '../../Component/Button';
import { CalculateInvestmentModal } from '../../Component/Modal';
import { _formatToRupees } from '../../../Helper/converter';

// define types
type RootStackParamList = {
  redeem: { data: any };
  'goal-invest': { goal_detail: any };
};

// define navigation type
type NavigationType = StackNavigationProp<RootStackParamList>;

const HOLDINGS_DATA = [
  {
    id: 1,
    label: 'Equity',
    value: 63.5,
    color: '#7940E7',
    funds: [
      {
        id: 1,
        image: Images.fund_2,
        name: 'Parag Parikh Flexi Cap Fund Direct Growth',
        amount: '₹2,500',
      },
      {
        id: 2,
        image: Images.fund_1,
        name: 'Zerodha Nifty 1D Rate Liquid ETF',
        amount: '₹1,200',
      },
    ],
  },
  {
    id: 2,
    label: 'Debt',
    value: 24.5,
    color: '#BD7CFF',
    funds: [
      {
        id: 1,
        image: Images.fund_1,
        name: 'Zerodha Nifty 1D Rate Liquid ETF',
        amount: '₹1,200',
      },
      {
        id: 2,
        image: Images.fund_2,
        name: 'UTI Nifty200 Momentum 30 Index Fund Direct Growth',
        amount: '₹2,500',
      },
    ],
  },
  {
    id: 3,
    label: 'Others',
    value: 12.3,
    color: '#64BAAA',
    funds: [
      {
        id: 1,
        image: Images.fund_1,
        name: 'Zerodha Nifty 1D Rate Liquid ETF',
        amount: '₹1,200',
      },
    ],
  },
];

const FundHoldings = [
  {
    id: 1,
    image: Images.fund_1,
    name: 'Slow & Sure',
    type: 'Basket',
  },
  {
    id: 2,
    image: Images.fund_2,
    name: 'Big-fat wedding',
    type: 'Goal',
  },
  {
    id: 3,
    image: Images.fund_3,
    name: 'Dream Home',
    type: 'Goal',
  },
];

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

  // useState variable
  const [portfolioData, setPortfolioData] = useState<any>(props.route.params?.data);
  const [activeSections, setActiveSections] = useState<any>([]);
  const [calculateModalStatus, setCalculateModalStatus] = useState<boolean>(false);

  useEffect(() => {
    setPortfolioData(props.route.params?.data);
  }, []);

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
  const _handleRedeem = () => {
    navigation.navigate('redeem', { data: portfolioData });
  };

  // Function - handle Invest
  const _handleInvest = () => {
    setCalculateModalStatus(true);
  };

  // Function - close biometric modal
  const _handleCloseModal = () => {
    setCalculateModalStatus(false);
    navigation.navigate('goal-invest', { goal_detail: { name: 'Dream home', icon: Images.house } });
  };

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
                <View style={[Styles.rowCenter]}>
                  <Image
                    source={item.image}
                    style={[
                      Styles.Height32,
                      Styles.Width32,
                      Styles.borderRadius48,
                      Styles.marginRight8,
                    ]}
                  />
                  <Text
                    style={[
                      Styles.poppinsRegular,
                      Styles.fontSize12,
                      Styles.lineHeight16,
                      Styles.colorBlack,
                      Styles.Width188,
                    ]}
                  >
                    {item.name}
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
                  {item.amount}
                </Text>
              </View>
            );
          }}
        />
      </View>
    );
  };

  return (
    <SafeAreaView style={[Styles.flexGrowOne, Styles.backgroundColorWhite]} edges={['top']}>
      <StatusBar barStyle={'dark-content'} backgroundColor={COLORS.WHITE} />
      <ScrollView
        ref={scrollRef}
        style={[Styles.flexOne, Styles.paddingVertical16]}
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
        <CustomNavBar type={1} navigationEnabled={true} />

        <LinearGradient
          start={{ x: 0, y: 0 }}
          end={{ x: 0, y: 0.85 }}
          locations={[0, 1]}
          colors={['#0F0F0F', '#29164F']}
          style={[
            Styles.Width328,
            Styles.borderRadius16,
            Styles.alignSelfCenter,
            Styles.marginBottom16,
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
                  source={portfolioData.image}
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
                  {portfolioData.name}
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
                    {portfolioData.type}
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
                    {portfolioData.invested_amount}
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
                    {portfolioData.current_amount}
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
                      {portfolioData.returns_amount}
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
                        {portfolioData.returns_per}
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
                    {portfolioData.xirr_per}
                  </Text>
                </View>
              </View>
            </View>
          </ImageBackground>
        </LinearGradient>

        {portfolioData.type == 'Basket' || portfolioData.type == 'Goal' ? (
          <View>
            <Text
              style={[
                Styles.poppinsSemiBold,
                Styles.fontSize14,
                Styles.lineHeight20,
                Styles.colorBlack,
                Styles.marginBottom4,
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
              {HOLDINGS_DATA?.map((item, index) => {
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
              sections={HOLDINGS_DATA}
              initialNumToRender={10}
              touchableProps={{ activeOpacity: 0.8 }}
              renderHeader={_renderHeader}
              renderContent={_renderContent}
            />
            <View>
              <Text
                style={[
                  Styles.poppinsSemiBold,
                  Styles.fontSize12,
                  Styles.lineHeight20,
                  Styles.colorBlack,
                  Styles.marginBottom16,
                  Styles.marginTop24,
                ]}
              >
                Upcoming SIP
              </Text>
              <View
                style={[Styles.borderWidth05, Styles.borderColorLightPink, Styles.borderRadius16]}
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
                        {_formatToRupees(12500)}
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
                      May 02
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
                    02<Text style={[Styles.marginTopMinus23, Styles.fontSize10]}>nd</Text> of every
                    month
                  </Text>
                </View>
              </View>
            </View>
          </View>
        ) : (
          <View>
            <Text
              style={[
                Styles.poppinsSemiBold,
                Styles.fontSize14,
                Styles.lineHeight20,
                Styles.colorBlack,
                Styles.marginBottom12,
              ]}
            >
              Fund holdings in
            </Text>
            <View>
              {FundHoldings?.map((item, index) => {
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
                      <View style={[Styles.marginRight8]}>
                        <Image source={item?.image} style={[Styles.HeightWidth40]} />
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
            onPress={_handleRedeem}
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
      {calculateModalStatus && (
        <CalculateInvestmentModal show={calculateModalStatus} onClose={_handleCloseModal} />
      )}
    </SafeAreaView>
  );
};

export default PortfolioDetail;
