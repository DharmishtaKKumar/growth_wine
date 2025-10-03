/*
 *   File : goal-basket-detail.jsx
 *   Author URI : https://evoqins.com
 *   Description : goal investment detail screen
 *   Integrations : react-native-toast-message
 *   Version : v1.1
 */

import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  ScrollView,
  Image,
  TouchableOpacity,
  ImageBackground,
  FlatList,
  Dimensions,
  ViewStyle,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import LinearGradient from 'react-native-linear-gradient';
import Accordion from 'react-native-collapsible/Accordion';

// manual imports
import { COLORS, CONSTANTS, Styles } from '../../../Theme';
import { CustomNavBar } from '../../Component/Header';
import Images from '../../../Assets/Images';
import { _formatToRupees } from '../../../Helper/converter';
import Icon from '../../../Assets/icon';
import { scaleWidth } from '../../../Helper/responsive';
import { Statusbar } from '../../Component/StatusBar';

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
        amount: '40%',
      },
      {
        id: 2,
        image: Images.fund_1,
        name: 'Zerodha Nifty 1D Rate Liquid ETF',
        amount: '13.5%',
      },
    ],
  },
  {
    id: 2,
    label: 'Debt',
    value: 24.5,
    color: '#4A3AFF',
    funds: [
      {
        id: 1,
        image: Images.fund_1,
        name: 'Zerodha Nifty 1D Rate Liquid ETF',
        amount: '13.5%',
      },
      {
        id: 2,
        image: Images.fund_2,
        name: 'UTI Nifty200 Momentum 30 Index Fund Direct Growth',
        amount: '20%',
      },
    ],
  },
  {
    id: 3,
    label: 'Others',
    value: 12.3,
    color: '#B89CFA',
    funds: [
      {
        id: 1,
        image: Images.fund_1,
        name: 'Zerodha Nifty 1D Rate Liquid ETF',
        amount: '10%',
      },
    ],
  },
];

const GoalBasketDetail: React.FC = () => {
  // useRef variable
  const scrollRef = useRef<ScrollView>(null);

  //useState variables
  const [activeSections, setActiveSections] = useState<any>([]);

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

  //IN-LINE Component
  const HighGrowthComponent: React.FC<{
    title: string;
    value: string;
    rupeeIcon: boolean;
    is_image: boolean;
    image: string;
    type: number;
    wrapperStyle: ViewStyle;
  }> = ({ title, value, rupeeIcon, is_image, image, type, wrapperStyle }) => {
    return (
      <View style={[Styles.flexOne, wrapperStyle]}>
        <Text
          style={[Styles.fontSize10, Styles.lineHeight12, Styles.colorBlack, Styles.poppinsMedium]}
        >
          {title}
        </Text>
        {is_image == true ? (
          <View style={[Styles.row, Styles.alignItemsCenter]}>
            <Image source={image} style={[Styles.Height20, Styles.Width37]} resizeMode="contain" />
            <Text
              style={[
                Styles.marginLeft4,
                Styles.fontSize12,
                Styles.lineHeight16,
                Styles.colorBlack,
                Styles.poppinsRegular,
                Styles.paddingTop6,
              ]}
            >
              {value}
            </Text>
          </View>
        ) : (
          <View style={[Styles.row, Styles.alignItemsCenter, Styles.paddingTop4]}>
            {/* {rupeeIcon == true && (
              
            )} */}
            <Text
              style={[
                Styles.fontSize16,
                Styles.lineHeight20,
                type == 1 ? Styles.colorSuccessGreen : Styles.colorBlack,
                Styles.poppinsSemiBold,
              ]}
            >
              <Text style={[Styles.interSemiBold]}>{rupeeIcon == true && '₹'}</Text>
              {value}
            </Text>
          </View>
        )}
      </View>
    );
  };

  //IN-LINE Component
  const InvestmentComponent: React.FC<{
    title: string;
    value: string;
    rupeeIcon: boolean;
    type: number;
  }> = ({ title, value, rupeeIcon, type }) => {
    return (
      <View style={[Styles.flexOne, Styles.row, Styles.alignItemsCenter]}>
        <Text
          style={[Styles.fontSize10, Styles.lineHeight12, Styles.colorBlack, Styles.poppinsMedium]}
        >
          {title}
        </Text>
        <View style={[Styles.row, Styles.alignItemsCenter, Styles.marginLeft4]}>
          {/* {rupeeIcon == true && (
            <Icon
              name={'rupee'}
              size={scaleHeight(9)}
              color={type == 1 ? COLORS.SUCCESS_GREEN : COLORS.BLACK}
            />
          )} */}
          <Text
            style={[
              Styles.fontSize12,
              Styles.lineHeight16,
              type == 1 ? Styles.colorSuccessGreen : Styles.colorBlack,
              Styles.poppinsSemiBold,
              Styles.paddingTop2,
            ]}
          >
            <Text style={[Styles.interSemiBold]}>{rupeeIcon == true && '₹'}</Text>
            {value}
          </Text>
        </View>
      </View>
    );
  };

  return (
    <SafeAreaView
      style={[Styles.flexOne, Styles.backgroundColorWhite]}
      forceInset={CONSTANTS.forceInset}
    >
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
        {/* status bar */}
        <Statusbar type={2} />

        {/* navigation bar */}
        <View style={[Styles.paddingTop12, Styles.paddingBottom4]}>
          <CustomNavBar navigationEnabled={true} type={1} />

          <LinearGradient
            colors={['#0F0F0F', '#572FA4']}
            start={{ x: 0.9, y: 0 }}
            end={{ x: 0.9, y: 0.9 }}
            style={[Styles.borderRadius16, Styles.flexOne]}
          >
            <View style={[Styles.flexOne, Styles.borderRadius16, Styles.overFlow]}>
              <ImageBackground
                source={Images.finger_print_banner}
                style={[Styles.flexOne, Styles.borderRadius16]}
                resizeMode="cover"
              >
                <View style={[Styles.paddingVertical16, Styles.paddingHorizontal12]}>
                  <View style={[Styles.row, Styles.alignItemsCenter]}>
                    <Image
                      source={Images.upgrade_icon}
                      style={[Styles.Height40, Styles.Width40, Styles.marginRight4]}
                    />
                    <Text
                      style={[
                        Styles.fontSize14,
                        Styles.lineHeight18,
                        Styles.poppinsSemiBold,
                        Styles.colorWhite,
                      ]}
                    >
                      High Growth Edge
                    </Text>
                  </View>

                  <View
                    style={[
                      Styles.backgroundColorWhite,
                      Styles.marginTop12,
                      Styles.paddingVertical8,
                      Styles.paddingHorizontal8,
                      Styles.borderRadius8,
                    ]}
                  >
                    <View style={[Styles.flexOne, Styles.flexThree, Styles.row]}>
                      <HighGrowthComponent
                        title="Risk"
                        image={Images.low}
                        is_image={true}
                        rupeeIcon={false}
                        value="Low"
                        wrapperStyle={Styles.alignItemsFlexStart}
                        type={1}
                      />
                      <HighGrowthComponent
                        title="3Y returns"
                        is_image={false}
                        rupeeIcon={false}
                        value="33.71%"
                        wrapperStyle={Styles.center}
                        type={1}
                      />
                      <HighGrowthComponent
                        title="Min. investment"
                        rupeeIcon={true}
                        is_image={false}
                        value="7,800"
                        wrapperStyle={Styles.alignItemsFlexEnd}
                        type={2}
                      />
                    </View>
                  </View>
                </View>
              </ImageBackground>
            </View>
          </LinearGradient>

          <LinearGradient
            colors={['#E5EFFF', '#F5F9FF']}
            start={{ x: 0.9, y: 0 }}
            end={{ x: 0.9, y: 0.9 }}
            style={[Styles.borderRadius16, Styles.marginTop12, Styles.flexOne]}
          >
            <View style={[Styles.paddingVertical12, Styles.paddingHorizontal12]}>
              <InvestmentComponent title="Over the past" value="3 years" type={2} />

              <InvestmentComponent
                title="Total investment of"
                rupeeIcon={true}
                value="10,900"
                type={2}
              />

              <InvestmentComponent
                title="Would have become"
                rupeeIcon={true}
                value="13,233.50"
                type={1}
              />
            </View>
          </LinearGradient>

          <View style={[Styles.paddingTop16]}>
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
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default GoalBasketDetail;
