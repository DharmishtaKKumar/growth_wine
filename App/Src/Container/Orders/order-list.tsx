/*
 *   File : order-list.tsx
 *   Author URI : https://evoqins.com
 *   Description : order list screen
 *   Integrations : nil
 *   Version : v1.1
 */
import React, { useEffect, useState } from 'react';
import { View, TouchableOpacity, FlatList } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useIsFocused, useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';

// manual imports
import { COLORS, CONSTANTS, Styles } from '../../../Theme';
import { CustomNavBar } from '../../Component/Header';
import { _formatToRupees } from '../../../Helper/converter';
import { OrderInfoCard } from '../../Component/Cards';
import { OrderFilter } from '../../Component/Modal';
import Icon from '../../../Assets/icon';
import { scaleWidth } from '../../../Helper/responsive';
import { Statusbar } from '../../Component/Statusbar';
import { Tabs } from '../../Component/Tabs';
import { Service } from '../../../Service';
import { EmptyList, ScreenLoader } from '../../Component/Others';
import { useSelector } from 'react-redux';

const FILTER_LIST = [
  {
    id: 1,
    name: 'All',
    title: '',
  },
  {
    id: 2,
    name: 'Goals',
    title: 'Goal',
  },
  {
    id: 3,
    name: 'Vines',
    title: 'Basket',
  },
  {
    id: 4,
    name: 'Funds',
    title: 'Fund',
  },
];

type RootStackParamList = {
  'order-detail': { id: number };
};

// define navigation type
type NavigationType = StackNavigationProp<RootStackParamList>;

const OrderList: React.FC = () => {
  // useNavigation variable
  const navigation = useNavigation<NavigationType>();

  // useSelector variable
  const ORDER_FILTERS = useSelector((state: any) => state.Reducer.ORDER_FILTERS);

  const defaultFilter = {
    date_range: null,
    order_status: null,
    order_type: null,
  };

  const isFocused = useIsFocused();

  // useState variables
  const [selectedTab, setSelectedTab] = useState<number>(1);
  const [orderList, setOrderList] = useState<any>([]);
  const [filteredOrderList, setFilteredOrderList] = useState<any>([]);
  const [filterModal, setFilterModal] = useState<boolean>(false);
  const [screenLoader, setScreenLoader] = useState<boolean>(true);
  const [appliedFilter, setAppliedFilter] = useState<any>(defaultFilter);
  const [pageNum, setPageNum] = useState<number>(1);
  const [footerLoader, setFooterLoader] = useState<boolean>(false);
  const [endReached, setEndReached] = useState<boolean>(false);

  useEffect(() => {
    _getOrderList(1, appliedFilter);
    setPageNum(1);
    setEndReached(false);
    console.log('ORDER_FILTERS:::::', JSON.stringify(ORDER_FILTERS));
  }, [ORDER_FILTERS, isFocused]);

  useEffect(() => {
    const selectedFilter = FILTER_LIST.find((item) => item?.id === selectedTab);

    if (!selectedFilter) return;

    if (selectedFilter?.name === 'All') {
      setFilteredOrderList(orderList);
    } else {
      const filtered = orderList?.filter(
        (item: any) => item?.investment_type_text === selectedFilter?.title,
      );
      setFilteredOrderList(filtered);
    }
  }, [selectedTab, orderList]);

  //Function to select the filter
  const _handleFilterOption = (id: number) => {
    setSelectedTab(id);
  };

  // Function - handle sort
  const _handleSort = () => {
    setFilterModal(true);
  };

  // handling the pagination
  const _handlePagination = (page_num: number) => {
    if (footerLoader == false && endReached == false) {
      setFooterLoader(true);
      _getOrderList(page_num, appliedFilter);
      setPageNum(page_num);
    }
  };

  // Function - handle order details
  const _handleOrderDetail = (id: any) => {
    navigation.navigate('order-detail', { id: id });
  };

  // Function - handleApplyFilter
  const _handleApplyFilter = (filterData: any) => {
    setAppliedFilter(filterData);
    setFilterModal(false);
    setScreenLoader(true);
    _getOrderList(1, filterData);
  };

  // API Function - get order list
  async function _getOrderList(page_num: number, filterParams: any = {}) {
    const get = false;
    const api = 'order/list-order';
    const token = null;
    const params = {
      page_num: page_num,
      page_size: 10,
      ...filterParams,
    };
    try {
      const response = await Service(get, api, params, token);
      console.log(api, '==>', JSON.stringify(response), 'params ==>', JSON.stringify(params));
      if (response.status_code == 200) {
        const data = response?.data;
        if (data?.total_orders == 0) {
          setEndReached(true);
          setOrderList([]);
        } else {
          if (page_num == 1) {
            setOrderList([...data.orders]);
          } else if (page_num > data?.total_pages) {
            setEndReached(true);
          } else {
            setOrderList((prev) => [...prev, ...data.orders]);
          }
        }
      } else if (response.status_code == 400) {
        setEndReached(true);
        if (page_num == 1) {
          setOrderList([]);
        }
      } else {
        setEndReached(true);
      }
      setScreenLoader(false);
      setFooterLoader(false);
    } catch (err) {
      console.log('Something went wrong while fetching data', err);
      setScreenLoader(false);
      setFooterLoader(false);
    }
  }

  return (
    <SafeAreaView
      style={[Styles.flexGrowOne, Styles.backgroundColorWhite]}
      forceInset={CONSTANTS.forceInset}
    >
      <Statusbar type={1} />

      <View style={[Styles.flexOne, Styles.paddingHorizontal16, Styles.paddingTop16]}>
        <CustomNavBar type={1} navigationEnabled={true} title={'Orders'} />

        <View style={[Styles.paddingTop8, Styles.rowSpaceCenter]}>
          <Tabs
            type={1}
            data={FILTER_LIST}
            onSelect={_handleFilterOption}
            selectedId={selectedTab}
          />

          <TouchableOpacity
            activeOpacity={0.8}
            hitSlop={{ right: 20, left: 20, bottom: 20, top: 20 }}
            style={[Styles.padding4, Styles.marginLeft20]}
            onPress={_handleSort}
          >
            <Icon name="sort" size={scaleWidth(16)} color={COLORS.PURE_BLACK} />
          </TouchableOpacity>
        </View>

        {screenLoader == true ? (
          <View style={[Styles.Height545, Styles.center]}>
            <ScreenLoader type={2} />
          </View>
        ) : (
          <>
            {/* <Text style={[Styles.fontSize14, Styles.colorBlack]}>Page number: {pageNum}</Text> */}
            {filteredOrderList?.length > 0 ? (
              <FlatList
                data={filteredOrderList}
                bounces={false}
                overScrollMode="never"
                keyboardShouldPersistTaps="always"
                showsVerticalScrollIndicator={false}
                keyExtractor={(item, index) => `key-${index}`}
                contentContainerStyle={[
                  Styles.marginBottom16,
                  Styles.marginTop24,
                  Styles.paddingBottom32,
                ]}
                renderItem={({ item, index }) => {
                  return (
                    <View key={`${item.name}-${index}`} style={[Styles.marginBottom16]}>
                      <OrderInfoCard
                        data={item}
                        sip={false}
                        onPress={() => _handleOrderDetail(item?.order_id)}
                      />
                    </View>
                  );
                }}
                onEndReached={() => {
                  if (!screenLoader && !footerLoader && !endReached && pageNum > 1) {
                    _handlePagination(pageNum + 1);
                  }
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
            ) : (
              <View style={[{ height: '90%' }, Styles.center]}>
                <EmptyList title="No orders found" />
              </View>
            )}
          </>
        )}
      </View>

      {/* Filter modal */}
      <OrderFilter
        show={filterModal}
        filterData={ORDER_FILTERS}
        onClose={() => setFilterModal(false)}
        onApplyFilter={_handleApplyFilter}
        appliedFilters={appliedFilter}
      />
    </SafeAreaView>
  );
};

export default OrderList;
