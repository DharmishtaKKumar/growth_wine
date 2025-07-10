/*
 *   File : sip-dates.jsx
 *   Author URI : https://evoqins.com
 *   Description : sip date modal
 *   Integrations : nil
 *   Version : v1.1
 */

import React, { useState } from 'react';
import { View, Text, Modal, TouchableOpacity } from 'react-native';

//manual imports
import { COLORS, Styles } from '../../../Theme';
import Icon from '../../../Assets/icon';
import { scaleWidth } from '../../../Helper/responsive';
import { PrimaryButton } from '../Button';

// Define the type of data object
type SIPDateProp = {
  show: boolean;
  selected_date: string;
  onClose: () => void;
  onSelectDate: (selectedDate: any) => void;
};

// sip dates
const SIP_DATES = [
  '1',
  '2',
  '3',
  '4',
  '5',
  '6',
  '7',
  '8',
  '9',
  '10',
  '11',
  '12',
  '13',
  '14',
  '15',
  '16',
  '17',
  '18',
  '19',
  '20',
  '21',
  '22',
  '23',
  '24',
  '25',
  '26',
  '27',
  '28',
  '29',
  '30',
];

const SIPDateModal: React.FC<SIPDateProp> = (props: SIPDateProp) => {
  //useState variables
  const [dateSelected, setDateSelected] = useState<string>(props.selected_date);

  // handle onClose
  const _onClose = () => {
    props.onClose?.();
  };

  // Function - on press
  const _handleOnPress = () => {
    props.onSelectDate(dateSelected);
  };

  //handle select item
  function _onSelect(item: any) {
    setDateSelected(item);
  }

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
          <View style={[Styles.row, Styles.spaceBetween, Styles.paddingBottom12]}>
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

          <View style={[Styles.row, Styles.flexWrap, Styles.overFlow]}>
            {SIP_DATES.map((item) => {
              return (
                <TouchableOpacity
                  key={item}
                  style={[
                    Styles.center,
                    Styles.borderRadius32,
                    dateSelected == item
                      ? [Styles.HeightWidth40, Styles.backgroundPrimaryColor]
                      : [Styles.HeightWidth44],
                  ]}
                  activeOpacity={0.7}
                  // disabled={!datesAllowed.includes(item)}
                  onPress={() => _onSelect(item)}
                >
                  <Text
                    style={[
                      Styles.poppinsRegular,
                      Styles.fontSize14,
                      Styles.lineHeight24,
                      Styles.textAlignCenter,
                      dateSelected == item ? [Styles.colorWhite] : [Styles.colorBlack],
                    ]}
                  >
                    {item}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>
          <View style={[Styles.marginTop24, Styles.marginBottom10, Styles.marginHorizontal8]}>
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

export default SIPDateModal;
