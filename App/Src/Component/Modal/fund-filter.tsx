import React, { useEffect, useState } from 'react';
import { Modal, View, Text, TouchableOpacity, FlatList, Keyboard, Platform } from 'react-native';
import Icon from '../../../Assets/icon';
import { COLORS, Styles } from '../../../Theme';
import { scaleWidth } from '../../../Helper/responsive';
import { PrimaryButton } from '../Button';
import { SearchInput } from '../FormElements';
import { TouchableWithoutFeedback } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

type FundFilterProps = {
  show: boolean;
  data: any;
  onClose: () => void;
  onPress: () => void;
};

const FundFilterModal: React.FC<FundFilterProps> = (props: FundFilterProps) => {
  const insets = useSafeAreaInsets();
  const [activeTab, setActiveTab] = useState<any>(props.data[0]);
  const [data, setData] = useState<any>(props.data);
  const [selectedFilters, setSelectedFilters] = useState<Record<number, any[]>>({});
  const [filteredList, setFilteredList] = useState<any[]>([]);

  // Reset whenever props.data changes
  useEffect(() => {
    setData(props.data);
    setActiveTab(props.data[0]);
  }, [props.data]);

  useEffect(() => {
    setFilteredList(activeTab?.filters || []);
  }, [activeTab]);

  // Function - handle select filter tab
  const _handleSelectTab = (tab: (typeof data)[0]) => {
    setActiveTab(tab);
  };

  // Function - handle toggle
  const _handleToggle = (groupId: number, value: any, filterType: string) => {
    setSelectedFilters((prev) => {
      const current = prev[groupId] || [];

      if (filterType === 'checkbox') {
        return {
          ...prev,
          [groupId]: current.includes(value)
            ? current.filter((v: any) => v !== value)
            : [...current, value],
        };
      } else {
        return {
          ...prev,
          [groupId]: [value], // only one allowed
        };
      }
    });
  };

  // Function - handle clear all
  const _handleClearAll = () => {
    setSelectedFilters({});
  };

  // Function - handle search
  const _handleSearch = (text: string) => {
    if (!text.trim()) {
      setFilteredList(activeTab?.filters || []);
      return;
    }
    const filtered = (activeTab?.filters || []).filter((item: any) => {
      const label = typeof item.name === 'string' ? item.name : item?.name?.label || '';
      return label.toLowerCase().includes(text.toLowerCase());
    });
    setFilteredList(filtered);
  };

  // Function - handle Cancel
  const _handleCancel = () => {
    props.onClose();
  };
  // Map filter group id -> API key
  const filterKeyMap: Record<number, string> = {
    1: 'scheme_category', // Asset Categories
    2: 'amc_id', // Amc
    3: 'sort_by', // Sort By
    4: 'risk', // Risk
    5: 'fund_option', // Fund Options
    6: 'rating', // Rating
    7: 'mf_collection', // Collections
  };

  // Function - convert selectedFilters into API format
  const _transformFilters = (selectedFilters: Record<number, any[]>, filterData: any[]) => {
    const payload: Record<string, any> = {};

    Object.entries(selectedFilters).forEach(([groupId, values]) => {
      const group = filterData.find((g) => g.id === Number(groupId));
      if (!group) return;

      const apiKey = filterKeyMap[Number(groupId)];
      if (!apiKey) return;

      if (group.filterType === 'checkbox') {
        // array format for checkbox
        payload[apiKey] = values;
      } else {
        // single scalar value for radio btn
        payload[apiKey] = values[0];
      }
    });

    return payload;
  };

  // inside _handleApply
  const _handleApply = () => {
    const transformed = _transformFilters(selectedFilters, data);
    console.log('data sending::', JSON.stringify(transformed));
    props.onPress(transformed);
  };

  const _renderFilterItem = ({ item }: { item: any }) => {
    const groupId = activeTab.id;
    const filterType = activeTab.filterType || 'checkbox';
    const selected = selectedFilters[groupId] || [];

    // 🔹 Normalize
    const label = typeof item.name === 'string' ? item.name : item.name.label;
    const value = typeof item.name === 'string' ? item.id : item.name.value; // use collection "value"

    const isSelected = filterType === 'checkbox' ? selected.includes(value) : selected[0] === value;

    const iconName =
      filterType === 'checkbox'
        ? isSelected
          ? 'selected'
          : 'unselected'
        : isSelected
        ? 'selected-radio'
        : 'unselected-radio';

    return (
      <TouchableOpacity
        activeOpacity={0.8}
        style={[Styles.rowCenter, Styles.marginBottom16]}
        onPress={() => _handleToggle(groupId, value, filterType)} // ✅ pass normalized value
      >
        <Icon
          name={iconName}
          size={scaleWidth(20)}
          color={isSelected ? COLORS.PRIMARY : '#CAC9CB'}
          style={[Styles.marginRight8]}
        />
        <Text style={[Styles.poppinsMedium, Styles.fontSize12, Styles.colorBlack]}>{label}</Text>
      </TouchableOpacity>
    );
  };

  return (
    <Modal
      statusBarTranslucent
      animationType="fade"
      transparent
      visible={props.show}
      onRequestClose={props.onClose}
    >
      <TouchableWithoutFeedback onPress={Keyboard.dismiss} accessible={false}>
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
              Styles.maxHeight70,
              { paddingBottom: Platform.OS === 'ios' ? 0 : insets.bottom },
            ]}
          >
            {/* Header */}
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
              <TouchableOpacity activeOpacity={0.8} onPress={_handleClearAll}>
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

            {/* Tab + Filters */}
            <View style={[Styles.rowCenter, Styles.height80]}>
              {/* Tabs */}
              <View
                style={[
                  Styles.Width116,
                  Styles.borderRightWidth1,
                  Styles.borderColorGrey,
                  Styles.FullHeight,
                ]}
              >
                {data?.map((tab: any) => (
                  <TouchableOpacity
                    activeOpacity={0.8}
                    key={tab.id}
                    onPress={() => _handleSelectTab(tab)}
                    style={[Styles.marginVertical8]}
                  >
                    <Text
                      style={[
                        Styles.poppinsMedium,
                        Styles.fontSize14,
                        Styles.lineHeight20,
                        activeTab?.id === tab.id ? Styles.colorLavender : Styles.colorBlack,
                      ]}
                    >
                      {tab.name}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>

              {/* Filter Items */}
              <View style={[Styles.Width226]}>
                {activeTab?.filterType === 'checkbox' && (
                  <View style={[Styles.paddingHorizontal16, Styles.marginTop8, Styles.Height46]}>
                    <SearchInput
                      type={1}
                      editable={true}
                      autoFocus={false}
                      onPressItem={_handleSearch}
                    />
                  </View>
                )}

                <FlatList
                  data={activeTab?.filterType === 'radio' ? activeTab?.filters || [] : filteredList}
                  bounces={false}
                  overScrollMode="never"
                  keyboardShouldPersistTaps="always"
                  showsVerticalScrollIndicator={false}
                  keyExtractor={(item, index) => index.toString()}
                  contentContainerStyle={[Styles.paddingHorizontal16, Styles.paddingTop16]}
                  renderItem={_renderFilterItem}
                />
              </View>
            </View>

            <View style={[Styles.Height1, Styles.Width328, Styles.backgroundColorGreyLight]} />

            {/* Footer Buttons */}
            <View style={[Styles.rowCenter, Styles.paddingVertical12, Styles.marginBottom16]}>
              <View style={[Styles.flexOne, Styles.marginRight4]}>
                <PrimaryButton
                  type={2}
                  loading={false}
                  isDisabled={false}
                  card={false}
                  label="Cancel"
                  onPress={_handleCancel}
                />
              </View>
              <View style={[Styles.flexOne, Styles.marginLeft4]}>
                <PrimaryButton
                  type={1}
                  loading={false}
                  isDisabled={false}
                  card={false}
                  label="Apply"
                  onPress={_handleApply}
                />
              </View>
            </View>
          </View>
        </View>
      </TouchableWithoutFeedback>
    </Modal>
  );
};

export default FundFilterModal;
