/*
 *   File : order-detail.tsx
 *   Author URI : https://evoqins.com
 *   Description : order list screen
 *   Integrations : nil
 *   Version : v1.1
 */

import React, { useEffect, useState } from 'react';
import { View, Text, Image, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { RouteProp } from '@react-navigation/native';
// manual imports
import { COLORS, CONSTANTS, Styles } from '../../../Theme';
import { ScrollView } from 'react-native';
import { CustomNavBar } from '../../Component/Header';
import { _formatToRupees, _getSuffixesDate } from '../../../Helper/converter';
import { OrderDetailCard } from '../../Component/Cards';
import Icon from '../../../Assets/icon';
import { scaleWidth } from '../../../Helper/responsive';
import { Statusbar } from '../../Component/Statusbar';
import { Service } from '../../../Service';
import { ScreenLoader } from '../../Component/Others';

// const FUNDS = [
//   {
//     id: 1,
//     fund_name: 'Aditya Birla Sun Life PSU Equity Funds',
//     image: Images.fund_1,
//     amount: '₹16,000',
//     units: '3.39',
//     nav: '₹22.02',
//     allocated_date: null,
//     transaction_id: '123456789',
//     type: 'Goal',
//     transaction_status: [
//       {
//         label: 'Order Initiated',
//         value: '21 Apr 2025',
//         status: 'SUCCESS',
//       },
//       {
//         label: 'Payment received',
//         value: '21 Apr 2025',
//         status: 'SUCCESS',
//       },
//       {
//         label: 'Order submitted to AMC',
//         value: '21 Apr 2025',
//         status: 'SUCCESS',
//       },
//       {
//         label: 'Units allocated',
//         value: '21 Apr 2025',
//         status: 'SUCCESS',
//       },
//     ],
//   },
//   {
//     id: 2,
//     fund_name: 'Aditya Birla Sun Life PSU Equity Funds',
//     image: Images.fund_1,
//     amount: '₹16,000',
//     units: '3.39',
//     nav: '₹22.02',
//     allocated_date: '21 Apr 2025',
//     transaction_id: '123456789',
//     type: 'Goal',
//     transaction_status: [
//       {
//         label: 'Order Initiated',
//         value: '21 Apr 2025',
//         status: 'SUCCESS',
//       },
//       {
//         label: 'Payment received',
//         value: '21 Apr 2025',
//         status: 'PENDING',
//         title: 'Payment Failed',
//         description: 'Please try again using a different method or contact support.',
//       },
//     ],
//   },
//   {
//     id: 3,
//     fund_name: 'Aditya Birla Sun Life PSU Equity Funds',
//     image: Images.fund_1,
//     amount: '₹16,000',
//     units: '3.39',
//     nav: '₹22.02',
//     allocated_date: '21 Apr 2025',
//     transaction_id: '123456789',
//     type: 'Goal',
//     transaction_status: [
//       {
//         label: 'Order Initiated',
//         value: '21 Apr 2025',
//         status: 'SUCCESS',
//       },
//       {
//         label: 'Payment received',
//         value: '21 Apr 2025',
//         status: 'SUCCESS',
//       },
//       {
//         label: 'Order submitted to AMC',
//         value: '21 Apr 2025',
//         status: 'FAILED',
//         title: 'Order failed',
//         description: 'A refund has been initiated and will reflect in 5–7 business days.',
//       },
//     ],
//   },
//   {
//     id: 4,
//     fund_name: 'Aditya Birla Sun Life PSU Equity Funds',
//     image: Images.fund_1,
//     amount: '₹16,000',
//     units: '3.39',
//     nav: '₹22.02',
//     allocated_date: '21 Apr 2025',
//     transaction_id: '123456789',
//     type: 'Goal',
//     transaction_status: [
//       {
//         label: 'Order Initiated',
//         value: '21 Apr 2025',
//         status: 'SUCCESS',
//       },
//       {
//         label: 'Payment received',
//         value: '21 Apr 2025',
//         status: 'SUCCESS',
//       },
//       {
//         label: 'Order submitted to AMC',
//         value: '21 Apr 2025',
//         status: 'PENDING',
//         title: 'Order Pending',
//         description: 'Your order will be executed within 24 hours. You’ll be notified once done.',
//       },
//     ],
//   },
// ];

// Define the type for navigation props
type OrderDetailRouteProp = RouteProp<any, any>; // Adjust according to your navigation setup

// Define the type for component props
type OrderDetailRouteProps = {
  route: OrderDetailRouteProp;
};

const OrderDetail: React.FC<OrderDetailRouteProps> = (props: OrderDetailRouteProps) => {
  // useState variables
  const [orderDetail, setOrderDetail] = useState<any>({});
  const [orderId, setOrderId] = useState<number>(props?.route?.params?.id);
  const [showFundDetails, setShowFundDetails] = useState<boolean>(false);
  const [showDetails, setShowDetails] = useState<boolean>(false);
  const [fundId, setFundId] = useState<number | null>(null);
  const [fundList, setFundList] = useState<any>([]);
  const [screenLoader, setScreenLoader] = useState<boolean>(true);

  useEffect(() => {
    setOrderId(props.route.params?.id);
  }, [props.route.params?.id]);

  useEffect(() => {
    _getOrderDetail();
  }, [orderId]);

  // Function - handle show fund detail
  const _handleShowFunds = () => {
    setShowFundDetails(!showFundDetails);
  };

  // Function - handle show detail
  const _handleViewDetails = (index: number) => {
    if (showDetails && fundId === index) {
      // If already expanded, collapse it
      setShowDetails(false);
      setFundId(null);
    } else {
      setShowDetails(true);
      setFundId(index);
    }
  };

  // INLINE- COMPONENT drawer
  const OrderDetails = (props: any) => {
    return (
      <View
        style={[
          Styles.marginBottom16,
          Styles.flexTwo,
          props.flex_end == true && Styles.alignItemsFlexEnd,
        ]}
      >
        <View style={[Styles.flexOne]}>
          <Text
            style={[
              Styles.fontSize12,
              Styles.lineHeight14,
              Styles.poppinsRegular,
              Styles.colorGraniteGray,
              Styles.marginBottom8,
            ]}
          >
            {props.title}
          </Text>
        </View>

        {props.is_date == true ? (
          <View style={[Styles.row]}>
            <Text
              style={[
                Styles.fontSize12,
                Styles.lineHeight16,
                Styles.poppinsMedium,
                Styles.colorBlack,
              ]}
            >
              {props.data}
            </Text>
            <Text
              style={[
                Styles.fontSize8,
                Styles.lineHeight10,
                Styles.poppinsMedium,
                Styles.colorBlack,
              ]}
            >
              {_getSuffixesDate(props.data)}{' '}
            </Text>
            {/* <Text
              style={[
                Styles.fontSize12,
                Styles.lineHeight16,
                Styles.poppinsMedium,
                Styles.colorBlack,
              ]}
            >
              of every month
            </Text> */}
          </View>
        ) : (
          <View style={[Styles.row, props.flex_end == true && Styles.justifyFlexEnd]}>
            <Text
              style={[
                Styles.fontSize12,
                Styles.lineHeight16,
                Styles.colorBlack,
                Styles.interSemiBold,
              ]}
            >
              {props.is_amount == true && '₹'}
            </Text>
            <Text
              style={[
                Styles.fontSize12,
                Styles.lineHeight16,
                Styles.poppinsSemiBold,
                props.data == 'Successful' || props.data == 'Success'
                  ? Styles.colorSuccessGreen
                  : props.data == 'Failed'
                  ? Styles.colorErrorRed
                  : props.data == 'Pending'
                  ? Styles.colorProgress
                  : Styles.colorBlack,
              ]}
            >
              {props.data}
            </Text>
          </View>
        )}
      </View>
    );
  };

  // API Function - get order details
  async function _getOrderDetail() {
    const get = false;
    const api = 'order/detail';
    const token = null;
    const params = {
      order_id: orderId,
    };
    try {
      const response = await Service(get, api, params, token);
      console.log(api, '==>', JSON.stringify(response), JSON.stringify(params));
      if (response.status_code == 200) {
        setOrderDetail(response?.data?.summary);
        setFundList(response?.data?.funds);
      }
      setScreenLoader(false);
    } catch (err) {
      console.log('Something went wrong while fetching data.', err);
      setScreenLoader(false);
    }
  }
  return (
    <SafeAreaView
      style={[Styles.flexGrowOne, Styles.backgroundColorWhite]}
      forceInset={CONSTANTS.forceInset}
    >
      <Statusbar type={1} />
      <View style={[Styles.paddingLeft16, Styles.paddingTop16]}>
        <CustomNavBar type={1} navigationEnabled={true} title={'Orders'} />
      </View>
      {screenLoader == true ? (
        <View style={[Styles.flexOne, Styles.center]}>
          <ScreenLoader type={2} />
        </View>
      ) : (
        <ScrollView
          keyboardShouldPersistTaps={'always'}
          bounces={false}
          overScrollMode="never"
          showsVerticalScrollIndicator={false}
          style={[Styles.flexOne]}
          contentContainerStyle={[Styles.flexGrowOne, Styles.paddingHorizontal16]}
        >
          <View style={[Styles.marginTop8, Styles.marginBottom24, Styles.rowCenter]}>
            <View
              style={[
                Styles.cardShadow,
                Styles.backgroundColorWhite,
                Styles.center,
                Styles.Height32,
                Styles.Width32,
                Styles.marginRight8,
                Styles.borderRadius8,
              ]}
            >
              <Image
                source={{ uri: orderDetail?.icon }}
                style={[
                  Styles.resizeModeContain,
                  Styles.Height32,
                  Styles.Width32,
                  Styles.borderRadius8,
                ]}
              />
            </View>

            <Text
              style={[
                Styles.poppinsMedium,
                Styles.fontSize14,
                Styles.lineHeight18,
                Styles.colorBlack,
                Styles.marginRight8,
                { maxWidth: '70%' },
              ]}
            >
              {orderDetail?.name}
            </Text>
            <View
              style={[
                Styles.backgroundColorLavender,
                Styles.paddingHorizontal4,
                Styles.borderRadius4,
              ]}
            >
              <Text
                style={[
                  Styles.poppinsSemiBold,
                  Styles.fontSize10,
                  Styles.lineHeight16,
                  Styles.colorWhite,
                ]}
              >
                {orderDetail?.type}
              </Text>
            </View>
          </View>
          <View style={[Styles.row, Styles.spaceBetween]}>
            <OrderDetails
              title={'Date'}
              data={orderDetail?.order_date ?? '-'}
              is_date={orderDetail?.order_date ? true : false}
            />
            <OrderDetails
              title={'Amount'}
              data={orderDetail?.amount ? _formatToRupees(orderDetail?.amount) : '-'}
              is_amount={orderDetail?.amount ? true : false}
              flex_end={true}
            />
          </View>

          {(orderDetail?.type != 'Withdraw' || orderDetail?.type != 'Withdrawal') && (
            <View style={[Styles.row, Styles.spaceBetween]}>
              <OrderDetails title={'Payment status'} data={orderDetail?.payment_status ?? '-'} />
              <OrderDetails
                title={'Order status'}
                data={orderDetail?.order_status ?? '-'}
                flex_end={true}
              />
            </View>
          )}

          {fundList.length > 0 && (
            <View style={[Styles.rowSpaceCenter, Styles.marginBottom16]}>
              <Text
                style={[
                  Styles.poppinsSemiBold,
                  Styles.fontSize14,
                  Styles.lineHeight24,
                  Styles.colorPureBlack,
                ]}
              >
                Fund details
              </Text>
              <TouchableOpacity
                activeOpacity={0.7}
                hitSlop={{ right: 20, left: 20, bottom: 20, top: 20 }}
                onPress={_handleShowFunds}
              >
                <Icon
                  name="forward-move"
                  size={scaleWidth(18)}
                  color={COLORS.PURE_BLACK}
                  style={[showFundDetails == true ? Styles.transForm270 : Styles.transForm90]}
                />
              </TouchableOpacity>
            </View>
          )}

          {showFundDetails == true && (
            <>
              {fundList.map((item: any, index: number) => {
                return (
                  <View key={`${item.fund_name}-${index}`} style={[Styles.marginBottom16]}>
                    <OrderDetailCard
                      data={item}
                      orderType={orderDetail?.type}
                      showDetails={showDetails && fundId === index}
                      onPress={() => _handleViewDetails(index)}
                    />
                  </View>
                );
              })}
            </>
          )}
        </ScrollView>
      )}
    </SafeAreaView>
  );
};

export default OrderDetail;
