/* 
    File: country.tsx
    Description: country modal
    Author URI : https://evoqins.com
    Integration: react-native-toast-message
    Version: V1.1
*/
import React, { useEffect, useState } from 'react';
import { FlatList, Modal, StyleSheet, Text, TouchableOpacity, View, Image } from 'react-native';
import { COLORS, CONSTANTS } from '../../../Theme';
import { scaleHeight, scaleWidth } from '../../../Helper/responsive';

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
      <View style={styles.container}>
        <View style={styles.contentContainer}>
          <FlatList
            data={filteredData}
            keyExtractor={(item, index) => `country-${index}`}
            showsVerticalScrollIndicator
            contentContainerStyle={styles.listContainer}
            renderItem={({ item }) => {
              const isSelected = props.selectedId?.country_code === item.country_code;

              return (
                <TouchableOpacity
                  activeOpacity={0.8}
                  style={styles.itemContainer}
                  onPress={() => _handleSelect(item)}
                >
                  <View
                    style={{
                      ...styles.item,
                      backgroundColor: isSelected ? COLORS.LAVENDER_MIST : 'transparent',
                    }}
                  >
                    {/* Flag */}
                    <View style={styles.flagContainer}>
                      <Image
                        source={{ uri: item.flag_image }}
                        resizeMode="contain"
                        style={{ height: '100%', width: '100%' }}
                      />
                    </View>

                    {/* Country name */}
                    <Text
                      style={{
                        ...styles.name,
                        color: isSelected ? COLORS.PRIMARY : COLORS.BLACK,
                      }}
                      numberOfLines={1}
                    >
                      {item.country_name}
                    </Text>
                  </View>
                </TouchableOpacity>
              );
            }}
            ListEmptyComponent={() => (
              <View style={styles.emptyContainer}>
                <Text style={styles.text}>No results found</Text>
              </View>
            )}
          />
        </View>
      </View>
    </Modal>
  );
};

export default CountryModal;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.MODAL,
    justifyContent: 'center',
    alignItems: 'center',
  },
  contentContainer: {
    width: scaleWidth(250),
    height: scaleHeight(336),
    padding: scaleWidth(16),
    borderRadius: scaleWidth(4),
    backgroundColor: COLORS.WHITE,
  },
  listContainer: {
    paddingBottom: scaleWidth(16),
  },
  itemContainer: {
    paddingBottom: scaleWidth(8),
  },
  item: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: scaleWidth(8),
    padding: scaleWidth(8),
  },
  flagContainer: {
    width: scaleWidth(20),
    height: scaleHeight(15),
    marginRight: scaleWidth(8),
  },
  name: {
    fontFamily: CONSTANTS.Fonts.regular,
    fontSize: scaleWidth(14),
    lineHeight: scaleWidth(20),
  },
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: scaleWidth(32),
  },
  text: {
    fontFamily: CONSTANTS.Fonts.regular,
    fontSize: scaleWidth(14),
    lineHeight: scaleWidth(20),
    textAlign: 'center',
    color: COLORS.TEXT_GREY,
  },
});
