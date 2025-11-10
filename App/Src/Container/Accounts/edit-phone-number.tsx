/*
 *   File : edit-phone-number.tsx
 *   Author URI : https://evoqins.com
 *   Description : edit phone number screen
 *   Integrations : nil
 *   Version : v1.1
 */

import React from 'react';
import { View, Text, StatusBar, KeyboardAvoidingView, Platform } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

// manual imports
import { COLORS, Styles } from '../../../Theme';
import { ScrollView } from 'react-native';
import { CustomNavBar } from '../../Component/Header';

const EditPhoneNumber: React.FC = () => {
  return (
    <SafeAreaView style={[Styles.flexGrowOne]} edges={['top']}>
      <KeyboardAvoidingView
        style={[Styles.flexOne]}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <ScrollView
          ref={scrollRef}
          keyboardShouldPersistTaps={'always'}
          bounces={false}
          overScrollMode="never"
          style={[Styles.backgroundColorWhite, Styles.paddingHorizontal16]}
          showsVerticalScrollIndicator={false}
        >
          {/* status bar */}
          <StatusBar barStyle={'dark-content'} backgroundColor={COLORS.PRIMARY_COLOR} />

          {/* navigation bar */}
          <View style={[Styles.marginTop12, Styles.paddingBottom4]}>
            <CustomNavBar navigationEnabled={true} type={1} title={'Update Mobile number'} />
          </View>
          <View>
            <Text>Edit phone number</Text>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

export default EditPhoneNumber;
