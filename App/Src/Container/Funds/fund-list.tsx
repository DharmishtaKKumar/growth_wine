/* File : fund-list.tsx
 * Description :fund list screen
 * Author URI : https://evoqins.com
 * Integrations :NIL
 * Version : v1.1
 */
import React, { useEffect, useState } from 'react';
import { View, Text, TouchableOpacity, FlatList } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StackNavigationProp } from '@react-navigation/stack';
import { useNavigation } from '@react-navigation/native';

// manual import
import { COLORS, CONSTANTS, Styles } from '../../../Theme';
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
  const [pageNum, setPageNum] = useState<number>(1);
  const [footerLoader, setFooterLoader] = useState<boolean>(false);
  const [endReached, setEndReached] = useState<boolean>(false);
  // const [totalPage, setTotalPage] = useState<number>(1);

  useEffect(() => {
    _getFilters();
    _getFundList(1);
    setPageNum(1);
    setEndReached(false);
  }, []);

  // Function - handle Tabs
  const _handleTabs = (id: number) => {
    setPageNum(1);
    setSelectedTab(id);
    setScreenLoader(true);
    // find the tab name
    const selectedTabObj = TABS.find((tab) => tab.id === id);
    if (selectedTabObj) {
      if (selectedTabObj.name === 'All') {
        _getFundList(1, {}); // pass pageNum first
      } else {
        _getFundList(1, { scheme_category: selectedTabObj.name });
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
    setPageNum(1);
    setReturnsId(item.id);
    setReturns(item.label);
    setShowReturnsModal(false);
    setScreenLoader(true);
    _getFundList(
      1,
      {
        ...selectedFilters,
        scheme_category: selectedTab !== 1 ? TABS.find((t) => t.id === selectedTab)?.name : null,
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
    setPageNum(1);
    setSchemeName(value);
    setScreenLoader(true);
    _getFundList(
      1,
      {
        scheme_category:
          selectedTab !== 1 ? TABS.find((item) => item.id === selectedTab)?.name : null,
      },
      value,
    );
  };

  // Function - handle apply filter
  const _handleApplyFilter = (filters: any) => {
    setPageNum(1);
    setSelectedFilters(filters);
    setFilterModal(false);
    setScreenLoader(true);
    _getFundList(
      1,
      {
        ...filters,
        scheme_category: selectedTab !== 1 ? TABS.find((t) => t.id === selectedTab)?.name : null,
      },
      schemeName,
    );
  };

  // handling the pagination
  const _handlePagination = (page_num: number) => {
    if (footerLoader == false && endReached == false) {
      setFooterLoader(true);
      const currentCategory =
        selectedTab !== 1 ? TABS.find((t) => t.id === selectedTab)?.name : null;
      _getFundList(
        page_num,
        {
          ...selectedFilters,
          scheme_category: currentCategory,
        },
        schemeName,
        returns,
      );
      setPageNum(page_num);
    }
  };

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
  async function _getFundList(
    page_num: number,
    appliedFilters: any = {},
    name?: string,
    returnsOverride?: string,
  ) {
    const get = false;
    const api = 'scheme/list';
    const token = null;

    const defaultFilters = {
      sort_by: null,
      amc_id: null,
      risk: null,
      scheme_category: null,
      mf_collection: null,
      fund_option: null,
      rating: null,
    };

    const params = {
      page_num: page_num,
      scheme_name: name ?? schemeName,
      sort_by_returns: returnsOverride ?? returns,
      ...defaultFilters,
      ...appliedFilters,
    };

    try {
      const response = await Service(get, api, params, token);
      console.log(api, '==> params:', JSON.stringify(params));
      console.log(api, '==> response:', JSON.stringify(response), JSON.stringify(params));
      if (response.status_code == 200) {
        // setTotalPage(response.data.total_page);
        const data = response?.data;

        if (data?.total_items == 0) {
          setEndReached(true);
          setFundList([]);
        } else {
          if (page_num == 1) {
            setFundList([...data.funds]);
          } else if (page_num > data?.total_pages) {
            setEndReached(true);
          } else {
            setFundList([...fundList, ...data.funds]);
          }
        }
      } else if (response?.status_code == 400) {
        setEndReached(true);
        if (page_num == 1) {
          setFundList([]);
        }
      } else {
        setEndReached(true);
      }
      setScreenLoader(false);
      setFooterLoader(false);
    } catch (err) {
      console.log('Something went wrong while fetching data', err);
      setScreenLoader(false);
    }
  }

  return (
    <SafeAreaView
      style={[Styles.flexGrowOne, Styles.backgroundColorWhite]}
      forceInset={CONSTANTS.forceInset}
    >
      <Statusbar type={1} />

      {/* {screenLoader == true ? (
        <View style={[Styles.flexOne, Styles.center]}>
          <ScreenLoader type={2} />
        </View>
      ) : ( */}
      <View
        keyboardShouldPersistTaps={'always'}
        bounces={false}
        overScrollMode="never"
        style={[Styles.paddingHorizontal16, Styles.flexOne, Styles.paddingTop16]}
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
        <View style={Styles.Height48}>
          <SearchInput
            type={3}
            editable={true}
            autoFocus={false}
            onSort={_handleSort}
            onPressItem={_handleSearchScheme}
          />
        </View>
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
          <>
            <FlatList
              data={fundList}
              bounces={false}
              overScrollMode="never"
              keyboardShouldPersistTaps="always"
              showsVerticalScrollIndicator={false}
              keyExtractor={(item, index) => `key-${index}`}
              style={Styles.flexGrowOne}
              contentContainerStyle={[
                Styles.marginBottom16,
                Styles.marginTop8,
                Styles.flexGrowOne,
                Styles.paddingBottom32,
              ]}
              ListEmptyComponent={
                <View style={[Styles.FullHeight]}>
                  <EmptyList title="No data found" />
                </View>
              }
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
              onEndReachedThreshold={0.8}
              onEndReached={() => {
                _handlePagination(pageNum + 1);
              }}
              ListFooterComponent={() => {
                return (
                  <>
                    {footerLoader == true && (
                      <View style={[Styles.marginBottom24]}>
                        <ScreenLoader type={2} />
                      </View>
                    )}
                  </>
                );
              }}
            />
          </>
        )}
      </View>

      <FundFilterModal
        show={filterModal}
        data={filterData}
        onClose={() => setFilterModal(false)}
        onPress={(filters) => _handleApplyFilter(filters)}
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
