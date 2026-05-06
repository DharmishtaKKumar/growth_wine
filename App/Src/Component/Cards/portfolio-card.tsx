/* File : portfolio-card.tsx
 * Description :Portfolio card card component
 * Author URI : https://evoqins.com
 * Integrations : NA
 * Version : v1.1
 */
import React from 'react';
import { View, Text, TouchableOpacity, Image } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';

// manual import
import Icon from '../../../Assets/icon';
import { scaleWidth } from '../../../Helper/responsive';
import { COLORS, Styles } from '../../../Theme';
import { _formatAmount } from '../../../Helper';

// Define portfolio card props object data type
type PortfolioCardProps = {
  data: any;
  id: number;
  fundwise: boolean;
  onPress: (data: any) => void;
};

const PortfolioCard: React.FC<PortfolioCardProps> = (props: PortfolioCardProps) => {
  // Function - _handlePortfolioDetail
  const _handlePortfolioDetail = (data: any) => {
    props?.onPress(data);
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
          // Styles.paddingHorizontal8,
          // Styles.paddingVertical12,
          Styles.borderTopLeftRadius16,
          Styles.borderTopRightRadius16,
        ]}
      >
        <TouchableOpacity
          style={[Styles.rowSpaceCenter, Styles.paddingHorizontal8, Styles.paddingVertical12]}
          activeOpacity={0.9}
          hitSlop={{ right: 10, left: 10, top: 10, bottom: 10 }}
          onPress={() => _handlePortfolioDetail(props?.data)}
        >
          <View style={[Styles.row, Styles.flexOne]}>
            <Image
              source={{ uri: props?.data?.icon }}
              style={[Styles.HeightWidth40, Styles.borderRadius12, Styles.marginRight8]}
            />
            <View style={[Styles.alignItemsFlexStart, Styles.marginRight4, Styles.flexOne]}>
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
                {props?.data?.investment_type_name}
              </Text>
              <View
                style={[
                  Styles.backgroundColorLavender,
                  Styles.center,
                  Styles.paddingVertical4,
                  Styles.paddingHorizontal12,
                  Styles.borderRadius32,
                ]}
              >
                <Text
                  style={[
                    Styles.poppinsRegular,
                    Styles.fontSize10,
                    Styles.lineHeight13,
                    Styles.colorWhite,
                  ]}
                >
                  {props?.data?.type_text}
                </Text>
              </View>
            </View>
          </View>

          <Icon name="right-arrow" size={scaleWidth(20)} color={COLORS.WHITE} />
        </TouchableOpacity>
      </LinearGradient>

      <View style={[Styles.paddingHorizontal16]}>
        {props?.data?.type == 'Goal' && (
          <View style={[Styles.marginTop8]}>
            <Text
              style={[
                Styles.poppinsRegular,
                Styles.fontSize10,
                Styles.lineHeight12,
                Styles.colorPureBlack,
              ]}
            >
              Goal Progress
            </Text>
            <View style={[Styles.rowCenter]}>
              <View
                style={[
                  Styles.flexOne,
                  Styles.Height6,
                  Styles.backgroundAmercianSilver,
                  Styles.marginVertical6,
                  Styles.borderRadius10,
                  Styles.overFlow,
                  Styles.marginRight8,
                ]}
              >
                <LinearGradient
                  colors={['#0E795E', '#04B488']}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 0 }}
                  style={[{ width: `${props?.data?.goal_progress}%` }, Styles.Height6]}
                />
              </View>
              <Text
                style={[
                  Styles.poppinsMedium,
                  Styles.fontSize12,
                  Styles.lineHeight14,
                  Styles.colorPureBlack,
                ]}
              >
                {props?.data?.goal_progress}%
              </Text>
            </View>
          </View>
        )}
        {/* {!(props.id == 1 && props.fundwise == true) && (
          <View style={[Styles.rowSpaceCenter, Styles.marginVertical8]}>
            <Text
              style={[
                Styles.poppinsRegular,
                Styles.fontSize10,
                Styles.lineHeight12,
                Styles.colorPureBlack,
              ]}
            >
              SIP status
            </Text>
            <View
              style={[
                Styles.paddingHorizontal10,
                Styles.paddingVertical2,
                Styles.borderRadius10,
                props?.data?.sip_status == 'Completed'
                  ? Styles.backgroundColorLightGreen
                  : props?.data?.sip_status == 'Processing'
                  ? Styles.backgroundColorLightBlue
                  : Styles.backgroundColorLightishGrey,
              ]}
            >
              <Text
                style={[
                  Styles.poppinsMedium,
                  Styles.fontSize10,
                  Styles.lineHeight12,
                  props?.data?.sip_status == 'Completed'
                    ? Styles.colorPureBlack
                    : props?.data?.sip_status == 'Processing'
                    ? Styles.colorDarkBlue
                    : Styles.colorDarkGray,
                ]}
              >
                {props?.data?.sip_status}
              </Text>
            </View>
          </View>
        )} */}
        <View style={[Styles.rowSpaceCenter, Styles.marginBottom8, Styles.marginTop8]}>
          <Text
            style={[
              Styles.poppinsRegular,
              Styles.fontSize10,
              Styles.lineHeight12,
              Styles.colorPureBlack,
            ]}
          >
            Invested
          </Text>
          <Text
            style={[
              Styles.poppinsMedium,
              Styles.fontSize12,
              Styles.lineHeight14,
              Styles.colorPureBlack,
            ]}
          >
            <Text style={[Styles.interMedium]}>₹</Text>
            {_formatAmount(props?.data?.invested_amount)}
          </Text>
        </View>
        <View style={[Styles.rowSpaceCenter, Styles.marginBottom8]}>
          <Text
            style={[
              Styles.poppinsRegular,
              Styles.fontSize10,
              Styles.lineHeight12,
              Styles.colorPureBlack,
            ]}
          >
            Current
          </Text>
          <Text
            style={[
              Styles.poppinsMedium,
              Styles.fontSize12,
              Styles.lineHeight14,
              Styles.colorPureBlack,
            ]}
          >
            <Text style={[Styles.interMedium]}>₹</Text>
            {_formatAmount(props?.data?.current_amount)}
          </Text>
        </View>
        <View style={[Styles.rowSpaceCenter, Styles.marginBottom8]}>
          <Text
            style={[
              Styles.poppinsRegular,
              Styles.fontSize10,
              Styles.lineHeight12,
              Styles.colorPureBlack,
            ]}
          >
            Returns
          </Text>
          <View style={[Styles.rowCenter]}>
            <Text
              style={[
                Styles.poppinsMedium,
                Styles.fontSize12,
                Styles.lineHeight14,
                Styles.colorPureBlack,
                Styles.marginRight4,
              ]}
            >
              <Text style={[Styles.interMedium]}>₹</Text>
              {_formatAmount(props?.data?.returns_amount)}
            </Text>
            <View
              style={[
                Styles.rowCenter,
                Styles.backgroundColorLeafGreen,
                Styles.paddingVertical2,
                Styles.paddingHorizontal4,
                Styles.center,
                Styles.borderRadius32,
              ]}
            >
              <Icon name="graph-up" size={scaleWidth(12)} color={COLORS.GREEN} />
              <Text
                style={[
                  Styles.poppinsMedium,
                  Styles.fontSize8,
                  Styles.lineHeight12,
                  Styles.colorGreen,
                  Styles.marginLeft4,
                ]}
              >
                {props?.data?.returns_percentage}%
              </Text>
            </View>
          </View>
        </View>
        {!(props.id == 1 && props.fundwise == true) && (
          <View style={[Styles.rowSpaceCenter, Styles.marginBottom8]}>
            <Text
              style={[
                Styles.poppinsRegular,
                Styles.fontSize10,
                Styles.lineHeight12,
                Styles.colorPureBlack,
              ]}
            >
              XIRR
            </Text>
            <Text
              style={[
                Styles.poppinsMedium,
                Styles.fontSize12,
                Styles.lineHeight14,
                Styles.colorSuccessGreen,
              ]}
            >
              {props?.data?.xirr}%
            </Text>
          </View>
        )}
      </View>
    </View>
  );
};

export default PortfolioCard;
