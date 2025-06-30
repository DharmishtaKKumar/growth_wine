import { Image, Modal, Text, TouchableOpacity, View } from 'react-native';
import React from 'react';
import { COLORS, Styles } from '../../../Theme';
import Images from '../../../Assets/Images';
import Icon from '../../../Assets/icon';
import { scaleWidth } from '../../../Helper/responsive';
import { PrimaryButton } from '../Button';

// props
type SetBiometricProp = {
  show: boolean;
  sensor: boolean;
  onTouch?: () => void;
  onVerify?: () => void;
  onClose?: () => void;
};

const SetBiometric: React.FC<SetBiometricProp> = (props: SetBiometricProp) => {
  // handle onClose
  const _onClose = () => {
    props.onClose?.();
  };

  // handle on select
  const _handleTouchSensor = () => {
    props.onTouch?.();
  };

  // handle continue
  const _handleVerify = () => {
    props.onVerify?.();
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
              Styles.marginVertical16,
              props.sensor == true && Styles.marginBottom36,
            ]}
          >
            Set Biometrics
          </Text>
          {props.sensor == false && (
            <View style={[Styles.center, Styles.padding16, Styles.marginBottom16]}>
              <TouchableOpacity
                activeOpacity={0.8}
                style={[Styles.marginBottom16]}
                onPress={_handleTouchSensor}
              >
                <Icon name={'fingerprint'} size={scaleWidth(72)} color={COLORS.LAVENDER_LIGHT} />
              </TouchableOpacity>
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
          )}
          <PrimaryButton
            label="Verify"
            type={1}
            isDisabled={!props.sensor && false}
            loading={false}
            card={false}
            onPress={_handleVerify}
          />
        </View>
      </View>
    </Modal>
  );
};

export default SetBiometric;
