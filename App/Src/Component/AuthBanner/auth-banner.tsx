/* File : auth-banner.tsx
 * Description : auth banner
 * Author URI : https://evoqins.com
 * Integrations : @react-navigation/stack,@react-navigation/native
 * Version : v1.1
 */
import React from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity, Keyboard } from 'react-native';
import { scaleHeight, scaleWidth } from '../../../Helper/responsive';
import { COLORS, CONSTANTS } from '../../../Theme';
import Images from '../../../Assets/Images';
import Icon from '../../../Assets/icon';

// Define auth banner props object data type
type AuthBannerProp = {
  title: string;
  subTitle: string;
  backButton: boolean;
  onBack?: () => void;
};

const AuthBanner: React.FC<AuthBannerProp> = (props: AuthBannerProp) => {
  function _handleBack() {
    Keyboard.dismiss();
    props.onBack?.();
  }

  return (
    <View style={styles.container}>
      {/* back button */}
      {props.backButton && (
        <TouchableOpacity style={styles.backBtn} onPress={_handleBack}>
          <Icon name={'back-arrow'} size={scaleWidth(20)} color={COLORS.PURE_BLACK} />
        </TouchableOpacity>
      )}
      {/* logo */}
      <Image source={Images.logo} style={styles.logoImg} resizeMode="contain" />
      {/* title and description */}
      <Text style={styles.title}>{props.title}</Text>

      <Text style={styles.subTitle}>{props.subTitle}</Text>
    </View>
  );
};

export default AuthBanner;

const styles = StyleSheet.create({
  container: {
    // marginTop: scaleWidth(16),
  },
  backBtn: {
    paddingVertical: scaleWidth(8),
    alignSelf: 'flex-start',
  },
  logoImg: {
    height: scaleHeight(40),
    width: scaleWidth(30.5),
    marginTop: scaleWidth(16),
  },
  title: {
    fontFamily: CONSTANTS.Fonts.bold, // Fixed here
    fontSize: scaleWidth(18),
    lineHeight: scaleWidth(28),
    marginTop: scaleWidth(16),
    color: COLORS.BLACK,
  },
  subTitle: {
    fontFamily: CONSTANTS.Fonts.regular,
    fontSize: scaleWidth(14),
    lineHeight: scaleWidth(20),
    marginTop: scaleWidth(4),
    color: COLORS.TEXT_BLACK,
  },
});
