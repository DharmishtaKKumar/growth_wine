/* File : manage-sip-card.tsx
 * Description :Manage sip card card component
 * Author URI : https://evoqins.com
 * Integrations : @react-native-clipboard/clipboard
 * Version : v1.1
 */
import React, { useEffect, useState } from 'react';
import { View, Text, Image, TouchableOpacity } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';

//manual imports
import { COLORS, Styles } from '../../../Theme';
import Icon from '../../../Assets/icon';
import { scaleWidth } from '../../../Helper/responsive';
import { _formatToRupees } from '../../../Helper/converter';

type ManageSipCardProps = {
  data: any;
  onPress: () => void;
};

// Define drawer item props object type
type SipDetailProps = {
  title: string;
  data: string;
  edit: string;
  email: boolean;
};

const ManageSipCard: React.FC<ManageSipCardProps> = (props: ManageSipCardProps) => {
  // useState variable
  const [data, setData] = useState<any>(props.data);

  useEffect(() => {
    setData(props.data);
  }, []);

  // INLINE- COMPONENT drawer
  const SipDetail = (props: SipDetailProps) => {
    return (
      <View style={[Styles.row, Styles.spaceBetween, Styles.paddingTop8]}>
        <Text
          style={[Styles.fontSize12, Styles.lineHeight16, Styles.poppinsRegular, Styles.colorBlack]}
        >
          {props.title}
        </Text>

        <Text
          style={[Styles.fontSize12, Styles.lineHeight16, Styles.poppinsMedium, Styles.colorBlack]}
        >
          {props.data}
        </Text>
      </View>
    );
  };

  //INLINE - COMPONENT
  const SIP_INFO = (props: SipDetailProps) => {
    <View style={[Styles.rowSpaceCenter]}>
      <Text
        style={[
          Styles.poppinsMedium,
          Styles.fontSize10,
          Styles.lineHeight12,
          Styles.colorPureBlack,
        ]}
      >
        SIP status
      </Text>
    </View>;
  };

  return (
    <View
      style={[
        Styles.Width328,
        Styles.backgroundColorWhite,
        Styles.borderRadius16,
        Styles.borderWidth05,
        Styles.borderColorLightishPurple,
        Styles.cardShadow,
      ]}
    >
      <LinearGradient
        start={{ x: 0, y: 0 }}
        end={{ x: 0, y: 0.85 }}
        locations={[0, 1]}
        colors={['#0F0F0F', '#29164F']}
        style={[
          Styles.paddingHorizontal8,
          Styles.paddingVertical12,
          Styles.borderTopLeftRadius16,
          Styles.borderTopRightRadius16,
        ]}
      >
        <TouchableOpacity
          style={[Styles.rowSpaceCenter]}
          activeOpacity={0.9}
          hitSlop={{ right: 10, left: 10, top: 10, bottom: 10 }}
        >
          <View style={[Styles.row]}>
            <Image
              source={data.image}
              style={[
                Styles.HeightWidth40,
                Styles.marginRight8,
                Styles.backgroundColorWhite,
                Styles.alignSelfCenter,
                data.image_type == 'round' ? Styles.borderRadius56 : Styles.borderRadius8,
                { resizeMode: 'contain' },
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
                {data.name}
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
                  {_formatToRupees(data.amount)}
                </Text>
              </Text>
            </View>
          </View>

          <Icon name="right-arrow" size={scaleWidth(20)} color={COLORS.WHITE} />
        </TouchableOpacity>
      </LinearGradient>
      {props.selected_tab == 1 ? (
        <View style={[Styles.paddingHorizontal8, Styles.paddingBottom8]}>
          <SipDetail title={'SIP date'} data={data.sip_date} />
        </View>
      ) : props.selected_tab == 2 ? (
        <View style={[Styles.paddingHorizontal8, Styles.paddingBottom8]}>
          <SipDetail title={'SIP date'} data={data.sip_date} />
        </View>
      ) : (
        <View style={[Styles.paddingHorizontal8, Styles.paddingBottom8]}>
          <SipDetail title={'SIP date'} data={data.sip_date} />
        </View>
      )}
    </View>
  );
};

export default ManageSipCard;
