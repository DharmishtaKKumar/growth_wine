/* File : drop-down.tsx
 * Description : Drop Down modal component
 * Author URI : https://evoqins.com
 * Integrations : NA
 * Version : v1.1
 */
import React, { useEffect, useState } from 'react';
import {
  Modal,
  Text,
  View,
  FlatList,
  TouchableOpacity,
  Platform,
  KeyboardAvoidingView,
  Keyboard,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

// manual import
import { Styles, COLORS } from '../../../Theme';
import { SearchInput } from '../FormElements';
import { PrimaryButton } from '../Button';
import Icon from '../../../Assets/icon';
import { scaleWidth } from '../../../Helper/responsive';

type DropDownProps = {
  show: boolean;
  label: string;
  type: string;
  searchInput: boolean;
  data: any;
  selectedId: number | null;
  id: number;
  loader: boolean;
  apiLoading: boolean;
  onClose: () => void;
  onSelection: (item: any, id: number) => void;
  onSearch?: (item: string) => void; // Optional now
};

const DropDownModal: React.FC<DropDownProps> = (props: DropDownProps) => {
  const insets = useSafeAreaInsets();

  const [visible, setVisible] = useState<boolean>(props.show);
  const [data, setData] = useState<any>(props.data);
  const [filteredData, setFilteredData] = useState<any>(props.data);
  const [selectedItemId, setSelectedItemId] = useState<number>(props.selectedId);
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

  useEffect(() => {
    setVisible(props.show);
  }, [props.show]);

  useEffect(() => {
    setData(props.data);
    setFilteredData(props.data);
  }, [props.data]);

  const _handleClose = () => {
    Keyboard.dismiss();
    props.onClose();
  };

  const _handleSelectedItem = (item: any) => {
    Keyboard.dismiss();
    setSelectedItemId(item.id);
    if (props.type != 'cancel-sip') {
      props.onSelection(item, props.id);
    }
  };

  const _handleConfirm = () => {
    const selectedItem = data?.find((item: any) => item.id === selectedItemId);
    if (selectedItem) {
      props.onSelection(selectedItem, props.id);
    }
  };

  const _handleSearch = (text: string) => {
    if (!text.trim()) {
      setFilteredData(data); // reset to original list
      return;
    }

    const filtered = data.filter((item: any) =>
      (item.name || item.label || item.display_name || item.reason || item.slot || '')
        .toLowerCase()
        .includes(text.toLowerCase()),
    );

    setFilteredData(filtered);
  };

  return (
    <Modal
      animationType="fade"
      statusBarTranslucent
      transparent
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
              Styles.paddingTop16,
              Styles.maxHeight70,
              {
                paddingBottom:
                  keyBoardOffsetHeight > 0 ? scaleWidth(16) : insets.bottom + scaleWidth(16),
              },
            ]}
          >
            <View style={[Styles.rowSpaceCenter, Styles.marginBottom8]}>
              <Text
                style={[
                  Styles.poppinsMedium,
                  Styles.fontSize16,
                  Styles.lineHeight20,
                  Styles.colorBlack,
                ]}
              >
                {props.label}
              </Text>
              <TouchableOpacity activeOpacity={0.8} onPress={() => _handleClose()}>
                <View style={[Styles.Height24, Styles.Width24, Styles.center]}>
                  <Icon name={'close'} size={scaleWidth(16)} color={COLORS.BLACK} />
                </View>
              </TouchableOpacity>
            </View>
            {props.searchInput && (
              <View style={[Styles.marginTop8, Styles.marginBottom20, Styles.paddingBottom32]}>
                <SearchInput
                  type={1}
                  editable={true}
                  sortFilterStatus={false}
                  autoFocus={false}
                  onPressItem={_handleSearch}
                  onPressSort={() => {}}
                />
              </View>
            )}

            {props.loader ? (
              <View style={[Styles.flexOne, Styles.center]}>{/* <ScreenLoader /> */}</View>
            ) : (
              <FlatList
                data={filteredData}
                keyExtractor={(item, index) => `radio-${index}`}
                keyboardShouldPersistTaps="always"
                contentContainerStyle={[Styles.flexGrowOne]}
                style={[]}
                renderItem={({ item }) => {
                  const isSelected = selectedItemId === item.id;
                  const displayText =
                    item.label || item.reason || item.display_name || item.slot || item.name || '';

                  return (
                    <TouchableOpacity
                      activeOpacity={0.8}
                      style={[
                        Styles.rowCenter,
                        Styles.marginRight24,
                        Styles.paddingVertical2,
                        Styles.marginBottom16,
                      ]}
                      onPress={() => _handleSelectedItem(item)}
                    >
                      <Icon
                        name={isSelected ? 'selected-circle' : 'unselected-radio'}
                        color={isSelected ? COLORS.PRIMARY : '#CAC9CB'}
                        size={scaleWidth(24)}
                      />
                      <Text
                        style={[
                          Styles.poppinsRegular,
                          Styles.fontSize14,
                          Styles.lineHeight24,
                          Styles.marginLeft8,
                          Styles.colorBlack,
                        ]}
                      >
                        {displayText}
                      </Text>
                    </TouchableOpacity>
                  );
                }}
                ListEmptyComponent={() => (
                  <View style={[Styles.flexOne, Styles.center]}>
                    <Text
                      style={[
                        Styles.poppinsMedium,
                        Styles.fontSize16,
                        Styles.lineHeight20,
                        Styles.colorBlack,
                      ]}
                    >
                      No data found.
                    </Text>
                  </View>
                )}
              />
            )}
            {props.type == 'cancel-sip' && (
              <View style={[Styles.marginTop16]}>
                <PrimaryButton
                  type={1}
                  loading={props?.apiLoading}
                  isDisabled={!selectedItemId}
                  card={false}
                  label="Confirm"
                  onPress={_handleConfirm}
                />
              </View>
            )}
          </View>
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
};

export default DropDownModal;
