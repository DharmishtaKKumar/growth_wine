/*
 *   File : web-view.tsx
 *   Author URI : https://evoqins.com
 *   Description : Common webview screen
 *   Integrations : react-native-webview
 *   Version : v1.1
 */

import React from 'react';
import { View, StatusBar, Text } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

// manual imports
import { Styles, CONSTANTS, COLORS } from '../../../Theme';
import { CustomNavBar } from '../../Component/Header';

export default function Webview(): React.JSX.Element {
  return (
    <SafeAreaView
      style={[Styles.flexOne, Styles.backgroundColorBlack]}
      forceInset={CONSTANTS.forceInset}
    >
      {/* status bar */}
      <StatusBar barStyle={'dark-content'} backgroundColor={COLORS.WHITE} />

      {/* navigation bar */}
      <View style={[Styles.paddingHorizontal16]}>
        <CustomNavBar navigationEnabled={true} title="Autopay details" />
      </View>

      {/* webview */}
      <View style={[Styles.flexGrowOne, Styles.backgroundColorBlack]}>
        <Text style={[Styles.colorWhite, Styles.textAlignCenter]}>Webview</Text>
      </View>
    </SafeAreaView>
  );
}

export default Webview;
