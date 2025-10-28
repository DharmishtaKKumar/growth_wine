/* File : chips.tsx
 * Description : file for chips
 * Author URI : https://evoqins.com
 * Integrations : NA
 * Version : v1.1
 */
import React, { useEffect, useState } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';

// manual imports
import { Styles } from '../../../Theme'; // Assuming COLORS.primary is your primary color
import { scaleWidth } from '../../../Helper/responsive';

// Define props
type ChipsProps = {
  data: any;
  type: number;
  title: string;
  selectedId: number | null;
  isMandatory: boolean;
  error: string;
  onPress?: (id: any) => void;
};

const Chips: React.FC<ChipsProps> = (props: ChipsProps) => {
  // useState variables
  const [data, setData] = useState<any>(props.data);

  useEffect(() => {
    setData(props.data);
  }, [props.data]);

  // Function - handle select
  const _handleSelect = (id: any) => {
    props.onPress?.(id);
  };

  return (
    <View>
      <Text
        style={[
          props.type == 3 ? Styles.poppinsMedium : Styles.poppinsRegular,
          props.type == 1 ? Styles.fontSize16 : Styles.fontSize14,
          Styles.lineHeight20,
          Styles.colorBlack,
          props.type == 3 ? Styles.marginBottom16 : Styles.marginBottom12,
        ]}
      >
        {props.title}
        {props.isMandatory && <Text style={[Styles.colorErrorRed]}> *</Text>}
      </Text>
      <View
        style={[
          Styles.row,
          Styles.flexWrap,
          { rowGap: props.type == 3 ? scaleWidth(16) : scaleWidth(8) },
        ]}
      >
        {data.map((item: any) => {
          const isSelected = props.selectedId === item.id;

          return (
            <View key={item.id}>
              <TouchableOpacity activeOpacity={0.8} onPress={() => _handleSelect(item.id)}>
                <View
                  style={[
                    props.type == 3 ? Styles.borderRadius8 : Styles.borderRadius48,
                    props.type != 3 && Styles.borderWidth1,
                    props.type != 3 && isSelected
                      ? Styles.borderColorLightViolet
                      : Styles.borderColorLightish,
                    isSelected
                      ? props.type === 3
                        ? Styles.backgroundColorLavender
                        : Styles.backgroundColorLight
                      : props.type === 3
                      ? Styles.backgroundColorPinkishGrey
                      : Styles.backgroundColorLightWhite,
                    props.type == 3 ? Styles.paddingVertical4 : Styles.paddingVertical2,
                    props.type == 3 ? Styles.paddingHorizontal8 : Styles.paddingHorizontal12,
                    Styles.marginRight8,
                    Styles.center,
                  ]}
                >
                  <Text
                    style={[
                      props.type === 3 ? Styles.fontSize12 : Styles.fontSize14,
                      props.type === 3 ? Styles.lineHeight14 : Styles.lineHeight20,
                      props.type === 3 ? Styles.poppinsMedium : Styles.poppinsRegular,
                      isSelected
                        ? props.type === 3
                          ? Styles.colorWhite
                          : Styles.colorPrimary
                        : props.type === 3
                        ? Styles.colorBlack
                        : Styles.colorGray2,
                    ]}
                  >
                    {item.display_name ? item.display_name : item.name ? item.name : item.label}
                  </Text>
                </View>
              </TouchableOpacity>
            </View>
          );
        })}
      </View>
      {/* Error Text */}
      {!!props.error && (
        <View style={[Styles.marginTop4]}>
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

export default Chips;
