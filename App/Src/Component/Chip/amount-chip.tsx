/*
 *   File : amount-chip.tsx
 *   Author URI : https://evoqins.com
 *   Description : amount chip component
 *   Integrations : null
 *   Version : v1.1
 */

import React, { Fragment, memo, useEffect, useState } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';

// manual import
import { CONSTANTS, Styles } from '../../../Theme';
import { _formatToRupees } from '../../../Helper/converter';

// Define the type for the data object
type ChipProps = {
  id: number;
  name: number;
  _handlePress?: () => void;
};

const AmountChip: React.FC<ChipProps> = (props: ChipProps) => {
  const [chipData, setChipData] = useState(props.data);

  useEffect(() => {
    setChipData(props.data);
  }, [props.data]);

  // Function - handling pressing of chip
  const _handlePress = (id: number) => {
    props.onPress(id);
  };

  return (
    <Fragment>
      <TouchableOpacity activeOpacity={0.7} onPress={() => _handlePress(chipData.id)}>
        <View
          style={[
            Styles.borderRadius32,
            Styles.borderWidth1,
            Styles.paddingVertical4,
            Styles.paddingHorizontal8,
            Styles.borderColorPrimary,
            Styles.backgroundColorWhite,
          ]}
        >
          <Text
            style={[
              Styles.fontSize12,
              Styles.lineHeight16,
              Styles.interRegular,
              Styles.paddingVertical2,
              Styles.colorPrimary,
            ]}
          >
            ₹
            <Text
              numberOfLines={1}
              style={[
                Styles.poppinsRegular,
                Styles.fontSize12,
                Styles.lineHeight16,
                Styles.colorPrimary,
              ]}
            >
              {_formatToRupees(chipData.name)}
            </Text>
          </Text>
        </View>
      </TouchableOpacity>
    </Fragment>
  );
};

export default AmountChip;
