/* 
    File: primary-button.tsx
    Description:  primary button 
    Author URI : https://evoqins.com
    Integration: NA
    Version: V1.1
*/

import React from 'react';
import { ActivityIndicator, Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { scaleHeight, scaleWidth } from '../../../Helper/responsive';
import { COLORS, CONSTANTS } from '../../../Theme';

// Define Primary button props data object
type PrimaryButtonProp = {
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
        style={styles.container}
        onPress={() => props.onPress()}
        disabled={props.isDisabled || props.loading}
      >
        {props.loading ? (
          <View>
            <ActivityIndicator color={COLORS.WHITE} size={'small'} />
          </View>
        ) : (
          <TouchableOpacity
            activeOpacity={0.9}
            disabled={props.isDisabled}
            style={styles.btn}
            onPress={() => props.onPress()}
          >
            {/* {
                            (props.icon) &&
                            // <Icon name={props.icon}
                            //     size={CONSTANTS.Width20}
                            //     color={(props.isDisabled == true) ? COLORS.CADET_GREY : COLORS.PRIMARY}
                            //     style={[Styles.paddingRight8]} />
                        } */}
            {props.image && (
              <Image source={{ uri: props.image }} style={styles.btnImg} resizeMode="contain" />
            )}

            <Text style={styles.btnLabel}>{props.label}</Text>
          </TouchableOpacity>
        )}
      </TouchableOpacity>
    </View>
  );
};

export default PrimaryButton;

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: scaleWidth(50),
    height: scaleHeight(48),
    backgroundColor: COLORS.PRIMARY,
  },
  btn: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  btnIcon: {},
  btnImg: {
    height: scaleHeight(18),
    width: scaleWidth(18),
    marginRight: scaleWidth(8),
  },
  btnLabel: {
    fontFamily: CONSTANTS.Fonts.medium,
    fontSize: scaleWidth(14),
    lineHeight: scaleWidth(20),
    color: COLORS.WHITE,
  },
});
