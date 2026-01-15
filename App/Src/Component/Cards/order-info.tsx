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
import Images from '../../../Assets/Images';
import { scaleWidth } from '../../../Helper/responsive';
import Icon from '../../../Assets/icon';

type OrderInfoProps = {
  data: any;
  sip: boolean;
  onPress: () => void;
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

const HOLDINGS_DATA = [
  {
    id: 1,
    label: 'Equity',
    value: 63.5,
    color: '#7940E7',
    funds: [
      {
        id: 1,
        image: Images.fund_2,
        name: 'Parag Parikh Flexi Cap Fund Direct Growth',
        amount: '22500',
      },
      {
        id: 2,
        image: Images.fund_1,
        name: 'Zerodha Nifty 1D Rate Liquid ETF',
        amount: '43300',
      },
    ],
  },
  {
    id: 2,
    label: 'Debt',
    value: 24.5,
    color: '#4A3AFF',
    funds: [
      {
        id: 1,
        image: Images.fund_1,
        name: 'Zerodha Nifty 1D Rate Liquid ETF',
        amount: '21200',
      },
      {
        id: 2,
        image: Images.fund_2,
        name: 'UTI Nifty200 Momentum 30 Index Fund Direct Growth',
        amount: '1500',
      },
    ],
  },
];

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
        style={[Styles.padding16, Styles.borderTopLeftRadius16, Styles.borderTopRightRadius16]}
      >
        <TouchableOpacity
          style={[Styles.rowSpaceCenter]}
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
              {data?.type != 'Withdraw' && (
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
              )}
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

            <View style={[Styles.row, Styles.spaceBetween]}>
              <View>
                <OrderDetails title={'Payment status'} data={data?.payment_status} />
              </View>
              <View>
                <OrderDetails title={'Order status'} data={data?.order_status} flex_end={true} />
              </View>
            </View>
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
              {HOLDINGS_DATA.map((section) => (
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
                        <View style={[Styles.rowCenter]}>
                          <Image
                            source={fund.image}
                            style={[
                              Styles.Height32,
                              Styles.Width32,
                              Styles.borderRadius48,
                              Styles.marginRight8,
                            ]}
                          />
                          <Text
                            style={[
                              Styles.poppinsRegular,
                              Styles.fontSize12,
                              Styles.lineHeight16,
                              Styles.colorBlack,
                              Styles.Width188,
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
                          ]}
                        >
                          {' '}
                          <Text
                            style={[
                              Styles.fontSize12,
                              Styles.lineHeight16,
                              Styles.colorBlack,
                              Styles.interMedium,
                            ]}
                          >
                            ₹{_formatToRupees(fund.amount)}
                          </Text>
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
