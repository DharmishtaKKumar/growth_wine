import React, { useState } from 'react';
import { View, Text, TouchableOpacity, FlatList } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { COLORS, Styles } from '../../../Theme';
import { Statusbar } from '../../Component/StatusBar';
import Images from '../../../Assets/Images';
import { ScrollView } from 'react-native';
import { CustomNavBar } from '../../Component/Header';
import { Tabs } from '../../Component/Tabs';
import Icon from '../../../Assets/icon';
import { scaleWidth } from '../../../Helper/responsive';
import { FundCard } from '../../Component/Cards';
import { FundFilterModal } from '../../Component/Modal';

const TABS = [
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

const FUND_LIST = [
  {
    id: 1,
    name: 'Aditya Birla Sun Life PSU Equity Fund',
    image: Images.fund_1,
    returns_percentage: '36.44%',
    min_sip: '₹500',
    rating: '5',
    recommended: true,
    properties: [
      {
        id: 1,
        name: 'Equity',
      },
      {
        id: 2,
        name: 'Small cap',
      },
      {
        id: 3,
        name: 'Aggressive',
      },
    ],
  },
  {
    id: 2,
    name: 'HDFC Flexi Cap Direct Plan Growth',
    image: Images.fund_3,
    returns_percentage: '30.33%',
    min_sip: '₹500',
    rating: '5',
    recommended: false,
    properties: [
      {
        id: 1,
        name: 'Equity',
      },
      {
        id: 2,
        name: 'Flexi cap',
      },
      {
        id: 3,
        name: 'Moderate',
      },
    ],
  },
  {
    id: 3,
    name: 'Franklin India Opportunities Direct Fund Grow',
    image: Images.fund_3,
    returns_percentage: '30.33%',
    min_sip: '₹500',
    rating: '5',
    recommended: false,
    properties: [
      {
        id: 1,
        name: 'Equity',
      },
      {
        id: 2,
        name: 'Flexi cap',
      },
      {
        id: 3,
        name: 'Balanced',
      },
    ],
  },
  {
    id: 4,
    name: 'Parag Parikh Flexi Cap Fund Direct Growth',
    image: Images.fund_2,
    returns_percentage: '36.89%',
    min_sip: '₹500',
    rating: '5',
    recommended: false,
    properties: [
      {
        id: 1,
        name: 'Equity',
      },
      {
        id: 2,
        name: 'Flexi cap',
      },
      {
        id: 3,
        name: 'Balanced',
      },
    ],
  },
];

const FundList: React.FC = () => {
  // useState variables
  const [selectedTab, setSelectedTab] = useState<number>(1);
  const [filterModal, setFilterModal] = useState<boolean>(false);

  // Function - handle Tabs
  const _handleTabs = (id: number) => {
    setSelectedTab(id);
  };

  // Function - handle sort
  const _handleSort = () => {
    setFilterModal(true);
  };
  // Function - handle view detail
  const _handleViewDetail = () => {};

  return (
    <SafeAreaView style={[Styles.flexGrowOne, Styles.backgroundColorWhite]} edges={['top']}>
      <Statusbar type={1} />
      <ScrollView
        keyboardShouldPersistTaps={'always'}
        bounces={false}
        overScrollMode="never"
        style={[Styles.paddingHorizontal16, Styles.paddingTop16]}
        showsVerticalScrollIndicator={false}
      >
        <CustomNavBar type={1} navigationEnabled={true} title="Explore Funds" />

        <TouchableOpacity
          activeOpacity={0.8}
          style={[
            Styles.Height40,
            Styles.justifyCenter,
            Styles.paddingHorizontal12,
            Styles.paddingVertical10,
            Styles.borderRadius8,
            Styles.borderWidth1,
            Styles.borderColorLightishGrey,
          ]}
        >
          <View style={[Styles.rowSpaceCenter]}>
            <View style={[Styles.rowCenter]}>
              <Icon
                name="search"
                size={scaleWidth(14)}
                color={COLORS.PURE_BLACK}
                style={[Styles.padding4, Styles.marginRight8]}
              />
              <Text
                style={[
                  Styles.poppinsRegular,
                  Styles.fontSize14,
                  Styles.lineHeight16,
                  Styles.colorPlaceHolder,
                ]}
              >
                Search funds
              </Text>
            </View>
            <TouchableOpacity
              activeOpacity={0.8}
              hitSlop={{ right: 20, left: 20, bottom: 20, top: 20 }}
              style={[Styles.padding4]}
              onPress={_handleSort}
            >
              <Icon name="sort" size={scaleWidth(16)} color={COLORS.PURE_BLACK} />
            </TouchableOpacity>
          </View>
        </TouchableOpacity>

        <View style={[Styles.marginVertical16, Styles.marginTop20]}>
          <Tabs type={1} data={TABS} selectedId={selectedTab} onSelect={_handleTabs} />
        </View>
        <View style={[Styles.alignItemsFlexEnd]}>
          <TouchableOpacity activeOpacity={0.8} style={[Styles.rowCenter]}>
            <Icon
              name="up-down-arrow"
              size={scaleWidth(12)}
              color={COLORS.LAVENDER}
              style={[Styles.marginRight4]}
            />
            <Text
              style={[
                Styles.poppinsRegular,
                Styles.fontSize10,
                Styles.lineHeight16,
                Styles.colorTextGrey,
              ]}
            >
              3Y returns
            </Text>
          </TouchableOpacity>
        </View>
        <View style={[]}>
          <FlatList
            data={FUND_LIST}
            bounces={false}
            overScrollMode="never"
            keyboardShouldPersistTaps="always"
            showsVerticalScrollIndicator={false}
            keyExtractor={(item, index) => `key-${index}`}
            contentContainerStyle={[Styles.marginVertical16]}
            renderItem={({ item }) => {
              return (
                <View>
                  <FundCard data={item} onPress={_handleViewDetail} />
                </View>
              );
            }}
          />
        </View>
      </ScrollView>
      <FundFilterModal
        show={filterModal}
        onClose={() => setFilterModal(false)}
        onPress={() => setFilterModal(false)}
      />
    </SafeAreaView>
  );
};

export default FundList;
