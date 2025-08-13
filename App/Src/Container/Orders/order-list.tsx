/*
 *   File : order-list.tsx
 *   Author URI : https://evoqins.com
 *   Description : order list screen
 *   Integrations : nil
 *   Version : v1.1
 */

import React, { useEffect, useState } from 'react';
import { View, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';

// manual imports
import { COLORS, Styles } from '../../../Theme';
import { ScrollView } from 'react-native';
import { CustomNavBar } from '../../Component/Header';
import { _formatToRupees } from '../../../Helper/converter';
import { OrderInfoCard } from '../../Component/Cards';
import { OrderFilter } from '../../Component/Modal';
import Icon from '../../../Assets/icon';
import { scaleWidth } from '../../../Helper/responsive';
import { Statusbar } from '../../Component/StatusBar';
import { Tabs } from '../../Component/Tabs';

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
    name: 'Baskets',
    title: 'Basket',
  },
  {
    id: 4,
    name: 'Funds',
    title: 'Fund',
  },
];

const ORDER_DETAILS = [
  {
    id: 1,
    name: 'Slow & Sure',
    order_date: '02',
    order_amount: '22789',
    order_status: 'Success',
    payment_status: 'Success',
    investment_name: 'SIP',
    investment_type: 'Basket',
  },
  {
    id: 2,
    name: 'Home Goal',
    order_date: '22',
    order_amount: '20789',
    order_status: 'Success',
    payment_status: 'Success',
    investment_name: 'Lumpsum',
    investment_type: 'Goal',
  },
  {
    id: 1,
    name: 'Aditya Birla Sun Life PSU Equity Funds',
    order_date: '15',
    order_amount: '32789',
    order_status: 'Success',
    payment_status: 'Success',
    investment_name: 'Lumpsum',
    investment_type: 'Fund',
  },
  {
    id: 1,
    name: 'Dream House',
    order_date: '27',
    order_amount: '92789',
    order_status: 'Success',
    payment_status: 'Success',
    investment_name: 'SIP',
    investment_type: 'Goal',
  },
];

// define types
type RootStackParamList = {
  'order-detail': { data: any };
};

// define navigation type
type NavigationType = StackNavigationProp<RootStackParamList>;

const OrderList: React.FC = () => {
  // useNavigation variable
  const navigation = useNavigation<NavigationType>();

  // useState variables
  const [selectedTab, setSelectedTab] = useState<number>(1);
  const [orderFilterData, setOrderFilterData] = useState<any>([]);
  const [filterModal, setFilterModal] = useState<boolean>(false);

  useEffect(() => {
    const selectedFilter = FILTER_LIST.find((item) => item.id === selectedTab);

    if (!selectedFilter) return;

    if (selectedFilter.name === 'All') {
      setOrderFilterData(ORDER_DETAILS);
    } else {
      const filtered = ORDER_DETAILS.filter(
        (item) => item.investment_type === selectedFilter.title,
      );
      setOrderFilterData(filtered);
    }
  }, [selectedTab]);

  //Function to select the filter
  const _handleFilterOption = (id: number) => {
    setSelectedTab(id);
  };

  // Function - handle sort
  const _handleSort = () => {
    setFilterModal(true);
  };

  // Function - handle order details
  const _handleOrderDetail = (item: any) => {
    navigation.navigate('order-detail', { data: item });
  };

  return (
    <SafeAreaView style={[Styles.flexGrowOne, Styles.backgroundColorWhite]} edges={['top']}>
      <Statusbar type={1} />
      <ScrollView
        keyboardShouldPersistTaps={'always'}
        bounces={false}
        style={[Styles.backgroundColorWhite, Styles.flexOne]}
        overScrollMode="never"
        showsVerticalScrollIndicator={false}
      >
        <View style={[Styles.paddingHorizontal16, Styles.paddingTop16]}>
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

          <View style={[Styles.paddingTop24]}>
            {orderFilterData.map((item: any, index: number) => {
              return (
                <View key={`${item.name}-${index}`} style={[Styles.marginBottom16]}>
                  <OrderInfoCard data={item} sip={false} onPress={() => _handleOrderDetail(item)} />
                </View>
              );
            })}
          </View>
        </View>
      </ScrollView>

      {/* Filter modal */}
      <OrderFilter show={filterModal} onClose={() => setFilterModal(false)} />
    </SafeAreaView>
  );
};

export default OrderList;
