import React, { useEffect, useState } from 'react';
import { Modal, View, Text, TouchableOpacity, FlatList } from 'react-native';
import Icon from '../../../Assets/icon';
import { COLORS, Styles } from '../../../Theme';
import { scaleWidth } from '../../../Helper/responsive';

type FundFilterProps = {
  show: boolean;
  onClose: () => void;
};

const FILTER_DATA = [
  {
    id: 1,
    name: 'AMC',
    filterType: 'checkbox',
    filters: [
      { id: 1, name: 'Axis Mutual fund' },
      { id: 2, name: 'Bajaj Finserv Mutual Fund' },
      { id: 3, name: 'Baroda Mutual Fund' },
      { id: 4, name: 'HDFC Mutual Fund' },
      { id: 5, name: 'Bank of India Mutual Fund' },
    ],
  },
  {
    id: 2,
    name: 'Sub category',
    filterType: 'radio',
    filters: [
      { id: 1, name: 'Index funds' },
      { id: 2, name: 'Large cap' },
      { id: 3, name: 'Mid cap' },
      { id: 4, name: 'Small cap' },
      { id: 5, name: 'Flexi cap' },
    ],
  },
  {
    id: 3,
    name: 'Risk',
    filterType: 'radio',
    filters: [
      { id: 1, name: 'Low' },
      { id: 2, name: 'Balanced' },
      { id: 3, name: 'Moderate' },
      { id: 4, name: 'Aggressive' },
      { id: 5, name: 'Very Aggressive' },
    ],
  },
  {
    id: 4,
    name: 'Sort by',
    filterType: 'radio',
    filters: [
      { id: 1, name: 'Popularity' },
      { id: 2, name: 'Ratings - Low to High' },
      { id: 3, name: '3Y Returns - High to Low' },
      { id: 4, name: '3Y Returns - Low to High' },
    ],
  },
  {
    id: 5,
    name: 'Ratings',
    filterType: 'radio',
    filters: [
      { id: 1, name: '4' },
      { id: 2, name: '4' },
      { id: 3, name: '3' },
      { id: 4, name: '2' },
      { id: 5, name: '1' },
    ],
  },
];

const FundFilterModal: React.FC<FundFilterProps> = ({ show, onClose }) => {
  const [activeTab, setActiveTab] = useState(FILTER_DATA[0].name);
  const [selectedValues, setSelectedValues] = useState<{ [key: string]: any }>({});
  const [filteredData, seFilteredData] = useState<any>([]);

  useEffect(() => {
    seFilteredData(FILTER_DATA.find((item) => item.name === activeTab));
  }, []);

  const _handleSelectTab = (name: string) => {
    setActiveTab(name);
    const currentFilter = FILTER_DATA.find((item) => item.name === name);
    seFilteredData(currentFilter);
  };

  const handleToggle = (group: string, value: string, type: string) => {
    setSelectedValues((prev) => {
      const current = prev[group] ?? (type === 'checkbox' ? [] : '');

      if (type === 'checkbox') {
        const updated = current.includes(value)
          ? current.filter((v: string) => v !== value)
          : [...current, value];
        return { ...prev, [group]: updated };
      } else {
        return { ...prev, [group]: value };
      }
    });
  };

  const renderFilterItem = ({ item }: { item: any }) => {
    if (!filteredData) return null;

    const filterType = filteredData.filterType || 'checkbox';
    const group = filteredData.name;
    const selected = selectedValues[group] ?? (filterType === 'checkbox' ? [] : '');

    const isSelected =
      filterType === 'checkbox' ? selected.includes(item.name) : selected === item.name;

    const iconName =
      filterType === 'checkbox'
        ? isSelected
          ? 'selected'
          : 'unselected'
        : isSelected
        ? 'selected-circle'
        : 'unselected-radio';

    return (
      <TouchableOpacity
        style={[Styles.rowCenter, Styles.marginBottom16]}
        onPress={() => handleToggle(group, item.name, filterType)}
      >
        <Icon
          name={iconName}
          size={scaleWidth(20)}
          color={isSelected ? COLORS.PRIMARY : '#CAC9CB'}
          style={[Styles.marginRight8]}
        />
        <Text style={[Styles.poppinsMedium, Styles.fontSize12, Styles.colorBlack]}>
          {item.name}
        </Text>
      </TouchableOpacity>
    );
  };

  return (
    <Modal
      statusBarTranslucent
      animationType={'fade'}
      transparent
      visible={show}
      onRequestClose={onClose}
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
            Styles.Height545,
          ]}
        >
          <View style={[Styles.rowSpaceCenter, Styles.marginBottom16]}>
            <Text
              style={[
                Styles.poppinsMedium,
                Styles.fontSize14,
                Styles.lineHeight20,
                Styles.colorBlack,
              ]}
            >
              Filters
            </Text>
            <TouchableOpacity activeOpacity={0.8}>
              <Text
                style={[
                  Styles.poppinsMedium,
                  Styles.fontSize14,
                  Styles.lineHeight20,
                  Styles.colorLavender,
                ]}
              >
                Clear all
              </Text>
            </TouchableOpacity>
          </View>
          <View style={[Styles.Height1, Styles.Width328, Styles.backgroundColorGreyLight]} />

          <View style={[Styles.rowCenter]}>
            <View
              style={[
                Styles.Width116,
                { borderRightWidth: 1 },
                Styles.borderColorGrey,
                Styles.FullHeight,
              ]}
            >
              {FILTER_DATA.map((tab) => (
                <TouchableOpacity
                  key={tab.id}
                  onPress={() => _handleSelectTab(tab.name)}
                  style={[Styles.marginVertical8]}
                >
                  <Text
                    style={[
                      Styles.poppinsMedium,
                      Styles.fontSize14,
                      Styles.lineHeight20,
                      activeTab === tab.name ? Styles.colorLavender : Styles.colorBlack,
                    ]}
                  >
                    {tab.name}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>

            <View style={[Styles.Width226, Styles.padding16]}>
              <FlatList
                data={filteredData?.filters || []}
                keyExtractor={(item) => item.id.toString()}
                renderItem={renderFilterItem}
                scrollEnabled={false}
              />
            </View>
          </View>
        </View>
      </View>
    </Modal>
  );
};

export default FundFilterModal;
