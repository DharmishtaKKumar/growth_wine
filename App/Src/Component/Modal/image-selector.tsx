import React, { useEffect, useState } from 'react';
import { View, Text, Modal, TouchableOpacity } from 'react-native';
import { Styles } from '../../../Theme';

// Define the type of data object
type ImageSelectorProps = {
  show: boolean;
  type: number;
  onSelect: (id: number) => void;
  onClose: () => void;
  onDismiss?: () => void;
};

const ImageSelector: React.FC<ImageSelectorProps> = (props: ImageSelectorProps) => {
  // useState variables
  const [modalVisible, setModalVisible] = useState<boolean>(props?.show);
  const [type, setType] = useState<number>(props?.type);

  useEffect(() => {
    setModalVisible(props?.show);
    setType(props?.type);
  }, [props?.show, props?.type]);

  // Function - handle on close
  function _onClose() {
    props.onClose();
  }

  // Function - handle camera
  function _handleCamera(id: number) {
    props.onSelect(id);
  }

  return (
    <Modal
      statusBarTranslucent
      animationType={'fade'}
      transparent={true}
      visible={modalVisible}
      onRequestClose={() => _onClose()}
      onDismiss={props.onDismiss}
    >
      <View
        style={[
          Styles.flexOne,
          Styles.center,
          Styles.backgroundColorModal,
          Styles.paddingHorizontal16,
        ]}
      >
        <View
          style={[
            Styles.FullWidth,
            Styles.backgroundColorWhite,
            Styles.borderRadius16,
            Styles.paddingVertical16,
          ]}
        >
          <Text
            style={[
              Styles.poppinsSemiBold,
              Styles.fontSize18,
              Styles.lineHeight24,
              Styles.colorPureBlack,
              Styles.textAlignCenter,
              Styles.paddingBottom16,
              Styles.paddingHorizontal16,
            ]}
          >
            “Growthvine” Would like to access your photos
          </Text>
          <Text
            style={[
              Styles.poppinsRegular,
              Styles.fontSize16,
              Styles.lineHeight24,
              Styles.colorTextGrey,
              Styles.textAlignCenter,
              Styles.paddingBottom16,
              Styles.paddingHorizontal30,
            ]}
          >
            This lets you select photos from your library and upload files.
          </Text>

          {/* handle camera button */}
          <TouchableOpacity
            activeOpacity={0.8}
            onPress={() => {
              _handleCamera(1);
            }}
          >
            <Text
              style={[
                Styles.poppinsRegular,
                Styles.fontSize16,
                Styles.lineHeight24,
                Styles.colorPrimary,
                Styles.textAlignCenter,
              ]}
            >
              Open camera
            </Text>
          </TouchableOpacity>

          {/* divider */}
          <View
            style={[
              Styles.Height1,
              Styles.FullWidth,
              Styles.backgroundColorPowderPink,
              Styles.marginVertical16,
            ]}
          />

          {/* handle gallery button */}
          <TouchableOpacity
            activeOpacity={0.8}
            onPress={() => {
              _handleCamera(2);
            }}
          >
            <Text
              style={[
                Styles.poppinsRegular,
                Styles.fontSize16,
                Styles.lineHeight24,
                Styles.colorPrimary,
                Styles.textAlignCenter,
                Styles.marginBottom8,
              ]}
            >
              {type == 1 ? 'Photo gallery' : 'File manager'}
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </Modal>
  );
};

export default ImageSelector;
