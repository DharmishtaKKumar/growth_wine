import { ActivityIndicator, Image, Modal, Text, TouchableOpacity, View } from 'react-native';
import React, { useEffect } from 'react';
import ReactNativeBiometrics, { BiometryTypes } from 'react-native-biometrics';

import { COLORS, Styles } from '../../../Theme';
import Images from '../../../Assets/Images';
import Icon from '../../../Assets/icon';
import { scaleWidth } from '../../../Helper/responsive';
import { PrimaryButton } from '../Button';

// props
type SetBiometricProp = {
  show: boolean;
  sensor: boolean;
  loading: boolean;
  onVerify?: () => void;
  onSetBiometric?: () => void;
  onClose?: () => void;
};

const SetBiometric: React.FC<SetBiometricProp> = (props: SetBiometricProp) => {
  const rnBiometrics = new ReactNativeBiometrics();

  useEffect(() => {
    _handleVerify();
  }, []);

  async function _handleBiometrics() {
    try {
      const { success } = await rnBiometrics.simplePrompt({
        promptMessage: 'Verify your identity',
        fallbackPromptMessage: 'Use device passcode',
      });

      if (success) {
        console.log('Biometric verification successful');
        props.onSetBiometric?.();
        // props.onClose?.();
      } else {
        console.log('Biometric verification cancelled or failed');
        props.onClose?.();
        props.onVerify?.();
      }
    } catch (error) {
      console.warn('Biometric error:', error);
    }
  }

  // handle onClose
  const _onClose = () => {
    props.onClose?.();
  };

  // handle on select
  const _handleTouchSensor = () => {
    props.onVerify?.();
  };

  // handle continue
  const _handleVerify = async () => {
    const { available, biometryType } = await rnBiometrics.isSensorAvailable();
    console.log('biometryType', biometryType, biometryType === BiometryTypes.TouchID, available);

    if (available) {
      //do something fingerprint specific
      _handleBiometrics();
    } else {
      // dummy test cases
      // props.onSetBiometric?.();
      props.onClose?.();
    }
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
          {props.loading == true ? (
            <View style={[Styles.center, Styles.Height254]}>
              <ActivityIndicator size="small" color={COLORS.PRIMARY} />
            </View>
          ) : (
            <>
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
                  <View style={[Styles.marginBottom16]}>
                    <Icon
                      name={'fingerprint'}
                      size={scaleWidth(72)}
                      color={COLORS.LAVENDER_LIGHT}
                    />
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
              )}
              <PrimaryButton
                label="Verify"
                type={1}
                isDisabled={!props.sensor}
                loading={false}
                card={false}
                onPress={_handleTouchSensor}
              />
            </>
          )}
        </View>
      </View>
    </Modal>
  );
};

export default SetBiometric;
