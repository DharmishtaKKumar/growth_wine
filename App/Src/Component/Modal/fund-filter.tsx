import React, { useEffect, useState } from 'react';
import { Modal, View, Text, TouchableOpacity, FlatList, Keyboard } from 'react-native';
import Icon from '../../../Assets/icon';
import { COLORS, Styles } from '../../../Theme';
import { scaleWidth } from '../../../Helper/responsive';
import { PrimaryButton } from '../Button';
import { SearchInput } from '../FormElements';
import { TouchableWithoutFeedback } from 'react-native';

type FundFilterProps = {
  show: boolean;
  data: any;
  onClose: () => void;
  onPress: () => void;
};

const FundFilterModal: React.FC<FundFilterProps> = (props: FundFilterProps) => {
  const [activeTab, setActiveTab] = useState<any>(props.data[0]);
  const [data, setData] = useState<any>(props.data);
  const [selectedAmc, setSelectedAmc] = useState<any>([]);
  const [selectedSubCategory, setSelectedSubCategory] = useState<number | null>(null);
  const [selectedRisk, setSelectedRisk] = useState<number | null>(null);
  const [selectedSort, setSelectedSort] = useState<number | null>(null);
  const [selectedRatings, setSelectedRatings] = useState<number | null>(null);
  const [filteredList, setFilteredList] = useState<any[]>([]);

  // Set initial tab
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

  // Function - handle select filter
  const _handleToggle = (groupId: number, id: number) => {
    switch (groupId) {
      case 1: // AMC
        setSelectedAmc((prev: any) =>
          prev.includes(id) ? prev.filter((v: any) => v !== id) : [...prev, id],
        );
        break;
      case 2:
        setSelectedSubCategory(id);
        break;
      case 3:
        setSelectedRisk(id);
        break;
      case 4:
        setSelectedSort(id);
        break;
      case 5:
        setSelectedRatings(id);
        break;
    }
  };

  // Function - handle clear all
  const _handleClearAll = () => {
    setSelectedAmc([]);
    setSelectedSubCategory(null);
    setSelectedRisk(null);
    setSelectedSort(null);
    setSelectedRatings(null);
  };

  // Function - handle search
  const _handleSearch = (text: string) => {
    if (!text.trim()) {
      setFilteredList(activeTab?.filters || []);
      return;
    }

    const filtered = (activeTab?.filters || []).filter((item: any) =>
      item.name.toLowerCase().includes(text.toLowerCase()),
    );

    setFilteredList(filtered);
  };

  // Function - handle Cancel
  const _handleCancel = () => {
    props.onClose();
  };

  // Function - handle apply
  const _handleApply = () => {
    console.log('Selected AMC:', selectedAmc);
    console.log('Sub Category:', selectedSubCategory);
    console.log('Risk:', selectedRisk);
    console.log('Sort By:', selectedSort);
    console.log('Ratings:', selectedRatings);
    props.onPress();
  };

  const _renderFilterItem = ({ item }: { item: any }) => {
    const groupId = activeTab.id;
    const filterType = activeTab.filterType || 'checkbox';

    let selected: any;
    switch (groupId) {
      case 1:
        selected = selectedAmc;
        break;
      case 2:
        selected = selectedSubCategory;
        break;
      case 3:
        selected = selectedRisk;
        break;
      case 4:
        selected = selectedSort;
        break;
      case 5:
        selected = selectedRatings;
        break;
      default:
        selected = null;
    }

    const isSelected =
      filterType === 'checkbox' ? (selected as number[]).includes(item.id) : selected === item.id;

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
        activeOpacity={0.8}
        style={[Styles.rowCenter, Styles.marginBottom16]}
        onPress={() => _handleToggle(groupId, item.id, filterType)}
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
            <View style={[Styles.rowCenter, { maxHeight: '80%', minHeight: '80%' }]}>
              {/* Tabs */}
              <View
                style={[
                  Styles.Width116,
                  { borderRightWidth: 1 },
                  Styles.borderColorGrey,
                  Styles.FullHeight,
                ]}
              >
                {data.map((tab: any) => (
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
                        activeTab.id === tab.id ? Styles.colorLavender : Styles.colorBlack,
                      ]}
                    >
                      {tab.name}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>

              {/* Filter Items */}
              <View style={[Styles.Width226]}>
                {activeTab.filterType === 'checkbox' && (
                  <View style={[Styles.paddingHorizontal16, Styles.marginTop8, Styles.Height46]}>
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

                <FlatList
                  data={activeTab?.filterType == 'radio' ? activeTab?.filters || [] : filteredList}
                  bounces={false}
                  overScrollMode="never"
                  keyboardShouldPersistTaps="always"
                  showsVerticalScrollIndicator={false}
                  keyExtractor={(item) => item.id.toString()}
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
