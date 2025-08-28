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

type RecommendedBasketModal = {
  onSkip: () => void;
  onView: () => void;
};

const RecommendedBasket: React.FC<RecommendedBasketModal> = (props: RecommendedBasketModal) => {
  return (
    <Modal
      statusBarTranslucent={true}
      animationInTiming={2000}
      animationIn={'slideInUp'}
      backdropOpacity={0}
      style={[{ margin: 0 }]}
      isVisible={true}
    >
      <View style={[Styles.flexOne, Styles.alignItemsCenter, Styles.justifyFlexEnd]}>
        <RecommendedBasketCard onSkip={() => props.onSkip()} onViewBasket={() => props.onView()} />
      </View>
    </Modal>
  );
};

export default RecommendedBasket;
