/*
 *   File : edit-sip.jsx
 *   Author URI : https://evoqins.com
 *   Description : edit sip modal
 *   Integrations : nil
 *   Version : v1.1
 */
import React, { useRef, useState, useEffect } from 'react';
import {
  Image,
  KeyboardAvoidingView,
  Modal,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { COLORS, Styles } from '../../../Theme';
import Images from '../../../Assets/Images';
import Icon from '../../../Assets/icon';
import { scaleWidth } from '../../../Helper/responsive';
import { AmountInput } from '../FormElements';
import { _formatToRupees } from '../../../Helper/converter';
// import COLOUR from '../../../Theme/colors';
import { PrimaryButton } from '../Button';
import { Platform } from 'react-native';

// props
type SetEditSipProp = {
  show: boolean;
  sip: any;
  lumpsum: string;
  goalName: string;
  targetAmount: string;
  targetYear: string;
  image: string;
  onClose?: () => void;
};

const EditSipModal: React.FC<SetEditSipProp> = (props: SetEditSipProp) => {
  //useRef variables
  const sipAmountRef = useRef<TextInput>(null);
  const lumpsumAmountRef = useRef<TextInput>(null);

  //useState variables
  const [sipAmount, setSipAmount] = useState<string>(props?.sip);
  const [focusId, setFocusId] = useState<string>('');
  const [sipAmountError, setSipAmountError] = useState<string>('');
  const [lumpsumAmount, setLumpsumAmount] = useState<string>(props?.lumpsum);
  const [lumpsumAmountError, setLumpsumAmountError] = useState<string>('');

  useEffect(() => {
    setSipAmount(props?.sip);
    setLumpsumAmount(props?.lumpsum);
  }, [props?.sip, props?.lumpsum]);

  useEffect(() => {
    setSipAmountError('');
  }, [sipAmount]);

  useEffect(() => {
    setLumpsumAmountError('');
  }, [lumpsumAmount]);

  // handle onClose
  const _onClose = () => {
    props.onClose?.();
  };

  // Function - focus
  const _onFocusAnimation = (val: string) => {
    setFocusId(val);
  };

  // Function - handle blur
  const _onBlurAnimation = () => {
    setFocusId('');
  };

  //Function to handle the primary button
  const _handleContinue = () => {
    props.onClose();
  };

  return (
    <Modal statusBarTranslucent animationType="fade" transparent visible={props.show}>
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
              Styles.Width352,
              Styles.padding16,
              Styles.borderTopRightRadius24,
              Styles.borderTopLeftRadius24,
              Styles.backgroundColorWhite,
              Styles.paddingBottom32,
            ]}
          >
            <View style={[Styles.row, Styles.rowCenter, Styles.spaceBetween]}>
              <Text
                style={[
                  Styles.fontSize14,
                  Styles.lineHeight28,
                  Styles.poppinsSemiBold,
                  Styles.colorBlack,
                ]}
              >
                Edit SIP
              </Text>
              <TouchableOpacity activeOpacity={0.7} onPress={() => _onClose()}>
                <Icon name={'close'} size={scaleWidth(16)} color={COLORS.DAVY_GREY} />
              </TouchableOpacity>
            </View>

            <View
              style={[
                Styles.marginTop16,
                Styles.borderWidth1,
                Styles.borderColorLightLavender,
                Styles.borderRadius16,
                Styles.marginBottom16,
                Styles.backgroundLavenderLite,
              ]}
            >
              <View style={[Styles.row, Styles.spaceBetween, Styles.center]}>
                <View style={[Styles.paddingLeft12, Styles.paddingVertical16, Styles.center]}>
                  <Image
                    source={{ uri: props?.image }}
                    style={[
                      Styles.Height40,
                      Styles.Width40,
                      Styles.borderRadius106,
                      Styles.backgroundColorWhite,
                      Styles.alignSelfCenter,
                      Styles.resizeModeContain,
                    ]}
                  />
                </View>
                <View style={[Styles.flexOne, Styles.marginLeft8, Styles.paddingVertical16]}>
                  <Text
                    style={[
                      Styles.fontSize14,
                      Styles.lineHeight16,
                      Styles.poppinsMedium,
                      Styles.colorBlack,
                    ]}
                  >
                    {props?.goalName}
                  </Text>
                  <Text
                    style={[
                      Styles.fontSize12,
                      Styles.lineHeight20,
                      Styles.poppinsRegular,
                      Styles.colorBlack,
                    ]}
                  >
                    Your goal{' '}
                    <Text
                      style={[
                        Styles.fontSize14,
                        Styles.lineHeight20,
                        Styles.interSemiBold,
                        Styles.colorBlack,
                      ]}
                    >
                      {props?.targetAmount}{' '}
                      <Text
                        style={[
                          Styles.fontSize12,
                          Styles.lineHeight20,
                          Styles.poppinsRegular,
                          Styles.colorBlack,
                        ]}
                      >
                        in{' '}
                        <Text
                          style={[
                            Styles.fontSize14,
                            Styles.lineHeight20,
                            Styles.poppinsSemiBold,
                            Styles.colorBlack,
                          ]}
                        >
                          {props?.targetYear} years
                        </Text>
                      </Text>
                    </Text>
                  </Text>
                </View>
              </View>

              <View
                style={[
                  Styles.backgroundColorWhite,
                  Styles.paddingHorizontal12,
                  Styles.borderBottomLeftRadius16,
                  Styles.borderBottomRightRadius16,
                ]}
              >
                <View style={[Styles.row, Styles.alignItemsCenter, Styles.spaceBetween]}>
                  {/* <View> */}
                  <Text
                    style={[
                      Styles.fontSize12,
                      Styles.lineHeight16,
                      Styles.poppinsMedium,
                      Styles.colorBlack,
                      Styles.paddingTop12,
                    ]}
                  >
                    Edit SIP amount
                  </Text>
                  {/* </View> */}
                  <View style={[Styles.Width114]}>
                    <AmountInput
                      id="sip"
                      value={_formatToRupees(sipAmount)}
                      type={1}
                      placeHolder="70,00,000"
                      autoCapitalize="none"
                      customWrapperStyle={[Styles.Height32]}
                      focusId={focusId}
                      isMandatory={false}
                      editable={true}
                      inputRef={sipAmountRef}
                      returnKeyType="done"
                      secureTextEntry={false}
                      maxLength={8}
                      error={sipAmountError}
                      onFocus={() => _onFocusAnimation('phone')}
                      onBlur={() => _onBlurAnimation()}
                      onSubmitEditing={() => lumpsumAmountRef.current?.focus()}
                      onChangeText={(val: string) => setSipAmount(val)}
                      autoCompleteType="off"
                    />
                  </View>
                </View>

                <View
                  style={[
                    Styles.row,
                    // Styles.marginTop8,
                    Styles.marginBottom8,
                    Styles.alignItemsCenter,
                    Styles.spaceBetween,
                  ]}
                >
                  <View>
                    <Text
                      style={[
                        Styles.fontSize12,
                        Styles.lineHeight16,
                        Styles.poppinsMedium,
                        Styles.colorBlack,
                      ]}
                    >
                      Edit Lumpsum amount
                    </Text>
                  </View>
                  <View style={[Styles.Width114]}>
                    <AmountInput
                      id="lumpsum"
                      value={_formatToRupees(lumpsumAmount)}
                      type={1}
                      customWrapperStyle={[Styles.Height32]}
                      placeHolder="70,00,000"
                      autoCapitalize="none"
                      focusId={focusId}
                      isMandatory={false}
                      editable={true}
                      inputRef={lumpsumAmountRef}
                      returnKeyType="done"
                      secureTextEntry={false}
                      maxLength={8}
                      error={lumpsumAmountError}
                      onFocus={() => _onFocusAnimation('phone')}
                      onBlur={() => _onBlurAnimation()}
                      onSubmitEditing={() => lumpsumAmountRef.current?.focus()}
                      onChangeText={(val: string) => setLumpsumAmount(val)}
                      autoCompleteType="off"
                    />
                  </View>
                </View>
              </View>
            </View>

            <View
              style={[
                Styles.backgroundColorMistyRose,
                Styles.borderRadius16,
                Styles.paddingVertical8,
                Styles.paddingHorizontal10,
                Styles.row,
              ]}
            >
              {/* <Icon
              name={'note'}
              size={scaleWidth(16)}
              color={COLOUR.BROWN}
              style={[Styles.marginRight8]}
            /> */}
              <Image
                source={Images.note_icon}
                // size={scaleWidth(16)}
                style={[
                  Styles.marginRight8,
                  Styles.marginTop4,
                  Styles.HeightWidth16,
                  Styles.tintColorBrown,
                ]}
              />

              <Text
                style={[
                  Styles.fontSize12,
                  Styles.lineHeight18,
                  Styles.poppinsRegular,
                  Styles.colorBrown,
                ]}
              >
                Lowering your SIP means you may fall short of your dream home goal.
              </Text>
            </View>

            <View style={[Styles.marginTop16, Styles.backgroundColorWhite]}>
              <PrimaryButton
                label="Confirm"
                type={1}
                isDisabled={false}
                loading={false}
                card={false}
                onPress={_handleContinue}
              />
            </View>
          </View>
        </KeyboardAvoidingView>
      </View>
    </Modal>
  );
};

export default EditSipModal;
