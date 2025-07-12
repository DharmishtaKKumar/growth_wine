import { View, Text, Modal, TouchableOpacity, Image } from 'react-native';
import React from 'react';
import { COLORS, Styles } from '../../../Theme';
import { scaleWidth } from '../../../Helper/responsive';
import Icon from '../../../Assets/icon';
import Images from '../../../Assets/Images';
// props
type LoginBiometricProp = {
  show: boolean;
  sensor: boolean;
  onClose?: () => void;
};
const BiometricLoginModal: React.FC<LoginBiometricProp> = (props: LoginBiometricProp) => {
  // handle onClose
  const _onClose = () => {
    props.onClose?.();
  };

  return (
    <Modal
      statusBarTranslucent
      animationType="slide"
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
              Styles.marginTop8,
              Styles.marginBottom16,
              props.sensor == true && Styles.marginBottom36,
            ]}
          >
            Login
          </Text>

          <View style={[Styles.center, Styles.padding16, Styles.marginBottom16]}>
            <View style={[Styles.marginBottom16]}>
              <Icon name={'fingerprint'} size={scaleWidth(72)} color={COLORS.LAVENDER_LIGHT} />
            </View>
            <Text
              style={[
                Styles.poppinsRegular,
                Styles.fontSize12,
                Styles.colorBlack,
                { opacity: 0.5 },
              ]}
            >
              Touch the fingerprint sensor
            </Text>
          </View>

          <TouchableOpacity
            activeOpacity={0.8}
            style={[Styles.alignSelfFlexStart, Styles.marginBottom16]}
            onPress={_onClose}
          >
            <Text
              style={[
                Styles.poppinsMedium,
                Styles.fontSize14,
                Styles.lineHeight24,
                Styles.colorPrimary,
              ]}
            >
              Use PIN
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
};

export default BiometricLoginModal;
