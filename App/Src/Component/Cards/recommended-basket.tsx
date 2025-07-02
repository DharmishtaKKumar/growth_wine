/*
 *   File : risk-profile-card.tsx
 *   Author URI : https://evoqins.com
 *   Description : component for list of risk profile card
 *   Integrations : null
 *   Version : v1.1
 */

import React, { useContext } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';

//manual import
import { Styles } from '../../../Theme';
import BasketCard from './basket-card';
import { AuthContext } from '../../../Navigator/router';
interface AuthContextProps {
  logIn: () => void;
  signIn: () => void;
}

// const RecommendedBasketCard: React.FC<RiskProfileCardProps> = (props: RiskProfileCardProps) => {
const RecommendedBasketCard: React.FC = () => {
  // navigation declaration
  const { signIn } = useContext<AuthContextProps>(AuthContext);

  const _handleSkip = () => {
    signIn();
  };

  return (
    <View
      style={[
        Styles.Width360,
        Styles.justifyCenter,
        Styles.backgroundColorWhite,
        Styles.paddingVertical16,
        Styles.paddingHorizontal16,
        Styles.borderTopLeftRadius24,
        Styles.borderTopRightRadius24,
      ]}
    >
      <View style={[Styles.row, Styles.justifyCenter]}>
        <View style={[Styles.Width264, Styles.paddingLeft10]}>
          <Text
            style={[
              Styles.poppinsSemiBold,
              Styles.fontSize14,
              Styles.lineHeight20,
              Styles.colorBlack,
            ]}
          >
            Recommended Baskets
          </Text>
        </View>

        <TouchableOpacity
          activeOpacity={0.7}
          onPress={() => _handleSkip()}
          style={[Styles.paddingRight10]}
        >
          <Text
            style={[
              Styles.poppinsMedium,
              Styles.fontSize12,
              Styles.lineHeight24,
              Styles.colorPrimary,
              {
                textDecorationLine: 'underline',
              },
            ]}
          >
            Skip for now
          </Text>
        </TouchableOpacity>
      </View>

      <Text
        style={[
          Styles.paddingTop4,
          Styles.poppinsRegular,
          Styles.fontSize12,
          Styles.lineHeight16,
          Styles.colorBlack,
        ]}
      >
        We’ve curated an investment basket that aligns with your score.
      </Text>

      <BasketCard />
    </View>
  );
};
export default RecommendedBasketCard;
