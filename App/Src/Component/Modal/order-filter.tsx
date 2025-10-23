/*
 *   File : order-filter.jsx
 *   Author URI : https://evoqins.com
 *   Description : order filter modal
 *   Integrations : nil
 *   Version : v1.1
 */
import React, { useEffect, useState } from 'react';
import { FlatList, Modal, Text, TouchableOpacity, View } from 'react-native';
import { COLORS, Styles } from '../../../Theme';
import Icon from '../../../Assets/icon';
import { scaleWidth } from '../../../Helper/responsive';
import { PrimaryButton } from '../Button';
import { Chips } from '../Chips';
import { CustomDatePicker } from '../FormElements';

// const ORDER_FILTER_DATA = {
//   date_range: [
//     {
//       id: null,
//       name: 'All',
//     },
//     {
//       id: 1,
//       name: 'Last 3 months',
//     },
//     {
//       id: 2,
//       name: 'Last 6 months',
//     },
//     {
//       id: 3,
//       name: 'Last 1 year',
//     },
//     {
//       id: 4,
//       name: 'Custom date',
//     },
//   ],
//   order_status: [
//     {
//       id: null,
//       name: 'Completed',
//     },
//     {
//       id: 1,
//       name: 'Partially completed',
//     },
//     {
//       id: 2,
//       name: 'Pending',
//     },
//     {
//       id: 3,
//       name: 'Failed',
//     },
//   ],
//   order_type: [
//     {
//       id: null,
//       name: 'All',
//     },
//     {
//       id: 1,
//       name: 'Lumpsum',
//     },
//     {
//       id: 2,
//       name: 'SIP',
//     },
//     {
//       id: 3,
//       name: 'Withdraw',
//     },
//   ],
// };

// props
type OrderFilterProps = {
  show: boolean;
  filterData: any;
  onApplyFilter?: (filterData: any) => void;
  onPress?: (id: any) => void;
  onClose?: () => void;
};

const OrderFilter: React.FC<OrderFilterProps> = (props: OrderFilterProps) => {
  // useState variable
  const [filterData, setFilterData] = useState<any>(props?.filterData);
  const [selectedOrderType, setSelectedOrderType] = useState<number | null>(
    filterData?.order_type[0]?.id,
  );
  const [selectedOrderStatus, setSelectedOrderStatus] = useState<number | null>(
    filterData?.order_status[0]?.id,
  );
  const [selectedDateRange, setSelectedDateRange] = useState<number | null>(
    filterData?.date_range[0]?.id,
  );
  const [fromDate, setFromDate] = useState<Date | null>(null);
  // const [fromDateError, setFromDateError] = useState<string>('');
  const [toDate, setToDate] = useState<Date | null>(null);
  // const [toDateError, setToDateError] = useState<string>('');

  useEffect(() => {
    setFilterData(props?.filterData);
  }, []);

  // handle onClose
  const _onClose = () => {
    props.onClose?.();
  };

  // Function - handle select order filter data\
  const _handleSelect = (id: number | null, type: number) => {
    if (type === 1) {
      setSelectedOrderType(id);
    } else if (type === 2) {
      setSelectedOrderStatus(id);
    } else if (type === 3) {
      if (id === null) {
        // Select-all behavior
        setSelectedDateRange(null);
      } else {
        setSelectedDateRange(id);
      }
    }
  };

  // Function - handle apply filter
  const _handleApply = () => {
    // const selectedDateObj = filterData.date_range.find(
    //   (item: any) => item.id === selectedDateRange,
    // );

    const filterPayload = {
      date_range: selectedDateRange,
      order_status: selectedOrderStatus,
      order_type: selectedOrderType,
    };

    props.onApplyFilter?.(filterPayload); // pass filter data to parent
    _onClose(); // close modal after applying
  };

  // Function clear all
  const _handleClearAll = () => {
    setSelectedOrderType(null);
    setSelectedOrderStatus(null);
    setSelectedDateRange(null);
  };
  return (
    <Modal
      statusBarTranslucent
      animationType="fade"
      transparent
      visible={props.show}
      onRequestClose={_onClose}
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
            Styles.borderTopRightRadius24,
            Styles.borderTopLeftRadius24,
            Styles.backgroundColorWhite,
          ]}
        >
          <View style={[Styles.rowSpaceCenter, Styles.marginBottom16]}>
            <Text
              style={[
                Styles.poppinsMedium,
                Styles.fontSize14,
                Styles.lineHeight16,
                Styles.colorBlack,
              ]}
            >
              Filters
            </Text>
            <TouchableOpacity activeOpacity={0.7} style={[]} onPress={_handleClearAll}>
              <Text
                style={[
                  Styles.poppinsMedium,
                  Styles.fontSize14,
                  Styles.lineHeight16,
                  Styles.colorLavender,
                ]}
              >
                Clear all
              </Text>
            </TouchableOpacity>
          </View>
          <View style={[Styles.marginBottom16]}>
            <Chips
              type={3}
              data={filterData.order_type}
              title="Order type"
              selectedId={selectedOrderType}
              isMandatory={false}
              error={''}
              onPress={(id) => _handleSelect(id, 1)}
            />
          </View>
          <View style={[Styles.marginBottom16]}>
            <Chips
              type={3}
              data={filterData.order_status}
              title="Order status"
              selectedId={selectedOrderStatus}
              isMandatory={false}
              error={''}
              onPress={(id) => _handleSelect(id, 2)}
            />
          </View>
          <View>
            <Text
              style={[
                Styles.poppinsMedium,
                Styles.fontSize14,
                Styles.lineHeight18,
                Styles.marginBottom16,
                Styles.colorBlack,
              ]}
            >
              Date range
            </Text>
            <FlatList
              data={filterData.date_range}
              keyExtractor={(item, index) => `radio-${index}`}
              horizontal={true}
              bounces={false}
              scrollEnabled={false}
              overScrollMode={'never'}
              contentContainerStyle={[Styles.flexOne, Styles.flexWrap, { rowGap: scaleWidth(16) }]}
              showsVerticalScrollIndicator={false}
              showsHorizontalScrollIndicator={false}
              keyboardShouldPersistTaps={'always'}
              renderItem={({ item }) => {
                const isSelected =
                  selectedDateRange === null ? item.id === null : selectedDateRange === item.id;
                return (
                  <View style={[Styles.marginRight8]}>
                    <TouchableOpacity
                      activeOpacity={0.8}
                      onPress={() => _handleSelect(item.id, 3)}
                      style={[Styles.rowCenter]}
                    >
                      <Icon
                        name={isSelected ? 'selected-radio' : 'unselected-radio'}
                        color={isSelected ? COLORS.LAVENDER : '#CAC9CB'}
                        size={isSelected ? scaleWidth(18) : scaleWidth(20)}
                        style={[Styles.marginRight8]}
                      />
                      <Text
                        style={[
                          Styles.poppinsMedium,
                          Styles.fontSize12,
                          Styles.lineHeight14,
                          Styles.colorBlack,
                        ]}
                      >
                        {item.label}
                      </Text>
                    </TouchableOpacity>
                  </View>
                );
              }}
            />
          </View>
          {selectedDateRange == 4 && (
            <View style={[Styles.marginTop16, Styles.rowSpaceCenter]}>
              <View style={[Styles.flexOne, Styles.marginRight8]}>
                <CustomDatePicker
                  label="From"
                  type={2}
                  isMandatory={false}
                  error={''}
                  value={fromDate}
                  maxDate={new Date()}
                  onConfirm={(val) => setFromDate(val)}
                />
              </View>
              <View style={[Styles.flexOne]}>
                <CustomDatePicker
                  label="To"
                  type={2}
                  isMandatory={false}
                  error={''}
                  value={toDate}
                  maxDate={new Date()}
                  onConfirm={(val) => setToDate(val)}
                />
              </View>
            </View>
          )}
          <View style={[Styles.rowSpaceCenter, Styles.marginTop16]}>
            <View style={[Styles.flexOne]}>
              <PrimaryButton
                type={2}
                loading={false}
                isDisabled={false}
                card={false}
                label="Cancel"
                onPress={_onClose}
              />
            </View>
            <View style={[Styles.flexOne, Styles.marginLeft8]}>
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
    </Modal>
  );
};

export default OrderFilter;
