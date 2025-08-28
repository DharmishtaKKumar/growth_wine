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
import { PrimaryButton } from '../Button';

type RecommendedBasketModal = {
  type: number;
  onSkip: () => void;
  onView: () => void;
  onRetake: () => void;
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
      {props.type != 1 ? (
        <View style={[Styles.flexOne, Styles.alignItemsCenter, Styles.justifyFlexEnd]}>
          <RecommendedBasketCard
            onSkip={() => props.onSkip()}
            onViewBasket={() => props.onView()}
          />
        </View>
      ) : (
        <View style={[Styles.flexOne, Styles.alignItemsCenter, Styles.justifyFlexEnd]}>
          <View
            style={[
              Styles.Width360,
              Styles.backgroundColorWhite,
              Styles.padding16,
              Styles.borderTopLeftRadius24,
              Styles.borderTopRightRadius24,
            ]}
          >
            <PrimaryButton
              type={1}
              card={false}
              loading={false}
              isDisabled={false}
              label="Retake Risk"
              onPress={() => props.onRetake()}
            />
          </View>
        </View>
      )}
    </Modal>
  );
};

export default RecommendedBasket;
