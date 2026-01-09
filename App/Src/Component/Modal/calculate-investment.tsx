/*
 *   File : calculate-investment.jsx
 *   Author URI : https://evoqins.com
 *   Description : calculate investment modal
 *   Integrations : NA
 *   Version : v1.1
 */
import React from 'react';
import { Modal, Text, TouchableOpacity, View } from 'react-native';
import FastImage from 'react-native-fast-image';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

// manual import
import { COLORS, Styles } from '../../../Theme';
import Images from '../../../Assets/Images';
import Icon from '../../../Assets/icon';
import { scaleWidth } from '../../../Helper/responsive';

// props
type SetBiometricProp = {
  show: boolean;
  sensor: boolean;
  onTouch?: () => void;
  onVerify?: () => void;
  onClose?: () => void;
};

const CalculateInvestmentModal: React.FC<SetBiometricProp> = (props: SetBiometricProp) => {
  const insets = useSafeAreaInsets();
  // handle onClose
  const _onClose = () => {
    props.onClose?.();
  };

  return (
    <Modal statusBarTranslucent animationType="fade" transparent visible={props.show}>
      <View
        style={[
          Styles.flexOne,
          Styles.alignItemsCenter,
          Styles.justifyFlexEnd,
          Styles.backgroundColorModal,
          { paddingBottom: insets.bottom },
        ]}
      >
        <View
          style={[
            Styles.Width352,
            Styles.padding16,
            Styles.borderTopRightRadius24,
            Styles.borderTopLeftRadius24,
            Styles.backgroundColorWhite,
            Styles.paddingBottom32,
          ]}
        >
          <TouchableOpacity
            activeOpacity={0.7}
            onPress={() => _onClose()}
            style={[Styles.alignSelfFlexEnd]}
          >
            <Icon
              name={'close'}
              size={scaleWidth(16)}
              color={COLORS.DAVY_GREY}
              style={[Styles.alignSelfFlexEnd]}
            />
          </TouchableOpacity>
          <FastImage
            source={Images.processing}
            style={[
              Styles.Height142,
              Styles.Width142,
              Styles.alignSelfCenter,
              Styles.marginTopMinus15,
            ]}
          >
            <View
              style={[
                Styles.borderWidth4,
                Styles.borderBottomWidth10,
                Styles.borderColorWhite,
                Styles.Height142,
                Styles.Width142,
              ]}
            />
          </FastImage>

          <Text
            style={[
              Styles.fontSize14,
              Styles.lineHeight28,
              Styles.poppinsSemiBold,
              Styles.colorBlack,
              Styles.textAlignCenter,
            ]}
          >
            Calculating your investment path…
          </Text>
          <Text
            style={[
              Styles.fontSize12,
              Styles.lineHeight16,
              Styles.poppinsRegular,
              Styles.colorTextGrey,
              Styles.textAlignCenter,
              Styles.paddingHorizontal16,
            ]}
          >
            {`Working out the best way to get you to your goal—just a sec!`}
          </Text>
        </View>
      </View>
    </Modal>
  );
};

export default CalculateInvestmentModal;
