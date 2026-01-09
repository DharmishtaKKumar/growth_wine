/*
 *   File : delete-bank.jsx
 *   Author URI : https://evoqins.com
 *   Description : delete modal
 *   Integrations : NA
 *   Version : v1.1
 */

import React from 'react';
import { View, Text, Modal, ImageBackground, TouchableOpacity } from 'react-native';
import { PrimaryButton } from '../Button';
import { Styles } from '../../../Theme';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

// Define the type of data object
type DeleteProps = {
  show: boolean;
  // errorToast: any;
  type: number;
  image: any;
  message: string;
  cancelLabel: string;
  label: string;
  onProceed: () => void;
  onCancel: () => void;
};

const DeleteModal: React.FC<DeleteProps> = (props: DeleteProps) => {
  const insets = useSafeAreaInsets();

  // Function - handle close
  const _onClose = () => {
    props.onCancel();
  };

  // Function - on press
  const _handleOnProceed = () => {
    props.onProceed?.();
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
          { paddingBottom: insets.bottom },
        ]}
      >
        <View
          style={[
            Styles.Width352,
            // Styles.padding16,
            Styles.borderTopLeftRadius24,
            Styles.borderTopRightRadius24,
            Styles.backgroundColorWhite,
            props?.type == 1 && Styles.paddingTop4,
          ]}
        >
          <ImageBackground
            source={props.image}
            style={[
              Styles.Height178,
              Styles.borderTopLeftRadius24,
              Styles.borderTopRightRadius24,
              Styles.overFlow,
              props?.type == 1 && Styles.Width340,
              props?.type == 1 && Styles.Height172,
            ]}
          >
            <TouchableOpacity
              activeOpacity={0.8}
              onPress={_onClose}
              hitSlop={{ right: 10, left: 10, bottom: 10, top: 10 }}
              style={[Styles.alignSelfFlexEnd, Styles.marginRight10, Styles.overFlowVisible]}
            >
              <View style={[Styles.HeightWidth20]} />
            </TouchableOpacity>
          </ImageBackground>
          <View style={[Styles.margin16, Styles.alignItemsCenter]}>
            {props?.type == 1 && (
              <Text
                style={[
                  Styles.poppinsSemiBold,
                  Styles.fontSize14,
                  Styles.lineHeight20,
                  Styles.colorTextBlack,
                  Styles.textAlignCenter,
                  Styles.Width286,
                  Styles.marginBottom4,
                ]}
              >
                Redeeming now could impact your goals & baskets
              </Text>
            )}
            <Text
              style={[
                Styles.poppinsRegular,
                props?.type == 1 ? Styles.fontSize12 : Styles.fontSize14,
                props?.type == 1 ? Styles.lineHeight18 : Styles.lineHeight20,
                props?.type == 1 ? Styles.colorTextGrey : Styles.colorLightBlack,
                props?.type == 1 ? Styles.Width320 : Styles.Width276,
                Styles.textAlignCenter,
              ]}
            >
              {props.message}
              {/* Your request has been placed. The amount will be credited to your account soon. */}
            </Text>
          </View>
          <View style={[Styles.marginHorizontal16, Styles.rowSpaceCenter, Styles.marginBottom16]}>
            <View style={[Styles.flexOne, Styles.marginRight8]}>
              <PrimaryButton
                type={2}
                loading={false}
                isDisabled={false}
                card={false}
                label={props.cancelLabel}
                onPress={_onClose}
              />
            </View>
            <View style={[Styles.flexOne]}>
              <PrimaryButton
                type={1}
                loading={false}
                isDisabled={false}
                card={false}
                label={props.label}
                onPress={_handleOnProceed}
              />
            </View>
          </View>
        </View>
      </View>
    </Modal>
  );
};

export default DeleteModal;
