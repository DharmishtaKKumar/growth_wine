/*
 *   File : risk-profile-card.tsx
 *   Author URI : https://evoqins.com
 *   Description : component for list of risk profile card
 *   Integrations : null
 *   Version : v1.1
 */

import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

//manual import
import { COLORS, CONSTANTS } from '../../../Theme';
import { scaleHeight, scaleWidth } from '../../../Helper/responsive';
import BasketCard from './basket-card';
import { StackNavigationProp } from '@react-navigation/stack';
import { useNavigation } from '@react-navigation/native';

// Define the parameter types for each screen in the stack
type RootStackParamList = Record<string, undefined>;

// Define the navigation prop type
type NavigationType = StackNavigationProp<RootStackParamList>;

// const RecommendedBasketCard: React.FC<RiskProfileCardProps> = (props: RiskProfileCardProps) => {
const RecommendedBasketCard: React.FC = () => {

   // navigation declaration
    const navigation = useNavigation<NavigationType>();
  
  const _handleSkip = () => {
  navigation.navigate('home');
  };

  return (
    <View style={styles.container}>
      <View style={{ justifyContent: 'space-between', flexDirection: 'row' }}>
        <View style={{ width: 276 }}>
          <Text style={styles.recommendedBasketText}>Recommended Baskets</Text>
        </View>

        <TouchableOpacity activeOpacity={0.7} onPress={() => _handleSkip()}>
          <Text style={styles.skipForNow}>Skip for now</Text>
        </TouchableOpacity>
      </View>

      <Text style={styles.subHeading}>
        We’ve curated an investment basket that aligns with your score.
      </Text>

      <BasketCard />
    </View>
  );
};
export default RecommendedBasketCard;

const styles = StyleSheet.create({
  container: {
    width: scaleWidth(360),
    justifyContent: 'flex-end',
    backgroundColor: COLORS.WHITE,
    paddingVertical: scaleWidth(16),
    paddingHorizontal: scaleWidth(16),
    borderTopLeftRadius: scaleWidth(24),
    borderTopRightRadius: scaleWidth(24),
  },
  recommendedBasketText: {
    fontFamily: CONSTANTS.Fonts.semiBold,
    fontSize: scaleWidth(14),
    lineHeight: scaleWidth(20),
    color: COLORS.BLACK,
  },
  skipForNow: {
    fontFamily: CONSTANTS.Fonts.medium,
    fontSize: scaleWidth(12),
    lineHeight: scaleWidth(24),
    color: COLORS.PRIMARY,
    textDecorationLine: 'underline',
  },
  subHeading: {
    paddingTop: scaleHeight(4),
    fontFamily: CONSTANTS.Fonts.regular,
    fontSize: scaleWidth(12),
    lineHeight: scaleWidth(16),
    color: COLORS.BLACK,
  },
});
