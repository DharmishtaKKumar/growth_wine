import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Styles } from '../../../Theme';
import { Statusbar } from '../../Component/Statusbar';
import { CustomNavBar } from '../../Component/Header';
import { Service } from '../../../Service';
import { _formatNotificationTime } from '../../../Helper';
import { ScreenLoader } from '../../Component/Others';

const NotificationList: React.FC = () => {
  // useState variables
  const [notificationData, setNotificationData] = useState<any>([]);
  const [pageNum, setPageNum] = useState<number>(1);
  const [footerLoader, setFooterLoader] = useState<boolean>(false);
  const [totalPage, setTotalPage] = useState<number>(1);
  const [apiLoading, setApiLoading] = useState<boolean>(true);

  useEffect(() => {
    setPageNum(1);
    setNotificationData([]);
    setTotalPage(1);
    _notificationList(1);
  }, []);

  //handling pagination
  const _handlePagination = (page_num: number) => {
    console.log('page num::', page_num);
    if (apiLoading == false && footerLoader == false && totalPage >= page_num) {
      setFooterLoader(true);
      _notificationList(page_num);
      setPageNum(page_num);
    } else {
      setFooterLoader(false);
    }
  };

  // API Function - list notification
  async function _notificationList(page_num: number) {
    const get = false;
    const api = 'notification/list';
    const token = null;
    const params = {
      page_num: page_num,
      page_size: 10,
    };

    try {
      const response = await Service(get, api, params, token);
      console.log(api, '==>', JSON.stringify(response), 'params ==>', params);
      if (response.status_code == 200) {
        // setNotificationData(response.data.notifications);
        setTotalPage(response?.data?.total_page);
        if (page_num == 1) {
          setNotificationData(response?.data?.notifications);
        } else {
          setNotificationData([...notificationData, ...response.data.notifications]);
        }
      }
      setFooterLoader(false);
      setApiLoading(false);
    } catch (err) {
      console.log('Something went wrong while fetching data!', err);
      setFooterLoader(false);
      setApiLoading(false);
    }
  }

  // Mark a notification as read on tap, then update local state for instant UI feedback
  const _handleNotificationPress = (item: any) => {
    if (item?.is_read) return;
    _readAllNotification(item.id);
    setNotificationData((prev: any[]) =>
      prev.map((n) => (n.id === item.id ? { ...n, is_read: true } : n)),
    );
  };

  //API - to get the read notification
  async function _readAllNotification(notificationId: number) {
    const get = false;
    const api = 'notification/read';
    const token = null;
    const params = {
      notification_id: notificationId,
    };

    try {
      const response = await Service(get, api, params, token);
      console.log(api, '==>', JSON.stringify(response), 'params ==>', params);
      if (response.status_code == 200) {
        console.log('Notification read');
      }
    } catch (err) {
      console.log('Something went wrong while fetching data. ', err);
    }
  }
  // INLINE COMPONENT - notification card
  const NotificationCard = (props: any) => {
    return (
      <TouchableOpacity
        activeOpacity={0.8}
        onPress={() => _handleNotificationPress(props?.data)}
        style={[
          props?.data?.is_read
            ? Styles.backgroundColorAntiFlashWhite2
            : Styles.backgroundColorWhitishBlue,
          Styles.padding10,
          Styles.borderRadius16,
        ]}
      >
        <View style={[Styles.row, Styles.marginBottom8]}>
          <View
            style={[Styles.backgroundColorLightLavender, Styles.borderRadius4, Styles.Width2]}
          />
          <View style={[Styles.paddingLeft8, Styles.flexOne]}>
            <Text
              style={[
                Styles.poppinsMedium,
                Styles.fontSize12,
                Styles.lineHeight20,
                Styles.colorBlack,
              ]}
            >
              {props?.data?.title}
            </Text>
            <Text
              style={[
                Styles.poppinsRegular,
                Styles.fontSize12,
                Styles.lineHeight18,
                Styles.colorBlack,
              ]}
            >
              {props?.data?.message}
            </Text>
          </View>
        </View>
        <Text
          style={[
            Styles.poppinsRegular,
            Styles.fontSize10,
            Styles.lineHeight18,
            Styles.colorGraniteGray,
          ]}
        >
          {_formatNotificationTime(props?.data?.created)}
        </Text>
      </TouchableOpacity>
    );
  };
  return (
    <SafeAreaView style={[Styles.flexGrowOne, Styles.backgroundColorWhite]} edges={['top']}>
      {/* status bar */}
      <Statusbar type={1} />
      <View style={[Styles.backgroundColorWhite, Styles.flexOne, Styles.padding16]}>
        <CustomNavBar type={1} navigationEnabled={true} paddingBottom />
        <Text
          style={[
            Styles.poppinsSemiBold,
            Styles.fontSize16,
            Styles.lineHeight20,
            Styles.colorBlack,
            Styles.marginTop8,
            Styles.marginBottom16,
          ]}
        >
          Notifications
        </Text>
        <View style={[Styles.flexOne]}>
          <FlatList
            data={notificationData}
            bounces={false}
            overScrollMode={'never'}
            keyboardShouldPersistTaps="always"
            showsVerticalScrollIndicator={false}
            style={[Styles.flexOne]}
            contentContainerStyle={[Styles.flexGrowOne]}
            keyExtractor={(item, i) => `key-${i}`}
            onEndReached={() => _handlePagination(pageNum + 1)}
            renderItem={({ item }) => {
              return (
                <View style={[Styles.marginBottom8]}>
                  <NotificationCard data={item} />
                </View>
              );
            }}
            ListFooterComponent={() => {
              return (
                <View>
                  {footerLoader == true && (
                    <View style={[Styles.marginBottom24]}>
                      <ScreenLoader type={2} />
                    </View>
                  )}
                </View>
              );
            }}
          />
        </View>
      </View>
    </SafeAreaView>
  );
};

export default NotificationList;
