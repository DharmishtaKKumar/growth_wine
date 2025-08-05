/*
 *   File : daily-alert.js
 *   Author URI : https://evoqins.com
 *   Description : modal to show daily alerts
 *   Integrations : react-native-modal
 *   Version : v1.1
 */
import React from 'react';
import { View } from 'react-native';
import Modal from 'react-native-modal';

// Manual imports
import { Styles } from '../../../Theme';
import { RecommendedBasketCard } from '../Cards';

export default function RecommendedBasket() {
  return (
    <Modal
      statusBarTranslucent={true}
      animationInTiming={2000}
      style={[{ margin: 0 }]}
      animationIn={'slideInUp'}
      backdropOpacity={0}
      isVisible={true}
    >
      <View style={[Styles.flexOne, Styles.justifyFlexEnd]}>
        <RecommendedBasketCard />
      </View>
    </Modal>
  );
}
