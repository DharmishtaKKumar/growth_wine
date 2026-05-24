/*
 *   File : create-mandate.jsx
 *   Author URI : https://evoqins.com
 *   Description : create pay modal
 *   Integrations : NA
 *   Version : v1.1
 */
import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  Keyboard,
  Modal,
  KeyboardAvoidingView,
  Platform,
  TouchableOpacity,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { COLORS, Styles } from '../../../Theme';
import { scaleWidth } from '../../../Helper/responsive';
import Icon from '../../../Assets/icon';
import { Slider } from '../FormElements';
import { PrimaryButton } from '../Button';

// Define the type of data object
type StatusProps = {
  show: boolean;
  title: string;
  loading: boolean;
  onClose: () => void;
  onSelection: (amount: number) => void;
};

const CreateMandateModal: React.FC<StatusProps> = (props: StatusProps) => {
  const insets = useSafeAreaInsets();

  // useState variables
  const [title, setTitle] = useState<string>(props.title);
  const [amount, setAmount] = useState<number>(85000);
  const [keyBoardOffsetHeight, setKeyboardOffsetHeight] = useState<number>(0);

  useEffect(() => {
    setTitle(props.title);
  }, [props.title]);

  useEffect(() => {
    const keyboardWillShowListener = Keyboard.addListener('keyboardDidShow', (e) => {
      setKeyboardOffsetHeight(e.endCoordinates.height);
    });

    const keyboardWillHideListener = Keyboard.addListener('keyboardDidHide', () => {
      setKeyboardOffsetHeight(0);
    });

    return () => {
      keyboardWillHideListener.remove();
      keyboardWillShowListener.remove();
    };
  }, []);

  // on close modal
  const _onClose = () => {
    props.onClose();
  };

  // handle on change slider
  const _handleOnChangeSlider = (value: number) => {
    setAmount(value);
  };

  // handle continue button
  const _handleContinue = () => {
    props.onSelection(amount);
  };

  return (
    <Modal
      statusBarTranslucent
      animationType={'fade'}
      transparent={true}
      visible={props.show}
      onRequestClose={() => _onClose()}
    >
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'padding'}
        enabled={Platform.OS === 'ios' ? true : keyBoardOffsetHeight != 0}
        style={[Styles.flexOne]}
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
              Styles.padding16,
              Styles.borderTopLeftRadius24,
              Styles.borderTopRightRadius24,
              Styles.backgroundColorWhite,
              { paddingBottom: 16 + insets.bottom },
            ]}
          >
            <View style={[Styles.rowSpaceCenter, Styles.marginBottom20]}>
              <View />
              <Text
                style={[
                  Styles.poppinsSemiBold,
                  Styles.fontSize14,
                  Styles.lineHeight20,
                  Styles.colorPureBlack,
                ]}
              >
                {title}
              </Text>

              <TouchableOpacity activeOpacity={0.8} onPress={_onClose}>
                <Icon name={'close'} size={scaleWidth(16)} color={COLORS.DAVY_GREY} />
              </TouchableOpacity>
            </View>
            <View style={[Styles.marginTop18, Styles.marginBottom32]}>
              <Slider
                type={4}
                min={10000}
                max={2000000}
                values={[amount]}
                sliderLength={scaleWidth(296)}
                step={1000}
                isMandatory={false}
                valueType="amount"
                onValuesChange={_handleOnChangeSlider}
              />
            </View>
            <View style={[Styles.marginTop6, Styles.marginBottom4]}>
              <PrimaryButton
                type={1}
                loading={false}
                isDisabled={false}
                card={false}
                label="Continue"
                onPress={_handleContinue}
              />
            </View>
          </View>
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
};

export default CreateMandateModal;
