/*
 *   File : proceed-cancelled.jsx
 *   Author URI : https://evoqins.com
 *   Description : proceed or cancelled modal
 *   Integrations : react-native-toast-message
 *   Version : v1.1
 */
import { View, Text, Modal, ImageBackground, TouchableOpacity } from 'react-native';
import React from 'react';
import Images from '../../../Assets/Images';
import { PrimaryButton } from '../Button';
import { Styles } from '../../../Theme';

// Define the type of data object
type ProceedCancelledProps = {
  show: boolean;
  content: string;
  // errorToast: any;
  type: number;
  message: string;
  label: string;
  onPress: () => void;
  onClose: () => void;
};

const ProceedCancelledModal: React.FC<ProceedCancelledProps> = (props: ProceedCancelledProps) => {
  // Function - handle close
  const _onClose = () => {
    console.log('close');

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
            source={Images.condition}
            style={[Styles.Height172, Styles.Width340, Styles.alignSelfCenter]}
          >
            {/* <TouchableOpacity
              activeOpacity={0.8}
              onPress={_onClose}
              style={[Styles.alignSelfFlexEnd, Styles.marginRight10]}
            >
              <View style={[Styles.HeightWidth16]} />
            </TouchableOpacity> */}
            <TouchableOpacity
              activeOpacity={0.8}
              onPress={_onClose}
              style={[Styles.alignSelfFlexEnd, Styles.marginRight10, Styles.marginTop12]}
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

          <View
            style={[
              Styles.rowCenter,
              Styles.paddingVertical12,
              Styles.marginBottom16,
              Styles.paddingHorizontal16,
            ]}
          >
            <View style={[Styles.flexOne, Styles.marginRight4]}>
              <PrimaryButton
                type={2}
                loading={false}
                isDisabled={false}
                card={false}
                label="Cancel"
                onPress={_onClose}
              />
            </View>
            <View style={[Styles.flexOne, Styles.marginLeft4]}>
              <PrimaryButton
                type={1}
                loading={false}
                isDisabled={false}
                card={false}
                label="Proceed"
                onPress={_handleOnPress}
              />
            </View>
          </View>
        </View>
      </View>
    </Modal>
  );
};

export default ProceedCancelledModal;
