/* File : fingerprint-auth.tsx
 * Description :verify fingerprint screen
 * Author URI : https://evoqins.com
 * Integrations :NIL
 * Version : v1.1
 */
import React from 'react';
import { View, Text, Modal, TouchableOpacity } from 'react-native';
import { Styles } from '../../../Theme';
import { Image } from 'react-native';
import Images from '../../../Assets/Images';

// props
type VerifyFingerPrintProps = {
  show: boolean;
  onClose?: () => void;
};

const FingerPrintAuthModal: React.FC<VerifyFingerPrintProps> = (props: VerifyFingerPrintProps) => {
  // handle onClose
  const _onClose = () => {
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
            Styles.Width360,
            Styles.padding16,
            Styles.borderTopLeftRadius8,
            Styles.borderTopRightRadius8,
            Styles.backgroundColorWhite,
            Styles.alignItemsCenter,
          ]}
        >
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
          <TouchableOpacity
            activeOpacity={0.7}
            style={[Styles.marginTop20, Styles.marginBottom20]}
            onPress={_onClose}
          >
            <Image source={Images.biometric} style={[Styles.HeightWidth64]} />
          </TouchableOpacity>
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
      </View>
    </Modal>
  );
};

export default FingerPrintAuthModal;
