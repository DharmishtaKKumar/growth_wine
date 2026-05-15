/*
 *   File : manage-sip.tsx
 *   Author URI : https://evoqins.com
 *   Description : manage sip screen
 *   Integrations : nil
 *   Version : v1.1
 */

import React, { useEffect, useState } from 'react';
import { View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

// manual imports
import { Styles } from '../../../Theme';
import { ScrollView } from 'react-native';
import { CustomNavBar } from '../../Component/Header';
import { _formatToRupees } from '../../../Helper/converter';
import { OrderInfoCard } from '../../Component/Cards';
import { Statusbar } from '../../Component/Statusbar';
import { Service } from '../../../Service';
import { RouteProp } from '@react-navigation/native';
import { ScreenLoader } from '../../Component/Others';

// Define the type for navigation props
type SipDetailRouteProp = RouteProp<any, any>; // Adjust according to your navigation setup

// Define the type for component props
type SipDetailRouteProps = {
  route: SipDetailRouteProp;
};

const ManageSipDetail: React.FC<SipDetailRouteProps> = (props: SipDetailRouteProps) => {
  const [sipDetail, setSipDetail] = useState<any>({});
  const [screenLoader, setScreenLoader] = useState<boolean>(true);

  useEffect(() => {
    _getSipDetails(props?.route?.params?.id);
  }, []);

  // API Function - get sip details
  async function _getSipDetails(sip_id: number) {
    const get = false;
    const api = 'sip/detail';
    const token = null;
    const params = {
      sip_id: sip_id,
    };
    try {
      const response = await Service(get, api, params, token);
      console.log(api, '==>', JSON.stringify(response), JSON.stringify(params));
      if (response.status_code == 200) {
        setSipDetail(response?.data);
      }
      setScreenLoader(false);
    } catch (err) {
      console.log('Something went wrong while fetching data', err);
      setScreenLoader(false);
    }
  }

  return (
    <SafeAreaView style={[Styles.flexGrowOne, Styles.backgroundColorWhite]} edges={['top']}>
      <Statusbar type={1} />
      <View style={[Styles.paddingHorizontal16, Styles.paddingTop16]}>
        <CustomNavBar type={1} navigationEnabled={true} title={'SIP Details'} />
      </View>
      {screenLoader == true ? (
        <View>
          <ScreenLoader type={2} />
        </View>
      ) : (
        <ScrollView
          keyboardShouldPersistTaps={'always'}
          bounces={false}
          style={[Styles.backgroundColorWhite, Styles.flexOne]}
          showsVerticalScrollIndicator={false}
          overScrollMode="never"
        >
          <View style={[Styles.paddingHorizontal16]}>
            {sipDetail?.sip && (
              <View>
                <OrderInfoCard
                  data={sipDetail?.sip}
                  sip={true}
                  onPress={() => {}}
                  holdings={sipDetail?.sip_breakdown}
                />
              </View>
            )}
          </View>
        </ScrollView>
      )}
    </SafeAreaView>
  );
};

export default ManageSipDetail;
