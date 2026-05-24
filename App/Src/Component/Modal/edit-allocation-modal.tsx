/* File : edit-allocation-modal.tsx
 * Description : Edit allocation modal component
 * Author URI : https://evoqins.com
 * Integrations : NA
 * Version : v1.1
 */
import React, { useEffect, useState } from 'react';
import {
  Modal,
  Text,
  View,
  Platform,
  KeyboardAvoidingView,
  Keyboard,
  TextInput,
  FlatList,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

// manual import
import { COLORS, Styles } from '../../../Theme';
import { PrimaryButton } from '../Button';
import Icon from '../../../Assets/icon';
import { scaleWidth } from '../../../Helper/responsive';

type EditAllocationModalProps = {
  show: boolean;
  edit: boolean;
  nominees: any[]; // combined list (existing + new)
  onSave: (updated: any[]) => void;
  onClose: () => void;
};

const EditAllocationModal: React.FC<EditAllocationModalProps> = (
  props: EditAllocationModalProps,
) => {
  const insets = useSafeAreaInsets();

  // useState variables
  const [visible, setVisible] = useState(props?.show);
  const [edit, setEdit] = useState(false);
  const [keyBoardOffsetHeight, setKeyboardOffsetHeight] = useState<number>(0);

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

  // nominee list state
  // const [nomineeList, setNomineeList] = useState(
  //   props?.nominees.map((n) => ({
  //     nominee_id: n.nominee_id ?? null,
  //     nominee_name: n.nominee_name,
  //     relationship: n.relationship,
  //     allocation: Number(n.allocation_percentage ?? n.allocation ?? 0),
  //   })),
  // );

  const [nomineeList, setNomineeList] = useState(props?.nominees);

  // Total allocation
  const totalAllocation = nomineeList.reduce((sum, item) => sum + Number(item.allocation || 0), 0);

  const hasInvalidAllocation = nomineeList.some((item) => Number(item.allocation) <= 0);

  useEffect(() => {
    setVisible(props?.show);
  }, [props?.show]);

  const _handleClose = () => {
    setEdit(false);
    props?.onClose();
  };

  const _handleEditAllocation = () => {
    setEdit(true);
  };

  const _handleSave = () => {
    // const formatted_nominee = nomineeList.map((n) => ({
    //   nominee_id: n.nominee_id,
    //   nominee_name: n.nominee_name,
    //   allocation: Number(n.allocation),
    // }));

    // props?.onSave(formatted_nominee);
    props?.onSave(nomineeList);
    props?.onClose();
  };

  const renderReadOnlyItem = ({ item, index }: any) => (
    <View
      style={[
        Styles.borderWidth1,
        Styles.borderColorAmericanSilver,
        Styles.borderRadius16,
        Styles.padding12,
        Styles.marginBottom12,
      ]}
    >
      <Text
        style={[
          Styles.poppinsMedium,
          Styles.colorTextBlack,
          Styles.fontSize12,
          Styles.lineHeight20,
          Styles.marginBottom12,
        ]}
      >
        Nominee {index + 1}
      </Text>

      <View style={[Styles.rowSpaceCenter]}>
        <Text
          style={[
            Styles.poppinsRegular,
            Styles.colorTextBlack,
            Styles.fontSize14,
            Styles.lineHeight18,
            Styles.marginBottom12,
          ]}
        >
          {item.nominee_name}
        </Text>
        <Text
          style={[
            Styles.poppinsRegular,
            Styles.colorTextBlack,
            Styles.fontSize14,
            Styles.lineHeight18,
            Styles.marginBottom12,
          ]}
        >
          {item.allocation}%
        </Text>
      </View>
    </View>
  );

  const renderEditItem = ({ item, index }: any) => (
    <View
      style={[
        Styles.borderWidth1,
        Styles.borderColorAmericanSilver,
        Styles.borderRadius16,
        Styles.padding12,
        Styles.marginVertical8,
      ]}
    >
      <Text
        style={[
          Styles.poppinsMedium,
          Styles.colorTextBlack,
          Styles.fontSize12,
          Styles.lineHeight20,
          Styles.marginBottom12,
        ]}
      >
        Nominee {index + 1}: {item.nominee_name}
      </Text>

      <View style={[Styles.rowSpaceCenter, Styles.marginBottom12]}>
        <Text
          style={[
            Styles.poppinsRegular,
            Styles.colorTextBlack,
            Styles.fontSize14,
            Styles.lineHeight18,
          ]}
        >
          Change allocation percentage*
        </Text>

        <View
          style={[
            Styles.rowSpaceCenter,
            Styles.borderBottomWidth1,
            Styles.borderColorAmericanSilver,
            Styles.Width46,
            Styles.Height24,
          ]}
        >
          <TextInput
            style={[
              Styles.flexOne,
              Styles.poppinsRegular,
              Styles.fontSize14,
              Styles.lineHeight18,
              Styles.colorTextBlack,
              { paddingVertical: 0 },
            ]}
            value={String(item.allocation)}
            keyboardType="numeric"
            maxLength={3}
            onChangeText={(val) => {
              const newList = [...nomineeList];
              newList[index].allocation = Number(val || 0);
              setNomineeList(newList);
            }}
            onSubmitEditing={() => Keyboard.dismiss()}
          />

          <Text
            style={[
              Styles.poppinsRegular,
              Styles.fontSize14,
              Styles.colorGraniteGray,
              Styles.marginLeft4,
            ]}
          >
            %
          </Text>
        </View>
      </View>
    </View>
  );

  return (
    <Modal
      animationType="fade"
      transparent
      statusBarTranslucent
      visible={visible}
      onRequestClose={_handleClose}
    >
      <KeyboardAvoidingView
        behavior={'padding'}
        enabled={Platform.OS === 'ios' ? true : keyBoardOffsetHeight != 0}
        keyboardShouldPersistTaps={'always'}
        style={[Styles.flexOne]}
      >
        <View style={[Styles.flexOne, Styles.justifyFlexEnd, Styles.backgroundColorModal]}>
          <View
            style={[
              Styles.borderTopLeftRadius12,
              Styles.borderTopRightRadius12,
              Styles.backgroundColorWhite,
              Styles.padding16,
              // Styles.maxHeight70,
              {
                paddingBottom:
                  keyBoardOffsetHeight > 0 ? scaleWidth(16) : insets.bottom + scaleWidth(16),
              },
            ]}
          >
            {edit == false ? (
              <View>
                <View style={[Styles.row, Styles.spaceBetween]}>
                  <Text
                    style={[
                      Styles.poppinsSemiBold,
                      Styles.colorTextBlack,
                      Styles.fontSize14,
                      Styles.lineHeight28,
                      Styles.marginBottom4,
                    ]}
                  >
                    {' '}
                    Nominee allocations{' '}
                  </Text>

                  <TouchableOpacity activeOpacity={0.8} onPress={_handleClose}>
                    <Icon name={'close'} size={scaleWidth(16)} color={COLORS.DAVY_GREY} />
                  </TouchableOpacity>
                </View>
                <Text
                  style={[
                    Styles.poppinsRegular,
                    Styles.colorTextBlack,
                    Styles.fontSize12,
                    Styles.lineHeight14,
                    Styles.marginBottom8,
                  ]}
                >
                  Total allocation cannot exceed <Text style={[Styles.poppinsMedium]}>100%</Text>.
                  Current: {totalAllocation}%{' '}
                </Text>
                <Text
                  style={[
                    Styles.poppinsRegular,
                    Styles.colorTextBlack,
                    Styles.fontSize14,
                    Styles.lineHeight20,
                    Styles.marginVertical8,
                  ]}
                >
                  {' '}
                  Current nominee allocations{' '}
                </Text>
                <FlatList
                  data={nomineeList}
                  renderItem={renderReadOnlyItem}
                  keyExtractor={(_, index) => index.toString()}
                />

                <View style={[Styles.marginTop12]}>
                  <PrimaryButton
                    type={1}
                    label="Edit allocations"
                    onPress={_handleEditAllocation}
                  />
                </View>
              </View>
            ) : (
              <ScrollView overScrollMode="never">
                <View style={[Styles.row, Styles.spaceBetween]}>
                  <Text
                    style={[
                      Styles.poppinsSemiBold,
                      Styles.colorTextBlack,
                      Styles.fontSize14,
                      Styles.lineHeight28,
                      Styles.marginBottom4,
                    ]}
                  >
                    Edit nominee allocations
                  </Text>
                  <TouchableOpacity activeOpacity={0.8} onPress={_handleClose}>
                    <Icon name={'close'} size={scaleWidth(16)} color={COLORS.DAVY_GREY} />
                  </TouchableOpacity>
                </View>

                <Text
                  style={[
                    Styles.poppinsRegular,
                    Styles.colorTextBlack,
                    Styles.fontSize12,
                    Styles.lineHeight14,
                    Styles.marginBottom8,
                  ]}
                >
                  Total allocation cannot exceed <Text style={[Styles.poppinsMedium]}>100%</Text>.{' '}
                </Text>
                <Text
                  style={[
                    Styles.poppinsRegular,
                    Styles.colorTextBlack,
                    Styles.fontSize14,
                    Styles.lineHeight20,
                    Styles.marginTop8,
                  ]}
                >
                  Current nominee allocations
                </Text>
                <FlatList
                  data={nomineeList}
                  renderItem={renderEditItem}
                  keyExtractor={(_, index) => index.toString()}
                />
                <Text
                  style={[
                    Styles.poppinsRegular,
                    Styles.colorGraniteGray,
                    Styles.fontSize10,
                    Styles.lineHeight20,
                  ]}
                >
                  Total {totalAllocation}%
                </Text>

                <View style={[Styles.rowSpaceCenter, Styles.marginTop24]}>
                  <View style={[Styles.flexOne, Styles.marginRight8]}>
                    <PrimaryButton type={2} label="Cancel" onPress={_handleClose} />
                  </View>

                  <View style={[Styles.flexOne, Styles.marginLeft8]}>
                    <PrimaryButton
                      type={1}
                      label="Save"
                      isDisabled={totalAllocation != 100 || hasInvalidAllocation}
                      onPress={_handleSave}
                    />
                  </View>
                </View>
              </ScrollView>
            )}
          </View>
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
};

export default EditAllocationModal;
