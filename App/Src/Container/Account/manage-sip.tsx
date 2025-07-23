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
import {
  EditSipModal,
  ManageEditSipModal,
  ProceedCancelledModal,
  SuccessModal,
} from '../../Component/Modal';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';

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
    sip_date: '22',
  },
  {
    id: 2,
    name: 'Aditya Birla Sun Life PSU Equity Fund',
    image: Images.fund_1,
    image_type: 'semi-rectangle',
    amount: 4500,
    sip_date: '12',
  },
  {
    id: 3,
    name: 'Dream car',
    image: Images.car,
    image_type: 'semi-rectangle',
    amount: 1500,
    sip_date: '23',
  },
  {
    id: 4,
    name: 'Dream house',
    image: Images.house,
    image_type: 'semi-rectangle',
    amount: 32500,
    sip_date: '02',
  },
];

const EXECUTED_SIPS = [
  {
    id: 1,
    name: 'Big-fat wedding',
    image: Images.wedding,
    image_type: 'round',
    amount: 1250000,
    sip_date: '14',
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
    sip_date: '08',
    cancelled_on: 'Jun 16 2025',
  },
];

// define types
type RootStackParamList = {
  manageEditSipDetail: { data: any };
};

// define navigation type
type NavigationType = StackNavigationProp<RootStackParamList>;

export default function ManageSIP(): React.JSX.Element {
  // useNavigation variable
  const navigation = useNavigation<NavigationType>();

  // useState variables
  const [selectedTabId, setSelectedTabId] = useState<number>(1);
  const [cancelOrNotModalStatus, setCancelOrNotModalStatus] = useState<boolean>(false);
  const [successModalStatus, setSuccessModalStatus] = useState<boolean>(false);
  const [editSipModalStatus, setEditSipModalStatus] = useState<boolean>(false);

  // Function - handle tab
  function _handleTabs(id: number) {
    setSelectedTabId(id);
  }

  //Function to handle the sip navigation
  const _handleSipNavigation = (type: Number) => {
    if (type == 1) {
      setCancelOrNotModalStatus(true);
    } else if (type == 2) {
      // setEditSipModalStatus(true);
      navigation.navigate('manage-edit-sip');
    } else {
      setCancelOrNotModalStatus(true);
    }
  };

  //Function to cancel or not modal handle
  const _handleCancelOrNot = (type: Number) => {
    console.log('dnskjcnsd', type);

    if (type == 1) {
      setCancelOrNotModalStatus(false);
    } else {
      setSuccessModalStatus(true);
      setCancelOrNotModalStatus(false);
    }
  };
  //Function to handle the successModal button
  const _handleSuccessModalButtons = (type: Number) => {
    if (type == 1) {
      setSuccessModalStatus(false);
    } else {
      setSuccessModalStatus(false);
    }
  };

  //Function to handle edit sip modal close
  const _handleCloseModal = () => {
    setEditSipModalStatus(false);
  };

  return (
    <SafeAreaView style={[Styles.flexGrowOne, Styles.backgroundColorWhite]} edges={['top']}>
      <ScrollView
        keyboardShouldPersistTaps={'always'}
        bounces={false}
        style={[Styles.backgroundColorWhite, Styles.flexOne]}
        showsVerticalScrollIndicator={false}
      >
        <View style={[Styles.paddingHorizontal16]}>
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
        </View>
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
            keyExtractor={(index) => `key-${index}`}
            contentContainerStyle={[Styles.marginVertical16, Styles.center]}
            renderItem={({ item }) => {
              //   const isLastItem = index === PORTFOLIO_DATA.length - 1;
              return (
                <View style={[Styles.marginBottom16]}>
                  <ManageSipCard
                    data={item}
                    selected_tab={selectedTabId}
                    onPress={(type) => _handleSipNavigation(type)}
                  />
                </View>
              );
            }}
          />
        </View>
      </ScrollView>

      {/* cancel or not sip modal */}
      {cancelOrNotModalStatus && (
        <ProceedCancelledModal
          show={cancelOrNotModalStatus}
          type={2}
          content={selectedTabId == 1 ? 'Cancel SIP?' : 'Restart SIP'}
          message={
            selectedTabId == 1 ? 'Do you want to cancel the SIP' : 'Do you want to restart the SIP'
          }
          onClose={() => _handleCancelOrNot(1)}
          onPress={() => _handleCancelOrNot(2)}
        />
      )}

      {/* Success modal of sip */}
      {successModalStatus && (
        <SuccessModal
          show={successModalStatus}
          type={2}
          content={selectedTabId == 1 ? 'SIP Cancelled' : 'SIP Restarted'}
          message={
            selectedTabId == 1 ? 'SIP has cancelled successfully' : 'Your SIP has been restarted'
          }
          label="Go back"
          onClose={() => _handleSuccessModalButtons(1)}
          onPress={() => _handleSuccessModalButtons(2)}
        />
      )}

      {/* set edit sip modal */}
      {editSipModalStatus && (
        <ManageEditSipModal show={editSipModalStatus} onClose={_handleCloseModal} />
      )}
    </SafeAreaView>
  );
}

export default ManageSIP;
