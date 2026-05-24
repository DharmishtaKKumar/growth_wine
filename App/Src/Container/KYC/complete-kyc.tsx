/* File : complete-kyc.tsx
 * Description :complete kyc screen
 * Author URI : https://evoqins.com
 * Integrations :NIL
 * Version : v1.1
 */
import React from 'react';
import { View, Text, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StackNavigationProp } from '@react-navigation/stack';
import { useNavigation } from '@react-navigation/native';

// manual import
import { COLORS, Styles } from '../../../Theme';
import { Statusbar } from '../../Component/Statusbar';
import { CustomNavBar } from '../../Component/Header';
import Icon from '../../../Assets/icon';
import { scaleWidth } from '../../../Helper/responsive';
import { PrimaryButton } from '../../Component/Button';

// Define the parameter types for each screen in the stack
type RootStackParamList = {
  'add-pan': undefined;
};

type NavigationType = StackNavigationProp<RootStackParamList>;

const CompleteKYC: React.FC = () => {
  // useNavigation variable
  const navigation = useNavigation<NavigationType>();

  // Function - handle on press complete
  const _handleOnPress = () => {
    navigation.navigate('add-pan');
  };
  return (
    <SafeAreaView style={[Styles.flexGrowOne, Styles.backgroundColorWhite]} edges={['top']}>
      <Statusbar type={1} />
      <View style={[Styles.paddingHorizontal16, Styles.paddingTop8]}>
        <CustomNavBar navigationEnabled={true} type={1} title="Account Setup" />
      </View>
      <ScrollView
        keyboardShouldPersistTaps={'always'}
        bounces={false}
        overScrollMode="never"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={[Styles.paddingHorizontal16, Styles.paddingBottom16]}
      >
        {/* <CustomNavBar navigationEnabled={true} type={1} /> */}
        <View>
          <Text
            style={[
              Styles.poppinsSemiBold,
              Styles.fontSize18,
              Styles.lineHeight26,
              Styles.colorBlack,
            ]}
          >
            Complete your KYC in under a few minutes to get started
          </Text>
          <View style={[Styles.rowCenter, Styles.marginVertical12]}>
            <View
              style={[
                Styles.backgroundColorLightViolet,
                Styles.borderRadius6,
                Styles.center,
                Styles.paddingVertical2,
                Styles.paddingHorizontal6,
                Styles.marginRight8,
              ]}
            >
              <Text
                style={[
                  Styles.poppinsRegular,
                  Styles.fontSize10,
                  Styles.lineHeight14,
                  Styles.colorPrimary,
                ]}
              >
                Instant Account Creation
              </Text>
            </View>
            <View
              style={[
                Styles.backgroundColorLightViolet,
                Styles.borderRadius6,
                Styles.center,
                Styles.paddingVertical2,
                Styles.paddingHorizontal6,
              ]}
            >
              <Text
                style={[
                  Styles.poppinsRegular,
                  Styles.fontSize10,
                  Styles.lineHeight14,
                  Styles.colorPrimary,
                ]}
              >
                Digital Verification
              </Text>
            </View>
          </View>
          <View style={[Styles.marginTop12]}>
            <Text
              style={[
                Styles.poppinsMedium,
                Styles.fontSize12,
                Styles.lineHeight16,
                Styles.colorBlack,
                Styles.marginBottom16,
              ]}
            >
              Keep these information handy
            </Text>
            <View style={[Styles.rowCenter, Styles.marginBottom12]}>
              <View
                style={[
                  Styles.Height14,
                  Styles.Width14,
                  Styles.borderWidth1,
                  Styles.center,
                  Styles.borderRadius12,
                  Styles.borderColorLightishViolet,
                  Styles.marginRight4,
                ]}
              >
                <Icon name="check" size={scaleWidth(6)} color={COLORS.PRIMARY} />
              </View>
              <Text
                style={[
                  Styles.poppinsRegular,
                  Styles.fontSize12,
                  Styles.lineHeight16,
                  Styles.colorGraniteGray,
                ]}
              >
                PAN (Permanent Account Number)
              </Text>
            </View>
            <View style={[Styles.rowCenter]}>
              <View
                style={[
                  Styles.Height14,
                  Styles.Width14,
                  Styles.borderWidth1,
                  Styles.center,
                  Styles.borderRadius12,
                  Styles.borderColorLightishViolet,
                  Styles.marginRight4,
                ]}
              >
                <Icon name="check" size={scaleWidth(6)} color={COLORS.PRIMARY} />
              </View>
              <Text
                style={[
                  Styles.poppinsRegular,
                  Styles.fontSize12,
                  Styles.lineHeight16,
                  Styles.colorGraniteGray,
                ]}
              >
                Aadhaar number
              </Text>
            </View>
          </View>
          <View style={[Styles.marginTop60]}>
            <PrimaryButton
              type={1}
              loading={false}
              isDisabled={false}
              card={false}
              label="Complete your KYC"
              onPress={_handleOnPress}
            />
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default CompleteKYC;
