/* File : manage-sip-card.tsx
 * Description :Manage sip card card component
 * Author URI : https://evoqins.com
 * Integrations : NA
 * Version : v1.1
 */
import React, { useEffect, useState } from 'react';
import { View, Text, Image, TouchableOpacity } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';

//manual imports
import { COLORS, Styles } from '../../../Theme';
import Icon from '../../../Assets/icon';
import { scaleWidth } from '../../../Helper/responsive';
import { _formatToRupees, _getSuffixesDate } from '../../../Helper/converter';

type ManageSipCardProps = {
  data: any;
  onPress: () => void;
  onClickDetail: () => void;
  selected_tab: number;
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
};

const ManageSipCard: React.FC<ManageSipCardProps> = (props: ManageSipCardProps) => {
  // useState variable
  const [data, setData] = useState<any>(props.data);

  useEffect(() => {
    setData(props?.data);
    console.log('item is:::', props?.data);
  }, [props?.data]);

  //Function to handle the cancel sip
  const _handleCancelSip = () => {};

  //Function to handle the edit sip
  const _handleEditSip = () => {};

  //Function to handle the restart sip
  const _handleSipButton = (type: number) => {
    props.onPress(type);
  };

  // Function - handle sip detail
  const _handleSipDetail = () => {
    if (props?.selected_tab == 1) {
      props?.onClickDetail();
    }
  };

  // INLINE- COMPONENT drawer
  const SipDetail = (props: SipDetailProps) => {
    return (
      <View style={[Styles.row, Styles.spaceBetween, Styles.paddingTop8]}>
        <Text
          style={[Styles.fontSize12, Styles.lineHeight16, Styles.poppinsRegular, Styles.colorBlack]}
        >
          {props.title}
        </Text>

        {props.is_status == true ? (
          <View
            style={[
              Styles.backgroundColorPaoloVeroneseGreen,
              Styles.paddingVertical2,
              Styles.paddingHorizontal10,
              Styles.borderRadius10,
            ]}
          >
            <Text
              style={[
                Styles.fontSize12,
                Styles.lineHeight16,
                Styles.poppinsMedium,
                Styles.colorWhite,
              ]}
            >
              {props?.data}
            </Text>
          </View>
        ) : (
          <View style={[Styles.row]}>
            {props.is_date == true ? (
              <>
                <Text
                  style={[
                    Styles.fontSize12,
                    Styles.lineHeight16,
                    Styles.poppinsMedium,
                    Styles.colorBlack,
                  ]}
                >
                  {props?.data}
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
              </>
            ) : (
              <View style={[Styles.row]}>
                <Text
                  style={[
                    Styles.fontSize12,
                    Styles.lineHeight16,
                    Styles.colorBlack,
                    Styles.interMedium,
                  ]}
                >
                  {props.is_amount == true && '₹'}
                </Text>
                <Text
                  style={[
                    Styles.fontSize12,
                    Styles.lineHeight16,
                    Styles.poppinsMedium,
                    props?.is_cancelled ? Styles.colorCGred : Styles.colorBlack,
                  ]}
                >
                  {props?.data}
                </Text>
              </View>
            )}
          </View>
        )}
      </View>
    );
  };

  return (
    <View
      style={[
        Styles.Width328,
        Styles.backgroundColorWhite,
        Styles.borderRadius16,
        Styles.borderWidth05,
        Styles.borderColorPeriwinkle,
      ]}
    >
      <LinearGradient
        start={{ x: 0, y: 0 }}
        end={{ x: 0, y: 0.85 }}
        locations={[0, 1]}
        colors={['#0F0F0F', '#29164F']}
        style={[
          // Styles.paddingHorizontal8,
          // Styles.paddingVertical12,
          Styles.borderTopLeftRadius16,
          Styles.borderTopRightRadius16,
        ]}
      >
        <TouchableOpacity
          style={[Styles.rowSpaceCenter, Styles.paddingHorizontal8, Styles.paddingVertical12]}
          activeOpacity={props?.selected_tab == 1 ? 0.9 : 1}
          hitSlop={{ right: 10, left: 10, top: 10, bottom: 10 }}
          onPress={_handleSipDetail}
        >
          <View style={[Styles.row]}>
            <Image
              source={{ uri: data?.icon }}
              style={[
                Styles.HeightWidth40,
                Styles.marginRight8,
                Styles.backgroundColorWhite,
                Styles.alignSelfCenter,
                data?.image_type == 'round' ? Styles.borderRadius56 : Styles.borderRadius8,
                Styles.resizeModeContain,
              ]}
            />
            <View style={[Styles.Width176, Styles.alignItemsFlexStart]}>
              <Text
                style={[
                  Styles.poppinsMedium,
                  Styles.fontSize12,
                  Styles.lineHeight18,
                  Styles.colorWhite,
                  Styles.marginBottom4,
                ]}
                numberOfLines={1}
              >
                {data?.name}
              </Text>
              <Text
                style={[
                  Styles.fontSize12,
                  Styles.lineHeight16,
                  Styles.colorWhite,
                  Styles.interSemiBold,
                ]}
              >
                ₹
                <Text
                  style={[
                    Styles.poppinsSemiBold,
                    Styles.fontSize12,
                    Styles.lineHeight16,
                    Styles.colorWhite,
                  ]}
                >
                  {_formatToRupees(data?.amount)}
                </Text>
              </Text>
            </View>
          </View>
          {props?.selected_tab == 1 && (
            <Icon name="right-arrow" size={scaleWidth(20)} color={COLORS.WHITE} />
          )}
        </TouchableOpacity>
      </LinearGradient>
      {props.selected_tab == 1 ? (
        <View style={[Styles.paddingHorizontal8, Styles.paddingBottom8]}>
          <SipDetail title={'SIP date'} data={data?.date} is_date={true} />

          <View
            style={[
              Styles.Height1,
              Styles.borderRadius1,
              Styles.backgroundColorLightPurple,
              Styles.marginVertical8,
            ]}
          />

          <View style={[Styles.rowSpaceCenter]}>
            <TouchableOpacity activeOpacity={0.7} onPress={() => _handleSipButton(1)}>
              <Text
                style={[
                  Styles.fontSize12,
                  Styles.lineHeight24,
                  Styles.poppinsMedium,
                  Styles.colorPrimary,
                ]}
              >
                Cancel SIP
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              activeOpacity={0.7}
              style={[
                Styles.borderWidth1,
                Styles.borderColorPrimary,
                Styles.borderRadius56,
                Styles.paddingHorizontal24,
                Styles.paddingVertical8,
              ]}
              onPress={() => _handleSipButton(2)}
            >
              <Text
                style={[
                  Styles.fontSize12,
                  Styles.lineHeight24,
                  Styles.poppinsMedium,
                  Styles.colorPrimary,
                ]}
              >
                Edit SIP
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      ) : props.selected_tab == 2 ? (
        <View style={[Styles.paddingHorizontal8, Styles.paddingBottom8]}>
          <SipDetail title={'SIP date'} data={data.sip_date} is_date={true} />
          <SipDetail title={'Total Amount'} data={_formatToRupees(data.amount)} is_amount={true} />
          <SipDetail title={'Status'} data={data.status} is_status={true} />
        </View>
      ) : (
        <View style={[Styles.paddingHorizontal8, Styles.paddingBottom8]}>
          <SipDetail title={'Created on'} data={data.created_on} />
          <SipDetail title={'SIP date'} data={data.sip_date} is_date={true} />
          <SipDetail title={'Cancelled on'} data={data.cancelled_on} is_cancelled={true} />
          <View
            style={[
              Styles.Height1,
              Styles.borderRadius1,
              Styles.backgroundColorLightPurple,
              Styles.marginVertical8,
            ]}
          />

          <View style={[Styles.alignSelfFlexEnd]}>
            <TouchableOpacity
              activeOpacity={0.7}
              style={[
                Styles.borderWidth1,
                Styles.borderColorPrimary,
                Styles.borderRadius56,
                Styles.paddingHorizontal24,
                Styles.paddingVertical8,
              ]}
              onPress={() => _handleSipButton(3)}
            >
              <Text
                style={[
                  Styles.fontSize12,
                  Styles.lineHeight24,
                  Styles.poppinsMedium,
                  Styles.colorPrimary,
                ]}
              >
                Restart SIP
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      )}
    </View>
  );
};

export default ManageSipCard;
