/*
 *   File : pause-autopay.jsx
 *   Author URI : https://evoqins.com
 *   Description : pause auto pay modal
 *   Integrations : react-native-calendar-picker
 *   Version : v1.1
 */

import React, { useEffect, useState } from 'react';
import { View, Text, Modal, TouchableOpacity } from 'react-native';
import { PrimaryButton } from '../Button';
import { COLORS, Styles } from '../../../Theme';
import Icon from '../../../Assets/icon';
import { scaleWidth } from '../../../Helper/responsive';
import { CustomDatePicker } from '../FormElements';

// Define the type of data object
type PauseAutopayProps = {
  show: boolean;
  // errorToast: any;
  from: string;
  pause: string;
  onPause: (fromDate: string, pauseDate: string) => void;
  onCancel: () => void;
};

const PauseAutopayModal: React.FC<PauseAutopayProps> = (props: PauseAutopayProps) => {
  // useState variable
  const [fromDate, setFromDate] = useState<any>(props.from);
  const [fromDateError, setFromDateError] = useState<string>('');
  const [pauseDate, setPauseDate] = useState<any>(props.pause);
  const [pauseDateError, setPauseDateError] = useState<string>('');

  useEffect(() => {
    if (props.show) {
      setFromDate(props.from);
      setPauseDate(props.pause);
    }
  }, [props.show]);

  useEffect(() => {
    setFromDateError('');
  }, [fromDate]);

  useEffect(() => {
    setPauseDateError('');
  }, [pauseDate]);

  // Function - handle close
  const _onClose = () => {
    props.onCancel();
  };

  // Function - handle on pause
  const _onPause = () => {
    const valid = _validation();
    if (valid == true) {
      props.onPause(fromDate, pauseDate);
    }
  };

  // Function - validation function
  const _validation = () => {
    if (fromDate == null || fromDate.length == 0) {
      setFromDateError('Please enter from date.');
      return false;
    } else if (pauseDate == null || pauseDate.length == 0) {
      setPauseDateError('Please enter pause date');
      return false;
    } else if (new Date(pauseDate) < new Date(fromDate)) {
      setPauseDateError('Pause date must be after From date');
      return false;
    }
    return true;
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
          <View style={[Styles.rowCenter, Styles.alignSelfFlexEnd, Styles.marginBottom34]}>
            <Text
              style={[
                Styles.poppinsSemiBold,
                Styles.fontSize16,
                Styles.lineHeight24,
                Styles.colorPureBlack,
                Styles.textAlignCenter,
                Styles.marginRight82,
              ]}
            >
              Pause Autopay
            </Text>
            <TouchableOpacity activeOpacity={0.8} onPress={_onClose}>
              <Icon name={'close'} size={scaleWidth(16)} color={COLORS.DAVY_GREY} />
            </TouchableOpacity>
          </View>
          <View style={[Styles.marginBottom16]}>
            <CustomDatePicker
              label="From"
              type={2}
              isMandatory={true}
              error={fromDateError}
              value={fromDate}
              disabled={false}
              maxDate={new Date()}
              onConfirm={(val: any) => setFromDate(val)}
            />
          </View>
          <View style={[Styles.marginBottom24]}>
            <CustomDatePicker
              label="Pause"
              type={2}
              isMandatory={true}
              error={pauseDateError}
              value={pauseDate}
              disabled={false}
              maxDate={new Date()}
              onConfirm={(val: any) => setPauseDate(val)}
            />
          </View>
          <PrimaryButton
            type={2}
            loading={false}
            isDisabled={false}
            card={false}
            label="Pause autopay"
            onPress={_onPause}
          />
        </View>
      </View>
    </Modal>
  );
};

export default PauseAutopayModal;
