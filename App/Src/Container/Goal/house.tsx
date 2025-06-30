/*
    File : house.tsx
    Author URI : https://evoqins.com
    Description : house goal screen
    Integrations : react-native-toast-message
    Version : v1.1
*/

import React from 'react';
import { SafeAreaView, KeyboardAvoidingView, Platform, View, Text } from 'react-native';

// manual imports
import { Styles, CONSTANTS } from '../../../Theme';

export default function House(): React.JSX.Element {
  return (
    <SafeAreaView style={[Styles.flexOne]} forceInset={[CONSTANTS.forceInset]}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        enabled={true}
        style={[Styles.flexGrowOne]}
      >
        <View>
          <Text>House</Text>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
