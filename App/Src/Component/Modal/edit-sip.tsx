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
  Keyboard,
  KeyboardAvoidingView,
  Modal,
  Text,
  TextInput,
  TouchableOpacity,
  View,
  Platform,
} from 'react-native';
import { COLORS, Styles } from '../../../Theme';
import Images from '../../../Assets/Images';
import Icon from '../../../Assets/icon';
import { scaleWidth } from '../../../Helper/responsive';
import { AmountInput } from '../FormElements';
import { _formatAmount, _formatToRupees } from '../../../Helper/converter';
import { PrimaryButton } from '../Button';
import { _calculateGoalFromSipAndLumpsum } from '../../../Helper/functions';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

type SetEditSipProp = {
  show: boolean;
  sip: any;
  lumpsum: any;
  goalName: string;
  targetAmount: any;
  targetYear: string; // e.g., "2035"
  image: string;
  returnRate: any; // e.g., 12
  onClose?: () => void;
  onUpdateGoal?: (goalAmount: any, targetYear: any, sipAmount: any, lumpsumAmount: any) => void;
};

const EditSipModal: React.FC<SetEditSipProp> = (props: SetEditSipProp) => {
  const insets = useSafeAreaInsets();
  // Refs
  const sipAmountRef = useRef<TextInput>(null);
  const lumpsumAmountRef = useRef<TextInput>(null);

  // State
  const [sipAmount, setSipAmount] = useState<number>(props?.sip);
  const [lumpsumAmount, setLumpsumAmount] = useState<number>(props?.lumpsum);
  const [focusId, setFocusId] = useState<string>('');
  const [sipAmountError, setSipAmountError] = useState<string>('');
  const [lumpsumAmountError, setLumpsumAmountError] = useState<string>('');
  const [updatedGoal, setUpdatedGoal] = useState<any>(props?.targetAmount);
  const [updatedYear, setUpdatedYear] = useState<any>(Number(props?.targetYear));
  const [keyBoardOffsetHeight, setKeyboardOffsetHeight] = useState<number>(0);

  useEffect(() => {
    const keyboardDidShowListener = Keyboard.addListener('keyboardDidShow', (e) => {
      setKeyboardOffsetHeight(e.endCoordinates.height);
    });

    const keyboardDidHideListener = Keyboard.addListener('keyboardDidHide', () => {
      setKeyboardOffsetHeight(0);
    });

    return () => {
      keyboardDidHideListener.remove();
      keyboardDidShowListener.remove();
    };
  }, []);

  // Sync incoming props if modal reopens with different data
  useEffect(() => {
    console.log(
      'numbers passed::::',
      props?.sip,
      props?.lumpsum,
      props?.targetAmount,
      props?.targetYear,
      props?.returnRate,
    );
    setSipAmount(props?.sip);
    setLumpsumAmount(props?.lumpsum);
    setUpdatedGoal(props?.targetAmount);
    setUpdatedYear(Number(props?.targetYear));
  }, [props?.sip, props?.lumpsum, props?.targetAmount, props?.targetYear, props?.returnRate]);

  // Reset errors when user types
  useEffect(() => {
    setSipAmountError('');
  }, [sipAmount]);

  useEffect(() => {
    setLumpsumAmountError('');
  }, [lumpsumAmount]);

  useEffect(() => {
    const safeSip = Number(sipAmount) || 0;
    const safeLumpsum = Number(lumpsumAmount) || 0;
    const safeTenure = Number(props?.targetYear) || 0;
    const safeReturn = Number(props?.returnRate) || 0;

    if (safeTenure > 0 && (safeSip > 0 || safeLumpsum > 0)) {
      const { goalAmount, targetYear } = _calculateGoalFromSipAndLumpsum(
        safeSip,
        safeLumpsum,
        safeTenure,
        safeReturn,
      );

      setUpdatedGoal(goalAmount);
      setUpdatedYear(targetYear);

      console.log('target amount :::::', goalAmount);
      console.log('target year :::::', targetYear);
    }
  }, [sipAmount, lumpsumAmount, props?.targetYear, props?.returnRate]);

  // Close modal
  const _onClose = () => {
    props.onClose?.();
  };

  // Focus handlers
  const _onFocusAnimation = (val: string) => setFocusId(val);
  const _onBlurAnimation = () => setFocusId('');

  const _handleContinue = () => {
    Keyboard.dismiss();

    const tenureYears = Number(props?.targetYear); // tenure in years

    const { goalAmount, targetYear } = _calculateGoalFromSipAndLumpsum(
      Number(sipAmount),
      Number(lumpsumAmount),
      tenureYears,
      Number(props?.returnRate),
    );

    props.onUpdateGoal?.(goalAmount, targetYear, sipAmount, lumpsumAmount);
    props.onClose?.();
  };

  return (
    <Modal
      statusBarTranslucent
      animationType="fade"
      transparent
      visible={props.show}
      onRequestClose={_onClose}
    >
      <KeyboardAvoidingView
        behavior={'padding'}
        enabled={Platform.OS === 'ios' ? true : keyBoardOffsetHeight != 0}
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
            Styles.borderTopRightRadius24,
            Styles.borderTopLeftRadius24,
            Styles.backgroundColorWhite,
            {
              paddingBottom:
                keyBoardOffsetHeight > 0 ? scaleWidth(16) : insets.bottom + scaleWidth(16),
            },
          ]}
        >
          {/* Header */}
          <View style={[Styles.row, Styles.rowCenter, Styles.spaceBetween]}>
            <Text
              style={[
                Styles.fontSize14,
                Styles.lineHeight28,
                Styles.poppinsSemiBold,
                Styles.colorBlack,
              ]}
            >
              Edit SIP/Lumpsum
            </Text>
            <TouchableOpacity activeOpacity={0.7} onPress={_onClose}>
              <Icon name={'close'} size={scaleWidth(16)} color={COLORS.DAVY_GREY} />
            </TouchableOpacity>
          </View>

          {/* Goal Card */}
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

                {/* Updated goal and year live */}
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
                    ₹{_formatAmount(updatedGoal)}{' '}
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
                        {updatedYear} years
                      </Text>
                    </Text>
                  </Text>
                </Text>
              </View>
            </View>

            {/* Input section */}
            <View
              style={[
                Styles.backgroundColorWhite,
                Styles.paddingHorizontal12,
                Styles.borderBottomLeftRadius16,
                Styles.borderBottomRightRadius16,
              ]}
            >
              {/* SIP Input */}
              <View style={[Styles.row, Styles.alignItemsCenter, Styles.spaceBetween]}>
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
                <View style={[Styles.Width114]}>
                  <AmountInput
                    id="sip"
                    value={_formatToRupees(sipAmount)}
                    type={1}
                    placeHolder="70,00,000"
                    customWrapperStyle={[Styles.Height32]}
                    focusId={focusId}
                    editable
                    inputRef={sipAmountRef}
                    maxLength={12}
                    error={sipAmountError}
                    onFocus={() => _onFocusAnimation('sip')}
                    onBlur={_onBlurAnimation}
                    onSubmitEditing={Keyboard.dismiss}
                    onChangeText={setSipAmount}
                  />
                </View>
              </View>

              {/* Lumpsum Input */}
              <View
                style={[
                  Styles.row,
                  Styles.marginBottom8,
                  Styles.alignItemsCenter,
                  Styles.spaceBetween,
                ]}
              >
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
                <View style={[Styles.Width114]}>
                  <AmountInput
                    id="lumpsum"
                    value={_formatToRupees(lumpsumAmount)}
                    type={1}
                    customWrapperStyle={[Styles.Height32]}
                    placeHolder="70,00,000"
                    focusId={focusId}
                    editable
                    inputRef={lumpsumAmountRef}
                    maxLength={8}
                    returnKeyType="done"
                    error={lumpsumAmountError}
                    onFocus={() => _onFocusAnimation('lumpsum')}
                    onBlur={_onBlurAnimation}
                    onSubmitEditing={Keyboard.dismiss}
                    onChangeText={setLumpsumAmount}
                  />
                </View>
              </View>
            </View>
          </View>

          {/* Info Banner */}
          <View
            style={[
              Styles.backgroundColorMistyRose,
              Styles.borderRadius16,
              Styles.paddingVertical8,
              Styles.paddingHorizontal10,
              Styles.row,
            ]}
          >
            <Image
              source={Images.note_icon}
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
              Lowering your SIP means you may fall short of your{' '}
              {props?.goalName.toLocaleLowerCase()}.
            </Text>
          </View>

          {/* Confirm Button */}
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
    </Modal>
  );
};

export default EditSipModal;
