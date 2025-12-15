import { View, Text, Modal, ImageBackground, TouchableOpacity } from 'react-native';
import React from 'react';
import Images from '../../../Assets/Images';
import { PrimaryButton } from '../Button';
import { COLORS, Styles } from '../../../Theme';
import FastImage from 'react-native-fast-image';
import Icon from '../../../Assets/icon';
import { scaleWidth } from '../../../Helper/responsive';

// Define the type of data object
type SyncInvestmentModalProps = {
  show: boolean;
  onPress: () => void;
  onClose: () => void;
};

const SyncInvestmentModal: React.FC<SyncInvestmentModalProps> = (
  props: SyncInvestmentModalProps,
) => {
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
          {/* <ImageBackground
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
          </ImageBackground> */}
          <View style={[Styles.center, Styles.borderRadius16, Styles.overFlow]}>
            <TouchableOpacity
              activeOpacity={0.7}
              // onPress={_onClose}
              hitSlop={{ right: 20, left: 20, top: 20, bottom: 20 }}
              style={[
                Styles.positionAbsolute,
                {
                  top: 12,
                  right: 12,
                  zIndex: 1,
                },
              ]}
            >
              <Icon name="close" size={scaleWidth(14)} color={COLORS.WHITE} />
            </TouchableOpacity>
            <FastImage
              source={Images.rupee_gif}
              style={[Styles.Width340, Styles.Height174]}
              resizeMode={FastImage.resizeMode.contain}
            />
          </View>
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
              Syncing Your Investments…
            </Text>
            <Text
              style={[
                Styles.poppinsRegular,
                Styles.fontSize14,
                Styles.colorGraniteGray,
                Styles.textAlignCenter,
              ]}
            >
              Hang tight — we’re securely importing your funds. This may take a few moments.
            </Text>
          </View>
          <View style={[Styles.marginHorizontal16, Styles.marginBottom16, Styles.marginTop4]}>
            <PrimaryButton
              type={2}
              loading={false}
              isDisabled={false}
              card={false}
              label={'Dismiss'}
              onPress={_handleOnPress}
            />
          </View>
        </View>
      </View>
    </Modal>
  );
};

export default SyncInvestmentModal;
