/*
 *   File : manage-sip.tsx
 *   Author URI : https://evoqins.com
 *   Description : manage sip screen
 *   Integrations : nil
 *   Version : v1.1
 */

import React, { useEffect, useState } from 'react';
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

import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { useSelector } from 'react-redux';
import Toast from 'react-native-toast-message';
import {
  DropDownModal,
  ProceedCancelledModal,
  SuccessModal,
  VerifyOtpModal,
} from '../../Component/Modal';
import { Statusbar } from '../../Component/Statusbar';
import { Service } from '../../../Service';
import { _getOTP } from '../../../Helper/api';
import { EmptyList, ScreenLoader } from '../../Component/Others';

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

// const ACTIVE_SIP = [
//   {
//     id: 1,
//     name: 'Dream house',
//     image: Images.house,
//     image_type: 'semi-rectangle',
//     amount: 12500,
//     sip_date: '22',
//   },
//   {
//     id: 2,
//     name: 'Aditya Birla Sun Life PSU Equity Fund',
//     image: Images.fund_1,
//     image_type: 'semi-rectangle',
//     amount: 4500,
//     sip_date: '12',
//   },
//   {
//     id: 3,
//     name: 'Dream car',
//     image: Images.car,
//     image_type: 'semi-rectangle',
//     amount: 1500,
//     sip_date: '23',
//   },
//   {
//     id: 4,
//     name: 'Dream house',
//     image: Images.house,
//     image_type: 'semi-rectangle',
//     amount: 32500,
//     sip_date: '02',
//   },
// ];

// const EXECUTED_SIPS = [
//   {
//     id: 1,
//     name: 'Big-fat wedding',
//     image: Images.wedding,
//     image_type: 'round',
//     amount: 1250000,
//     sip_date: '14',
//     status: 'Completed',
//   },
// ];

// const CANCELLED_SIP = [
//   {
//     id: 1,
//     name: 'Parag Parikh Flexi Cap Fund Direct Growth',
//     image: Images.fund_1,
//     image_type: 'round',
//     amount: 1250000,
//     created_on: 'Nov 16 2024',
//     sip_date: '08',
//     cancelled_on: 'Jun 16 2025',
//   },
// ];

// define types
type RootStackParamList = {
  manageEditSipDetail: { data: any };
};

// define navigation type
type NavigationType = StackNavigationProp<RootStackParamList>;

const ManageSIP: React.FC = () => {
  // useNavigation variable
  const navigation = useNavigation<NavigationType>();

  const GENERAL_DATA = useSelector((state: any) => state.Reducer.GENERAL_DATA);

  // useState variables
  const [selectedTabId, setSelectedTabId] = useState<number>(1);
  const [cancelOrNotModalStatus, setCancelOrNotModalStatus] = useState<boolean>(false);
  const [successModalStatus, setSuccessModalStatus] = useState<boolean>(false);
  const [cancelReasonModalStatus, setCancelReasonModalStatus] = useState<boolean>(false);
  const [selectedSip, setSelectedSip] = useState<any>(null);
  const [selectedReasonId, setSelectedReasonId] = useState<number | null>(null);
  const [showOtpModal, setShowOtpModal] = useState<boolean>(false);
  const [invalidOtp, setInvalidOtp] = useState<boolean>(false);
  const [apiLoading, setApiLoading] = useState<boolean>(false);
  const [otpLoader, setOtpLoader] = useState<boolean>(false);
  const [screenLoader, setScreenLoader] = useState<boolean>(true);
  const [activeSips, setActiveSips] = useState<any>([]);
  const [cancelledSips, setCancelledSips] = useState<any>([]);
  // const [executedList, setExecutedList] = useState<any>([]);
  const [pageNum, setPageNum] = useState<number>(1);
  const [footerLoader, setFooterLoader] = useState<boolean>(false);
  const [endReached, setEndReached] = useState<boolean>(false);
  const [sipData, setSipData] = useState<any>({});
  const [monthlySip, setMonthlySip] = useState<number | null>(null);

  useEffect(() => {
    setScreenLoader(true);
    setPageNum(1);
    setEndReached(false);
    _getActiveSip(1);
    _getCancelledSip(1);
    console.log(sipData);
  }, []);

  // Function - handle tab
  function _handleTabs(id: number) {
    setSelectedTabId(id);
    setScreenLoader(true);
    if (id == 1) {
      _getActiveSip(1);
    } else if (id == 2) {
      setScreenLoader(false);
    } else if (id == 3) {
      _getCancelledSip(1);
    }
  }

  //Function to handle the sip navigation
  const _handleSipNavigation = (type: number, item: any) => {
    if (type == 1) {
      setSelectedSip(item);
      setCancelOrNotModalStatus(true);
    } else if (type == 2) {
      navigation.navigate('manage-edit-sip');
    } else {
      setSelectedSip(item);
      setCancelOrNotModalStatus(true);
    }
  };

  // Function - handle sip detail
  const _handleSipDetail = (id: number) => {
    navigation.navigate('manage-sip-detail', { id: id });
  };

  //Function to cancel or not modal handle
  const _handleCancelOrNot = (type: number) => {
    if (type == 1) {
      setCancelOrNotModalStatus(false);
    } else {
      setCancelOrNotModalStatus(false);
      setCancelReasonModalStatus(true);
    }
  };

  //Function to handle cancel reason selection (Confirm)
  const _handleCancelReasonSelect = (item: any) => {
    console.log('cancel reason id:', item?.id, 'sip_id:', selectedSip?.sip_id);
    setSelectedReasonId(item?.id);
    setApiLoading(true);
    _getOtp(false);
  };

  // Function - handle otp verification
  const _handleOtp = (otp: string) => {
    _cancelSIP(otp);
  };

  //Function to handle the successModal button
  const _handleSuccessModalButtons = (type: number) => {
    if (type == 1) {
      setSuccessModalStatus(false);
    } else {
      setSuccessModalStatus(false);
    }
    setSelectedSip(null);
    setSelectedReasonId(null);
  };

  // handling the pagination
  const _handlePagination = (page_num: number) => {
    if (footerLoader == false && endReached == false) {
      setFooterLoader(true);
      setPageNum(page_num);
      if (selectedTabId == 1) {
        _getActiveSip(page_num);
      } else {
        _getCancelledSip(page_num);
      }
    }
  };

  // API Function - get active sip
  async function _getActiveSip(page_num: number) {
    const get = false;
    const api = 'sip/active-list';
    const token = null;
    const params = {
      page_num: page_num,
      page_size: 10,
    };
    try {
      const response = await Service(get, api, params, token);
      console.log(api, '==>', JSON.stringify(response), JSON.stringify(params));
      if (response.status_code == 200) {
        const list_data = response?.data?.data;
        const monthly_sip = response?.data?.sip_amount;
        setMonthlySip(monthly_sip);
        setSipData(response?.data);
        if (list_data?.total_sips == 0) {
          setEndReached(true);
          setActiveSips([]);
        } else {
          if (page_num == 1) {
            setActiveSips([...(list_data?.sips ?? [])]);
          } else if (page_num > list_data?.total_page) {
            setEndReached(true);
          } else {
            setActiveSips((prev: any) => [...prev, ...(list_data?.sips ?? [])]);
          }
        }
      } else if (response.status_code == 400) {
        setEndReached(true);
        if (page_num == 1) {
          setActiveSips([]);
        }
      } else {
        setEndReached(true);
      }
      setScreenLoader(false);
    } catch (err) {
      console.log('Something went wrong while fetching data.', err);
      setScreenLoader(false);
    }
  }
  // API Function - get cancelled sip
  async function _getCancelledSip(page_num: number) {
    const get = false;
    const api = 'sip/cancelled-list';
    const token = null;
    const params = {
      page_num: page_num,
      page_size: 10,
    };
    try {
      const response = await Service(get, api, params, token);
      console.log(api, '==>', JSON.stringify(response), JSON.stringify(params));
      if (response?.status_code == 200) {
        const list_data = response?.data?.data;
        setSipData(response?.data);
        if (list_data?.total_sips == 0) {
          setEndReached(true);
          setCancelledSips([]);
        } else {
          if (page_num == 1) {
            setCancelledSips([...(list_data?.sips ?? [])]);
          } else if (page_num > list_data?.total_page) {
            setEndReached(true);
          } else {
            setCancelledSips((prev: any) => [...prev, ...(list_data?.sips ?? [])]);
          }
        }
      } else if (response.status_code == 400) {
        setEndReached(true);
        if (page_num == 1) {
          setCancelledSips([]);
        }
      } else {
        setEndReached(true);
      }
      setScreenLoader(false);
    } catch (err) {
      console.log('Something went wrong while fetching data.', err);
      setScreenLoader(false);
    }
  }

  // Function - API get otp
  async function _getOtp(otp_type: boolean) {
    setInvalidOtp(false);
    try {
      const params = {
        otp_type: otp_type == true ? 2 : 1,
        type: 'Cancel SIP',
      };
      const response = await _getOTP(params);
      console.log('EMAIL OTP :: ==>', JSON.stringify(response), 'params:', params);
      if (response?.status_code == 200) {
        setCancelReasonModalStatus(false);
        setShowOtpModal(true);
      } else {
        Toast.show({ type: 'failure', text1: response?.message });
      }
      setApiLoading(false);
    } catch (err) {
      console.log('Something went wrong while fetching data. ', err);
      setApiLoading(false);
    }
  }

  // API Function - cancel sip
  async function _cancelSIP(otp: string) {
    const get = false;
    const api = 'sip/cancel';
    const token = null;
    const params = {
      sip_id: selectedSip?.sip_id,
      cancellation_reason_id: selectedReasonId,
      otp: otp,
    };
    setOtpLoader(true);
    try {
      const response = await Service(get, api, params, token);
      console.log(api, '==>', JSON.stringify(response), JSON.stringify(params));
      if (response?.status_code == 200) {
        setInvalidOtp(false);
        setShowOtpModal(false);
        setSuccessModalStatus(true);
        setPageNum(1);
        setEndReached(false);
        _getActiveSip(1);
      } else {
        setInvalidOtp(true);
        Toast.show({ type: 'failure', text1: response?.message });
      }
      setOtpLoader(false);
    } catch (err) {
      console.log('Something went wrong', err);
      setOtpLoader(false);
    }
  }

  return (
    <SafeAreaView style={[Styles.flexGrowOne, Styles.backgroundColorWhite]} edges={['top']}>
      <Statusbar type={1} />
      <View style={[Styles.paddingHorizontal16, Styles.paddingTop12]}>
        <CustomNavBar type={1} navigationEnabled={true} paddingBottom={true} />

        <Text
          style={[
            Styles.fontSize16,
            Styles.lineHeight20,
            Styles.poppinsSemiBold,
            Styles.colorTextBlack,
            Styles.marginTop12,
          ]}
        >
          Manage SIP’s
        </Text>
      </View>

      {screenLoader == true ? (
        <View style={[Styles.flexOne, Styles.center]}>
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
                      {_formatToRupees(monthlySip)}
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
              data={selectedTabId == 1 ? activeSips : cancelledSips}
              bounces={false}
              overScrollMode="never"
              keyboardShouldPersistTaps="always"
              showsVerticalScrollIndicator={false}
              keyExtractor={(index) => `key-${index}`}
              contentContainerStyle={[Styles.marginVertical16, Styles.alignItemsCenter]}
              renderItem={({ item }) => {
                //   const isLastItem = index === PORTFOLIO_DATA.length - 1;
                return (
                  <View style={[Styles.marginBottom16]}>
                    <ManageSipCard
                      data={item}
                      selected_tab={selectedTabId}
                      onPress={(type) => _handleSipNavigation(type, item)}
                      onClickDetail={() => _handleSipDetail(item?.sip_id)}
                    />
                  </View>
                );
              }}
              ListEmptyComponent={() => {
                return (
                  <View style={[Styles.center]}>
                    <EmptyList title="No data found" />
                  </View>
                );
              }}
              onEndReached={() => {
                _handlePagination(pageNum + 1);
              }}
              ListFooterComponent={() => {
                return (
                  <>
                    {footerLoader == true && (
                      <View style={[]}>
                        <ScreenLoader type={2} />
                      </View>
                    )}
                  </>
                );
              }}
            />
          </View>
        </ScrollView>
      )}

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

      {/* Cancel SIP reason drop down modal */}
      {cancelReasonModalStatus && (
        <DropDownModal
          show={cancelReasonModalStatus}
          id={1}
          label="Please select cancellation reason"
          data={GENERAL_DATA?.general_data?.sip_cancel_reason}
          type={'cancel-sip'}
          selectedId={null}
          searchInput={false}
          loader={false}
          apiLoading={apiLoading}
          onSelection={(item: any) => _handleCancelReasonSelect(item)}
          onClose={() => setCancelReasonModalStatus(false)}
        />
      )}

      {/* OTP verification modal */}
      {showOtpModal && (
        <VerifyOtpModal
          type={2}
          show={showOtpModal}
          title="OTP verification"
          label="Verify"
          description="A 4-digit OTP has been sent to your registered number. Please enter it below to cancel the SIP."
          invalidOtp={invalidOtp}
          loader={otpLoader}
          onPress={_handleOtp}
          onResend={() => _getOtp(false)}
          onClose={() => {
            setShowOtpModal(false);
            setInvalidOtp(false);
            setSelectedSip(null);
            setSelectedReasonId(null);
          }}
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
    </SafeAreaView>
  );
};

export default ManageSIP;
