/* File : home-dashboard.tsx
 * Description : home dashboard card component
 * Author URI : https://evoqins.com
 * Integrations : NA
 * Version : v1.1
 */

import { View, Text, TouchableOpacity } from 'react-native';
import React from 'react';

// manual import
import { COLORS, Styles } from '../../../Theme';
import Icon from '../../../Assets/icon';
import { scaleWidth } from '../../../Helper/responsive';
import { _formatAmount, _formatToRupees } from '../../../Helper';

type HomeDashboardProp = {
  type: number;
  currentValue: string | number;
  oneDayReturn: string | number;
  oneDayReturnPercentage: string;
  investedAmount: string | number;
  returnAmount: string | number;
  returnPercentage: string;
  xirrStatus: boolean;
  onClick?: () => void;
};
const HomeDashboardCard: React.FC<HomeDashboardProp> = (props: HomeDashboardProp) => {
  // Function - handle xirr
  const _handleXirr = () => {
    props.onClick?.();
  };

  return (
    <View
      style={[
        Styles.Width320,
        Styles.backgroundColorWhite,
        Styles.padding12,
        Styles.borderRadius16,
      ]}
    >
      <View
        style={[
          Styles.borderBottomWidth1,
          Styles.paddingBottom12,
          Styles.borderBottomColorLightPink,
          Styles.marginBottom6,
        ]}
      >
        <Text
          style={[
            Styles.poppinsRegular,
            Styles.colorPureBlack,
            Styles.fontSize10,
            Styles.lineHeight12,
            Styles.paddingBottom4,
          ]}
        >
          Current
        </Text>
        <View style={[Styles.rowCenter]}>
          <Text
            style={[
              Styles.poppinsSemiBold,
              Styles.colorBlack,
              Styles.fontSize14,
              Styles.lineHeight20,
            ]}
          >
            <Text style={[Styles.interSemiBold]}>₹</Text>
            {_formatAmount(props.currentValue ?? 0)}
          </Text>
          <View
            style={[
              Styles.rowCenter,
              Styles.marginLeft8,
              Styles.backgroundColorLavenderPink,
              Styles.center,
              Styles.paddingHorizontal8,
              Styles.borderRadius56,
            ]}
          >
            <Text
              style={[
                Styles.poppinsRegular,
                Styles.colorPureBlack,
                Styles.fontSize10,
                Styles.lineHeight12,
                Styles.marginRight4,
              ]}
            >
              1D returns
            </Text>
            <View style={[Styles.rowCenter]}>
              <Text
                style={[
                  Styles.poppinsMedium,
                  Styles.colorBlack,
                  Styles.fontSize10,
                  Styles.lineHeight18,
                  Styles.marginRight2,
                ]}
              >
                <Text style={[Styles.interMedium]}>₹</Text>
                {_formatToRupees(props.oneDayReturn)}
              </Text>
              <Icon
                name={'graph-up'}
                size={scaleWidth(12)}
                color={COLORS.GREEN}
                style={[Styles.marginRight4]}
              />
              <Text
                style={[
                  Styles.poppinsMedium,
                  Styles.colorGreen,
                  Styles.fontSize10,
                  Styles.lineHeight18,
                  Styles.marginRight2,
                ]}
              >
                {props.oneDayReturnPercentage}
              </Text>
            </View>
          </View>
        </View>
      </View>

      <View style={[Styles.rowSpaceCenter]}>
        <View style={[Styles.alignItemsFlexStart]}>
          <Text
            style={[
              Styles.poppinsRegular,
              Styles.colorPureBlack,
              Styles.fontSize10,
              Styles.lineHeight12,
              Styles.paddingBottom4,
            ]}
          >
            Invested
          </Text>
          <Text
            style={[
              Styles.poppinsMedium,
              Styles.colorBlack,
              Styles.fontSize14,
              Styles.lineHeight20,
            ]}
          >
            <Text style={[Styles.interMedium]}>₹</Text>
            {_formatAmount(props.investedAmount ?? 0)}
          </Text>
        </View>
        <View style={[Styles.alignItemsCenter]}>
          <Text
            style={[
              Styles.poppinsRegular,
              Styles.colorPureBlack,
              Styles.fontSize10,
              Styles.lineHeight12,
              Styles.paddingBottom4,
            ]}
          >
            Returns
          </Text>
          <Text
            style={[
              Styles.poppinsMedium,
              Styles.colorBlack,
              Styles.fontSize14,
              Styles.lineHeight20,
            ]}
          >
            <Text style={[Styles.interMedium]}>₹</Text>
            {_formatAmount(props.returnAmount ?? 0)}
          </Text>
        </View>
        <View style={[Styles.alignItemsCenter]}>
          <TouchableOpacity activeOpacity={0.8} style={[Styles.row]} onPress={_handleXirr}>
            <Text
              style={[
                Styles.poppinsRegular,
                Styles.colorPureBlack,
                Styles.fontSize10,
                Styles.lineHeight12,
                Styles.paddingBottom4,
              ]}
            >
              {props.xirrStatus == true ? 'XIRR ' : 'Absolute '}(%)
            </Text>
            <Icon
              name={'up-down-arrow'}
              size={scaleWidth(12)}
              color={COLORS.PRIMARY}
              style={[Styles.marginRight4]}
            />
          </TouchableOpacity>
          <View style={[Styles.rowCenter]}>
            <Icon
              name={'graph-up'}
              size={scaleWidth(14)}
              color={COLORS.GREEN}
              style={[Styles.marginRight4]}
            />
            <Text
              style={[
                Styles.poppinsMedium,
                Styles.colorGreen,
                props.type == 1 ? Styles.fontSize14 : Styles.fontSize12,
                props.type == 1 ? Styles.lineHeight20 : Styles.lineHeight12,
              ]}
            >
              {props.returnPercentage}
            </Text>
          </View>
        </View>
      </View>
    </View>
  );
};

export default HomeDashboardCard;
