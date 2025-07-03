/* File : auth-banner.tsx
 * Description : auth banner
 * Author URI : https://evoqins.com
 * Integrations : @react-navigation/stack,@react-navigation/native
 * Version : v1.1
 */
import React from 'react';
import { View, Text, Image, TouchableOpacity, Keyboard } from 'react-native';
import { scaleWidth } from '../../../Helper/responsive';
import { COLORS, Styles } from '../../../Theme';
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
    <View>
      {/* back button */}
      {props.backButton && (
        <TouchableOpacity
          style={[Styles.paddingVertical4, Styles.alignSelfFlexStart]}
          onPress={_handleBack}
        >
          <Icon name={'back-arrow'} size={scaleWidth(20)} color={COLORS.PURE_BLACK} />
        </TouchableOpacity>
      )}
      {/* logo */}
      <Image
        source={Images.logo}
        style={[Styles.Height36, Styles.Width30, Styles.marginTop16]}
        resizeMode="contain"
      />
      {/* title and description */}
      <Text
        style={[
          Styles.poppinsBold,
          Styles.fontSize18,
          Styles.lineHeight28,
          Styles.colorBlack,
          Styles.marginTop16,
        ]}
      >
        {props.title}
      </Text>

      <Text
        style={[
          Styles.poppinsRegular,
          Styles.fontSize14,
          Styles.lineHeight20,
          Styles.colorBlack,
          Styles.marginTop4,
        ]}
      >
        {props.subTitle}
      </Text>
    </View>
  );
};

export default AuthBanner;
