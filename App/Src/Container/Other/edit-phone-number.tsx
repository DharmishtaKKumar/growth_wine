/*
 *   File : edit-phone-number.tsx
 *   Author URI : https://evoqins.com
 *   Description : edit phone number screen
 *   Integrations : nil
 *   Version : v1.1
 */

import React from 'react';
import { View, Text, TouchableOpacity, StatusBar } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

// manual imports
import { COLORS, Styles } from '../../../Theme';
import { scaleWidth } from '../../../Helper/responsive';
import Icon from '../../../Assets/icon';
import LinearGradient from 'react-native-linear-gradient';
import { ScrollView } from 'react-native';
import { ImageBackground } from 'react-native';
import Images from '../../../Assets/Images';
import { Statusbar } from '../../../Src/Component/StatusBar';
import COLOUR from '../../../Theme/colors';
import { CustomNavBar } from '../../Component/Header';

// Define drawer content props object type
type EditPhoneNumberProps = {
  navigation: any; // Consider replacing 'any' with the correct type for navigation
};

export default function EditPhoneNumber({ navigation }: EditPhoneNumberProps): React.JSX.Element {
  // Function - handling closing the drawer
  const _goBack = () => {
    navigation.goBack();
  };

  //Function to edit the photo
  const _handlePhotoEdit = () => {
    console.log('photo');
  };

  // Function - handling navigation
  const _handleAddEmail = () => {
    console.log('add email');
  };

  return (
    <SafeAreaView style={[Styles.flexGrowOne, { backgroundColor: '#0F0F0F' }]} edges={['top']}>
      <ScrollView
        ref={scrollRef}
        keyboardShouldPersistTaps={'always'}
        bounces={false}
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
          <Text>sdcnksdcn</Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

export default EditPhoneNumber;
