/*
 *   File : daily-alert.js
 *   Author URI : https://evoqins.com
 *   Description : modal to show daily alerts
 *   Integrations : react-native-modal
 *   Version : v1.1
 */
import React, { useState } from 'react';
import { Platform, TouchableOpacity, View } from 'react-native';
import Modal from 'react-native-modal';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

// Manual imports
import { COLORS, Styles } from '../../../Theme';
import { RecommendedBasketCard } from '../Cards';
import { PrimaryButton } from '../Button';
import Icon from '../../../Assets/icon';
import { scaleWidth } from '../../../Helper/responsive';

type RecommendedBasketModal = {
  show: boolean;
  type: number;
  basketData: any;
  onSkip: () => void;
  onView: (id: number) => void;
  onRetake: () => void;
  onPressBack: () => void;
};

const RecommendedBasket: React.FC<RecommendedBasketModal> = (props: RecommendedBasketModal) => {
  const [showBack, setShowBack] = useState(false);
  const insets = useSafeAreaInsets();
  return (
    <Modal
      animationInTiming={2000}
      animationIn={'slideInUp'}
      backdropOpacity={0}
      style={[{ margin: 0 }]}
      isVisible={props.show}
      onBackButtonPress={props.onPressBack}
      onModalShow={() => setShowBack(true)}
      onModalHide={() => setShowBack(false)}
    >
      <View style={[Styles.flexOne, Styles.alignItemsCenter]}>
        {showBack && (
          <View
            style={[
              Styles.paddingVertical16,
              Styles.paddingHorizontal16,
              Styles.alignSelfFlexStart,
              Platform.OS === 'ios' && { paddingTop: insets.top + 16 },
            ]}
          >
            <TouchableOpacity
              hitSlop={{ top: 10, left: 10, right: 10, bottom: 10 }}
              onPress={props.onPressBack}
            >
              <Icon name="back-arrow" size={scaleWidth(20)} color={COLORS.WHITE} />
            </TouchableOpacity>
          </View>
        )}
        {props.type == 1 ? (
          <View style={[Styles.flexOne, Styles.alignItemsCenter, Styles.justifyFlexEnd]}>
            <RecommendedBasketCard
              basketData={props.basketData}
              onSkip={() => props.onSkip()}
              onViewBasket={(id: number) => props.onView(id)}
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
      </View>
    </Modal>
  );
};

export default RecommendedBasket;
