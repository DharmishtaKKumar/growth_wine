/* File : order-info.tsx
 * Description :order info card card component for order details
 * Author URI : https://evoqins.com
 * Integrations : NA
 * Version : v1.1
 */
import React, { useEffect, useState } from 'react';
import { View, Text, Image, TouchableOpacity } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';

//manual imports
import { COLORS, Styles } from '../../../Theme';
import { _formatToRupees, _getSuffixesDate } from '../../../Helper/converter';
import { scaleWidth } from '../../../Helper/responsive';
import Icon from '../../../Assets/icon';

type OrderInfoProps = {
  data: any;
  sip: boolean;
  onPress: () => void;
  holdings: any;
};

// Define drawer item props object type
type SipDetailProps = {
  title: string;
  data: string;
  edit: string;
  email: boolean;
  is_date: boolean;
  is_amount: boolean;
  is_status: boolean;
  is_cancelled: boolean;
  flex_end: boolean;
};

const OrderInfoCard: React.FC<OrderInfoProps> = (props: OrderInfoProps) => {
  // useState variable
  const [data, setData] = useState<any>(props?.data);

  useEffect(() => {
    setData(props?.data);
  }, [props?.data]);

  //Function to handle the order detail
  const _handleOrderDetail = () => {
    props.onPress();
  };

  // INLINE- COMPONENT drawer
  const OrderDetails = (props: SipDetailProps) => {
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
              {props?.data ? props?.data : '-'}
            </Text>
            <Text
              style={[
                Styles.fontSize8,
                Styles.lineHeight10,
                Styles.poppinsMedium,
                Styles.colorBlack,
              ]}
            >
              {_getSuffixesDate(props?.data)}{' '}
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
                props?.data == 'Successful'
                  ? Styles.colorSuccessGreen
                  : props?.data == 'Failed'
                  ? Styles.colorErrorRed
                  : props?.data == 'Pending'
                  ? Styles.colorProgress
                  : Styles.colorBlack,
              ]}
            >
              {props?.data ? props?.data : '-'}
            </Text>
          </View>
        )}
      </View>
    );
  };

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
        <TouchableOpacity
          style={[Styles.rowSpaceCenter, Styles.padding16]}
          activeOpacity={0.9}
          hitSlop={{ right: 10, left: 10, top: 10, bottom: 10 }}
          onPress={_handleOrderDetail}
        >
          <View style={[Styles.rowCenter]}>
            <Image
              source={{ uri: data?.icon }}
              style={[
                Styles.Height32,
                Styles.Width32,
                Styles.marginRight8,
                Styles.borderRadius8,
                Styles.resizeModeContain,
              ]}
            />
            <View style={[Styles.rowCenter, Styles.Width220]}>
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
                {data?.name}
              </Text>
              <View
                style={[
                  Styles.backgroundColorLavender,
                  Styles.paddingHorizontal4,
                  Styles.borderRadius4,
                  Styles.marginLeft8,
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
                  {data?.type}
                </Text>
              </View>
            </View>
          </View>
          {props.sip != true && (
            <Icon
              name={'right-arrow'}
              size={scaleWidth(22)}
              color={COLORS.WHITE}
              style={[Styles.marginLeft8]}
            />
          )}
        </TouchableOpacity>
      </LinearGradient>

      <View style={[Styles.Height1, Styles.marginTop2, Styles.backgroundAmercianSilver]} />
      <View style={[Styles.paddingHorizontal16]}>
        {props.sip == true ? (
          <>
            <View style={[Styles.row, Styles.spaceBetween]}>
              <View>
                <OrderDetails title={'SIP date'} data={data?.sip_date} is_date={true} />
              </View>
              <View>
                <OrderDetails
                  title={'SIP amount'}
                  data={_formatToRupees(data?.sip_amount)}
                  is_amount={true}
                  flex_end={true}
                />
              </View>
            </View>

            <View style={[Styles.row, Styles.spaceBetween]}>
              <View>
                <OrderDetails title={'SIP status'} data={data?.sip_status} />
              </View>
              <View>
                <OrderDetails
                  title={'Payment status'}
                  data={data?.payment_status}
                  flex_end={true}
                />
              </View>
            </View>
          </>
        ) : (
          <>
            <View style={[Styles.row, Styles.spaceBetween]}>
              <View>
                <OrderDetails title={'Date'} data={data?.order_date} is_date={false} />
              </View>
              <View>
                <OrderDetails
                  title={'Amount'}
                  data={_formatToRupees(data?.amount)}
                  is_amount={data?.amount && true}
                  flex_end={true}
                />
              </View>
            </View>

            {data?.type != 'Withdraw' && (
              <View style={[Styles.row, Styles.spaceBetween]}>
                <View>
                  <OrderDetails title={'Payment status'} data={data?.payment_status} />
                </View>
                <View>
                  <OrderDetails title={'Order status'} data={data?.order_status} flex_end={true} />
                </View>
              </View>
            )}
          </>
        )}

        {props.sip == true && (
          <>
            <View
              style={[
                Styles.Height1,
                Styles.backgroundAmercianSilver,
                Styles.marginHorizontalMinus16,
                Styles.marginVertical16,
              ]}
            />
            <Text
              style={[
                Styles.fontSize14,
                Styles.lineHeight20,
                Styles.colorBlack,
                Styles.poppinsMedium,
              ]}
            >
              SIP breakdown
            </Text>
          </>
        )}

        <View style={[Styles.paddingTop16]}>
          {props.sip == true && (
            <View>
              {props?.holdings?.map((section) => (
                <View key={section.id}>
                  {/* Header Row */}
                  <View style={[Styles.rowCenter, Styles.paddingBottom12]}>
                    <View
                      style={[
                        Styles.Height6,
                        Styles.Width12,
                        Styles.borderRadius2,
                        Styles.marginRight6,
                        { backgroundColor: section.color },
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
                      {section.label}
                    </Text>
                    <Text
                      style={[
                        Styles.poppinsMedium,
                        Styles.fontSize14,
                        Styles.lineHeight16,
                        Styles.colorBlack,
                      ]}
                    >
                      ({section.value})%
                    </Text>
                  </View>

                  {/* Funds List */}
                  {section.funds.map((fund) => (
                    <View key={fund.id} style={[Styles.paddingBottom12]}>
                      <View
                        style={[
                          Styles.rowSpaceCenter,
                          Styles.paddingHorizontal8,
                          Styles.paddingVertical12,
                          Styles.backgroundColorPowderPink,
                          Styles.borderRadius8,
                        ]}
                      >
                        <View style={[Styles.rowCenter, Styles.flexOne, Styles.flexShrink]}>
                          <View
                            style={[
                              Styles.Height32,
                              Styles.Width32,
                              Styles.backgroundColorWhite,
                              Styles.marginRight8,
                              Styles.borderRadius48,
                            ]}
                          >
                            <Image
                              source={{ uri: fund.image }}
                              style={[Styles.Height32, Styles.Width32, Styles.borderRadius48]}
                            />
                          </View>

                          <Text
                            style={[
                              Styles.poppinsRegular,
                              Styles.fontSize12,
                              Styles.lineHeight16,
                              Styles.colorBlack,
                              Styles.flexOne,
                              Styles.flexShrink,
                            ]}
                          >
                            {fund.name}
                          </Text>
                        </View>
                        <Text
                          style={[
                            Styles.poppinsMedium,
                            Styles.fontSize12,
                            Styles.lineHeight16,
                            Styles.colorBlack,
                            Styles.flexShrink0,
                            Styles.marginLeft8,
                            Styles.interMedium,
                          ]}
                          numberOfLines={1}
                        >
                          {fund.amount}
                        </Text>
                      </View>
                    </View>
                  ))}
                </View>
              ))}
            </View>
          )}
        </View>
      </View>
    </View>
  );
};

export default OrderInfoCard;
