import { View, TouchableOpacity, Image, FlatList, ScrollView, ImageBackground } from 'react-native';
import React, { useEffect, useState } from 'react';
import Images from '../../../Assets/Images';
import { COLORS, Styles } from '../../../Theme';
import { HomeDashboardCard } from '../../Component/Cards';
// import Carousel from '../../Plugins/Carousel/out';
import { scaleWidth } from '../../../Helper/responsive';
import { Text } from 'react-native';
import { Tabs } from '../../Component/Tabs';
import LinearGradient from 'react-native-linear-gradient';
import Icon from '../../../Assets/icon';

// const CARD_DATA = [
//   {
//     id: 1,
//     image: Images.carousel_1,
//   },
//   {
//     id: 2,
//     image: Images.carousel_2,
//   },
// ];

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

const FUNDS = [
  {
    id: 1,
    image: Images.fund_1,
    fund_name: 'Aditya Birla Sun Life PSU Equity Fund',
    returns_percentage: '39.32%',
    returns_year: '3Y',
    fund_type: 'Equity',
  },
  {
    id: 2,
    image: Images.fund_2,
    fund_name: 'Parag Parikh Flexi Cap Fund Direct Growth',
    returns_percentage: '13.60%',
    returns_year: '3Y',
    fund_type: 'Debt',
  },
  {
    id: 1,
    image: Images.fund_1,
    fund_name: 'HDFC Flexi Cap Direct Plan Growth',
    returns_percentage: '23.40%',
    returns_year: '3Y',
    fund_type: 'Hybrid',
  },
];

const Test: React.FC = () => {
  const [xirrStatus, setXirrStatus] = useState<boolean>(true);
  // const [UIIndex, setUIIndex] = useState<number>(0);
  const [selectedTab, setSelectedTab] = useState<number>(1);
  const [data, setData] = useState<any>([FUNDS]);

  useEffect(() => {
    setData(FUNDS);
  }, []);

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
        ? FUNDS
        : FUNDS.filter((fund) => fund.fund_type === selectedTabName);
    setData(filteredFunds);
  }

  // Inline component - progress indicator
  // const ProgressIndicator = () => {
  //   return (
  //     <View style={[Styles.paddingHorizontal16, Styles.paddingVertical10, Styles.center]}>
  //       <View style={[Styles.row, Styles.alignItemsCenter]}>
  //         {CARD_DATA?.map((item, index) => (
  //           <View
  //             key={index}
  //             style={[
  //               index == UIIndex
  //                 ? [
  //                     Styles.Height4,
  //                     Styles.Width12,
  //                     Styles.borderRadius32,
  //                     Styles.backgroundColorBlack,
  //                   ]
  //                 : [Styles.HeightWidth4, Styles.borderRadius16, Styles.backgroundColorSmokeWhite],
  //               index != CARD_DATA?.length - 1 && [Styles.marginRight4],
  //             ]}
  //           />
  //         ))}
  //       </View>
  //     </View>
  //   );
  // };

  return (
    <View style={[Styles.flexGrowOne]}>
      <ScrollView>
        {/* Home Card */}
        <View style={[{ paddingTop: scaleWidth(20), paddingHorizontal: scaleWidth(16) }]}>
          <HomeDashboardCard
            currentValue="₹10.32 Cr"
            oneDayReturn="₹5,930.50"
            oneDayReturnPercentage="0.6%"
            investedAmount="₹9.80 Cr"
            returnAmount="₹5.10 L"
            returnPercentage="1.6%"
            xirrStatus={xirrStatus}
            onClick={_handleXirr}
          />
        </View>

        {/* Carousel */}
        {/* <View style={[Styles.paddingVertical10, Styles.marginVertical16]}>
        <Carousel
          autoplay
          autoplayTimeout={3000}
          loop
          index={0}
          showsPageIndicator={false}
          pageSize={scaleWidth(360)}
          onPageChanged={(index: number) => {
            setUIIndex(index);
          }}
        >
          {CARD_DATA.map((item) => (
            <View style={[Styles.center]}>
              <TouchableOpacity>
                <Image source={item.image} style={[Styles.Width360, Styles.Height128]} />
              </TouchableOpacity>
            </View>
          ))}
        </Carousel>
        {CARD_DATA?.length > 1 && <ProgressIndicator />}
      </View> */}

        <LinearGradient
          start={{ x: 0, y: 0 }}
          end={{ x: 0, y: 0.85 }}
          locations={[0.7, 1]}
          colors={['#0F0F0F', '#29164F']}
          style={[Styles.padding16, Styles.marginBottom16]}
        >
          <Text
            style={[
              Styles.poppinsMedium,
              Styles.fontSize14,
              Styles.lineHeight20,
              Styles.colorWhite,
              Styles.marginVertical4,
            ]}
          >
            Invest in Funds
          </Text>
          <View style={[Styles.marginVertical16]}>
            <Tabs data={TAB_DATA} selectedId={selectedTab} onSelect={_handleTab} />
          </View>
          <FlatList
            data={data ?? []}
            bounces={false}
            overScrollMode="never"
            keyboardShouldPersistTaps="always"
            showsVerticalScrollIndicator={false}
            keyExtractor={(item, index) => `key-${index}`}
            contentContainerStyle={[Styles.marginVertical16]}
            renderItem={({ item, index }) => {
              const isLastItem = index === FUNDS.length - 1;
              return (
                <View>
                  <View style={[Styles.rowSpace, Styles.alignItemsFlexStart]}>
                    <View style={[Styles.row]}>
                      <Image
                        source={item.image}
                        style={[Styles.HeightWidth40, Styles.marginRight8]}
                      />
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
                          {item.fund_name}
                        </Text>
                        <Text
                          style={[
                            Styles.poppinsMedium,
                            Styles.fontSize14,
                            Styles.lineHeight16,
                            Styles.colorGreen,
                          ]}
                        >
                          {item.returns_percentage}{' '}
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
                      {item.fund_type}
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
                </View>
              );
            }}
          />
          <TouchableOpacity
            activeOpacity={0.8}
            style={[Styles.center, Styles.Width47, Styles.alignSelfCenter]}
          >
            <Text
              style={[
                Styles.poppinsMedium,
                Styles.fontSize12,
                Styles.lineHeight24,
                Styles.colorWhite,
                { textDecorationLine: 'underline' },
              ]}
            >
              View all
            </Text>
          </TouchableOpacity>
        </LinearGradient>

        <View style={[Styles.marginHorizontal16, Styles.marginBottom20]}>
          <LinearGradient
            start={{ x: 0, y: 0 }}
            end={{ x: 0, y: 1 }}
            locations={[0, 0.45, 0.55, 1]}
            colors={['#000000', '#3A3A38', '#3A3A38', '#000000']}
            style={[Styles.borderRadius16]}
          >
            <View
              style={[
                Styles.paddingHorizontal16,
                Styles.paddingTop16,
                Styles.center,
                Styles.marginTop16,
              ]}
            >
              <Text
                style={[
                  Styles.poppinsMedium,
                  Styles.fontSize14,
                  Styles.lineHeight20,
                  Styles.colorWhite,
                ]}
              >
                Let Experts Decode Your Portfolio
              </Text>
              <Text
                style={[
                  Styles.poppinsRegular,
                  Styles.fontSize12,
                  Styles.lineHeight16,
                  Styles.colorWhite,
                  Styles.marginVertical6,
                  Styles.textAlignCenter,
                ]}
              >
                Import your external investments for an expert review & smarter alignment.
              </Text>
              <TouchableOpacity
                activeOpacity={0.8}
                style={[
                  Styles.center,
                  Styles.borderRadius36,
                  Styles.backgroundPrimaryColor,
                  Styles.Height32,
                  Styles.paddingHorizontal12,
                  Styles.paddingVertical4,
                  Styles.marginTop8,
                ]}
              >
                <Text
                  style={[
                    Styles.poppinsMedium,
                    Styles.fontSize12,
                    Styles.lineHeight24,
                    Styles.colorWhite,
                  ]}
                >
                  Import Now
                </Text>
              </TouchableOpacity>
            </View>
            <View style={[Styles.center]}>
              <Image
                source={Images.rupee_gold}
                style={[Styles.Width360, Styles.Height168]}
                resizeMode="contain"
              />
            </View>
          </LinearGradient>
        </View>

        <ImageBackground
          source={Images.finger_print_light}
          style={[
            Styles.FullWidth,
            Styles.Height144,
            Styles.backgroundColorPowderBlue,
            Styles.paddingHorizontal16,
            Styles.paddingTop12,
            Styles.center,
          ]}
        >
          <View style={[Styles.marginBottom8]}>
            <Image
              source={Images.logo_text_2}
              style={[Styles.Width100, Styles.Height28, Styles.resizeModeContain]}
            />
          </View>
          <Text
            style={[
              Styles.poppinsSemiBold,
              Styles.fontSize20,
              Styles.lineHeight28,
              Styles.colorLightLavender,
            ]}
          >
            Own your financial future
          </Text>
          <View
            style={[
              Styles.marginTop8,
              Styles.rowCenter,
              Styles.backgroundColorWhite,
              Styles.paddingHorizontal8,
              Styles.paddingVertical4,
              Styles.borderRadius56,
              Styles.marginBottom32,
            ]}
          >
            <View style={[Styles.rowCenter, Styles.marginRight12]}>
              <Icon name="verified" size={scaleWidth(16)} color={COLORS.GREEN} />
              <Text
                style={[
                  Styles.poppinsRegular,
                  Styles.fontSize12,
                  Styles.lineHeight16,
                  Styles.colorBlack,
                  Styles.marginLeft2,
                ]}
              >
                ARN-19902
              </Text>
            </View>
            <View style={[Styles.rowCenter]}>
              <Icon name="rupee-icon" size={scaleWidth(16)} color={COLORS.PRIMARY} />
              <Text
                style={[
                  Styles.poppinsRegular,
                  Styles.fontSize12,
                  Styles.lineHeight16,
                  Styles.colorBlack,
                  Styles.marginLeft2,
                ]}
              >
                AUM: 13.2 Cr
              </Text>
            </View>
          </View>
        </ImageBackground>
      </ScrollView>
    </View>
  );
};

export default Test;
