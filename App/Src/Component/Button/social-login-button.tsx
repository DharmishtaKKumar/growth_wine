/* 
    File: social-login-button.tsx
    Description:  social login button 
    Author URI : https://evoqins.com
    Integration: NA
    Version: V1.1
*/

import React from 'react';
import { Image, TouchableOpacity, View } from 'react-native';
import { Styles } from '../../../Theme';
import Images from '../../../Assets/Images';

// Define Primary button props data object
type SocialLoginProp = {
  isDisabled: boolean;
  loading: boolean;
  onPress: () => void;
};

const SocialLoginButton: React.FC<SocialLoginProp> = (props: SocialLoginProp) => {
  return (
    <View>
      <TouchableOpacity
        activeOpacity={0.9}
        style={[
          Styles.center,
          Styles.borderRadius50,
          Styles.Height48,
          Styles.borderColorPrimary,
          Styles.borderWidth1,
        ]}
        disabled={props.isDisabled}
        onPress={() => props.onPress()}
      >
        <Image source={Images.google_logo} style={[Styles.Height20, Styles.Width20]} />
      </TouchableOpacity>
    </View>
  );
};

export default SocialLoginButton;
