/*
 *   File : manage-sip.tsx
 *   Author URI : https://evoqins.com
 *   Description : manage sip screen
 *   Integrations : nil
 *   Version : v1.1
 */

import React, { useState } from 'react';
import { View, Text, FlatList } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

// manual imports
import { Styles } from '../../../Theme';
import LinearGradient from 'react-native-linear-gradient';
import { ScrollView } from 'react-native';
import { ImageBackground } from 'react-native';
import Images from '../../../Assets/Images';
import { CustomNavBar } from '../../Component/Header';
import { _formatToRupees } from '../../../Helper/converter';
import { Tabs } from '../../Component/Tabs';
import { ManageSipCard } from '../../Component/Cards';

// Define drawer content props object type
type ManageSipProps = {
  navigation: any; // Consider replacing 'any' with the correct type for navigation
};

const TABS = [
  {
    id: 1,
    name: 'Active',
  },
  {
    id: 2,
    name: 'Executed',
  },
  {
    id: 3,
    name: 'Cancelled',
  },
];

const ACTIVE_SIP = [
  {
    id: 1,
    name: 'Dream house',
    image: Images.house,
    image_type: 'semi-rectangle',
    amount: 12500,
    sip_date: '02',
  },
  {
    id: 2,
    name: 'Aditya Birla Sun Life PSU Equity Fund',
    image: Images.fund_1,
    image_type: 'semi-rectangle',
    amount: 4500,
    sip_date: '02',
  },
  {
    id: 3,
    name: 'Dream car',
    image: Images.car,
    image_type: 'semi-rectangle',
    amount: 1500,
    sip_date: '27',
  },
  {
    id: 4,
    name: 'Dream house',
    image: Images.house,
    image_type: 'semi-rectangle',
    amount: 32500,
    sip_date: '12',
  },
];

const EXECUTED_SIPS = [
  {
    id: 1,
    name: 'Big-fat wedding',
    image: Images.wedding,
    image_type: 'round',
    amount: 1250000,
    sip_date: '02',
    status: 'Completed',
  },
];

const CANCELLED_SIP = [
  {
    id: 1,
    name: 'Parag Parikh Flexi Cap Fund Direct Growth',
    image: Images.fund_1,
    image_type: 'round',
    amount: 1250000,
    created_on: 'Nov 16 2024',
    sip_date: '02',
    cancelled_on: 'Jun 16 2025',
  },
];

export default function ManageSIP({ navigation }: ManageSipProps): React.JSX.Element {
  // useState variables
  const [selectedTabId, setSelectedTabId] = useState<number>(1);

  // Function - handle tab
  function _handleTabs(id: number) {
    setSelectedTabId(id);
  }

  //Function to handle the sip navigation
  const _handleSipNavigation = () => {
    console.log('navigation');
  };

  return (
    <SafeAreaView style={[Styles.flexGrowOne, Styles.backgroundColorWhite]} edges={['top']}>
      <ScrollView
        keyboardShouldPersistTaps={'always'}
        bounces={false}
        style={[Styles.backgroundColorWhite, Styles.flexOne, Styles.paddingHorizontal16]}
        showsVerticalScrollIndicator={false}
      >
        <CustomNavBar type={1} navigationEnabled={true} />

        <Text
          style={[
            Styles.fontSize16,
            Styles.lineHeight20,
            Styles.poppinsSemiBold,
            Styles.colorBlack,
          ]}
        >
          Manage SIP’s
        </Text>

        <LinearGradient
          colors={['#0F0F0F', '#251641', '#572FA4']}
          start={{ x: 0.5, y: 0 }}
          end={{ x: 0.5, y: 1 }}
          style={[Styles.flexOne, Styles.borderRadius16, Styles.marginTop16]}
        >
          <ImageBackground
            source={Images.screen_background}
            style={[Styles.flexOne, Styles.borderRadius16, { overflow: 'hidden' }]}
          >
            {/* navigation bar */}
            <View
              style={[
                Styles.rowCenter,
                Styles.paddingVertical20,
                Styles.paddingHorizontal16,
                Styles.spaceBetween,
              ]}
            >
              <Text
                style={[
                  Styles.fontSize14,
                  Styles.lineHeight24,
                  Styles.colorWhite,
                  Styles.poppinsRegular,
                ]}
              >
                Monthly SIP
              </Text>
              <Text
                style={[
                  Styles.fontSize16,
                  Styles.lineHeight24,
                  Styles.colorWhite,
                  Styles.interSemiBold,
                ]}
              >
                ₹
                <Text
                  style={[
                    Styles.fontSize16,
                    Styles.lineHeight24,
                    Styles.colorWhite,
                    Styles.poppinsSemiBold,
                  ]}
                >
                  {_formatToRupees(20000)}
                </Text>
              </Text>
            </View>
          </ImageBackground>
        </LinearGradient>

        <View style={[Styles.paddingTop16]}>
          <Tabs type={3} data={TABS} selectedId={selectedTabId} onSelect={_handleTabs} />
        </View>

        <View>
          <FlatList
            data={
              selectedTabId == 1 ? ACTIVE_SIP : selectedTabId == 2 ? EXECUTED_SIPS : CANCELLED_SIP
            }
            bounces={false}
            overScrollMode="never"
            keyboardShouldPersistTaps="always"
            showsVerticalScrollIndicator={false}
            keyExtractor={(item, index) => `key-${index}`}
            contentContainerStyle={[Styles.marginVertical16, Styles.center]}
            renderItem={({ item, index }) => {
              //   const isLastItem = index === PORTFOLIO_DATA.length - 1;
              return (
                <View>
                  <ManageSipCard
                    data={item}
                    selected_tab={selectedTabId}
                    onPress={() => _handleSipNavigation()}
                  />
                </View>
              );
            }}
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

export default ManageSIP;
