/* 
    File: social-login-button.tsx
    Description:  social login button 
    Author URI : https://evoqins.com
    Integration: NA
    Version: V1.1
*/

import React from 'react';
import { Image, StyleSheet, TouchableOpacity, View } from 'react-native';
import { scaleHeight, scaleWidth } from '../../../Helper/responsive';
import { COLORS } from '../../../Theme';
import Images from '../../../Assets/Images';

// Define Primary button props data object
type SocialLoginProp = {
  isDisabled: boolean;
  loading: boolean;
  onPress: () => void;
};

const SocialLoginButton: React.FC<SocialLoginProp> = (props: SocialLoginProp) => {
  return (
    <View style={styles.container}>
      <TouchableOpacity
        activeOpacity={0.9}
        style={styles.btn}
        disabled={props.isDisabled}
        onPress={() => props.onPress()}
      >
        <Image source={Images.google_logo} style={styles.btnImg} />
      </TouchableOpacity>
    </View>
  );
};

export default SocialLoginButton;

const styles = StyleSheet.create({
  container: {},
  btn: {
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: scaleWidth(50),
    height: scaleHeight(48),
    borderWidth: scaleWidth(1),
    borderColor: COLORS.PRIMARY,
  },
  btnImg: {
    height: scaleHeight(22),
    width: scaleWidth(20),
  },
});
