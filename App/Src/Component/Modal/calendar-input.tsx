/*
 *   File : calendar-input.jsx
 *   Author URI : https://evoqins.com
 *   Description : calendar input modal
 *   Integrations : react-native-calendar-picker
 *   Version : v1.1
 */

import React, { useEffect, useRef, useState } from 'react';
import { View, Text, Modal, TouchableOpacity, TextInput } from 'react-native';
import CalendarPicker from 'react-native-calendar-picker';
import moment from 'moment';

//manual imports
import { COLORS, Styles } from '../../../Theme';
import Icon from '../../../Assets/icon';
import { scaleWidth } from '../../../Helper/responsive';
import { PrimaryButton } from '../Button';

// Define the type of data object
type CalendarProps = {
  show: boolean;
  selectedDate: any;
  maxDate: any;
  minDate: any;
  initialDate: any;
  onPress: () => void;
  onClose: () => void;
};

const CalendarModal: React.FC<CalendarProps> = (props: CalendarProps) => {
  const calendarRef = useRef<TextInput>(null);
  const firstRun = useRef(true);

  //useState variables
  const [dateSelected, setDateSelected] = useState<string>('');

  // programmatically selecting the date if the selected date is available
  useEffect(() => {
    const date = props.selectedDate;
    if (date != null && date?.length != 0) {
      const parts = date.split('-');
      const hours = new Date().getHours();
      const min = new Date().getMinutes();
      const sec = new Date().getSeconds();
      const calendarDate = new Date(parts[2], parts[1] - 1, parts[0], hours - 6, min - 30, sec);
      setDateSelected(calendarDate);
      calendarRef.current.handleOnPressDay(calendarDate);
    } else {
      firstRun.current = false;
    }
  }, [props.selectedDate]);

  useEffect(() => {
    if (props.selectedDate) {
      const dateParts = props.selectedDate.split('-');
      if (dateParts.length === 3) {
        const [dd, mm, yyyy] = dateParts;
        const jsDate = new Date(`${yyyy}-${mm}-${dd}`);
        setDateSelected(jsDate);
      }
    }
  }, [props.selectedDate]);

  // Function - handle close
  const _onClose = () => {
    props.onClose();
  };

  // Function to convert date return in (y/m/d) format
  function _getJsDate(dt) {
    const formatDate = new Date(dt);
    const responseDate = moment(formatDate).format('DD-MM-YYYY');
    return responseDate;
  }

  // Function - on press
  const _handleOnPress = () => {
    props.onPress(_getJsDate(dateSelected));
  };

  // INLINE COMPONENT - previous and next button components
  const NavButtons = ({ type }) => {
    return (
      <View style={[Styles.padding8]}>
        <Icon
          name={'right-arrow'}
          size={scaleWidth(20)}
          color={COLORS.BLACK}
          style={[type == 2 && Styles.transForm180]}
        />
      </View>
    );
  };

  // custom style for calendar dates
  const customDatesStyles = (date) => {
    const today = moment();
    const isToday = today.isSame(date, 'day');
    const isSelected = moment(dateSelected).isSame(date, 'day');

    return {
      textStyle: {
        fontFamily: 'POPPINS-REGULAR',
        fontSize: scaleWidth(12),
        color: isToday && !isSelected ? COLORS.PRIMARY : COLORS.BLACK,
      },
    };
  };

  return (
    <Modal
      statusBarTranslucent
      animationType={'fade'}
      transparent={true}
      visible={props.show}
      onRequestClose={() => _onClose()}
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
          ]}
        >
          <View style={[Styles.row, Styles.spaceBetween]}>
            <Text
              style={[
                Styles.fontSize14,
                Styles.lineHeight28,
                Styles.poppinsSemiBold,
                Styles.colorBlack,
              ]}
            >
              Change SIP date
            </Text>
            <TouchableOpacity activeOpacity={0.7} onPress={() => _onClose()}>
              <Icon name={'close'} size={scaleWidth(16)} color={COLORS.DAVY_GREY} />
            </TouchableOpacity>
          </View>

          <View style={[Styles.Height288, Styles.Width320]}>
            <CalendarPicker
              selectedStartDate={dateSelected}
              maxDate={props.maxDate}
              minDate={props.minDate}
              ref={calendarRef}
              initialDate={dateSelected.length == 0 ? props.initialDate : dateSelected}
              todayBackgroundColor="transparent"
              restrictMonthNavigation={false}
              dayLabelsWrapper={{ borderColor: 'transparent' }}
              textStyle={[
                Styles.poppinsRegular,
                Styles.fontSize14,
                Styles.lineHeight20,
                Styles.colorBlack,
              ]}
              todayTextStyle={[
                Styles.poppinsRegular,
                Styles.fontSize12,
                Styles.lineHeight20,
                Styles.colorWhite,
              ]}
              nextComponent={<NavButtons type={1} />} // type 1 for next button
              previousComponent={<NavButtons type={2} />}
              customDatesStyles={customDatesStyles}
              selectedDayStyle={[Styles.backgroundPrimaryColor]}
              selectedDayTextStyle={[Styles.poppinsRegular, Styles.fontSize12, Styles.colorWhite]}
              customDayHeaderStyles={() => ({ textStyle: { fontSize: 14 } })}
              onDateChange={(day) => {
                if (firstRun.current == false) {
                  setDateSelected(new Date(day));
                } else {
                  firstRun.current = false;
                }
              }}
            />
          </View>
          <View style={[Styles.marginTop16]}>
            <PrimaryButton
              type={1}
              loading={false}
              isDisabled={false}
              card={false}
              label="Confirm date"
              onPress={_handleOnPress}
            />
          </View>
        </View>
      </View>
    </Modal>
  );
};

export default CalendarModal;
