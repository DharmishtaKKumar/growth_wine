/* File : date-picker.tsx
 * Description :date picker component
 * Author URI : https://evoqins.com
 * Integrations :NIL
 * Version : v1.1
 */

import React, { useEffect, useState } from 'react';
import { View, Text, Keyboard, TouchableOpacity } from 'react-native';
import moment from 'moment';

// manual import
import { CalendarModal } from '../Modal';
import { COLORS, Styles } from '../../../Theme';
import Icon from '../../../Assets/icon';
import { scaleWidth } from '../../../Helper/responsive';
// Define radio props data object
type datePickerProps = {
  label: string;
  error: string;
  type: number;
  isMandatory: boolean;
  value: string;
  maxDate: any;
  minDate: any;
  defaultDate: any;
  disabled: boolean;
  onConfirm: (data: any) => void;
};

const CustomDatePicker: React.FC<datePickerProps> = (props: datePickerProps) => {
  // useState variables
  const [calendarVisible, setCalendarVisible] = useState<boolean>(false);
  const [maxDate, setMaxDate] = useState<Date>(props.maxDate);
  const [minDate, setMinDate] = useState<string>(props.minDate);
  const [defaultDates, setDefaultDates] = useState<string>(props.defaultDate);
  const [selectedDate, setSelectedDate] = useState<string>(props.value);

  // set min and max date
  useEffect(() => {
    if (props.maxDate) {
      setMaxDate(props.maxDate);
    }
    if (props.minDate) {
      setMinDate(props.minDate);
    }
  }, [props.maxDate, props.minDate]);

  // set selected date
  useEffect(() => {
    setSelectedDate(props.value);
  }, [props.value]);

  // set default date
  useEffect(() => {
    setDefaultDates(props.defaultDate);
  }, [props.defaultDate]);

  // Function - handling open calendar
  const _openCalendar = (status: boolean) => {
    Keyboard.dismiss();
    setCalendarVisible(status);
  };

  // Function - handling close calendar
  const _closeCalendar = () => {
    setCalendarVisible(false);
  };

  // Function - handling confirm date
  const _confirmDate = (data: any) => {
    props.onConfirm(data);
    setCalendarVisible(false);
  };

  return (
    <View style={[]}>
      {/* label */}
      <Text
        style={[
          Styles.poppinsRegular,
          Styles.fontSize14,
          Styles.lineHeight20,
          Styles.colorBlack,
          Styles.marginBottom4,
        ]}
      >
        {props.label}
        {props.isMandatory && <Text style={[Styles.colorErrorRed]}> *</Text>}
      </Text>
      <View
        style={[
          // Styles.flexOne,
          Styles.Height48,
          Styles.borderBottomWidth05,
          Styles.borderBottomColorLightPink,
          Styles.justifyCenter,
        ]}
      >
        <TouchableOpacity
          activeOpacity={0.8}
          disabled={props.disabled}
          onPress={() => _openCalendar(true)}
        >
          <View style={[Styles.Height48, Styles.rowSpaceCenter, Styles.paddingRight16]}>
            <Text
              style={[
                Styles.poppinsRegular,
                props.type == 1 ? Styles.fontSize16 : Styles.fontSize14,
                Styles.lineHeight18,
                [selectedDate ? Styles.colorBlack : Styles.colorLightGrey],
              ]}
            >
              {' '}
              {selectedDate
                ? moment(selectedDate, 'DD-MM-YYYY').format('DD/MM/YYYY')
                : 'DD/MM/YYYY'}
            </Text>
            <Icon
              name="dob"
              size={scaleWidth(20)}
              color={props.type == 1 ? COLORS.BLACK : COLORS.PRIMARY}
            />
          </View>
        </TouchableOpacity>
      </View>

      {/* text input error */}
      {(props.error && props.error.length) != 0 && (
        <View style={[Styles.Height24]}>
          <Text
            style={[
              Styles.poppinsRegular,
              Styles.fontSize12,
              Styles.lineHeight16,
              Styles.colorErrorRed,
            ]}
            numberOfLines={1}
          >
            {'* '}
            {props.error}
          </Text>
        </View>
      )}

      {calendarVisible && (
        <CalendarModal
          show={calendarVisible}
          selectedDate={selectedDate}
          initialDate={defaultDates ? defaultDates : maxDate}
          maxDate={maxDate}
          minDate={minDate}
          onClose={_closeCalendar}
          onPress={(date: any) => _confirmDate(date)}
        />
      )}
    </View>
  );
};

export default CustomDatePicker;
