/* File : settings.tsx
 * Description :settings screen
 * Author URI : https://evoqins.com
 * Integrations :NIL
 * Version : v1.1
 */
import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, Image } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StackNavigationProp } from '@react-navigation/stack';
import { useNavigation } from '@react-navigation/native';

// manual import
import { COLORS, Styles } from '../../../Theme';
import { Statusbar } from '../../Component/StatusBar';
import { CustomNavBar } from '../../Component/Header';
import { scaleWidth } from '../../../Helper/responsive';
import Icon from '../../../Assets/icon';
import Images from '../../../Assets/Images';
import { FingerPrintAuthModal } from '../../Component/Modal';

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
  const [enableNotifications, setEnableNotifications] = useState<boolean>(false);
  const [showFingerPrintAuth, setShowFingerPrintAuth] = useState<boolean>(false);

  // Function - handle enable biometrics
  const _handleEnableBiometric = () => {
    setEnableBiometric(!enableBiometric);
    if (!enableBiometric == true) {
      setShowFingerPrintAuth(true);
    }
  };

  // Function - handle close
  const _handleClose = () => {
    setShowFingerPrintAuth(false);
  };

  // Function - handle enable biometrics
  const _handleEnableNotification = () => {
    setEnableNotifications(!enableNotifications);
  };

  // Function - handle change mpin
  const _handleChangeMpin = () => {
    navigation.navigate('change-mpin');
  };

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
        <FingerPrintAuthModal show={showFingerPrintAuth} onClose={_handleClose} />
      )}
    </SafeAreaView>
  );
};

export default Settings;
