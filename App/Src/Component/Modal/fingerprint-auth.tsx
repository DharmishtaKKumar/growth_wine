/* File : fingerprint-auth.tsx
 * Description :verify fingerprint screen
 * Author URI : https://evoqins.com
 * Integrations :react-native-biometrics
 * Version : v1.1
 */
import React, { useEffect } from 'react';
import { View, Text, Modal, ActivityIndicator } from 'react-native';
import { COLORS, Styles } from '../../../Theme';
import { Image } from 'react-native';
import Images from '../../../Assets/Images';
import ReactNativeBiometrics, { BiometryTypes } from 'react-native-biometrics';

// props
type VerifyFingerPrintProps = {
  show: boolean;
  loading: boolean;
  onClose?: () => void;
  onEnable?: () => void;
};

const FingerPrintAuthModal: React.FC<VerifyFingerPrintProps> = (props: VerifyFingerPrintProps) => {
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
        console.log('Biometric verification successful');
        props.onEnable?.();
        // props.onClose?.();
      } else {
        console.log('Biometric verification cancelled or failed');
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
            Styles.Width360,
            Styles.padding16,
            Styles.borderTopLeftRadius8,
            Styles.borderTopRightRadius8,
            Styles.backgroundColorWhite,
            Styles.alignItemsCenter,
          ]}
        >
          {props.loading == true ? (
            <View style={[Styles.center, Styles.Height254]}>
              <ActivityIndicator size="small" color={COLORS.PRIMARY} />
            </View>
          ) : (
            <View style={[Styles.alignItemsCenter]}>
              <Text
                style={[
                  Styles.marginTop4,
                  Styles.poppinsSemiBold,
                  Styles.fontSize16,
                  Styles.lineHeight20,
                  Styles.colorBlack,
                  Styles.marginBottom20,
                ]}
              >
                Verify biometric
              </Text>
              <View style={[Styles.marginTop20, Styles.marginBottom20]}>
                <Image source={Images.biometric} style={[Styles.HeightWidth64]} />
              </View>
              <Text
                style={[
                  Styles.marginTop2,
                  Styles.poppinsMedium,
                  Styles.fontSize12,
                  Styles.lineHeight16,
                  Styles.colorBlack,
                  Styles.marginBottom70,
                ]}
              >
                Touch the fingerprint sensor
              </Text>
            </View>
          )}
        </View>
      </View>
    </Modal>
  );
};

export default FingerPrintAuthModal;
