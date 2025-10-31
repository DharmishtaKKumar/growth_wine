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
import { GoogleSignin, statusCodes } from '@react-native-google-signin/google-signin';

// Define Primary button props data object
type SocialLoginProp = {
  isDisabled: boolean;
  loading: boolean;
  type: number;
  onPress: (userInfo?: any) => void;
};

const SocialLoginButton: React.FC<SocialLoginProp> = (props: SocialLoginProp) => {
  // Function - handle login
  function _handleLogin() {
    if (props.type == 1) {
      _handleGoogleLogin();
    } else if (props.type == 2) {
      // _handleMicrosoftLogin();
    } else {
      // _handleEmailLogin();
      props.onPress();
    }
  }

  // API - google login
  async function _handleGoogleLogin() {
    GoogleSignin.configure({
      offlineAccess: true,
      webClientId: '696303893514-5mpuslvudvqoncgtd95c28com6kflsl4.apps.googleusercontent.com', // TODO  we need to change in production
      // androidClientId: '477724491197-onttqmeomic4nlnhfecn6ksp613epj6s.apps.googleusercontent.com', // TODO  we need to change in production
      scopes: ['profile', 'email'],
      forceCodeForRefreshToken: true,
    });

    try {
      await GoogleSignin.hasPlayServices();
      const userInfo = await GoogleSignin.signIn();
      if (userInfo?.type === 'cancelled') {
        console.log('User cancelled sign-in.');
        return;
      }
      if (userInfo) {
        console.log('user data userInfo ::=>', JSON.stringify(userInfo));
        props.onPress(userInfo.data);
      }
    } catch (error: any) {
      console.log('Google Sign-In Error:', error);
      if (error.code === statusCodes.SIGN_IN_CANCELLED) {
        console.log('user cancelled sign in');
        // user cancelled the login flow
      } else if (error.code === statusCodes.IN_PROGRESS) {
        console.log('user  in progress ');
        // operation (f.e. sign in) is in progress already
      } else if (error.code === statusCodes.PLAY_SERVICES_NOT_AVAILABLE) {
        // play services not available or outdated
        console.log('paly store not available');
      } else {
        console.log('internal error', error);
        // some other error happened
      }
    }
  }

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
        onPress={_handleLogin}
      >
        <Image source={Images.google_logo} style={[Styles.Height20, Styles.Width20]} />
      </TouchableOpacity>
    </View>
  );
};

export default SocialLoginButton;
