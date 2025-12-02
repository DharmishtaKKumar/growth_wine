/*
 *   File : radio-group.tsx
 *   Author URI : https://evoqins.com
 *   Description : radio group component
 *   Integrations : NA
 *   Version : v1.1
 */
import React, { useEffect, useState } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { COLORS, Styles } from '../../../Theme';
import Icon from '../../../Assets/icon';
import { scaleWidth } from '../../../Helper/responsive';

// Define radio props data object
type RadioGroupProps = {
  data: any;
  label: string;
  selectedItem: number;
  isMandatory: boolean;
  onSelectItem: (id: number) => void;
};

const RadioGroup: React.FC<RadioGroupProps> = (props: RadioGroupProps) => {
  // useState variable
  const [data, setData] = useState<any>(props.data);

  // initial set data
  useEffect(() => {
    setData(props.data);
  }, [props.data]);

  // handle radio button selection
  function _handleSelection(id: number) {
    props.onSelectItem(id);
  }

  return (
    <View style={[Styles.flexOne]}>
      {props.label && (
        <Text
          style={[
            Styles.poppinsRegular,
            Styles.fontSize14,
            Styles.lineHeight20,
            Styles.colorBlack,
            Styles.marginBottom12,
          ]}
        >
          {props.label}
          {props.isMandatory && <Text style={[Styles.colorErrorRed]}> *</Text>}
        </Text>
      )}

      {/* Use View with flexWrap to allow wrapping to next line */}
      <View style={[Styles.rowCenter, { flexWrap: 'wrap' }]}>
        {data.map((item: any, index: number) => (
          <TouchableOpacity
            key={`radio-${index}`}
            activeOpacity={0.8}
            disabled={item?.isDisabled ?? false}
            style={[
              Styles.rowCenter,
              { marginRight: scaleWidth(16), marginBottom: scaleWidth(8) },
              item.isDisabled && Styles.opacity48,
            ]}
            onPress={() => _handleSelection(item.id)}
          >
            <Icon
              name={props.selectedItem == item.id ? 'selected-radio' : 'unselected-radio'}
              color={props.selectedItem == item.id ? COLORS.PRIMARY : COLORS.GRANITE_GRAY}
              size={scaleWidth(20)}
            />
            <Text
              style={[
                Styles.poppinsRegular,
                Styles.fontSize14,
                Styles.lineHeight18,
                { marginLeft: scaleWidth(8) },
                Styles.colorBlack,
              ]}
            >
              {item.label ? item.label : item.display_name}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
};

export default RadioGroup;
