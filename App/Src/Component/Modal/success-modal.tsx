import { View, Text, Modal, ImageBackground, TouchableOpacity } from 'react-native';
import React from 'react';
import Images from '../../../Assets/Images';
import { PrimaryButton } from '../Button';
import { Styles } from '../../../Theme';

// Define the type of data object
type SuccessProps = {
  show: boolean;
  content: string;
  // errorToast: any;
  type: number;
  message: string;
  label: string;
  onPress: () => void;
  onClose: () => void;
};

const SuccessModal: React.FC<SuccessProps> = (props: SuccessProps) => {
  // Function - handle close
  const _onClose = () => {
    props.onClose();
  };

  // Function - on press
  const _handleOnPress = () => {
    props.onPress?.();
  };

  return (
    <Modal
      statusBarTranslucent
      animationType={'fade'}
      transparent={true}
      visible={props.show}
      onRequestClose={() => _onClose()}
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
            Styles.paddingHorizontal6,
            Styles.paddingVertical4,
            Styles.borderTopLeftRadius24,
            Styles.borderTopRightRadius24,
            Styles.backgroundColorWhite,
          ]}
        >
          <ImageBackground
            source={Images.redeem_success}
            style={[Styles.Height172, Styles.Width340, Styles.paddingTop16, Styles.alignSelfCenter]}
          >
            <TouchableOpacity
              activeOpacity={0.8}
              onPress={_onClose}
              style={[Styles.alignSelfFlexEnd, Styles.marginRight10]}
            >
              <View style={[Styles.HeightWidth16]} />
            </TouchableOpacity>
          </ImageBackground>
          <View style={[Styles.marginVertical16]}>
            <Text
              style={[
                Styles.poppinsSemiBold,
                Styles.fontSize14,
                Styles.lineHeight28,
                Styles.colorBlack,
                Styles.textAlignCenter,
              ]}
            >
              {props.content}
              {/* Redemption Successful! */}
            </Text>
            <Text
              style={[
                Styles.poppinsRegular,
                Styles.fontSize12,
                Styles.colorTextGrey,
                Styles.textAlignCenter,
              ]}
            >
              {props.message}
              {/* Your request has been placed. The amount will be credited to your account soon. */}
            </Text>
          </View>
          <View style={[Styles.paddingBottom24, Styles.paddingHorizontal16]}>
            <PrimaryButton
              type={props.type ? props.type : 1}
              loading={false}
              isDisabled={false}
              card={false}
              label={props.label}
              onPress={_handleOnPress}
            />
          </View>
        </View>
      </View>
    </Modal>
  );
};

export default SuccessModal;
