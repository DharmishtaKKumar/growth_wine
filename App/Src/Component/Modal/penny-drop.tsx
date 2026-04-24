/*
 *   File : penny-drop.jsx
 *   Author URI : https://evoqins.com
 *   Description : penny drop modal
 *   Integrations : react-native-calendar-picker
 *   Version : v1.1
 */
import React from 'react';
import { View, Text, Modal } from 'react-native';
import { Styles } from '../../../Theme';
import { Image } from 'react-native';
import Images from '../../../Assets/Images';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

// Define the type of data object
type PennyDropProps = {
  show: boolean;
  onClose: () => void;
};

const PennyDrop: React.FC<PennyDropProps> = (props: PennyDropProps) => {
  const insets = useSafeAreaInsets();
  // on close modal
  const _onClose = () => {
    props.onClose();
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
            Styles.paddingHorizontal16,
            Styles.borderTopLeftRadius24,
            Styles.borderTopRightRadius24,
            Styles.backgroundColorWhite,
            Styles.alignItemsCenter,
            Styles.Height325,
            { paddingBottom: insets.bottom },
          ]}
        >
          <Image source={Images.penny_drop} style={[Styles.HeightWidth64, Styles.marginTop105]} />
          <Text
            style={[
              Styles.poppinsSemiBold,
              Styles.fontSize16,
              Styles.lineHeight24,
              Styles.colorPureBlack,
              Styles.Width226,
              Styles.textAlignCenter,
              Styles.marginBottom74,
            ]}
          >
            Penny drop verification is in progress....
          </Text>
        </View>
      </View>
    </Modal>
  );
};

export default PennyDrop;
