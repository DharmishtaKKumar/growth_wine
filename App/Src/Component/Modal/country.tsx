/* 
    File: country.tsx
    Description: country modal
    Author URI : https://evoqins.com
    Integration: react-native-toast-message
    Version: V1.1
*/
import React, { useEffect, useState } from 'react';
import { FlatList, Modal, Text, TouchableOpacity, View, Image } from 'react-native';
import { Styles } from '../../../Theme';
type Country = {
  country_code: string;
  country_name: string;
  flag_image: string;
};

type CountryModalProps = {
  selectedId: Country;
  data: Country[];
  type: number;
  show: boolean;
  onSelect?: (item: Country) => void;
  onClose?: () => void;
};

const CountryModal: React.FC<CountryModalProps> = (props: CountryModalProps) => {
  const [filteredData, setFilteredData] = useState<Country[]>(props.data);

  useEffect(() => {
    setFilteredData(props.data);
  }, [props.data]);

  const _onClose = () => {
    props.onClose?.();
  };

  const _handleSelect = (item: Country) => {
    props.onSelect?.(item);
    props.onClose?.();
  };

  // const _handleSearch = (query: string) => {
  //   if (!query?.trim()) {
  //     setFilteredData(data);
  //   } else {
  //     const filtered = data.filter((item) =>
  //       item.country_name.toLowerCase().includes(query.toLowerCase()),
  //     );
  //     setFilteredData(filtered);
  //   }
  // };

  return (
    <Modal
      statusBarTranslucent
      animationType="fade"
      transparent
      visible={props.show}
      onRequestClose={_onClose}
    >
      <View style={[Styles.flexOne, Styles.center, Styles.backgroundColorModal]}>
        <View
          style={[
            Styles.Width250,
            Styles.Height336,
            Styles.padding16,
            Styles.borderRadius4,
            Styles.backgroundColorWhite,
          ]}
        >
          <FlatList
            data={filteredData}
            keyExtractor={(item, index) => `country-${index}`}
            showsVerticalScrollIndicator
            contentContainerStyle={[Styles.paddingBottom16]}
            renderItem={({ item }) => {
              const isSelected = props.selectedId?.country_code === item.country_code;

              return (
                <TouchableOpacity
                  activeOpacity={0.8}
                  style={[Styles.paddingBottom8]}
                  onPress={() => _handleSelect(item)}
                >
                  <View
                    style={[
                      Styles.rowCenter,
                      Styles.borderRadius8,
                      Styles.padding8,
                      isSelected
                        ? Styles.backgroundColorLavenderMist
                        : Styles.backgroundColorTransparent,
                    ]}
                  >
                    {/* Flag */}
                    <View style={[Styles.Width20, Styles.Height15, Styles.marginRight8]}>
                      <Image
                        source={{ uri: item.flag_image }}
                        resizeMode="contain"
                        style={[Styles.FullHeight, Styles.FullWidth]}
                      />
                    </View>

                    {/* Country name */}
                    <Text
                      style={[
                        Styles.poppinsRegular,
                        Styles.fontSize14,
                        Styles.lineHeight20,
                        isSelected ? Styles.colorPrimary : Styles.colorBlack,
                      ]}
                      numberOfLines={1}
                    >
                      {item.country_name}
                    </Text>
                  </View>
                </TouchableOpacity>
              );
            }}
            ListEmptyComponent={() => (
              <View style={[Styles.center, Styles.marginTop32]}>
                <Text
                  style={[
                    Styles.poppinsRegular,
                    Styles.fontSize14,
                    Styles.lineHeight20,
                    Styles.colorTextGrey,
                    Styles.textAlignCenter,
                  ]}
                >
                  No results found
                </Text>
              </View>
            )}
          />
        </View>
      </View>
    </Modal>
  );
};

export default CountryModal;
