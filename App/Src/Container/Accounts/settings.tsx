/* File : settings.tsx
 * Description :settings screen
 * Author URI : https://evoqins.com
 * Integrations :NIL
 * Version : v1.1
 */
import React, { useEffect, useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StackNavigationProp } from '@react-navigation/stack';
import { useNavigation } from '@react-navigation/native';

// manual import
import { COLORS, Styles } from '../../../Theme';
import { Statusbar } from '../../Component/Statusbar';
import { CustomNavBar } from '../../Component/Header';
import { scaleWidth } from '../../../Helper/responsive';
import Icon from '../../../Assets/icon';
import Images from '../../../Assets/Images';
import { FingerPrintAuthModal } from '../../Component/Modal';
import ReactNativeBiometrics, { BiometryTypes } from 'react-native-biometrics';
import EncryptedStorage from 'react-native-encrypted-storage';
import { OneSignal } from 'react-native-onesignal';
import { Service } from '../../../Service';

// Define the parameter types for each screen in the stack
type RootStackParamList = {
  'change-mpin': undefined;
};

type NavigationType = StackNavigationProp<RootStackParamList>;

const Settings: React.FC = () => {
  // useNavigation variable
  const navigation = useNavigation<NavigationType>();
  // useState variables
  const [enableBiometric, setEnableBiometric] = useState<boolean>(false);
  const [isFingerPrint, setIsFingerPrint] = useState<boolean>(true);
  const [enableNotifications, setEnableNotifications] = useState<boolean>(false);
  const [showFingerPrintAuth, setShowFingerPrintAuth] = useState<boolean>(false);
  const [biometricLoading, setBiometricLoading] = useState<boolean>(false);

  useEffect(() => {
    _biometricStatus();
  }, []);

  useEffect(() => {
    const unsubscribe = navigation.addListener('focus', () => {
      _notificationStatus();
    });

    return unsubscribe;
  }, [navigation]);

  // Function - get notification opt-in status
  const _notificationStatus = async () => {
    const permission = await OneSignal.Notifications.getPermissionAsync();
    const optedIn = await OneSignal.User.pushSubscription.getOptedInAsync();

    // Only ON if BOTH are true
    setEnableNotifications(permission && optedIn);
  };

  // Function - get biometric status
  const _biometricStatus = async () => {
    const is_biometric = await EncryptedStorage.getItem('@BIOMETRIC');
    console.log('biometric string::', is_biometric);
    const biometricAvailable = await _checkBiometric();
    if (biometricAvailable == true) {
      setIsFingerPrint(true);
      if (is_biometric == null) {
        setEnableBiometric(false);
      } else {
        setEnableBiometric(true);
      }
    } else {
      setIsFingerPrint(false);
    }
  };

  // Function - handle enable biometrics
  const _handleEnableBiometric = async () => {
    const is_biometric = await EncryptedStorage.getItem('@BIOMETRIC');
    if (is_biometric == null) {
      setShowFingerPrintAuth(true);
    } else {
      await EncryptedStorage.removeItem('@BIOMETRIC');
      setEnableBiometric(false);
    }
  };

  // Function - handle close
  const _handleClose = () => {
    setShowFingerPrintAuth(false);
  };

  // Function - handle enable/disable notifications
  const _handleEnableNotification = async () => {
    const permission = await OneSignal.Notifications.getPermissionAsync();

    if (enableNotifications) {
      // Turn OFF
      await OneSignal.User.pushSubscription.optOut();
      setEnableNotifications(false);
    } else {
      if (!permission) {
        // Ask permission first
        const granted = await OneSignal.Notifications.requestPermission(true);

        if (!granted) {
          // User denied → stay OFF
          setEnableNotifications(false);
          return;
        }
      }

      // Permission granted → opt in
      await OneSignal.User.pushSubscription.optIn();
      setEnableNotifications(true);
    }
  };

  // Function - handle change mpin
  const _handleChangeMpin = () => {
    navigation.navigate('change-mpin');
  };

  // Function - handle enable biometric
  const _handleEnable = () => {
    setBiometricLoading(true);
    _enableBiometric();
  };

  // Function - check biometric
  async function _checkBiometric() {
    try {
      const rnBiometrics = new ReactNativeBiometrics();
      const { available, biometryType } = await rnBiometrics.isSensorAvailable();

      if (
        (available && biometryType === BiometryTypes.TouchID) ||
        biometryType === BiometryTypes.Biometrics
      ) {
        return true;
      }
      return false;
    } catch (err) {
      console.log('Biometric check failed:', err);
      return false;
    }
  }

  // API Function - enable biometric
  async function _enableBiometric() {
    const get = true;
    const api = 'profile/enable-biometric-auth';
    const token = null;
    const params = null;
    try {
      const response = await Service(get, api, params, token);
      // console.log(api, `response ::=>`, JSON.stringify(response), params);
      if (response.status_code == 200) {
        setEnableBiometric(true);
        await EncryptedStorage.setItem('@BIOMETRIC', response?.data?.secure_string);
        setShowFingerPrintAuth(false);
      } else {
        console.log('api error');
      }
      setBiometricLoading(false);
    } catch (err) {
      console.log('Something went wrong while fetching data. ', err);
      setBiometricLoading(false);
    }
  }

  return (
    <SafeAreaView style={[Styles.flexGrowOne, Styles.backgroundColorWhite]} edges={['top']}>
      <Statusbar type={1} />
      <ScrollView
        keyboardShouldPersistTaps={'always'}
        bounces={false}
        overScrollMode="never"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[Styles.padding16]}
      >
        <CustomNavBar navigationEnabled={true} type={1} title="Settings" />
        <View style={[Styles.marginTop8]}>
          <View
            style={[
              Styles.paddingHorizontal16,
              Styles.paddingVertical18,
              Styles.borderBottomWidth1,
              Styles.borderBottomColorPowderPink,
            ]}
          >
            <TouchableOpacity
              activeOpacity={0.8}
              style={[Styles.rowSpaceCenter]}
              onPress={_handleChangeMpin}
            >
              <View style={[Styles.rowCenter]}>
                <Icon
                  name="pin"
                  size={scaleWidth(22)}
                  color={COLORS.PURE_BLACK}
                  style={[Styles.marginRight12]}
                />
                <Text
                  style={[
                    Styles.poppinsRegular,
                    Styles.fontSize14,
                    Styles.lineHeight18,
                    Styles.colorBlack,
                  ]}
                >
                  Change MPIN
                </Text>
              </View>
              <Icon name="right-arrow" size={scaleWidth(20)} color={COLORS.PRIMARY} />
            </TouchableOpacity>
          </View>
          {isFingerPrint == true && (
            <View
              style={[
                Styles.paddingHorizontal16,
                Styles.paddingVertical18,
                Styles.borderBottomWidth1,
                Styles.borderBottomColorPowderPink,
              ]}
            >
              <TouchableOpacity activeOpacity={0.8} style={[Styles.rowSpaceCenter]}>
                <View style={[Styles.rowCenter]}>
                  <Icon
                    name="biometric"
                    size={scaleWidth(22)}
                    color={COLORS.PURE_BLACK}
                    style={[Styles.marginRight12]}
                  />
                  <Text
                    style={[
                      Styles.poppinsRegular,
                      Styles.fontSize14,
                      Styles.lineHeight18,
                      Styles.colorBlack,
                    ]}
                  >
                    Enable biometric
                  </Text>
                </View>
                <TouchableOpacity
                  activeOpacity={0.8}
                  hitSlop={{ right: 20, left: 20, bottom: 10, top: 10 }}
                  onPress={_handleEnableBiometric}
                >
                  <Image
                    source={enableBiometric == true ? Images.switch_on : Images.switch_off}
                    style={[Styles.Width32, Styles.Height16]}
                  />
                </TouchableOpacity>
              </TouchableOpacity>
            </View>
          )}

          <View
            style={[
              Styles.paddingHorizontal16,
              Styles.paddingVertical18,
              Styles.borderBottomWidth1,
              Styles.borderBottomColorPowderPink,
            ]}
          >
            <View style={[Styles.rowSpaceCenter]}>
              <View style={[Styles.rowCenter]}>
                <Icon
                  name="alert"
                  size={scaleWidth(22)}
                  color={COLORS.PURE_BLACK}
                  style={[Styles.marginRight12]}
                />
                <Text
                  style={[
                    Styles.poppinsRegular,
                    Styles.fontSize14,
                    Styles.lineHeight18,
                    Styles.colorBlack,
                  ]}
                >
                  Notifications
                </Text>
              </View>
              <TouchableOpacity
                activeOpacity={0.8}
                hitSlop={{ right: 20, left: 20, bottom: 10, top: 10 }}
                onPress={_handleEnableNotification}
              >
                <Image
                  source={enableNotifications == true ? Images.switch_on : Images.switch_off}
                  style={[Styles.Width32, Styles.Height16]}
                />
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </ScrollView>

      {showFingerPrintAuth && (
        <FingerPrintAuthModal
          show={showFingerPrintAuth}
          onClose={_handleClose}
          onEnable={_handleEnable}
          loading={biometricLoading}
        />
      )}
    </SafeAreaView>
  );
};

export default Settings;
