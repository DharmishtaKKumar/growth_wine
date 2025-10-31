/* File : fund-list.tsx
 * Description :fund list screen
 * Author URI : https://evoqins.com
 * Integrations :NIL
 * Version : v1.1
 */
import React, { useEffect, useState } from 'react';
import { View, Text, TouchableOpacity, FlatList, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StackNavigationProp } from '@react-navigation/stack';
import { useNavigation } from '@react-navigation/native';

// manual import
import { COLORS, Styles } from '../../../Theme';
import { Statusbar } from '../../Component/Statusbar';
import { CustomNavBar } from '../../Component/Header';
import { Tabs } from '../../Component/Tabs';
import Icon from '../../../Assets/icon';
import { scaleWidth } from '../../../Helper/responsive';
import { FundCard } from '../../Component/Cards';
import { DropDownModal, FundFilterModal } from '../../Component/Modal';
import { Service } from '../../../Service';
import { EmptyList, ScreenLoader } from '../../Component/Others';
import { SearchInput } from '../../Component/FormElements';

// define types
type RootStackParamList = {
  'fund-detail': { id: number };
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

const RETURNS = [
  {
    id: 1,
    label: '1Y',
  },
  {
    id: 2,
    label: '3Y',
  },
  {
    id: 3,
    label: '5Y',
  },
];

// const FUND_LIST = [
//   {
//     id: 1,
//     name: 'Aditya Birla Sun Life PSU Equity Fund',
//     image: Images.fund_1,
//     returns_percentage: '36.44%',
//     min_sip: '500',
//     rating: '5',
//     recommended: true,
//     properties: [
//       {
//         id: 1,
//         name: 'Equity',
//       },
//       {
//         id: 2,
//         name: 'Small cap',
//       },
//       {
//         id: 3,
//         name: 'Aggressive',
//       },
//     ],
//   },
//   {
//     id: 2,
//     name: 'HDFC Flexi Cap Direct Plan Growth',
//     image: Images.fund_3,
//     returns_percentage: '30.33%',
//     min_sip: '500',
//     rating: '5',
//     recommended: false,
//     properties: [
//       {
//         id: 1,
//         name: 'Equity',
//       },
//       {
//         id: 2,
//         name: 'Flexi cap',
//       },
//       {
//         id: 3,
//         name: 'Moderate',
//       },
//     ],
//   },
//   {
//     id: 3,
//     name: 'Franklin India Opportunities Direct Fund Grow',
//     image: Images.fund_3,
//     returns_percentage: '30.33%',
//     min_sip: '500',
//     rating: '5',
//     recommended: false,
//     properties: [
//       {
//         id: 1,
//         name: 'Equity',
//       },
//       {
//         id: 2,
//         name: 'Flexi cap',
//       },
//       {
//         id: 3,
//         name: 'Balanced',
//       },
//     ],
//   },
//   {
//     id: 4,
//     name: 'Parag Parikh Flexi Cap Fund Direct Growth',
//     image: Images.fund_2,
//     returns_percentage: '36.89%',
//     min_sip: '500',
//     rating: '5',
//     recommended: false,
//     properties: [
//       {
//         id: 1,
//         name: 'Equity',
//       },
//       {
//         id: 2,
//         name: 'Flexi cap',
//       },
//       {
//         id: 3,
//         name: 'Balanced',
//       },
//     ],
//   },
// ];

// const FILTER_DATA = [
//   {
//     id: 1,
//     name: 'AMC',
//     filterType: 'checkbox',
//     filters: [
//       { id: 1, name: 'Axis Mutual fund' },
//       { id: 2, name: 'Bajaj Finserv Mutual Fund' },
//       { id: 3, name: 'Baroda Mutual Fund' },
//       { id: 4, name: 'HDFC Mutual Fund' },
//       { id: 5, name: 'Bank of India Mutual Fund' },
//       { id: 6, name: 'Axis Mutual fund' },
//       { id: 7, name: 'Bajaj Finserv Mutual Fund' },
//       { id: 8, name: 'Baroda Mutual Fund' },
//       { id: 9, name: 'HDFC Mutual Fund' },
//       { id: 10, name: 'Bank of India Mutual Fund' },
//       { id: 11, name: 'Axis Mutual fund' },
//       { id: 12, name: 'Bajaj Finserv Mutual Fund' },
//       { id: 13, name: 'Baroda Mutual Fund' },
//       { id: 14, name: 'HDFC Mutual Fund' },
//       { id: 15, name: 'Bank of India Mutual Fund' },
//     ],
//   },
//   {
//     id: 2,
//     name: 'Sub category',
//     filterType: 'radio',
//     filters: [
//       { id: 1, name: 'Index funds' },
//       { id: 2, name: 'Large cap' },
//       { id: 3, name: 'Mid cap' },
//       { id: 4, name: 'Small cap' },
//       { id: 5, name: 'Flexi cap' },
//     ],
//   },
//   {
//     id: 3,
//     name: 'Risk',
//     filterType: 'radio',
//     filters: [
//       { id: 1, name: 'Low' },
//       { id: 2, name: 'Balanced' },
//       { id: 3, name: 'Moderate' },
//       { id: 4, name: 'Aggressive' },
//       { id: 5, name: 'Very Aggressive' },
//     ],
//   },
//   {
//     id: 4,
//     name: 'Sort by',
//     filterType: 'radio',
//     filters: [
//       { id: 1, name: 'Popularity' },
//       { id: 2, name: 'Ratings - Low to High' },
//       { id: 3, name: '3Y Returns - High to Low' },
//       { id: 4, name: '3Y Returns - Low to High' },
//     ],
//   },
//   {
//     id: 5,
//     name: 'Ratings',
//     filterType: 'radio',
//     filters: [
//       { id: 1, name: '4' },
//       { id: 2, name: '4' },
//       { id: 3, name: '3' },
//       { id: 4, name: '2' },
//       { id: 5, name: '1' },
//     ],
//   },
// ];

const FundList: React.FC = () => {
  const navigation = useNavigation<NavigationType>();
  // useState variables
  const [selectedTab, setSelectedTab] = useState<number>(1);
  const [filterData, setFilterData] = useState<any>([]);
  const [filterModal, setFilterModal] = useState<boolean>(false);
  const [fundList, setFundList] = useState<any>([]);
  const [screenLoader, setScreenLoader] = useState<boolean>(true);
  const [showReturnsModal, setShowReturnsModal] = useState<boolean>(false);
  const [returns, setReturns] = useState<string>(RETURNS[0]?.label);
  const [returnsId, setReturnsId] = useState<number | null>(RETURNS[0].id);
  const [schemeName, setSchemeName] = useState<string | null>(null);
  const [selectedFilters, setSelectedFilters] = useState<any>({});
  // const [pageNum, setPageNum] = useState<number>(1);
  // const [footerLoader, setFooterLoader] = useState<boolean>(false);
  // const [endReached, setEndReached] = useState<boolean>(false);
  // const [totalPage, setTotalPage] = useState<number>(1);

  useEffect(() => {
    _getFilters();
    _getFundList();
  }, []);

  // Function - handle Tabs
  // Function - handle Tabs
  const _handleTabs = (id: number) => {
    setSelectedTab(id);
    setScreenLoader(true);
    // find the tab name
    const selectedTabObj = TABS.find((tab) => tab.id === id);
    if (selectedTabObj) {
      if (selectedTabObj.name === 'All') {
        _getFundList();
      } else {
        _getFundList({ sub_category: selectedTabObj.name });
      }
    }
  };

  // Function - handle sort
  const _handleSort = () => {
    setFilterModal(true);
  };
  // Function - handle view detail
  const _handleViewDetail = (id: number) => {
    navigation.navigate('fund-detail', { id: id });
    console.log('id ======>', id);
  };

  // Function - handle select returns
  const _handleSelectItem = (item: any) => {
    setReturnsId(item.id);
    setReturns(item.label);
    setShowReturnsModal(false);
    setScreenLoader(true);
    _getFundList(
      {
        ...selectedFilters,
        sub_category: selectedTab !== 1 ? TABS.find((t) => t.id === selectedTab)?.name : null,
      },
      schemeName,
      item.label, // selected returns
    );
  };

  // Function - handle close
  const _handleClose = () => {
    setShowReturnsModal(false);
  };

  // Function - search scheme
  const _handleSearchScheme = (value: string) => {
    console.log('entered scheme name:::', value);
    setSchemeName(value);
    setScreenLoader(true);
    _getFundList(
      {
        sub_category: selectedTab !== 1 ? TABS.find((item) => item.id === selectedTab)?.name : null,
      },
      value,
    );
  };

  // API - get fund filters
  // async function _getFilters() {
  //   const get = true;
  //   const api = 'mf/filters';
  //   const token = null;
  //   const params = null;
  //   try {
  //     const response = await Service(get, api, params, token);
  //     console.log(api, '==>', JSON.stringify(response));

  //     const RADIO_TYPE = ['sort_by', 'asset_categories', 'collections', 'fund_options', 'rating'];

  //     const result = Object.keys(response?.data).map((key, index) => {
  //       const value = response?.data[key];

  //       const filterType = RADIO_TYPE.includes(key.toLowerCase()) ? 'radio' : 'checkbox';

  //       const formattedName = key
  //         .replace(/_/g, ' ')
  //         .replace(/\w\S*/g, (word) => word.charAt(0).toUpperCase() + word.substr(1).toLowerCase());

  //       return {
  //         id: index + 1,
  //         name: formattedName,
  //         filterType,
  //         filters: Array.isArray(value)
  //           ? value.map((item: any) => ({
  //               label: item?.label ?? item,
  //               value: item?.value ?? item,
  //             }))
  //           : [
  //               {
  //                 label: value?.label ?? value?.toString() ?? formattedName,
  //                 value: value?.value ?? value,
  //               },
  //             ],
  //       };
  //     });

  //     if (response.status_code === 200) {
  //       console.log('formatted filters::::', JSON.stringify(result));
  //       setFilterData(result);
  //     } else {
  //       setFilterData([]);
  //     }
  //   } catch (err) {
  //     console.log('Something went wrong while fetching data', err);
  //   }
  // }
  async function _getFilters() {
    const get = true;
    const api = 'scheme/filters';
    const token = null;
    const params = null;
    try {
      const response = await Service(get, api, params, token);
      console.log(api, '==>', JSON.stringify(response));

      if (response?.status_code === 200) {
        // console.log('formatted filters::::', JSON.stringify(re));
        setFilterData(response?.data);
      } else {
        setFilterData([]);
      }
    } catch (err) {
      console.log('Something went wrong while fetching data', err);
    }
  }

  // API Function - get fund list
  async function _getFundList(appliedFilters: any = {}, name?: string, returnsOverride?: string) {
    const get = false;
    const api = 'scheme/list';
    const token = null;

    const defaultFilters = {
      sort_by: null,
      amc: null,
      risk: null,
      sub_category: null,
      mf_collection: null,
      fund_option: null,
      rating: null,
    };

    const params = {
      page_num: 1,
      scheme_name: name ?? schemeName,
      sort_by_returns: returnsOverride ?? returns,
      ...defaultFilters,
      ...appliedFilters,
    };

    try {
      const response = await Service(get, api, params, token);
      console.log(api, '==> params:', JSON.stringify(params));
      console.log(api, '==> response:', JSON.stringify(response), JSON.stringify(params));

      if (response?.status_code === 200) {
        setFundList(response?.data?.funds);
      } else {
        setFundList([]);
      }
      setScreenLoader(false);
    } catch (err) {
      console.log('Something went wrong while fetching data', err);
      setScreenLoader(false);
    }
  }

  return (
    <SafeAreaView style={[Styles.flexGrowOne, Styles.backgroundColorWhite]} edges={['top']}>
      <Statusbar type={1} />

      {/* {screenLoader == true ? (
        <View style={[Styles.flexOne, Styles.center]}>
          <ScreenLoader type={2} />
        </View>
      ) : ( */}
      <ScrollView
        keyboardShouldPersistTaps={'always'}
        bounces={false}
        overScrollMode="never"
        style={[Styles.paddingHorizontal16, Styles.paddingTop16]}
        showsVerticalScrollIndicator={false}
      >
        <CustomNavBar type={1} navigationEnabled={true} title="Explore Funds" />
        {/* <TouchableOpacity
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
            </TouchableOpacity> */}
        <SearchInput
          type={3}
          editable={true}
          autoFocus={false}
          onSort={_handleSort}
          onPressItem={_handleSearchScheme}
        />
        <View style={[Styles.marginVertical16, Styles.marginTop20]}>
          <Tabs type={1} data={TABS} selectedId={selectedTab} onSelect={_handleTabs} />
        </View>

        <View style={[Styles.alignItemsFlexEnd]}>
          <TouchableOpacity
            activeOpacity={0.8}
            style={[Styles.rowCenter]}
            onPress={() => setShowReturnsModal(true)}
          >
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
              {returns} returns
            </Text>
          </TouchableOpacity>
        </View>
        {screenLoader == true ? (
          <View style={[Styles.flexOne, Styles.center]}>
            <ScreenLoader type={2} />
          </View>
        ) : (
          <View style={[]}>
            {fundList?.length > 0 ? (
              <FlatList
                data={fundList}
                bounces={false}
                overScrollMode="never"
                keyboardShouldPersistTaps="always"
                showsVerticalScrollIndicator={false}
                keyExtractor={(item, index) => `key-${index}`}
                contentContainerStyle={[Styles.marginVertical16]}
                renderItem={({ item }) => {
                  return (
                    <View>
                      <FundCard
                        data={item}
                        returns={returns}
                        onPress={() => _handleViewDetail(item?.mf_id)}
                      />
                    </View>
                  );
                }}
              />
            ) : (
              <View style={[Styles.FullHeight]}>
                <EmptyList title="No data found" />
              </View>
            )}
          </View>
        )}
      </ScrollView>

      <FundFilterModal
        show={filterModal}
        data={filterData}
        onClose={() => setFilterModal(false)}
        onPress={(filters) => {
          setSelectedFilters(filters);
          setFilterModal(false);
          setScreenLoader(true);
          _getFundList(
            {
              ...filters,
              sub_category: selectedTab !== 1 ? TABS.find((t) => t.id === selectedTab)?.name : null,
            },
            schemeName,
          );
        }}
      />

      {showReturnsModal == true && (
        <DropDownModal
          show={showReturnsModal}
          id={1}
          label="Select returns year"
          data={RETURNS}
          type={2}
          selectedId={returnsId}
          searchInput={false}
          loader={false}
          onSelection={_handleSelectItem}
          onClose={_handleClose}
        />
      )}
    </SafeAreaView>
  );
};

export default FundList;
