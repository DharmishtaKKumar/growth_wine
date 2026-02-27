import { Image, Modal, Text, TouchableOpacity, View } from 'react-native';
import React from 'react';
import { COLORS, Styles } from '../../../Theme';
import Images from '../../../Assets/Images';
import { scaleWidth } from '../../../Helper/responsive';
import Icon from '../../../Assets/icon';
import { PrimaryButton } from '../Button';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

// props
type EnableBiometricModalProps = {
  show: boolean;
  onSelect?: () => void;
  onClose?: () => void;
  onContinue?: () => void;
};

const EnableBiometricModal: React.FC<EnableBiometricModalProps> = (
  props: EnableBiometricModalProps,
) => {
  const insets = useSafeAreaInsets();

  // handle onClose
  const _onClose = () => {
    props.onClose?.();
  };

  // handle on select
  const _handleSetBiometrics = () => {
    props.onSelect?.();
    props.onClose?.();
  };

  // handle continue
  const _handleContinue = () => {
    props.onContinue?.();
    props.onClose?.();
  };

  return (
    <Modal
      statusBarTranslucent
      animationType="fade"
      transparent
      visible={props.show}
      onRequestClose={_onClose}
    >
      <View
        style={[
          Styles.flexOne,
          Styles.alignItemsCenter,
          Styles.justifyFlexEnd,
          Styles.backgroundColorModal,
        ]}
      >
        <View
          style={[
            Styles.Width352,
            Styles.padding16,
            Styles.borderTopLeftRadius24,
            Styles.borderTopRightRadius24,
            Styles.backgroundColorWhite,
            { paddingBottom: insets.bottom },
          ]}
        >
          <View style={[Styles.rowSpace]}>
            {/* logo */}
            <Image
              source={Images.logo}
              style={[Styles.Height36, Styles.Width30]}
              resizeMode="contain"
            />
            <TouchableOpacity activeOpacity={0.8} onPress={_onClose}>
              <Icon name={'close'} size={scaleWidth(16)} color={COLORS.TEXT_GREY} />
            </TouchableOpacity>
          </View>
          <Text
            style={[
              Styles.poppinsBold,
              Styles.fontSize18,
              Styles.lineHeight28,
              Styles.colorBlack,
              Styles.marginTop16,
            ]}
          >
            Enable Biometrics
          </Text>
          <Text
            style={[
              Styles.poppinsRegular,
              Styles.fontSize14,
              Styles.lineHeight20,
              Styles.colorBlack,
              Styles.marginTop4,
              Styles.marginBottom8,
            ]}
          >
            If you enable biometrics, you dont need to enter your pin when you login
          </Text>
          <View style={[Styles.marginVertical16]}>
            <PrimaryButton
              label="Set biometrics"
              type={1}
              isDisabled={false}
              loading={false}
              card={false}
              onPress={_handleSetBiometrics}
            />
          </View>
          <View style={[Styles.marginBottom16]}>
            <PrimaryButton
              label="Not now"
              type={2}
              isDisabled={false}
              loading={false}
              card={false}
              onPress={_handleContinue}
            />
          </View>
        </View>
      </View>
    </Modal>
  );
};

export default EnableBiometricModal;
