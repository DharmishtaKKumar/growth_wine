/*
 *   File : manage-sip.tsx
 *   Author URI : https://evoqins.com
 *   Description : manage sip screen
 *   Integrations : nil
 *   Version : v1.1
 */

import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

// manual imports
import { COLORS, Styles } from '../../../Theme';
import { ScrollView } from 'react-native';
import { CustomNavBar } from '../../Component/Header';
import { _formatToRupees } from '../../../Helper/converter';
import {  OrderInfoCard } from '../../Component/Cards';

import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { FundFilterModal } from '../../Component/Modal';
import Icon from '../../../Assets/icon';
import { scaleWidth } from '../../../Helper/responsive';

const FILTER_LIST = [
  { id: 1, name: 'All', title: null },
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

const FILTER_DATA = [
  {
    id: 1,
    name: 'AMC',
    filterType: 'checkbox',
    filters: [
      { id: 1, name: 'Axis Mutual fund' },
      { id: 2, name: 'Bajaj Finserv Mutual Fund' },
      { id: 3, name: 'Baroda Mutual Fund' },
      { id: 4, name: 'HDFC Mutual Fund' },
      { id: 5, name: 'Bank of India Mutual Fund' },
      { id: 6, name: 'Axis Mutual fund' },
      { id: 7, name: 'Bajaj Finserv Mutual Fund' },
      { id: 8, name: 'Baroda Mutual Fund' },
      { id: 9, name: 'HDFC Mutual Fund' },
      { id: 10, name: 'Bank of India Mutual Fund' },
      { id: 11, name: 'Axis Mutual fund' },
      { id: 12, name: 'Bajaj Finserv Mutual Fund' },
      { id: 13, name: 'Baroda Mutual Fund' },
      { id: 14, name: 'HDFC Mutual Fund' },
      { id: 15, name: 'Bank of India Mutual Fund' },
    ],
  },
  {
    id: 2,
    name: 'Sub category',
    filterType: 'radio',
    filters: [
      { id: 1, name: 'Index funds' },
      { id: 2, name: 'Large cap' },
      { id: 3, name: 'Mid cap' },
      { id: 4, name: 'Small cap' },
      { id: 5, name: 'Flexi cap' },
    ],
  },
  {
    id: 3,
    name: 'Risk',
    filterType: 'radio',
    filters: [
      { id: 1, name: 'Low' },
      { id: 2, name: 'Balanced' },
      { id: 3, name: 'Moderate' },
      { id: 4, name: 'Aggressive' },
      { id: 5, name: 'Very Aggressive' },
    ],
  },
  {
    id: 4,
    name: 'Sort by',
    filterType: 'radio',
    filters: [
      { id: 1, name: 'Popularity' },
      { id: 2, name: 'Ratings - Low to High' },
      { id: 3, name: '3Y Returns - High to Low' },
      { id: 4, name: '3Y Returns - Low to High' },
    ],
  },
  {
    id: 5,
    name: 'Ratings',
    filterType: 'radio',
    filters: [
      { id: 1, name: '4' },
      { id: 2, name: '4' },
      { id: 3, name: '3' },
      { id: 4, name: '2' },
      { id: 5, name: '1' },
    ],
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
  orderListDetail: { data: any };
};

// define navigation type
type NavigationType = StackNavigationProp<RootStackParamList>;

export default function OrderList(): React.JSX.Element {
  // useNavigation variable
  const navigation = useNavigation<NavigationType>();

  // useState variables
  const [filterIdName, setFilterIdName] = useState<string>(null);
  const [orderFilterData, setOrderFilterData] = useState<any>();
  const [cancelOrNotModalStatus, setCancelOrNotModalStatus] = useState<boolean>(false);
  const [successModalStatus, setSuccessModalStatus] = useState<boolean>(false);
  const [filterModal, setFilterModal] = useState<boolean>(false);

  useEffect(() => {
    const filter_name = FILTER_LIST.filter((item) => item.title == filterIdName);
    console.log('filter_name:', filter_name);

    const filter_data = ORDER_DETAILS.filter(
      (item) => item.investment_type === filter_name[0].title,
    );
    console.log('filter_data:', filter_data);
    if (filter_name[0].name != 'All') {
      console.log('dcnjsdk');

      setOrderFilterData(filter_data);
    } else {
      console.log('sdbcksn');

      setOrderFilterData(ORDER_DETAILS);
    }
  }, [filterIdName]);

  //Function to select the filter
  const _handleFilterOption = (title: string) => {
    console.log('title ::', title);
    setFilterIdName(title);
  };

  // Function - handle sort
  const _handleSort = () => {
    setFilterModal(true);
  };

  return (
    <SafeAreaView style={[Styles.flexGrowOne, Styles.backgroundColorWhite]} edges={['top']}>
      <ScrollView
        keyboardShouldPersistTaps={'always'}
        bounces={false}
        style={[Styles.backgroundColorWhite, Styles.flexOne]}
        showsVerticalScrollIndicator={false}
      >
        <View style={[Styles.paddingHorizontal16]}>
          <CustomNavBar type={1} navigationEnabled={true} title={'Orders'} />

          <View style={[Styles.paddingTop16, Styles.rowCenter]}>
            <FlatList
              data={FILTER_LIST}
              bounces={false}
              horizontal={true}
              overScrollMode={'never'}
              keyboardShouldPersistTaps="always"
              showsVerticalScrollIndicator={false}
              showsHorizontalScrollIndicator={false}
              style={[Styles.flexGrowOne]}
              keyExtractor={(item, i) => `key-${i}`}
              renderItem={({ item }) => {
                return (
                  <TouchableOpacity
                    activeOpacity={0.7}
                    onPress={() => _handleFilterOption(item.title)}
                    style={[
                      Styles.paddingHorizontal12,
                      Styles.paddingVertical6,
                      item.title == filterIdName
                        ? Styles.backgroundColorLavender
                        : Styles.backgroundColorPinkishGrey,
                      Styles.borderRadius82,
                      Styles.marginRight8,
                    ]}
                  >
                    <Text
                      style={[
                        Styles.fontSize12,
                        Styles.lineHeight14,
                        Styles.poppinsMedium,
                        item.title == filterIdName ? Styles.colorWhite : Styles.colorBlack,
                      ]}
                    >
                      {item.name}
                    </Text>
                  </TouchableOpacity>
                );
              }}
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
            {orderFilterData.map((item) => {
              return (
                <View>
                  <OrderInfoCard data={item} sip={false} />
                </View>
              );
            })}
          </View>
        </View>
      </ScrollView>

      {/* Filter modal */}
      <FundFilterModal
        show={filterModal}
        data={FILTER_DATA}
        onClose={() => setFilterModal(false)}
        onPress={() => setFilterModal(false)}
      />
    </SafeAreaView>
  );
}

export default OrderList;
