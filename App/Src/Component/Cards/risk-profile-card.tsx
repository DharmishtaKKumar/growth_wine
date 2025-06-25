/*
 *   File : risk-profile-card.tsx
 *   Author URI : https://evoqins.com
 *   Description : component for list of risk profile card
 *   Integrations : null
 *   Version : v1.1
 */

import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';

//manual import
import { Styles } from '../../../Theme';
type RiskProfileCardProps = {
  items: undefined;
};

const RiskProfileCard: React.FC<RiskProfileCardProps> = (props: RiskProfileCardProps) => {
  const _handleContinue = () => {
    props.onSubmit();
  };

  return (
    <View
      style={[
        Styles.justifyFlexEnd,
        Styles.backgroundColorWhite,
        Styles.paddingVertical24,
        Styles.borderTopLeftRadius24,
        Styles.borderTopRightRadius24,
      ]}
    >
      <Text
        style={[
          Styles.poppinsSemiBold,
          Styles.fontSize18,
          Styles.lineHeight20,
          Styles.colorBlack,
          Styles.textAlignCenter,
        ]}
      >
        Know your risk vibe
      </Text>

      <View style={[Styles.paddingTop12, Styles.paddingHorizontal30]}>
        <Text
          style={[
            Styles.poppinsRegular,
            Styles.fontSize14,
            Styles.lineHeight20,
            Styles.colorLightBlack,
            Styles.textAlignCenter,
          ]}
        >
          Take a quick quiz to discover your risk profile and get investment options that match your
          vibe.
        </Text>
      </View>
      <View
        style={[
          Styles.paddingVertical16,
          Styles.backgroundPrimaryColor,
          Styles.borderRadius56,
          Styles.marginTop36,
          Styles.marginRight16,
          Styles.marginLeft16,
          Styles.marginBottom16,
        ]}
      >
        <TouchableOpacity
            activeOpacity={[Styles.activeOpacity]}
            onPress={() => _handleContinue()}
            style={[
              Styles.backgroundPrimaryColor,
              Styles.borderRadius56,
            ]}
          >
            <Text
              style={[
                Styles.poppinsMedium,
                Styles.fontSize16,
                Styles.lineHeight24,
                Styles.colorWhite,
                Styles.textAlignCenter,
              ]}
            >
              Continue
            </Text>
          </TouchableOpacity>
      </View>
    </View>
  );
};
export default RiskProfileCard;
