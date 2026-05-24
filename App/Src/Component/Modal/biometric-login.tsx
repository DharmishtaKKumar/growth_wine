/*
 *   File : slider.tsx
 *   Author URI : https://evoqins.com
 *   Description : slider component
 *   Integrations : react-native-biometrics
 *   Version : v1.1
 */

import { View, Text, Modal, TouchableOpacity, Image, ActivityIndicator } from 'react-native';
import React, { useEffect } from 'react';
import ReactNativeBiometrics, { BiometryTypes } from 'react-native-biometrics';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

// manual import
import { COLORS, Styles } from '../../../Theme';
import { scaleWidth } from '../../../Helper/responsive';
import Icon from '../../../Assets/icon';
import Images from '../../../Assets/Images';
// props
type LoginBiometricProp = {
  show: boolean;
  loading: boolean;
  onClose?: () => void;
  biometricLogin?: () => void;
};
const BiometricLoginModal: React.FC<LoginBiometricProp> = (props: LoginBiometricProp) => {
  const insets = useSafeAreaInsets();

  const rnBiometrics = new ReactNativeBiometrics();

  useEffect(() => {
    _handleVerify();
  }, []);

  // handle onClose
  const _onClose = () => {
    props.onClose?.();
  };

  async function _handleBiometrics() {
    try {
      const { success } = await rnBiometrics.simplePrompt({
        promptMessage: 'Verify your identity',
        fallbackPromptMessage: 'Use device passcode',
      });

      if (success) {
        // console.log('Biometric verification successful');
        props.biometricLogin?.();
        // props.onClose?.();
      } else {
        // console.log('Biometric verification cancelled or failed');
        props.onClose?.();
      }
    } catch (error) {
      console.warn('Biometric error:', error);
    }
  }

  const _handleVerify = async () => {
    const { available, biometryType } = await rnBiometrics.isSensorAvailable();
    console.log('biometryType', biometryType, biometryType === BiometryTypes.TouchID, available);

    if (available) {
      //do something fingerprint specific
      _handleBiometrics();
    } else {
      props.onClose?.();
    }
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
            { paddingBottom: 16 + insets.bottom },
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
                  style={[Styles.Height36, Styles.Width30, Styles.resizeModeContain]}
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
                  Styles.marginBottom36,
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
            </>
          )}
        </View>
      </View>
    </Modal>
  );
};

export default BiometricLoginModal;
