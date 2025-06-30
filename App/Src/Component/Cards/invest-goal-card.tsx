/*
 *   File :invest goal-card.tsx
 *   Author URI : https://evoqins.com
 *   Description : component for list of goal card
 *   Integrations : null
 *   Version : v1.1
 */

import React from 'react';
import { View, Text, TouchableOpacity, Image } from 'react-native';

//manual import
import { COLORS, Styles } from '../../../Theme';
import { scaleWidth } from '../../../Helper/responsive';
import Icon from '../../../Assets/icon';
import Images from '../../../Assets/Images';

// Define Primary button props data object
type InvestGoalData = {
  id: number;
  icon?: string;
  name?: string;
  content: string;
  recommended: boolean;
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
        Styles.backgroundColorMacaroni,
        Styles.borderRadius16,
        Styles.Width156,
      ]}
    >
      <View style={[Styles.backgroundColorUnbleachedSilk, Styles.borderRadius16]}>
        <View
          style={[
            Styles.row,
            Styles.paddingHorizontal16,
            Styles.paddingTop16,
            Styles.rowSpaceCenter,
          ]}
        >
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

        <View style={[Styles.paddingTop8, Styles.paddingHorizontal16]}>
          <Text
            style={[
              Styles.fontSize8,
              Styles.lineHeight10,
              Styles.poppinsMedium,
              Styles.colorOrange,
              Styles.paddingVertical4,
              Styles.paddingHorizontal8,
              Styles.backgroundColorWhite,
              Styles.borderRadius24,
            ]}
          >
            2M people invested here
          </Text>
        </View>
        <Image
          source={Images.goal_image}
          style={[Styles.alignSelfFlexEnd, Styles.borderBottomRightRadius16]}
        />
      </View>
      {
        // props.recommended == true &&
        <View
          style={[
            { height: 30 },
            Styles.row,
            Styles.center,
            Styles.paddingVertical4,
            Styles.backgroundColorMacaroni,
            Styles.borderBottomLeftRadius16,
            Styles.borderBottomRightRadius16,
          ]}
        >
          <Image source={Images.fire} style={[Styles.HeightWidth16]} />
          <Text
            style={[
              Styles.fontSize8,
              Styles.lineHeight10,
              Styles.poppinsRegular,
              Styles.colorBlack,
            ]}
          >
            Highly recommended
          </Text>
        </View>
      }
    </View>
  );
};
export default InvestGoalCard;
