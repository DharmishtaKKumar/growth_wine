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
  selected_date: string;
  onPress: () => void;
  onClose: () => void;
};

const CalendarModal: React.FC<CalendarProps> = (props: CalendarProps) => {
  const calendarRef = useRef<TextInput>(null);
  // const firstRun = useRef(true);

  //useState variables
  const [dateSelected, setDateSelected] = useState<string>('');

  // programmatically selecting the date if the selected date is available
  // useEffect(() => {
  //   console.log('props.selected_date', props.selected_date);

  //   const date = props.selected_date;
  //   console.log('date:', date);

  //   if (date != null && date?.length != 0) {
  //     const parts = date.split('-');
  //     const hours = new Date().getHours();
  //     const min = new Date().getMinutes();
  //     const sec = new Date().getSeconds();
  //     const calendarDate = new Date(parts[2], parts[1] - 1, parts[0], hours - 6, min - 30, sec);
  //     setDateSelected(calendarDate);
  //     calendarRef.current.handleOnPressDay(calendarDate);
  //   } else {
  //     firstRun.current = false;
  //   }
  // }, [props.dateSelected]);
  useEffect(() => {
    if (props.selected_date) {
      const dateParts = props.selected_date.split('-');
      if (dateParts.length === 3) {
        const [dd, mm, yyyy] = dateParts;
        const jsDate = new Date(`${yyyy}-${mm}-${dd}`);
        setDateSelected(jsDate);
      }
    }
  }, [props.selected_date]);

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
              ref={calendarRef}
              customStyles={{
                headerWrapper: {
                  height: 0, // Hide month title & nav arrows
                  overflow: 'hidden',
                },
                dayLabelsWrapper: {
                  marginBottom: 10,
                },
              }}
              previousTitle=" "
              nextTitle=" "
              todayBackgroundColor="#f2e6ff"
              selectedDayColor="#7300e6"
              selectedDayTextColor="#FFFFFF"
              customDatesStyles={() => ({})}
              textStyle={{ fontSize: 16 }}
              customDayHeaderStyles={() => ({ textStyle: { fontSize: 14 } })}
              onDateChange={(date) => {
                setDateSelected(date);
              }}
            />
          </View>
          <View style={[]}>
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
