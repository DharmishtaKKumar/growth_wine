/*
 *   File :invest goal-card.tsx
 *   Author URI : https://evoqins.com
 *   Description : component for list of goal card
 *   Integrations : null
 *   Version : v1.1
 */

import React from 'react';
import { View, Text, Image, StyleSheet, TouchableOpacity } from 'react-native';

//manual import
import { COLORS, CONSTANTS, Styles } from '../../../Theme';
import { scaleHeight, scaleWidth } from '../../../Helper/responsive';
import Images from '../../../Assets/Images';
import { BasketChip } from '../Chips';
import Icon from '../../../Assets/icon';

// Define Primary button props data object
type InvestGoalData = {
  id: number;
  icon?: string;
  name?: string;
  content: string;
  highly_recommented: boolean;
  onPress: () => void;
};

    const InvestGoalCard: React.FC<InvestGoalData> = (props: InvestGoalData) => {

  //Function to move forward
  const _handleMoveForward = () => {
    props.onPress();
  };

  return (
    <View
      style={[
        Styles.flexOne,
        Styles.backgroundColorUnbleachedSilk,
        Styles.borderRadius16,
        Styles.padding16,
        Styles.Width156,
      ]}
    >
      <View style={[Styles.row, Styles.rowSpaceCenter]}>
        <Text
          style={[
            Styles.fontSize12,
            Styles.lineHeight16,
            Styles.poppinsSemiBold,
            Styles.colorBlack,
            Styles.Width116,
          ]}
        >
          Invest for your Retirement goal
        </Text>
        <TouchableOpacity activeOpacity={0.6} onPress={() => _handleMoveForward()}>
          <Icon
            name={'forward-move'}
            style={[Styles.marginLeft4]}
            size={scaleWidth(12)}
            color={COLORS.PRIMARY_COLOR}
          />
        </TouchableOpacity>
      </View>

      <View style={[Styles.paddingTop8]}>
        <Text style={[Styles.fontSize8, Styles.lineHeight10, Styles.poppinsMedium]}>
            scjkdnc
        </Text>
      </View>
    </View>
  );
};
export default InvestGoalCard;
