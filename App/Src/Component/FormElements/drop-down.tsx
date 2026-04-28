/* File : drop-down.tsx
 * Description : Drop down component
 * Author URI : https://evoqins.com
 * Integrations : NA
 * Version : v1.1
 */

import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';

// manual import
import { Styles, COLORS } from '../../../Theme';
import { scaleWidth } from '../../../Helper/responsive';
import Icon from '../../../Assets/icon';

// Define custom input props object types
type DropDownProps = {
  data: any;
  type: number;
  placeHolder: string;
  label: string;
  error: string;
  isDisabled: boolean;
  loader: boolean;
  isMandatory: boolean;
  onPress?: () => void;
};

const CustomDropDown: React.FC<DropDownProps> = (props: DropDownProps) => {
  return (
    <View>
      {/* label */}
      <Text
        style={[
          Styles.poppinsRegular,
          props.type == 1 ? Styles.fontSize16 : Styles.fontSize14,
          Styles.lineHeight20,
          Styles.colorBlack,
          Styles.marginBottom4,
        ]}
      >
        {props.label}
        {props.isMandatory && <Text style={[Styles.colorErrorRed]}> *</Text>}
      </Text>

      {/* text  */}
      <TouchableOpacity
        activeOpacity={0.8}
        onPress={() => props.onPress?.()}
        style={[
          Styles.flexOne,
          Styles.rowSpaceCenter,
          Styles.Height48,
          Styles.borderBottomWidth05,
          Styles.borderBottomColorLightPink,
          Styles.justifyCenter,
        ]}
        disabled={props.isDisabled}
      >
        <Text
          style={[
            Styles.flexOne,
            Styles.poppinsRegular,
            props.type == 1 ? Styles.fontSize16 : Styles.fontSize14,
            Styles.lineHeight18,
            props.data == '' || props.data == null ? Styles.colorLightGrey : Styles.colorBlack,
          ]}
        >
          {props.data == '' || props.data == null ? props.placeHolder : props.data}
        </Text>
        <Icon
          name={'down-arrow'}
          size={scaleWidth(24)}
          color={COLORS.PRIMARY}
          style={[Styles.marginRight12]}
        />
      </TouchableOpacity>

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
    </View>
  );
};

export default CustomDropDown;
