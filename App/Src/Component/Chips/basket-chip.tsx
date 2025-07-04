/* File : basket-chip.tsx
 * Description : file for basket chip
 * Author URI : https://evoqins.com
 * Integrations : NA
 * Version : v1.1
 */

import React, { useEffect, useState } from 'react';
import { View, Text } from 'react-native';

//manual imports
import { Styles } from '../../../Theme';
import LinearGradient from 'react-native-linear-gradient';

// Define the parameter types for each screen in the stack
type ChipItem = {
  id: string | number;
  name: string;
};

// Props type
type BasketChipProps = {
  data: ChipItem[];
};

const BasketChip: React.FC<BasketChipProps> = (props: BasketChipProps) => {
  const [data, setData] = useState<ChipItem[]>(props.data ?? []);

  useEffect(() => {
    setData(props.data ?? []);
  }, [props.data]);

  return (
    <View style={[Styles.row]}>
      {data.map((item) => {
        console.log('item ::', item);

        return (
          <View key={item.id ?? index}>
            <LinearGradient
              colors={['#EFC937', '#9C5AFF']}
              start={{ x: 0.5, y: 0.8 }}
              end={{ x: 0.8, y: 0.8 }}
              style={[
                Styles.borderRadius48,
                { padding: 1 }, // This is the "border thickness"
                Styles.marginRight4,
              ]}
            >
              <View
                style={[
                  //Styles.flexOne,
                  Styles.backgroundColorWhite,
                  Styles.borderRadius48,
                  Styles.paddingHorizontal6,
                  Styles.paddingVertical2,
                  Styles.Height16,
                ]}
              >
                <Text
                  style={[
                    Styles.fontSize10,
                    Styles.lineHeight12,
                    Styles.poppinsRegular,
                    Styles.colorBlack,
                  ]}
                >
                  {item.name}
                </Text>
              </View>
            </LinearGradient>
          </View>
        );
      })}
    </View>
  );
};
export default BasketChip;
