import React, { useEffect, useState } from 'react';
import { View, Text, Keyboard, TouchableOpacity } from 'react-native';
import { CalendarModal } from '../Modal';
import { COLORS, Styles } from '../../../Theme';
import moment from 'moment';
import Icon from '../../../Assets/icon';
import { scaleWidth } from '../../../Helper/responsive';
// Define radio props data object
type datePickerProps = {
  label: string;
  error: string;
  isMandatory: boolean;
  value: string;
  onConfirm: (data: any) => void;
};

const CustomDatePicker: React.FC<datePickerProps> = (props: datePickerProps) => {
  // useState variables
  const [calendarVisible, setCalendarVisible] = useState<boolean>(false);
  const [selectedDate, setSelectedDate] = useState<string>(props.value);

  // set selected date
  useEffect(() => {
    setSelectedDate(props.value);
  }, [props.value]);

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
          Styles.flexOne,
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
                Styles.fontSize16,
                Styles.lineHeight16,
                [selectedDate ? Styles.colorBlack : Styles.colorLightGrey],
              ]}
            >
              {' '}
              {selectedDate
                ? moment(selectedDate, 'DD-MM-YYYY').format('DD/MM/YYYY')
                : 'DD/MM/YYYY'}
            </Text>
            <Icon name="dob" size={scaleWidth(22)} color={COLORS.BLACK} />
          </View>
        </TouchableOpacity>
      </View>

      {/* text input error */}
      <View style={[Styles.Height24]}>
        {(props.error && props.error.length) != 0 && (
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
        )}
      </View>

      {calendarVisible && (
        <CalendarModal
          show={calendarVisible}
          selected_date={selectedDate}
          onClose={_closeCalendar}
          onPress={(date: string) => _confirmDate(date)}
        />
      )}
    </View>
  );
};

export default CustomDatePicker;
