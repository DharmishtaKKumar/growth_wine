/*
 *   File : create-goal.jsx
 *   Author URI : https://evoqins.com
 *   Description : create gaol modal
 *   Integrations : NA
 *   Version : v1.1
 */
import React, { useEffect, useRef, useState } from 'react';
import {
  View,
  Text,
  Modal,
  TextInput,
  Keyboard,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { COLORS, Styles } from '../../../Theme';
import { PrimaryButton } from '../Button';
import Icon from '../../../Assets/icon';
import { scaleWidth } from '../../../Helper/responsive';
// Define the type of data object
type CreateGoalProps = {
  show: boolean;
  name: string;
  onChangeName: (val: string) => void;
  onClose: () => void;
  onContinue: (goal_name: string) => void;
};

const CHIP = [
  {
    id: 1,
    name: 'Dream vacation',
  },
  {
    id: 2,
    name: 'Dream car',
  },
  {
    id: 3,
    name: 'Buy a phone',
  },
];
const CreateGoal: React.FC<CreateGoalProps> = (props: CreateGoalProps) => {
  const insets = useSafeAreaInsets();
  // useRef variable
  const nameRef = useRef<TextInput>(null);

  // useState variables
  const [name, setName] = useState<string>('');
  const [nameError, setNameError] = useState<string>('');
  // const [selectedId, setSelectedId] = useState<number | null>(null);

  useEffect(() => {
    setName(props.name);
  }, [props.name]);

  useEffect(() => {
    setNameError('');
  }, [name]);

  // on close modal
  const _onClose = () => {
    props.onClose();
  };

  // Function - on select chip
  const _handleSelect = (item: any) => {
    // setSelectedId(item.id);
    setName(item.name);
  };

  // Function - handle continue
  const _handleContinue = () => {
    const valid = _validation();
    if (valid == true) {
      props.onContinue(name);
    }
  };

  // Function - validation
  const _validation = () => {
    if (name.length == 0) {
      setNameError('Please enter custom goal name');
      return false;
    }
    return true;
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
        <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
          <View
            style={[
              Styles.Width360,
              Styles.padding16,
              Styles.borderTopLeftRadius24,
              Styles.borderTopRightRadius24,
              Styles.backgroundColorWhite,
              { paddingBottom: 16 + insets.bottom },
            ]}
          >
            <View style={[Styles.rowSpaceCenter]}>
              <Text
                style={[
                  Styles.poppinsSemiBold,
                  Styles.fontSize14,
                  Styles.lineHeight28,
                  Styles.colorBlack,
                ]}
              >
                Create Custom Goal
              </Text>
              <TouchableOpacity
                activeOpacity={0.8}
                hitSlop={{ right: 10, left: 10, bottom: 10, top: 10 }}
                onPress={_onClose}
              >
                <Icon name="close" size={scaleWidth(14)} color={COLORS.BLACK} />
              </TouchableOpacity>
            </View>

            <View
              style={[
                Styles.paddingVertical8,
                Styles.paddingHorizontal12,
                Styles.backgroundLavenderLite,
                Styles.borderRadius16,
                Styles.marginVertical16,
              ]}
            >
              <Text
                style={[
                  Styles.poppinsRegular,
                  Styles.fontSize14,
                  Styles.lineHeight20,
                  Styles.colorBlack,
                  Styles.marginBottom8,
                ]}
              >
                Set a name for your goal<Text style={[Styles.colorErrorRed]}>*</Text>
              </Text>
              <View
                style={[
                  Styles.Height48,
                  Styles.backgroundColorWhite,
                  Styles.borderRadius8,
                  Styles.borderWidth05,
                  Styles.borderColorGrey,
                  Styles.paddingHorizontal16,
                  Styles.justifyCenter,
                ]}
              >
                <TextInput
                  style={[
                    Styles.flexOne,
                    Styles.Height48,
                    Styles.poppinsRegular,
                    Styles.fontSize14,
                    Styles.lineHeight16,
                    Styles.colorBlack,
                    { paddingLeft: 0, marginBottom: -3 },
                  ]}
                  id="name"
                  value={name}
                  ref={nameRef}
                  placeholder={'Enter name'}
                  editable={true}
                  autoCorrect={false}
                  spellCheck={false}
                  allowFontScaling={false}
                  returnKeyType={'default'}
                  secureTextEntry={false}
                  keyboardType={'default'}
                  maxLength={15}
                  autoCapitalize={'sentences'}
                  autoFocus={false}
                  onChangeText={props.onChangeName}
                  onSubmitEditing={() => Keyboard.dismiss()}
                  placeholderTextColor={COLORS.LIGHT_GREY}
                  selectionColor={COLORS.LIGHT_GREY}
                  cursorColor={COLORS.PRIMARY_COLOR}
                />
              </View>
              {/* Error Text */}
              {!!nameError && (
                <View style={[Styles.marginTop4]}>
                  <Text
                    style={[
                      Styles.poppinsRegular,
                      Styles.fontSize12,
                      Styles.lineHeight16,
                      Styles.colorErrorRed,
                    ]}
                  >
                    {'* '}
                    {nameError}
                  </Text>
                </View>
              )}
              <View style={[Styles.marginTop12, Styles.rowCenter]}>
                {CHIP.map((item, index) => {
                  return (
                    <TouchableOpacity
                      activeOpacity={0.7}
                      key={index}
                      style={[
                        Styles.backgroundColorWhite,
                        Styles.paddingVertical4,
                        Styles.paddingHorizontal8,
                        Styles.center,
                        Styles.borderWidth65,
                        Styles.borderColorPrimary,
                        Styles.borderRadius32,
                        Styles.marginRight8,
                      ]}
                      onPress={() => _handleSelect(item)}
                    >
                      <Text
                        style={[
                          Styles.poppinsRegular,
                          Styles.fontSize12,
                          Styles.lineHeight16,
                          Styles.colorPrimary,
                        ]}
                      >
                        {item.name}
                      </Text>
                    </TouchableOpacity>
                  );
                })}
              </View>
            </View>
            <View>
              <PrimaryButton
                type={1}
                loading={false}
                isDisabled={false}
                card={false}
                label={'Continue'}
                onPress={_handleContinue}
              />
            </View>
          </View>
        </KeyboardAvoidingView>
      </View>
    </Modal>
  );
};

export default CreateGoal;
