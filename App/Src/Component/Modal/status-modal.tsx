import React, { useEffect, useState } from 'react';
import { View, Text, Modal, ImageBackground, TouchableOpacity } from 'react-native';
import { PrimaryButton } from '../Button';
import { COLORS, Styles } from '../../../Theme';
import Images from '../../../Assets/Images';
import Icon from '../../../Assets/icon';
import { scaleWidth } from '../../../Helper/responsive';

// define types
type StatusModalProps = {
  visible: boolean;
  onClose: () => void;
  onProceed: () => void;
};

const StatusModal: React.FC<StatusModalProps> = (props: StatusModalProps) => {
  const [visible, setVisible] = useState<boolean>(props.visible);

  useEffect(() => {
    setVisible(props?.visible);
  }, [props.visible]);

  return (
    <Modal
      animationType={'fade'}
      statusBarTranslucent
      transparent
      visible={visible}
      onRequestClose={() => props.onClose()}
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
            Styles.paddingHorizontal6,
            Styles.paddingVertical4,
            Styles.borderTopLeftRadius24,
            Styles.borderTopRightRadius24,
            Styles.backgroundColorWhite,
          ]}
        >
          <ImageBackground
            source={Images.kyc_required}
            style={[Styles.Height172, Styles.Width340, Styles.paddingTop16, Styles.alignSelfCenter]}
          >
            <TouchableOpacity
              activeOpacity={0.8}
              onPress={() => props.onClose()}
              style={[Styles.alignSelfFlexEnd, Styles.marginRight10, Styles.center]}
            >
              <Icon name="close" size={scaleWidth(14)} color={COLORS.BLACK} />
            </TouchableOpacity>
          </ImageBackground>
          <View style={[Styles.marginVertical16]}>
            <Text
              style={[
                Styles.poppinsSemiBold,
                Styles.fontSize16,
                Styles.lineHeight28,
                Styles.colorBlack,
                Styles.textAlignCenter,
              ]}
            >
              KYC successfully submited
            </Text>
            <Text
              style={[
                Styles.poppinsRegular,
                Styles.fontSize14,
                Styles.colorGraniteGray,
                Styles.textAlignCenter,
              ]}
            >
              Your KYC request has been submitted to KRA for verification, which will generally take
              3-4 days. You will receive email notifications from KRA and the Growthvine app for any
              updates on the verification.
            </Text>
          </View>
          <View>
            <PrimaryButton
              type={1}
              loading={false}
              isDisabled={false}
              card={false}
              label={'Start Investing'}
              onPress={props.onProceed}
            />
          </View>
        </View>
      </View>
    </Modal>
  );
};

export default StatusModal;
