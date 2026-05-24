/* File : order-detail.tsx
 * Description : order detail card component for order details screen
 * Author URI : https://evoqins.com
 * Integrations : NA
 * Version : v1.1
 */

import React, { useEffect, useState } from 'react';
import { View, Text, TouchableOpacity, Image, FlatList } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';

// manual import
import { _getSuffixesDate } from '../../../Helper/converter';
import Icon from '../../../Assets/icon';
import { scaleWidth } from '../../../Helper/responsive';
import { Styles } from '../../../Theme';

type OrderDetailProps = {
  data: any;
  showDetails: boolean;
  orderType: string;
  onPress: () => void;
};

const OrderDetailCard: React.FC<OrderDetailProps> = (props: OrderDetailProps) => {
  // useState variable
  const [data, setData] = useState<any>([]);
  const [showDetails, setShowDetails] = useState<boolean>(props.showDetails);

  useEffect(() => {
    setData(props.data);
  }, [props.data]);

  useEffect(() => {
    setShowDetails(props.showDetails);
  }, [props.showDetails]);

  //Function to handle the order detail
  const _handleViewDetails = () => {
    props.onPress();
  };

  // Function - get status
  function _getStatus(status: string) {
    switch (status) {
      case 'Successful':
        return { icon: 'right-square', color: '#04B488', backgroundColor: '#7BDAC2' }; // Example color for successful
      case 'Failed':
        return { icon: 'close-square', color: '#F04438', backgroundColor: '#F04438' }; // Example color for "Failed"
      case 'Pending':
        return { icon: 'pending', color: '#FF9653', backgroundColor: '#FF9653' }; // Example color for "Pending"
      default:
        return { icon: 'right-square', color: '#12B76A', backgroundColor: '#D1FADF' }; // Default icon and color for unknown status
    }
  }

  // INLINE- COMPONENT drawer
  const OrderDetails = (props: any) => {
    return (
      <View
        style={[
          Styles.paddingTop16,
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
          <View style={[Styles.row, props.flex_end == true && Styles.justifyFlexEnd]}>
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
            <Text
              style={[
                Styles.fontSize12,
                Styles.lineHeight16,
                Styles.poppinsMedium,
                Styles.colorBlack,
              ]}
            >
              of every month
            </Text>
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
                props.data == 'Successful'
                  ? Styles.colorSuccessGreen
                  : props.data == 'Failed'
                  ? Styles.colorErrorRed
                  : props.data == 'Pending'
                  ? Styles.colorProgress
                  : Styles.colorBlack,
              ]}
            >
              {props.data != null ? props.data : '-'}
            </Text>
          </View>
        )}
      </View>
    );
  };

  // INLINE - Detail Component
  function Transaction(props: { data: any }) {
    return (
      <FlatList
        data={props.data}
        keyExtractor={(item, index) => `radio-${index}`}
        horizontal={false}
        bounces={false}
        scrollEnabled={false}
        overScrollMode={'never'}
        showsVerticalScrollIndicator={false}
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={[Styles.flexGrowOne]}
        keyboardShouldPersistTaps={'always'}
        renderItem={({ item, index }) => {
          const order_status = _getStatus(item.status);
          const icon_name = order_status.icon;
          const icon_color = order_status.color;
          const nextItem = props.data[index + 1];
          const background_color = nextItem ? _getStatus(nextItem.status).backgroundColor : null;
          if (
            index != 0 &&
            (props?.data[index - 1]?.status == 'Pending' ||
              props?.data[index - 1]?.status == 'Failed')
          ) {
            return;
          }
          return (
            <View>
              <View style={[Styles.row]}>
                <View style={[Styles.alignItemsCenter]}>
                  <Icon name={icon_name} size={scaleWidth(20)} color={icon_color} />
                  {background_color && (
                    <View
                      style={[
                        item?.status == 'Successful' && Styles.Height48,
                        item?.status == 'Successful' && {
                          borderRightWidth: 1,
                          borderStyle: 'dashed',
                          borderColor: background_color,
                        },
                      ]}
                    />
                  )}
                </View>
                <View style={[Styles.marginLeft8]}>
                  <Text
                    style={[
                      Styles.poppinsMedium,
                      Styles.fontSize12,
                      Styles.lineHeight20,
                      item?.status == 'Successful'
                        ? Styles.colorBlack
                        : item?.status == 'Pending'
                        ? Styles.colorProgress
                        : Styles.colorErrorRed,
                      Styles.marginBottom4,
                    ]}
                  >
                    {item.label}
                  </Text>
                  {item.status == 'Successful' && (
                    <Text
                      style={[
                        Styles.poppinsRegular,
                        Styles.fontSize12,
                        Styles.lineHeight20,
                        Styles.colorGraniteGray,
                      ]}
                    >
                      {item.value}
                    </Text>
                  )}
                </View>
              </View>
              {item.status != 'Successful' && (
                <View
                  style={[
                    Styles.rowCenter,
                    Styles.padding8,
                    item.status == 'Pending'
                      ? Styles.backgroundColorLightBeige
                      : Styles.backgroundColorPinkishRed,
                    Styles.borderRadius16,
                    Styles.marginTop16,
                  ]}
                >
                  <Icon
                    name="info-filled"
                    size={scaleWidth(20)}
                    color={item.status == 'Pending' ? '#FF9653' : '#F04438'}
                    style={[Styles.marginRight8]}
                  />
                  <View style={[Styles.flexOne]}>
                    <Text
                      style={[
                        Styles.poppinsSemiBold,
                        Styles.fontSize12,
                        Styles.lineHeight14,
                        item.status == 'Pending' ? Styles.colorProgress : Styles.colorErrorRed,
                      ]}
                    >
                      {item.status == 'Pending' ? 'Payment Failed' : 'Order failed'}
                    </Text>
                    <Text
                      style={[
                        Styles.poppinsRegular,
                        Styles.fontSize10,
                        Styles.lineHeight14,
                        Styles.colorBlack,
                        Styles.marginTop2,
                      ]}
                    >
                      {item.status == 'Pending'
                        ? 'Please try again using a different method or contact support.'
                        : 'A refund has been initiated and will reflect in 5–7 business days.'}
                    </Text>
                  </View>
                </View>
              )}
            </View>
          );
        }}
      />
    );
  }

  return (
    <View
      style={[
        Styles.Width328,
        Styles.borderRadius16,
        Styles.borderWidth1,
        Styles.borderColorAmericanSilver,
      ]}
    >
      <LinearGradient
        start={{ x: 0, y: 0 }}
        end={{ x: 0, y: 0.85 }}
        locations={[0, 1]}
        colors={['#0F0F0F', '#29164F']}
        style={[Styles.borderTopLeftRadius16, Styles.borderTopRightRadius16]}
      >
        <View style={[Styles.rowSpaceCenter, Styles.padding16]}>
          <View style={[Styles.rowCenter]}>
            <View
              style={[
                Styles.Height32,
                Styles.Width32,
                Styles.marginRight8,
                Styles.backgroundColorWhite,
                Styles.borderRadius8,
              ]}
            >
              <Image
                source={{ uri: data?.icon }}
                style={[Styles.FullHeight, Styles.FullWidth, Styles.resizeModeContain]}
              />
            </View>

            <Text
              style={[
                Styles.poppinsMedium,
                Styles.fontSize14,
                Styles.lineHeight18,
                Styles.colorWhite,
                Styles.flexShrink2,
              ]}
              numberOfLines={2}
            >
              {data?.fund_name}
            </Text>
          </View>
        </View>
      </LinearGradient>
      <View>
        <View style={[Styles.paddingHorizontal16]}>
          <View style={[Styles.row, Styles.spaceBetween]}>
            <OrderDetails title={'Amount'} data={data?.amount_text} />
            <OrderDetails title={'Units'} data={data?.units} flex_end={true} />
          </View>
          <View style={[Styles.row, Styles.spaceBetween]}>
            <OrderDetails title={'NAV'} data={data?.nav} />
            <OrderDetails
              title={'Allocated Date'}
              data={data?.units_allocated_at}
              flex_end={true}
            />
          </View>
          <View style={[Styles.rowSpaceCenter, Styles.marginBottom16]}>
            <OrderDetails title={'Transaction ID'} data={data?.transaction_id} />
            {props?.orderType !== 'Withdraw' && (
              <TouchableOpacity activeOpacity={0.8} onPress={_handleViewDetails}>
                <Text
                  style={[
                    Styles.poppinsRegular,
                    Styles.fontSize12,
                    Styles.lineHeight20,
                    Styles.colorPrimary,
                    Styles.underLine,
                  ]}
                >
                  {showDetails == false ? 'View Details' : 'Less Details'}
                </Text>
              </TouchableOpacity>
            )}
          </View>
        </View>

        {props?.orderType !== 'Withdraw' && showDetails === true && (
          <>
            <View style={[Styles.Height1, Styles.backgroundAmercianSilver]} />
            <View style={[Styles.padding16]}>
              <Text
                style={[
                  Styles.poppinsMedium,
                  Styles.fontSize14,
                  Styles.lineHeight20,
                  Styles.colorBlack,
                  Styles.marginBottom16,
                ]}
              >
                Transaction Status
              </Text>
              <Transaction data={data?.transaction_status} />
            </View>
          </>
        )}
      </View>
    </View>
  );
};

export default OrderDetailCard;
