import React, { useEffect, useState } from 'react';
import { View, Text, Modal, TouchableOpacity } from 'react-native';
import { PrimaryButton } from '../Button';
import { COLORS, Styles } from '../../../Theme';
import Icon from '../../../Assets/icon';
import { scaleWidth } from '../../../Helper/responsive';

// define types
type StatusModalProps = {
  visible: boolean;
  type: string;
  onClose: () => void;
  onSuccess: () => void;
  onFailed: () => void;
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
          <TouchableOpacity
            activeOpacity={0.8}
            onPress={() => props.onClose()}
            style={[Styles.alignSelfFlexEnd, Styles.marginRight10, Styles.center, Styles.padding4]}
          >
            <Icon name="close" size={scaleWidth(14)} color={COLORS.BLACK} />
          </TouchableOpacity>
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
              {props?.type == 'PAYMENT' ? 'Payment status' : 'Mandate status'}
            </Text>
          </View>
          <View style={[Styles.rowSpaceCenter, Styles.marginBottom16]}>
            <View style={[Styles.flexOne, Styles.marginRight8]}>
              <PrimaryButton
                type={1}
                loading={false}
                isDisabled={false}
                card={false}
                label={'Success'}
                onPress={props.onSuccess}
              />
            </View>

            <View style={[Styles.flexOne, Styles.marginLeft8]}>
              <PrimaryButton
                type={1}
                loading={false}
                isDisabled={false}
                card={false}
                label={'Failed'}
                onPress={props.onFailed}
              />
            </View>
          </View>
        </View>
      </View>
    </Modal>
  );
};

export default StatusModal;
