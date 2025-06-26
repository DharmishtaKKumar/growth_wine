/* 
    File: primary-button.tsx
    Description:  primary button 
    Author URI : https://evoqins.com
    Integration: NA
    Version: V1.1
*/

import React from 'react';
import { ActivityIndicator, Image, Text, TouchableOpacity, View } from 'react-native';
import { COLORS, Styles } from '../../../Theme';

// Define Primary button props data object
type PrimaryButtonProp = {
  type: number;
  icon?: string;
  image?: string;
  label: string;
  card: boolean;
  isDisabled: boolean;
  loading: boolean;
  onPress: () => void;
};

const PrimaryButton: React.FC<PrimaryButtonProp> = (props: PrimaryButtonProp) => {
  return (
    <View style={[]}>
      <TouchableOpacity
        activeOpacity={0.9}
        style={[
          Styles.center,
          Styles.borderRadius50,
          Styles.Height48,
          props.isDisabled == true
            ? Styles.backgroundColorLavenderBlue
            : props.type == 1
            ? Styles.backgroundPrimaryColor
            : Styles.backgroundColorWhite,
          props.type == 2 && Styles.borderWidth1,
          props.type == 2 && Styles.borderColorPrimary,
        ]}
        onPress={() => props.onPress()}
        disabled={props.isDisabled || props.loading}
      >
        {props.loading ? (
          <View>
            <ActivityIndicator
              color={props.type == 1 ? COLORS.WHITE : COLORS.PRIMARY}
              size={'small'}
            />
          </View>
        ) : (
          <TouchableOpacity
            activeOpacity={0.9}
            disabled={props.isDisabled}
            style={[Styles.rowCenter]}
            onPress={() => props.onPress()}
          >
            {props.image && (
              <Image
                source={{ uri: props.image }}
                style={[Styles.HeightWidth18, Styles.marginRight8]}
                resizeMode="contain"
              />
            )}

            <Text
              style={[
                Styles.poppinsMedium,
                Styles.fontSize14,
                Styles.lineHeight20,
                props.type == 1 ? Styles.colorWhite : Styles.colorPrimary,
              ]}
            >
              {props.label}
            </Text>
          </TouchableOpacity>
        )}
      </TouchableOpacity>
    </View>
  );
};

export default PrimaryButton;
