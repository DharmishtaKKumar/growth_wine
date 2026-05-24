/*
 *   File : goal-basket-detail.jsx
 *   Author URI : https://evoqins.com
 *   Description : goal investment detail screen
 *   Integrations : react-native-toast-message
 *   Version : v1.1
 */

import React, { useState, useRef, useEffect } from 'react';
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
import { Statusbar } from '../../Component/Statusbar';
import { RouteProp } from '@react-navigation/native';
import { Service } from '../../../Service';
import { ScreenLoader } from '../../Component/Others';

// Define the parameter types for each screen in the stack
type GoalBasketDetailParamList = RouteProp<any, any>;

// Define the type for component props
type GoalBasketDetailProps = {
  route: GoalBasketDetailParamList;
};

const GoalBasketDetail: React.FC<GoalBasketDetailProps> = (props: GoalBasketDetailProps) => {
  // useRef variable
  const scrollRef = useRef<ScrollView>(null);

  //useState variables
  const [activeSections, setActiveSections] = useState<any>([]);
  // const [basketId, setBasketId] = useState<number>(props?.route?.params?.basket_id);
  const [screenLoader, setScreenLoader] = useState<boolean>(true);
  const [data, setData] = useState<any>({});

  useEffect(() => {
    _getGoalBasketDetail(props?.route?.params?.basket_id);
  }, [props?.route?.params?.basket_id]);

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
                { backgroundColor: content?.color },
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
              {content?.label}
            </Text>
            <Text
              style={[
                Styles.poppinsMedium,
                Styles.fontSize14,
                Styles.lineHeight16,
                Styles.colorBlack,
              ]}
            >
              ({content?.value}%)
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
          data={content?.funds}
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
                    source={{ uri: item?.fund_image }}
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
                      Styles.colorTextBlack,
                      Styles.flexWrap,
                      Styles.flexOne,
                    ]}
                  >
                    {item?.name}
                  </Text>
                </View>
                <Text
                  style={[
                    Styles.poppinsSemiBold,
                    Styles.fontSize12,
                    Styles.lineHeight16,
                    Styles.colorTextBlack,
                  ]}
                >
                  {item?.amount ? item?.amount : `${item?.fund_allocation}%`}
                </Text>
              </View>
            );
          }}
        />
      </View>
    );
  };

  // API Function - get basket details
  async function _getGoalBasketDetail(id: number) {
    const get = false;
    const api = 'goal/goal-basket-detail';
    const token = null;
    const params = {
      basket_id: id,
    };
    try {
      const response = await Service(get, api, params, token);
      console.log(api, '==>', JSON.stringify(response), 'params ==>', JSON.stringify(params));
      if (response.status_code == 200) {
        setData(response?.data);
      } else {
        setData({});
      }
      setScreenLoader(false);
    } catch (err) {
      console.log('Something went wrong', err);
      setScreenLoader(false);
    }
  }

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
          <View style={[Styles.row, Styles.alignItemsCenter, Styles.flexOne]}>
            <Image
              source={{ uri: image }}
              style={[Styles.Height20, Styles.Width37]}
              resizeMode="contain"
            />
            <Text
              style={[
                Styles.marginLeft4,
                Styles.fontSize12,
                Styles.lineHeight16,
                Styles.colorBlack,
                Styles.poppinsRegular,
                Styles.paddingTop6,
                Styles.flexShrink,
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
      <View style={[Styles.flexOne, Styles.rowCenter]}>
        <Text
          style={[Styles.fontSize10, Styles.lineHeight12, Styles.colorBlack, Styles.poppinsMedium]}
        >
          {title}
        </Text>
        <View style={[Styles.rowCenter, Styles.marginLeft4]}>
          <Text
            style={[
              Styles.fontSize12,
              Styles.lineHeight16,
              type == 1 ? Styles.colorSuccessGreen : Styles.colorBlack,
              Styles.poppinsSemiBold,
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
      {/* status bar */}
      <Statusbar type={1} />
      {screenLoader == true ? (
        <View>
          <ScreenLoader type={2} />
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
            Styles.paddingHorizontal16,
            Styles.paddingBottom50,
          ]}
        >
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
                        source={{ uri: data?.admin_configured?.image }}
                        style={[
                          Styles.Height40,
                          Styles.Width40,
                          Styles.borderRadius106,
                          Styles.marginRight4,
                        ]}
                      />
                      <Text
                        style={[
                          Styles.fontSize14,
                          Styles.lineHeight18,
                          Styles.poppinsSemiBold,
                          Styles.colorWhite,
                        ]}
                      >
                        {data?.admin_configured?.name}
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
                          image={data?.admin_configured?.risk_image}
                          is_image={true}
                          rupeeIcon={false}
                          value={data?.admin_configured?.risk}
                          wrapperStyle={Styles.alignItemsFlexStart}
                          type={1}
                        />
                        <HighGrowthComponent
                          title={`${data?.admin_configured?.return_year} returns`}
                          is_image={false}
                          rupeeIcon={false}
                          value={`${data?.admin_configured?.return_percentage}%`}
                          wrapperStyle={Styles.center}
                          type={1}
                        />
                        <HighGrowthComponent
                          title="Min. investment"
                          rupeeIcon={true}
                          is_image={false}
                          value={_formatToRupees(data?.admin_configured?.min_investment)}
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
                <InvestmentComponent
                  title="Over the past"
                  value={data?.calculated?.period}
                  type={2}
                />

                <InvestmentComponent
                  title="Total investment of"
                  rupeeIcon={true}
                  value={_formatToRupees(data?.calculated?.investment_value)}
                  type={2}
                />

                <InvestmentComponent
                  title="Would have become"
                  rupeeIcon={true}
                  value={_formatToRupees(data?.calculated?.current_value)}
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
                {data?.basket_composition?.map((item, index) => {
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
                sections={data?.basket_composition}
                initialNumToRender={10}
                touchableProps={{ activeOpacity: 0.8 }}
                renderHeader={_renderHeader}
                renderContent={_renderContent}
              />
            </View>
          </View>
        </ScrollView>
      )}
    </SafeAreaView>
  );
};

export default GoalBasketDetail;
