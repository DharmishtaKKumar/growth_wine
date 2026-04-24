/*
 *   File : calendar-input.jsx
 *   Author URI : https://evoqins.com
 *   Description : calendar input modal
 *   Integrations : react-native-calendar-picker
 *   Version : v1.1
 */

import React, { useEffect, useRef, useState } from 'react';
import { View, Modal, TextInput } from 'react-native';
import CalendarPicker from 'react-native-calendar-picker';
import moment from 'moment';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

//manual imports
import { COLORS, Styles } from '../../../Theme';
import Icon from '../../../Assets/icon';
import { scaleWidth } from '../../../Helper/responsive';
import { PrimaryButton } from '../Button';

// Define the type of data object
type CalendarProps = {
  type: number;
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
  const insets = useSafeAreaInsets();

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
          size={scaleWidth(18)}
          color={COLORS.PRIMARY}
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
        fontFamily: 'Poppins-SemiBold',
        fontSize: scaleWidth(16),
        color: isToday && !isSelected ? COLORS.PRIMARY : COLORS.GRANITE_GRAY,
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
            Styles.Width360,
            Styles.padding16,
            Styles.borderTopLeftRadius8,
            Styles.borderTopRightRadius8,
            Styles.backgroundColorWhite,
            Styles.alignItemsCenter,
            { paddingBottom: 16 + insets.bottom },
          ]}
        >
          {/* <View style={[Styles.row, Styles.spaceBetween]}>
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
          </View> */}

          <View style={[]}>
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
                Styles.poppinsSemiBold,
                Styles.fontSize16,
                Styles.lineHeight18,
                Styles.colorBlack,
              ]}
              todayTextStyle={[
                Styles.poppinsSemiBold,
                Styles.fontSize16,
                Styles.lineHeight18,
                Styles.lineHeight20,
              ]}
              nextComponent={<NavButtons type={1} />} // type 1 for next button
              previousComponent={<NavButtons type={2} />}
              disabledDatesTextStyle={{
                fontFamily: 'Poppins-SemiBold',
                fontSize: scaleWidth(16),
              }}
              customDatesStyles={customDatesStyles}
              selectedDayStyle={[
                Styles.backgroundPrimaryColor,
                Styles.Height32,
                Styles.Width30,
                Styles.borderRadius8,
              ]}
              selectedDayTextColor={COLORS.WHITE}
              customDayHeaderStyles={() => ({
                style: {}, // optional view wrapper style
                textStyle: {
                  fontSize: scaleWidth(10),
                  textTransform: 'uppercase',
                  color: '#B5BEC6',
                  letterSpacing: 1.5,
                },
              })}
              onDateChange={(day) => {
                if (firstRun.current == false) {
                  setDateSelected(new Date(day));
                } else {
                  firstRun.current = false;
                }
              }}
            />
          </View>
          <View style={[Styles.marginTop16, Styles.FullWidth]}>
            <PrimaryButton
              type={1}
              loading={false}
              isDisabled={!dateSelected || !(dateSelected instanceof Date)}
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
