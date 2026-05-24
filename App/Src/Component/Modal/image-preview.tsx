import React, { useEffect, useState } from 'react';
import { View, Modal, Image, TouchableOpacity, StatusBar } from 'react-native';
import { COLORS, Styles } from '../../../Theme';
import Icon from '../../../Assets/icon';
import { scaleWidth } from '../../../Helper/responsive';

// manual import

// Define the type of data object
type ImagePreviewModalProp = {
  show: boolean;
  image: string;
  onClose: () => void;
};

const ImagePreviewModal: React.FC<ImagePreviewModalProp> = (props: ImagePreviewModalProp) => {
  // useState variables
  const [modalVisible, setModalVisible] = useState<boolean>(props.show);
  const [image, setImage] = useState<string>(props.image);

  useEffect(() => {
    setModalVisible(props.show);
    setImage(props.image);
  }, []);

  // Function - onClose
  function _handleClose() {
    console.log('close button function ');
    props.onClose();
  }
  return (
    <Modal
      statusBarTranslucent
      animationType={'fade'}
      transparent={true}
      visible={modalVisible}
      onRequestClose={_handleClose}
    >
      <View style={[Styles.flexGrowOne, Styles.justifyFlexEnd]}>
        <View
          style={[
            Styles.flexOne,
            Styles.backgroundColorWhite,
            { paddingTop: StatusBar.currentHeight },
          ]}
        >
          <TouchableOpacity
            activeOpacity={0.8}
            onPress={_handleClose}
            style={[Styles.alignItemsFlexEnd, Styles.margin16]}
          >
            <Icon name={'close'} size={scaleWidth(16)} color={COLORS.CYAN_BLUE} />
          </TouchableOpacity>
          <Image
            source={{ uri: image }}
            style={[Styles.FullWidth, Styles.FullHeight]}
            resizeMode="contain"
          />
        </View>
      </View>
    </Modal>
  );
};

export default ImagePreviewModal;
