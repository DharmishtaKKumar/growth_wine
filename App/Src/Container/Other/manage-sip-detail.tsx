/*
 *   File : manage-sip.tsx
 *   Author URI : https://evoqins.com
 *   Description : manage sip screen
 *   Integrations : nil
 *   Version : v1.1
 */

import React from 'react';
import { View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

// manual imports
import { Styles } from '../../../Theme';
import { ScrollView } from 'react-native';
import { CustomNavBar } from '../../Component/Header';
import { _formatToRupees } from '../../../Helper/converter';
import { OrderInfoCard } from '../../Component/Cards';

import { StackNavigationProp } from '@react-navigation/stack';

// define types
type RootStackParamList = {
  manageSipDetails: { data: any };
};

const SIP_DETAILS = [
  {
    id: 1,
    name: 'Dream House',
    sip_date: '02',
    sip_amount: '22789',
    sip_status: 'Success',
    payment_status: 'Success',
  },
];

// define navigation type
type NavigationType = StackNavigationProp<RootStackParamList>;

export default function ManageSipDetail(): React.JSX.Element {
  return (
    <SafeAreaView style={[Styles.flexGrowOne, Styles.backgroundColorWhite]} edges={['top']}>
      <ScrollView
        keyboardShouldPersistTaps={'always'}
        bounces={false}
        style={[Styles.backgroundColorWhite, Styles.flexOne]}
        showsVerticalScrollIndicator={false}
      >
        <View style={[Styles.paddingHorizontal16, Styles.paddingBottom16]}>
          <CustomNavBar type={1} navigationEnabled={true} title={'SIP Details'} />

          {SIP_DETAILS.map((item) => {
            return (
              <View>
                <OrderInfoCard data={item} sip={true} />
              </View>
            );
          })}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

export default ManageSipDetail;
